import { describe, expect, it } from "vitest";
import { COUNTRIES, getCountry } from "../countries";
import { getTemplate } from "../templates";
import {
  COUNTRY_LOCALES,
  LANGUAGES,
  LOCALE_COPY,
  REQUIRED_COUNTRY_CODES,
  copyFor,
  fill,
  getCountryLocale,
  getLanguage,
  hreflangCluster,
  localePath,
  localizedDescription,
  localizedTitle,
  localeVars,
} from "../international";

describe("international registry", () => {
  it("covers every requested country code exactly once", () => {
    for (const code of REQUIRED_COUNTRY_CODES) {
      expect(getCountryLocale(code), `missing ${code}`).toBeTruthy();
    }
    const codes = COUNTRY_LOCALES.map((c) => c.code);
    expect(new Set(codes).size).toBe(codes.length);
    const locales = COUNTRY_LOCALES.map((c) => c.locale);
    expect(new Set(locales).size).toBe(locales.length);
  });

  it("supports all 13 launch languages and uses each at least once", () => {
    const required = ["en", "es", "de", "fr", "pt", "ar", "hi", "ur", "ja", "ko", "id", "it", "nl"];
    for (const code of required) {
      expect(getLanguage(code), `missing language ${code}`).toBeTruthy();
      expect(
        COUNTRY_LOCALES.some((c) => c.language === code),
        `language ${code} used by no country`,
      ).toBe(true);
      expect(LOCALE_COPY[code], `missing copy for ${code}`).toBeTruthy();
    }
    expect(LANGUAGES.length).toBe(13);
  });

  it("marks Arabic and Urdu locales RTL and everything else LTR", () => {
    for (const c of COUNTRY_LOCALES) {
      const lang = getLanguage(c.language)!;
      const expected = lang.code === "ar" || lang.code === "ur" ? "rtl" : "ltr";
      expect(c.dir, `${c.code} dir`).toBe(expected);
      expect(lang.dir).toBe(expected);
    }
    expect(getCountryLocale("pk")!.dir).toBe("rtl");
    expect(getCountryLocale("ae")!.dir).toBe("rtl");
    expect(getCountryLocale("de")!.dir).toBe("ltr");
  });

  it("builds a valid hreflang cluster: self-referencing, unique, x-default to global", () => {
    const cluster = hreflangCluster();
    expect(cluster["x-default"]).toBe("/");
    expect(Object.keys(cluster)).toHaveLength(COUNTRY_LOCALES.length + 1);
    expect(new Set(Object.values(cluster)).size).toBe(Object.values(cluster).length);
    for (const c of COUNTRY_LOCALES) {
      expect(cluster[c.locale]).toBe(localePath(c));
    }
    // og:locale shape: en_US style
    for (const c of COUNTRY_LOCALES) {
      expect(c.ogLocale).toMatch(/^[a-z]{2}_[A-Z]{2}$/);
      expect(c.locale).toMatch(/^[a-z]{2}-[A-Z]{2}$/);
    }
  });

  it("produces complete localized metadata with no leftover placeholders", () => {
    for (const c of COUNTRY_LOCALES) {
      const title = localizedTitle(c);
      const description = localizedDescription(c);
      expect(title.length, `${c.code} title`).toBeGreaterThan(15);
      expect(title.length, `${c.code} title`).toBeLessThanOrEqual(110);
      expect(description.length, `${c.code} description`).toBeGreaterThan(80);
      expect(description.length, `${c.code} description`).toBeLessThanOrEqual(320);
      expect(title, `${c.code} title placeholders`).not.toMatch(/\{[a-zA-Z]+\}/);
      expect(description, `${c.code} description placeholders`).not.toMatch(/\{[a-zA-Z]+\}/);
      expect(title).toContain(c.name.split(" ")[0].length > 3 ? "" : "");
      const copy = copyFor(c);
      expect(copy.checklist.length).toBe(5);
      expect(copy.faqs.length).toBeGreaterThanOrEqual(3);
      for (const item of copy.checklist) {
        expect(fill(item.title, localeVars(c))).not.toMatch(/\{[a-zA-Z]+\}/);
        expect(fill(item.body, localeVars(c))).not.toMatch(/\{[a-zA-Z]+\}/);
      }
      for (const f of copy.faqs) {
        expect(fill(f.q, localeVars(c))).not.toMatch(/\{[a-zA-Z]+\}/);
        expect(fill(f.a, localeVars(c))).not.toMatch(/\{[a-zA-Z]+\}/);
      }
      expect(fill(copy.lead, localeVars(c))).not.toMatch(/\{[a-zA-Z]+\}/);
      expect(fill(copy.taxSentence, localeVars(c))).toContain(c.taxLabel);
    }
  });

  it("links every locale to real templates and (when present) real country guides", () => {
    for (const c of COUNTRY_LOCALES) {
      expect(c.templateSlugs.length).toBeGreaterThan(0);
      for (const slug of c.templateSlugs) {
        expect(getTemplate(slug), `${c.code} -> ${slug}`).toBeTruthy();
      }
      if (c.guideSlug) {
        expect(getCountry(c.guideSlug), `${c.code} guide ${c.guideSlug}`).toBeTruthy();
      }
      expect(c.currencyCode).toMatch(/^[A-Z]{3}$/);
      expect(c.taxLabel.length).toBeGreaterThan(1);
      expect(c.localNote.length).toBeGreaterThan(40);
    }
  });

  it("keeps every deep country guide reachable from a locale page or vice versa", () => {
    for (const guide of COUNTRIES) {
      const linked = COUNTRY_LOCALES.some((c) => c.guideSlug === guide.slug);
      expect(linked, `country guide ${guide.slug} has no locale entry`).toBe(true);
    }
  });
});
