import type {
  Brief,
  LineItem,
  Milestone,
  Proposal,
  ProposalSection,
} from "./types";
import { calculateTotals, round2, suggestMilestones } from "./pricing";
import { getTemplate } from "./templates";

const uid = () => Math.random().toString(36).slice(2, 10);

export function emptyBrief(overrides: Partial<Brief> = {}): Brief {
  return {
    clientName: "",
    clientCompany: "",
    clientEmail: "",
    projectTitle: "",
    projectDescription: "",
    industry: "",
    services: [],
    deliverables: [],
    timelineWeeks: 6,
    startDate: new Date().toISOString().slice(0, 10),
    budget: 5000,
    currency: "USD",
    pricingMode: "fixed",
    hourlyRate: 95,
    estimatedHours: 60,
    taxPercent: 0,
    discountPercent: 0,
    revisionRounds: 2,
    extraRoundPrice: 250,
    supportDays: 14,
    exclusions: [],
    additionalRequirements: "",
    ...overrides,
  };
}

export function briefFromTemplate(slug: string): Partial<Brief> {
  const t = getTemplate(slug);
  if (!t) return {};
  return {
    projectTitle: t.projectTitleExample,
    industry: t.industry,
    services: [...t.services],
    deliverables: [...t.deliverables],
    exclusions: [...t.exclusions],
    budget: t.defaultPrice,
    estimatedHours: t.estimatedHours,
    timelineWeeks: t.timelineWeeks,
    revisionRounds: t.revisionRounds,
    pricingMode: "fixed",
  };
}

function listOr(values: string[], fallback: string): string {
  return values.length ? values.join(", ") : fallback;
}

/**
 * Rules-based proposal writer. Same input always gives the same output, which
 * makes the demo mode predictable and testable. No network call.
 */
export function generateSections(brief: Brief): ProposalSection[] {
  const client = brief.clientName.trim() || "the client";
  const company = brief.clientCompany.trim() || client;
  const title = brief.projectTitle.trim() || "New project";
  const weeks = Math.max(1, brief.timelineWeeks);
  const deliverables = brief.deliverables.filter(Boolean);
  const services = brief.services.filter(Boolean);
  const exclusions = brief.exclusions.filter(Boolean);
  const perWeek = Math.max(1, Math.ceil(deliverables.length / weeks));

  const wanted = brief.projectDescription.trim()
    ? `${company} described the work as: "${brief.projectDescription.trim()}"`
    : `${company} needs a clear plan for ${title.toLowerCase()}.`;

  const sections: ProposalSection[] = [
    {
      id: "summary",
      title: "Executive summary",
      blocks: [
        `${company} is planning ${title}. This proposal sets out the work, the result you can expect, the price and the rules for changes.`,
        wanted,
        `We will deliver the agreed scope in about ${weeks} week${weeks === 1 ? "" : "s"} across ${services.length || 1} service area${services.length === 1 ? "" : "s"}. Every deliverable and exclusion is listed, so both sides know what is included before work starts.`,
      ],
      bullets: [
        `Services: ${listOr(services, "to be agreed in the kickoff")}`,
        `Deliverables: ${deliverables.length || "to be agreed"} listed items`,
        `Revision rounds included: ${brief.revisionRounds}`,
      ],
    },
    {
      id: "objectives",
      title: "Client objectives",
      blocks: [
        `The project is judged on outcomes, not on hours. These are the outcomes this proposal is built around.`,
      ],
      bullets: [
        `A finished ${title.toLowerCase()} that ${client} can use without further production work.`,
        `Clear approval points so feedback arrives once, in one place, per round.`,
        `A predictable price for the agreed scope, with changes priced before they are built.`,
        brief.additionalRequirements.trim()
          ? `Additional requirement from the brief: ${brief.additionalRequirements.trim()}`
          : `A handover that leaves ${client} able to maintain the work day to day.`,
      ],
    },
    {
      id: "understanding",
      title: "Project understanding",
      blocks: [
        `We understand ${client} operates in ${brief.industry.trim() || "its own market"} and needs work that fits an existing team and workflow.`,
        `The agreed starting point is ${formatDate(brief.startDate) || "the kickoff date"}. We will confirm the final calendar at kickoff and flag any dependency that could move it.`,
      ],
      bullets: invoicesBullets(brief),
    },
    {
      id: "scope",
      title: "Scope of work",
      blocks: [
        `The scope below is the full list of work in this proposal. Anything not listed here is out of scope and is handled by the change-request process.`,
      ],
      bullets: services.length
        ? services.map(
            (s, i) =>
              `${s}: covered through ${deliverableFor(i, deliverables, s)} with ${brief.revisionRounds} revision round${brief.revisionRounds === 1 ? "" : "s"}.`,
          )
        : ["Scope to be agreed in the kickoff call."],
    },
    {
      id: "deliverables",
      title: "Deliverables",
      blocks: [
        `Each item below is a counted deliverable. We aim for about ${perWeek} deliverable${perWeek === 1 ? "" : "s"} per week.`,
      ],
      bullets: deliverables.length
        ? deliverables
        : ["Deliverable list to be agreed before the contract is signed."],
    },
    {
      id: "timeline",
      title: "Milestones and timeline",
      blocks: [
        `The plan runs ${weeks} week${weeks === 1 ? "" : "s"} from kickoff. Milestones are tied to payment, so each one has a clear finish line.`,
        `If feedback or assets arrive late, the timeline moves by the same number of working days. We will tell you when that happens, in writing.`,
      ],
      bullets: [
        `${brief.revisionRounds} consolidated revision round${brief.revisionRounds === 1 ? "" : "s"} are included.`,
        `${brief.supportDays} days of post-handover support for defects in the delivered work.`,
        `A written change request is required before any out-of-scope work starts.`,
      ],
    },
    {
      id: "pricing",
      title: "Investment",
      blocks: [
        `The price covers the scope in this proposal. Taxes and third-party costs are shown separately and are estimates unless stated.`,
        `Payment is split across milestones. Work starts when the first payment clears.`,
      ],
      bullets: [],
    },
    {
      id: "revisions",
      title: "Revision policy",
      blocks: [
        `${brief.revisionRounds} round${brief.revisionRounds === 1 ? "" : "s"} of revisions ${brief.revisionRounds === 1 ? "is" : "are"} included per deliverable. A round means one consolidated set of feedback from ${client}.`,
        `Further rounds are priced at ${brief.extraRoundPrice} each and are quoted before the work starts. New requirements are not revisions and are handled as change requests.`,
      ],
      bullets: [
        "Feedback must arrive in one message or document per round.",
        "Work paused for more than 10 working days may be rescheduled.",
        "Changes after final approval are billed as new work.",
      ],
    },
    {
      id: "exclusions",
      title: "What is not included",
      blocks: [
        `This list exists to protect the timeline and the price. It is not a limit on goodwill; it keeps the project predictable.`,
      ],
      bullets: exclusions.length
        ? exclusions
        : [
            "Work outside the deliverables list",
            "Third-party licences and subscriptions",
            "Ongoing maintenance after the support window",
          ],
    },
    {
      id: "next",
      title: "Next steps",
      blocks: [
        `To start, reply to confirm this proposal. We will send the agreement and the first invoice, then book the kickoff call.`,
        `The price holds for 30 days from the proposal date. After that we will re-check availability and costs.`,
      ],
      bullets: [
        "Confirm the scope and the milestone dates.",
        "Sign the agreement and pay the first milestone.",
        "Send brand assets, logins and reference material at kickoff.",
      ],
    },
  ];

  return sections;
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Dates are stored as YYYY-MM-DD. Render them in plain English without a timezone shift. */
export function formatDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? "");
  if (!match) return "";
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return "";
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

