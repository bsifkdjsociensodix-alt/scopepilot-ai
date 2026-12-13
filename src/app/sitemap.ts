import type { MetadataRoute } from "next";
import { AUDIENCES } from "@/lib/audiences";
import { GUIDES } from "@/lib/guides";
import { SITE } from "@/lib/site";
import { TEMPLATES } from "@/lib/templates";

const STATIC_PATHS = [
  "",
  "/features",
  "/how-it-works",
  "/templates",
  "/pricing",
  "/about",
  "/contact",
  "/help",
  "/resources",
  "/editorial",
  "/faq",
  "/tools",
  "/tools/pricing-calculator",
  "/tools/scope-creep-calculator",
  "/tools/quote-generator",
  "/tools/scope-generator",
  "/tools/timeline-generator",
  "/tools/service-description",
  "/tools/email-writer",
  "/privacy",
  "/terms",
  "/cookies",
  "/refund-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Date(SITE.updated);
  const entries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: updated,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority:
      path === ""
        ? 1
        : path.startsWith("/terms") || path.startsWith("/privacy")
          ? 0.3
          : path === "/features" || path === "/templates" || path === "/tools"
            ? 0.9
            : 0.7,
  }));

  for (const a of AUDIENCES) {
    entries.push({
      url: `${SITE.url}/for/${a.slug}`,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  for (const t of TEMPLATES) {
    entries.push({
      url: `${SITE.url}/templates/${t.slug}`,
      lastModified: new Date(t.updated),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  for (const g of GUIDES) {
    entries.push({
      url: `${SITE.url}/resources/${g.slug}`,
      lastModified: new Date(g.updated),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return entries;
}
