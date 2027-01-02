/**
 * Central SEO page registry — the single source of truth for every public
 * page's metadata, keyword target, indexability and structured data.
 *
 * Everything downstream reads from here: the sitemap, the localized
 * pages' hreflang cluster, the SEO admin dashboard and the validation tests.
 * A future page only needs a data entry (template / guide / country / use
 * case / static path) to inherit canonicals, sitemap inclusion, breadcrumbs
 * and validation automatically.
 */
import { AUDIENCES } from "@/lib/audiences";
import { COUNTRIES } from "@/lib/countries";
import { GUIDES } from "@/lib/guides";
import {
  COUNTRY_LOCALES,
  hreflangCluster,
  localizedDescription,
  localizedTitle,
  localePath,
} from "@/lib/international";
import { SITE } from "@/lib/site";
import { TEMPLATES } from "@/lib/templates";
import { USE_CASES } from "@/lib/use-cases";

export type SeoPageType =
  | "home"
  | "static"
  | "template"
  | "guide"
  | "country-guide"
  | "country-locale"
  | "audience"
  | "use-case"
  | "tool"
  | "legal";

export type SeoPage = {
  path: string;
  title: string;
  description: string;
  type: SeoPageType;
  indexable: boolean;
  locale: string;
  language: string;
  countryCode?: string;
  primaryKeyword: string;
  schemaTypes: string[];
  updated: string;
};

const U = SITE.updated;

function staticPage(
  path: string,
  title: string,
  description: string,
  primaryKeyword: string,
  schemaTypes: string[] = [],
  type: SeoPageType = "static",
): SeoPage {
  return {
    path, title, description, type, indexable: true,
    locale: "en", language: "en", primaryKeyword, schemaTypes, updated: U,
  };
}

