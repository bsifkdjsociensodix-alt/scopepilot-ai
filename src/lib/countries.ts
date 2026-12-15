import type { Tone } from "@/lib/tones";

export type Country = {
  slug: string;
  name: string;
  shortName: string;
  region: string;
  currency: string;
  currencyCode: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  quickFacts: { label: string; value: string }[];
  /** Three local details that change how a proposal should be written. */
  localMoves: { tone: Tone; tag: string; title: string; body: string }[];
  documentChecklist: { title: string; body: string }[];
  /** Example numbers only. Every note on the page says so. */
  pricingExamples: { service: string; range: string; note: string }[];
  paymentNotes: string[];
  taxNote: string;
  contractNote: string;
  templateSlugs: string[];
  faqs: { q: string; a: string }[];
};

export const COUNTRIES: Country[] = [
  {
    slug: "united-states",
    name: "United States",
    shortName: "US",
    region: "North America",
    currency: "US Dollar (USD)",
    currencyCode: "USD",
    metaTitle: "Proposal software for US clients and studios",
    metaDescription:
      "Write proposals for US clients: quote in USD, state tax treatment, set deposit milestones, limit revisions and send a clear next step. Free templates, health check and local FAQ.",
    h1: "Proposals for US clients that answer the money questions first",
    lead:
      "US buyers often move fast and compare options in writing. A clear USD price, a named deposit, a short timeline and a written scope limit make your proposal easier to approve and harder to stretch.",
    quickFacts: [
      { label: "Currency", value: "USD ($)" },
      { label: "Tax", value: "State and local sales tax can vary. Check your position." },
      { label: "Payment", value: "Deposit plus milestone invoices is common" },
      { label: "Time zones", value: "Four main zones, from Eastern to Pacific" },
    ],
    localMoves: [
      {
        tone: "teal",
        tag: "Currency",
        title: "Quote in USD and say who pays the transfer fee",
        body:
          "A bare dollar sign is not enough when you work from another country. Write USD in the price table, state that the fee is in US dollars and say who covers bank, card or conversion charges. This stops a shortfall on the final invoice.",
      },
      {
        tone: "amber",
        tag: "Tax",
        title: "Keep tax and contractor details out of the headline price",
        body:
          "Sales tax on services varies by state and city. Some companies also ask US-based contractors for a W-9, or a W-8 form from contractors outside the US. Put tax treatment in a separate note below the total. Do not guess a rate inside the price table.",
      },
      {
        tone: "violet",
        tag: "Process",
        title: "Write for a reader who will forward the document",
        body:
          "Your contact may not be the person who signs. Add a one-paragraph summary at the top, put the total and timeline in the first screen, and give one clear next step. A colleague who reads only the first page should still understand the deal.",
      },
    ],
    documentChecklist: [
      {
        title: "One-page summary at the top",
        body: "The problem, the deliverable count, the total and the timeline. Short enough to paste into an email or a chat.",
      },
      {
        title: "A price in USD with tax treatment stated",
        body: "Show the subtotal and total. Say whether tax is included, added or not charged. Point to your tax note instead of hiding a rate.",
      },
      {
        title: "Deposit and milestone dates",
        body: "State the deposit, when it is due and which milestone releases the next payment. Tie each payment to a delivery, not to a feeling.",
      },
      {
        title: "Revision limit and the price of the next round",
        body: "Name the number of rounds, define one round as one consolidated set of notes and put a price on an extra round.",
      },
      {
        title: "Decision maker and feedback window",
        body: "Name who approves the work and how many business days they have. Late feedback moves the timeline; say so in writing.",
      },
    ],
    pricingExamples: [
      { service: "Marketing website, 5–6 pages", range: "$4,500–$12,000", note: "Example range. Depends on copy, custom design and integrations." },
      { service: "Brand identity package", range: "$2,500–$8,000", note: "Example range. Depends on directions, research and rollout files." },
      { service: "Monthly social content", range: "$1,500–$4,000", note: "Example monthly range. Depends on post count, design and reporting." },
    ],
    paymentNotes: [
      "A deposit of 30–50% is common for new clients and small projects. Set yours from your cash-flow needs.",
      "Net 15 or net 30 is common on larger invoices. Split the project into milestones so you are not waiting for the whole fee at the end.",
      "State whether card or transfer fees are included. A 3% processing fee on a $10,000 project is real money.",
      "An invoice date is not a payment date. Put the due date and the late-payment rule next to the amount.",
    ],
    taxNote:
      "US sales tax on digital and creative services varies by state and city. Some companies ask US-based contractors for a W-9, or a W-8 form from contractors outside the US. This is general information, not tax advice. Confirm your position with an accountant.",
    contractNote:
      "US contracts often use the law of the state named in the agreement. Check governing law, payment timing, IP ownership and termination terms before you sign the client's paper. This is general information, not legal advice.",
    templateSlugs: ["website-design-proposal", "video-editing-proposal", "seo-services-proposal"],
    faqs: [
      {
        q: "Should I show sales tax on a proposal for a US client?",
        a: "Say whether the price includes tax or not. Do not guess a state or city rate. Sales tax on services depends on your business, the client's location and the type of work. Ask an accountant before you add a tax line.",
      },
      {
        q: "Do US clients expect a W-9?",
        a: "Some companies do, especially larger ones. A W-9 is a US tax form for US-based contractors. If you are outside the US, a client may ask for a W-8 form instead. Send the form separately from the proposal and keep the price table simple.",
      },
      {
        q: "Is a 50% deposit normal for a US project?",
        a: "A 30–50% deposit is common for new clients and small projects. There is no single rule. Set the deposit from your cash-flow needs, then state the schedule in the proposal.",
      },
      {
        q: "How do I handle a procurement or vendor form?",
        a: "Keep the proposal commercial and attach compliance documents separately. If a procurement team sends its own contract, check that its scope, price and revision terms match your proposal before you sign.",
      },
    ],
  },
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    shortName: "UK",
    region: "Europe",
    currency: "British Pound (GBP)",
    currencyCode: "GBP",
    metaTitle: "Proposal software for UK clients and studios",
    metaDescription:
      "Write proposals for UK clients: quote in GBP, show VAT clearly, split deposits and milestones, and put revision limits in writing. Free templates, health check and local FAQ.",
    h1: "Proposals for UK clients with the fee and VAT made plain",
    lead:
      "UK buyers are used to a clear fee, a proper invoice and terms that say what happens next. A proposal in GBP with a clean price table, VAT status and a milestone schedule removes most of the back-and-forth before work starts.",
    quickFacts: [
      { label: "Currency", value: "GBP (£)" },
      { label: "Tax", value: "VAT may apply. Check your registration and the client's location." },
      { label: "Payment", value: "Bank transfer and milestone invoices" },
      { label: "Time zones", value: "GMT in winter, BST in summer" },
    ],
    localMoves: [
      {
        tone: "teal",
        tag: "VAT",
        title: "Say whether the fee includes VAT",
        body:
          "Put a single line under the total: VAT included, VAT added, or not VAT registered. UK clients need to know which number they will pay. If you are outside the UK, say how the reverse-charge or cross-border rule is handled on your invoice, with your accountant's help.",
      },
      {
        tone: "amber",
        tag: "Line items",
        title: "List third-party costs separately from your fee",
        body:
          "Stock licences, plugins, hosting, printing and travel are easier to approve when they sit on their own line. Say whether you buy them or the client does, and whether you add a handling fee.",
      },
      {
        tone: "violet",
        tag: "Payment",
        title: "Do not wait for the last invoice",
        body:
          "A 30-day invoice window is common on larger UK accounts. If the whole fee sits on one invoice at the end, that window is your problem too. Use a deposit and one or two milestone payments before the final handover.",
      },
    ],
    documentChecklist: [
      { title: "A fee in GBP with VAT status", body: "Show subtotal, VAT line or note, and total. Say if expenses are included." },
      { title: "Deposit and milestone schedule", body: "State the amount and due date for each payment. Tie each one to a named delivery." },
      { title: "Deliverables you can count", body: "Pages, cuts, rounds, concepts or posts. Avoid words like 'ongoing support' without a number." },
      { title: "Revision limit and extra-round price", body: "Define a round as one consolidated set of notes from one decision maker, then price the next round." },
      { title: "Clear acceptance step", body: "One sentence: reply to confirm and the first invoice is issued. Add a validity date." },
    ],
    pricingExamples: [
      { service: "Marketing website, 5–6 pages", range: "£3,500–£9,500", note: "Example range. Excludes VAT unless stated." },
      { service: "Brand identity package", range: "£2,000–£6,500", note: "Example range. Depends on directions and rollout files." },
      { service: "Monthly social content", range: "£1,200–£3,500", note: "Example monthly range. Excludes VAT and paid media." },
    ],
    paymentNotes: [
      "Bank transfer is the usual route for project work. Add your account name and a reference format to the invoice.",
      "A deposit before the kickoff call is common. For longer projects, add a payment at design sign-off and at launch.",
      "If the client asks for 30-day terms, keep the deposit outside those terms. Terms apply to the invoice, not to the start date.",
      "If you are not UK-based, state who pays the currency conversion and any receiving-bank charge.",
    ],
    taxNote:
      "VAT may apply to your services. Whether you charge it depends on your registration, the type of service and where the client is based. A valid VAT invoice may be needed for the client to reclaim it. This is general information, not tax advice. Confirm your position with an accountant.",
    contractNote:
      "UK contracts may be governed by English, Scottish or Northern Irish law. Check which law applies, along with payment terms, IP ownership and termination rights. This is general information, not legal advice.",
    templateSlugs: ["website-design-proposal", "branding-proposal", "graphic-design-proposal"],
    faqs: [
      {
        q: "Should I quote UK clients in GBP?",
        a: "Yes, for most UK-based clients. Quote in GBP, state whether VAT is included, and avoid making the client work out a conversion. If you invoice from another country, add a note on who covers conversion or bank charges.",
      },
      {
        q: "How do I show VAT if I am not VAT registered?",
        a: "Do not add a VAT line. Put a short note under the total: 'Not VAT registered'. If you are registered, show the VAT rate and amount, or state clearly that the fee includes VAT.",
      },
      {
        q: "What if the client wants 30-day payment terms?",
        a: "You can accept them for milestone invoices, but keep a deposit before work starts. Say what happens if an invoice is unpaid and when work will pause. Do not carry the whole project on one final invoice.",
      },
      {
        q: "Can I use the same proposal for UK and US clients?",
        a: "Use the same structure, but change the currency, tax note and governing law. A UK proposal should show VAT status in GBP. A US proposal should show USD and a state tax note. The scope list can stay the same.",
      },
    ],
  },
  {
    slug: "canada",
    name: "Canada",
    shortName: "Canada",
    region: "North America",
    currency: "Canadian Dollar (CAD)",
    currencyCode: "CAD",
    metaTitle: "Proposal software for Canadian clients and studios",
    metaDescription:
      "Write proposals for Canadian clients: quote in CAD, show GST/HST treatment by province, add French-language scope for Quebec and protect revisions. Free templates and local FAQ.",
    h1: "Proposals for Canadian clients, province by province",
    lead:
      "Canada is one market with several tax and language rules. A clear CAD price, a short tax note for the right province and a plain scope list do more for your proposal than a long company story.",
    quickFacts: [
      { label: "Currency", value: "CAD (CA$)" },
      { label: "Tax", value: "GST/HST varies by province and registration" },
      { label: "Payment", value: "Interac e-Transfer and bank transfer are common" },
      { label: "Time zones", value: "Pacific, Mountain, Central and Eastern" },
    ],
    localMoves: [
      {
        tone: "teal",
        tag: "Currency",
        title: "Write CAD or CA$, not a bare dollar sign",
        body:
          "A $6,000 fee looks different to a buyer who is comparing a US quote. Write CAD in the price table and on every invoice. If you are paid from outside Canada, say who covers the conversion and receiving-bank fee.",
      },
      {
        tone: "violet",
        tag: "Quebec",
        title: "Name French-language work as a deliverable",
        body:
          "For Quebec clients, French copy, French design and French client support may be part of the project. If translation is not in your fee, put it under exclusions. If it is included, count the pages or assets it covers.",
      },
      {
        tone: "amber",
        tag: "Province",
        title: "Ask for the province in the first email",
        body:
          "GST, HST and QST are not the same, and the rate depends on where the client is based. Add a province field to your brief. Show tax as a separate note or line, and ask an accountant which rule applies to your business.",
      },
    ],
    documentChecklist: [
      { title: "Price in CAD with tax status", body: "Show the fee in CA$ and say whether tax is included, added or not charged." },
      { title: "Province and billing name", body: "Put the province in the client block. It decides the tax note and the contract law you may need." },
      { title: "Deposit and payment dates", body: "State the deposit, interim payment and final handover amount." },
      { title: "Language of delivery", body: "English only, French only or both. A bilingual scope is a larger scope." },
      { title: "Revision and change limits", body: "Count the rounds, name the extra-round price and state that new requests are quoted in writing." },
    ],
    pricingExamples: [
      { service: "Marketing website, 5–6 pages", range: "CA$5,000–CA$14,000", note: "Example range. Excludes applicable taxes." },
      { service: "Brand identity package", range: "CA$3,000–CA$9,000", note: "Example range. Add French variants if needed." },
      { service: "Monthly social content", range: "CA$1,800–CA$4,500", note: "Example monthly range. Excludes paid media spend." },
    ],
    paymentNotes: [
      "Interac e-Transfer is common for smaller invoices between Canadian accounts. Bank transfer or card is common for larger project fees.",
      "State whether the transfer fee is deducted from the amount received. On a large invoice, small fees add up.",
      "A deposit before kickoff is common. Add a second payment at an agreed milestone, not only at launch.",
      "Invoice late fees in writing, and keep them reasonable and clear if you plan to apply them.",
    ],
    taxNote:
      "GST/HST applies in many cases, and the rate depends on the province and your registration. Quebec has separate tax rules. This is general information, not tax advice. Confirm your position and the rate with an accountant before you add a tax line.",
    contractNote:
      "Canadian contracts may be governed by the law of a province or territory. Check which province applies, payment timing, privacy terms and IP ownership before you sign. This is general information, not legal advice.",
    templateSlugs: ["website-design-proposal", "wordpress-development-proposal", "social-media-management-proposal"],
    faqs: [
      {
        q: "Should Canadian proposals show GST or HST?",
        a: "Show your tax treatment clearly, but do not guess the rate. GST/HST depends on the province and on whether you are registered. Put a note under the total and confirm the rate with an accountant.",
      },
      {
        q: "Do I need a French version for Quebec clients?",
        a: "Not every document needs a translation. Some clients and some contracts do. If French deliverables are required, list them as included with a quantity, or list translation and French copy as excluded.",
      },
      {
        q: "Is Interac e-Transfer safe for freelance invoices?",
        a: "It is a common Canadian payment route. Confirm the details in your own bank before you share them, and do not accept a payment link from a client that asks you to sign in or pay a fee. Use the payment method in your contract.",
      },
      {
        q: "Can I charge in USD to a Canadian client?",
        a: "You can if the client agrees. State USD in the price table and say who pays conversion. For most Canadian buyers, a CAD quote is easier to compare and approve.",
      },
    ],
  },
  {
    slug: "australia",
    name: "Australia",
    shortName: "Australia",
    region: "Asia-Pacific",
    currency: "Australian Dollar (AUD)",
    currencyCode: "AUD",
    metaTitle: "Proposal software for Australian clients and studios",
    metaDescription:
      "Write proposals for Australian clients: quote in AUD, show GST, add ABN details where relevant and set clear scope and revision limits. Free templates, health check and local FAQ.",
    h1: "Proposals for Australian clients with GST and scope in clear view",
    lead:
      "Australian buyers often need a clean tax invoice and a plain description of what the fee covers. Quote in AUD, show GST properly, count the deliverables and keep the revision limit easy to find.",
    quickFacts: [
      { label: "Currency", value: "AUD (A$)" },
      { label: "Tax", value: "GST is 10% for registered businesses" },
      { label: "Payment", value: "Bank transfer and card; deposits are common" },
      { label: "Time zones", value: "AEST/AEDT, plus Western and Central zones" },
    ],
    localMoves: [
      {
        tone: "teal",
        tag: "GST",
        title: "Show GST as its own line",
        body:
          "If you are registered for GST, show the subtotal, the 10% GST and the total in AUD. If you are not registered, say that no GST is charged. Australian business clients may need a valid tax invoice to claim the GST credit.",
      },
      {
        tone: "amber",
        tag: "Identity",
        title: "Add your ABN when you have one",
        body:
          "Australian business clients often check that they are paying a real business. Put your ABN, business name and invoice contact in the document header or footer. If you are not an Australian business, say where you are based.",
      },
      {
        tone: "violet",
        tag: "Time",
        title: "Ask for the city before you book a call",
        body:
          "Sydney and Melbourne may be three hours ahead of Perth. Do not default to your own time zone or write 'AEST' for a call during daylight saving. Put the client's local time and your time in the invitation.",
      },
    ],
    documentChecklist: [
      { title: "Price in AUD with GST treatment", body: "Show subtotal, GST line or note, and total. Do not mix AUD and USD without a reason." },
      { title: "ABN and business details", body: "Add your ABN if you have one. If not, state your business name and location plainly." },
      { title: "Counted deliverables and pages", body: "List the page count, videos, rounds or posts. Name the assumptions behind the estimate." },
      { title: "Payment schedule", body: "Deposit, milestone and final payment, each with a date or a delivery trigger." },
      { title: "Scope change path", body: "Extra pages, rounds or channels are quoted in writing before work starts." },
    ],
    pricingExamples: [
      { service: "Marketing website, 5–6 pages", range: "A$5,000–A$15,000", note: "Example range. Excludes GST unless stated." },
      { service: "Brand identity package", range: "A$3,000–A$10,000", note: "Example range. Depends on research and rollout files." },
      { service: "Monthly social content", range: "A$1,800–A$5,000", note: "Example monthly range. Excludes GST and ad spend." },
    ],
    paymentNotes: [
      "Bank transfer is common for project fees. Card payments may add a processing fee, so state who pays it.",
      "A deposit before kickoff is common. For a multi-month build, split the balance across phases.",
      "Keep invoices and receipts in order. If you are GST-registered, your invoice needs the details your client will check.",
      "Late payment can be a cash-flow problem, not a legal one. Add a simple late-payment note and a pause point.",
    ],
    taxNote:
      "GST is 10% for GST-registered businesses and applies to most services. Whether you must register depends on your turnover and your work. This is general information, not tax advice. Confirm your registration and invoice duties with an accountant.",
    contractNote:
      "Australian contracts may be governed by the law of a state or territory. Check payment terms, late fees, IP ownership and termination rights before you sign. This is general information, not legal advice.",
    templateSlugs: ["website-design-proposal", "seo-services-proposal", "video-editing-proposal"],
    faqs: [
      {
        q: "How do I show GST on an Australian proposal?",
        a: "If you are registered, show the fee, the 10% GST and the total. If you are not registered, say that no GST is charged. Do not add a GST line before you are registered.",
      },
      {
        q: "What details should an Australian tax invoice include?",
        a: "The ABN of the seller, the date, a description of the work, the GST amount and the total are the usual details. Ask an accountant to check the wording, especially if you invoice from outside Australia.",
      },
      {
        q: "Should I quote in AUD if I live outside Australia?",
        a: "Offer AUD if your client is in Australia and you can take payment in AUD. State who covers conversion and bank fees. If you quote in another currency, show the exchange basis so the client can compare.",
      },
      {
        q: "Do I need a separate proposal for a retainer?",
        a: "Use a monthly proposal for retainers. Name the monthly deliverable count, the approval window and the notice period. A retainer is a scope with a date range, not an open tab.",
      },
    ],
  },
  {
    slug: "ireland",
    name: "Ireland",
    shortName: "Ireland",
    region: "Europe",
    currency: "Euro (EUR)",
    currencyCode: "EUR",
    metaTitle: "Proposal software for Irish and EU clients",
    metaDescription:
      "Write proposals for clients in Ireland and the EU: quote in EUR, show VAT clearly, use SEPA payment details and set data and revision terms. Free templates and local FAQ.",
    h1: "Proposals for Irish clients that stand up in the EU",
    lead:
      "Ireland is an English-speaking gateway to EU clients. A EUR fee, a clear VAT line and a short data note make your proposal easier to approve for an Irish buyer who has to follow EU rules.",
    quickFacts: [
      { label: "Currency", value: "EUR (€)" },
      { label: "Tax", value: "VAT may apply by service and registration" },
      { label: "Payment", value: "SEPA bank transfer and milestones" },
      { label: "Time zones", value: "GMT in winter, IST in summer" },
    ],
    localMoves: [
      {
        tone: "teal",
        tag: "VAT",
        title: "Write the VAT status next to the total",
        body:
          "Say whether the fee includes VAT, excludes VAT or is outside the scope of VAT. If you are charging VAT, show the amount. For cross-border EU work, the client's VAT number can change how the invoice is issued, so ask for it before you bill.",
      },
      {
        tone: "violet",
        tag: "Data",
        title: "Add a short data note for EU clients",
        body:
          "Irish and EU clients may ask where project files and personal data are stored and who can access them. A short section that names the tools, the storage location and the deletion point is often enough at proposal stage. Do not promise certification you do not have.",
      },
      {
        tone: "amber",
        tag: "Payment",
        title: "Give SEPA details and keep the deposit separate",
        body:
          "SEPA bank transfer is common for euro invoices. Put the account name, IBAN and a payment reference in the invoice, not in the public proposal. Keep the deposit separate from any 30-day invoice terms on the balance.",
      },
    ],
    documentChecklist: [
      { title: "A EUR fee with VAT status", body: "Subtotal, VAT line or note, total, and whether third-party costs are included." },
      { title: "VAT number fields when relevant", body: "Ask for the client's VAT number if the invoice treatment depends on it." },
      { title: "Data and file handling note", body: "Where files are stored, who can access them and what happens at handover." },
      { title: "Deposit and milestone schedule", body: "State each amount and due date. Tie milestone payments to named deliveries." },
      { title: "Scope, revisions and change path", body: "Count deliverables, limit rounds and state that new work is quoted in writing." },
    ],
    pricingExamples: [
      { service: "Marketing website, 5–6 pages", range: "€3,500–€10,000", note: "Example range. Excludes VAT unless stated." },
      { service: "Brand identity package", range: "€2,200–€7,000", note: "Example range. Depends on research and file handover." },
      { service: "Monthly social content", range: "€1,300–€3,800", note: "Example monthly range. Excludes VAT and ad spend." },
    ],
    paymentNotes: [
      "SEPA bank transfer is common for euro invoices. Add a clear payment reference so the client's finance team can match it.",
      "A deposit before kickoff is common. On larger projects, split the balance at design sign-off and launch.",
      "If the client needs a purchase order number on the invoice, ask for it before you send the proposal so it does not delay payment.",
      "State who pays card or currency conversion fees when the client is outside the euro area.",
    ],
    taxNote:
      "VAT may apply to your services. The rate and the treatment depend on the service, your registration and where the client is based. EU cross-border services can follow special rules. This is general information, not tax advice. Confirm your position with an accountant.",
    contractNote:
      "Irish contracts may be governed by Irish law. Check the governing law, data-processing terms, IP ownership and termination rights before you sign. This is general information, not legal advice.",
    templateSlugs: ["website-design-proposal", "wordpress-development-proposal", "seo-services-proposal"],
    faqs: [
      {
        q: "Should I quote Irish clients in EUR?",
        a: "Yes for most clients based in Ireland or the euro area. State EUR in the price table and make the VAT treatment clear. If you invoice from outside the euro area, say who pays conversion charges.",
      },
      {
        q: "Do I need to mention GDPR in a proposal?",
        a: "You do not need a full privacy policy inside the proposal. Do add a short data note: what client data you handle, where it is stored, who can access it and when you delete it. Share your full privacy terms separately.",
      },
      {
        q: "What if my client is in another EU country?",
        a: "The proposal can stay in English and in EUR, but the VAT treatment may depend on the client's country and VAT number. Ask for the VAT number before invoicing and confirm the rule with an accountant.",
      },
      {
        q: "Is the proposal a contract in Ireland?",
        a: "A proposal can become part of the contract if both sides accept it, but it is not a substitute for proper terms. Use the proposal to record scope and price, and keep your contract or letter of engagement for legal terms.",
      },
    ],
  },
  {
    slug: "singapore",
    name: "Singapore",
    shortName: "Singapore",
    region: "Asia-Pacific",
    currency: "Singapore Dollar (SGD)",
    currencyCode: "SGD",
    metaTitle: "Proposal software for Singapore clients and studios",
    metaDescription:
      "Write proposals for Singapore clients: quote in SGD, state GST status, list deliverables and keep written approvals clear. Free templates, health check and local FAQ.",
    h1: "Proposals for Singapore clients that are quick to approve",
    lead:
      "Singapore buyers often compare several quotes in the same week. A clear SGD fee, a short scope list and a written approval step help your proposal move through a busy team without losing its boundaries.",
    quickFacts: [
      { label: "Currency", value: "SGD (S$)" },
      { label: "Tax", value: "GST applies once your business is registered" },
      { label: "Payment", value: "Bank transfer and PayNow are common" },
      { label: "Time zones", value: "SGT, UTC+8, no daylight saving" },
    ],
    localMoves: [
      {
        tone: "teal",
        tag: "GST",
        title: "State your GST status in one short line",
        body:
          "If you are GST-registered, show GST separately and add your GST registration number to the invoice. If you are not, say that no GST is charged. Do not add GST before you are registered or guess a rate for a cross-border client.",
      },
      {
        tone: "amber",
        tag: "Line items",
        title: "Price the deliverable, not the hours you might spend",
        body:
          "A Singapore buyer may need to compare your proposal with two others. Give a clean table of deliverables and prices. Keep internal hours and cost workings out of the client document; use the pricing calculator to check them first.",
      },
      {
        tone: "violet",
        tag: "Approvals",
        title: "Ask for one written approver",
        body:
          "A quick 'looks good' in a chat is not a scope agreement. Name one person who can approve the work and ask for consolidated feedback in writing. This is especially important when a regional team adds comments from several offices.",
      },
    ],
    documentChecklist: [
      { title: "Fee in SGD with GST status", body: "Show the total in S$, say whether GST is included or added, and list any pass-through costs." },
      { title: "Deliverables in a table", body: "Each item has a count, a format and an owner. Avoid open-ended words like 'support' without a limit." },
      { title: "Deposit and milestone dates", body: "State the deposit, the milestone payments and the final handover payment." },
      { title: "Revision limit and approval window", body: "One round is one set of consolidated comments from one named approver." },
      { title: "Validity date and next step", body: "Say how long the fee is valid and give one action to accept." },
    ],
    pricingExamples: [
      { service: "Marketing website, 5–6 pages", range: "S$5,000–S$15,000", note: "Example range. Excludes GST unless stated." },
      { service: "Brand identity package", range: "S$3,000–S$9,000", note: "Example range. Depends on directions and rollout files." },
      { service: "Monthly social content", range: "S$1,800–S$5,000", note: "Example monthly range. Excludes GST and ad spend." },
    ],
    paymentNotes: [
      "Bank transfer and PayNow are common for local clients. Put the payment reference in the invoice so finance can match it.",
      "A deposit before kickoff is common. For regional teams, add a milestone payment before launch so approvals do not delay the final invoice.",
      "State whether card or transfer fees are included. Cross-border transfers can take a few days, so set the due date with that in mind.",
      "If the client needs a purchase order, get the number before you start. A missing PO can hold an approved invoice for weeks.",
    ],
    taxNote:
      "GST applies to most services once your business is GST-registered. If you are not registered, you should not charge GST. Cross-border services can have different rules. This is general information, not tax advice. Check current rules with IRAS or an accountant.",
    contractNote:
      "Singapore contracts are often governed by Singapore law. Check governing law, payment terms, IP ownership and data-handling terms before you sign. This is general information, not legal advice.",
    templateSlugs: ["website-design-proposal", "branding-proposal", "social-media-management-proposal"],
    faqs: [
      {
        q: "Should I show GST on a Singapore proposal?",
        a: "Show your GST status clearly. If you are registered, show GST as a separate line and add your registration number on the invoice. If you are not registered, state that no GST is charged. Ask an accountant about cross-border services.",
      },
      {
        q: "Is PayNow common for freelance payments in Singapore?",
        a: "PayNow is widely used for local payments. Bank transfer is also common for company invoices. Confirm the account details in your own banking app and always send a proper invoice with a reference.",
      },
      {
        q: "Can I write the proposal in English?",
        a: "English is the main business language in Singapore. Use plain English and avoid slang. If the client's team uses another language for approvals, ask for written feedback in English so the scope record stays clear.",
      },
      {
        q: "How do I handle a client with several offices?",
        a: "Name one approver and one decision maker. If another office needs to review, make it part of one consolidated feedback round. Extra rounds or extra market versions are quoted as additional work.",
      },
    ],
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    shortName: "NZ",
    region: "Asia-Pacific",
    currency: "New Zealand Dollar (NZD)",
    currencyCode: "NZD",
    metaTitle: "Proposal software for New Zealand clients",
    metaDescription:
      "Write proposals for New Zealand clients: quote in NZD, show GST, list counted deliverables and set a clear change process. Free templates, health check and local FAQ.",
    h1: "Proposals for New Zealand clients that keep the scope plain",
    lead:
      "New Zealand buyers often work in small, close teams where one person signs off and many people have an opinion. A short, clear proposal in NZD with a counted scope keeps the project friendly and the margin intact.",
    quickFacts: [
      { label: "Currency", value: "NZD (NZ$)" },
      { label: "Tax", value: "GST is 15% for registered businesses" },
      { label: "Payment", value: "Bank transfer; deposits are common" },
      { label: "Time zones", value: "NZST in winter, NZDT in summer" },
    ],
    localMoves: [
      {
        tone: "teal",
        tag: "GST",
        title: "Write NZD and show GST separately",
        body:
          "If you are GST-registered, show the subtotal, GST at 15% and the total. If not, say that no GST is charged. A clean tax line helps the client's bookkeeper and makes your invoice easier to pay.",
      },
      {
        tone: "amber",
        tag: "Scope",
        title: "Name the small extras before they become favours",
        body:
          "Small teams often ask for a quick banner, a second version or a short edit. These are normal requests, not bad behaviour. Put a count on them in the included list so the next request has somewhere to go.",
      },
      {
        tone: "violet",
        tag: "Timeline",
        title: "Check the holiday calendar before you promise a date",
        body:
          "The summer shutdown and public holidays can move a review by a week. State the number of business days for feedback and note that public holidays do not count. The client can see why the date moves.",
      },
    ],
    documentChecklist: [
      { title: "Fee in NZD with GST status", body: "Subtotal, GST or no-GST note, and total. Say what third-party costs are extra." },
      { title: "Counted deliverables", body: "Pages, designs, cuts, posts or rounds. Small add-ons need a quantity too." },
      { title: "Deposit and payment dates", body: "State the deposit, the milestone amount and the final handover payment." },
      { title: "Feedback and approval window", body: "Name who approves and how many business days feedback takes." },
      { title: "Change and revision rule", body: "Extra rounds have a price. New requests are quoted in writing before work starts." },
    ],
    pricingExamples: [
      { service: "Marketing website, 5–6 pages", range: "NZ$5,000–NZ$14,000", note: "Example range. Excludes GST unless stated." },
      { service: "Brand identity package", range: "NZ$3,000–NZ$9,000", note: "Example range. Depends on directions and rollout files." },
      { service: "Monthly social content", range: "NZ$1,800–NZ$4,500", note: "Example monthly range. Excludes GST and ad spend." },
    ],
    paymentNotes: [
      "Bank transfer is the usual route for project invoices. Add a clear reference and your GST number if registered.",
      "A deposit before kickoff is common. On a phased project, add a milestone payment at the end of discovery or design.",
      "State who pays card or transfer fees. On a small project, a card fee can take a real bite out of the fee.",
      "Keep the final invoice separate from the launch checklist. Payment should be due on the agreed date, not on the client's internal process.",
    ],
    taxNote:
      "GST is 15% for GST-registered businesses and applies to most services. Whether you need to register depends on your turnover and the type of work. This is general information, not tax advice. Confirm your registration and invoice details with an accountant.",
    contractNote:
      "New Zealand contracts may be governed by New Zealand law. Check payment terms, IP ownership, termination rights and privacy terms before you sign. This is general information, not legal advice.",
    templateSlugs: ["website-design-proposal", "graphic-design-proposal", "seo-services-proposal"],
    faqs: [
      {
        q: "How do I show GST on a New Zealand proposal?",
        a: "If you are GST-registered, show the subtotal, GST at 15% and the total. If you are not registered, state that no GST is charged. Ask an accountant if you are unsure about your registration or a cross-border client.",
      },
      {
        q: "Should I quote New Zealand clients in NZD?",
        a: "Yes, for most New Zealand-based clients. Quote in NZ$ and state who pays conversion or transfer fees if you are based overseas. A local currency quote is easier to compare and approve.",
      },
      {
        q: "How do I handle slow feedback from a small team?",
        a: "Put a feedback window in the proposal: for example, five business days from a review link. Say that the timeline moves if feedback arrives late and that public holidays do not count. Then remind the client by email when the window is nearly over.",
      },
      {
        q: "Is a proposal legally binding in New Zealand?",
        a: "A proposal records the commercial deal, but it is not a full contract. Use your own terms or a signed agreement for legal points such as liability, termination and IP ownership. This is general information, not legal advice.",
      },
    ],
  },
  {
    slug: "united-arab-emirates",
    name: "United Arab Emirates",
    shortName: "UAE",
    region: "Middle East",
    currency: "UAE Dirham (AED)",
    currencyCode: "AED",
    metaTitle: "Proposal software for UAE clients and studios",
    metaDescription:
      "Write proposals for clients in the UAE and wider Gulf: quote in AED, show VAT and TRN details, confirm working days and keep scope and revision limits clear. Free templates and FAQ.",
    h1: "Proposals for UAE clients with VAT, timing and scope in writing",
    lead:
      "UAE buyers often work across several markets and many are used to reviewing a short commercial summary before a full document. Quote in AED, show your tax details and confirm the working week before you promise a delivery date.",
    quickFacts: [
      { label: "Currency", value: "AED (UAE Dirham)" },
      { label: "Tax", value: "VAT is 5% for registered businesses in most cases" },
      { label: "Payment", value: "Bank transfer; milestone payments are common" },
      { label: "Time zones", value: "GST, UTC+4, no daylight saving" },
    ],
    localMoves: [
      {
        tone: "teal",
        tag: "VAT",
        title: "Show VAT and your TRN separately",
        body:
          "If you are VAT-registered, show VAT at 5% as a separate line and add your tax registration number (TRN) to the invoice. If you are not registered, say that no VAT is charged. Cross-border services may have different rules, so check before you add the line.",
      },
      {
        tone: "amber",
        tag: "Working week",
        title: "Confirm working days before you set a deadline",
        body:
          "The UAE weekend and public holidays can differ from your own. Many offices work Monday to Friday, while some teams keep a shorter Friday. Write review deadlines in business days and confirm the week with your client in the first call.",
      },
      {
        tone: "violet",
        tag: "Approvals",
        title: "Use a short commercial summary before the full document",
        body:
          "A founder or department head may approve the budget, while a marketing manager reviews the detail. Put the total, the timeline and the deliverable count on the first page. The full scope can follow for the person who will manage the work.",
      },
    ],
    documentChecklist: [
      { title: "Fee in AED with VAT status", body: "Show the subtotal, VAT line or note, and total. Say whether third-party costs are included." },
      { title: "TRN and billing details", body: "Ask for the client's TRN if needed for the invoice, and show your own TRN if registered." },
      { title: "Deliverables and pages counted", body: "A clear table of items, quantities and formats. Avoid open-ended 'support' or 'revisions'." },
      { title: "Milestone payment plan", body: "Deposit, design or delivery milestone, and final handover. Put dates next to each amount." },
      { title: "Review window and change path", body: "Name the approver, set a feedback window and price any extra round or new request." },
    ],
    pricingExamples: [
      { service: "Marketing website, 5–6 pages", range: "AED 15,000–AED 45,000", note: "Example range. Excludes VAT unless stated." },
      { service: "Brand identity package", range: "AED 9,000–AED 28,000", note: "Example range. Depends on directions and rollout files." },
      { service: "Monthly social content", range: "AED 5,000–AED 15,000", note: "Example monthly range. Excludes VAT and ad spend." },
    ],
    paymentNotes: [
      "Bank transfer is common for project fees. Add a clear payment reference and confirm who pays receiving-bank charges.",
      "A deposit before kickoff is common. For larger projects, add a payment at design sign-off and another at launch.",
      "Ask for a purchase order or vendor number early if the client's finance team needs one. It is easier to add before the price is approved than after.",
      "State any late-payment fee or work-pause rule in the proposal. A clear rule is easier to apply than an argument later.",
    ],
    taxNote:
      "VAT is 5% for VAT-registered businesses in most cases, and corporate tax rules can also apply. UAE clients may ask for your tax registration number (TRN). This is general information, not tax advice. Confirm your position with an accountant.",
    contractNote:
      "UAE contracts may be governed by UAE law or by another law chosen in the agreement. Check governing law, payment terms, VAT, IP ownership and dispute terms before you sign. This is general information, not legal advice.",
    templateSlugs: ["website-design-proposal", "branding-proposal", "video-editing-proposal"],
    faqs: [
      {
        q: "Should I quote UAE clients in AED or USD?",
        a: "AED is the local currency and is usually the easiest quote to approve for a UAE business. Some international teams prefer USD. Pick one currency, write it clearly in the price table and say who pays conversion fees.",
      },
      {
        q: "How do I show VAT on a UAE proposal?",
        a: "If you are VAT-registered, show the subtotal, VAT at 5% and the total, and add your TRN to the invoice. If you are not registered, say that no VAT is charged. Cross-border services can differ, so check with an accountant.",
      },
      {
        q: "Do UAE clients expect a purchase order?",
        a: "Larger companies often do. Ask early whether a PO or vendor registration is needed. If it is, add the number to the invoice and make sure it matches the approved amount and scope.",
      },
      {
        q: "Can I use the same proposal structure across the Gulf?",
        a: "Yes. Keep the same section order and counted scope. Change the currency, tax note, working days and contracting party for each country. Add a local law note only when you or your adviser have checked it.",
      },
    ],
  },
];

export function getCountry(slug: string) {
  return COUNTRIES.find((c) => c.slug === slug);
}
