import { describe, expect, it } from "vitest";
import { HEALTH_CHECKS, SAMPLE_PROPOSAL_TEXT, checkProposal } from "../proposal-health";

describe("checkProposal", () => {
  it("gives the sample proposal full marks and no flags", () => {
    const result = checkProposal(SAMPLE_PROPOSAL_TEXT);
    expect(result.score).toBe(100);
    expect(result.grade).toBe("Strong");
    expect(result.passed).toHaveLength(HEALTH_CHECKS.length);
    expect(result.missed).toHaveLength(0);
    expect(result.flags).toHaveLength(0);
  });

  it("returns an empty, risky result for blank text", () => {
    const result = checkProposal("   ");
    expect(result.score).toBe(0);
    expect(result.grade).toBe("Risky");
    expect(result.words).toBe(0);
    expect(result.missed).toHaveLength(HEALTH_CHECKS.length);
    expect(result.passed).toHaveLength(0);
  });

  it("drops the score and lists exclusions when that line is removed", () => {
    const withoutExclusions = SAMPLE_PROPOSAL_TEXT.replace(/Not included:[^\n]+\n?/, "");
    const result = checkProposal(withoutExclusions);
    expect(result.score).toBeLessThan(100);
    expect(result.missed.map((m) => m.id)).toContain("exclusions");
    // Core checks sort before lighter checks.
    expect(result.missed[0].weight).toBe(2);
  });

  it("flags vague wording such as unlimited, ASAP and TBD", () => {
    const result = checkProposal("Unlimited revisions are included and delivery is ASAP. Budget TBD.");
    expect(result.flags.map((f) => f.term)).toEqual(expect.arrayContaining(["unlimited", "ASAP", "TBD"]));
  });
});
