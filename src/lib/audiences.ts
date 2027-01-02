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
      "Write a website proposal with a counted page list, revision rounds, excluded work and a priced build. Free web design templates and pricing calculator.",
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
      "Write a video editing proposal priced by runtime, cut count and exports. Set revision rounds, name client assets and price extra cuts. Free template and tools.",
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
      "A shared proposal structure for small studios: one scope list, one price and one revision policy across design, branding and retainer work. Free workspace.",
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
  {
    slug: "wordpress-developers",
    label: "WordPress developers",
    metaTitle: "Proposal software for WordPress developers",
    metaDescription:
      "Quote WordPress builds with a counted page and plugin list, migration tasks, licence responsibility and a care window. Free templates and pricing tools.",
    h1: "WordPress proposals that name every plugin and page",
    lead:
      "WordPress projects rarely fail on the build itself. They fail when plugins multiply, content arrives late, or the client expects free updates forever. ScopePilot puts the page list, plugin list and care window in writing before work starts.",
    problems: [
      {
        tone: "sky",
        tag: "Plugins",
        title: "“Just one more plugin” is never just one",
        body: "Every plugin adds setup, licence and update responsibility. A counted plugin list with who pays for licences turns additions into quoted lines instead of free extras.",
      },
      {
        tone: "amber",
        tag: "Migration",
        title: "Content arrives late, launch slips",
        body: "Pages, posts and media rarely arrive ready. Name what you migrate, what the client migrates, and the date content must land — then the timeline survives contact with reality.",
      },
      {
        tone: "teal",
        tag: "Care",
        title: "Launch day starts the update questions",
        body: "Clients assume WordPress keeps itself updated. State the included fix window and price ongoing care as its own line, so free maintenance does not become a second unpaid job.",
      },
    ],
    mustName: [
      {
        title: "Page and template list",
        body: "Posts, pages and custom templates counted separately. A WooCommerce shop is not a page — it is a setup project with its own lines.",
      },
      {
        title: "Plugin list with licence owner",
        body: "Each plugin named, configured or not, and who pays renewals. Premium builders and security plugins cost money every year.",
      },
      {
        title: "Content migration count",
        body: "How many existing pages or posts you move, and who cleans them up. Bulk import is not the same as rebuilding every page by hand.",
      },
      {
        title: "Staging, launch and training",
        body: "Staging domain, launch day tasks, backups taken, and whether a handover call or recorded walkthrough is included.",
      },
      {
        title: "Care window after launch",
        body: "Days of included fixes, then a priced care plan if they want updates handled. Silence here becomes free support forever.",
      },
    ],
    scopeSample: {
      included: [
        "Counted pages built from the agreed templates",
        "Named plugins installed and configured",
        "Content migration for the agreed number of pages",
        "Contact form and analytics setup",
        "Handover call with recorded walkthrough",
      ],
      excluded: [
        "Copywriting and photography",
        "Premium plugin licences unless listed",
        "Hosting, domain and email fees",
        "Ongoing updates beyond the care window",
      ],
      changes: [
        "Additional page template, priced per template",
        "Extra plugin integration beyond the agreed list",
        "Rush launch before the agreed date",
      ],
    },
    templateSlugs: ["wordpress-development-proposal", "website-redesign-proposal"],
    toolLinks: [
      { href: "/tools/pricing-calculator", label: "Pricing calculator", body: "Turn build hours into a defensible WordPress price." },
      { href: "/tools/scope-generator", label: "Scope generator", body: "Turn your page and plugin list into a written scope." },
      { href: "/tools/quote-generator", label: "Quote generator", body: "Send an itemised quote once the build is agreed." },
    ],
    guideLinks: [
      { href: "/resources/proposal-checklist", label: "Proposal checklist", body: "The nine sections a WordPress proposal needs." },
      { href: "/resources/scope-creep", label: "Scope creep guide", body: "Stop plugin-and-page additions becoming free work." },
    ],
    faqs: [
      {
        q: "How do I price WordPress care plans in a proposal?",
        a: "As a separate recurring line with its own scope: updates, backups, monitoring and a response window. Keeping it separate stops one-off build clients expecting indefinite free maintenance.",
      },
      {
        q: "Who should pay for premium plugin licences?",
        a: "Name it in the proposal. Either the client buys licences in their name (recommended for ownership) or you supply them at a stated pass-through price. Never leave renewals ambiguous.",
      },
      {
        q: "How is a redesign different from a new build in the scope?",
        a: "A redesign adds an audit and a redirect map: what is kept, what is rebuilt and how old URLs forward to new ones so search traffic survives the relaunch.",
      },
    ],
  },
  {
    slug: "ui-ux-designers",
    label: "UI/UX designers",
    metaTitle: "Proposal software for UI/UX designers",
    metaDescription:
      "Scope app and web product design by screens, states and flows — with handoff deliverables and revision rounds named before work starts. Free templates inside.",
    h1: "UI/UX proposals scoped by screens, not by surprises",
    lead:
      "Product design grows by screens and stakeholders, not by effort. A counted screen list with states, named rounds per phase and a defined handoff package turn “while you are in there” into quoted additions.",
    problems: [
      {
        tone: "violet",
        tag: "Screens",
        title: "“Just the settings screens too”",
        body: "Screen lists grow in every review. Count screens and states — empty, error, loading — in the proposal, and extra screens become a quoted addition.",
      },
      {
        tone: "amber",
        tag: "Stakeholders",
        title: "Feedback arrives from six directions",
        body: "Rounds only work when one decision maker consolidates feedback. Name that person and what a round includes, or “one more round” multiplies by committee.",
      },
      {
        tone: "teal",
        tag: "Handoff",
        title: "Designs developers cannot build",
        body: "Missing states, spacing and specs turn handoff into a second design project. List the handoff package — flows, specs, components — as deliverables.",
      },
    ],
    mustName: [
      {
        title: "Screen and state list",
        body: "Every screen plus its empty, error and loading states. States are screens too; price them or exclude them by name.",
      },
      {
        title: "Flows in scope",
        body: "Which user journeys are designed end to end. A checkout flow and a settings page are different sizes of work.",
      },
      {
        title: "Rounds per phase",
        body: "Wireframe rounds and visual rounds counted separately, with the price of an extra round stated upfront.",
      },
      {
        title: "Handoff package",
        body: "Files, specs, component notes and one walkthrough call. Say exactly what developers receive and in what tool.",
      },
      {
        title: "Research boundaries",
        body: "Whether you recruit participants, run tests or design from provided research. Unstated research becomes expected research.",
      },
    ],
    scopeSample: {
      included: [
        "Flow map for agreed journeys",
        "Wireframes for counted screens",
        "Hi-fi designs for agreed screens and states",
        "Mini UI kit (type, colour, components)",
        "Handoff walkthrough call",
      ],
      excluded: [
        "Front-end development",
        "Recruiting research participants",
        "Copywriting and illustration",
        "Screens beyond the agreed list",
      ],
      changes: [
        "Additional screen with states, priced per screen",
        "Extra design direction beyond the included concepts",
        "Rush delivery ahead of the agreed date",
      ],
    },
    templateSlugs: ["ui-ux-design-proposal", "website-design-proposal"],
    toolLinks: [
      { href: "/tools/scope-generator", label: "Scope generator", body: "Turn your screen list into a written scope of work." },
      { href: "/tools/pricing-calculator", label: "Pricing calculator", body: "Price screens and rounds without guessing." },
      { href: "/tools/proposal-health-check", label: "Proposal health check", body: "Score your draft against 12 scope and pricing signals." },
    ],
    guideLinks: [
      { href: "/resources/scope-of-work-examples", label: "Scope of work examples", body: "Counted scopes you can adapt for product work." },
      { href: "/resources/statement-of-work-template", label: "Statement of work template", body: "Formalise the agreement both sides sign." },
    ],
    faqs: [
      {
        q: "Should UI/UX work be priced per screen or fixed?",
        a: "Either works if the screen list is fixed. Per-screen pricing suits products whose screens are still being discovered; a fixed price suits a locked list. The proposal should say which, and what an added screen costs.",
      },
      {
        q: "Why separate wireframe and visual rounds?",
        a: "Because feedback at wireframe stage is cheap and at visual stage is expensive. Counting rounds per phase stops endless polish loops being charged against the discovery budget.",
      },
      {
        q: "What does a complete handoff include?",
        a: "Final files organised by screen, a style and component reference, spacing and state notes, and one walkthrough call. List them as deliverables so “just send the file” does not hide missing documentation work.",
      },
    ],
  },
  {
    slug: "logo-designers",
    label: "logo designers",
    metaTitle: "Proposal software for logo designers",
    metaDescription:
      "Price logo work by concepts, revisions and file formats — with usage rights and source files agreed in writing before the first sketch. Free logo template.",
    h1: "Logo proposals that price concepts, not opinions",
    lead:
      "Logo projects rarely fail on skill. They fail on unlimited concepts, undefined revisions and rights discovered at delivery. Count concepts, name file formats and agree usage rights before the first sketch.",
    problems: [
      {
        tone: "amber",
        tag: "Concepts",
        title: "“Just one more idea” is the whole budget",
        body: "Each concept is hours of exploration. Count concepts in the proposal and price additional directions, or exploration becomes unlimited and free.",
      },
      {
        tone: "teal",
        tag: "Rights",
        title: "Nobody agrees who owns what",
        body: "Usage rights and buyouts surprise clients at delivery. State what rights transfer, when (usually on final payment), and what costs extra.",
      },
      {
        tone: "violet",
        tag: "Files",
        title: "Source files become the negotiation",
        body: "AI, SVG and print-ready requests arrive after sign-off. List exact formats and whether editable source files are included, priced or excluded.",
      },
    ],
    mustName: [
      {
        title: "Concept count",
        body: "How many initial directions, and the price per additional concept. This single line prevents most logo-project losses.",
      },
      {
        title: "Revision definition",
        body: "What counts as a revision versus a new concept. Colour tweaks are revisions; a different mark is a new concept.",
      },
      {
        title: "Final file formats",
        body: "Vector and raster list: editable source if included, SVG, PDF, PNG sizes, favicon. Delivered formats are a deliverable — name them.",
      },
      {
        title: "Usage rights and licence",
        body: "Where the client may use the logo, exclusivity, and buyout terms for merchandising or resale contexts.",
      },
      {
        title: "Trademark boundary",
        body: "You are not filing trademarks unless listed. Say the client should run their own clearance search.",
      },
    ],
    scopeSample: {
      included: [
        "Two initial concepts",
        "Chosen concept developed to final",
        "Final files in agreed formats",
        "One-page mini brand sheet",
        "Two revision rounds on the chosen concept",
      ],
      excluded: [
        "Trademark search or filing",
        "Full brand guidelines document",
        "Stationery and social template design",
        "Extra concepts beyond the agreed count",
      ],
      changes: [
        "Additional concept direction, priced per concept",
        "Rush delivery ahead of the agreed date",
        "Extended buyout for merchandising rights",
      ],
    },
    templateSlugs: ["logo-design-proposal", "branding-proposal"],
    toolLinks: [
      { href: "/tools/service-description", label: "Service description writer", body: "Describe the logo package and its limits clearly." },
      { href: "/tools/pricing-calculator", label: "Pricing calculator", body: "Price concepts and rounds, not guesses." },
      { href: "/tools/quote-generator", label: "Quote generator", body: "Itemise concepts, files and licence lines." },
    ],
    guideLinks: [
      { href: "/resources/proposal-checklist", label: "Proposal checklist", body: "The sections a logo proposal cannot skip." },
      { href: "/resources/scope-of-work-examples", label: "Scope of work examples", body: "A worked logo-package scope to adapt." },
    ],
    faqs: [
      {
        q: "Should source files be included in a logo proposal?",
        a: "Only if you choose to sell them. Many designers deliver production-ready formats (SVG, PDF, PNG) and price editable source files separately. Either way, write the policy in the proposal before the first sketch.",
      },
      {
        q: "When do logo rights transfer?",
        a: "Commonly on final payment. State it in the proposal: the client may use the final logo commercially once the invoice is paid in full, while concepts not chosen remain your property.",
      },
      {
        q: "How many concepts should a logo proposal include?",
        a: "Enough to show range without funding unlimited exploration — often two or three — with additional concepts priced per direction. The count protects your time more than any other line in a logo scope.",
      },
    ],
  },
  {
    slug: "copywriters",
    label: "copywriters",
    metaTitle: "Proposal software for copywriters",
    metaDescription:
      "Scope writing work by counted pieces, word bands and outline approvals — with revision rounds and publishing responsibility agreed before drafting. Free template.",
    h1: "Copywriting proposals that count pieces, not promises",
    lead:
      "Writing scope creeps through word count, rewrites and assumed strategy work. Counted pieces, approved outlines and defined rounds keep drafting profitable — and keep clients informed before the first draft.",
    problems: [
      {
        tone: "teal",
        tag: "Word count",
        title: "“About 800 words” becomes 1,800",
        body: "Length bands are the scope. State the band per piece and the price beyond it, or every article quietly doubles.",
      },
      {
        tone: "amber",
        tag: "Rewrites",
        title: "Revisions that are really new drafts",
        body: "A round should mean comments on one draft, consolidated from one reader. Define it, or a tweak becomes a rewrite — then a new article — for free.",
      },
      {
        tone: "violet",
        tag: "Strategy",
        title: "Research is expected but never priced",
        body: "Interviews, competitor reads and keyword research are hours. List what research is included and what the client supplies, or strategy arrives as unpaid homework.",
      },
    ],
    mustName: [
      {
        title: "Piece count and word bands",
        body: "How many pieces, the length band for each, and the price beyond the band. Counted nouns protect writers better than any other habit.",
      },
      {
        title: "Outline approval step",
        body: "Headings, intent and sources approved before drafting. Approved outlines kill most rewrite loops before they start.",
      },
      {
        title: "Revision rounds per piece",
        body: "Rounds counted per piece, consolidated feedback from one reader, and the price of an extra round.",
      },
      {
        title: "Inputs you need",
        body: "Briefs, brand-voice examples, expert interviews and source material — items, owners and dates.",
      },
      {
        title: "Publishing responsibility",
        body: "Whether you deliver documents or publish into the CMS, format them and add links and images. Publishing is production time.",
      },
    ],
    scopeSample: {
      included: [
        "Approved outline per piece",
        "Counted articles within the word band",
        "Meta title and description",
        "Internal link suggestions",
        "One revision round per piece",
      ],
      excluded: [
        "Publishing into the CMS unless listed",
        "Imagery and infographics",
        "Keyword research beyond approved topics",
        "Unlimited rewrites or new angles mid-draft",
      ],
      changes: [
        "Additional article at the agreed per-piece price",
        "Extra revision round per piece",
        "Rush deadline ahead of the agreed schedule",
      ],
    },
    templateSlugs: ["content-writing-proposal", "seo-services-proposal"],
    toolLinks: [
      { href: "/tools/service-description", label: "Service description writer", body: "State packages, bands and rounds in plain words." },
      { href: "/tools/email-writer", label: "Email writer", body: "Cover emails and polite follow-ups for pitches." },
      { href: "/tools/pricing-calculator", label: "Pricing calculator", body: "Check piece rates against your effective hourly rate." },
    ],
    guideLinks: [
      { href: "/resources/proposal-checklist", label: "Proposal checklist", body: "Structure around the writing itself." },
      { href: "/resources/freelance-pricing", label: "Freelance pricing guide", body: "Rate thinking behind per-piece prices." },
    ],
    faqs: [
      {
        q: "Should copywriters charge per word or per piece?",
        a: "Per piece with a word band suits most clients: the price is predictable and quality is not squeezed into density. Per-word suits long-form reference work. State the band and the overage price either way.",
      },
      {
        q: "Why approve an outline before drafting?",
        a: "Because structure is where most disagreements live. A fifteen-minute outline approval prevents a full rewrite later, and it gives the client a cheap moment to change direction.",
      },
      {
        q: "What should a copywriting proposal say about revisions?",
        a: "Name the rounds, who gives consolidated feedback, and the turnaround per round. Without that, “small tweaks” can mean six rounds of new drafts inside one invoice.",
      },
    ],
  },
  {
    slug: "youtube-editors",
    label: "YouTube editors",
    metaTitle: "Proposal software for YouTube editors",
    metaDescription:
      "Scope YouTube editing by counted videos, formats and revisions — with raw-footage deadlines and thumbnail rounds agreed in writing. Free editor templates.",
    h1: "YouTube editing proposals counted per upload",
    lead:
      "Creator editing expands through extra Shorts, committee feedback and late footage. A per-video scope with counted formats, one decision maker and footage deadlines keeps the retainer honest for both sides.",
    problems: [
      {
        tone: "coral",
        tag: "Volume",
        title: "“Just one more Short” every week",
        body: "Shorts cut from long videos feel small and multiply fast. Count them in the batch or price them per piece, but never leave them as vague extras.",
      },
      {
        tone: "amber",
        tag: "Footage",
        title: "Raw files arrive late and unlabelled",
        body: "Editing cannot start without usable footage. Put a delivery deadline and file-labelling expectation in the scope; late footage moves the upload date.",
      },
      {
        tone: "violet",
        tag: "Taste",
        title: "Revision rounds by five opinions",
        body: "Pacing feedback from a committee loops forever. One decision maker and one consolidated round per video keeps edits converging.",
      },
    ],
    mustName: [
      {
        title: "Video count and length band",
        body: "How many videos per month and the runtime band each covers. A 12-minute video and a 40-minute video are different jobs.",
      },
      {
        title: "Formats per video",
        body: "Long-form exports plus counted Shorts cutdowns. Every extra format is editing, captioning and export time.",
      },
      {
        title: "Caption style",
        body: "Burned-in, SRT or client-supplied — and who writes them. Captions are production work, not a settings toggle.",
      },
      {
        title: "Thumbnail rounds",
        body: "Concepts per video and what counts as a revision. Thumbnails iterate on opinion; count the iterations.",
      },
      {
        title: "Footage deadline and turnaround",
        body: "When raw files land and when edits return, including what slips when footage is late.",
      },
    ],
    scopeSample: {
      included: [
        "Counted long-form edits",
        "One Short cutdown per video",
        "Captions in the agreed style",
        "One thumbnail concept per video",
        "One consolidated revision round",
      ],
      excluded: [
        "Filming and on-set work",
        "Posting, scheduling and community replies",
        "Scriptwriting and title research",
        "Licensed music or stock fees",
      ],
      changes: [
        "Additional Short, priced per piece",
        "Rush turnaround under 48 hours",
        "Extra thumbnail concept set",
      ],
    },
    templateSlugs: ["youtube-video-editing-proposal", "video-editing-proposal"],
    toolLinks: [
      { href: "/tools/timeline-generator", label: "Timeline generator", body: "Turn the upload cadence into a dated plan." },
      { href: "/tools/quote-generator", label: "Quote generator", body: "Itemise the monthly batch for the creator." },
      { href: "/tools/scope-creep-calculator", label: "Scope creep calculator", body: "Price the extra Shorts before they multiply." },
    ],
    guideLinks: [
      { href: "/resources/scope-creep", label: "Scope creep guide", body: "Where “one more Short” really leads." },
      { href: "/resources/freelance-pricing", label: "Freelance pricing guide", body: "Retainer pricing that survives busy months." },
    ],
    faqs: [
      {
        q: "Retainer or per-video pricing for YouTube editing?",
        a: "A monthly retainer with a counted batch suits steady channels and predictable income. Per-video suits irregular uploads. Either way, count videos, formats and rounds — the unit is what protects you.",
      },
      {
        q: "Who is responsible for music licences?",
        a: "Decide and write it down. If you supply tracks, the proposal should say whether licence fees pass through at cost. If the creator supplies music, they carry licence responsibility.",
      },
      {
        q: "How do late raw files affect the schedule?",
        a: "State it upfront: footage delivered by the agreed day gets the agreed turnaround; later files move to the next slot. Without that line, every delay becomes your deadline problem.",
      },
    ],
  },
  {
    slug: "podcast-editors",
    label: "podcast editors",
    metaTitle: "Proposal software for podcast editors",
    metaDescription:
      "Scope podcast editing per episode: raw-length band, turnaround day, show notes and chapters — agreed in writing before the first recording lands. Free templates.",
    h1: "Podcast editing proposals counted per episode",
    lead:
      "Podcast editing overruns through long raw recordings, colliding weekly deadlines and unowned show notes. Count episodes, band the raw length and name the turnaround day in the proposal.",
    problems: [
      {
        tone: "teal",
        tag: "Raw length",
        title: "A 40-minute record becomes a 3-hour edit",
        body: "Rambling raw audio multiplies edit time. Set a raw-length band per episode and price overage, or every episode is suddenly “a quick tidy”.",
      },
      {
        tone: "amber",
        tag: "Turnaround",
        title: "Weekly deadlines collide silently",
        body: "A Thursday episode and a Monday episode cannot share one vague promise. Name the delivery day and what late raw audio does to it.",
      },
      {
        tone: "rose",
        tag: "Show notes",
        title: "Nobody agreed who writes them",
        body: "Notes, chapters and timestamps are writing work. List them as deliverables with an owner, or they become invisible unpaid labour.",
      },
    ],
    mustName: [
      {
        title: "Episode count per month",
        body: "The counted batch. Extra episodes are priced per episode, including rush slots.",
      },
      {
        title: "Raw-length band",
        body: "Recorded minutes covered per episode and the overage price beyond it. Fixes are not editing; overage is still hours.",
      },
      {
        title: "Turnaround day",
        body: "Raw audio in by one day, edited audio out by another. Late files move delivery — write the rule once.",
      },
      {
        title: "Show notes and chapters",
        body: "Who writes them, their length, and whether timestamps and chapters are included per episode.",
      },
      {
        title: "Formats delivered",
        body: "MP3 and WAV, loudness target, file naming. Upload-ready means naming and metadata are decided, not improvised.",
      },
    ],
    scopeSample: {
      included: [
        "Cleanup and edit per counted episode",
        "Mastered MP3 and WAV",
        "Show notes draft with timestamps",
        "Chapter markers",
        "One revision round per episode",
      ],
      excluded: [
        "Recording or producing the session",
        "Video version of the episode",
        "Uploading to directories (files are ready)",
        "Transcripts or translations beyond shownotes",
      ],
      changes: [
        "Additional episode at the per-episode price",
        "Rush edit ahead of the agreed day",
        "Video cutdown or audiogram pack",
      ],
    },
    templateSlugs: ["podcast-editing-proposal", "video-editing-proposal"],
    toolLinks: [
      { href: "/tools/timeline-generator", label: "Timeline generator", body: "Map the weekly cadence into dated milestones." },
      { href: "/tools/pricing-calculator", label: "Pricing calculator", body: "Check per-episode prices against your hours." },
      { href: "/tools/email-writer", label: "Email writer", body: "Confirm schedules and follow up on late files." },
    ],
    guideLinks: [
      { href: "/resources/proposal-checklist", label: "Proposal checklist", body: "Structure a per-episode editing offer." },
      { href: "/resources/fixed-vs-hourly-pricing", label: "Fixed vs hourly pricing", body: "Retainer batch or per-episode: choosing the model." },
    ],
    faqs: [
      {
        q: "Per-episode or monthly pricing for podcast editing?",
        a: "Monthly batches with a counted episode number give both sides predictability. Price overage per episode and per raw-length band so a bonus episode is a line item, not a favour.",
      },
      {
        q: "What raw audio length should a proposal assume?",
        a: "State the band you edit within — for example up to 60 recorded minutes — and the overage price beyond it. Long, unedited recordings are the main reason podcast edits overrun.",
      },
      {
        q: "Who writes show notes in a podcast scope?",
        a: "Either the editor drafts them from the recording (priced as part of the episode) or the host supplies them by an agreed deadline. The mistake is leaving ownership unstated until publication day.",
      },
    ],
  },
];

export function getAudience(slug: string) {
  return AUDIENCES.find((a) => a.slug === slug);
}
