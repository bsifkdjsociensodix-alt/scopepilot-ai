/**
 * Rule-based proposal check. It reads the text only in the browser and gives a
 * transparent score from 12 known signals. There is no model call and no
 * network request. The checks describe common commercial gaps; they are not
 * legal advice and do not read the contract behind the proposal.
 */

export type HealthCategory = "Scope" | "Money" | "Process" | "Decision";

export type HealthCheckDefinition = {
  id: string;
  label: string;
  category: HealthCategory;
  /** 2 means a core protection. Missing it costs more than a 1. */
  weight: 1 | 2;
  why: string;
  fix: string;
  test: (lower: string) => boolean;
};

export type HealthCheckOutcome = {
  id: string;
  label: string;
  category: HealthCategory;
  weight: 1 | 2;
  why: string;
  fix: string;
};

export type HealthFlag = {
  term: string;
  note: string;
};

export type HealthResult = {
  score: number;
  grade: "Strong" | "Good" | "Needs work" | "Risky";
  summary: string;
  passed: HealthCheckOutcome[];
  missed: HealthCheckOutcome[];
  flags: HealthFlag[];
  words: number;
  readingMinutes: number;
};

export const HEALTH_CHECKS: HealthCheckDefinition[] = [
  {
    id: "scope",
    label: "Scope of work section",
    category: "Scope",
    weight: 1,
    why: "A proposal needs a named place where the work is described. Without it, the client reads the price before the scope.",
    fix: "Add a 'Scope of work' or 'Deliverables' section near the top, before the price.",
    test: (t) => /\b(scope of work|scope|deliverables|included work|will deliver|you will receive)\b/.test(t),
  },
  {
    id: "counted",
    label: "Counted deliverables",
    category: "Scope",
    weight: 1,
    why: "A number gives the scope an edge. 'Website design' can grow; '6 pages' has a visible stopping point.",
    fix: "Add a count to at least one deliverable, for example '6 page designs', '3 videos' or '2 rounds'.",
    test: (t) =>
      /\b(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty)\s+(?:[a-z-]+\s+){0,2}(?:pages?|videos?|rounds?|posts?|designs?|concepts?|weeks?|days?|hours?|exports?|sections?|items?|reels?|cutdowns?|articles?|briefs?|templates?|languages?|revisions?)\b/.test(
        t,
      ),
  },
  {
    id: "exclusions",
    label: "Exclusions or out-of-scope list",
    category: "Scope",
    weight: 2,
    why: "What you do not name can be assumed to be included. A short exclusion list is the cheapest scope protection you can write.",
    fix: "Add a line that starts with 'Not included:' and list copywriting, licences, hosting, extra pages and other items outside the fee.",
    test: (t) =>
      /\b(not included|excluded|exclusions?|out of scope|does not include|do not include|not covered|not part of|separate quote)\b/.test(
        t,
      ),
  },
  {
    id: "price",
    label: "Clear price in a named currency",
    category: "Money",
    weight: 2,
    why: "The client should not have to search for the number or guess the currency. A price without a currency is a question, not a quote.",
    fix: "Add one total with a currency symbol or code, for example 'Total investment: $6,800 USD'.",
    test: (t) =>
      /(?:[$£€₹]\s?\d|\b(?:usd|gbp|eur|cad|aud|sgd|nzd|aed|inr|zar|brl)\b\s?\d|\b(?:total|price|investment|fee|cost)\b[^.\n]{0,40}\b\d[\d,]*)/.test(
        t,
      ),
  },
  {
    id: "payment",
    label: "Deposit or payment schedule",
    category: "Money",
    weight: 1,
    why: "A total is not a payment plan. A deposit and milestones tell the client when money moves and protect your cash flow.",
    fix: "Add a payment schedule, for example '40% deposit on acceptance, 35% at design sign-off, 25% at launch'.",
    test: (t) =>
      /\b(deposit|upfront|up front|down payment|payment schedule|milestone payments?|install?ments?|first invoice|advance payment)\b/.test(
        t,
      ),
  },
  {
    id: "timeline",
    label: "Timeline or delivery phases",
    category: "Process",
    weight: 1,
    why: "A finish line turns the proposal into a plan. It also gives you a fair reason to ask for feedback on time.",
    fix: "Add a total duration in weeks and the main phases, for example '7 weeks: discovery, design, build, launch'.",
    test: (t) =>
      /\b(timeline|weeks?|business days?|working days?|delivery date|go-live|launch date|roadmap|schedule|phases?)\b/.test(
        t,
      ),
  },
  {
    id: "revisions",
    label: "Revision limit",
    category: "Process",
    weight: 1,
    why: "Unlimited feedback has no finish line. A round limit makes the review stage predictable for both sides.",
    fix: "Add the number of rounds, for example 'Two rounds of revisions are included'.",
    test: (t) => /\b(revisions?|revision rounds?|rounds? of (?:feedback|changes|revisions))\b/.test(t),
  },
  {
    id: "extra-round",
    label: "Price for an extra round",
    category: "Money",
    weight: 2,
    why: "A revision limit without a price for the next round invites free work. A number turns a request into a decision.",
    fix: "Add the price, for example 'Additional round: $300, quoted before work starts'.",
    test: (t) =>
      /(?:\b(?:additional|extra|further|subsequent|another)\s+(?:round|revision)\b[^.\n]{0,70}(?:[$£€₹]\s?\d|\b\d[\d,]*\b)|(?:[$£€₹]\s?\d[\d,]*|\b\d[\d,]*\b)[^.\n]{0,30}\b(?:per|for (?:an|each|every)|\/)\s*(?:extra|additional)?\s*(?:round|revision)\b)/.test(
        t,
      ),
  },
  {
    id: "change-request",
    label: "Change-request process",
    category: "Process",
    weight: 2,
    why: "New work is not a revision. A written path for new requests lets you say yes with a price instead of a difficult no.",
    fix: "Add one sentence: 'New work outside this scope is handled as a change request, quoted in writing before it starts.'",
    test: (t) =>
      /\b(change requests?|change orders?|variation requests?|new work[^.\n]{0,50}quoted|new requirements?[^.\n]{0,50}quoted|out-of-scope requests?)\b/.test(
        t,
      ),
  },
  {
    id: "validity",
    label: "Validity date",
    category: "Decision",
    weight: 1,
    why: "A price has a shelf life. A validity window protects you from accepting an old quote after your costs or capacity change.",
    fix: "Add a validity line, for example 'This proposal is valid for 30 days from the date above'.",
    test: (t) =>
      /\b(valid (?:until|for|through)|validity|expires?|expiry|quote is valid|proposal is valid)\b/.test(t),
  },
  {
    id: "responsibilities",
    label: "Client responsibilities or feedback window",
    category: "Process",
    weight: 1,
    why: "Most late projects wait on content, approvals or access. Naming the client's side keeps the timeline honest.",
    fix: "Add what the client supplies and the feedback window, for example 'Client provides copy and logo files. Feedback within 5 business days.'",
    test: (t) =>
      /\b(client (?:will )?(?:provide|supply|approve|send|share|review)|you (?:will )?provide|approval window|feedback (?:by|within)|reviews? (?:within|by)|response time)\b/.test(
        t,
      ),
  },
  {
    id: "next-step",
    label: "One clear next step",
    category: "Decision",
    weight: 1,
    why: "A proposal should end with one easy action. A clear next step helps the client decide and keeps the thread moving.",
    fix: "End with one action, for example 'Next step: reply to confirm and I will send the first invoice.'",
    test: (t) =>
      /\b(next steps?|to proceed|to accept|accept(?:ing)? (?:the|this) proposal|reply to (?:confirm|this email)|sign(?:ed|ature)?|book a call|schedule a call|get started|confirm by)\b/.test(
        t,
      ),
  },
];