function deliverableFor(index: number, deliverables: string[], service: string): string {
  if (!deliverables.length) return `the ${service.toLowerCase()} checklist agreed at kickoff`;
  const picked = deliverables[index % deliverables.length];
  return picked.charAt(0).toLowerCase() + picked.slice(1);
}

function invoicesBullets(brief: Brief): string[] {
  const bullets = [
    "One named decision maker for approvals.",
    "Assets, logins and brand files supplied at kickoff.",
  ];
  if (brief.pricingMode === "hourly") {
    bullets.push(
      `Time tracked at ${brief.hourlyRate} per hour, with a weekly summary.`,
    );
  } else {
    bullets.push("A fixed price for the scope, not an open estimate.");
  }
  return bullets;
}

export function defaultLineItems(brief: Brief, templateId: string): LineItem[] {
  const template = getTemplate(templateId);
  const services = brief.services.length
    ? brief.services
    : template?.services ?? ["Project work"];
  const total = brief.pricingMode === "hourly"
    ? brief.hourlyRate * brief.estimatedHours
    : brief.budget;
  const weights = services.map((_, i) => 1 + (services.length - i) * 0.15);
  const weightSum = weights.reduce((a, b) => a + b, 0);

  return services.map((label, i) => ({
    id: uid(),
    label,
    detail: `Included in the ${brief.projectTitle || "agreed"} scope`,
    quantity: 1,
    unitPrice: round2((total * weights[i]) / weightSum),
    kind: "service" as const,
  }));
}

export function defaultMilestones(brief: Brief, total: number): Milestone[] {
  return suggestMilestones(total, brief.pricingMode).map((m, i) => ({
    id: uid(),
    name: m.name,
    summary:
      i === 0
        ? "Kickoff, discovery and the first agreed deliverable."
        : i === 1
          ? "The main build or production phase with a review point."
          : "Final delivery, files and handover.",
    amount: m.amount,
    duration: `Week ${Math.max(1, Math.round((brief.timelineWeeks / 3) * i) + 1)}`,
  }));
}

export function defaultPaymentSchedule() {
  return [
    { id: "deposit", label: "Deposit to start", percent: 40 },
    { id: "mid", label: "Mid-project milestone", percent: 35 },
    { id: "final", label: "Final delivery", percent: 25 },
  ];
}

export function createProposal(brief: Brief, templateId: string): Proposal {
  const items = brief.pricingMode === "fixed" ? defaultLineItems(brief, templateId) : defaultLineItems(brief, templateId);
  const totals = calculateTotals({
    mode: brief.pricingMode,
    lineItems: items,
    discountPercent: brief.discountPercent,
    taxPercent: brief.taxPercent,
    hourlyRate: brief.hourlyRate,
    estimatedHours: brief.estimatedHours,
  });
  const template = getTemplate(templateId);
  const now = new Date().toISOString();

  return {
    id: uid() + uid(),
    status: "draft",
    templateId,
    theme: template?.theme ?? "navy",
    createdAt: now,
    updatedAt: now,
    brief,
    sections: generateSections(brief),
    lineItems: items,
    milestones: defaultMilestones(brief, totals.total),
    paymentSchedule: defaultPaymentSchedule(),
    revisionPolicy: {
      includedRounds: brief.revisionRounds,
      extraRoundPrice: brief.extraRoundPrice,
      supportDays: brief.supportDays,
    },
    notes: "",
    generatedBy: "demo-rules",
  };
}

export function emptySection(): ProposalSection {
  return { id: uid(), title: "New section", blocks: [""], bullets: [] };
}

export { uid };