const STATIC_SEO_PAGES: SeoPage[] = [
  staticPage("", "Freelance proposal software, templates & tools",
    "ScopePilot AI turns a client brief into a priced proposal with counted deliverables, milestones, revision limits and change-request rules. Free templates and tools — no account needed.", "proposal software for freelancers",
    ["Organization", "WebSite", "SoftwareApplication", "FAQPage"], "home"),
  staticPage("/features", "Proposal software features: scope, pricing, milestones",
    "Proposal scope, pricing, milestones and a written change-request path. See what ScopePilot AI does and what it deliberately does not do.",
    "proposal software features", ["BreadcrumbList"]),
  staticPage("/how-it-works", "How to write a proposal: brief to signed scope",
    "Turn a client brief into a priced proposal in five steps: scope, price, milestones, revisions and a change-request path.",
    "how to write a proposal", ["HowTo", "BreadcrumbList"]),
  staticPage("/templates", "Free proposal templates for web design & video",
    "Free proposal templates for websites, WordPress, video editing, graphic design, logos, social media, SEO and branding.",
    "proposal templates", ["CollectionPage", "BreadcrumbList"]),
  staticPage("/pricing", "Pricing: free proposal workspace",
    "ScopePilot AI is free in this build. Studio and Agency plans are planned, not on sale — read what is real today.",
    "proposal software pricing", ["Product", "BreadcrumbList"]),
  staticPage("/about", "About ScopePilot AI",
    "What ScopePilot AI is, who maintains it, and the content rules behind this site: no invented statistics, reviews or customer counts.",
    "about ScopePilot AI", ["AboutPage", "BreadcrumbList"]),
  staticPage("/contact", "Contact",
    "Contact ScopePilot AI about the workspace, templates or a correction to a guide. Email and response expectations.",
    "contact ScopePilot AI", ["ContactPage", "BreadcrumbList"]),
  staticPage("/help", "Help center",
    "Answers about creating proposals, pricing, templates, the workspace editor and exporting a PDF.",
    "proposal help", ["FAQPage", "BreadcrumbList"]),
  staticPage("/resources", "Proposal, pricing and client guides",
    "Practical guides on proposal writing, scope creep, pricing, follow-up and international proposals.",
    "freelance proposal guides", ["CollectionPage", "BreadcrumbList"]),
  staticPage("/editorial", "Editorial policy",
    "How ScopePilot AI writes and reviews content: sources, dates, what we will not publish, and how to suggest a correction.",
    "editorial policy", ["BreadcrumbList"]),
  staticPage("/faq", "Frequently asked questions",
    "Direct answers about ScopePilot AI: cost, data storage, AI demo mode, PDF export and what is not built yet.",
    "ScopePilot AI FAQ", ["FAQPage", "BreadcrumbList"]),
  staticPage("/tools", "Free tools for freelancers: pricing & quotes",
    "Free browser tools: proposal health check, pricing calculator, scope creep cost, quote and timeline generators.",
    "free freelance tools", ["CollectionPage", "BreadcrumbList"]),
  staticPage("/tools/proposal-health-check", "Proposal health check: free 12-point score",
    "Score a draft proposal against 12 checks: counted scope, price clarity, milestones, revisions and a change path.",
    "proposal health check", ["FAQPage"]),
  staticPage("/tools/pricing-calculator", "Freelance pricing calculator, free with no sign-up",
    "Estimate a project price from hours, rate, expenses and a buffer, then see the effect of discounts and tax.",
    "freelance pricing calculator", ["FAQPage"]),
  staticPage("/tools/scope-creep-calculator", "Scope creep cost calculator for freelancers",
    "Count the unpaid hours extra requests would add and what they would cost at your rate.",
    "scope creep calculator", ["FAQPage"]),
  staticPage("/tools/quote-generator", "Free quote generator: line items, tax and total",
    "Turn line items into a clean quote with subtotal, tax treatment and a total.",
    "quote generator for freelancers", ["FAQPage"]),
  staticPage("/tools/scope-generator", "Scope of work generator: counted deliverables, free",
    "Turn a project title and a list of deliverables into a written scope statement with an out-of-scope clause. Runs in demo mode by default and labels its output.",
    "scope of work generator", ["FAQPage"]),
  staticPage("/tools/timeline-generator", "Project timeline generator: milestones with review points",
    "Build a milestone timeline in working days from project size and review windows.",
    "project timeline generator", ["FAQPage"]),
  staticPage("/tools/service-description", "Service description writer: inclusions, exclusions, revisions",
    "Write a clear service description with inclusions, exclusions and a revision limit.",
    "service description writer", ["FAQPage"]),
  staticPage("/tools/email-writer", "Client email writer: cover letter & polite follow-up",
    "Draft a proposal cover email or a polite follow-up from your project details.",
    "proposal follow-up email", ["FAQPage"]),
  staticPage("/countries", "Proposal software by country: 8 local guides",
    "Country guides for writing proposals abroad: currency, tax wording, payment terms and document checklists for 8 markets, plus all localized entry pages.",
    "proposal templates by country", ["CollectionPage", "BreadcrumbList"]),
  staticPage("/use-cases", "Proposal use cases for freelancers",
    "How freelancers, agencies and studios use a structured proposal: counted scope, milestones and revisions.",
    "freelance proposal use cases", ["CollectionPage", "BreadcrumbList"]),
  staticPage("/privacy", "Privacy policy",
    "What data ScopePilot AI stores, where it lives, and what leaves your browser.",
    "privacy policy", [], "legal"),
  staticPage("/terms", "Terms of service",
    "The terms for using ScopePilot AI templates, tools and workspace.",
    "terms of service", [], "legal"),
  staticPage("/cookies", "Cookie policy",
    "Which cookies and local storage this site uses, and how to control them.",
    "cookie policy", [], "legal"),
  staticPage("/refund-policy", "Refund policy",
    "ScopePilot AI is free in this build, so there is nothing to refund. This page states the policy plainly.",
    "refund policy", [], "legal"),
];

/** Workspace pages are real pages too — registered as non-indexable. */
export const NON_INDEXABLE_PATHS: { path: string; reason: string }[] = [
  { path: "/app", reason: "Workspace (noindex)" },
  { path: "/app/proposals", reason: "Workspace (noindex)" },
  { path: "/app/proposals/new", reason: "Workspace (noindex)" },
  { path: "/app/proposals/[id]", reason: "Workspace editor (noindex)" },
  { path: "/app/clients", reason: "Workspace (noindex)" },
  { path: "/app/templates", reason: "Workspace (noindex)" },
  { path: "/app/tools", reason: "Workspace (noindex)" },
];

