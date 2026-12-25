import { SITE } from "@/lib/site";

/**
 * Sitemap index at /sitemap.xml. Children are explicit route handlers
 * under src/app/sitemap/: 0.xml core pages, 1.xml templates & guides,
 * 2.xml country locales (entries built in src/lib/sitemaps.ts).
 * An explicit static route is used because the app-level [country]
 * segment would otherwise capture "sitemap.xml".
 */
export const dynamic = "force-static";

export function GET() {
  const base = SITE.url.replace(/\/$/, "");
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...[0, 1, 2].map(
      (id) => `  <sitemap><loc>${base}/sitemap/${id}.xml</loc></sitemap>`,
    ),
    "</sitemapindex>",
    "",
  ].join("\n");
  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
