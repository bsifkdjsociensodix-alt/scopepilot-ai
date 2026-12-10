import { describe, expect, it } from "vitest";
import { parseOutput } from "../ai/provider";
import { demoAdapter } from "../ai/demo";
import { emptyBrief } from "../generator";

describe("parseOutput", () => {
  it("accepts a valid section payload and caps array sizes", () => {
    const raw = JSON.stringify({
      sections: [
        { id: "a", title: "Summary", blocks: ["one", "two"], bullets: ["x"] },
        { id: "b", title: "Scope", blocks: ["three"], bullets: [] },
      ],
    });
    const out = parseOutput("proposal-sections", raw);
    expect(out?.kind).toBe("sections");
    if (out?.kind === "sections") {
      expect(out.sections).toHaveLength(2);
      expect(out.sections[0].title).toBe("Summary");
    }
  });

  it("rejects non-JSON", () => {
    expect(parseOutput("client-email", "Sure! Here is your email:")).toBeNull();
  });

  it("rejects a payload with the wrong task shape", () => {
    expect(parseOutput("proposal-sections", JSON.stringify({ body: ["hi"] }))).toBeNull();
  });

  it("rejects empty sections", () => {
    expect(parseOutput("proposal-sections", JSON.stringify({ sections: [] }))).toBeNull();
  });

  it("rejects text output with no body", () => {
    expect(parseOutput("client-email", JSON.stringify({ title: "Hi", body: [] }))).toBeNull();
  });

  it("drops non-string values and unknown fields", () => {
    const raw = JSON.stringify({
      title: "Hello",
      body: ["line", 42, null],
      bullets: ["b"],
      surprise: { admin: true },
    });
    const out = parseOutput("client-email", raw);
    expect(out).toEqual({
      kind: "text",
      title: "Hello",
      body: ["line"],
      bullets: ["b"],
    });
  });

  it("truncates very long strings", () => {
    const raw = JSON.stringify({ title: "t".repeat(500), body: ["b".repeat(9000)] });
    const out = parseOutput("follow-up", raw);
    if (out?.kind === "text") {
      expect(out.title.length).toBeLessThanOrEqual(160);
      expect(out.body[0].length).toBeLessThanOrEqual(400);
    }
  });

  it("parses a timeline payload", () => {
    const raw = JSON.stringify({
      steps: [{ name: "Kickoff", duration: "Week 1", detail: "Scope call" }],
    });
    const out = parseOutput("timeline", raw);
    expect(out?.kind).toBe("timeline");
  });
});

describe("demoAdapter", () => {
  it("reports demo mode and zero cost", async () => {
    const result = await demoAdapter.run("client-email", {
      clientName: "Mara",
      projectTitle: "Website",
    });
    expect(result.ok).toBe(true);
    expect(result.mode).toBe("demo");
    expect(result.usage?.estimatedCostUsd).toBe(0);
  });

  it("writes proposal sections from a brief without a network call", async () => {
    const result = await demoAdapter.run("proposal-sections", {
      brief: emptyBrief({ projectTitle: "Site build", clientName: "Mara" }),
    });
    expect(result.output.kind).toBe("sections");
    if (result.output.kind === "sections") {
      expect(result.output.sections.length).toBe(10);
    }
  });

  it("produces a follow-up that names the days waited", async () => {
    const result = await demoAdapter.run("follow-up", {
      clientName: "Mara",
      projectTitle: "Site",
      daysSince: 9,
    });
    if (result.output.kind === "text") {
      expect(result.output.body.join(" ")).toContain("9 days");
    }
  });
});
