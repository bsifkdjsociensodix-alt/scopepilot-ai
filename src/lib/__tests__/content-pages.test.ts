import { describe, expect, it } from "vitest";
import { COUNTRIES } from "../countries";
import { GUIDES, getGuide } from "../guides";
import { getTemplate } from "../templates";
import { USE_CASES } from "../use-cases";

describe("international page map", () => {
  it("has unique slugs in countries, use cases and guides", () => {
    expect(new Set(COUNTRIES.map((c) => c.slug)).size).toBe(COUNTRIES.length);
    expect(new Set(USE_CASES.map((u) => u.slug)).size).toBe(USE_CASES.length);
    expect(new Set(GUIDES.map((g) => g.slug)).size).toBe(GUIDES.length);
  });

  it("links every country page to real templates", () => {
    for (const country of COUNTRIES) {
      expect(country.templateSlugs.length).toBeGreaterThan(0);
      for (const slug of country.templateSlugs) {
        expect(getTemplate(slug), `${country.slug} -> ${slug}`).toBeTruthy();
      }
    }
  });

  it("links every use case to real templates, tools and guides", () => {
    for (const useCase of USE_CASES) {
      expect(useCase.templateSlugs.length).toBeGreaterThan(0);
      expect(useCase.toolLinks.length).toBeGreaterThan(0);
      for (const slug of useCase.templateSlugs) {
        expect(getTemplate(slug), `${useCase.slug} -> template ${slug}`).toBeTruthy();
      }
      for (const slug of useCase.guideSlugs) {
        expect(getGuide(slug), `${useCase.slug} -> guide ${slug}`).toBeTruthy();
      }
      for (const tool of useCase.toolLinks) {
        expect(tool.href.startsWith("/tools/"), `${useCase.slug} -> ${tool.href}`).toBe(true);
      }
    }
  });

  it("links every guide to real related guides", () => {
    for (const guide of GUIDES) {
      for (const slug of guide.related) {
        expect(getGuide(slug), `${guide.slug} -> ${slug}`).toBeTruthy();
      }
    }
  });
});
