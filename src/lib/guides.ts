import { MORE_GUIDES } from "./guides-more";

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "callout"; title: string; text: string };

export type Guide = {
  slug: string;
  title: string;
  /** Shorter browser and search title when the headline is long. */
  seoTitle?: string;
  description: string;
  category: string;
  readingTime: string;
  updated: string;
  author: string;
  intro: string;
  blocks: GuideBlock[];
  related: string[];
};

const BASE_GUIDES: Guide[] = [
  {
    slug: "proposal-checklist",
    title: "The freelance proposal checklist",
    description:
      "A practical checklist for a client-ready proposal: scope, price, timeline, revisions, exclusions and the next step, plus the sections to cut.",
    category: "Proposal writing",
    readingTime: "8 min",
    updated: "2026-12-04",
    author: "ScopePilot editorial",
    intro:
      "Most proposals fail for boring reasons: the client cannot tell what is included, the price has no structure, or nobody says what happens next. This checklist fixes those problems before the document goes out.",
    blocks: [
      { type: "h2", text: "Before you write a word" },
      {
        type: "p",
        text: "A proposal is a decision document. The client is not reading to admire your writing. They are reading to answer four questions: what do I get, what does it cost, when do I get it, and what happens if I want changes. If the document does not answer all four on one screen, rewrite it.",
      },
      {
        type: "list",
        items: [
          "Write down the client's problem in their own words. Copy the phrase they used.",
          "List every deliverable as a noun you can count: pages, videos, rounds, posts, files.",
          "Estimate the hours honestly. If you cannot, the scope is not clear enough to price.",
          "Decide the number of revision rounds before you decide the price.",
          "Write down what you are not doing. This is the hardest list and the most valuable.",
        ],
      },
      { type: "h2", text: "The nine sections that matter" },
      { type: "h3", text: "1. Executive summary" },
      {
        type: "p",
        text: "Three short paragraphs. What the client asked for, what you will deliver, and what the total is. No history of your studio. The client can read that on your about page.",
      },
      { type: "h3", text: "2. Client objectives" },
      {
        type: "p",
        text: "Restate the outcome in business terms. “A site that explains three services and books calls” is better than “a modern website”. Objectives give the project a finish line that is not just “the client stopped commenting”.",
      },
      { type: "h3", text: "3. Scope of work" },
      {
        type: "p",
        text: "One line per service area, each with the deliverable it produces. If a service area has no countable output, it is probably not a service, it is an assumption.",
      },
      { type: "h3", text: "4. Deliverables" },
      {
        type: "p",
        text: "The counted list. “Five page designs” beats “website design”. “Two 60-second edits” beats “video editing”. Numbers create a boundary without a difficult conversation.",
      },
      { type: "h3", text: "5. Milestones and timeline" },
      {
        type: "p",
        text: "Tie each milestone to a phase and a payment. A timeline with no payment points is a schedule. A timeline with payment points is a plan the client will respect.",
      },
      { type: "h3", text: "6. Investment" },
      {
        type: "p",
        text: "Show the line items, the discount if any, the tax estimate and the total. Put the deposit next to the total. Never hide the number on page nine.",
      },
      { type: "h3", text: "7. Revision policy" },
      {
        type: "p",
        text: "State the number of rounds, what a round means, and the price of an extra round. Add what counts as new work rather than a revision. This one section prevents most unpaid hours.",
      },
      { type: "h3", text: "8. Exclusions" },
      {
        type: "p",
        text: "List third-party costs, client responsibilities and adjacent work you are not doing. The list protects the relationship: the client is not surprised, and you are not resentful.",
      },
      { type: "h3", text: "9. Next steps" },
      {
        type: "p",
        text: "One action. “Reply to confirm and I will send the agreement and the first invoice.” A proposal that ends with “let me know” usually gets silence.",
      },
      { type: "h2", text: "What to leave out" },
      {
        type: "list",
        items: [
          "Stock phrases about passion, synergy or pixel perfection.",
          "A long studio history before the client's problem.",
          "Testimonials you cannot verify.",
          "Statistics about the industry that you have not sourced.",
          "A price with no line items behind it.",
          "More than one call to action.",
        ],
      },
      { type: "h2", text: "A five-minute review before sending" },
      {
        type: "list",
        items: [
          "Read it on a phone. Most clients will.",
          "Check that every number appears twice: once in the table, once in the total.",
          "Check the client name in three places: cover, summary, next steps.",
          "Search for the words “unlimited”, “ASAP” and “including any”. Remove or price them.",
          "Export the PDF and check the page breaks.",
          "Set a validity date and state it.",
        ],
      },
      {
        type: "callout",
        title: "Use the builder",
        text: "ScopePilot builds this structure from a short brief and keeps every section editable. You can export a print-ready PDF without an account.",
      },
      { type: "h2", text: "Frequently asked" },
      { type: "h3", text: "How long should a proposal be?" },
      {
        type: "p",
        text: "Long enough to remove ambiguity, short enough to read in ten minutes. For a project under 10,000 in most currencies, four to six pages is plenty. A large brand programme may need more.",
      },
      { type: "h3", text: "Should I show the hourly rate?" },
      {
        type: "p",
        text: "Show the effective rate internally. On the client document, show the deliverables and the price. Some clients want the rate; give it if asked, and explain what the hours cover.",
      },
      { type: "h3", text: "What if the client asks for a discount?" },
      {
        type: "p",
        text: "Trade, do not give. Remove a deliverable or a revision round for the same reduction. A discount with no change teaches the client that the first price was not real.",
      },
    ],
    related: ["scope-creep", "freelance-pricing"],
  },
  {
    slug: "scope-creep",
    title: "How to stop scope creep before it starts",
    description:
      "Scope creep is a document problem more than a client problem. Learn the four lists, the revision clause and the change-request wording that stop unpaid work.",
    category: "Client management",
    readingTime: "9 min",
    updated: "2026-12-04",
    author: "ScopePilot editorial",
    intro:
      "Unpaid extra work rarely arrives as a demand. It arrives as a friendly request: one more section, a quick colour change, a small extra video. Each request is small. The total is not. The fix belongs in the proposal, before the project starts.",
    blocks: [
      { type: "h2", text: "What scope creep actually costs" },
      {
        type: "p",
        text: "A fixed-price project has a fixed revenue and an open cost. Every extra hour reduces the effective rate. Once the effective rate falls below your cost of doing business, the project is a loss even if the client pays in full.",
      },
      {
        type: "p",
        text: "The problem is not that clients are dishonest. It is that a vague scope is an invitation to keep asking. A clear scope turns a request into a decision: add it as paid work, or leave it out.",
      },
      { type: "h2", text: "The four lists" },
      { type: "h3", text: "1. Included work" },
      {
        type: "p",
        text: "A counted list of deliverables with quantities. Not “website design”, but “five page designs, one responsive build, one contact form, two revision rounds”. Countable items create a natural stopping point.",
      },
      { type: "h3", text: "2. Excluded work" },
      {
        type: "p",
        text: "The list most freelancers skip. Add every assumption you made: copywriting, stock licences, extra pages, hosting, maintenance, additional languages, photography, third-party fees. An exclusion is not rude. It is a boundary stated early, which is kinder than a boundary stated late.",
      },
      { type: "h3", text: "3. Paid revisions" },
      {
        type: "p",
        text: "Define a round: one consolidated set of feedback from one decision maker. Set how many are included. Set the price of an extra round. Without a number, “one more look” has no end.",
      },
      { type: "h3", text: "4. Change requests" },
      {
        type: "p",
        text: "New work is not a revision. State that new requirements are quoted in writing before work starts. A one-paragraph change request with scope, price and effect on the timeline is enough. The formality is the point: it makes the cost visible without a confrontation.",
      },
      { type: "h2", text: "Wording you can adapt" },
      {
        type: "quote",
        text: "Two rounds of revisions are included per deliverable. A round means one consolidated set of feedback from the client. Further rounds are priced at the stated amount and quoted before work starts. New requirements are not revisions; they are handled as written change requests with their own price and timeline effect.",
      },
      {
        type: "p",
        text: "Adapt the wording to your contract and local law. This is a starting point for a commercial document, not legal advice.",
      },
      { type: "h2", text: "What to do when the request arrives" },
      {
        type: "list",
        items: [
          "Acknowledge the request and thank the client. Do not answer yes or no yet.",
          "Check the scope list. Is the item already included? If yes, deliver it and say so.",
          "If it is outside the list, say what it would take in hours and price.",
          "Offer a choice: add it now as paid work, or move it to a phase two list.",
          "Put the decision in writing, even if the conversation happened on a call.",
        ],
      },
      {
        type: "callout",
        title: "Keep the relationship",
        text: "A change request is a normal business step, not a punishment. Frame it as protecting the agreed timeline. Most clients respect a clear process more than a yes that turns into a late delivery.",
      },
      { type: "h2", text: "The review problem" },
      {
        type: "p",
        text: "Feedback arrives in fragments: a Slack message, a call, an email, a comment from a colleague who is not the decision maker. Each fragment feels like a revision. Fix the process, not the client: ask for one consolidated document per round, from one named decision maker, by a stated date.",
      },
      { type: "h2", text: "Frequently asked" },
      { type: "h3", text: "Is it worth charging for small changes?" },
      {
        type: "p",
        text: "Sometimes the paperwork costs more than the change. Use judgement. But write the decision down, and count how often it happens. If small changes appear every week, they are not small.",
      },
      { type: "h3", text: "Will a strict scope lose me clients?" },
      {
        type: "p",
        text: "Some, yes: usually the ones who planned to expand the work without paying. Clear scope tends to attract clients who value planning, and it makes the price easier to defend.",
      },
    ],
    related: ["proposal-checklist", "freelance-pricing"],
  },
  {
    slug: "freelance-pricing",
    title: "Pricing a project you have not done before",
    description:
      "A practical method for pricing freelance work: estimate hours, set a floor rate, build the price from scope, and present options without confusing the client.",
    category: "Freelance pricing",
    readingTime: "10 min",
    updated: "2026-12-04",
    author: "ScopePilot editorial",
    intro:
      "There is no universal rate. There is a method: know your cost floor, estimate the work in hours, price the scope rather than the hour, and check the result against the rate you need. The method matters more than the number.",
    blocks: [
      { type: "h2", text: "Start with your floor, not your dream rate" },
      {
        type: "p",
        text: "Your floor is the minimum hourly figure that covers your costs and a modest buffer. Add up your monthly business costs, the income you need, and the billable hours you can realistically sell. Divide. Most freelancers can sell 60 to 70 percent of their working time, not 100.",
      },
      {
        type: "list",
        items: [
          "Business costs: software, insurance, equipment, accounting, tax set-aside.",
          "Personal income target: what you need to take home.",
          "Billable hours per month: working days × hours × a realistic utilisation rate.",
          "Floor rate = (income target + business costs) ÷ billable hours.",
        ],
      },
      {
        type: "p",
        text: "This number is private. It tells you when to walk away, not what to quote.",
      },
      { type: "h2", text: "Estimate the work in hours, honestly" },
      {
        type: "p",
        text: "Break the project into phases. For each phase, estimate the hours and add a contingency for feedback and admin. Ten to twenty percent is common for defined work; more for vague work. If you cannot estimate it, the scope is not ready to price.",
      },
      {
        type: "p",
        text: "Then check: price ÷ hours = effective rate. If the result is below your floor, do not “make it work”. Change the scope or the price.",
      },
      { type: "h2", text: "Price the scope, not the hour" },
      {
        type: "p",
        text: "Clients buy outcomes. An hourly price invites them to audit your speed. A fixed price for a defined scope lets both sides focus on the result. Keep hourly pricing for open-ended work, maintenance, and clients who need a flexible retainer.",
      },
      {
        type: "callout",
        title: "The useful test",
        text: "If the client asked for the same work twice, would your price be the same? If yes, the price is based on scope. If no, it is based on mood.",
      },
      { type: "h2", text: "Presenting options" },
      {
        type: "p",
        text: "Three options can help a client decide, but only if they are genuinely different scopes. A common structure: a core option, a reduced option, and an expanded option. Each option changes deliverables, not just the number.",
      },
      {
        type: "list",
        items: [
          "Reduce the scope, not the rate, for the lower option.",
          "Add a named deliverable, not a vague “more”, for the higher option.",
          "State the difference in one sentence per option.",
          "Keep the recommendation visible. A choice without a recommendation is a delay.",
        ],
      },
      { type: "h2", text: "Discounts, retainers and tax" },
      {
        type: "p",
        text: "A discount should buy something: a faster decision, a longer commitment, a case study, or less work. Never discount to avoid a difficult conversation about scope.",
      },
      {
        type: "p",
        text: "For retainers, price the monthly deliverable list, not the availability. State the hours or output, the rollover rule and the notice period. ScopePilot treats retainers as monthly proposals with a named output list.",
      },
      {
        type: "p",
        text: "Tax is not a pricing trick. Show it as a separate estimate based on the rate you enter. Rules vary by country and client type. Use an accountant for your actual obligations.",
      },
      { type: "h2", text: "Frequently asked" },
      { type: "h3", text: "Should I raise prices for new clients only?" },
      {
        type: "p",
        text: "It is the least disruptive path. Grandfather existing clients for a stated period, and tell them when it ends. Do not keep two price lists secret from each other; it becomes hard to explain.",
      },
      { type: "h3", text: "What if the client's budget is lower?" },
      {
        type: "p",
        text: "Remove scope until the price fits. Do not compress the timeline or the revision rounds to protect the number. That trade is paid for with your evenings.",
      },
    ],
    related: ["proposal-checklist", "scope-creep"],
  },
];

export const GUIDES: Guide[] = [...BASE_GUIDES, ...MORE_GUIDES];

export function getGuide(slug: string) {
  return GUIDES.find((g) => g.slug === slug);
}
