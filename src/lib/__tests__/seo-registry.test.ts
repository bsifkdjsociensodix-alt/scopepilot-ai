import { describe, expect, it } from "vitest";
import { SITEMAP_FILES, sitemapEntries, sitemapXml } from "@/lib/sitemaps";
import { parseConsent, trackingConfigured } from "@/lib/consent";
import {
  SEO_PAGES,
  brokenInternalLinks,
  getSeoPage,
  hreflangForPath,
  indexablePages,
  seoHealthReport,
  validateSeoPage,
  type SeoPage,
} from "@/lib/seo-registry";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

describe("SEO registry", () => {
  it("registers unique paths and keeps non-indexable pages out", () => {
    const paths = SEO_PAGES.map((p) => p.path);
    expect(new Set(paths).size).toBe(paths.length);
    expect(indexablePages().every((p) => p.indexable)).toBe(true);
    expect(getSeoPage("/app")).toBeUndefined();
    expect(getSeoPage("/de")?.type).toBe("country-locale");
    expect(getSeoPage("/de")?.language).toBe("de");
  });

  it("has no validation errors on any registered page", () => {
    const errors = SEO_PAGES.flatMap(validateSeoPage).filter((i) => i.severity === "error");
    expect(errors).toEqual([]);
  });

  it("flags a bad future page at validation time", () => {
    const bad: SeoPage = {
      path: "/bad page",
      title: "Hi",
      description: "",
      type: "static",
      indexable: true,
      locale: "en",
      language: "en",
      primaryKeyword: "x",
      schemaTypes: [],
      updated: "2026-12-24",
    };
    const issues = validateSeoPage(bad);
    expect(issues.some((i) => i.field === "description")).toBe(true);
    expect(issues.some((i) => i.field === "path")).toBe(true);
  });

  it("prevents keyword cannibalization: unique titles, descriptions and primary keywords", () => {
    const report = seoHealthReport();
    expect(report.duplicateTitles).toEqual([]);
    expect(report.duplicateDescriptions).toEqual([]);
    expect(report.duplicateKeywords).toEqual([]);
  });

  it("reports a sane health score and full language coverage", () => {
    const report = seoHealthReport();
    expect(report.score).toBeGreaterThan(0);
    expect(report.score).toBeLessThanOrEqual(100);
    expect(report.indexablePages).toBe(indexablePages().length);
    expect(report.sitemapPages).toBe(report.indexablePages);
    const languages = Object.keys(report.byLanguage).sort();
    for (const code of ["en", "es", "de", "fr", "pt", "ar", "hi", "ur", "ja", "ko", "id", "it", "nl"]) {
      expect(languages).toContain(code);
    }
  });

  it("finds no broken internal links in data-driven pages", () => {
    expect(brokenInternalLinks()).toEqual([]);
  });

  it("gives hreflang only to the home page and country locale pages", () => {
    const home = hreflangForPath("");
    expect(home?.["x-default"]).toBe("/");
    const de = hreflangForPath("/de");
    expect(de?.["de-DE"]).toBe("/de");
    expect(de?.["en-US"]).toBe("/us");
    expect(hreflangForPath("/templates/website-design-proposal")).toBeUndefined();
    expect(hreflangForPath("/features")).toBeUndefined();
  });

  it("emits self-referencing canonicals and hreflang through pageMeta", () => {
    const meta = pageMeta({
      title: "Titel",
      description: "Beschreibung",
      path: "/de",
      languages: hreflangForPath("/de"),
      locale: "de_DE",
    });
    expect(meta.alternates?.canonical).toBe("/de");
    const langs = (meta.alternates?.languages ?? {}) as Record<string, string>;
    expect(langs["de-DE"]).toBe("/de");
    expect(langs["x-default"]).toBe("/");
    const og = meta.openGraph as { locale?: string };
    expect(og.locale).toBe("de_DE");
  });
});

describe("sitemap", () => {
  it("lists every indexable page exactly once across the sitemap entries", () => {
    const entries = sitemapEntries();
    const urls = entries.map((e) => e.url);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls).toHaveLength(indexablePages().length);
    expect(urls.some((u) => u.endsWith("/de"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/templates/website-design-proposal"))).toBe(true);
    // Serialized XML: one <loc> per entry inside the <urlset>.
    const xml = sitemapXml();
    expect(xml).toContain("<urlset");
    expect(xml.match(/<loc>/g)).toHaveLength(urls.length);
  });

  it("serves every page from the single sitemap.xml", () => {
    expect(SITEMAP_FILES).toEqual(["sitemap.xml"]);
    const urls = sitemapEntries().map((e) => e.url);
    // Every section lives in the one file: home, templates, tools,
    // guides, country guides and country locales (e.g. /de, /no).
    expect(urls.some((u) => u.endsWith("vercel.app") || u.endsWith("vercel.app/"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/templates/website-design-proposal"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/tools/scope-generator"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/resources/scope-creep"))).toBe(true);
    expect(urls.some((u) => u.includes("/countries/"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/de"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/no"))).toBe(true);
    const xml = sitemapXml();
    expect(xml.match(/<loc>/g)).toHaveLength(urls.length);
  });

  it("puts hreflang alternates on locale and home entries only", () => {
    const entries = sitemapEntries();
    const locales = entries.filter((e) => e.languages);
    expect(locales.length).toBeGreaterThanOrEqual(30);
    for (const e of locales) {
      const langs = e.languages ?? {};
      const self = Object.values(langs).filter((v) => v === e.url);
      expect(self.length).toBe(1);
      expect(langs["x-default"]).toBeTruthy();
    }
    const plain = entries.find((e) => e.url.endsWith("/features"));
    expect(plain?.languages).toBeUndefined();
  });
});

describe("consent", () => {
  it("parses only known choices", () => {
    expect(parseConsent("all")).toBe("all");
    expect(parseConsent("essential")).toBe("essential");
    expect(parseConsent("yes")).toBeNull();
    expect(parseConsent(null)).toBeNull();
    expect(parseConsent(42)).toBeNull();
  });

  it("requires configuration before tracking is considered enabled", () => {
    expect(trackingConfigured(undefined, undefined)).toBe(false);
    expect(trackingConfigured("", "")).toBe(false);
    expect(trackingConfigured("G-ABC123", undefined)).toBe(true);
    expect(trackingConfigured(undefined, "ca-pub-123")).toBe(true);
  });
});