export const SEO_PAGES: SeoPage[] = [
  ...STATIC_SEO_PAGES,
  ...TEMPLATES.map((t): SeoPage => ({
    path: `/templates/${t.slug}`,
    title: `Free ${t.name} template`,
    description: `${t.tagline} Free template with ${t.deliverables.length} deliverables, ${t.exclusions.length} exclusions and ${t.revisionRounds} revision rounds.`,
    type: "template", indexable: true, locale: "en", language: "en",
    primaryKeyword: `${t.name.toLowerCase()} template`,
    schemaTypes: ["BreadcrumbList", "FAQPage"],
    updated: t.updated,
  })),
  ...GUIDES.map((g): SeoPage => ({
    path: `/resources/${g.slug}`,
    title: g.seoTitle ?? g.title,
    description: g.description,
    type: "guide", indexable: true, locale: "en", language: "en",
    primaryKeyword: g.title.toLowerCase(),
    schemaTypes: ["Article", "BreadcrumbList"],
    updated: g.updated,
  })),
  ...COUNTRIES.map((c): SeoPage => ({
    path: `/countries/${c.slug}`,
    title: c.metaTitle,
    description: c.metaDescription,
    type: "country-guide", indexable: true, locale: "en", language: "en",
    countryCode: c.shortName,
    primaryKeyword: `proposal software ${c.name.toLowerCase()}`,
    schemaTypes: ["WebPage", "BreadcrumbList", "FAQPage"],
    updated: U,
  })),
  ...COUNTRY_LOCALES.map((c): SeoPage => ({
    path: localePath(c),
    title: localizedTitle(c),
    description: localizedDescription(c),
    type: "country-locale", indexable: true, locale: c.locale, language: c.language,
    countryCode: c.iso,
    // Localized title as the keyword target: distinct from the English
    // country guide, so the two pages never cannibalize each other.
    primaryKeyword: localizedTitle(c).toLowerCase(),
    schemaTypes: ["WebPage", "BreadcrumbList", "FAQPage"],
    updated: U,
  })),
  ...AUDIENCES.map((a): SeoPage => ({
    path: `/for/${a.slug}`,
    title: a.metaTitle,
    description: a.metaDescription,
    type: "audience", indexable: true, locale: "en", language: "en",
    primaryKeyword: a.metaTitle.toLowerCase(),
    schemaTypes: ["WebPage", "BreadcrumbList"],
    updated: U,
  })),
  ...USE_CASES.map((u): SeoPage => ({
    path: `/use-cases/${u.slug}`,
    title: u.metaTitle,
    description: u.metaDescription,
    type: "use-case", indexable: true, locale: "en", language: "en",
    // Distinct from the home page target ("proposal software for freelancers")
    // so the use-case page does not cannibalize it.
    primaryKeyword: `proposals for ${u.label.toLowerCase()}`,
    schemaTypes: ["WebPage", "BreadcrumbList", "FAQPage"],
    updated: U,
  })),
];

export function getSeoPage(path: string): SeoPage | undefined {
  return SEO_PAGES.find((p) => p.path === path);
}

export function indexablePages(): SeoPage[] {
  return SEO_PAGES.filter((p) => p.indexable);
}

export function hreflangForPath(path: string): Record<string, string> | undefined {
  const page = getSeoPage(path);
  if (!page) return undefined;
  if (page.type === "country-locale" || (page.type === "home" && path === "")) {
    return hreflangCluster();
  }
  return undefined;
}

export type SeoIssue = { path: string; field: string; message: string; severity: "error" | "warning" };

/** Publish-time validation for one page. Used by tests and the dashboard. */
export function validateSeoPage(page: SeoPage): SeoIssue[] {
  const issues: SeoIssue[] = [];
  const add = (field: string, message: string, severity: "error" | "warning" = "error") =>
    issues.push({ path: page.path || "/", field, message, severity });

  if (!page.title.trim()) add("title", "Missing SEO title");
  else {
    if (page.title.length < 10) add("title", `Title too short (${page.title.length} chars)`, "warning");
    if (page.title.length > 70) add("title", `Title over 70 chars (${page.title.length})`, "warning");
  }
  if (!page.description.trim()) add("description", "Missing meta description");
  else {
    if (page.description.length < 50) add("description", `Description too short (${page.description.length} chars)`, "warning");
    if (page.description.length > 320) add("description", `Description over 320 chars (${page.description.length})`, "warning");
  }
  if (!page.path.startsWith("/") && page.path !== "") add("path", "Path must start with /");
  if (page.type === "country-locale" && !hreflangForPath(page.path)) {
    add("hreflang", "Country locale page is missing its hreflang cluster");
  }
  if ((page.path.includes(" ") || page.path.includes("?")) && page.path !== "") {
    add("path", "Path contains spaces or query strings");
  }
  return issues;
}

