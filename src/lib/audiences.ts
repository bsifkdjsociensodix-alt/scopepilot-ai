import type { Tone } from "@/lib/tones";

export type Audience = {
  slug: string;
  /** Short name used in links and breadcrumbs. */
  label: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  /** Three things that go wrong on this kind of work. */
  problems: { tone: Tone; tag: string; title: string; body: string }[];
  /** What a proposal for this work must name. */
  mustName: { title: string; body: string }[];
  /** Scope items a realistic starter list holds. */
  scopeSample: { included: string[]; excluded: string[]; changes: string[] };
  templateSlugs: string[];
  toolLinks: { href: string; label: string; body: string }[];
  guideLinks: { href: string; label: string; body: string }[];
  faqs: { q: string; a: string }[];
};

export const AUDIENCES: Audience[] = [
  {
    slug: "web-designers",
    label: "web designers",
    metaTitle: "Proposal software for web designers",
    metaDescription:
      "Write a website proposal with a counted page list, revision rounds, excluded work and a priced build. Free proposal templates for web design and WordPress, plus a pricing calculator.",
    h1: "Website proposals that survive the page-count question",
    lead:
      "A website project rarely fails on design. It fails when the page list grows, the revisions loop, or the client asks for a small section that was never in the scope. ScopePilot puts those three things in writing before the build starts.",
    problems: [
      {
        tone: "violet",
        tag: "Pages",
        title: "The sitemap is a number nobody agreed to",
        body:
          "“About five pages” becomes nine, and then a landing page for a campaign. A counted page list with named pages turns the tenth page into a quoted change, not an argument.",
      },
      {
        tone: "amber",
        tag: "Revisions",
        title: "Design rounds have no finish line",
        body:
          "Two rounds means two rounds only if the proposal says what a round is: one consolidated set of feedback from one decision maker. State it, and count it.",
      },
      {
        tone: "teal",
        tag: "Build",
        title: "Launch work sits outside the price",
        body:
          "Redirects, forms, tracking, DNS and a handover call are real hours. Put them in the included list or in the excluded list. Silence does both jobs badly.",
      },
    ],
    mustName: [
      {
        title: "Page list with names",
        body: "Home, about, three service pages, contact. Not a total. Each page carries its design and build work.",
      },
      {
        title: "Responsive scope",
        body: "State the breakpoints you design and test. A desktop-only price is a smaller price, and it should say so.",
      },
      {
        title: "Content responsibility",
        body: "Who writes the copy, who supplies images, and what happens when the copy arrives late. This is the most common delay.",
      },
      {
        title: "Revision rounds and price per extra round",
        body: "A number of rounds per page or per phase, plus a stated price for the next one.",
      },
      {
        title: "Launch tasks and support window",
        body: "Forms, redirects, analytics, Search Console, and how many days of bug fixes follow launch.",
      },
      {
        title: "Excluded work",
        body: "Copywriting, photography, stock licences, plugin fees, hosting, maintenance, extra languages and pages not on the list.",
      },
    ],
    scopeSample: {
      included: ["6 page designs", "Responsive build", "Contact form", "2 revision rounds"],
      excluded: ["Copywriting", "Stock licences", "Hosting", "Extra pages"],
      changes: ["New page +$450", "Extra round +$300"],
    },
    templateSlugs: ["website-design-proposal", "wordpress-development-proposal"],
    toolLinks: [
      {
        href: "/tools/pricing-calculator",
        label: "Freelance pricing calculator",
        body: "Set the build price, the hours and the deposit, then read the effective hourly rate.",
      },
      {
        href: "/tools/scope-generator",
        label: "Project scope generator",
        body: "Turn a short project note into an included and excluded work list.",
      },
    ],
    guideLinks: [
      {
        href: "/resources/proposal-checklist",
        label: "The freelance proposal checklist",
        body: "The nine sections a website proposal needs, and the ones to cut.",
      },
      {
        href: "/resources/scope-creep",
        label: "How to stop scope creep",
        body: "The change-request wording that keeps new pages inside the paid scope.",
      },
    ],
    faqs: [
      {
        q: "Do I need a different template for WordPress?",
        a: "Yes. The WordPress template names templates, migration volume and plugin budget, which a custom design proposal does not. Both are free to open and edit.",
      },
      {
        q: "Can I price a website by the page?",
        a: "You can. Add one line per page with its own price, or group pages by type. The proposal shows the line items and the total, so the client can see what a new page would cost.",
      },
      {
        q: "How many revision rounds should I include?",
        a: "Two is a common starting point for a defined scope. The number matters less than the definition of a round and the price of the next one.",
      },
    ],
  },
  {
    slug: "video-editors",
    label: "video editors",
    metaTitle: "Proposal software for video editors",
    metaDescription:
      "Write a video editing proposal priced by runtime, cut count and exports. Set revision rounds, name client assets and quote extra cuts. Free video editing template and tools.",
    h1: "Video proposals priced by output, not by hope",
    lead:
      "Editing work is countable. Minutes, cuts, exports, captions and rounds are all numbers. A proposal that names them protects the edit and makes an extra cut a normal, priced request.",
    problems: [
      {
        tone: "coral",
        tag: "Runtime",
        title: "“A short video” has no length",
        body:
          "A three-minute cut and a ten-minute cut are different jobs. Price finished runtime, and state what happens when the footage supports a longer edit.",
      },
      {
        tone: "amber",
        tag: "Rounds",
        title: "Every new cut feels like a revision",
        body:
          "Define a round as one consolidated set of notes on one review link. New structure or new footage is a new edit, quoted before it starts.",
      },
      {
        tone: "sky",
        tag: "Assets",
        title: "The footage is late and the deadline is not",
        body:
          "Name what the client supplies: footage, music licences, logos, captions and any brand assets. Late assets move the timeline, not your rate.",
      },
    ],
    mustName: [
      {
        title: "Finished runtime and cut count",
        body: "Two 60-second edits, one 3-minute cut. Numbers the client can check without opening the file.",
      },
      {
        title: "Export list",
        body: "Master file, platform versions, captions with and without burn-in. Each export is a deliverable.",
      },
      {
        title: "Revision rounds per video",
        body: "A round is one set of notes from one person, by a stated date. Extra rounds carry a price.",
      },
      {
        title: "Client-supplied assets",
        body: "Footage, music and stock licences, logos, fonts, subtitles in other languages.",
      },
      {
        title: "Archive and handover",
        body: "How long project files stay available, and what a request for the project file costs after that.",
      },
      {
        title: "Excluded production work",
        body: "Filming, reshoots, travel, motion graphics beyond lower thirds, and extra platform versions.",
      },
    ],
    scopeSample: {
      included: ["3 videos, 60s", "Colour and audio", "2 rounds each", "Platform exports"],
      excluded: ["Filming", "Music licences", "Motion graphics", "Extra cuts"],
      changes: ["New cut +$350", "Extra round +$150"],
    },
    templateSlugs: ["video-editing-proposal"],
    toolLinks: [
      {
        href: "/tools/timeline-generator",
        label: "Project timeline generator",
        body: "A four-phase plan with week ranges, built from your deliverables and timeline.",
      },
      {
        href: "/tools/quote-generator",
        label: "Professional quote generator",
        body: "An itemised quote with client detail, currency and a validity date.",
      },
    ],
    guideLinks: [
      {
        href: "/resources/scope-creep",
        label: "How to stop scope creep",
        body: "The four lists that keep extra cuts and new versions inside the paid scope.",
      },
      {
        href: "/resources/freelance-pricing",
        label: "Pricing work you have not done before",
        body: "Set a floor rate, estimate the edit in hours and price the scope.",
      },
    ],
    faqs: [
      {
        q: "Should I price by the minute or by the project?",
        a: "Both work. A project price suits a defined deliverable. A per-minute price suits recurring work with a predictable format. The template supports fixed, hourly and milestone pricing.",
      },
      {
        q: "How do I handle client-supplied music?",
        a: "Put the licence in the client responsibilities list. If you supply the track, list the licence cost as a pass-through item, separate from your fee.",
      },
      {
        q: "What about extra platform versions?",
        a: "List the versions you will deliver. A vertical cut for a short-form platform is a different edit, so quote it as one.",
      },
    ],
  },
  {
    slug: "creative-studios",
    label: "creative studios",
    metaTitle: "Proposal software for creative studios",
    metaDescription:
      "A shared proposal structure for small studios: one scope list, one price, one revision policy across design, branding and retainer work. Free workspace, no account.",
    h1: "One proposal standard for the whole studio",
    lead:
      "When three people write proposals, the client reads three different companies. A shared structure keeps the scope list, the price table and the revision policy the same across every project the studio sends.",
    problems: [
      {
        tone: "violet",
        tag: "Voice",
        title: "Every proposal reads like a different studio",
        body:
          "Different section orders and different wording make a studio look like a group of freelancers sharing a domain. One structure fixes it without a brand workshop.",
      },
      {
        tone: "teal",
        tag: "Scope",
        title: "The scope depends on who wrote it",
        body:
          "A counted deliverables list and a named exclusion list give every project the same boundary, whoever drafts it.",
      },
      {
        tone: "rose",
        tag: "Handover",
        title: "The next person cannot find the decision",
        body:
          "Revision limits, approval windows and change-request rules in the same place in every document mean a colleague can answer a client question without a call.",
      },
    ],
    mustName: [
      {
        title: "A fixed section order",
        body: "Summary, objectives, scope, deliverables, milestones, price, revisions, exclusions, next steps. Same order, every project.",
      },
      {
        title: "Deliverables as counted units",
        body: "Pages, videos, posts, concepts or workshop days. Countable across every service line the studio sells.",
      },
      {
        title: "A price table with payment points",
        body: "Deposit, milestone amounts and the balance. Every project shows the same shape of payment plan.",
      },
      {
        title: "One revision policy",
        body: "The same definition of a round and the same rule for extra rounds, adapted only where the work needs it.",
      },
      {
        title: "Client responsibilities",
        body: "Assets, approvals, a named decision maker and a feedback deadline. One list, reused.",
      },
      {
        title: "A member of staff named as the contact",
        body: "The client knows who answers. The studio knows who owns the document.",
      },
    ],
    scopeSample: {
      included: ["Strategy call", "3 concepts", "Brand kit", "2 rounds"],
      excluded: ["Print production", "Photography", "Web build", "Extra concepts"],
      changes: ["New concept +$900", "Extra round +$450"],
    },
    templateSlugs: ["branding-proposal", "logo-design-proposal", "social-media-management-proposal"],
    toolLinks: [
      {
        href: "/tools/service-description",
        label: "Service description writer",
        body: "A short, plain description of a service line for a proposal section.",
      },
      {
        href: "/tools/pricing-calculator",
        label: "Freelance pricing calculator",
        body: "Check the effective rate on a fixed fee before the studio sends the number.",
      },
    ],
    guideLinks: [
      {
        href: "/resources/proposal-checklist",
        label: "The freelance proposal checklist",
        body: "A review list the studio can run before any document goes out.",
      },
      {
        href: "/resources/freelance-pricing",
        label: "Pricing work you have not done before",
        body: "A method for a new service line, without guessing the number.",
      },
    ],
    faqs: [
      {
        q: "Can two people work on the same proposal?",
        a: "Not in this build. Drafts are stored in the browser that created them, so share the exported PDF or rebuild the document. Shared access and seats are planned.",
      },
      {
        q: "Do the templates work for retainer work?",
        a: "Yes. The social media template is a monthly retainer: a deliverable list per month, an approval window and a notice period.",
      },
      {
        q: "Can we keep one tone across service lines?",
        a: "The section order and the scope lists stay the same. Rewrite the summary and the objectives per project, and keep the rest as the studio standard.",
      },
    ],
  },
];

export function getAudience(slug: string) {
  return AUDIENCES.find((a) => a.slug === slug);
}
