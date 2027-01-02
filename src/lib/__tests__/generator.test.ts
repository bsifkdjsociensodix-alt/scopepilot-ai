import { describe, expect, it } from "vitest";
import {
  briefFromTemplate,
  createProposal,
  defaultLineItems,
  emptyBrief,
  generateSections,
} from "../generator";
import { calculateTotals } from "../pricing";
import { TEMPLATES, getTemplate } from "../templates";

const brief = emptyBrief({
  clientName: "Mara",
  clientCompany: "Northwind Studio",
  projectTitle: "Marketing website redesign",
  projectDescription: "We need a faster site that explains three services.",
  services: ["Website strategy", "UI design"],
  deliverables: ["Sitemap", "Five page designs", "Responsive build"],
  exclusions: ["Copywriting"],
  timelineWeeks: 6,
  budget: 6000,
  estimatedHours: 60,
  revisionRounds: 2,
  industry: "Professional services",
});

describe("generateSections", () => {
  it("produces the nine core sections in order", () => {
    const sections = generateSections(brief);
    expect(sections.map((s) => s.id)).toEqual([
      "summary",
      "objectives",
      "understanding",
      "scope",
      "deliverables",
      "timeline",
      "pricing",
      "revisions",
      "exclusions",
      "next",
    ]);
  });

  it("uses the client company and project title in the summary", () => {
    const [summary] = generateSections(brief);
    const text = summary.blocks.join(" ");
    expect(text).toContain("Northwind Studio");
    expect(text).toContain("Marketing website redesign");
  });

  it("names the revision allowance and extra round price", () => {
    const revisions = generateSections(brief).find((s) => s.id === "revisions")!;
    const text = [...revisions.blocks, ...revisions.bullets].join(" ");
    expect(text).toContain("2 rounds");
    expect(text).toContain(String(brief.extraRoundPrice));
  });

  it("lists the exclusions", () => {
    const exclusions = generateSections(brief).find((s) => s.id === "exclusions")!;
    expect(exclusions.bullets).toContain("Copywriting");
  });

  it("is deterministic for the same brief", () => {
    expect(generateSections(brief)).toEqual(generateSections(brief));
  });

  it("falls back to placeholders for an empty brief", () => {
    const sections = generateSections(emptyBrief());
    expect(sections.length).toBeGreaterThan(0);
    expect(sections[0].blocks[0]).toContain("the client");
  });
});

describe("line items and totals", () => {
  it("splits the budget across service areas and matches the budget", () => {
    const items = defaultLineItems(brief, "website-design-proposal");
    expect(items).toHaveLength(2);
    const totals = calculateTotals({
      mode: "fixed",
      lineItems: items,
      discountPercent: 0,
      taxPercent: 0,
      hourlyRate: 95,
      estimatedHours: 60,
    });
    expect(Math.round(totals.subtotal)).toBe(6000);
  });
});

describe("createProposal", () => {
  it("builds a complete draft with pricing, milestones and a generated flag", () => {
    const proposal = createProposal(brief, "website-design-proposal");
    expect(proposal.status).toBe("draft");
    expect(proposal.sections.length).toBeGreaterThan(5);
    expect(proposal.milestones).toHaveLength(3);
    expect(proposal.generatedBy).toBe("demo-rules");
    expect(proposal.theme).toBe("navy");
    expect(proposal.lineItems.length).toBe(2);
  });

  it("preserves the brief", () => {
    const proposal = createProposal(brief, "video-editing-proposal");
    expect(proposal.brief.clientCompany).toBe("Northwind Studio");
    expect(proposal.brief.budget).toBe(6000);
  });
});

describe("template catalogue", () => {
  it("has unique slugs", () => {
    const slugs = TEMPLATES.map((t) => t.slug);
    expect(slugs.length).toBeGreaterThanOrEqual(8);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("gives every template a real scope list and exclusions", () => {
    for (const t of TEMPLATES) {
      expect(t.deliverables.length, t.slug).toBeGreaterThanOrEqual(5);
      expect(t.exclusions.length, t.slug).toBeGreaterThanOrEqual(4);
      expect(t.sectionPlan.length, t.slug).toBeGreaterThanOrEqual(7);
      expect(t.defaultPrice, t.slug).toBeGreaterThan(0);
    }
  });

  it("prefills a brief from a template", () => {
    const partial = briefFromTemplate("logo-design-proposal");
    expect(partial.deliverables?.length).toBeGreaterThan(0);
    expect(partial.exclusions?.length).toBeGreaterThan(0);
    expect(getTemplate("logo-design-proposal")?.category).toBe("Brand");
  });

  it("returns nothing for an unknown template", () => {
    expect(briefFromTemplate("nope")).toEqual({});
  });
});
