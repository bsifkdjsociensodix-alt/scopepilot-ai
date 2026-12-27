import { sitemapResponse } from "@/lib/sitemaps";

/**
 * /sitemap1.xml — chunk 2 of 3 (see src/lib/sitemaps.ts). Submitted
 * to Google Search Console alongside /sitemap.xml and the sibling file.
 * An explicit static route is used because the app-level [country]
 * segment would otherwise capture "sitemap1.xml".
 */
export const dynamic = "force-static";

export function GET() {
  return sitemapResponse("sitemap1.xml");
}
