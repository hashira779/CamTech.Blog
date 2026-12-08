"""Tests for popularity-weighted AdSense cleanup ranking and low-view RSS auto-archiving."""
import argparse
import importlib.util
import json
import uuid
from datetime import datetime, timedelta, timezone
from pathlib import Path

import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.common.database import Base
from app.models.article import Article, ArticleRevision
from app.models.audit import AuditLog, SiteSetting
from app.models.author import Author
from app.models.category import Category
from app.services import news_autopilot

SCRIPT_PATH = Path(__file__).resolve().parents[1] / "scripts" / "cleanup_adsense_content.py"
_SPEC = importlib.util.spec_from_file_location("cleanup_adsense_content", SCRIPT_PATH)
cleanup = importlib.util.module_from_spec(_SPEC)
assert _SPEC and _SPEC.loader
_SPEC.loader.exec_module(cleanup)


@pytest.fixture
def mem_db():
    engine = create_engine("sqlite:///:memory:")
    Base.metadata.create_all(engine)
    Session = sessionmaker(bind=engine)
    db = Session()
    cat = Category(id=str(uuid.uuid4()), name="Cambodia", slug="cambodia", scope="KH")
    auth = Author(id=str(uuid.uuid4()), name="AI Editorial Desk", slug="ai-editorial-desk")
    db.add_all([cat, auth])
    db.commit()
    try:
        yield db, cat, auth
    finally:
        db.close()
        engine.dispose()


def _make_article(cat, auth, *, age_days=45, views=0, shares=0, saves=0, featured=False,
                  breaking=False, pipeline="rss_ingestion", title="Cambodia expands digital tax filing portal for SMEs",
                  summary="Businesses can file taxes online across Cambodia.",
                  country="KH", hero="https://cdn.example.com/photo.jpg",
                  source_url="https://kiripost.com/stories/digital-tax-portal"):
    now = datetime.now(timezone.utc).replace(tzinfo=None)
    pub = now - timedelta(days=age_days)
    meta = json.dumps({"pipeline": pipeline, "engine": "gemini:2.5"}) if pipeline is not None else None
    return Article(
        id=str(uuid.uuid4()),
        slug=f"art-{uuid.uuid4().hex[:10]}",
        title=title,
        summary=summary,
        content=("Substantive Cambodia economic reporting body text. " * 30),
        content_km=("អត្ថបទព័ត៌មានសេដ្ឋកិច្ចកម្ពុជា " * 25),
        country=country,
        language="en",
        status="PUBLISHED",
        category_id=cat.id,
        author_id=auth.id,
        primary_source_url=source_url,
        hero_image_url=hero,
        views_count=views,
        shares_count=shares,
        saves_count=saves,
        is_featured=featured,
        is_breaking=breaking,
        published_at=pub,
        created_at=pub,
        updated_at=pub,
        ai_draft_metadata=meta,
    )


def test_archive_low_view_published_is_disabled_by_default(mem_db):
    db, cat, auth = mem_db
    old_zero = _make_article(cat, auth, age_days=60, views=0)
    db.add(old_zero)
    db.commit()

    res = news_autopilot.archive_low_view_published_articles(db)
    assert res["disabled"] is True
    assert res["archived"] == 0
    db.refresh(old_zero)
    assert old_zero.status == "PUBLISHED"


