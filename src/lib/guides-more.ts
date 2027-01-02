import type { Guide } from "./guides";

/**
 * Buyer and practice guides added for the international pages. Kept in a
 * separate file so the first three guides stay easy to read and edit.
 */
export const MORE_GUIDES: Guide[] = [
  {
    slug: "proposal-software-guide",
    title: "How to choose proposal software in 2027",
    description:
      "A freelancer's guide to choosing proposal software: eight checks, demo questions, red flags and where ScopePilot fits.",
    category: "Software selection",
    readingTime: "10 min",
    updated: "2026-12-15",
    author: "ScopePilot editorial",
    intro:
      "Most proposal tools look the same on a demo call. They all have templates, a preview and a send button. The difference shows up three weeks later, when a client asks for one more page and you need the document to answer for you. This guide shows what to check before you pay for a tool.",
    blocks: [
      { type: "h2", text: "Start with the job, not the feature list" },
      {
        type: "p",
        text: "A proposal tool has one main job: help a client say yes to a clear scope at a fair price. Everything else supports that job. Before you compare products, write down what your last five proposals had in common. Then look for a tool that makes that work easier, not a tool with the longest feature list.",
      },
      {
        type: "list",
        items: [
          "What kind of work do you sell most: fixed projects, monthly retainers or a mix?",
          "Where do your proposals leak money today: unclear scope, free revisions, slow payment or too much writing time?",
          "Who reads the proposal: a founder, a marketing manager, a procurement team or several people?",
          "Do you need a client-facing link, a PDF, or both?",
          "What client or project data are you not willing to upload to a third-party tool?",
        ],
      },
      { type: "h2", text: "The eight checks that matter" },
      { type: "h3", text: "1. Is the scope a record or just a paragraph?" },
      {
        type: "p",
        text: "A paragraph of scope is easy to write and hard to enforce. A record lists included work, excluded work, revision limits and the change-request path. Ask to see how the tool stores each one. If exclusions are only free text you have to remember to paste, the tool is not protecting you.",
      },
      { type: "h3", text: "2. Does the price connect to the scope?" },
      {
        type: "p",
        text: "You want line items, a discount field, a tax rate you control and a deposit or milestone split. A total alone hides the effective hourly rate. Look for a view that shows the price against your estimated hours, even if the client never sees it.",
      },
      { type: "h3", text: "3. Are revisions and new requests treated differently?" },
      {
        type: "p",
        text: "A revision is feedback on agreed work. New work is a change request. The best tools make the difference visible in the document and let you put a price on the next round. That single feature is often worth more than a library of pretty layouts.",
      },
      { type: "h3", text: "4. Are there templates for your actual work?" },
      {
        type: "p",
        text: "A generic business proposal template is not much help for a video edit or a WordPress migration. Look for section orders and starter scope lists that match the way you sell. Then check that every line is editable, because your terms will differ.",
      },
      { type: "h3", text: "5. Can you export the document and keep it?" },
      {
        type: "p",
        text: "Check the PDF output before you pay. Read it on a phone. Confirm that the page breaks hold, the client name appears in the right places and the editor controls are not printed. If you cannot export without a watermark or a higher plan, count that in the price.",
      },
      { type: "h3", text: "6. Where does your data live?" },
      {
        type: "p",
        text: "Ask where proposals and client records are stored, who can access them, how backups work and what happens when you leave. Browser-only storage is private but not a backup. Shared cloud storage is easier for a team but needs a clear data policy. Neither is wrong; the problem is not knowing which one you bought.",
      },
      { type: "h3", text: "7. Does AI help without inventing your terms?" },
      {
        type: "p",
        text: "AI can rewrite a summary or turn notes into a first draft. It should not make up your price, your delivery date or a legal clause. Look for a tool that labels what is generated and keeps the final scope under your control. If a tool sends every client document to a model by default, ask how to turn that off.",
      },
      { type: "h3", text: "8. What is the real price and exit cost?" },
      {
        type: "p",
        text: "Add up the plan, extra seats, e-signature add-ons and any per-document fee. Then ask how hard it is to leave. A low monthly price with no export is expensive if your documents are locked in. Prefer a tool that lets you export your client list and proposals.",
      },
      { type: "h2", text: "Questions to ask on a demo" },
      {
        type: "list",
        items: [
          "Can I reorder sections and delete one without losing the text?",
          "How do I show an extra revision round and its price?",
          "What exactly does the client see, and what stays internal?",
          "Can I set a currency and add a tax note without a fake percentage?",
          "Does autosave work offline or after a refresh?",
          "Can I export a clean PDF and copy the text?",
          "Where is my data stored, and how do I take it with me?",
          "What does the product not do yet?",
        ],
      },
      { type: "h2", text: "Red flags" },
      {
        type: "list",
        items: [
          "A 'close rate' or 'win rate' claim with no source or sample size.",
          "Templates that are only colour swaps of the same layout.",
          "You cannot see the PDF before you pay.",
          "The AI button writes prices or scope counts you did not provide.",
          "Client data is uploaded by default, with no clear data policy.",
          "Cancelling removes access to documents you already created.",
          "A countdown timer or fake urgency on the pricing page.",
        ],
      },
      { type: "h2", text: "Where ScopePilot fits" },
      {
        type: "p",
        text: "ScopePilot is a focused proposal workspace: a counted scope, a priced table, milestones, revision limits, a change-request path and a print-ready PDF. It runs free in this build with no account. Drafts are stored in your browser, not in a shared server database. That is good for privacy and less good for team access: there are no seats, e-signature, email sending or payment collection yet. Studio and Agency plans are targets, not products on sale.",
      },
      {
        type: "callout",
        title: "Try the free workspace",
        text: "Open the builder, pick a template and export a PDF before you decide. No account and no card are needed.",
      },
      { type: "h2", text: "Frequently asked" },
      { type: "h3", text: "Is a free proposal tool enough?" },
      {
        type: "p",
        text: "For a solo freelancer who sends a few proposals a month, a free, well-structured tool can be enough. Pay for a plan when you need shared access, more active proposals than the free limit or features that clearly save you time. Do not pay for a logo library you will not use.",
      },
      { type: "h3", text: "Do I need AI to write proposals?" },
      {
        type: "p",
        text: "No. Clear structure and honest numbers matter more than fluent text. AI is useful for removing blank-page time and rewording a summary, but the scope list and the price must come from you.",
      },
      { type: "h3", text: "How long should a trial take?" },
      {
        type: "p",
        text: "Build one real proposal from a recent project. Export it, read it on a phone and time how long it took. One completed document tells you more than a month of browsing feature pages.",
      },
    ],
    related: ["ai-proposal-writing", "proposal-checklist", "fixed-vs-hourly-pricing"],
  },
  {
    slug: "ai-proposal-writing",
    title: "How to use AI to write proposals without losing your scope",
    seoTitle: "How to use AI to write proposals safely",
    description:
      "Use AI for the slow parts of proposal writing while you control scope and price. Includes a prompt and a review checklist.",
    category: "AI and proposals",
    readingTime: "9 min",
    updated: "2026-12-15",
    author: "ScopePilot editorial",
    intro:
      "AI is useful in a proposal for the same reason a spell-check is useful: it speeds up the part you already know how to do. It is a poor source for your price, your availability or a legal term. This guide puts the line in the right place.",
    blocks: [
      { type: "h2", text: "What AI is good at in a proposal" },
      {
        type: "list",
        items: [
          "Turning your rough notes into a plain first draft of the summary or objectives.",
          "Rewriting a paragraph so it is shorter and easier to read.",
          "Suggesting labels for timeline phases when you already know the dates.",
          "Drafting a polite follow-up email in your own tone.",
          "Checking a section for vague words such as 'ongoing', 'unlimited' or 'as needed'.",
        ],
      },
      { type: "h2", text: "What AI is bad at in a proposal" },
      {
        type: "list",
        items: [
          "Knowing your rate, your costs or how many hours the work really takes.",
          "Knowing what you can deliver next month or who else is on your team.",
          "Writing a clause that fits your contract and your client's country.",
          "Keeping a count of deliverables unless you give it the list and check the result.",
          "Telling you an honest fact about the client that you did not provide.",
        ],
      },
      { type: "h2", text: "A safe workflow for an AI-assisted proposal" },
      {
        type: "list",
        items: [
          "Write the brief yourself: client, problem, deliverables, exclusions, timeline, price and rounds.",
          "Use AI only to rewrite or structure that brief. Give it the facts and ask it not to add new ones.",
          "Put the price, counts, dates and names in by hand after the draft is back.",
          "Read every sentence and remove promises you cannot keep.",
          "Run the draft through the free proposal health check to see which terms are missing.",
          "Check tax, contract and local law with a person who is qualified in that market.",
        ],
      },
      { type: "h2", text: "A prompt that keeps the facts in your hands" },
      {
        type: "quote",
        text: "You are editing a client proposal. Use only the facts in the brief below. Do not add prices, dates, deliverables, guarantees or legal claims. Write in plain English at a grade 8 reading level. Keep these sections: summary, objectives, scope, deliverables, timeline, investment, revision policy, exclusions, next steps. If a fact is missing, write [NEEDS INPUT] instead of guessing. Brief: [paste your notes].",
      },
      {
        type: "p",
        text: "The bracket instruction is the useful part. It turns the model from a confident guesser into a checklist that shows you the holes. Fill every bracket yourself before the proposal leaves your desk.",
      },
      { type: "h2", text: "Keep the scope record human" },
      {
        type: "p",
        text: "A client can forgive a slightly plain sentence. A client cannot agree to a scope that nobody counted. Keep the included list, the exclusions, the revision limit and the change-request rule in your own words, checked by you. AI can make them read better; it should not decide what is in them.",
      },
      { type: "h2", text: "Client data and AI tools" },
      {
        type: "p",
        text: "A proposal often holds names, budgets, plans and sometimes personal data. Do not paste that into a tool unless your agreement and the tool's data policy allow it. Check whether the provider trains on your input, how long it keeps data and where it processes it. If you are not sure, remove names and contact details before you paste the brief.",
      },
      {
        type: "p",
        text: "In ScopePilot, the writing tools use a rules-based demo writer by default and label the output. A site owner can add a server-side provider key to use a live model. The key never goes in the browser. Either way, the scope and price you save are yours to review.",
      },
      { type: "h2", text: "What to tell the client" },
      {
        type: "p",
        text: "Most clients care that the document is accurate and clear, not whether you used a writing tool. Follow your contract and your client's own AI policy. Never let a tool invent a certification, a case study, a client name or a result. If a section was generated and not checked, it is not ready to send.",
      },
      {
        type: "callout",
        title: "Check the draft before you send",
        text: "The proposal builder gives you a structured document. The proposal health check then shows you which scope, price or process terms are missing.",
      },
      { type: "h2", text: "Frequently asked" },
      { type: "h3", text: "Can AI write a whole proposal?" },
      {
        type: "p",
        text: "It can produce a plausible document from a short brief. It cannot know your real costs, capacity or terms. Treat the output as a first draft and put every number in yourself.",
      },
      { type: "h3", text: "Will AI make my proposals sound generic?" },
      {
        type: "p",
        text: "It will if you accept the first draft. Keep the client's own words in the summary, name the deliverables in your normal language and cut any sentence that could belong to any company.",
      },
      { type: "h3", text: "Does the proposal builder need an AI key?" },
      {
        type: "p",
        text: "No. The workspace works in demo mode with a rules-based writer and labels the output. The health check does not use AI at all. It is a fixed set of 12 rules that runs in your browser.",
      },
    ],
    related: ["proposal-software-guide", "proposal-checklist", "international-proposals"],
  },
  {
    slug: "international-proposals",
    title: "How to write proposals for clients in other countries",
    seoTitle: "Writing proposals for international clients",
    description:
      "A guide to cross-border proposals: which currency to quote, how to show tax, who pays transfer fees, time zones and what to leave to local advice.",
    category: "International work",
    readingTime: "10 min",
    updated: "2026-12-15",
    author: "ScopePilot editorial",
    intro:
      "A proposal that works in your home market can fail in another country for small, boring reasons: a dollar sign with no currency, a VAT line that does not belong, a payment term your client cannot process. None of these are hard to fix. They just need a decision before you send.",
    blocks: [
      { type: "h2", text: "Start with the client's currency" },
      {
        type: "p",
        text: "A client compares your proposal with local options. A quote in their currency is easier to approve. You have three workable choices. Pick one and make it explicit.",
      },
      {
        type: "list",
        items: [
          "Quote in the client's currency. Best for comparing and approving. You carry the exchange-rate risk until payment.",
          "Quote in your own currency. Simpler for you. Add a conversion note and a short validity window so the client knows what they will pay in practice.",
          "Quote in a third currency, such as USD, when both sides already hold it. Useful for international teams, less useful for a local small business.",
        ],
      },
      {
        type: "p",
        text: "Always write the currency code, not a bare symbol. USD, CAD, AUD and SGD all use a dollar sign. A short line such as 'All amounts are in USD' removes the question.",
      },
      { type: "h2", text: "Say what the price includes" },
      {
        type: "list",
        items: [
          "Tax. Say whether the price includes VAT or GST, adds it, or is outside its scope. Do not guess a rate for a country you do not know.",
          "Bank and platform fees. State who pays receiving-bank charges, card fees and currency conversion.",
          "Third-party costs. Stock, fonts, plugins, hosting, travel and licences: included or extra?",
          "Expenses you cannot cap. Say what needs written approval before you spend it.",
          "Exchange-rate assumptions. If you quote in one currency and invoice in another, say how the rate is set and when it is fixed.",
        ],
      },
      { type: "h2", text: "Tax and registration: what belongs in the proposal" },
      {
        type: "p",
        text: "Put a short tax note under the total and leave the detailed rules to your invoice and your accountant. The answer depends on your registration, the type of service, whether the client is a business or a consumer and where each side is established. Cross-border services can be especially sensitive to the client's VAT or GST number.",
      },
      {
        type: "list",
        items: [
          "Ask for the client's country, state or province and, where relevant, their VAT or GST number before you invoice.",
          "Say 'tax excluded' or 'tax included' rather than leaving the line blank.",
          "Do not copy a tax clause from a template for another country without checking it.",
          "If a client asks for a W-9 or a W-8 form, treat it as a separate document, not a proposal section.",
        ],
      },
      { type: "h2", text: "Payment route and terms" },
      {
        type: "p",
        text: "A bank transfer that takes two days and costs the receiver part of the fee is not the same as a local payment. Choose a route the client can actually use, and write the cost rule next to the payment schedule.",
      },
      {
        type: "list",
        items: [
          "Ask for a deposit before you start, even on a small international project.",
          "Use milestone payments for longer work so a single unpaid invoice does not carry the whole project.",
          "Put bank details on the invoice, not in the public proposal. Confirm them through a second channel if anything changes.",
          "State who pays the transfer or platform fee. 'Fees shared' is a future argument waiting to happen.",
          "Give a due date and a simple late-payment or work-pause rule.",
        ],
      },
      { type: "h2", text: "Time zones, language and holidays" },
      {
        type: "p",
        text: "A delivery date has a time zone attached, even if you do not write one. Say which city's time you mean. For feedback, count business days in the client's market and exclude public holidays you both know about.",
      },
      {
        type: "list",
        items: [
          "Write the call time in the client's city and in yours. Do not assume the reader will convert it.",
          "Set a response window such as 'two business days' instead of 'soon'.",
          "If the client wants a language other than the one you normally write in, say whether translation is included or extra.",
          "If a local public holiday falls inside the project, name it in the timeline or add a buffer.",
        ],
      },
      { type: "h2", text: "Governing law and contracts" },
      {
        type: "p",
        text: "A proposal records the commercial deal. The contract or engagement letter sets the legal terms: liability, ownership, termination, payment disputes and which law applies. A proposal can say that it is subject to your standard terms, but it should not pretend to be a full contract.",
      },
      {
        type: "p",
        text: "Do not copy a legal clause from another country and hope it travels. If the deal is large, or the client sends its own contract, ask a qualified lawyer in the relevant market to review it. This guide is commercial writing advice, not legal or tax advice.",
      },
      { type: "h2", text: "Clause you can adapt" },
      {
        type: "quote",
        text: "All fees are quoted in [currency code]. Amounts are exclusive of any VAT, GST or sales tax, which will be shown on the invoice where applicable. The client is responsible for any bank or currency-conversion charge at the sending side. Third-party costs not listed in this proposal require written approval before they are purchased. This proposal is valid for [30] days and is subject to our standard terms of engagement.",
      },
      { type: "h2", text: "Checklist before you send" },
      {
        type: "list",
        items: [
          "The currency code appears in the price table and in the payment section.",
          "The tax note fits the client's country and says whether the fee includes tax.",
          "The deposit, milestones and transfer-fee rule are written down.",
          "The timeline names the client's city or time zone.",
          "Translation, localisation and extra-language versions are included or excluded by name.",
          "The valid-until date is short enough to protect you from exchange-rate moves.",
          "The health check shows no missing scope or payment terms.",
        ],
      },
      {
        type: "callout",
        title: "Local pages for eight markets",
        text: "The country guides cover the US, UK, Canada, Australia, Ireland, Singapore, New Zealand and the UAE, with currency notes and example price ranges. Build the proposal here, then add the local note.",
      },
      { type: "h2", text: "Frequently asked" },
      { type: "h3", text: "Can I use one template for every country?" },
      {
        type: "p",
        text: "Yes for the structure. Change the currency, tax note, payment terms, validity window and any working-day details. The counted scope and change-request rule can stay the same.",
      },
      { type: "h3", text: "Who should pay the bank fee?" },
      {
        type: "p",
        text: "There is no rule. Pick the version that keeps your fee whole: the client pays sending fees and you cover your own receiving fee, or the fee is split. Write it down so the invoice does not surprise either side.",
      },
      { type: "h3", text: "Do I need a company in the client's country?" },
      {
        type: "p",
        text: "Often no, but it depends on the service, the client's procurement rules and tax. Some clients can only pay a local entity or need a local tax registration. Ask before you spend time on the proposal.",
      },
    ],
    related: ["proposal-software-guide", "change-request-process", "freelance-pricing"],
  },
  {
    slug: "change-request-process",
    title: "How to write a change request (template and email script)",
    seoTitle: "How to write a change request",
    description:
      "Turn an out-of-scope request into a paid decision. Includes a six-field change request, an email script, a reusable clause and a simple tracking method.",
    category: "Client management",
    readingTime: "8 min",
    updated: "2026-12-15",
    author: "ScopePilot editorial",
    intro:
      "The moment a client asks for something outside the scope is not the moment to argue about the scope. It is the moment to use the process you already agreed. A change request is that process in one page: what changed, what it costs, what it does to the date and what happens next.",
    blocks: [
      { type: "h2", text: "What a change request is" },
      {
        type: "p",
        text: "A change request is a short written record of new work that sits outside the included scope. It lets you say yes to the request without giving away the work. It is not a punishment for the client and it is not a contract for a new project. It is a normal step in a project that changes.",
      },
      { type: "h2", text: "Change request or revision?" },
      {
        type: "list",
        items: [
          "A revision improves work you already agreed to deliver. It sits inside the revision rounds in your proposal.",
          "A change request adds work that was not in the included list: a new page, a new channel, a new cut, a new language, a new feature or a new market.",
          "A change of direction after sign-off can be a change request even if the new text looks similar, because it replaces work you already completed.",
          "If you are not sure which one it is, check the included list. If the item is not there, it is a change.",
        ],
      },
      { type: "h2", text: "The six fields every change request needs" },
      {
        type: "list",
        items: [
          "Request: what the client asked for, in one or two plain sentences.",
          "Reason: why it sits outside the current scope. Point to the included or excluded list.",
          "Effort: the hours or the deliverable unit, such as one extra page or one extra round.",
          "Price: the amount and the currency, plus any third-party cost.",
          "Impact: the new delivery date and what moves because of it.",
          "Decision: a date by which you need a yes or no, and what happens if the request is declined.",
        ],
      },
      { type: "h2", text: "A short change request template" },
      {
        type: "quote",
        text: "Change request CR-001\nProject: Marketing website redesign\nRequested by: [name] on [date]\n\nWhat changed: Add a landing page for the spring campaign, with its own hero, form and thank-you page.\nWhy it is outside the scope: The agreed scope lists six pages and does not include campaign landing pages.\nEffort: 8 design and build hours, including one round of revisions.\nPrice: $650 USD. No third-party costs.\nSchedule impact: Delivery moves from [date] to [date] if approved by [date].\nIf declined: The request stays out of this project and can be quoted separately after launch.\n\nTo approve, reply 'Approved CR-001' by [date].",
      },
      { type: "h2", text: "The email that sends it" },
      {
        type: "quote",
        text: "Subject: Quick decision on the extra landing page\n\nHi [Client name],\n\nThanks for the note about the campaign landing page. That page is not part of the six pages we agreed, so I have put the extra work into a short change request: one landing page with a hero, form and thank-you page, $650, and it moves launch by three business days if approved by Thursday.\n\nIf it is useful for the campaign, reply 'Approved' and I will add it to the schedule. If not, we will keep the current plan and look at it after launch.\n\n[Your name]",
      },
      { type: "h2", text: "What to do when the client says no" },
      {
        type: "list",
        items: [
          "Thank them and confirm the item is out of scope. No sulking and no slow-walking the rest of the project.",
          "Offer to put it on a phase-two list with an estimate, so the idea is not lost.",
          "If they want the price to fit, trade scope: remove a different item for the same amount.",
          "Keep the declined request in the project record. If it returns later, you already have the price and the reason.",
        ],
      },
      { type: "h2", text: "Keep a simple log" },
      {
        type: "p",
        text: "Number each request (CR-001, CR-002), note the date, status and amount, and add approved work to the next invoice. A small log takes a minute and settles any later question about what was approved. If you use an accounting tool, put the change request number in the invoice line.",
      },
      { type: "h2", text: "When to skip the paperwork" },
      {
        type: "p",
        text: "A two-minute tweak can cost more to document than to do. Use judgement and goodwill for the smallest things. Still write down what you did and count how often it happens. If small favours arrive every week, they are not small; they are a missing scope item. Add them to your standard list for the next client.",
      },
      {
        type: "callout",
        title: "Put the process in the document",
        text: "ScopePilot templates already include a change-request section and a revision limit. Edit the wording once, then reuse it on every proposal.",
      },
      { type: "h2", text: "Frequently asked" },
      { type: "h3", text: "Can I charge for a change request?" },
      {
        type: "p",
        text: "Yes, if the work is outside the agreed scope and your terms allow it. The price should be clear before you start, not a surprise on the final invoice.",
      },
      { type: "h3", text: "What if the client refuses to pay for extra work?" },
      {
        type: "p",
        text: "Then the extra work does not start. Confirm in writing that the original scope continues and the new item is parked. If the client insists, point back to the scope list and the price, not to their intent.",
      },
      { type: "h3", text: "How fast should I reply?" },
      {
        type: "p",
        text: "Acknowledge the request the same day if you can, even if the price takes another day. Silence feels like a refusal. A short 'I have it and will send the cost and date impact tomorrow' keeps the relationship calm.",
      },
    ],
    related: ["scope-creep", "international-proposals", "proposal-checklist"],
  },
  {
    slug: "fixed-vs-hourly-pricing",
    title: "Fixed price vs hourly: how to choose for client work",
    seoTitle: "Fixed price vs hourly: how to choose",
    description:
      "Compare fixed, hourly, milestone and value pricing for freelance projects. See when each works, how to check the effective rate and how to present the choice.",
    category: "Freelance pricing",
    readingTime: "9 min",
    updated: "2026-12-15",
    author: "ScopePilot editorial",
    intro:
      "The pricing model decides who carries the risk of a wrong estimate. Fixed price puts that risk on you. Hourly puts it on the client. Milestone pricing shares it phase by phase. None is always right. The scope decides.",
    blocks: [
      { type: "h2", text: "The short answer" },
      {
        type: "p",
        text: "Use a fixed price when the scope is clear and you can estimate the hours with confidence. Use hourly when the work is open-ended, such as consulting, maintenance or an ongoing support queue. Use milestone or phase pricing when the project is long and each phase has a clear output. Value-based pricing can work when the result has a measurable value to the client and you can defend that link without inventing numbers.",
      },
      { type: "h2", text: "Fixed price" },
      { type: "h3", text: "When it works" },
      {
        type: "list",
        items: [
          "The deliverables are countable and the revision limit is set.",
          "You have delivered similar work before and know your hours.",
          "The client needs to approve a single number.",
          "The scope list is strong enough to handle a change request.",
        ],
      },
      { type: "h3", text: "Risks to manage" },
      {
        type: "list",
        items: [
          "Every extra hour comes out of your margin. Check the effective hourly rate before you send.",
          "A vague scope becomes an open-ended job. Count the deliverables and write the exclusions.",
          "A surprising change request can feel like a price rise. Explain the process in the proposal.",
        ],
      },
      { type: "h2", text: "Hourly" },
      { type: "h3", text: "When it works" },
      {
        type: "list",
        items: [
          "The client does not know what they need yet and wants to explore.",
          "The work is a retainer with a flexible queue of tasks.",
          "The client needs an adviser for a few hours a month, not a finished project.",
          "You can show a timesheet or a clear record of hours.",
        ],
      },
      { type: "h3", text: "Risks to manage" },
      {
        type: "list",
        items: [
          "The client carries the cost of your slow week. That can make them watch the clock.",
          "If you get faster, your income falls unless you raise the rate.",
          "Scope creep still exists: unpaid client calls, revisions and admin can sit outside the billable hours.",
          "Set a cap or a budget alert so the client is not surprised by the invoice.",
        ],
      },
      { type: "h2", text: "A third option: milestone pricing" },
      {
        type: "p",
        text: "Milestone pricing turns one large fixed fee into a series of smaller fixed fees tied to phases: discovery, design, build and launch. It keeps the approval simple while limiting your risk to one phase at a time. If discovery shows the scope has changed, you can re-price the next phase before it starts. This is often the best fit for website, brand and software projects.",
      },
      { type: "h2", text: "Run the effective-rate check" },
      {
        type: "p",
        text: "Whatever model you use, check the number against your hours. Divide the fee by the honest hour estimate. A $4,000 project that takes 60 hours earns $66.67 per hour before costs. If your floor is $85, the project loses money. That does not mean the client is bad. It means the scope, the price or the estimate must change.",
      },
      {
        type: "p",
        text: "Use the free pricing calculator to see the effective rate, the deposit and a milestone split. The tax field is only an estimate based on the rate you enter; it does not apply your local rules.",
      },
      { type: "h2", text: "Five questions before you quote" },
      {
        type: "list",
        items: [
          "Can I list every deliverable and put a count on it?",
          "How many hours did a similar project really take, including admin and revisions?",
          "How many revision rounds are included, and what does the next one cost?",
          "Who carries the risk if the client changes the plan after sign-off?",
          "What is my floor rate, and does this fee clear it?",
        ],
      },
      { type: "h2", text: "How to present the model to the client" },
      {
        type: "p",
        text: "Do not ask the client to choose between a pricing model; that is your job. Choose the model that fits, then give them a clear document. If you want to offer options, make them three scopes at three fixed prices: a core option, a reduced option and an expanded option. Each option changes deliverables, not just the number.",
      },
      {
        type: "callout",
        title: "Price the next project first",
        text: "Use the pricing calculator, then open a template and put the same number into a proposal with scope, milestones and revision limits.",
      },
      { type: "h2", text: "Frequently asked" },
      { type: "h3", text: "Can I mix fixed and hourly?" },
      {
        type: "p",
        text: "Yes. A common mix is a fixed price for the defined build and an hourly rate for extra changes, consulting calls or support after launch. Put both rates in the proposal so the extra work has a clear price.",
      },
      { type: "h3", text: "Should I show my hours to the client?" },
      {
        type: "p",
        text: "Show the deliverables and the price. Keep the internal hours and effective rate for yourself. If the client asks for a breakdown, explain what the fee covers rather than defending every hour.",
      },
      { type: "h3", text: "How should I price revisions?" },
      {
        type: "p",
        text: "Include a stated number of rounds and put a price on an extra round. Price a round as a block, not per comment. That keeps the process simple and makes the boundary visible.",
      },
    ],
    related: ["freelance-pricing", "web-design-pricing-guide", "video-editing-pricing-guide"],
  },
  {
    slug: "proposal-follow-up",
    title: "Proposal follow-up: five emails that do not sound pushy",
    seoTitle: "Proposal follow-up emails that work",
    description:
      "A simple follow-up schedule and five short email scripts to send after a proposal. Includes what to do before you send, and how to handle a yes or a no.",
    category: "Sales follow-up",
    readingTime: "7 min",
    updated: "2026-12-15",
    author: "ScopePilot editorial",
    intro:
      "A proposal rarely gets a yes from one email. It gets a yes after the client has read it, compared it and found time to reply. Your follow-up is not a chase. It is a small piece of help that keeps the decision moving.",
    blocks: [
      { type: "h2", text: "Before you send" },
      {
        type: "p",
        text: "Most follow-up problems start in the first email. If the proposal arrives with no summary and no ask, the client has to do the work. Make the first message easy to answer.",
      },
      {
        type: "list",
        items: [
          "Attach the PDF and write a three-line summary in the email: the outcome, the total and the timeframe.",
          "Give one next step, such as 'Reply to confirm and I will send the agreement'.",
          "Put a validity date in the proposal and mention it once.",
          "Ask if they have any questions, and offer a 15-minute call if they need one.",
          "Send it at a time when the client is likely to read it. Avoid a Friday afternoon if you can.",
        ],
      },
      { type: "h2", text: "When to follow up" },
      {
        type: "p",
        text: "There is no universal number of days. Agree a decision date on the call if you can. If there is no agreed date, use a simple policy of your own: first follow-up after two business days, a second after five, a third after ten, then one final note when the validity date arrives. Do not send every day. A predictable rhythm is easier for the client to answer.",
      },
      { type: "h2", text: "The five emails" },
      { type: "h3", text: "1. The short nudge, two business days later" },
      {
        type: "quote",
        text: "Subject: Quick check on the website proposal\n\nHi [Client name],\n\nJust checking that the proposal reached you and that the scope and price make sense. If it is easier, reply with a time and I will walk you through the three main decisions in 15 minutes.\n\n[Your name]",
      },
      { type: "h3", text: "2. The helpful question, day five" },
      {
        type: "quote",
        text: "Subject: Any questions on the proposal?\n\nHi [Client name],\n\nI know a proposal is one more thing to review. Is there a section that needs a clearer explanation: the scope, the timeline or the price?\n\nIf it helps, I can send a shorter version for the person who signs off.\n\n[Your name]",
      },
      { type: "h3", text: "3. The scope question, day ten" },
      {
        type: "quote",
        text: "Subject: Is the scope still the right fit?\n\nHi [Client name],\n\nI have not heard back, so I want to make sure I am not holding time for the wrong version of the project. Has anything changed in the scope or the timing?\n\nIf the budget is the issue, I can show a smaller version with fewer pages and a shorter timeline.\n\n[Your name]",
      },
      { type: "h3", text: "4. The validity note" },
      {
        type: "quote",
        text: "Subject: The proposal is valid until Friday\n\nHi [Client name],\n\nThe proposal I sent on [date] is valid until [date]. If you would like to go ahead, reply to confirm and I will send the agreement and the first invoice.\n\nIf the timing is not right, tell me and I will close the file for now.\n\n[Your name]",
      },
      { type: "h3", text: "5. The polite close, after the validity date" },
      {
        type: "quote",
        text: "Subject: Closing the loop on the proposal\n\nHi [Client name],\n\nI am closing the proposal for now because the validity date has passed. If the project comes back later, reply here and I will check my availability and update the price.\n\nThanks for considering the work.\n\n[Your name]",
      },
      { type: "h2", text: "If the answer is yes" },
      {
        type: "p",
        text: "Reply within one business day with the next step: the agreement, the deposit invoice and the kickoff date. Do not make the client chase you after they have said yes. A quick, calm handover is part of the sale.",
      },
      { type: "h2", text: "If the answer is no" },
      {
        type: "p",
        text: "Ask one short question: 'What was the main reason?' Price, scope, timing and a change in priorities lead to different next steps. Thank them, keep the door open and record the reason. If the reason is price, ask whether a smaller scope would fit. If it is timing, ask when to check back.",
      },
      { type: "h2", text: "Keep each email short" },
      {
        type: "list",
        items: [
          "One ask per email. Two questions split the answer.",
          "No guilt and no made-up deadlines. Use the validity date you already set.",
          "Write in the client's language and time zone.",
          "If you promised to call, call. A missed follow-up is worse than no follow-up.",
        ],
      },
      {
        type: "callout",
        title: "Build the proposal first",
        text: "A clear document makes every follow-up easier. Open a template, set the scope and price, then write the email from the summary you already have.",
      },
      { type: "h2", text: "Frequently asked" },
      { type: "h3", text: "How many follow-ups are too many?" },
      {
        type: "p",
        text: "More than one email a day is too many. Three or four touches over two to three weeks, with a clear close at the end, is a respectful rhythm. If the client asks for space, give it and agree a date to reconnect.",
      },
      { type: "h3", text: "Should I resend the proposal?" },
      {
        type: "p",
        text: "Attach it again only if the client says they cannot find it. In most follow-ups, reply in the same thread with the summary and the ask. Do not make the client open the file again to answer a simple question.",
      },
      { type: "h3", text: "What if the client goes quiet after saying yes?" },
      {
        type: "p",
        text: "Send the kickoff steps in one message: what you need, when you need it and what happens next. A yes without a deposit or kickoff date is not a booked project yet.",
      },
    ],
    related: ["proposal-checklist", "fixed-vs-hourly-pricing", "proposal-software-guide"],
  },
  {
    slug: "web-design-pricing-guide",
    title: "How to price a website project: a scope-first guide",
    seoTitle: "How to price a website project",
    description:
      "Price a website from scope and hours, not page rates: cost drivers, a worked example, extras and selling a care plan.",
    category: "Web design",
    readingTime: "10 min",
    updated: "2026-12-15",
    author: "ScopePilot editorial",
    intro:
      "You cannot price a website from a page count alone. Two six-page sites can differ by weeks of work: one uses a theme and a clear content plan, the other needs custom templates, copy, integrations and an accessibility pass. Start with scope, then let the hours and the risk set the price.",
    blocks: [
      { type: "h2", text: "Why page count is not enough" },
      {
        type: "p",
        text: "Page count is still useful, because it limits how much content and layout work is included. It is not a price list. A home page, a service page and a blog post are not the same job. Price the unique layouts, the content, the build and the launch work behind each page.",
      },
      { type: "h2", text: "List the cost drivers before you quote" },
      {
        type: "list",
        items: [
          "Unique page layouts. Six pages built from three templates take fewer hours than six custom layouts.",
          "Design system. A small set of components is faster to build and easier to reuse than a page-by-page design.",
          "Copywriting and content. Client-supplied copy is cheaper but may arrive late. Writing or editing it is a separate service.",
          "Imagery. Stock selection, image editing, photography and licensing all take time.",
          "Interaction and animation. Each moving part needs design, build, testing and a reduced-motion version.",
          "CMS and editing. A simple blog or job list is not the same as a multi-author review workflow.",
          "Integrations. Forms, booking, payments, CRM, analytics and email tools each add setup and testing.",
          "Accessibility and performance. Keyboard checks, contrast, responsive testing and speed work take real hours.",
          "Revisions. The number of rounds and the number of people giving notes changes the time.",
          "Launch and training. Redirects, DNS, Search Console, a handover call and written guidance.",
          "Care after launch. Updates, backups and content changes belong in a separate plan.",
        ],
      },
      { type: "h2", text: "Build the price from phases" },
      {
        type: "p",
        text: "Estimate hours by phase instead of guessing one total. A simple breakdown is discovery and content planning, design, build, migration or content entry, testing and launch, and project admin. Add a contingency for feedback and unknowns: 10 to 20 percent is common for defined work, more when the content or integrations are unclear. Then multiply by your rate or set a fixed fee at the same level.",
      },
      {
        type: "p",
        text: "Finally divide the fee by the estimated hours. If the result is below the rate you need to run your business, change the scope or the price. Do not tell yourself the project will be faster than the last five just because the client is nice.",
      },
      { type: "h2", text: "A worked example, not an average" },
      {
        type: "p",
        text: "Example only: a six-page marketing site with five unique layouts, client-supplied copy, one contact form, basic analytics and two revision rounds. Estimate 80 hours: 10 discovery and planning, 20 design, 30 build, 10 content entry, 5 testing, 5 launch and admin. Multiply 80 hours by a target rate of $85 for $6,800. Add 12 percent contingency, about $816, to get $7,616. Quote $7,600. If the work takes 80 hours, the effective rate is $95 per hour; if it takes 90, it is $84.44. Now decide whether the scope or the price needs to move.",
      },
      {
        type: "p",
        text: "There is no universal website price. Your rate depends on your costs, market, experience and the value the site creates. The worked example is a structure, not a recommendation to charge those numbers.",
      },
      { type: "h2", text: "Price the extras before they arrive" },
      {
        type: "list",
        items: [
          "Extra page or new layout: one design and build price, with the number of rounds stated.",
          "Extra revision round: a fixed amount, quoted before the round starts.",
          "Copywriting: a per-page or per-word fee, with the number of drafts included.",
          "Migration: a block of pages, plus a separate hourly rate for cleanup.",
          "Rush work: a percentage or fixed fee for a shortened timeline. If you cannot move the date, do not take the rush.",
          "Care plan: a monthly fee with a set number of hours or tasks, a response time and a notice period.",
        ],
      },
      { type: "h2", text: "Do not hide the care plan in the build" },
      {
        type: "p",
        text: "A website needs updates, backups, plugin or dependency checks and small content changes. Those tasks repeat every month, so they need a monthly scope. Name what is included, how many hours or tasks are covered, the response time and how either side can end the plan. Keep the build proposal separate so the launch price is not confused with the care fee.",
      },
      { type: "h2", text: "Three mistakes that cost the most" },
      {
        type: "list",
        items: [
          "Quoting before you have the page list and the content owner.",
          "Offering unlimited revisions to sound easy to work with.",
          "Leaving hosting, plugins, stock and copywriting in a vague 'included' bucket.",
        ],
      },
      {
        type: "callout",
        title: "Turn the estimate into a proposal",
        text: "Open the Website Design or WordPress template, add your page list, revision limit and price, then run the health check before you send.",
      },
      { type: "h2", text: "Frequently asked" },
      { type: "h3", text: "Should I price by the page?" },
      {
        type: "p",
        text: "You can show line items per page or per page type. Just make sure the underlying price comes from the hours and the complexity, not from a single page rate you copied from someone else.",
      },
      { type: "h3", text: "How much should I charge for a website?" },
      {
        type: "p",
        text: "Start from your floor rate and the honest hours for this scope. A six-page site with custom design and integrations is a different project from a six-page theme setup. The scope, not the page count, sets the range.",
      },
      { type: "h3", text: "How do I handle content the client supplies late?" },
      {
        type: "p",
        text: "Name the content due date and say that the timeline moves if content arrives late. Offer a content-writing add-on with its own price so the client has a choice.",
      },
    ],
    related: ["freelance-pricing", "fixed-vs-hourly-pricing", "proposal-checklist"],
  },
  {
    slug: "video-editing-pricing-guide",
    title: "How to price video editing: runtime, cuts and revisions",
    seoTitle: "How to price video editing",
    description:
      "Choose a pricing unit for video editing, list the real cost drivers and use a worked example to build a quote covering footage, revisions, exports and licences.",
    category: "Video",
    readingTime: "9 min",
    updated: "2026-12-15",
    author: "ScopePilot editorial",
    intro:
      "Video editing looks countable until the notes arrive. Three 60-second cuts can turn into six versions, a new hook and an extra round from a second stakeholder. Price the output, the footage and the rounds in the same document.",
    blocks: [
      { type: "h2", text: "Pick the unit the client understands" },
      {
        type: "p",
        text: "There are four common ways to price an edit. Each works when the unit matches the work and the client can compare it.",
      },
      { type: "h3", text: "Project or per cut" },
      {
        type: "p",
        text: "A fixed price for a defined deliverable, such as three launch videos of 60 seconds with two rounds each. This is the easiest proposal for a client to approve and the easiest for you to protect with a change request.",
      },
      { type: "h3", text: "Per finished minute" },
      {
        type: "p",
        text: "Useful for recurring content with a stable format, such as a weekly explainer. The risk is simple: a highly produced one-minute edit can take longer than a plain three-minute edit. State the assumed footage ratio, the graphics level and the included rounds so the rate is fair on both sides.",
      },
      { type: "h3", text: "Day rate" },
      {
        type: "p",
        text: "A day rate works when the footage or the brief is unpredictable, or when the client needs your time in a live session. Define what a day means: for example, eight working hours, one round of notes and a clear overtime rate. Deliverables can be priced separately above the day rate.",
      },
      { type: "h3", text: "Monthly retainer" },
      {
        type: "p",
        text: "For regular content, a retainer prices a monthly output: for example, four short videos, captions and thumbnails. It works when the volume is predictable. It fails when the client treats the monthly fee as unlimited production.",
      },
      { type: "h2", text: "List what drives the hours" },
      {
        type: "list",
        items: [
          "Footage volume and quality. Six hours of unscripted footage is a different job from a 20-minute scripted recording.",
          "Runtime. Longer cuts mean more reviewing, pacing, sound work and exports.",
          "Story and script. Building a story from notes or raw footage takes longer than cutting to a supplied script.",
          "Motion graphics. Lower thirds are quick; animated data, maps and custom titles are not.",
          "Colour and audio. A basic correction and level mix is not the same as audio repair or a full grade.",
          "Captions and subtitles. Burned-in captions, sidecar files and translations each add time.",
          "Export versions. Platform cuts, vertical versions, square versions, clean versions.",
          "Revisions. The number of rounds, the number of approvers and how consolidated the notes are.",
          "Licensing and administration. Music, stock footage, usage rights, invoicing and project management.",
        ],
      },
      { type: "h2", text: "A worked example, not an average" },
      {
        type: "p",
        text: "Example only: three 60-second launch videos from six hours of supplied footage, with simple lower thirds, captions, two revision rounds and three platform exports per video. Estimate 14 hours per video for assembly, polish, captions, exports and notes: 42 hours. At a target rate of $70 per hour, the fee is $2,940. Add 10 percent contingency, about $294, for footage surprises, to get $3,234. Quote $3,200. If each video takes 15 hours instead of 14, the effective rate is about $71.11; if one takes 20 hours, it falls to about $64. Check the result against your floor rate before you send.",
      },
      {
        type: "p",
        text: "These numbers are a worked example, not a market average. Your rate should reflect your costs, speed, market and the value of the videos to the client.",
      },
      { type: "h2", text: "Price the extras before they arrive" },
      {
        type: "list",
        items: [
          "Extra cutdown or vertical export: a fixed price per version.",
          "Extra revision round: a fixed amount per video or per project, quoted before the round starts.",
          "Extra footage or reshoot: a new estimate, not an absorbed cost.",
          "Rush delivery: a stated percentage or fixed fee, and only if you can move other work.",
          "Licensed music or stock: pass through the cost, or state that the client buys the licence.",
          "Paid-media or broadcast usage beyond the included period: a separate licence fee.",
        ],
      },
      { type: "h2", text: "Write quote lines that prevent disputes" },
      {
        type: "list",
        items: [
          "Name the runtime and the number of cuts or versions.",
          "State the assumed footage volume and the extra rate per hour beyond it.",
          "Name who gives notes and how many rounds are included.",
          "List the exact exports and caption formats.",
          "Say who supplies and pays for music, stock and fonts.",
          "Say how long project files are archived and what it costs to reopen them.",
        ],
      },
      { type: "h2", text: "When to add a day rate or daily cap" },
      {
        type: "p",
        text: "If the client cannot describe the footage, or wants you to explore a new format, offer a discovery day or a capped block of hours at your day rate. Set the deliverable for that day: a rough cut, a style frame or a decision. Then price the production from the result. This stops an open-ended experiment from becoming a fixed-price project.",
      },
      {
        type: "callout",
        title: "Build a video proposal",
        text: "The Video Editing template starts with runtime, exports, revision rounds, client-supplied assets and exclusions. Edit the counts to match your quote.",
      },
      { type: "h2", text: "Frequently asked" },
      { type: "h3", text: "Should I price video editing per hour or per project?" },
      {
        type: "p",
        text: "Per project when the outputs are clear and you know your hours. Per hour or per day when the footage or the brief is uncertain. A small discovery block can make a fixed project price safer.",
      },
      { type: "h3", text: "How many revision rounds should I include?" },
      {
        type: "p",
        text: "Two rounds per video is a common starting point for a defined cut. Define a round as one consolidated set of notes from one named approver, then price the next round before it starts.",
      },
      { type: "h3", text: "How do I handle extra vertical versions?" },
      {
        type: "p",
        text: "A vertical cut is a new edit, not an export setting. List the versions included by format and count. Quote extra versions as a change request or offer a pre-priced pack of cutdowns.",
      },
    ],
    related: ["freelance-pricing", "fixed-vs-hourly-pricing", "proposal-checklist"],
  },
  {
    slug: "scope-of-work-examples",
    title: "Scope of work examples: three counted scopes you can copy",
    seoTitle: "Scope of work examples: 3 worked samples to copy",
    description:
      "Three worked scope-of-work examples for freelancers — website, branding and video editing — with counted deliverables, exclusions and the out-of-scope clause written out.",
    category: "Scope writing",
    readingTime: "7 min",
    updated: "2026-12-31",
    author: "ScopePilot editorial",
    intro:
      "A scope of work is easier to judge from an example than from advice. Below are three counted scopes — a small website, a logo package and a monthly video batch — written the way a client can check them line by line. Copy the structure, replace every item with your own work, and keep the exclusions: they are the part that protects you.",
    blocks: [
      { type: "h2", text: "What every counted scope contains" },
      {
        type: "p",
        text: "A scope statement that holds up in a disagreement has six parts. It names the project in one line. It lists what is included as items you can count. It lists what is excluded in the same plain language. It states the revision rounds and what an extra round costs. It names what the client must supply and by when. And it says what happens when the client asks for something new. Miss any part and the client fills the gap with assumptions.",
      },
      {
        type: "list",
        items: [
          "A one-line title: the project, the client, the outcome.",
          "Deliverables as counted nouns: pages, logos, cuts, rounds, files.",
          "Exclusions written before the client asks for them.",
          "Revision rounds included, and the price of one more.",
          "Client-supplied inputs: assets, logins, approvals, deadlines.",
          "A change-request path for anything outside the list.",
        ],
      },
      { type: "h2", text: "Three worked examples" },
      { type: "h3", text: "Example 1 — Website for a local bakery" },
      {
        type: "p",
        text: "“Website with online ordering for a two-location bakery. Five pages (home, menu, about, catering, contact), menu page built from your photos and price list, ordering cart connected to your existing payment account, contact form to your inbox, and a one-hour handover call recorded for your team.”",
      },
      {
        type: "list",
        items: [
          "Included: 5 designed pages, menu uploaded with photos you supply, ordering cart setup (one payment method), contact form, basic on-page titles, handover call.",
          "Not included: food photography, writing menu descriptions, delivery-driver staffing, app development, search ads.",
          "Revisions: two rounds on the design, one round of text corrections after launch.",
          "You supply before kickoff: logo files, menu prices, photos, payment account access.",
        ],
      },
      {
        type: "p",
        text: "Notice what the exclusions do. Photography and copywriting are the two requests that arrive mid-project as “while you are in there”. Naming them here turns that conversation into a priced change instead of a favour.",
      },
      { type: "h3", text: "Example 2 — Logo and brand basics for a new studio" },
      {
        type: "p",
        text: "“Identity starter package: one primary logo with monochrome and reversed versions, a one-page brand sheet (colours, fonts, clear space), and web-ready files in PNG and SVG.”",
      },
      {
        type: "list",
        items: [
          "Included: two initial directions, one chosen direction developed, one-page brand sheet, final files (AI source, SVG, PNG), two revision rounds on the chosen direction.",
          "Not included: full brand guidelines document, naming and trademark search, stationery or social templates, website design.",
          "Directions beyond the two included are charged per additional concept.",
          "You supply before kickoff: business name confirmed, any existing colours or references you want used or avoided.",
        ],
      },
      {
        type: "p",
        text: "The expensive sentence in this scope is “directions beyond the two included are charged per additional concept.” Logo work explodes when “just one more idea” is free. Price the extra concept before the client discovers it is free.",
      },
      { type: "h3", text: "Example 3 — Monthly short-form video editing" },
      {
        type: "p",
        text: "“Monthly batch of six short-form edits from footage you shoot: captions burned in, your intro/outro applied, one vertical and one square export per video, delivered every Friday.”",
      },
      {
        type: "list",
        items: [
          "Included: 6 edited videos per month, captions, branded intro/outro, 2 exports per video, one consolidated revision round per video.",
          "Not included: filming, voiceover recording, posting or scheduling, thumbnail design, extra versions beyond the two exports.",
          "Footage arrives by Wednesday 18:00 for Friday delivery; late footage moves to the next week.",
          "Unused edits do not roll over; pauses require 7 days notice.",
        ],
      },
      {
        type: "p",
        text: "Retainer scopes fail on timing, not talent. The Wednesday cut-off and the no-rollover line are what stop six “quick” edits becoming fifteen.",
      },
      { type: "h2", text: "The out-of-scope clause, in plain words" },
      {
        type: "quote",
        text: "“Anything not listed under Included is out of scope. If you would like it added, it is priced as a change request before work starts. The list above is the agreement; new requests do not silently join it.”",
      },
      {
        type: "p",
        text: "Keep the clause short enough to fit in the scope section and plain enough to point at in a message. Clients accept it when it is in the first document they sign. Clients resist it when it appears for the first time mid-project.",
      },
      { type: "h2", text: "Write yours in 10 minutes" },
      {
        type: "list",
        items: [
          "Write the title line: project, client, outcome.",
          "List deliverables until every item is a noun you can count. Stop at the number you can defend.",
          "Write the exclusions list from your last project — start with whatever the client assumed was free.",
          "Add rounds, your inputs deadline, and the change path.",
          "Read it aloud. Any item you cannot explain in five seconds is not ready to send.",
        ],
      },
      {
        type: "callout",
        title: "Start from an example, not a blank page",
        text: "Turn your list into a written scope statement with the free scope generator, then paste it into a proposal template. The output is editable before you copy it.",
      },
    ],
    related: ["scope-creep", "proposal-checklist"],
  },

  {
    slug: "statement-of-work-template",
    title: "Statement of work template: the one-page SOW",
    seoTitle: "Statement of work (SOW) template for freelancers",
    description:
      "A practical statement of work template for freelancers: parties, objectives, counted deliverables, schedule, fees, assumptions, acceptance and signatures, with a filled example.",
    category: "Scope writing",
    readingTime: "8 min",
    updated: "2026-12-31",
    author: "ScopePilot editorial",
    intro:
      "A scope statement says what you will do. A statement of work (SOW) says who agreed it, what it costs, when it happens and how everyone knows it is finished. Attached to a proposal or contract, one page of SOW prevents most “that is not what I pictured” conversations. Below is the structure, a filled example, and the clauses that protect both sides.",
    blocks: [
      { type: "h2", text: "Scope statement vs statement of work" },
      {
        type: "p",
        text: "They are cousins, not twins. Your scope statement lives inside the proposal: title, deliverables, exclusions, revision rounds. The SOW is the signed record both parties point to later: it repeats the scope and adds parties, fees and schedule, acceptance criteria, assumptions and signatures. Write the scope first; the SOW formalises it. If you only send one document, use the SOW structure with the proposal attached.",
      },
      { type: "h2", text: "The nine parts of a usable SOW" },
      {
        type: "list",
        items: [
          "Parties and date — legal or trading names, contact emails, signing date. Initial every page if it prints.",
          "Objective — one or two sentences: the outcome the client is buying, in their words.",
          "Deliverables — counted nouns only: pages, cuts, concepts, rounds, files. No verbs without numbers.",
          "Schedule — start date, milestone dates, and the review window between each milestone.",
          "Fees and payment schedule — the total, the split by milestone, and what happens on late payment.",
          "Assumptions and client responsibilities — assets, access and approvals you need, with deadlines.",
          "Exclusions — the not-included list, mirroring the proposal word for word.",
          "Acceptance — how the client approves each deliverable, and the window to object.",
          "Change process and signatures — out-of-scope work is priced before it starts; both parties sign.",
        ],
      },
      { type: "h3", text: "Filled example (summary): website redesign SOW" },
      {
        type: "p",
        text: "Parties: Northwind Studio (client) and the freelancer named on the invoice. Objective: replace the current marketing site so visitors can book a call in under a minute. Deliverables: 5 redesigned pages, CMS handover, contact form, basic on-page titles. Schedule: kickoff 12 January, design approval by 30 January, launch 13 February. Fees: 40% on signing, 40% at design approval, 20% at launch — replace the percentages and dates with your own terms. Assumptions: the client supplies the copy draft, logo files and photography by kickoff, and gives feedback within 3 business days per round. Exclusions: copywriting, photography, hosting fees. Acceptance: each milestone is approved in writing (email counts) or is deemed accepted after 5 business days without objection.",
      },
      { type: "h2", text: "Terms that protect both sides" },
      {
        type: "list",
        items: [
          "Acceptance window: objections within an agreed number of business days, or the deliverable is accepted. Silence is a decision — write that down.",
          "Late feedback moves the schedule day-for-day. Say it in the schedule section, not in a later argument.",
          "Out-of-scope requests are priced as change requests before work starts, never absorbed as favours.",
          "Intellectual property transfers on final payment, not before. State it plainly.",
          "A support period defined in days (for example 14 days of defect fixes), kept separate from new work.",
        ],
      },
      { type: "h2", text: "Common SOW mistakes" },
      {
        type: "list",
        items: [
          "Deliverables written as verbs (“design the website”) instead of counted nouns (“5 page designs”).",
          "A fee with no payment schedule, or a schedule with no dates.",
          "No acceptance criteria, so “finished” becomes whatever the loudest opinion says.",
          "Exclusions missing because “the client knows” — they do not, and memory differs.",
          "Three unsigned versions floating around by email. One signed copy, stored where both sides can find it.",
        ],
      },
      {
        type: "callout",
        title: "Write the scope, then formalise it",
        text: "Draft the counted deliverables with the free scope generator, then build the full proposal around them with a template. The SOW is the last page you both sign, not the first thing you write.",
      },
    ],
    related: ["scope-of-work-examples", "proposal-checklist"],
  },

  {
    slug: "freelance-hourly-rate-guide",
    title: "How to calculate your freelance hourly rate",
    seoTitle: "How to calculate your freelance hourly rate",
    description:
      "The freelance hourly rate formula that holds up: billable hours, real costs, buffer, and the effective-rate check after discounts. With a worked example you can adapt.",
    category: "Pricing",
    readingTime: "8 min",
    updated: "2026-12-31",
    author: "ScopePilot editorial",
    intro:
      "Most freelancers set their rate by copying a number they saw online, then wonder why a full calendar still leaves them short. A rate that survives is built from four inputs: what you need to take home, what the business costs to run, how many hours you can actually bill, and a buffer for the weeks nobody pays you. This guide works through each one and shows the effective-rate check that catches bad discounts before you send them.",
    blocks: [
      { type: "h2", text: "Your rate is a replacement cost, not a wage" },
      {
        type: "p",
        text: "An employee salary hides a lot of employer-paid machinery: employer taxes, pension contributions, paid holiday and sick days, office and equipment, insurance, and the non-billable hours spent on sales, admin and invoicing. When you freelance, all of that moves onto your rate. Dividing a salary by 2,080 hours therefore understates the freelance number twice: once in the hours, once in the costs.",
      },
      { type: "h2", text: "The four inputs" },
      {
        type: "list",
        items: [
          "Target take-home pay, including the tax and pension you must fund yourself. Start from the life you need to pay for, not from last year's number.",
          "Business costs for a year: software, insurance, accounting, equipment replacement, workspace, business taxes and fees.",
          "Billable hours you can defend. A full-time year has about 2,080 working hours; holidays, sick days, admin, sales and learning come out first. Many freelancers bill 50–70% of the remainder — use your own last quarter if you have it.",
          "A buffer for unpaid revisions, late-paying clients and slow months. Ten to twenty percent is a common working range; the point is that the line exists, not the exact figure.",
        ],
      },
      { type: "h3", text: "Worked example (illustrative — replace every number)" },
      {
        type: "p",
        text: "Say the take-home target plus business costs come to 72,000 in your currency for the year. At 1,200 genuinely billable hours, the floor is 72,000 ÷ 1,200 = 60 per hour before any buffer. Add a 15% buffer and the working rate is about 69 — round to a number you can say out loud, such as 70. Check it against your market: if 70 is far above what your buyers pay, the answer is to change the offer, the niche or the costs, not to quietly halve the rate and burn out in six months. Run your own numbers in the pricing calculator and watch the effective rate move as you change hours.",
      },
      { type: "h2", text: "Check the effective rate on every quote" },
      {
        type: "p",
        text: "A quoted rate is not what you earn. Discounts, free revision rounds, unpaid meetings and scope added 'while you are in there' all divide the same invoice by more hours. For every fixed-price quote, divide the price (after any discount) by your honest hour estimate. If the effective rate falls below your floor, raise the price, cut the scope, or remove the discount — in that order. Absorbing the gap is the most expensive habit in freelancing.",
      },
      { type: "h2", text: "When the math says no" },
      {
        type: "list",
        items: [
          "Raise the rate by narrowing to buyers who feel the cost of the problem you solve. Rates follow value and scarcity, not effort.",
          "Cut billable-hour leakage: templates, checklists and fixed-scope packages turn repeated hours into repeatable products.",
          "Stop discounting below the floor. A discount that breaks the math is not generosity, it is a slow loan to the client.",
          "Re-run the numbers every quarter. Costs, tax and your target all move; a rate set once in 2024 is a guess by now.",
        ],
      },
      {
        type: "callout",
        title: "Run your numbers",
        text: "Open the free pricing calculator, enter your target, costs and realistic billable hours, and read the effective hourly rate for your next quote before you discount it.",
      },
    ],
    related: ["freelance-pricing", "fixed-vs-hourly-pricing"],
  },
  {
    slug: "client-onboarding-checklist",
    title: "Client onboarding checklist for freelancers",
    seoTitle: "Client onboarding checklist for freelancers",
    description:
      "A freelancer client onboarding checklist: signed scope and deposit, inputs with deadlines, kickoff agenda, communication cadence and feedback rules — before billable work starts.",
    category: "Client management",
    readingTime: "7 min",
    updated: "2026-12-31",
    author: "ScopePilot editorial",
    intro:
      "Most project problems are onboarding problems discovered late: access that never arrived, a decision maker who was never named, feedback from six people instead of one. A short onboarding checklist, run before billable work starts, prevents nearly all of them. This is the version to run with every new client, scaled to the size of the engagement.",
    blocks: [
      { type: "h2", text: "Before you start: the paperwork" },
      {
        type: "list",
        items: [
          "Signed proposal or statement of work with the counted deliverables and exclusions both sides agreed.",
          "Deposit paid or scheduled, with payment details confirmed in writing — not assumed.",
          "One named decision maker for approvals, with an email. Committees give feedback; one person gives decisions.",
          "Access list requested: accounts, files, logins and brand assets, each with an owner and a date.",
          "Start date and review windows written into the shared calendar, with your response times stated.",
        ],
      },
      { type: "h2", text: "The kickoff meeting agenda" },
      {
        type: "list",
        items: [
          "The goal, in the client's own words, and how success will be recognised at the end.",
          "A walkthrough of the deliverables list: what is in, what is out, and what a change request looks like.",
          "The timeline with review windows — and the rule that late feedback moves the dates.",
          "How feedback will be given: consolidated per round, through one channel, by the named decision maker.",
          "The next step and its date, before anyone leaves the call.",
        ],
      },
      { type: "h2", text: "Inputs with deadlines" },
      {
        type: "p",
        text: "The single most common cause of delay is client inputs arriving late or unusable. Convert the access list into dated inputs: asset, owner, deadline. Then state the consequence kindly and in advance — inputs after the deadline move the milestone, day for day. Clients rarely resent a rule they agreed to before it mattered.",
      },
      { type: "h2", text: "Communication cadence" },
      {
        type: "p",
        text: "Pick one channel for project talk and answer inside windows you can keep: for example same-day replies on working days, a short written update each Friday, and calls booked rather than dropped in. A predictable cadence removes most 'just checking in' emails — and most of the anxiety behind them.",
      },
      { type: "h2", text: "Feedback rules that keep projects moving" },
      {
        type: "list",
        items: [
          "One consolidated comment set per round, from the decision maker — not five parallel threads.",
          "Rounds counted against the proposal, with the price of an extra round known in advance.",
          "A feedback window in business days; silence after the window means the milestone is accepted, if you agreed that rule in the SOW.",
          "New requests are welcome — as change requests, priced before work starts, never absorbed as favours.",
        ],
      },
      {
        type: "callout",
        title: "Put it in the signed scope first",
        text: "Onboarding rules work when they are agreed in the statement of work, before pressure exists. Draft the counted scope, then formalise the terms both sides sign.",
      },
    ],
    related: ["statement-of-work-template", "proposal-checklist"],
  },
];
