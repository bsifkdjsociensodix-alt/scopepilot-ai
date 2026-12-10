"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FormSection, ListEditor, SelectField, TextArea, TextField } from "@/components/form";
import { IconArrow, IconCheck, IconSpark } from "@/components/icons";
import {
  briefFromTemplate,
  createProposal,
  emptyBrief,
} from "@/lib/generator";
import { calculateTotals, CURRENCIES, formatMoney, impliedRate } from "@/lib/pricing";
import { saveProposal } from "@/lib/store";
import { TEMPLATES, getTemplate } from "@/lib/templates";
import type { Brief, CurrencyCode, PricingMode } from "@/lib/types";

const STEPS = ["Template", "Brief", "Scope", "Pricing", "Review"] as const;

export default function NewProposalPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [templateId, setTemplateId] = useState("website-design-proposal");
  const [brief, setBrief] = useState<Brief>(emptyBrief());
  const [error, setError] = useState("");
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("template");
    if (slug && getTemplate(slug)) {
      setTemplateId(slug);
      setBrief((b) => ({ ...b, ...briefFromTemplate(slug) }));
      setStep(1);
    }
  }, []);

  const template = getTemplate(templateId)!;

  function patch(next: Partial<Brief>) {
    setBrief((b) => ({ ...b, ...next }));
  }

  function chooseTemplate(slug: string) {
    setTemplateId(slug);
    setBrief((b) => ({ ...b, ...briefFromTemplate(slug) }));
  }

  function loadExample() {
    setBrief({
      ...emptyBrief(),
      ...briefFromTemplate(templateId),
      clientName: "Mara Ellison",
      clientCompany: "Northwind Studio",
      clientEmail: "mara@northwind.example",
      projectTitle: template.projectTitleExample,
      projectDescription:
        "We need a new marketing site that explains our services and makes it easy to book a call. The current site is slow and hard to edit.",
      additionalRequirements:
        "The site must work well on phones and load fast on a slow connection.",
    });
  }

  const totals = useMemo(
    () =>
      calculateTotals({
        mode: brief.pricingMode,
        lineItems: [],
        discountPercent: brief.discountPercent,
        taxPercent: brief.taxPercent,
        hourlyRate: brief.hourlyRate,
        estimatedHours: brief.estimatedHours,
      }),
    [brief],
  );

  const basePrice =
    brief.pricingMode === "hourly"
      ? brief.hourlyRate * brief.estimatedHours
      : brief.budget;
  const rate = impliedRate(
    brief.pricingMode === "hourly" ? basePrice : brief.budget * (1 - brief.discountPercent / 100),
    brief.estimatedHours,
  );

  function validateStep(index: number): string {
    if (index === 1) {
      if (!brief.clientName.trim() && !brief.clientCompany.trim())
        return "Add a client name or company so the proposal has a recipient.";
      if (!brief.projectTitle.trim()) return "Add a project title. It appears on the cover.";
    }
    if (index === 2) {
      if (brief.deliverables.length === 0)
        return "Add at least one deliverable. This list is the heart of the scope.";
      if (brief.services.length === 0) return "Add at least one service area.";
    }
    if (index === 3) {
      if (basePrice <= 0) return "Set a price above zero.";
      if (brief.estimatedHours <= 0) return "Set an hour estimate above zero.";
      if (brief.discountPercent < 0 || brief.discountPercent > 100)
        return "Discount must be between 0 and 100.";
    }
    return "";
  }

  function next() {
    const message = validateStep(step);
    if (message) {
      setError(message);
      return;
    }
    setError("");
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
  }

  function create() {
    const message = validateStep(3);
    if (message) {
      setError(message);
      setStep(3);
      return;
    }
    setCreating(true);
    const proposal = createProposal({ ...brief }, templateId);
    saveProposal(proposal);
    router.push(`/app/proposals/${proposal.id}`);
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow text-text-faint">New proposal</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">Build the document</h1>
        </div>
        <button type="button" className="btn btn-ghost !min-h-9 !py-1.5 text-[13px]" onClick={loadExample}>
          <IconSpark className="h-4 w-4" />
          Fill with example data
        </button>
      </div>

      <ol className="mt-5 flex flex-wrap gap-x-1 gap-y-2" aria-label="Progress">
        {STEPS.map((label, i) => (
          <li key={label} className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => i < step && setStep(i)}
              disabled={i > step}
              aria-current={i === step ? "step" : undefined}
              className={`flex items-center gap-2 rounded-pill px-3 py-1.5 text-[12px] font-medium ${
                i === step
                  ? "bg-ink-900 text-white"
                  : i < step
                    ? "bg-surface text-text hover:bg-white"
                    : "text-text-faint"
              }`}
            >
              <span
                className={`tabular flex h-4 w-4 items-center justify-center rounded-full text-[10px] ${
                  i < step ? "bg-positive text-white" : i === step ? "bg-white/20" : "bg-surface-sunken"
                }`}
              >
                {i < step ? <IconCheck className="h-2.5 w-2.5" /> : i + 1}
              </span>
              {label}
            </button>
            {i < STEPS.length - 1 ? <span className="text-line" aria-hidden="true">—</span> : null}
          </li>
        ))}
      </ol>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_280px] lg:items-start">
        <div className="space-y-4">
          {step === 0 ? (
            <div className="card p-5">
              <h2 className="text-[15px] font-semibold">Choose a starting structure</h2>
              <p className="mt-1 text-[13px] text-text-muted">
                The template sets the section order and a starter scope. You can change both.
              </p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {TEMPLATES.map((t) => (
                  <li key={t.slug}>
                    <button
                      type="button"
                      onClick={() => chooseTemplate(t.slug)}
                      aria-pressed={templateId === t.slug}
                      className={`h-full w-full rounded-lg border p-3.5 text-left transition-colors ${
                        templateId === t.slug
                          ? "border-accent bg-accent-soft/50"
                          : "border-line hover:bg-surface-sunken"
                      }`}
                    >
                      <span className="block text-[11px] uppercase tracking-[0.12em] text-text-faint">
                        {t.category}
                      </span>
                      <span className="mt-1 block text-[13px] font-semibold">{t.name}</span>
                      <span className="mt-1 block text-[12px] leading-5 text-text-muted">
                        {t.tagline}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {step === 1 ? (
            <>
              <FormSection
                title="Client"
                description="These details fill the cover and the client-facing parts of the document."
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField
                    label="Client contact"
                    value={brief.clientName}
                    onChange={(v) => patch({ clientName: v })}
                    placeholder="Mara Ellison"
                    required
                  />
                  <TextField
                    label="Company"
                    value={brief.clientCompany}
                    onChange={(v) => patch({ clientCompany: v })}
                    placeholder="Northwind Studio"
                  />
                  <TextField
                    label="Email"
                    type="email"
                    value={brief.clientEmail}
                    onChange={(v) => patch({ clientEmail: v })}
                    placeholder="mara@northwind.example"
                    autoComplete="off"
                  />
                  <TextField
                    label="Industry"
                    value={brief.industry}
                    onChange={(v) => patch({ industry: v })}
                    placeholder="Professional services"
                  />
                </div>
              </FormSection>

              <FormSection title="Project">
                <TextField
                  label="Project title"
                  value={brief.projectTitle}
                  onChange={(v) => patch({ projectTitle: v })}
                  placeholder={template.projectTitleExample}
                  required
                />
                <TextArea
                  label="What the client asked for"
                  value={brief.projectDescription}
                  onChange={(v) => patch({ projectDescription: v })}
                  rows={4}
                  hint="Short notes in the client's own words work best. This shapes the summary and understanding sections."
                  placeholder="We need a new site for our three services. It must load fast and be easy for our team to edit."
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField
                    label="Start date"
                    type="date"
                    value={brief.startDate}
                    onChange={(v) => patch({ startDate: v })}
                  />
                  <TextField
                    label="Timeline (weeks)"
                    type="number"
                    min={1}
                    max={104}
                    value={brief.timelineWeeks}
                    onChange={(v) => patch({ timelineWeeks: Number(v) || 1 })}
                  />
                </div>
              </FormSection>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <FormSection
                title="Scope"
                description="Every item is a counted line in the proposal. If it is not here, it is out of scope."
              >
                <ListEditor
                  label="Services"
                  items={brief.services}
                  onChange={(services) => patch({ services })}
                  placeholder="Add a service area"
                  emptyNote="No services added. The scope section will be thin."
                />
                <ListEditor
                  label="Deliverables"
                  items={brief.deliverables}
                  onChange={(deliverables) => patch({ deliverables })}
                  placeholder="Add a deliverable"
                  emptyNote="No deliverables added. Add at least one."
                />
                <ListEditor
                  label="Exclusions"
                  items={brief.exclusions}
                  onChange={(exclusions) => patch({ exclusions })}
                  placeholder="Add something that is not included"
                  emptyNote="No exclusions added. The client may assume more is included."
                />
                <TextArea
                  label="Additional requirements"
                  value={brief.additionalRequirements}
                  onChange={(v) => patch({ additionalRequirements: v })}
                  rows={3}
                  hint="Constraints, brand rules, must-have features or dependencies."
                />
              </FormSection>
            </>
          ) : null}

          {step === 3 ? (
            <>
              <FormSection title="Pricing model">
                <div role="radiogroup" aria-label="Pricing model" className="grid gap-2 sm:grid-cols-3">
                  {(
                    [
                      ["fixed", "Fixed project", "One price for the agreed scope"],
                      ["hourly", "Hourly", "Rate × estimated hours"],
                      ["milestone", "Milestone", "Split across delivery points"],
                    ] as [PricingMode, string, string][]
                  ).map(([value, label, note]) => (
                    <button
                      key={value}
                      type="button"
                      role="radio"
                      aria-checked={brief.pricingMode === value}
                      onClick={() =>
                        patch({
                          pricingMode: value,
                          budget: value === "hourly" ? brief.budget : brief.budget,
                        })
                      }
                      className={`rounded-lg border p-3.5 text-left ${
                        brief.pricingMode === value
                          ? "border-accent bg-accent-soft/50"
                          : "border-line hover:bg-surface-sunken"
                      }`}
                    >
                      <span className="block text-[13px] font-semibold">{label}</span>
                      <span className="mt-0.5 block text-[12px] leading-5 text-text-muted">{note}</span>
                    </button>
                  ))}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <SelectField
                    label="Currency"
                    value={brief.currency}
                    onChange={(v) => patch({ currency: v as CurrencyCode })}
                    options={CURRENCIES.map((c) => ({ value: c.code, label: `${c.code} — ${c.label}` }))}
                  />
                  {brief.pricingMode === "hourly" ? (
                    <TextField
                      label="Hourly rate"
                      type="number"
                      min={0}
                      value={brief.hourlyRate}
                      onChange={(v) => patch({ hourlyRate: Number(v) || 0 })}
                      hint="The rate you charge before discount."
                    />
                  ) : (
                    <TextField
                      label="Project price"
                      type="number"
                      min={0}
                      value={brief.budget}
                      onChange={(v) => patch({ budget: Number(v) || 0 })}
                      hint="Total before discount and tax."
                    />
                  )}
                  <TextField
                    label="Estimated hours"
                    type="number"
                    min={1}
                    value={brief.estimatedHours}
                    onChange={(v) => patch({ estimatedHours: Number(v) || 0 })}
                    hint="Used to check the effective hourly rate."
                  />
                  <TextField
                    label="Discount (%)"
                    type="number"
                    min={0}
                    max={100}
                    value={brief.discountPercent}
                    onChange={(v) => patch({ discountPercent: Number(v) || 0 })}
                  />
                  <TextField
                    label="Estimated tax (%)"
                    type="number"
                    min={0}
                    max={100}
                    value={brief.taxPercent}
                    onChange={(v) => patch({ taxPercent: Number(v) || 0 })}
                    hint="You set this. ScopePilot does not supply tax rates or tax advice."
                  />
                </div>
              </FormSection>

              <FormSection
                title="Revisions and support"
                description="This is the clause that protects your time. Be clear and specific."
              >
                <div className="grid gap-4 sm:grid-cols-3">
                  <TextField
                    label="Included rounds"
                    type="number"
                    min={0}
                    max={10}
                    value={brief.revisionRounds}
                    onChange={(v) => patch({ revisionRounds: Number(v) || 0 })}
                  />
                  <TextField
                    label="Extra round price"
                    type="number"
                    min={0}
                    value={brief.extraRoundPrice}
                    onChange={(v) => patch({ extraRoundPrice: Number(v) || 0 })}
                  />
                  <TextField
                    label="Support days"
                    type="number"
                    min={0}
                    max={365}
                    value={brief.supportDays}
                    onChange={(v) => patch({ supportDays: Number(v) || 0 })}
                    hint="Fix defects in delivered work."
                  />
                </div>
              </FormSection>
            </>
          ) : null}

          {step === 4 ? (
            <FormSection
              title="Review and generate"
              description="The rules-based writer builds the sections now. You can edit every line on the next screen."
            >
              <dl className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Template", template.name],
                  ["Client", brief.clientCompany || brief.clientName || "—"],
                  ["Project", brief.projectTitle || "—"],
                  ["Services", String(brief.services.length)],
                  ["Deliverables", String(brief.deliverables.length)],
                  ["Exclusions", String(brief.exclusions.length)],
                  ["Timeline", `${brief.timelineWeeks} weeks`],
                  ["Total", formatMoney(totals.total, brief.currency)],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-line px-3 py-2.5">
                    <dt className="text-[11px] uppercase tracking-[0.1em] text-text-faint">{label}</dt>
                    <dd className="mt-0.5 truncate text-[13px] font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="rounded-lg border border-[#f2e2bf] bg-[#fdf6e7] px-3 py-2.5 text-[12px] leading-5 text-[#7a5306]">
                Demo mode: sections are written by fixed rules, not a language model. The label in the
                editor shows which writer ran.
              </p>
            </FormSection>
          ) : null}

          {error ? (
            <p role="alert" className="rounded-lg border border-[#f3d3d7] bg-[#fdf1f2] px-3 py-2.5 text-sm text-danger">
              {error}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <div className="flex gap-2">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => (step === 0 ? router.push("/app") : setStep((s) => s - 1))}
              >
                {step === 0 ? "Cancel" : "Back"}
              </button>
              {step < STEPS.length - 1 ? (
                <button type="button" className="btn btn-primary" onClick={next}>
                  Continue
                  <IconArrow />
                </button>
              ) : (
                <button type="button" className="btn btn-primary" onClick={create} disabled={creating}>
                  {creating ? "Building…" : "Generate proposal"}
                  <IconArrow />
                </button>
              )}
            </div>
            <Link href="/templates" className="text-[13px] text-text-muted hover:text-text">
              Compare templates
            </Link>
          </div>
        </div>

        <aside className="card sticky top-20 hidden p-4 lg:block">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-text-faint">
            Live summary
          </p>
          <p className="mt-2 truncate text-sm font-semibold">
            {brief.projectTitle || "Untitled project"}
          </p>
          <p className="truncate text-[12px] text-text-muted">
            {brief.clientCompany || brief.clientName || "No client yet"}
          </p>
          <dl className="mt-3 space-y-1.5 border-t border-line pt-3 text-[12px]">
            <div className="flex justify-between gap-2">
              <dt className="text-text-muted">Base</dt>
              <dd className="tabular">{formatMoney(basePrice, brief.currency)}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-text-muted">Discount {brief.discountPercent}%</dt>
              <dd className="tabular">−{formatMoney(basePrice * (brief.discountPercent / 100), brief.currency)}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-text-muted">Tax est. {brief.taxPercent}%</dt>
              <dd className="tabular">{formatMoney(totals.tax, brief.currency)}</dd>
            </div>
            <div className="flex justify-between gap-2 border-t border-line pt-1.5 font-semibold">
              <dt>Total</dt>
              <dd className="tabular">{formatMoney(totals.total, brief.currency)}</dd>
            </div>
          </dl>
          <p className="mt-3 text-[11px] leading-5 text-text-faint">{rate.note}</p>
        </aside>
      </div>
    </div>
  );
}
