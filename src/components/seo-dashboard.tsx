"use client";

import { useEffect, useMemo, useState } from "react";
import type { SeoHealthReport } from "@/lib/seo-registry";

type PageRow = {
  path: string;
  title: string;
  description: string;
  type: string;
  locale: string;
  countryCode: string;
  primaryKeyword: string;
  schemaTypes: string[];
};

type Props = {
  report: SeoHealthReport;
  brokenLinks: { from: string; to: string }[];
  nonIndexable: { path: string; reason: string }[];
  integrations: Record<string, boolean>;
  pages: PageRow[];
};

const DRAFT_KEY = "scopepilot.seo.drafts.v1";

function download(name: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

const INTEGRATION_ROWS: { key: string; label: string; env: string }[] = [
  { key: "ga4", label: "Google Analytics 4", env: "NEXT_PUBLIC_GA_ID" },
  { key: "googleVerification", label: "Google Search Console verification", env: "GOOGLE_SITE_VERIFICATION" },
  { key: "bingVerification", label: "Bing Webmaster verification", env: "BING_SITE_VERIFICATION" },
  { key: "indexNow", label: "IndexNow (Bing)", env: "INDEXNOW_KEY" },
  { key: "adsense", label: "Google AdSense", env: "NEXT_PUBLIC_ADSENSE_CLIENT" },
];

export function SeoDashboard({ report, brokenLinks, nonIndexable, integrations, pages }: Props) {
  const [query, setQuery] = useState("");
  const [drafts, setDrafts] = useState<Record<string, { title: string; description: string }>>({});
  const [savedAt, setSavedAt] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(DRAFT_KEY);
      if (raw) setDrafts(JSON.parse(raw) as Record<string, { title: string; description: string }>);
    } catch {
      /* drafts unavailable */
    }
  }, []);

  const saveDrafts = () => {
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(drafts));
      setSavedAt("Saved locally at " + new Date().toLocaleTimeString());
    } catch {
      setSavedAt("Could not save: browser storage unavailable.");
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return pages;
    return pages.filter(
      (p) =>
        p.path.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.primaryKeyword.toLowerCase().includes(q),
    );
  }, [pages, query]);

  const schemaCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of pages) for (const s of p.schemaTypes) counts[s] = (counts[s] ?? 0) + 1;
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [pages]);

  const exportJson = () =>
    download(
      "seo-report.json",
      JSON.stringify({ generatedAt: new Date().toISOString(), report, brokenLinks, pages }, null, 2),
      "application/json",
    );

  const exportCsv = () => {
    const esc = (v: string) => `"${v.replaceAll('"', '""')}"`;
    const rows = [
      ["path", "title", "description", "type", "locale", "country", "primaryKeyword", "schema"].join(","),
      ...pages.map((p) =>
        [p.path, p.title, p.description, p.type, p.locale, p.countryCode, p.primaryKeyword, p.schemaTypes.join("|")]
          .map(esc)
          .join(","),
      ),
    ];
    download("seo-pages.csv", rows.join("\n"), "text/csv");
  };

  const stat = (label: string, value: string | number, hint?: string) => (
    <div className="rounded-card border border-line bg-white p-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-text-faint">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
      {hint ? <p className="mt-1 text-[12px] text-text-faint">{hint}</p> : null}
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-8">
      <p className="eyebrow text-accent">Admin · SEO</p>
      <h1 className="display mt-2 text-3xl">SEO dashboard</h1>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-text-muted">
        Live figures from the page registry — the same source as the sitemap and hreflang cluster.
        No traffic or ranking data is shown because no analytics property is connected; anything
        unavailable is labelled as such below.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {stat("Health score", `${report.score} / 100`, "Validation pass rate minus duplicate penalties")}
        {stat("Total pages", report.totalPages)}
        {stat("Indexable", report.indexablePages, "Included in sitemap index")}
        {stat("Non-indexable", report.nonIndexablePages, "Workspace, noindex")}
        {stat("Broken internal links", brokenLinks.length, brokenLinks.length ? "See list below" : "Registry-wide check passed")}
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface-sunken" role="img" aria-label={`SEO health score ${report.score} out of 100`}>
        <div className="h-full bg-accent" style={{ width: `${report.score}%` }} />
      </div>

      <section className="mt-10" aria-labelledby="seo-state">
        <h2 id="seo-state" className="text-lg font-semibold">Checks</h2>
        <div className="mt-3 grid gap-4 lg:grid-cols-2">
          <div className="rounded-card border border-line bg-white p-5">
            <h3 className="font-semibold">Metadata validation</h3>
            {report.issues.length === 0 ? (
              <p className="mt-2 text-sm text-text-muted">Every registered page has a title and description within length limits.</p>
            ) : (
              <ul className="mt-2 space-y-1.5 text-sm text-text-muted">
                {report.issues.slice(0, 12).map((i, idx) => (
                  <li key={idx}>
                    <code className="text-text">{i.path}</code> — {i.field}: {i.message}
                  </li>
                ))}
                {report.issues.length > 12 ? <li>…and {report.issues.length - 12} more in the export.</li> : null}
              </ul>
            )}
            <h3 className="mt-5 font-semibold">Duplicates (cannibalization guard)</h3>
            <ul className="mt-2 space-y-1 text-sm text-text-muted">
              <li>Duplicate titles: {report.duplicateTitles.length ? report.duplicateTitles.join("; ") : "none"}</li>
              <li>Duplicate descriptions: {report.duplicateDescriptions.length ? report.duplicateDescriptions.join("; ") : "none"}</li>
              <li>Duplicate primary keywords: {report.duplicateKeywords.length ? report.duplicateKeywords.join("; ") : "none"}</li>
            </ul>
            <h3 className="mt-5 font-semibold">Image alt text</h3>
            <p className="mt-1 text-sm text-text-muted">
              The interface is CSS-drawn and the source contains no raster image elements, so there
              is no alt text to audit. If images are added, use descriptive alt text or alt="" for decoration.
            </p>
          </div>

          <div className="rounded-card border border-line bg-white p-5">
            <h3 className="font-semibold">Broken internal links</h3>
            {brokenLinks.length === 0 ? (
              <p className="mt-2 text-sm text-text-muted">
                Every template, guide and tool referenced from country, use-case, audience and
                locale data resolves to a registered page.
              </p>
            ) : (
              <ul className="mt-2 space-y-1.5 text-sm text-text-muted">
                {brokenLinks.map((b, idx) => (
                  <li key={idx}>
                    <code className="text-text">{b.from}</code> → <code className="text-text">{b.to}</code>
                  </li>
                ))}
              </ul>
            )}
            <h3 className="mt-5 font-semibold">Structured data inventory</h3>
            <ul className="mt-2 space-y-1 text-sm text-text-muted">
              {schemaCounts.map(([type, count]) => (
                <li key={type}>
                  <code className="text-text">{type}</code> — {count} page{count === 1 ? "" : "s"}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[12px] text-text-faint">
              Schema is only used where it matches visible content. No ratings, reviews or prices are invented.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="seo-geo">
        <h2 id="seo-geo" className="text-lg font-semibold">Countries, languages and integrations</h2>
        <div className="mt-3 grid gap-4 lg:grid-cols-2">
          <div className="rounded-card border border-line bg-white p-5">
            <h3 className="font-semibold">Pages by language</h3>
            <ul className="mt-2 flex flex-wrap gap-2 text-sm">
              {Object.entries(report.byLanguage).map(([lang, n]) => (
                <li key={lang} className="rounded-pill border border-line px-2.5 py-1">
                  <code>{lang}</code> · {n}
                </li>
              ))}
            </ul>
            <h3 className="mt-5 font-semibold">Country coverage</h3>
            <p className="mt-1 text-sm leading-6 text-text-muted">
              {Object.keys(report.byCountry).length} country codes with indexable pages (deep country
              guides plus localized entry pages). Full list in the export.
            </p>
            <h3 className="mt-5 font-semibold">Non-indexable pages</h3>
            <ul className="mt-2 space-y-1 text-sm text-text-muted">
              {nonIndexable.map((p) => (
                <li key={p.path}>
                  <code className="text-text">{p.path}</code> — {p.reason}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-card border border-line bg-white p-5">
            <h3 className="font-semibold">Search &amp; ad integrations</h3>
            <ul className="mt-2 space-y-2 text-sm">
              {INTEGRATION_ROWS.map((row) => (
                <li key={row.key} className="flex items-center justify-between gap-3">
                  <span>{row.label}</span>
                  {integrations[row.key] ? (
                    <span className="rounded-pill bg-accent-soft px-2 py-0.5 text-[12px] font-medium text-accent-strong">Configured</span>
                  ) : (
                    <span className="rounded-pill bg-surface-sunken px-2 py-0.5 text-[12px] text-text-faint">
                      Not connected — set <code>{row.env}</code>
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[12px] leading-5 text-text-faint">
              Traffic, country revenue and Search Console performance appear here only after a real
              property is connected. No analytics are simulated.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className="btn btn-primary" onClick={exportJson}>Export JSON report</button>
              <button type="button" className="btn btn-ghost" onClick={exportCsv}>Export pages CSV</button>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="seo-editor">
        <h2 id="seo-editor" className="text-lg font-semibold">Page metadata editor</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-text-muted">
          Drafts are stored in this browser only (this build has no server database or accounts).
          Publishing metadata changes needs server storage — export the CSV/JSON to apply them in code.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <label className="sr-only" htmlFor="seo-search">Search pages</label>
          <input
            id="seo-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search path, title or keyword…"
            className="field w-full max-w-sm"
          />
          <button type="button" className="btn btn-primary" onClick={saveDrafts}>Save drafts locally</button>
          {savedAt ? <span className="text-[12px] text-text-faint">{savedAt}</span> : null}
        </div>

        <div className="mt-4 space-y-3">
          {filtered.slice(0, 60).map((p) => {
            const draft = drafts[p.path];
            const title = draft?.title ?? p.title;
            const description = draft?.description ?? p.description;
            const dirty = Boolean(draft && (draft.title !== p.title || draft.description !== p.description));
            return (
              <div key={p.path} className={`rounded-card border p-4 ${dirty ? "border-accent bg-accent-soft/40" : "border-line bg-white"}`}>
                <div className="flex flex-wrap items-center gap-2 text-[12px] text-text-faint">
                  <code className="font-medium text-text">{p.path}</code>
                  <span>{p.type}</span>
                  <span>{p.locale}</span>
                  <span>keyword: {p.primaryKeyword}</span>
                  {dirty ? <span className="rounded-pill bg-accent px-2 py-0.5 font-medium text-white">Local draft</span> : null}
                </div>
                <label className="mt-3 block text-[12px] font-medium" htmlFor={`t-${p.path}`}>SEO title ({title.length}/70)</label>
                <input
                  id={`t-${p.path}`}
                  className="field mt-1 w-full"
                  value={title}
                  onChange={(e) =>
                    setDrafts((d) => ({ ...d, [p.path]: { title: e.target.value, description } }))
                  }
                />
                <label className="mt-3 block text-[12px] font-medium" htmlFor={`d-${p.path}`}>Meta description ({description.length}/320)</label>
                <textarea
                  id={`d-${p.path}`}
                  className="field mt-1 w-full"
                  rows={2}
                  value={description}
                  onChange={(e) =>
                    setDrafts((d) => ({ ...d, [p.path]: { title, description: e.target.value } }))
                  }
                />
              </div>
            );
          })}
          {filtered.length > 60 ? (
            <p className="text-sm text-text-faint">Showing first 60 of {filtered.length} pages — refine the search or export the CSV.</p>
          ) : null}
        </div>
      </section>
    </div>
  );
}
