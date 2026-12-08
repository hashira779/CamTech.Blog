import { NextResponse } from "next/server";
import { getArticles, getDestinations, getDiscoveries, getTools, getTrips } from "@/lib/api";
import { isArticleEligible } from "@/lib/content-quality";
import { isRetiredToolSlug, NOINDEX_TOOL_SLUGS } from "@/lib/tools-data";

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function urlEntry(loc: string, opts: { lastmod?: string; changefreq?: string; priority?: string } = {}): string {
  const lines = [`  <url>`, `    <loc>${xmlEscape(loc)}</loc>`];
  if (opts.lastmod) lines.push(`    <lastmod>${xmlEscape(opts.lastmod)}</lastmod>`);
  if (opts.changefreq) lines.push(`    <changefreq>${opts.changefreq}</changefreq>`);
  if (opts.priority) lines.push(`    <priority>${opts.priority}</priority>`);
  lines.push(`  </url>\n`);
  return lines.join("\n");
}

export async function GET(request: Request) {
  const [articlesData, discoveriesData, tools, destinations, trips] = await Promise.all([
    getArticles({ limit: 50 }),
    getDiscoveries(),
    getTools(),
    getDestinations(),
    getTrips({ featured: true }),
  ]);

  const host = request.headers.get("host") || "localhost:3000";
  const protocol = host.includes("localhost") ? "http" : "https";
  const baseUrl = `${protocol}://${host}`;

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  const staticRoutes: Array<{ path: string; changefreq?: string; priority?: string }> = [
    { path: "", changefreq: "hourly", priority: "1.0" },
    { path: "/travel", changefreq: "daily", priority: "0.95" },
    { path: "/travel/planner", changefreq: "weekly", priority: "0.85" },
    { path: "/travel/transport", changefreq: "weekly", priority: "0.75" },
    { path: "/cv-builder", changefreq: "weekly", priority: "0.9" },
    { path: "/news", changefreq: "hourly", priority: "0.9" },
    { path: "/cambodia", changefreq: "hourly", priority: "0.85" },
    { path: "/world", changefreq: "hourly", priority: "0.8" },
    { path: "/discover", changefreq: "daily", priority: "0.8" },
    { path: "/tools", changefreq: "weekly", priority: "0.85" },
    { path: "/trending", changefreq: "hourly", priority: "0.75" },
    { path: "/sources", changefreq: "weekly", priority: "0.5" },
    { path: "/about" },
    { path: "/editorial-policy" },
    { path: "/content-standards" },
    { path: "/corrections-policy" },
    { path: "/privacy" },
    { path: "/terms" },
    { path: "/cookie-policy" },
    { path: "/advertising" },
    { path: "/contact" },
  ];

  for (const r of staticRoutes) {
    xml += urlEntry(`${baseUrl}${r.path}`, { changefreq: r.changefreq, priority: r.priority });
  }

  // Provincial travel guides / hubs
  for (const dest of destinations) {
    if (!dest.slug) continue;
    xml += urlEntry(`${baseUrl}/travel/${dest.slug}`, { changefreq: "weekly", priority: "0.8" });
  }

  // Featured curated trip itineraries
  for (const trip of trips) {
    if (!trip.slug) continue;
    xml += urlEntry(`${baseUrl}/travel/trips/${trip.slug}`, { changefreq: "monthly", priority: "0.7" });
  }

  // Dynamic eligible news articles
  for (const a of articlesData.items) {
    if (!isArticleEligible(a)) continue;
    const url = a.country === "KH" ? `${baseUrl}/cambodia/news/${a.slug}` : `${baseUrl}/world/news/${a.slug}`;
    xml += urlEntry(url, {
      lastmod: a.updated_at ? a.updated_at.substring(0, 10) : new Date().toISOString().substring(0, 10),
      changefreq: "daily",
      priority: "0.7",
    });
  }

  // Dynamic visual discoveries
  for (const d of discoveriesData.items) {
    if (!d.slug) continue;
    xml += urlEntry(`${baseUrl}/discover/${d.slug}`, { changefreq: "weekly", priority: "0.7" });
  }

  // Dynamic tools (skip retired utilities, duplicate cv-builder URL, and noindex wrappers)
  for (const t of tools) {
    if (!t.slug || t.slug === "cv-builder" || isRetiredToolSlug(t.slug) || NOINDEX_TOOL_SLUGS.has(t.slug)) {
      continue;
    }
    xml += urlEntry(`${baseUrl}/tools/${t.slug}`, { changefreq: "monthly", priority: "0.6" });
  }

  xml += `</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
