"use client";

import { useMemo, useState } from "react";
import { HEALTH_CHECKS, SAMPLE_PROPOSAL_TEXT, checkProposal, type HealthCategory } from "@/lib/proposal-health";
import { IconArrow, IconCheck, IconShield } from "./icons";

const CATEGORIES: HealthCategory[] = ["Scope", "Money", "Process", "Decision"];

const GRADE_STYLE: Record<string, string> = {
  Strong: "border-[#cfe9dd] bg-[#edf7f2] text-positive",
  Good: "border-[#d5e0d9] bg-accent-soft text-accent-strong",
  "Needs work": "border-[#f2e2bf] bg-[#fdf6e7] text-warning",
  Risky: "border-[#eccdd2] bg-[#fbefef] text-danger",
};

export function ProposalHealthCheck() {
  const [text, setText] = useState("");
  const [checked, setChecked] = useState(false);

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const canCheck = words >= 20;
  const result = useMemo(() => checkProposal(text), [text]);
  const showResult = checked && canCheck;

  function loadSample() {
    setText(SAMPLE_PROPOSAL_TEXT);
    setChecked(true);
  }

  function clear() {
    setText("");
    setChecked(false);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr] lg:items-start">
      <div className="card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="proposal-health-text" className="text-[15px] font-semibold">
            Paste your proposal text
          </label>
          <span className="tabular text-[11px] text-text-faint">
            {words} {words === 1 ? "word" : "words"}
          </span>
        </div>
        <p className="mt-1 text-[12px] leading-5 text-text-muted">
          Copy the text from your document editor. The check reads it in this browser and sends
          nothing to a server.
        </p>
        <textarea
          id="proposal-health-text"
          className="input mt-4 min-h-[330px] resize-y font-mono text-[12px] leading-6"
          rows={16}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your full proposal here. Or load the sample to see how the check works."
          aria-describedby="proposal-health-hint"
        />
        <p id="proposal-health-hint" className="mt-2 text-[11px] leading-5 text-text-faint">
          At least 20 words are needed. A full draft gives the most useful result.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setChecked(true)}
            disabled={!canCheck}
          >
            Check my proposal
            <IconArrow />
          </button>
          <button type="button" className="btn btn-ghost" onClick={loadSample}>
            Load sample
          </button>
          {text ? (
            <button type="button" className="btn btn-quiet" onClick={clear}>
              Clear
            </button>
          ) : null}
        </div>
        {!canCheck && text.trim() ? (
          <p className="mt-3 text-[12px] text-text-muted">
            Add {20 - words} more {20 - words === 1 ? "word" : "words"} to run the check.
          </p>
        ) : null}
      </div>

      <div aria-live="polite">
        {showResult ? (
          <div className="space-y-4">
            <div className="card p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-text-faint">
                    Proposal health score
                  </p>
                  <p className="mt-1 flex items-baseline gap-1.5">
                    <span className="tabular text-5xl font-semibold tracking-tight">{result.score}</span>
                    <span className="text-sm text-text-faint">/ 100</span>
                  </p>
                </div>
                <span
                  className={`rounded-pill border px-3 py-1 text-[12px] font-semibold ${GRADE_STYLE[result.grade]}`}
                >
                  {result.grade}
                </span>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface-sunken" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-accent transition-[width] duration-500"
                  style={{ width: `${result.score}%` }}
                />
              </div>
              <p className="mt-4 text-[13px] leading-6 text-text-muted">{result.summary}</p>
              <p className="mt-3 text-[11px] text-text-faint">
                {result.passed.length} of {HEALTH_CHECKS.length} checks passed · {result.words} words · about{" "}
                {result.readingMinutes} min read
              </p>
            </div>

            {result.flags.length > 0 ? (
              <div className="rounded-card border border-[#f2e2bf] bg-[#fdf6e7] p-5">
                <p className="text-[13px] font-semibold text-[#7a5306]">
                  Wording to fix ({result.flags.length})
                </p>
                <ul className="mt-3 space-y-2.5">
                  {result.flags.map((f) => (
                    <li key={f.term} className="text-[12px] leading-5 text-[#7a5306]">
                      <span className="mr-1.5 rounded border border-[#eddcb8] bg-white/70 px-1.5 py-0.5 font-mono text-[11px]">
                        {f.term}
                      </span>
                      {f.note}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {result.missed.length > 0 ? (
              <div className="card p-5 sm:p-6">
                <h2 className="text-[15px] font-semibold">
                  Fix before you send ({result.missed.length})
                </h2>
                <ol className="mt-4 space-y-4">
                  {result.missed.map((m) => (
                    <li key={m.id} className="border-l-2 border-[#d5e0d9] pl-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[13px] font-semibold">{m.label}</span>
                        <span className="rounded-pill border border-line bg-surface-sunken px-2 py-0.5 text-[10px] font-medium text-text-muted">
                          {m.category}
                        </span>
                        {m.weight === 2 ? (
                          <span className="rounded-pill border border-[#eccdd2] bg-[#fbefef] px-2 py-0.5 text-[10px] font-medium text-danger">
                            Core
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1.5 text-[12px] leading-5 text-text-muted">{m.why}</p>
                      <p className="mt-1.5 text-[12px] leading-5 text-text">
                        <span className="font-medium">Add:</span> {m.fix}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            ) : (
              <div className="rounded-card border border-[#cfe9dd] bg-[#f4fbf8] p-5">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-positive text-white">
                    <IconCheck className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold">All 12 checks passed</p>
                    <p className="mt-1 text-[12px] leading-5 text-text-muted">
                      Read the document once more for accuracy: names, numbers, dates and the
                      currency. Then check any wording flagged above.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {result.passed.length > 0 ? (
              <div className="card p-5 sm:p-6">
                <h2 className="text-[14px] font-semibold">Checks passed ({result.passed.length})</h2>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {result.passed.map((p) => (
                    <li key={p.id} className="flex items-start gap-2 text-[12px] leading-5 text-text-muted">
                      <IconCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-positive" />
                      {p.label}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <p className="px-1 text-[11px] leading-5 text-text-faint">
              Rule-based check of your text only. It does not review your contract, tax position or
              local law, and it is not legal advice.
            </p>
          </div>
        ) : (
          <div className="card p-5 sm:p-6">
            <span className="icon-tile">
              <IconShield />
            </span>
            <h2 className="mt-4 text-[16px] font-semibold">What the check looks for</h2>
            <p className="mt-1.5 text-[13px] leading-6 text-text-muted">
              Twelve transparent rules across scope, money, process and the final decision. No model
              call. No account. No email.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {CATEGORIES.map((category) => (
                <div key={category}>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-text-faint">
                    {category}
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {HEALTH_CHECKS.filter((c) => c.category === category).map((c) => (
                      <li key={c.id} className="flex items-start gap-2 text-[12px] leading-5 text-text-muted">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {c.label}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-5 rounded-md bg-surface-sunken px-3 py-2.5 text-[12px] leading-5 text-text-muted">
              Your result will show a score out of 100, the checks you passed, the fixes to make
              first and any risky wording such as “unlimited” or “ASAP”.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
