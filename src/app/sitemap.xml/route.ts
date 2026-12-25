import { sitemapResponse } from "@/lib/sitemaps";

/**
 * The one and only sitemap: /sitemap.xml lists every indexable page
 * directly (entries built in src/lib/sitemaps.ts from the SEO registry).
 * An explicit static route is used because the app-level [country]
 * segment would otherwise capture "sitemap.xml".
 */
export const dynamic = "force-static";

export function GET() {
  return sitemapResponse();
}
