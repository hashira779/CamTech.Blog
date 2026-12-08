"""Safe, reversible content hygiene script for AdSense readiness.

Dry-run by default — pass ``--apply`` to commit changes. Never deletes rows:
articles are moved to ``ARCHIVED`` (preserving ``published_at`` so autopilot's
draft purge never hard-deletes them) with ``ArticleRevision`` and ``AuditLog``
entries so every item can be restored individually from the admin dashboard.

Ranking combines real reader popularity (``views_count``, shares, saves) with
editorial quality (direct publisher URL, real non-thumbnail hero image,
Cambodia/regional focus, complete Khmer body) while deprioritizing sensitive
war/crime/drug RSS headlines during AdSense review.

Usage (from apps/api, using the deployment's DATABASE_URL):
    # 1. Preview top 50 popular + clean articles (no DB writes):
    python scripts/cleanup_adsense_content.py --archive-all-except-top --keep-top 50 --exclude-sensitive --strip-title-suffixes

    # 2. Apply reversible archive & turn on automatic archiving of old low-view RSS news:
    python scripts/cleanup_adsense_content.py --archive-all-except-top --keep-top 50 --exclude-sensitive --strip-title-suffixes --enable-auto-archive --apply
"""
import argparse
import json
import re
import sys
from collections import Counter
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from app.common.database import SessionLocal
from app.models.article import Article, ArticleRevision
from app.models.audit import AuditLog, SiteSetting
from app.models.place import Place
from app.models.tool import Tool

RETIRED_TOOL_SLUGS = (
    "universal-video-downloader",
    "video-audio-downloader",
    "tiktok-downloader",
    "youtube-downloader",
)

PUBLISHER_SUFFIX_RE = re.compile(
    r"\s*(?:-|–|—|\|)\s*"
    r"(?:Kiripost|Phnom Penh Post|Khmer Times|FRESH NEWS|Fresh News|CamboJA News|"
    r"The Diplomat(?:\s*[–-]\s*Asia-Pacific Current.*)?|People'?s Daily.*|"
    r"fulcrum\.sg|CNA|Channel News\s*Asia|Al Jazeera|BBC(?:\s+News)?|Reuters|AP News|"
    r"Bangkok Post|Cambodianess|Thmey Thmey|VOD|AKP)\s*$",
    re.IGNORECASE,
)

# Conflict, violent crime, and narcotics headlines that commonly restrict AdSense review.
SENSITIVE_TOPIC_RE = re.compile(
    r"\b(?:"
    r"airstrikes?|bombings?|missiles?|shelling|gunfire|shootings?|shot down|"
    r"friendly fire|murders?|murdered|homicide|massacre|genocide|assassination|"
    r"terroris[mt]|hostages?|hezbollah|hamas|militias?|cartels?|narcotics?|"
    r"drug[- ]smuggl\w*|drug[- ]traffick\w*|human[- ]traffick\w*|cocaine|heroin|methamphetamine|"
    r"casualties|killed in|deadly clash\w*|warfare|iran war|civil war|war and drought|"
    r"semi-submersible|torture|suicide|sexual assault"
    r")\b",
    re.IGNORECASE,
)

SHORT_HEADLINE_MIN_CHARS = 25


def is_sensitive_topic(title: str | None, summary: str | None = "") -> bool:
    """Return True if a headline/summary matches sensitive conflict, violence, or drug terms."""
    text = f"{title or ''} {summary or ''}".strip()
    return bool(text and SENSITIVE_TOPIC_RE.search(text))


def _has_direct_source(article: Article) -> bool:
    src_url = (article.primary_source_url or "").strip()
    return bool(src_url) and "news.google.com/rss/articles" not in src_url


def _has_good_hero(article: Article) -> bool:
    hero = (article.hero_image_url or "").strip()
    return bool(hero) and "ichef.bbci.co.uk/ace/standard/240/" not in hero


def _score_article(article: Article) -> tuple:
    """Rank published articles so the most popular, brand-safe, best-sourced stories stay live."""
    views = int(article.views_count or 0)
    shares = int(article.shares_count or 0)
    saves = int(article.saves_count or 0)
    engagement = (views * 2) + (shares * 6) + (saves * 4)

    has_direct_source = _has_direct_source(article)
    has_good_hero = _has_good_hero(article)
    country = (article.country or "").upper()
    is_kh = country == "KH"
    is_regional = country in {"KH", "TH", "ASEAN"}
    clean_title = PUBLISHER_SUFFIX_RE.sub("", (article.title or "").strip()).strip()
    non_stub_title = len(clean_title) >= SHORT_HEADLINE_MIN_CHARS
    has_km_body = len((article.content_km or "").strip()) >= 300
    sensitive = is_sensitive_topic(article.title, article.summary)
    body_len = len((article.content or "").strip())
    is_featured = bool(article.is_featured)
    pub_ts = article.published_at.timestamp() if article.published_at else 0.0

    quality_bonus = (
        (15 if has_good_hero else 0)
        + (15 if has_direct_source else 0)
        + (12 if is_kh else (5 if is_regional else 0))
        + (6 if has_km_body else 0)
    )
    combined_score = engagement + quality_bonus

    return (
        1 if is_featured else 0,
        1 if non_stub_title else 0,
        0 if sensitive else 1,
        1 if views > 0 else 0,
        combined_score,
        views,
        min(body_len, 4000),
        pub_ts,
    )


