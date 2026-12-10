"use client";

import { useState } from "react";
import { ListEditor, SelectField, TextArea, TextField } from "./form";
import { IconSpark } from "./icons";
import type { AiTask } from "@/lib/ai/types";

type ResultText = { kind: "text"; title: string; body: string[]; bullets?: string[] };
type ResultTimeline = { kind: "timeline"; steps: { name: string; duration: string; detail: string }[] };
type Result = ResultText | ResultTimeline;

export function AiTool({ task }: { task: AiTask }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"demo" | "live" | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  const [clientName, setClientName] = useState("");
  const [projectTitle, setProjectTitle] = useState("");
  const [tone, setTone] = useState("friendly and direct");
  const [daysSince, setDaysSince] = useState("5");
  const [deliverables, setDeliverables] = useState<string[]>([]);
  const [timelineWeeks, setTimelineWeeks] = useState("6");
  const [service, setService] = useState("");
  const [outcome, setOutcome] = useState("");
  const [validation, setValidation] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setValidation("");
    setError("");

    let input: Record<string, unknown> = {};
    if (task === "client-email" || task === "follow-up") {
      if (!clientName.trim()) return setValidation("Add the client name.");
      if (!projectTitle.trim()) return setValidation("Add the project title.");
      input = {
        clientName,
        projectTitle,
        tone,
        daysSince: Number(daysSince) || 5,
      };
    }
    if (task === "scope") {
      if (!projectTitle.trim()) return setValidation("Add the project title.");
      if (deliverables.length === 0) return setValidation("Add at least one deliverable.");
      input = { projectTitle, deliverables };
    }
    if (task === "timeline") {
      if (!projectTitle.trim()) return setValidation("Add the project title.");
      input = { projectTitle, timelineWeeks: Number(timelineWeeks) || 6, deliverables };
    }
    if (task === "service-description") {
      if (!service.trim()) return setValidation("Add the service name.");
      input = { service, outcome };
    }

    setBusy(true);
    setResult(null);
    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ task, input }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        mode?: "demo" | "live";
        output?: Result;
        error?: string;
      };
      if (!res.ok || !json.ok || !json.output) {
        throw new Error(json.error || "The writer did not return a result.");
      }
      setResult(json.output);
      setMode(json.mode ?? "demo");
    } catch (err) {
      setError(err instanceof Error ? err.message : "The request failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1fr] lg:items-start">
      <form onSubmit={submit} className="card p-5" noValidate>
        <div className="space-y-4">
          {task === "service-description" ? (
            <>
              <TextField
                label="Service name"
                value={service}
                onChange={setService}
                placeholder="Website design for service businesses"
                required
              />
              <TextField
                label="Outcome for the client"
                value={outcome}
                onChange={setOutcome}
                placeholder="more enquiries from the right customers"
              />
            </>
          ) : (
            <>
              {(task === "client-email" || task === "follow-up") && (
                <TextField label="Client name" value={clientName} onChange={setClientName} placeholder="Mara" required />
              )}
              <TextField
                label="Project title"
                value={projectTitle}
                onChange={setProjectTitle}
                placeholder="Marketing website redesign"
                required
              />
            </>
          )}

          {(task === "scope" || task === "timeline") && (
            <ListEditor
              label="Deliverables"
              items={deliverables}
              onChange={setDeliverables}
              placeholder="Add a deliverable"
              hint="Each item becomes a line in the output."
            />
          )}

          {task === "timeline" ? (
            <TextField
              label="Timeline (weeks)"
              type="number"
              min={1}
              max={104}
              value={timelineWeeks}
              onChange={setTimelineWeeks}
            />
          ) : null}

          {task === "client-email" ? (
            <SelectField
              label="Tone"
              value={tone}
              onChange={setTone}
              options={[
                { value: "friendly and direct", label: "Friendly and direct" },
                { value: "formal", label: "Formal" },
                { value: "brief", label: "Brief" },
              ]}
            />
          ) : null}

          {task === "follow-up" ? (
            <TextField
              label="Days since you sent it"
              type="number"
              min={1}
              max={120}
              value={daysSince}
              onChange={setDaysSince}
            />
          ) : null}

          {task === "scope" || task === "timeline" ? (
            <TextArea
              label="Extra context (optional)"
              value={outcome}
              onChange={setOutcome}
              hint="Not sent to the writer in demo mode. Live mode uses the same fields only."
            />
          ) : null}
        </div>

        {validation ? (
          <p role="alert" className="mt-3 text-sm text-danger">
            {validation}
          </p>
        ) : null}
        {error ? (
          <p role="alert" className="mt-3 rounded-lg border border-[#f3d3d7] bg-[#fdf1f2] px-3 py-2 text-sm text-danger">
            {error}
          </p>
        ) : null}

        <button type="submit" className="btn btn-primary mt-4 w-full" disabled={busy}>
          <IconSpark />
          {busy ? "Working…" : "Generate"}
        </button>
        <p className="mt-2 text-[11px] leading-5 text-text-faint">
          Runs on the server. No key is exposed to this page. In demo mode a rules-based writer
          answers and the result says so.
        </p>
      </form>

      <div className="card min-h-[280px] p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-[14px] font-semibold">Result</h2>
          {mode ? (
            <span
              className={`rounded-pill border px-2 py-0.5 text-[11px] font-medium ${
                mode === "live"
                  ? "border-[#cfe9dd] bg-[#edf7f2] text-[var(--positive)]"
                  : "border-[#f2e2bf] bg-[#fdf6e7] text-[var(--warning)]"
              }`}
            >
              {mode === "live" ? "Live model" : "Demo rules — no model"}
            </span>
          ) : null}
        </div>

        {!result && !busy ? (
          <p className="mt-4 text-[13px] leading-6 text-text-muted">
            Fill the form and generate. The output appears here and you can copy it. Nothing is
            stored on a server.
          </p>
        ) : null}
        {busy ? <p className="mt-4 text-[13px] text-text-muted">Writing…</p> : null}

        {result && result.kind === "text" ? (
          <div className="mt-3">
            <h3 className="text-[13px] font-semibold">{result.title}</h3>
            <div className="mt-2 space-y-2 whitespace-pre-wrap text-[13px] leading-6 text-text-muted">
              {result.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {result.bullets?.length ? (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-[13px] leading-6 text-text-muted">
                {result.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            ) : null}
            <button
              type="button"
              className="btn btn-ghost mt-4 !min-h-9 !py-1.5 text-[12px]"
              onClick={() =>
                navigator.clipboard?.writeText(
                  `${result.title}\n\n${result.body.join("\n\n")}\n\n${(result.bullets ?? []).join("\n")}`,
                )
              }
            >
              Copy text
            </button>
          </div>
        ) : null}

        {result && result.kind === "timeline" ? (
          <ol className="mt-4 space-y-3">
            {result.steps.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="tabular mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[11px] font-semibold text-accent-strong">
                  {i + 1}
                </span>
                <div>
                  <p className="text-[13px] font-medium">
                    {s.name} <span className="font-normal text-text-faint">· {s.duration}</span>
                  </p>
                  <p className="text-[12px] leading-5 text-text-muted">{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        ) : null}
      </div>
    </div>
  );
}