def test_archive_low_view_published_archives_only_old_unpopular_rss_and_never_purges(mem_db):
    db, cat, auth = mem_db
    db.add(SiteSetting(key="AUTOPILOT_ARCHIVE_OLD_PUBLISHED_ENABLED", value_json="true"))
    db.add(SiteSetting(key="AUTOPILOT_ARCHIVE_OLD_PUBLISHED_DAYS", value_json="30"))
    db.add(SiteSetting(key="AUTOPILOT_ARCHIVE_OLD_PUBLISHED_MIN_VIEWS", value_json="5"))

    old_rss_zero = _make_article(cat, auth, age_days=45, views=0)
    old_rss_low = _make_article(cat, auth, age_days=31, views=4)
    old_rss_popular = _make_article(cat, auth, age_days=90, views=5)
    old_rss_shared = _make_article(cat, auth, age_days=90, views=1, shares=1)
    old_rss_saved = _make_article(cat, auth, age_days=90, views=0, saves=1)
    old_rss_featured = _make_article(cat, auth, age_days=90, views=0, featured=True)
    old_rss_breaking = _make_article(cat, auth, age_days=90, views=0, breaking=True)
    recent_rss_zero = _make_article(cat, auth, age_days=10, views=0)
    old_human_zero = _make_article(cat, auth, age_days=90, views=0, pipeline=None)

    rows = [
        old_rss_zero, old_rss_low, old_rss_popular, old_rss_shared, old_rss_saved,
        old_rss_featured, old_rss_breaking, recent_rss_zero, old_human_zero,
    ]
    db.add_all(rows)
    db.commit()

    res = news_autopilot.archive_low_view_published_articles(db)
    assert res["archived"] == 2

    for r in rows:
        db.refresh(r)

    assert old_rss_zero.status == "ARCHIVED"
    assert old_rss_low.status == "ARCHIVED"
    # published_at stays populated so purge_old_archived never hard-deletes previously public URLs
    assert old_rss_zero.published_at is not None

    for keep in (
        old_rss_popular, old_rss_shared, old_rss_saved,
        old_rss_featured, old_rss_breaking, recent_rss_zero, old_human_zero,
    ):
        assert keep.status == "PUBLISHED", f"Expected {keep.slug} to stay PUBLISHED"

    assert db.query(ArticleRevision).filter(ArticleRevision.new_status == "ARCHIVED").count() == 2
    assert db.query(AuditLog).filter(AuditLog.action == "AI_ARCHIVE_LOW_VIEW").count() == 2

    # Force updated_at far in the past and ensure purge_old_archived still does NOT delete them
    old_rss_zero.updated_at = datetime.now(timezone.utc).replace(tzinfo=None) - timedelta(days=120)
    db.commit()
    purge_res = news_autopilot.purge_old_archived(db)
    assert purge_res["purged"] == 0
    assert db.query(Article).filter(Article.id == old_rss_zero.id).first() is not None


def test_cleanup_ranking_prefers_popular_clean_articles_and_flags_sensitive_topics(mem_db):
    _, cat, auth = mem_db
    popular_kh = _make_article(
        cat, auth, views=40,
        title="Cambodia solar grid connects 50 rural schools near Tonle Sap",
        country="KH",
    )
    zero_view_kh = _make_article(
        cat, auth, views=0,
        title="Phnom Penh announces new public bus lane schedule for 2027",
        country="KH",
    )
    sensitive_war = _make_article(
        cat, auth, views=50,
        title="French navy intercepts suspected drug-smuggling semi-submersible",
        summary="Officers seized narcotics at sea.",
        country="WORLD",
    )
    stub = _make_article(
        cat, auth, views=10,
        title="AUPP Students - Kiripost",
        country="KH",
    )

    assert cleanup.is_sensitive_topic(sensitive_war.title, sensitive_war.summary) is True
    assert cleanup.is_sensitive_topic(popular_kh.title, popular_kh.summary) is False

    ranked = sorted([zero_view_kh, sensitive_war, stub, popular_kh], key=cleanup._score_article, reverse=True)
    assert ranked[0].id == popular_kh.id
    assert ranked[1].id == zero_view_kh.id
    assert ranked[-1].id == stub.id

    args = argparse.Namespace(
        exclude_sensitive=True,
        require_image=False,
        require_direct_source=False,
        min_views=0,
    )
    assert cleanup._article_eligible_to_keep(popular_kh, args) is True
    assert cleanup._article_eligible_to_keep(sensitive_war, args) is False
    assert cleanup._article_eligible_to_keep(stub, args) is False
