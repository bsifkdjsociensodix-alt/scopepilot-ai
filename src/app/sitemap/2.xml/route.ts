import { sitemapResponse } from "@/lib/sitemaps";

export const dynamic = "force-static";

/** Child sitemap 2.xml — see src/lib/sitemaps.ts for the partition rules. */
export function GET() {
  return sitemapResponse(2);
}