const FLAG_RULES: { pattern: RegExp; term: string; note: string }[] = [
  {
    pattern: /\bunlimited\b/i,
    term: "unlimited",
    note: "Remove it, or put a number and a price on the limit. Unlimited revisions and support are open-ended costs.",
  },
  {
    pattern: /\basap\b/i,
    term: "ASAP",
    note: "Replace ASAP with a date or a number of business days. Both sides can plan around a date.",
  },
  {
    pattern: /\betc\.?(?:\s|$)/i,
    term: "etc.",
    note: "Replace 'etc.' with the actual items. An open list reads as an open scope.",
  },
  {
    pattern: /\b(?:tbd|to be determined|to be confirmed|tbc)\b/i,
    term: "TBD",
    note: "Fill in the open term before you send. A blank number becomes the client's number.",
  },
  {
    pattern: /\band more\b/i,
    term: "and more",
    note: "Name the extra items or delete the phrase. 'And more' has no boundary.",
  },
  {
    pattern: /\bas needed\b/i,
    term: "as needed",
    note: "Say how many hours, rounds or days are included. 'As needed' has no cap.",
  },
];

const TOTAL_WEIGHT = HEALTH_CHECKS.reduce((sum, c) => sum + c.weight, 0);

export const SAMPLE_PROPOSAL_TEXT = `Proposal for Northwind Studio
Prepared for: Mara Ellison, Northwind Studio
Project: Marketing website redesign

Summary
Northwind Studio needs a clear marketing site for three service lines. The site will explain each service, show proof of past work and make it easy for a visitor to book a call.

Scope of work
Deliverables:
- 6 page designs and one responsive build for the agreed pages
- One contact form with spam protection
- Basic on-page search fields for each page
- 2 rounds of consolidated revisions per phase

Not included: copywriting, photography, stock licences, hosting, maintenance and any page not listed above.

Investment
Total investment: $6,800 USD. Expenses such as fonts and stock images are extra and must be approved in writing first.
Payment schedule: 40% deposit on acceptance, 35% at design sign-off and 25% at launch.

Timeline
The project takes 7 weeks across discovery, design, build and launch. Reviews happen in week 3 and week 6.

Revisions
Two rounds of revisions are included per phase. One round means one consolidated set of notes from the named approver. Additional round: $300, quoted before work starts.

Change requests
New work outside the scope above is handled as a change request, quoted in writing before it starts.

Client responsibilities
The client will provide copy, logo files and feedback within 5 business days of each review link. Late feedback moves the timeline by the same number of days.

Validity
This proposal is valid for 30 days from the date above.

Next step
Reply to confirm this proposal and I will send the agreement and the first invoice.`;

