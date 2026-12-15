import type { Tone } from "@/lib/tones";

export type UseCase = {
  slug: string;
  label: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  /** Who this page is for, in one line. */
  audience: string;
  pains: { tone: Tone; tag: string; title: string; body: string }[];
  mustName: { title: string; body: string }[];
  scopeSample: { included: string[]; excluded: string[]; changes: string[] };
  templateSlugs: string[];
  toolLinks: { href: string; label: string; body: string }[];
  guideSlugs: string[];
  faqs: { q: string; a: string }[];
};

export const USE_CASES: UseCase[] = [
  {
    slug: "freelancers",
    label: "Freelancers",
    metaTitle: "Proposal software for freelancers",
    metaDescription:
      "A free proposal workspace for freelancers: counted deliverables, clear price, revision limits and a deposit. Use templates, a pricing calculator and a proposal health check.",
    h1: "Freelance proposals that protect your time",
    lead:
      "You sell your time and skill. A fixed fee with an open scope turns both into a donation. Write one clear document that says what the client gets, what it costs and where the next request becomes paid work.",
    audience: "Solo designers, editors, developers and consultants",
    pains: [
      {
        tone: "violet",
        tag: "Hours",
        title: "A fixed fee hides the hours you really spend",
        body:
          "One price feels simple until the project takes twice the time you planned. Check the effective hourly rate before you send, then cut scope or raise the price if the number does not work.",
      },
      {
        tone: "amber",
        tag: "Admin",
        title: "Every proposal takes an evening to write",
        body:
          "A blank page invites you to rewrite the same sections for every client. Start from a structure that already has scope, price, revisions and next steps in the right order.",
      },
      {
        tone: "teal",
        tag: "Chat",
        title: "Extra work arrives in friendly messages",
        body:
          "“Can you just add one more page?” is easier to answer when the proposal already lists the page count and the price of the next one. Put the rule in writing before the project starts.",
      },
    ],
    mustName: [
      { title: "A counted deliverable list", body: "Six pages, two edits, three concepts. A number the client can repeat back." },
      { title: "A price tied to your hours", body: "Show the fee, the deposit and the honest hour estimate behind it. Check the effective rate before you send." },
      { title: "Revision rounds and extra-round price", body: "Two rounds are two rounds only if the document defines a round and prices the next one." },
      { title: "What is not included", body: "Copywriting, stock licences, hosting, extra revisions, extra calls. Name them so silence is not agreement." },
      { title: "A validity date and one next step", body: "Say how long the price holds and tell the client exactly how to accept." },
    ],
    scopeSample: {
      included: ["5 page designs", "Responsive build", "2 revision rounds", "Launch checklist"],
      excluded: ["Copywriting", "Stock photos", "Hosting", "Extra pages"],
      changes: ["New page +$400", "Extra round +$250"],
    },
    templateSlugs: ["website-design-proposal", "video-editing-proposal", "graphic-design-proposal"],
    toolLinks: [
      { href: "/tools/pricing-calculator", label: "Freelance pricing calculator", body: "Check the price against your hours and see the deposit and milestone split." },
      { href: "/tools/proposal-health-check", label: "Proposal health check", body: "Paste your draft and see which scope, price or process signals are missing." },
    ],
    guideSlugs: ["freelance-pricing", "proposal-follow-up"],
    faqs: [
      { q: "I only send a few proposals a month. Is this too much process?", a: "No. The document takes about ten minutes to build, and the same sentence can prevent an unbilled week. Start with one template that fits most of your work." },
      { q: "Should I show my hourly rate in the proposal?", a: "Show the fee and the deliverables. Keep the effective hourly rate as your internal check. If a client asks for a breakdown, explain the hours behind the fee." },
      { q: "What if the client wants a discount?", a: "Trade scope for price. Remove a page, a round or an extra format. A lower price for the same work teaches the client that your first number was not real." },
    ],
  },
  {
    slug: "small-agencies",
    label: "Small agencies",
    metaTitle: "Proposal software for small agencies",
    metaDescription:
      "Give your small agency one proposal standard: counted scope, role-based pricing, milestone payments and a written change path. Free templates, health check and workspace.",
    h1: "One proposal standard for a small agency",
    lead:
      "When two or three people write proposals, the client should still read one company. A shared order for scope, price and revisions keeps the deal consistent and makes handover to the delivery team much easier.",
    audience: "Agencies with 2–10 people and a mix of project and retainer work",
    pains: [
      {
        tone: "violet",
        tag: "Voice",
        title: "Every proposal sounds like a different agency",
        body:
          "One person writes a ten-page narrative, another sends a price list. A fixed section order and a plain tone make every document feel like the same firm, whoever sends it.",
      },
      {
        tone: "teal",
        tag: "Handover",
        title: "The scope lives in the seller's head",
        body:
          "If the person who sold the work is not on the project, the team has to guess what was promised. A written deliverables list and a named exclusion list make handover factual.",
      },
      {
        tone: "amber",
        tag: "Margin",
        title: "The sold scope and the delivered scope drift apart",
        body:
          "Small additions are approved on calls and never reach the document. Put a change-request step in the proposal so the delivery lead can quote extra work without a difficult conversation.",
      },
    ],
    mustName: [
      { title: "A fixed section order", body: "Summary, objectives, scope, deliverables, milestones, price, revisions, exclusions, next steps. Same order every time." },
      { title: "Deliverables with an owner", body: "Name which role or person supplies each item. It stops the client from assuming the account lead does everything." },
      { title: "A rate card inside the price table", body: "Show roles or phases, not just one total. It makes extra work and scope changes easier to price." },
      { title: "Milestone payments", body: "A deposit, one or two delivery payments and a final handover payment. Tie each one to a named output." },
      { title: "A change path anyone can run", body: "A short change-request step with hours, price and timeline effect. The whole team can use it without asking the founder." },
    ],
    scopeSample: {
      included: ["Sitemap + 6 pages", "Design system", "Responsive build", "Analytics setup", "2 rounds"],
      excluded: ["Copywriting", "Custom photography", "Paid media", "Hosting and plugins"],
      changes: ["Extra page +$500", "Extra round +$350", "New template +$700"],
    },
    templateSlugs: ["website-design-proposal", "branding-proposal", "seo-services-proposal"],
    toolLinks: [
      { href: "/tools/proposal-health-check", label: "Proposal health check", body: "Run a draft through 12 scope, price and process checks before it goes to the client." },
      { href: "/tools/scope-generator", label: "Project scope generator", body: "Turn a short project note into an included and excluded work list." },
    ],
    guideSlugs: ["proposal-software-guide", "proposal-checklist"],
    faqs: [
      { q: "Can two people edit the same proposal?", a: "Not in this build. Drafts are stored in the browser that created them. Export the PDF for review, or rebuild the document from the same template. Shared seats are planned." },
      { q: "How do we keep one house style?", a: "Use the same template and section order for each service line. Rewrite the summary and objectives for each client, and keep the scope, revision and payment wording consistent." },
      { q: "Should we show our rate card to clients?", a: "Show roles or phases with prices when it helps the client compare options. Keep internal cost rates private. A client-facing rate card makes extra work easier to quote." },
    ],
  },
  {
    slug: "marketing-agencies",
    label: "Marketing agencies",
    metaTitle: "Proposal software for marketing agencies",
    metaDescription:
      "Write retainer and campaign proposals for marketing agencies: monthly deliverable counts, approval windows, reporting dates and excluded ad spend. Free templates and tools.",
    h1: "Marketing proposals with a monthly finish line",
    lead:
      "Retainer work drifts when “ongoing content” has no count and every new channel feels like a small favour. Give the client a monthly scope, an approval window and a clear rule for extra work.",
    audience: "Marketing agencies and small growth teams",
    pains: [
      {
        tone: "rose",
        tag: "Retainers",
        title: "“Ongoing content” has no monthly limit",
        body:
          "A monthly fee needs a monthly list: twelve posts, four emails, two landing pages, one report. Count the output so the client can see what the fee buys.",
      },
      {
        tone: "amber",
        tag: "Approvals",
        title: "Approvals arrive after the publish date",
        body:
          "A content calendar only works if the client approves it on time. Set an approval cutoff and say what happens when feedback arrives late.",
      },
      {
        tone: "teal",
        tag: "Channels",
        title: "Extra channels appear at no extra fee",
        body:
          "A new platform is a new format, a new calendar and a new set of reports. Put “extra channel” in the change-request list with a price.",
      },
    ],
    mustName: [
      { title: "Monthly deliverable counts by channel", body: "Posts, emails, landing pages, reports. One line per channel with a number." },
      { title: "Included formats and effort", body: "Static, carousel, short video, copy only. The format changes the hours, so name it." },
      { title: "Approval window and cutoff", body: "One consolidated approval from one named person by a stated day. Late approval moves the calendar." },
      { title: "Reporting cadence", body: "What report, on which date, in what format. A monthly report is a deliverable too." },
      { title: "Excluded media and production", body: "Ad spend, influencer fees, photography, video shoots and licensing sit outside the management fee." },
    ],
    scopeSample: {
      included: ["12 social posts", "4 emails", "1 report", "Monthly call", "2 revision rounds"],
      excluded: ["Ad spend", "Photo or video shoots", "Influencer fees", "New channels"],
      changes: ["Extra channel +$600/mo", "Extra landing page +$750"],
    },
    templateSlugs: ["social-media-management-proposal", "seo-services-proposal", "website-design-proposal"],
    toolLinks: [
      { href: "/tools/scope-creep-calculator", label: "Scope creep calculator", body: "Measure the extra hours and rounds you delivered outside the retainer." },
      { href: "/tools/proposal-health-check", label: "Proposal health check", body: "Check that the retainer proposal has counts, approvals and a clear change path." },
    ],
    guideSlugs: ["change-request-process", "scope-creep"],
    faqs: [
      { q: "Should a retainer proposal list every post?", a: "List the count by channel and format, not every topic. The content calendar comes later. The count is what protects the fee." },
      { q: "How do we handle a client who adds a new platform?", a: "Treat it as a change request. Price the setup and the monthly output for the new channel, then add it to the scope when approved." },
      { q: "What if the client's approver changes?", a: "Ask for the new named approver in writing and restart the approval window. A change of approver is a common reason a calendar slips." },
    ],
  },
  {
    slug: "seo-consultants",
    label: "SEO consultants",
    metaTitle: "Proposal software for SEO consultants",
    metaDescription:
      "Write SEO proposals that sell deliverables, not ranking promises: audits, fix lists, content briefs, reporting dates and a clear limit on developer work. Free template and tools.",
    h1: "SEO proposals that promise work, not rankings",
    lead:
      "Search results move for reasons outside your control. A strong SEO proposal sells audits, fix lists, content briefs and reporting dates. Then the client can see the value without a ranking guarantee.",
    audience: "Independent SEO consultants and content-led agencies",
    pains: [
      {
        tone: "sky",
        tag: "Promises",
        title: "The client hears “first page in 90 days”",
        body:
          "You cannot control the search engine. Put a plain limit in the proposal: no specific ranking or traffic is guaranteed. Sell the work you can deliver and measure.",
      },
      {
        tone: "amber",
        tag: "Dev work",
        title: "Implementation sits outside your fee",
        body:
          "An audit is advice. Changing templates, redirects and schema is developer work. Name who implements, how many hours are included and how extra fixes are quoted.",
      },
      {
        tone: "teal",
        tag: "Content",
        title: "“Some blogs” becomes an endless brief queue",
        body:
          "Count the briefs, the outlines or the finished articles per month. Say whether writing, editing and publishing are included.",
      },
    ],
    mustName: [
      { title: "Audit deliverables and scope", body: "Technical crawl, content review, backlink review. Name the sections and the report format." },
      { title: "A prioritised fix list", body: "Each fix has an effort estimate and an owner: your team or the client's developer." },
      { title: "Monthly content volume", body: "A number of briefs, outlines or articles. Say who writes and who publishes." },
      { title: "Reporting date and format", body: "A monthly report and call. Name the metrics you will review without tying them to a guaranteed result." },
      { title: "A plain limits clause", body: "No guaranteed rankings, traffic or revenue. Search engines and competitors affect results." },
    ],
    scopeSample: {
      included: ["Technical audit", "4 content briefs/mo", "Internal link plan", "Monthly report"],
      excluded: ["Developer implementation", "Paid search", "Link buying", "Ranking guarantee"],
      changes: ["Extra brief +$300", "Dev fix batch +$900"],
    },
    templateSlugs: ["seo-services-proposal", "website-design-proposal"],
    toolLinks: [
      { href: "/tools/proposal-health-check", label: "Proposal health check", body: "Find missing scope, payment or revision terms before the proposal goes out." },
      { href: "/tools/pricing-calculator", label: "Freelance pricing calculator", body: "Check the retainer fee against your delivery hours and target rate." },
    ],
    guideSlugs: ["change-request-process", "proposal-follow-up"],
    faqs: [
      { q: "How do I word a no-guarantee clause?", a: "Keep it short: 'Search engines control rankings. This engagement does not guarantee a specific position, traffic volume or revenue.' Put it near the deliverables, not in small print." },
      { q: "Should the audit be a separate paid project?", a: "Often yes. A paid audit with a prioritised fix list gives the client a clear first result. The monthly retainer can then cover content and reporting." },
      { q: "What if the client's developer is slow?", a: "Name the dependency in the proposal. Your content and reporting work can continue, but the timeline for technical fixes moves with developer availability." },
    ],
  },
  {
    slug: "branding-studios",
    label: "Branding studios",
    metaTitle: "Proposal software for branding studios",
    metaDescription:
      "Write branding and logo proposals with a set number of directions, revision rounds, workshop counts and file ownership terms. Free branding and logo templates.",
    h1: "Branding proposals with a real finish line",
    lead:
      "Identity work is easy to expand: one more direction, one more workshop, one more application. A branding proposal works when it counts the discovery, the routes and the files before the first moodboard.",
    audience: "Brand strategists, identity designers and studio teams",
    pains: [
      {
        tone: "amber",
        tag: "Directions",
        title: "The client expects “a few options” to mean six",
        body:
          "Name the number of directions and what happens after the selection. A clear selection step protects the project from endless exploration.",
      },
      {
        tone: "coral",
        tag: "Discovery",
        title: "Research turns into a second project",
        body:
          "Count the stakeholder interviews, workshops and review calls. If the client adds a new market or audience, that is new research, not a longer meeting.",
      },
      {
        tone: "teal",
        tag: "Files",
        title: "Handover is vague until someone asks for it",
        body:
          "Say which logo variants and file types are included, and whether full guidelines or a rollout kit are part of the fee. Put ownership terms in writing.",
      },
    ],
    mustName: [
      { title: "A counted discovery phase", body: "Interviews, workshops and a written summary. Each one has a number and a time limit." },
      { title: "Number of directions and selection rounds", body: "Three directions, one selected route, two refinement rounds. State what counts as a new direction." },
      { title: "A clear revision definition", body: "One consolidated set of notes from the named decision maker. Additional rounds have a price." },
      { title: "File formats and ownership", body: "Which logo variants and source files are delivered, on what payment, and who owns the final mark after full payment." },
      { title: "Rollout exclusions", body: "Website, packaging, signage, photography and campaign production are separate unless listed." },
    ],
    scopeSample: {
      included: ["Discovery workshop", "3 directions", "1 selected route", "2 rounds", "Logo files + mini guide"],
      excluded: ["Full brand book", "Website design", "Packaging dielines", "Trademark search"],
      changes: ["Extra direction +$900", "Extra round +$450", "Rollout kit +$1,200"],
    },
    templateSlugs: ["branding-proposal", "logo-design-proposal", "graphic-design-proposal"],
    toolLinks: [
      { href: "/tools/proposal-health-check", label: "Proposal health check", body: "Check that rounds, exclusions and ownership clear the 12 proposal signals." },
      { href: "/tools/quote-generator", label: "Quote generator", body: "Turn a fixed branding scope into a clean, itemised quote." },
    ],
    guideSlugs: ["proposal-checklist", "fixed-vs-hourly-pricing"],
    faqs: [
      { q: "How many logo directions should I include?", a: "Three is a common starting point. The number matters less than saying it clearly, pricing extra directions and separating selection from refinement." },
      { q: "When should the client get source files?", a: "State it in the proposal: usually on full payment and after the final round. Until then, share working files only for review." },
      { q: "Should trademark research be included?", a: "Usually no, unless you offer it as a separate service. List trademark searches and registration as excluded, and ask the client to run their own check before launch." },
    ],
  },
  {
    slug: "social-media-managers",
    label: "Social media managers",
    metaTitle: "Proposal software for social media managers",
    metaDescription:
      "Write social media retainer proposals with monthly post counts, formats, approval cutoffs, reply hours and excluded ad spend. Free social media template and tools.",
    h1: "Social media proposals with a monthly count, not a vague promise",
    lead:
      "A social retainer needs the same discipline as any other production job: a set number of posts, named formats, an approval cutoff and a reply window. Then a busy month does not quietly become unlimited work.",
    audience: "Social media managers and small content teams",
    pains: [
      {
        tone: "rose",
        tag: "Volume",
        title: "“A few posts a week” has no number",
        body:
          "A client who asks for one more reel does not think they are changing the deal. Count the posts, stories, reels and captions so the monthly volume is visible.",
      },
      {
        tone: "amber",
        tag: "Approvals",
        title: "Content waits for approval until the slot is gone",
        body:
          "A calendar only works when approvals arrive on time. Put an approval cutoff in the proposal and say what happens if it is missed.",
      },
      {
        tone: "teal",
        tag: "Community",
        title: "Replies and messages have no working hours",
        body:
          "Community management is real work. Name the days, hours and channels you cover, and say what happens outside them.",
      },
    ],
    mustName: [
      { title: "Monthly counts by channel and format", body: "Eight static posts, four reels, twelve stories. Each format is a separate line." },
      { title: "Calendar and caption responsibility", body: "Who writes, who designs and who approves. The client supplies the brand assets and source footage." },
      { title: "Approval cutoff and late rule", body: "Approved by Thursday for the next week. Late approval moves the post, not your weekend." },
      { title: "Community reply window", body: "Days, hours and channels included. After-hours moderation and crisis replies are separate." },
      { title: "Excluded ad spend and production", body: "Paid promotion, shoots, influencers and new channels sit outside the retainer." },
    ],
    scopeSample: {
      included: ["12 static posts/mo", "4 short videos/mo", "Captions", "Scheduling", "2 revision rounds"],
      excluded: ["Ad spend", "Photo or video shoots", "Influencer fees", "After-hours moderation"],
      changes: ["Extra channel +$500/mo", "Shoot day +$900"],
    },
    templateSlugs: ["social-media-management-proposal", "graphic-design-proposal"],
    toolLinks: [
      { href: "/tools/proposal-health-check", label: "Proposal health check", body: "Check your retainer draft for missing counts, approvals and payment terms." },
      { href: "/tools/scope-creep-calculator", label: "Scope creep calculator", body: "Measure what extra posts and extra rounds cost you each month." },
    ],
    guideSlugs: ["scope-creep", "change-request-process"],
    faqs: [
      { q: "How many posts should a monthly retainer include?", a: "Base it on the time each format takes and your target rate. A mixed calendar of statics, short video and stories is usually clearer than a single total." },
      { q: "Who owns the social accounts?", a: "The client should own the accounts and keep admin access. You work as a manager or collaborator. State this in the proposal so access does not become a dispute later." },
      { q: "What if a post needs approval after the cutoff?", a: "It moves to the next available slot. If the client needs a same-day change, quote it as an extra or add a rush fee in the terms." },
    ],
  },
  {
    slug: "wordpress-agencies",
    label: "WordPress agencies",
    metaTitle: "Proposal software for WordPress agencies",
    metaDescription:
      "Write WordPress proposals with template counts, migration limits, plugin and licence responsibility and a clear support window. Free WordPress template and tools.",
    h1: "WordPress proposals that name the templates, pages and plugins",
    lead:
      "A WordPress project can look small on the first call and grow through templates, plugins, content migration and “one small fix” after launch. Put those four areas in the document before you quote.",
    audience: "WordPress freelancers, builders and care-plan teams",
    pains: [
      {
        tone: "sky",
        tag: "Templates",
        title: "“A simple site” has an unknown number of layouts",
        body:
          "A block theme can have five unique templates or fifteen. Name the template list and the page count so every new layout is a quoted change.",
      },
      {
        tone: "amber",
        tag: "Migration",
        title: "Content migration has no page limit",
        body:
          "Ten pages or two hundred? State the page count, whether images move, and who checks the content after import. Cleanup is a separate job.",
      },
      {
        tone: "teal",
        tag: "Plugins",
        title: "Licence fees and support appear later",
        body:
          "Name who buys and renews premium plugins and themes. Set a short post-launch bug-fix window and put ongoing care work into a separate plan.",
      },
    ],
    mustName: [
      { title: "Template list and page count", body: "Home, services, single service, blog index, post, contact. Each template is named." },
      { title: "Migration volume and limits", body: "A page count, whether images are included and who checks the imported content." },
      { title: "Plugin and licence responsibility", body: "List what is included, what the client buys and what is excluded. No custom plugin work unless priced." },
      { title: "Launch and bug-fix window", body: "Forms, redirects, analytics, Search Console and 14 or 30 days of bug fixes." },
      { title: "Care plan boundary", body: "Updates, backups and content changes are a separate monthly agreement with a clear response time." },
    ],
    scopeSample: {
      included: ["Block theme", "6 templates", "10-page migration", "Forms + redirects", "14-day bug fixes"],
      excluded: ["Premium plugins", "Hosting + CDN", "Copywriting", "Ongoing care plan"],
      changes: ["Extra template +$450", "Extra 5 pages migrated +$250", "Care plan from $150/mo"],
    },
    templateSlugs: ["wordpress-development-proposal", "website-design-proposal"],
    toolLinks: [
      { href: "/tools/proposal-health-check", label: "Proposal health check", body: "Check your WordPress draft for missing exclusions and next steps." },
      { href: "/tools/pricing-calculator", label: "Freelance pricing calculator", body: "Test the build fee against your hours and target rate." },
    ],
    guideSlugs: ["web-design-pricing-guide", "proposal-software-guide"],
    faqs: [
      { q: "Should care plans be in the same proposal?", a: "Keep them separate. The build is a fixed project with a launch date. A care plan is a monthly scope with its own hours, response time and notice period." },
      { q: "Who should own the hosting and plugins?", a: "The client should own the hosting account, domain and plugin licences. You can set them up and manage them, but the accounts should stay in the client's name." },
      { q: "How much content migration should we include?", a: "Include a fixed page count and say whether images, formatting and SEO fields are moved. Extra pages or cleanup are quoted as a separate block." },
    ],
  },
  {
    slug: "video-production-companies",
    label: "Video production companies",
    metaTitle: "Proposal software for video production companies",
    metaDescription:
      "Write video production proposals with runtime, cut count, footage limits, revision rounds, export formats and licence terms. Free video editing template and pricing tools.",
    h1: "Video proposals that count the runtime, cuts and revisions",
    lead:
      "A video budget can disappear into extra cutdowns, longer runtimes and notes from five people. Set the runtime and cut count, name one approver, and put extra versions or usage rights in writing.",
    audience: "Video production companies and post-production teams",
    pains: [
      {
        tone: "coral",
        tag: "Notes",
        title: "Five people send five sets of notes",
        body:
          "Name one approver and define a round as one consolidated set of notes. Feedback from a second or third person can be included, but it should arrive inside that one set.",
      },
      {
        tone: "amber",
        tag: "Footage",
        title: "More footage means more editing time",
        body:
          "Set a footage cap, or price the edit on an assumed footage volume. Extra shooting days, reshoots and archive research are separate items.",
      },
      {
        tone: "teal",
        tag: "Rights",
        title: "Usage and music rights sit outside the quote",
        body:
          "Say what usage is included: organic social, paid media for 90 days, broadcast, or all media. Name who buys the music and stock licences.",
      },
    ],
    mustName: [
      { title: "Finished runtime and cut count", body: "Two 60-second cuts, one 3-minute brand film, six vertical edits. Every output is a line." },
      { title: "Footage cap and shooting days", body: "How much source footage and how many shoot days are included. Extra days are quoted before they are booked." },
      { title: "One approver and revision rounds", body: "Two rounds per cut, one consolidated set of notes from the named client approver." },
      { title: "Export formats and captions", body: "Master file, platform versions, vertical cutdowns, captions burned in or as files." },
      { title: "Licences and usage rights", body: "Who buys music and stock, and what media and time period the final delivery covers." },
    ],
    scopeSample: {
      included: ["3 × 60s videos", "2 rounds each", "Colour + audio mix", "Captions", "Platform exports"],
      excluded: ["Shooting days", "Music licences", "Extra cutdowns", "Paid usage beyond 90 days"],
      changes: ["Extra vertical cut +$350", "Extra round +$200", "Paid usage +$600"],
    },
    templateSlugs: ["video-editing-proposal", "graphic-design-proposal"],
    toolLinks: [
      { href: "/tools/proposal-health-check", label: "Proposal health check", body: "Check that runtime, licences, revisions and payment terms are all present." },
      { href: "/tools/timeline-generator", label: "Project timeline generator", body: "Turn your deliverables and review rounds into a four-phase plan." },
    ],
    guideSlugs: ["video-editing-pricing-guide", "scope-creep"],
    faqs: [
      { q: "Should we price by finished minute or by project?", a: "Both can work. A project price suits a defined set of outputs. A per-finished-minute price suits recurring work with a predictable format. State what is included and what moves the price." },
      { q: "How do we handle extra cutdowns?", a: "List the cutdowns included by format and count. Extra vertical or square versions are a new edit, so quote them as a change or add a pre-priced pack." },
      { q: "Who owns the raw footage?", a: "Say whether raw footage and project files are delivered or archived, for how long, and at what cost. Keep ownership and licence terms in the contract." },
    ],
  },
];

export function getUseCase(slug: string) {
  return USE_CASES.find((u) => u.slug === slug);
}
