import { hreflangCluster } from "@/lib/international";
import { indexablePages, type SeoPage } from "@/lib/seo-registry";
import { absoluteUrl } from "@/lib/seo";

/**
 * Sitemaps served at /sitemap.xml, /sitemap1.xml and /sitemap2.xml. The 94
 * indexable pages are split by section so each file can be submitted to
 * Google Search Console on its own: core pages, content detail pages
 * (templates, guides, tools, audiences, use cases) and international pages
 * (country locales and country guides). Home and country-locale entries
 * carry hreflang alternates. Everything is generated from the SEO
 * registry, partitioned by page type, so new pages enter the right file
 * automatically.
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

export const SITEMAP_FILES = ["sitemap.xml", "sitemap1.xml", "sitemap2.xml"] as const;
export type SitemapFile = (typeof SITEMAP_FILES)[number];

/**
 * Which sitemap file a page belongs to. International pages (by type) go
 * to sitemap2.xml; detail pages under templates/resources/tools/for and
 * the audience/use-case sections go to sitemap1.xml; everything else
 * (home, section indexes, legal) stays in sitemap.xml. Path-based for the
 * content chunk because some detail pages are registered as "static".
 */
function chunkOf(page: SeoPage): SitemapFile {
  if (page.type === "country-locale" || page.type === "country-guide") return "sitemap2.xml";
  if (
    page.type === "audience" ||
    page.type === "use-case" ||
    /^\/(templates|resources|tools|for)\//.test(page.path)
  )
    return "sitemap1.xml";
  return "sitemap.xml";
}

/** Entries for one named sitemap file (submitted individually in Search Console). */
export function sitemapChunkEntries(file: SitemapFile): SitemapEntry[] {
  return indexablePages()
    .filter((page) => chunkOf(page) === file)
    .map(entry);
}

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

export function sitemapResponse(file: SitemapFile = "sitemap.xml"): Response {
  return new Response(sitemapXml(sitemapChunkEntries(file)), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
