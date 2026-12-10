export type AiTask =
  | "proposal-sections"
  | "client-email"
  | "follow-up"
  | "scope"
  | "timeline"
  | "service-description";

export type AiMode = "demo" | "live";

export type AiResult = {
  ok: boolean;
  mode: AiMode;
  provider: string;
  task: AiTask;
  output: AiOutput;
  usage?: { promptTokens: number; completionTokens: number; estimatedCostUsd: number };
  error?: string;
};

export type AiOutput =
  | { kind: "sections"; sections: { id: string; title: string; blocks: string[]; bullets: string[] }[] }
  | { kind: "text"; title: string; body: string[]; bullets?: string[] }
  | { kind: "timeline"; steps: { name: string; duration: string; detail: string }[] };

export type AiAdapter = {
  name: string;
  mode: AiMode;
  run(task: AiTask, input: Record<string, unknown>): Promise<AiResult>;
};