def _article_eligible_to_keep(article: Article, args: argparse.Namespace) -> bool:
    if article.is_featured:
        return True
    cleaned = PUBLISHER_SUFFIX_RE.sub("", (article.title or "").strip()).strip()
    if len(cleaned) < SHORT_HEADLINE_MIN_CHARS:
        return False
    if args.exclude_sensitive and is_sensitive_topic(article.title, article.summary):
        return False
    if args.require_image and not _has_good_hero(article):
        return False
    if args.require_direct_source and not _has_direct_source(article):
        return False
    if args.min_views > 0 and int(article.views_count or 0) < args.min_views:
        return False
    return True


def _summarize_article(article: Article) -> dict:
    return {
        "slug": article.slug,
        "country": article.country,
        "views_count": int(article.views_count or 0),
        "has_image": _has_good_hero(article),
        "direct_source": _has_direct_source(article),
        "sensitive": is_sensitive_topic(article.title, article.summary),
        "published_at": article.published_at.strftime("%Y-%m-%d") if article.published_at else None,
        "title": article.title,
    }


def _set_setting(db, key: str, value: str, description: str) -> None:
    row = db.query(SiteSetting).filter(SiteSetting.key == key).first()
    if row:
        row.value_json = value
    else:
        db.add(SiteSetting(key=key, value_json=value, description=description))


