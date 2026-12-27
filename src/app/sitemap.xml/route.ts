import { sitemapResponse } from "@/lib/sitemaps";

/**
 * /sitemap.xml — the core-pages chunk (see src/lib/sitemaps.ts for the
 * sitemap1.xml / sitemap2.xml chunks). An explicit static route is used
 * because the app-level [country] segment would otherwise capture
 * "sitemap.xml".
 */
export const dynamic = "force-static";

export function GET() {
  return sitemapResponse("sitemap.xml");
}
