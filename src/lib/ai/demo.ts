import { generateSections } from "../generator";
import type { Brief } from "../types";
import { suggestMilestones, round2 } from "../pricing";
import type { AiAdapter, AiOutput, AiResult, AiTask } from "./types";

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value.slice(0, 4000) : fallback;
}

function asNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

/**
 * Rules-based adapter. It never calls a network service and never claims to.
 * The UI labels every result from this adapter as demo output.
 */
export const demoAdapter: AiAdapter = {
  name: "scopepilot-demo-rules",
  mode: "demo",
  async run(task: AiTask, input: Record<string, unknown>): Promise<AiResult> {
    const output = buildOutput(task, input);
    return {
      ok: true,
      mode: "demo",
      provider: "scopepilot-demo-rules",
      task,
      output,
      usage: { promptTokens: 0, completionTokens: 0, estimatedCostUsd: 0 },
    };
  },
};

function buildOutput(task: AiTask, input: Record<string, unknown>): AiOutput {
  switch (task) {
    case "proposal-sections": {
      const brief = input.brief as Brief;
      return {
        kind: "sections",
        sections: generateSections(brief).map((s) => ({
          id: s.id,
          title: s.title,
          blocks: s.blocks,
          bullets: s.bullets,
        })),
      };
    }
    case "client-email": {
      const client = asString(input.clientName, "there");
      const project = asString(input.projectTitle, "your project");
      const tone = asString(input.tone, "friendly");
      const body = [
        `Hi ${client},`,
        `Thank you for the details on ${project}. I have read through the brief and I think the work is a good fit.`,
        `I have put together a proposal that sets out the scope, the deliverables, the timeline and the price, so you can see exactly what is included before we start.`,
        `You can read it in about ten minutes. If it looks right, reply and I will send the agreement and the kickoff dates.`,
        `If anything is missing from the scope, tell me and I will adjust it. I would rather fix it now than during the project.`,
        `Best regards,\nYour name`,
      ];
      return {
        kind: "text",
        title: `Email to ${client} about ${project}`,
        body,
        bullets: [
          `Tone: ${tone}`,
          "Includes a clear ask: reply to confirm.",
          "Invites corrections before work starts.",
        ],
      };
    }
    case "follow-up": {
      const client = asString(input.clientName, "there");
      const project = asString(input.projectTitle, "the project");
      const days = asNumber(input.daysSince, 5);
      return {
        kind: "text",
        title: `Follow-up after ${days} quiet days`,
        body: [
          `Hi ${client},`,
          `I am checking in on the proposal for ${project}, sent ${days} days ago.`,
          `If the timing is not right, that is useful to know and I will close the draft. If the scope or price needs a change, send me the parts you want to adjust and I will send a revised version.`,
          `The price in the current proposal holds for another 30 days.`,
          `Best regards,\nYour name`,
        ],
        bullets: ["Two clear answers requested: not now, or revise."],
      };
    }
    case "scope": {
      const project = asString(input.projectTitle, "the project");
      const deliverables = Array.isArray(input.deliverables)
        ? (input.deliverables as string[])
        : [];
      return {
        kind: "text",
        title: `Scope of work: ${project}`,
        body: [
          `This scope covers the work listed below for ${project}. Work not listed here is out of scope and is priced separately through a written change request.`,
        ],
        bullets: deliverables.length
          ? deliverables
          : [
              "Discovery call and written project brief",
              "Agreed design or production rounds",
              "Final files and handover",
            ],
      };
    }
    case "timeline": {
      const weeks = Math.max(1, asNumber(input.timelineWeeks, 6));
      const deliverables = Array.isArray(input.deliverables)
        ? (input.deliverables as string[])
        : [];
      const phases = ["Discovery and kickoff", "Core production", "Review and revisions", "Delivery and handover"];
      const steps = phases.map((name, i) => ({
        name,
        duration: `Week ${Math.max(1, Math.round((weeks / phases.length) * i) + 1)}`,
        detail:
          deliverables[i] ??
          (i === 0
            ? "Confirm scope, gather assets and agree the approval path."
            : i === 1
              ? "Produce the main agreed deliverables."
              : i === 2
                ? "One consolidated feedback round, then final fixes."
                : "Send final files and walk through them."),
      }));
      return { kind: "timeline", steps };
    }
    case "service-description": {
      const service = asString(input.service, "Design service");
      const outcome = asString(input.outcome, "a clear, usable result");
      return {
        kind: "text",
        title: service,
        body: [
          `${service} gives ${outcome}. The work starts with a short brief, moves through agreed rounds and ends with files you own.`,
        ],
        bullets: [
          "What it covers: the agreed deliverables and revision rounds.",
          "What it needs from you: assets, access and one decision maker.",
          "What it costs: a fixed price for the scope, quoted in advance.",
        ],
      };
    }
    default:
      return { kind: "text", title: "Result", body: ["No output for this task."] };
  }
}

export function estimateMilestonePlan(total: number, weeks: number) {
  return suggestMilestones(round2(total), "fixed").map((m, i) => ({
    ...m,
    week: Math.max(1, Math.round((weeks / 3) * i) + 1),
  }));
}