export type SeoHealthReport = {
  totalPages: number;
  indexablePages: number;
  nonIndexablePages: number;
  issues: SeoIssue[];
  duplicateTitles: string[];
  duplicateDescriptions: string[];
  duplicateKeywords: string[];
  score: number;
  byType: Record<string, number>;
  byCountry: Record<string, number>;
  byLanguage: Record<string, number>;
  sitemapPages: number;
};

function duplicates(values: string[]): string[] {
  const seen = new Set<string>();
  const dupes = new Set<string>();
  for (const v of values) {
    const key = v.trim().toLowerCase();
    if (seen.has(key)) dupes.add(v);
    seen.add(key);
  }
  return [...dupes];
}

export function seoHealthReport(): SeoHealthReport {
  const issues = SEO_PAGES.flatMap(validateSeoPage);
  const byType: Record<string, number> = {};
  const byCountry: Record<string, number> = {};
  const byLanguage: Record<string, number> = {};
  for (const p of SEO_PAGES) {
    byType[p.type] = (byType[p.type] ?? 0) + 1;
    byLanguage[p.language] = (byLanguage[p.language] ?? 0) + 1;
    if (p.countryCode) byCountry[p.countryCode] = (byCountry[p.countryCode] ?? 0) + 1;
  }
  const dupTitles = duplicates(SEO_PAGES.map((p) => p.title));
  const dupDescs = duplicates(SEO_PAGES.map((p) => p.description));
  const dupKeywords = duplicates(SEO_PAGES.map((p) => p.primaryKeyword));
  const errorCount = issues.filter((i) => i.severity === "error").length;
  // Health = pages that pass validation, minus duplicate-content penalties.
  const passing = SEO_PAGES.filter((p) => !issues.some((i) => i.path === (p.path || "/"))).length;
  const penalty = dupTitles.length * 2 + dupDescs.length * 2 + dupKeywords.length;
  const score = Math.max(
    0,
    Math.round(((passing - penalty) / Math.max(1, SEO_PAGES.length)) * 100) - errorCount,
  );
  return {
    totalPages: SEO_PAGES.length,
    indexablePages: indexablePages().length,
    nonIndexablePages: NON_INDEXABLE_PATHS.length,
    issues,
    duplicateTitles: dupTitles,
    duplicateDescriptions: dupDescs,
    duplicateKeywords: dupKeywords,
    score: Math.min(100, score),
    byType,
    byCountry,
    byLanguage,
    sitemapPages: indexablePages().length,
  };
}

/**
 * Internal-link integrity across data-driven pages: every template, guide or
 * tool referenced by country / use-case data must resolve to a real page.
 * Returns broken references (empty when the catalogue is healthy).
 */
export function brokenInternalLinks(): { from: string; to: string }[] {
  const known = new Set(SEO_PAGES.map((p) => p.path || "/"));
  known.add("/app");
  known.add("/app/proposals/new");
  const broken: { from: string; to: string }[] = [];
  const check = (from: string, to: string) => {
    const clean = to.split("#")[0];
    if (!known.has(clean)) broken.push({ from, to });
  };
  for (const c of COUNTRIES) {
    for (const slug of c.templateSlugs) check(`/countries/${c.slug}`, `/templates/${slug}`);
  }
  for (const u of USE_CASES) {
    for (const slug of u.templateSlugs) check(`/use-cases/${u.slug}`, `/templates/${slug}`);
    for (const slug of u.guideSlugs) check(`/use-cases/${u.slug}`, `/resources/${slug}`);
    for (const link of u.toolLinks) check(`/use-cases/${u.slug}`, link.href);
  }
  for (const g of GUIDES) {
    for (const slug of g.related) check(`/resources/${g.slug}`, `/resources/${slug}`);
  }
  for (const loc of COUNTRY_LOCALES) {
    for (const slug of loc.templateSlugs) check(localePath(loc), `/templates/${slug}`);
    if (loc.guideSlug) check(localePath(loc), `/countries/${loc.guideSlug}`);
  }
  for (const a of AUDIENCES) {
    for (const slug of a.templateSlugs ?? []) check(`/for/${a.slug}`, `/templates/${slug}`);
  }
  return broken;
}
