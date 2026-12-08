"""Safe, reversible content hygiene script for AdSense readiness.

Dry-run by default — pass ``--apply`` to commit changes. Never deletes rows:
articles are moved to ``ARCHIVED`` with ``ArticleRevision`` and ``AuditLog``
entries so every item can be restored individually from the admin dashboard.

Usage (from apps/api, using the deployment's DATABASE_URL):
    # 1. Inspect what would change (no DB writes):
    python scripts/cleanup_adsense_content.py --keep-top 60

    # 2. Apply reversible cleanup:
    python scripts/cleanup_adsense_content.py --keep-top 60 --strip-title-suffixes --apply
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

SHORT_HEADLINE_MIN_CHARS = 25


def _score_article(article: Article) -> tuple:
    """Rank published articles so the strongest, best-sourced stories stay live."""
    src_url = (article.primary_source_url or "").strip()
    has_direct_source = bool(src_url) and "news.google.com/rss/articles" not in src_url
    hero = (article.hero_image_url or "").strip()
    has_good_hero = bool(hero) and "ichef.bbci.co.uk/ace/standard/240/" not in hero
    is_kh = (article.country or "").upper() == "KH"
    is_regional = (article.country or "").upper() in {"KH", "TH", "ASEAN"}
    clean_title = PUBLISHER_SUFFIX_RE.sub("", (article.title or "").strip()).strip()
    non_stub_title = len(clean_title) >= SHORT_HEADLINE_MIN_CHARS
    has_km_body = len((article.content_km or "").strip()) >= 300
    body_len = len((article.content or "").strip())
    is_featured = bool(article.is_featured)
    pub_ts = article.published_at.timestamp() if article.published_at else 0.0

    return (
        1 if is_featured else 0,
        1 if non_stub_title else 0,
        1 if has_direct_source else 0,
        1 if has_good_hero else 0,
        1 if is_kh else 0,
        1 if is_regional else 0,
        1 if has_km_body else 0,
        min(body_len, 4000),
        pub_ts,
    )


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
            ranked = sorted(published, key=_score_article, reverse=True)
            keep_ids = {a.id for a in ranked[: max(0, args.keep_top)]}
            to_archive = [a for a in published if a.id not in keep_ids]
        else:
            bulk_rows = [
                a for a in published
                if a.published_at and a.published_at.strftime("%Y-%m-%d") == bulk_date
            ]
            other_rows = [a for a in published if a not in bulk_rows]
            # Keep strongest stories up to keep_top across the site; archive the rest of bulk_date
            remaining_slots = max(0, args.keep_top - len(other_rows))
            ranked_bulk = sorted(bulk_rows, key=_score_article, reverse=True)
            keep_bulk_ids = {a.id for a in ranked_bulk[:remaining_slots]}
            to_archive = [a for a in bulk_rows if a.id not in keep_bulk_ids]
            # Also archive obviously broken stub headlines (< 25 chars after stripping source suffix)
            for a in other_rows:
                cleaned = PUBLISHER_SUFFIX_RE.sub("", (a.title or "").strip()).strip()
                if len(cleaned) < SHORT_HEADLINE_MIN_CHARS:
                    to_archive.append(a)

        to_archive_ids = {a.id for a in to_archive}
        kept = [a for a in published if a.id not in to_archive_ids]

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
            "top_publish_dates": by_date.most_common(10),
            "articles_to_archive": len(to_archive),
            "articles_kept_published": len(kept),
            "kept_with_direct_source": sum(
                1 for a in kept if "news.google.com/rss/articles" not in (a.primary_source_url or "")
            ),
            "kept_with_hero_image": sum(1 for a in kept if (a.hero_image_url or "").strip()),
            "kept_title_suffixes_to_strip": len(suffix_updates),
            "retired_tools_to_deactivate": [t.slug for t in retired_tools],
            "places_with_encoded_amp_urls": len(places_to_fix),
            "sample_archived": [
                {"slug": a.slug, "country": a.country, "title": a.title}
                for a in to_archive[:10]
            ],
            "sample_kept": [
                {"slug": a.slug, "country": a.country, "title": a.title}
                for a in kept[:10]
            ],
        }

        if args.apply:
            reason = f"AdSense low-value content hygiene: archived bulk RSS rewrite (bulk_date={bulk_date})"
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
            db.commit()

        return report


def main() -> None:
    parser = argparse.ArgumentParser(description="Dry-run / reversible AdSense content cleanup.")
    parser.add_argument(
        "--bulk-date",
        default="2026-12-07",
        help="UTC publish date (YYYY-MM-DD) of the bulk RSS batch to archive (default: 2026-12-07).",
    )
    parser.add_argument(
        "--keep-top",
        type=int,
        default=60,
        help="Target maximum number of strongest published articles to keep live (default: 60).",
    )
    parser.add_argument(
        "--archive-all-except-top",
        action="store_true",
        help="Rank ALL published articles (across all dates) and archive all except --keep-top.",
    )
    parser.add_argument(
        "--strip-title-suffixes",
        action="store_true",
        help="Remove trailing scraped publisher suffixes (e.g. ' - Kiripost') on kept articles.",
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
