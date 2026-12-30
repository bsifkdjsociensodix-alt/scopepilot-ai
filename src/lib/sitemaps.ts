import { hreflangCluster } from "@/lib/international";
import { indexablePages, type SeoPage } from "@/lib/seo-registry";
import { absoluteUrl } from "@/lib/seo";

/**
 * The single sitemap served at /sitemap.xml: every indexable page (core
 * pages, templates, guides, tools, audiences, use cases, country guides
 * and country locales) in one file, generated from the SEO registry so
 * new pages enter automatically. Home and country-locale entries carry
 * hreflang alternates. (Earlier builds split this into sitemap.xml /
 * sitemap1.xml / sitemap2.xml for separate Search Console submission;
 * the owner consolidated back to one file in 0.4.24.)
 */
export type SitemapEntry = {
  url: string;
  lastModified: string;
  changeFrequency: string;
  priority: number;
  languages?: Record<string, string>;
};

function entry(page: SeoPage): SitemapEntry {
  const priority =
    page.path === "" ? 1
    : page.type === "legal" ? 0.3
    : page.type === "template" || page.type === "country-locale" ? 0.8
    : 0.7;
  const withLanguages = page.path === "" || page.type === "country-locale";
  return {
    url: absoluteUrl(page.path || "/"),
    lastModified: new Date(page.updated).toISOString().slice(0, 10),
    changeFrequency: page.path === "" ? "weekly" : "monthly",
    priority,
    ...(withLanguages
      ? {
          languages: Object.fromEntries(
            Object.entries(hreflangCluster()).map(([k, v]) => [k, absoluteUrl(v)]),
          ),
        }
      : {}),
  };
}

export function sitemapEntries(): SitemapEntry[] {
  return indexablePages().map(entry);
}

export const SITEMAP_FILES = ["sitemap.xml"] as const;
export type SitemapFile = (typeof SITEMAP_FILES)[number];

function esc(v: string): string {
  return v
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function sitemapXml(entries: SitemapEntry[] = sitemapEntries()): string {
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ];
  for (const e of entries) {
    lines.push("  <url>");
    lines.push(`    <loc>${esc(e.url)}</loc>`);
    if (e.languages) {
      for (const [hreflang, href] of Object.entries(e.languages)) {
        lines.push(
          `    <xhtml:link rel="alternate" hreflang="${esc(hreflang)}" href="${esc(href)}" />`,
        );
      }
    }
    lines.push(`    <lastmod>${e.lastModified}</lastmod>`);
    lines.push(`    <changefreq>${e.changeFrequency}</changefreq>`);
    lines.push(`    <priority>${e.priority.toFixed(1)}</priority>`);
    lines.push("  </url>");
  }
  lines.push("</urlset>", "");
  return lines.join("\n");
}

export function sitemapResponse(): Response {
  return new Response(sitemapXml(sitemapEntries()), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