def run(args: argparse.Namespace) -> dict:
    with SessionLocal() as db:
        published = db.query(Article).filter(Article.status == "PUBLISHED").all()
        by_date = Counter(
            a.published_at.strftime("%Y-%m-%d") if a.published_at else "unknown"
            for a in published
        )

        bulk_date = args.bulk_date
        if args.archive_all_except_top:
            eligible = [a for a in published if _article_eligible_to_keep(a, args)]
            ranked = sorted(eligible, key=_score_article, reverse=True)
            keep_ids = {a.id for a in ranked[: max(0, args.keep_top)]}
            to_archive = [a for a in published if a.id not in keep_ids]
        else:
            bulk_rows = [
                a for a in published
                if a.published_at and a.published_at.strftime("%Y-%m-%d") == bulk_date
            ]
            other_rows = [a for a in published if a not in bulk_rows]
            kept_other = [a for a in other_rows if _article_eligible_to_keep(a, args)]
            rejected_other = [a for a in other_rows if a not in kept_other]

            remaining_slots = max(0, args.keep_top - len(kept_other))
            eligible_bulk = [a for a in bulk_rows if _article_eligible_to_keep(a, args)]
            ranked_bulk = sorted(eligible_bulk, key=_score_article, reverse=True)
            keep_bulk_ids = {a.id for a in ranked_bulk[:remaining_slots]}
            to_archive = rejected_other + [a for a in bulk_rows if a.id not in keep_bulk_ids]

        to_archive_ids = {a.id for a in to_archive}
        kept = sorted(
            (a for a in published if a.id not in to_archive_ids),
            key=_score_article,
            reverse=True,
        )

        # Optional: strip scraped RSS "- Kiripost" style title suffixes on kept articles
        suffix_updates = []
        if args.strip_title_suffixes:
            for a in kept:
                old_title = (a.title or "").strip()
                new_title = PUBLISHER_SUFFIX_RE.sub("", old_title).strip()
                if new_title and new_title != old_title and len(new_title) >= 12:
                    suffix_updates.append((a, old_title, new_title))

        # Deactivate retired media downloader tool rows (no DELETE)
        retired_tools = (
            db.query(Tool)
            .filter(Tool.slug.in_(RETIRED_TOOL_SLUGS), Tool.is_active == True)  # noqa: E712
            .all()
        )

        # Unescape HTML-encoded &amp; inside Place image URLs
        places_to_fix = []
        for place in db.query(Place).yield_per(200):
            hero_dirty = bool(place.hero_image_url and "&amp;" in place.hero_image_url)
            gallery_dirty = bool(place.gallery_json and "&amp;" in place.gallery_json)
            if hero_dirty or gallery_dirty:
                places_to_fix.append((place, hero_dirty, gallery_dirty))

        report = {
            "mode": "APPLY" if args.apply else "DRY_RUN",
            "total_published_before": len(published),
            "zero_view_published_before": sum(1 for a in published if int(a.views_count or 0) == 0),
            "top_publish_dates": by_date.most_common(10),
            "articles_to_archive": len(to_archive),
            "articles_kept_published": len(kept),
            "kept_with_views": sum(1 for a in kept if int(a.views_count or 0) > 0),
            "kept_total_views": sum(int(a.views_count or 0) for a in kept),
            "kept_with_direct_source": sum(1 for a in kept if _has_direct_source(a)),
            "kept_with_hero_image": sum(1 for a in kept if _has_good_hero(a)),
            "kept_sensitive_count": sum(1 for a in kept if is_sensitive_topic(a.title, a.summary)),
            "kept_title_suffixes_to_strip": len(suffix_updates),
            "retired_tools_to_deactivate": [t.slug for t in retired_tools],
            "places_with_encoded_amp_urls": len(places_to_fix),
            "will_enable_auto_archive": bool(args.enable_auto_archive),
            "sample_kept": [_summarize_article(a) for a in kept[:15]],
            "sample_archived": [_summarize_article(a) for a in to_archive[:10]],
        }

        if args.apply:
            reason = (
                "AdSense low-value content hygiene: archived low-priority/bulk RSS article "
                f"(keep_top={args.keep_top})"
            )
            for a in to_archive:
                prev_status = a.status
                a.status = "ARCHIVED"
                db.add(
                    ArticleRevision(
                        article_id=a.id,
                        editor_user_id=None,
                        previous_status=prev_status,
                        new_status="ARCHIVED",
                        change_summary=reason[:255],
                    )
                )
                db.add(
                    AuditLog(
                        user_id=None,
                        action="ARCHIVE_ADSENSE_CLEANUP",
                        entity="ARTICLE",
                        entity_id=a.id,
                        old_value_json=json.dumps({"status": prev_status}),
                        new_value_json=json.dumps({"status": "ARCHIVED", "reason": reason}),
                        request_id="cleanup-adsense-content",
                    )
                )

            for a, old_title, new_title in suffix_updates:
                a.title = new_title
                db.add(
                    AuditLog(
                        user_id=None,
                        action="STRIP_TITLE_SUFFIX",
                        entity="ARTICLE",
                        entity_id=a.id,
                        old_value_json=json.dumps({"title": old_title}),
                        new_value_json=json.dumps({"title": new_title}),
                        request_id="cleanup-adsense-content",
                    )
                )

            for t in retired_tools:
                t.is_active = False

            for place, hero_dirty, gallery_dirty in places_to_fix:
                if hero_dirty and place.hero_image_url:
                    place.hero_image_url = place.hero_image_url.replace("&amp;", "&")
                if gallery_dirty and place.gallery_json:
                    place.gallery_json = place.gallery_json.replace("&amp;", "&")

            # Ensure unattended auto-publish remains disabled so the backlog cannot return
            _set_setting(
                db,
                "AUTOPILOT_AUTO_PUBLISH_ENABLED",
                "false",
                "Disabled during AdSense quality remediation; require manual review",
            )
            _set_setting(
                db,
                "AUTOPILOT_REQUIRE_EDITOR_REVIEW",
                "true",
                "Require explicit human review before publishing AI drafts",
            )
            if args.enable_auto_archive:
                _set_setting(
                    db,
                    "AUTOPILOT_ARCHIVE_OLD_PUBLISHED_ENABLED",
                    "true",
                    "Automatically archive old low-view RSS articles (reversible; keeps popular/featured)",
                )
            db.commit()

        return report


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Dry-run / reversible AdSense content cleanup ranked by popularity and quality."
    )
    parser.add_argument(
        "--bulk-date",
        default="2026-12-07",
        help="UTC publish date (YYYY-MM-DD) of the bulk RSS batch to prune (default: 2026-12-07).",
    )
    parser.add_argument(
        "--keep-top",
        type=int,
        default=50,
        help="Target maximum number of most popular + highest quality articles to keep live (default: 50).",
    )
    parser.add_argument(
        "--archive-all-except-top",
        action="store_true",
        help="Rank ALL published articles across all dates and archive everything except --keep-top.",
    )
    parser.add_argument(
        "--exclude-sensitive",
        action="store_true",
        help="Archive sensitive conflict, murder, war, and drug-smuggling RSS stories (except featured).",
    )
    parser.add_argument(
        "--require-image",
        action="store_true",
        help="Require a non-thumbnail hero image for non-featured articles kept live.",
    )
    parser.add_argument(
        "--require-direct-source",
        action="store_true",
        help="Exclude opaque news.google.com/rss redirect links from kept non-featured articles.",
    )
    parser.add_argument(
        "--min-views",
        type=int,
        default=0,
        help="Require at least N views for non-featured articles kept live (default: 0).",
    )
    parser.add_argument(
        "--strip-title-suffixes",
        action="store_true",
        help="Remove trailing scraped publisher suffixes (e.g. ' - Kiripost') on kept articles.",
    )
    parser.add_argument(
        "--enable-auto-archive",
        action="store_true",
        help="When passed with --apply, enable AUTOPILOT_ARCHIVE_OLD_PUBLISHED_ENABLED in site_settings.",
    )
    parser.add_argument(
        "--apply",
        action="store_true",
        help="Commit changes to the database. Without this flag, runs in read-only dry-run mode.",
    )
    args = parser.parse_args()
    print(json.dumps(run(args), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
