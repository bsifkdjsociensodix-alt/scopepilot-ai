import type { Metadata } from "next";
import { SeoDashboard } from "@/components/seo-dashboard";
import {
  NON_INDEXABLE_PATHS,
  SEO_PAGES,
  brokenInternalLinks,
  seoHealthReport,
} from "@/lib/seo-registry";

export const metadata: Metadata = {
  title: "SEO dashboard",
  robots: { index: false, follow: false },
};

/**
 * SEO admin dashboard (workspace, noindex). All figures come from the SEO
 * registry — no analytics are invented. Anything that needs external
 * credentials (GA4, Search Console performance) is labelled not connected.
 */
export default function SeoAdminPage() {
  const report = seoHealthReport();
  const integrations = {
    ga4: Boolean(process.env.NEXT_PUBLIC_GA_ID),
    googleVerification: Boolean(process.env.GOOGLE_SITE_VERIFICATION),
    bingVerification: Boolean(process.env.BING_SITE_VERIFICATION),
    indexNow: Boolean(process.env.INDEXNOW_KEY),
    adsense: Boolean(process.env.NEXT_PUBLIC_ADSENSE_CLIENT),
  };
  return (
    <SeoDashboard
      report={report}
      brokenLinks={brokenInternalLinks()}
      nonIndexable={NON_INDEXABLE_PATHS}
      integrations={integrations}
      pages={SEO_PAGES.map((p) => ({
        path: p.path || "/",
        title: p.title,
        description: p.description,
        type: p.type,
        locale: p.locale,
        countryCode: p.countryCode ?? "",
        primaryKeyword: p.primaryKeyword,
        schemaTypes: p.schemaTypes,
      }))}
    />
  );
}