function buildSummary(grade: HealthResult["grade"]): string {
  switch (grade) {
    case "Strong":
      return "This reads like a complete commercial document: scope, money and process are visible. Read it once more for accuracy, then send it.";
    case "Good":
      return "A solid draft. Fix the gaps below before you send it. The missing terms are the ones a client is most likely to ask about.";
    case "Needs work":
      return "The client would have to ask several basic questions. Close the gaps below, then run the check again before you send.";
    default:
      return "Too many important terms are missing. Do not send this draft yet. Add the core terms below and check it again.";
  }
}

export function checkProposal(raw: string): HealthResult {
  const text = raw.replace(/\r\n/g, "\n");
  const lower = text.toLowerCase();
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const passed: HealthCheckOutcome[] = [];
  const missed: HealthCheckOutcome[] = [];

  for (const check of HEALTH_CHECKS) {
    const outcome: HealthCheckOutcome = {
      id: check.id,
      label: check.label,
      category: check.category,
      weight: check.weight,
      why: check.why,
      fix: check.fix,
    };
    if (words > 0 && check.test(lower)) passed.push(outcome);
    else missed.push(outcome);
  }

  const earned = passed.reduce((sum, c) => sum + c.weight, 0);
  const score = words === 0 ? 0 : Math.round((earned / TOTAL_WEIGHT) * 100);
  const grade: HealthResult["grade"] =
    score >= 85 ? "Strong" : score >= 65 ? "Good" : score >= 40 ? "Needs work" : "Risky";

  const flags: HealthFlag[] = FLAG_RULES.filter((f) => f.pattern.test(text)).map((f) => ({
    term: f.term,
    note: f.note,
  }));

  // Core protection gaps come first so the client sees the most useful fixes.
  const orderedMissed = [...missed].sort((a, b) => b.weight - a.weight);

  return {
    score,
    grade,
    summary: buildSummary(grade),
    passed,
    missed: orderedMissed,
    flags,
    words,
    readingMinutes: Math.max(1, Math.ceil(words / 220)),
  };
}
