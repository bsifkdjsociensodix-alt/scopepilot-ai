import { sitemapResponse } from "@/lib/sitemaps";

/**
 * /sitemap.xml — the single sitemap with every indexable page (see
 * src/lib/sitemaps.ts). An explicit static route is used because the
 * app-level [country] segment would otherwise capture "sitemap.xml".
 */
export const dynamic = "force-static";

export function GET() {
  return sitemapResponse();
}
