import { NextResponse } from "next/server";
import { getAdapter, aiMode } from "@/lib/ai/provider";
import type { AiTask } from "@/lib/ai/types";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { emptyBrief } from "@/lib/generator";
import type { Brief } from "@/lib/types";

export const runtime = "nodejs";

const TASKS: AiTask[] = [
  "proposal-sections",
  "client-email",
  "follow-up",
  "scope",
  "timeline",
  "service-description",
];

export async function GET() {
  return NextResponse.json({ mode: aiMode() });
}

export async function POST(request: Request) {
  const limiter = rateLimit(clientKey(request.headers), 12, 60_000);
  if (!limiter.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Try again in a minute." },
      { status: 429, headers: { "retry-after": "60" } },
    );
  }

  let body: unknown;
  try {
    const text = await request.text();
    if (text.length > 20_000) {
      return NextResponse.json({ ok: false, error: "Request too large." }, { status: 413 });
    }
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const payload = body as { task?: unknown; input?: unknown };
  if (typeof payload.task !== "string" || !TASKS.includes(payload.task as AiTask)) {
    return NextResponse.json({ ok: false, error: "Unknown task." }, { status: 400 });
  }
  if (!payload.input || typeof payload.input !== "object" || Array.isArray(payload.input)) {
    return NextResponse.json({ ok: false, error: "Invalid input." }, { status: 400 });
  }

  const task = payload.task as AiTask;
  const input = sanitize(task, payload.input as Record<string, unknown>);

  if (
    (task === "scope" || task === "timeline" || task === "client-email" || task === "follow-up") &&
    (typeof input.projectTitle !== "string" || !input.projectTitle.trim())
  ) {
    return NextResponse.json({ ok: false, error: "Project title is required." }, { status: 400 });
  }
  if (task === "scope" && (!Array.isArray(input.deliverables) || input.deliverables.length === 0)) {
    return NextResponse.json({ ok: false, error: "Add at least one deliverable." }, { status: 400 });
  }
  if (task === "service-description" && (typeof input.service !== "string" || !input.service.trim())) {
    return NextResponse.json({ ok: false, error: "Service name is required." }, { status: 400 });
  }

  const result = await getAdapter().run(task, input);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, mode: result.mode, error: result.error ?? "AI request failed." },
      { status: 502 },
    );
  }
  return NextResponse.json(result);
}

function str(value: unknown, max = 2000): string {
  return typeof value === "string" ? value.slice(0, max) : "";
}

function strList(value: unknown, max = 30): string[] {
  return Array.isArray(value)
    ? value.filter((v): v is string => typeof v === "string").slice(0, max).map((v) => v.slice(0, 300))
    : [];
}

function num(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function sanitize(task: AiTask, raw: Record<string, unknown>): Record<string, unknown> {
  if (task === "proposal-sections") {
    const b = (raw.brief ?? {}) as Record<string, unknown>;
    const brief: Brief = {
      ...emptyBrief(),
      clientName: str(b.clientName, 120),
      clientCompany: str(b.clientCompany, 120),
      clientEmail: str(b.clientEmail, 160),
      projectTitle: str(b.projectTitle, 200),
      projectDescription: str(b.projectDescription, 2000),
      industry: str(b.industry, 120),
      services: strList(b.services),
      deliverables: strList(b.deliverables),
      exclusions: strList(b.exclusions),
      timelineWeeks: num(b.timelineWeeks, 6),
      budget: num(b.budget, 5000),
      hourlyRate: num(b.hourlyRate, 95),
      estimatedHours: num(b.estimatedHours, 60),
      revisionRounds: num(b.revisionRounds, 2),
      extraRoundPrice: num(b.extraRoundPrice, 250),
      supportDays: num(b.supportDays, 14),
      additionalRequirements: str(b.additionalRequirements, 1000),
      pricingMode: b.pricingMode === "hourly" ? "hourly" : "fixed",
      currency: "USD",
      startDate: str(b.startDate, 20),
      taxPercent: 0,
      discountPercent: 0,
    };
    return { brief };
  }
  if (task === "timeline") {
    return {
      projectTitle: str(raw.projectTitle, 200),
      timelineWeeks: num(raw.timelineWeeks, 6),
      deliverables: strList(raw.deliverables),
    };
  }
  if (task === "service-description") {
    return { service: str(raw.service, 200), outcome: str(raw.outcome, 300) };
  }
  if (task === "scope") {
    const deliverables = strList(raw.deliverables, 25).filter((d) => d.trim().length > 0);
    return {
      projectTitle: str(raw.projectTitle, 200).trim(),
      deliverables,
    };
  }
  return {
    clientName: str(raw.clientName, 120),
    projectTitle: str(raw.projectTitle, 200),
    tone: str(raw.tone, 40),
    daysSince: num(raw.daysSince, 5),
  };
}
