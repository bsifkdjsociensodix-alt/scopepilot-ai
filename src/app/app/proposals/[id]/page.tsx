"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ProposalDocument } from "@/components/proposal-document";
import { ListEditor, SelectField, TextArea, TextField } from "@/components/form";
import { StatusBadge } from "@/components/status";
import { IconArrow, IconCheck, IconDown, IconPlus, IconSpark, IconTrash, IconUp } from "@/components/icons";
import { calculateTotals, CURRENCIES, formatMoney, impliedRate, round2 } from "@/lib/pricing";
import { deleteProposal, getProposal, saveProposal } from "@/lib/store";
import { getTemplate } from "@/lib/templates";
import type { CurrencyCode, LineItem, Proposal, ProposalSection } from "@/lib/types";

type Tab = "content" | "pricing" | "settings";

export default function ProposalEditorPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [doc, setDoc] = useState<Proposal | null>(null);
  const [missing, setMissing] = useState(false);
  const [tab, setTab] = useState<Tab>("content");
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved">("idle");
  const [openId, setOpenId] = useState<string | null>(null);
  const [aiState, setAiState] = useState<{ busy: boolean; message: string; tone: "info" | "error" }>({
    busy: false,
    message: "",
    tone: "info",
  });
  const [showPreview, setShowPreview] = useState(false);
  const firstLoad = useRef(true);

  useEffect(() => {
    const found = getProposal(params.id);
    if (!found) setMissing(true);
    else {
      setDoc(found);
      setOpenId(found.sections[0]?.id ?? null);
    }
  }, [params.id]);

  // Autosave: debounce writes to the local workspace.
  useEffect(() => {
    if (!doc) return;
    if (firstLoad.current) {
      firstLoad.current = false;
      return;
    }
    setSaveState("saving");
    const timer = setTimeout(() => {
      saveProposal(doc);
      setSaveState("saved");
    }, 600);
    return () => clearTimeout(timer);
  }, [doc]);

  const totals = useMemo(() => {
    if (!doc) return null;
    return calculateTotals({
      mode: doc.brief.pricingMode,
      lineItems: doc.lineItems,
      discountPercent: doc.brief.discountPercent,
      taxPercent: doc.brief.taxPercent,
      hourlyRate: doc.brief.hourlyRate,
      estimatedHours: doc.brief.estimatedHours,
    });
  }, [doc]);

  const patch = useCallback((next: Partial<Proposal>) => {
    setDoc((d) => (d ? { ...d, ...next } : d));
  }, []);

  const patchBrief = useCallback((next: Partial<Proposal["brief"]>) => {
    setDoc((d) => (d ? { ...d, brief: { ...d.brief, ...next } } : d));
  }, []);

  function patchSection(id: string, next: Partial<ProposalSection>) {
    setDoc((d) =>
      d
        ? { ...d, sections: d.sections.map((s) => (s.id === id ? { ...s, ...next } : s)) }
        : d,
    );
  }

  function moveSection(id: string, direction: -1 | 1) {
    setDoc((d) => {
      if (!d) return d;
      const index = d.sections.findIndex((s) => s.id === id);
      const target = index + direction;
      if (index < 0 || target < 0 || target >= d.sections.length) return d;
      const sections = [...d.sections];
      [sections[index], sections[target]] = [sections[target], sections[index]];
      return { ...d, sections };
    });
  }

  async function regenerate() {
    if (!doc) return;
    setAiState({ busy: true, message: "Writing sections…", tone: "info" });
    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ task: "proposal-sections", input: { brief: doc.brief } }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        mode?: string;
        error?: string;
        output?: { kind: string; sections?: ProposalSection[] };
      };
      if (!res.ok || !json.ok || !json.output?.sections) {
        throw new Error(json.error || "The writer did not return sections.");
      }
      const mode = json.mode === "live" ? "live model" : "demo rules";
      setDoc((d) =>
        d
          ? {
              ...d,
              sections: json.output!.sections!.map((s) => ({
                id: s.id,
                title: s.title,
                blocks: s.blocks,
                bullets: s.bullets,
              })),
              generatedBy: json.mode === "live" ? "provider" : "demo-rules",
            }
          : d,
      );
      setAiState({
        busy: false,
        message: `Sections replaced with ${mode} output. Edit any line before you send.`,
        tone: "info",
      });
    } catch (err) {
      setAiState({
        busy: false,
        message: err instanceof Error ? err.message : "The request failed.",
        tone: "error",
      });
    }
  }

  function rebalanceMilestones() {
    if (!doc || !totals) return;
    const count = Math.max(1, doc.milestones.length);
    const total = totals.total;
    const parts = count === 3 ? [0.4, 0.35, 0.25] : Array(count).fill(1 / count);
    setDoc({
      ...doc,
      milestones: doc.milestones.map((m, i) => ({ ...m, amount: round2(total * (parts[i] ?? 1 / count)) })),
    });
  }

  if (missing) {
    return (
      <div className="mx-auto max-w-lg py-16 text-center">
        <h1 className="text-xl font-semibold">Proposal not found</h1>
        <p className="mt-2 text-sm text-text-muted">
          This proposal is not in this browser. It may have been deleted, or it was created in a
          different browser.
        </p>
        <Link href="/app/proposals" className="btn btn-primary mt-5">
          Back to proposals
        </Link>
      </div>
    );
  }

  if (!doc || !totals) {
    return <p className="py-16 text-center text-sm text-text-muted">Loading proposal…</p>;
  }

  const template = getTemplate(doc.templateId);
  const rate = impliedRate(totals.taxable, doc.brief.estimatedHours);

  return (
    <div className="mx-auto max-w-[1300px]">
      {/* Editor header */}
      <div className="flex flex-col gap-3 border-b border-line pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[12px] text-text-faint">
            <Link href="/app/proposals" className="hover:text-text">
              Proposals
            </Link>
            <span aria-hidden="true">/</span>
            <span className="truncate">{template?.name ?? "Proposal"}</span>
          </div>
          <h1 className="mt-1 truncate text-xl font-semibold tracking-tight">
            {doc.brief.projectTitle || "Untitled project"}
          </h1>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-[12px] text-text-muted">
            <StatusBadge status={doc.status} />
            <span className="tabular">{formatMoney(totals.total, doc.brief.currency)}</span>
            <span>
              {saveState === "saving" ? "Saving…" : saveState === "saved" ? "Saved in this browser" : "Autosave on"}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 no-print">
          <label htmlFor="status" className="sr-only">
            Proposal status
          </label>
          <select
            id="status"
            className="input !w-auto !py-2 text-[13px]"
            value={doc.status}
            onChange={(e) => patch({ status: e.target.value as Proposal["status"] })}
          >
            <option value="draft">Draft</option>
            <option value="sent">Sent</option>
            <option value="accepted">Accepted</option>
            <option value="declined">Declined</option>
          </select>
          <button type="button" className="btn btn-ghost !min-h-9 !py-1.5 text-[13px]" onClick={() => setShowPreview((v) => !v)}>
            {showPreview ? "Hide preview" : "Preview"}
          </button>
          <button
            type="button"
            className="btn btn-primary !min-h-9 !py-1.5 text-[13px]"
            onClick={() => {
              saveProposal(doc);
              document.body.classList.add("printing");
              window.print();
              setTimeout(() => document.body.classList.remove("printing"), 500);
            }}
          >
            Print / PDF
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start">
        {/* Left: editor */}
        <div className="min-w-0">
          <div role="tablist" aria-label="Editor sections" className="mb-4 flex gap-1 border-b border-line no-print">
            {(
              [
                ["content", "Content"],
                ["pricing", "Pricing"],
                ["settings", "Settings"],
              ] as [Tab, string][]
            ).map(([value, label]) => (
              <button
                key={value}
                role="tab"
                type="button"
                aria-selected={tab === value}
                onClick={() => setTab(value)}
                className={`-mb-px border-b-2 px-3 py-2 text-[13px] font-medium ${
                  tab === value
                    ? "border-accent text-accent-strong"
                    : "border-transparent text-text-muted hover:text-text"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === "content" ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[13px] text-text-muted">
                  {doc.sections.length} sections · drag-free reordering with the arrow buttons
                </p>
                <button
                  type="button"
                  className="btn btn-ghost !min-h-8 !py-1 text-[12px]"
                  onClick={regenerate}
                  disabled={aiState.busy}
                >
                  <IconSpark className="h-3.5 w-3.5" />
                  {aiState.busy ? "Writing…" : "Rewrite with writer"}
                </button>
              </div>

              {aiState.message ? (
                <p
                  role="status"
                  className={`rounded-lg border px-3 py-2 text-[12px] leading-5 ${
                    aiState.tone === "error"
                      ? "border-[#f3d3d7] bg-[#fdf1f2] text-danger"
                      : "border-[#ded6fb] bg-accent-soft/60 text-accent-strong"
                  }`}
                >
                  {aiState.message}
                </p>
              ) : null}

              <p className="rounded-lg border border-line bg-surface px-3 py-2 text-[11px] text-text-faint">
                Writer:{" "}
                <strong className="font-medium text-text">
                  {doc.generatedBy === "demo-rules" ? "demo rules (no model)" : "live provider"}
                </strong>
                . The text is a starting draft. Check each claim.
              </p>

              <ul className="space-y-2">
                {doc.sections.map((section, index) => {
                  const open = openId === section.id;
                  return (
                    <li key={section.id} className="card overflow-hidden">
                      <div className="flex items-center gap-2 px-3 py-2.5">
                        <button
                          type="button"
                          onClick={() => setOpenId(open ? null : section.id)}
                          aria-expanded={open}
                          className="flex min-w-0 flex-1 items-center gap-2 text-left"
                        >
                          <span className="tabular text-[11px] text-text-faint">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="truncate text-[13px] font-medium">{section.title}</span>
                        </button>
                        <div className="flex items-center gap-0.5">
                          <IconButton label={`Move ${section.title} up`} onClick={() => moveSection(section.id, -1)} disabled={index === 0}>
                            <IconUp className="h-3.5 w-3.5" />
                          </IconButton>
                          <IconButton
                            label={`Move ${section.title} down`}
                            onClick={() => moveSection(section.id, 1)}
                            disabled={index === doc.sections.length - 1}
                          >
                            <IconDown className="h-3.5 w-3.5" />
                          </IconButton>
                          <IconButton
                            label={`Delete ${section.title}`}
                            onClick={() => {
                              if (window.confirm(`Delete the "${section.title}" section?`)) {
                                setDoc({ ...doc, sections: doc.sections.filter((s) => s.id !== section.id) });
                              }
                            }}
                          >
                            <IconTrash className="h-3.5 w-3.5" />
                          </IconButton>
                        </div>
                      </div>

                      {open ? (
                        <div className="space-y-3 border-t border-line bg-surface-sunken/60 p-3">
                          <TextField
                            label="Section title"
                            value={section.title}
                            onChange={(v) => patchSection(section.id, { title: v })}
                          />
                          <div>
                            <span className="field-label">Paragraphs</span>
                            <div className="space-y-2">
                              {section.blocks.map((block, i) => (
                                <div key={i} className="flex gap-2">
                                  <textarea
                                    className="input resize-y"
                                    rows={3}
                                    value={block}
                                    aria-label={`Paragraph ${i + 1} of ${section.title}`}
                                    onChange={(e) =>
                                      patchSection(section.id, {
                                        blocks: section.blocks.map((b, bi) => (bi === i ? e.target.value : b)),
                                      })
                                    }
                                  />
                                  <IconButton
                                    label={`Remove paragraph ${i + 1}`}
                                    onClick={() =>
                                      patchSection(section.id, {
                                        blocks: section.blocks.filter((_, bi) => bi !== i),
                                      })
                                    }
                                  >
                                    <IconTrash className="h-3.5 w-3.5" />
                                  </IconButton>
                                </div>
                              ))}
                            </div>
                            <button
                              type="button"
                              className="btn btn-quiet mt-2 !min-h-8 !py-1 text-[12px]"
                              onClick={() =>
                                patchSection(section.id, { blocks: [...section.blocks, ""] })
                              }
                            >
                              <IconPlus className="h-3.5 w-3.5" />
                              Add paragraph
                            </button>
                          </div>

                          <div>
                            <span className="field-label">Bullets</span>
                            <div className="space-y-2">
                              {section.bullets.map((bullet, i) => (
                                <div key={i} className="flex gap-2">
                                  <input
                                    className="input"
                                    value={bullet}
                                    aria-label={`Bullet ${i + 1} of ${section.title}`}
                                    onChange={(e) =>
                                      patchSection(section.id, {
                                        bullets: section.bullets.map((b, bi) =>
                                          bi === i ? e.target.value : b,
                                        ),
                                      })
                                    }
                                  />
                                  <IconButton
                                    label={`Remove bullet ${i + 1}`}
                                    onClick={() =>
                                      patchSection(section.id, {
                                        bullets: section.bullets.filter((_, bi) => bi !== i),
                                      })
                                    }
                                  >
                                    <IconTrash className="h-3.5 w-3.5" />
                                  </IconButton>
                                </div>
                              ))}
                            </div>
                            <button
                              type="button"
                              className="btn btn-quiet mt-2 !min-h-8 !py-1 text-[12px]"
                              onClick={() =>
                                patchSection(section.id, { bullets: [...section.bullets, ""] })
                              }
                            >
                              <IconPlus className="h-3.5 w-3.5" />
                              Add bullet
                            </button>
                          </div>
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ul>

              <button
                type="button"
                className="btn btn-ghost w-full"
                onClick={() =>
                  setDoc({
                    ...doc,
                    sections: [
                      ...doc.sections,
                      {
                        id: Math.random().toString(36).slice(2, 10),
                        title: "New section",
                        blocks: [""],
                        bullets: [],
                      },
                    ],
                  })
                }
              >
                <IconPlus />
                Add section
              </button>
            </div>
          ) : null}

          {tab === "pricing" ? (
            <div className="space-y-4">
              <div className="card p-4">
                <h2 className="text-[14px] font-semibold">Pricing model</h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <SelectField
                    label="Mode"
                    value={doc.brief.pricingMode}
                    onChange={(v) =>
                      patchBrief({ pricingMode: v as Proposal["brief"]["pricingMode"] })
                    }
                    options={[
                      { value: "fixed", label: "Fixed project" },
                      { value: "hourly", label: "Hourly" },
                      { value: "milestone", label: "Milestone" },
                    ]}
                  />
                  <SelectField
                    label="Currency"
                    value={doc.brief.currency}
                    onChange={(v) => patchBrief({ currency: v as CurrencyCode })}
                    options={CURRENCIES.map((c) => ({ value: c.code, label: `${c.code} — ${c.label}` }))}
                  />
                  {doc.brief.pricingMode === "hourly" ? (
                    <>
                      <TextField
                        label="Hourly rate"
                        type="number"
                        min={0}
                        value={doc.brief.hourlyRate}
                        onChange={(v) => patchBrief({ hourlyRate: Number(v) || 0 })}
                      />
                      <TextField
                        label="Estimated hours"
                        type="number"
                        min={1}
                        value={doc.brief.estimatedHours}
                        onChange={(v) => patchBrief({ estimatedHours: Number(v) || 0 })}
                      />
                    </>
                  ) : (
                    <TextField
                      label="Estimated hours"
                      type="number"
                      min={1}
                      value={doc.brief.estimatedHours}
                      onChange={(v) => patchBrief({ estimatedHours: Number(v) || 0 })}
                      hint="Only used for the effective rate check."
                    />
                  )}
                  <TextField
                    label="Discount (%)"
                    type="number"
                    min={0}
                    max={100}
                    value={doc.brief.discountPercent}
                    onChange={(v) => patchBrief({ discountPercent: Number(v) || 0 })}
                  />
                  <TextField
                    label="Estimated tax (%)"
                    type="number"
                    min={0}
                    max={100}
                    value={doc.brief.taxPercent}
                    onChange={(v) => patchBrief({ taxPercent: Number(v) || 0 })}
                    hint="You set this. Not tax advice."
                  />
                </div>
              </div>

              <div className="card p-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-[14px] font-semibold">Line items</h2>
                  <button
                    type="button"
                    className="btn btn-quiet !min-h-8 !py-1 text-[12px]"
                    onClick={() =>
                      patch({
                        lineItems: [
                          ...doc.lineItems,
                          {
                            id: Math.random().toString(36).slice(2, 10),
                            label: "New line item",
                            detail: "",
                            quantity: 1,
                            unitPrice: 0,
                            kind: "service",
                          },
                        ],
                      })
                    }
                  >
                    <IconPlus className="h-3.5 w-3.5" />
                    Add line
                  </button>
                </div>
                <ul className="mt-3 space-y-2">
                  {doc.lineItems.map((item) => (
                    <li key={item.id} className="rounded-lg border border-line p-3">
                      <div className="grid gap-2 sm:grid-cols-[1fr_70px_90px_auto]">
                        <input
                          className="input"
                          value={item.label}
                          aria-label="Line item label"
                          onChange={(e) =>
                            patch({
                              lineItems: doc.lineItems.map((i) =>
                                i.id === item.id ? { ...i, label: e.target.value } : i,
                              ),
                            })
                          }
                        />
                        <input
                          className="input tabular"
                          type="number"
                          min={0}
                          value={item.quantity}
                          aria-label={`Quantity for ${item.label}`}
                          onChange={(e) =>
                            patch({
                              lineItems: doc.lineItems.map((i) =>
                                i.id === item.id ? { ...i, quantity: Number(e.target.value) || 0 } : i,
                              ),
                            })
                          }
                        />
                        <input
                          className="input tabular"
                          type="number"
                          min={0}
                          value={item.unitPrice}
                          aria-label={`Unit price for ${item.label}`}
                          onChange={(e) =>
                            patch({
                              lineItems: doc.lineItems.map((i) =>
                                i.id === item.id ? { ...i, unitPrice: Number(e.target.value) || 0 } : i,
                              ),
                            })
                          }
                        />
                        <button
                          type="button"
                          className="rounded p-2 text-text-faint hover:bg-surface-sunken hover:text-danger"
                          aria-label={`Remove ${item.label}`}
                          onClick={() =>
                            patch({ lineItems: doc.lineItems.filter((i) => i.id !== item.id) })
                          }
                        >
                          <IconTrash />
                        </button>
                      </div>
                      <p className="mt-1 text-right text-[11px] text-text-faint">
                        Line total {formatMoney(item.quantity * item.unitPrice, doc.brief.currency)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card p-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-[14px] font-semibold">Milestones</h2>
                  <button type="button" className="btn btn-quiet !min-h-8 !py-1 text-[12px]" onClick={rebalanceMilestones}>
                    Rebalance to total
                  </button>
                </div>
                <ul className="mt-3 space-y-2">
                  {doc.milestones.map((m) => (
                    <li key={m.id} className="grid gap-2 rounded-lg border border-line p-3 sm:grid-cols-[1fr_90px_90px]">
                      <input
                        className="input"
                        value={m.name}
                        aria-label="Milestone name"
                        onChange={(e) =>
                          patch({
                            milestones: doc.milestones.map((x) =>
                              x.id === m.id ? { ...x, name: e.target.value } : x,
                            ),
                          })
                        }
                      />
                      <input
                        className="input"
                        value={m.duration}
                        aria-label={`Timing for ${m.name}`}
                        onChange={(e) =>
                          patch({
                            milestones: doc.milestones.map((x) =>
                              x.id === m.id ? { ...x, duration: e.target.value } : x,
                            ),
                          })
                        }
                      />
                      <input
                        className="input tabular"
                        type="number"
                        min={0}
                        value={m.amount}
                        aria-label={`Amount for ${m.name}`}
                        onChange={(e) =>
                          patch({
                            milestones: doc.milestones.map((x) =>
                              x.id === m.id ? { ...x, amount: Number(e.target.value) || 0 } : x,
                            ),
                          })
                        }
                      />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card p-4">
                <h2 className="text-[14px] font-semibold">Revision policy</h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  <TextField
                    label="Included rounds"
                    type="number"
                    min={0}
                    value={doc.revisionPolicy.includedRounds}
                    onChange={(v) => patch({ revisionPolicy: { ...doc.revisionPolicy, includedRounds: Number(v) || 0 } })}
                  />
                  <TextField
                    label="Extra round price"
                    type="number"
                    min={0}
                    value={doc.revisionPolicy.extraRoundPrice}
                    onChange={(v) => patch({ revisionPolicy: { ...doc.revisionPolicy, extraRoundPrice: Number(v) || 0 } })}
                  />
                  <TextField
                    label="Support days"
                    type="number"
                    min={0}
                    value={doc.revisionPolicy.supportDays}
                    onChange={(v) => patch({ revisionPolicy: { ...doc.revisionPolicy, supportDays: Number(v) || 0 } })}
                  />
                </div>
              </div>

              {totals ? (
                <div className="rounded-card border border-line bg-white p-4">
                  <dl className="space-y-1 text-[13px]">
                    <Row label="Subtotal" value={formatMoney(totals.subtotal, doc.brief.currency)} />
                    <Row label="Discount" value={`−${formatMoney(totals.discount, doc.brief.currency)}`} />
                    <Row label="Estimated tax" value={formatMoney(totals.tax, doc.brief.currency)} />
                    <div className="flex justify-between border-t border-line pt-2 font-semibold">
                      <dt>Total</dt>
                      <dd className="tabular">{formatMoney(totals.total, doc.brief.currency)}</dd>
                    </div>
                  </dl>
                  <p className="mt-2 text-[11px] leading-5 text-text-faint">{rate.note}</p>
                </div>
              ) : null}
            </div>
          ) : null}

          {tab === "settings" ? (
            <div className="space-y-4">
              <div className="card p-4">
                <h2 className="text-[14px] font-semibold">Brand and theme</h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <SelectField
                    label="Document theme"
                    value={doc.theme}
                    onChange={(v) => patch({ theme: v as Proposal["theme"] })}
                    options={[
                      { value: "navy", label: "Navy" },
                      { value: "ivory", label: "Ivory" },
                      { value: "graphite", label: "Graphite" },
                    ]}
                  />
                  <div>
                    <span className="field-label">Template structure</span>
                    <p className="rounded-lg border border-line bg-surface-sunken px-3 py-2.5 text-[13px]">
                      {template?.name} · {template?.layout} layout
                    </p>
                  </div>
                </div>
                <p className="field-hint">
                  Logo upload needs file storage approval and a private bucket. It is not enabled in
                  this local build; the settings page in the roadmap covers it.
                </p>
              </div>

              <div className="card p-4">
                <h2 className="text-[14px] font-semibold">Client details</h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <TextField label="Contact" value={doc.brief.clientName} onChange={(v) => patchBrief({ clientName: v })} />
                  <TextField label="Company" value={doc.brief.clientCompany} onChange={(v) => patchBrief({ clientCompany: v })} />
                  <TextField label="Email" value={doc.brief.clientEmail} onChange={(v) => patchBrief({ clientEmail: v })} />
                  <TextField label="Industry" value={doc.brief.industry} onChange={(v) => patchBrief({ industry: v })} />
                </div>
              </div>

              <div className="card p-4">
                <h2 className="text-[14px] font-semibold">Scope lists</h2>
                <div className="mt-3 space-y-4">
                  <ListEditor
                    label="Deliverables"
                    items={doc.brief.deliverables}
                    onChange={(deliverables) => patchBrief({ deliverables })}
                    placeholder="Add a deliverable"
                  />
                  <ListEditor
                    label="Exclusions"
                    items={doc.brief.exclusions}
                    onChange={(exclusions) => patchBrief({ exclusions })}
                    placeholder="Add an exclusion"
                  />
                </div>
              </div>

              <div className="card p-4">
                <h2 className="text-[14px] font-semibold">Internal notes</h2>
                <div className="mt-3">
                  <TextArea
                    label="Notes"
                    value={doc.notes}
                    onChange={(v) => patch({ notes: v })}
                    hint="Private to you. It does not appear in the document or the PDF."
                  />
                </div>
              </div>

              <button
                type="button"
                className="btn btn-danger w-full"
                onClick={() => {
                  if (window.confirm("Delete this proposal? This cannot be undone.")) {
                    document.body.classList.remove("printing");
                    deleteProposal(doc.id);
                    router.push("/app/proposals");
                  }
                }}
              >
                <IconTrash />
                Delete from this device
              </button>
            </div>
          ) : null}
        </div>

        {/* Right: preview */}
        <div id="print-root" className={`${showPreview ? "block" : "hidden"} lg:sticky lg:top-16 lg:block`}>
          <div className="mb-2 flex items-center justify-between no-print">
            <p className="text-[12px] font-medium text-text-muted">Live preview</p>
            <span className="text-[11px] text-text-faint">Matches the print layout</span>
          </div>
          <div className="max-h-[calc(100dvh-8rem)] overflow-auto rounded-card border border-line bg-surface-sunken p-2 sm:p-3">
            <ProposalDocument
              proposal={doc}
              layout={template?.layout ?? "classic"}
            />
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 no-print">
        <Link href="/app/proposals" className="btn btn-ghost">
          <IconArrow className="rotate-180" />
          All proposals
        </Link>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            saveProposal(doc);
            setSaveState("saved");
          }}
        >
          <IconCheck />
          Save now
        </button>
        <p className="text-[12px] text-text-faint">
          Saved copies live in this browser. Use Print / PDF to keep a permanent file.
        </p>
      </div>
    </div>
  );
}

function IconButton({
  label,
  onClick,
  children,
  disabled,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="rounded p-1.5 text-text-faint hover:bg-white hover:text-text disabled:opacity-30"
    >
      {children}
    </button>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-text-muted">{label}</dt>
      <dd className="tabular">{value}</dd>
    </div>
  );
}
