import { demoAdapter } from "./demo";
import type { AiAdapter, AiOutput, AiResult, AiTask } from "./types";

/**
 * Provider-independent AI. The app only talks to this interface, so a new
 * provider is a new adapter, not a rewrite.
 *
 * Live mode needs AI_API_KEY. Nothing else. Without a key the app uses the
 * rules-based demo adapter and says so in the UI.
 */
export function getAdapter(): AiAdapter {
  const key = process.env.AI_API_KEY;
  if (!key) return demoAdapter;
  return createOpenAiCompatibleAdapter({
    key,
    baseUrl: process.env.AI_BASE_URL || "https://api.openai.com/v1",
    model: process.env.AI_MODEL || "gpt-4o-mini",
  });
}

export function aiMode(): "demo" | "live" {
  return process.env.AI_API_KEY ? "live" : "demo";
}

type Config = { key: string; baseUrl: string; model: string };

const COST_PER_1K: Record<string, { input: number; output: number }> = {
  "gpt-4o-mini": { input: 0.00015, output: 0.0006 },
};

export function createOpenAiCompatibleAdapter(cfg: Config): AiAdapter {
  return {
    name: `openai-compatible:${cfg.model}`,
    mode: "live",
    async run(task, input) {
      const prompt = buildPrompt(task, input);
      let lastError = "AI request failed.";

      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 25_000);
          const res = await fetch(`${cfg.baseUrl}/chat/completions`, {
            method: "POST",
            signal: controller.signal,
            headers: {
              "content-type": "application/json",
              authorization: `Bearer ${cfg.key}`,
            },
            body: JSON.stringify({
              model: cfg.model,
              temperature: 0.4,
              response_format: { type: "json_object" },
              messages: [
                { role: "system", content: prompt.system },
                { role: "user", content: prompt.user },
              ],
            }),
          });
          clearTimeout(timer);

          if (!res.ok) {
            lastError = `Provider returned ${res.status}.`;
            if (res.status === 401 || res.status === 403) break;
            continue;
          }

          const json = (await res.json()) as {
            choices?: { message?: { content?: string } }[];
            usage?: { prompt_tokens?: number; completion_tokens?: number };
          };
          const raw = json.choices?.[0]?.message?.content;
          if (!raw) {
            lastError = "Provider returned an empty response.";
            continue;
          }

          const parsed = parseOutput(task, raw);
          if (!parsed) {
            lastError = "Provider output did not match the expected shape.";
            continue;
          }

          const promptTokens = json.usage?.prompt_tokens ?? 0;
          const completionTokens = json.usage?.completion_tokens ?? 0;
          const rate = COST_PER_1K[cfg.model];
          const estimatedCostUsd = rate
            ? (promptTokens / 1000) * rate.input + (completionTokens / 1000) * rate.output
            : 0;

          const result: AiResult = {
            ok: true,
            mode: "live",
            provider: this.name,
            task,
            output: parsed,
            usage: { promptTokens, completionTokens, estimatedCostUsd },
          };
          return result;
        } catch (err) {
          lastError = err instanceof Error ? err.message : "Network error.";
        }
      }

      return {
        ok: false,
        mode: "live",
        provider: this.name,
        task,
        output: { kind: "text", title: "AI request failed", body: [] },
        error: lastError,
      };
    },
  };
}

/** Strict output checks. Untrusted model text never reaches the page unvalidated. */
export function parseOutput(task: AiTask, raw: string): AiOutput | null {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!data || typeof data !== "object") return null;
  const obj = data as Record<string, unknown>;
  const clean = (v: unknown, max = 2000) =>
    typeof v === "string" ? v.slice(0, max) : "";
  const cleanList = (v: unknown, max = 12) =>
    Array.isArray(v)
      ? v.slice(0, max).map((x) => clean(x, 400)).filter(Boolean)
      : [];

  if (task === "proposal-sections") {
    if (!Array.isArray(obj.sections)) return null;
    const sections = obj.sections.slice(0, 12).map((s, i) => {
      const sec = (s ?? {}) as Record<string, unknown>;
      return {
        id: clean(sec.id, 40) || `section-${i}`,
        title: clean(sec.title, 120) || `Section ${i + 1}`,
        blocks: cleanList(sec.blocks, 6),
        bullets: cleanList(sec.bullets, 12),
      };
    });
    return sections.length ? { kind: "sections", sections } : null;
  }

  if (task === "timeline") {
    if (!Array.isArray(obj.steps)) return null;
    const steps = obj.steps.slice(0, 12).map((s, i) => {
      const step = (s ?? {}) as Record<string, unknown>;
      return {
        name: clean(step.name, 120) || `Step ${i + 1}`,
        duration: clean(step.duration, 60) || "To be confirmed",
        detail: clean(step.detail, 500),
      };
    });
    return steps.length ? { kind: "timeline", steps } : null;
  }

  const body = cleanList(obj.body, 12);
  if (!body.length) return null;
  return {
    kind: "text",
    title: clean(obj.title, 160) || "Result",
    body,
    bullets: cleanList(obj.bullets, 10),
  };
}

function buildPrompt(task: AiTask, input: Record<string, unknown>) {
  const shared =
    "You write for ScopePilot AI, a proposal tool for freelancers. Use plain, direct English. " +
    "No hype, no invented statistics, no fake testimonials. Never promise search rankings. " +
    "Return only JSON.";
  const schemas: Record<AiTask, string> = {
    "proposal-sections":
      'JSON shape: {"sections":[{"id":string,"title":string,"blocks":[string],"bullets":[string]}]}',
    "client-email":
      'JSON shape: {"title":string,"body":[string],"bullets":[string]}',
    "follow-up": 'JSON shape: {"title":string,"body":[string],"bullets":[string]}',
    "scope": 'JSON shape: {"title":string,"body":[string],"bullets":[string]}',
    "service-description":
      'JSON shape: {"title":string,"body":[string],"bullets":[string]}',
    timeline: 'JSON shape: {"steps":[{"name":string,"duration":string,"detail":string}]}',
  };
  return {
    system: `${shared} ${schemas[task]}`,
    user: JSON.stringify(input).slice(0, 12_000),
  };
}
