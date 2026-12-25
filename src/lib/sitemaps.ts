import { hreflangCluster } from "@/lib/international";
import { indexablePages, type SeoPage } from "@/lib/seo-registry";
import { absoluteUrl } from "@/lib/seo";

/**
 * Sitemap partitions. Explicit route handlers serve:
 *   /sitemap/0.xml — core pages, audiences, use cases
 *   /sitemap/1.xml — templates, guides, country guides
 *   /sitemap/2.xml — country locale pages (with hreflang alternates)
 * /sitemap.xml (src/app/sitemap.xml/route.ts) is the index pointing here.
 * Generated from the SEO registry, so new pages enter automatically.
 */
export const SITEMAP_IDS = [0, 1, 2] as const;

export type SitemapEntry = {
  url: string;
  lastModified: string;
  changeFrequency: string;
  priority: number;
  languages?: Record<string, string>;
};

function entry(page: SeoPage, withLanguages = false): SitemapEntry {
  const priority =
    page.path === "" ? 1
    : page.type === "legal" ? 0.3
    : page.type === "template" || page.type === "country-locale" ? 0.8
    : 0.7;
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

export function sitemapEntries(id: number): SitemapEntry[] {
  const pages = indexablePages();
  if (id === 0) {
    return pages
      .filter((p) => ["home", "static", "legal", "audience", "use-case", "tool"].includes(p.type))
      .map((p) => entry(p, p.path === ""));
  }
  if (id === 1) {
    return pages
      .filter((p) => ["template", "guide", "country-guide"].includes(p.type))
      .map((p) => entry(p));
  }
  return pages
    .filter((p) => p.type === "country-locale")
    .map((p) => entry(p, true));
}

function esc(v: string): string {
  return v
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function sitemapXml(id: number): string {
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ];
  for (const e of sitemapEntries(id)) {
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

export function sitemapResponse(id: number): Response {
  return new Response(sitemapXml(id), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
