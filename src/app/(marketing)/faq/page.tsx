import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Breadcrumbs, ButtonLink, JsonLd } from "@/components/ui";
import { IconArrow } from "@/components/icons";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Frequently asked questions",
  description:
    "Answers about ScopePilot AI: what the product does, demo mode, local storage, pricing, PDF export, templates, scope creep and what the build does not do.",
  path: "/faq",
});

const GROUPS = [
  {
    title: "The product",
    items: [
      {
        q: "What is ScopePilot AI?",
        a: "A proposal workspace for freelancers and small studios. You describe a project, set a counted scope and a price, then edit and export a document that names what is included, what is excluded, how many revision rounds are covered and what an extra round costs.",
      },
      {
        q: "Is it a chatbot?",
        a: "No. Text writing is one small part. The product is a structured document with a fixed section order, a priced table, milestones and a scope record you can edit line by line.",
      },
      {
        q: "Who is it for?",
        a: "Web designers and video editors first, because those projects have countable deliverables and frequent scope arguments. Graphic designers, brand studios, social media managers and SEO consultants use the same structure.",
      },
      {
        q: "Do I need an account?",
        a: "No. This build has no sign-in. Open the builder and start. Your draft is stored in your browser.",
      },
      {
        q: "Does it work on a phone?",
        a: "The marketing pages and the free tools work on a phone. The editor is built for a laptop or desktop screen, where the form and the live preview sit side by side.",
      },
    ],
  },
  {
    title: "Scope and revisions",
    items: [
      {
        q: "How does the scope guard work?",
        a: "The document holds four lists: included work, excluded work, paid revisions and change requests. Included work is counted. Exclusions are written down. Extra rounds have a price. New requirements are quoted before work starts.",
      },
      {
        q: "How many revision rounds should I include?",
        a: "Two is a common starting point for a defined project. The number matters less than the definition of a round and the price of the next one. State both in the document.",
      },
      {
        q: "What counts as a change request?",
        a: "Anything outside the included list: a new page, a new video cut, a new channel, a new language or a new phase. The proposal states that these are quoted in writing before work starts.",
      },
      {
        q: "Is the wording legal advice?",
        a: "No. The templates and the revision wording are starting points for a commercial document. They are not a contract and not legal advice. Have your own terms reviewed.",
      },
    ],
  },
  {
    title: "Pricing",
    items: [
      {
        q: "What does it cost?",
        a: "The workspace is free in this build. Nothing on the pricing page can charge you. Studio and Agency plans are targets for a later milestone, marked as planned.",
      },
      {
        q: "Can I price a project hourly?",
        a: "Yes. Fixed, hourly and milestone pricing all work. The calculator applies your discount and an estimated tax rate that you set, then shows the deposit and the effective hourly rate.",
      },
      {
        q: "Does the calculator supply tax rates?",
        a: "No. Tax rules differ by country, region and client type. You enter a rate and the tool shows an estimate. It is not tax advice.",
      },
      {
        q: "How do milestones work?",
        a: "A milestone ties a phase to a payment point. The total is split across the milestones and can be rebalanced in one step. A timeline with payment points is a plan the client will respect.",
      },
    ],
  },
  {
    title: "Data, AI and export",
    items: [
      {
        q: "Where is my data stored?",
        a: "In this build, proposals and clients are stored in your browser's local storage on your device. There is no shared server database. Export a PDF for your records before you clear browser data.",
      },
      {
        q: "Does the AI writer need a key?",
        a: "No. The workspace runs in demo mode with a rules-based writer, and every demo output is labelled. If the site owner adds a server key, the same interface uses the live model. No key is ever placed in the browser.",
      },
      {
        q: "How do I export a PDF?",
        a: "Press Print / PDF in the editor and choose Save as PDF in the print dialog. The output uses the same layout as the preview and leaves out the editor controls.",
      },
      {
        q: "Can I add my studio logo?",
        a: "Not in this build. Logo upload needs private file storage and an approved provider. Theme colour and document structure work now.",
      },
      {
        q: "Do you email the proposal to my client?",
        a: "No. You export a PDF or copy the text yourself. Proposal sending needs a mail provider and is a later milestone.",
      },
    ],
  },
  {
    title: "The free tools and the site",
    items: [
      {
        q: "Are the free tools really free?",
        a: "Yes. Each tool gives you the result on the page. There is no email wall and no sign-up. The two calculators run fully in your browser.",
      },
      {
        q: "Do the tools store my input?",
        a: "The calculators work in the page and do not send your figures to a server. The writing tools send the text you type to the generation route to produce the output.",
      },
      {
        q: "Do you publish customer numbers or reviews?",
        a: "No. We do not claim close rates, customer counts, certifications or reviews we cannot verify. The features page lists what this build does not do.",
      },
      {
        q: "How do I report a bug or ask a question?",
        a: "Email the team. Include the page, the browser and the steps. Privacy and data questions go to the same address.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
              { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE.url}/faq` },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: GROUPS.flatMap((g) =>
              g.items.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            ),
          },
        ]}
      />

      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-12 sm:py-16">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "FAQ" }]} />
          <h1 className="display mt-4 max-w-3xl text-4xl sm:text-5xl">
            Questions, answered without a sales call
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-7 text-text-muted">
            What the product does, where your data lives, what it costs and what this build does not
            do yet. If an answer is not here, email{" "}
            <a href={`mailto:${SITE.email}`} className="link-underline font-medium text-accent-strong">
              {SITE.email}
            </a>
            .
          </p>
        </div>
      </div>

      <div className="shell grid gap-10 py-12 lg:grid-cols-[220px_1fr]">
        <nav aria-label="FAQ sections" className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-text-faint">
            On this page
          </p>
          <ul className="mt-3 space-y-2">
            {GROUPS.map((g) => (
              <li key={g.title}>
                <a
                  href={`#${g.title.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                  className="text-[13px] text-text-muted hover:text-accent-strong"
                >
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink href="/help" variant="ghost" className="mt-5 !min-h-9 !py-1.5 text-[12px]">
            Help center
            <IconArrow className="h-3.5 w-3.5" />
          </ButtonLink>
        </nav>

        <div className="space-y-10">
          {GROUPS.map((g) => (
            <section key={g.title} id={g.title.toLowerCase().replace(/[^a-z]+/g, "-")} className="scroll-mt-24">
              <h2 className="text-xl font-semibold tracking-tight">{g.title}</h2>
              <div className="mt-4 divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
                {g.items.map((f) => (
                  <details key={f.q} className="group px-5 py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium">
                      {f.q}
                      <span className="text-text-faint transition-transform group-open:rotate-45">
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </summary>
                    <p className="mt-2 pr-8 text-sm leading-6 text-text-muted">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}

          <div className="rounded-card border border-line bg-surface-sunken p-6">
            <h2 className="text-[15px] font-semibold">Still deciding?</h2>
            <p className="mt-1.5 max-w-xl text-[13px] leading-6 text-text-muted">
              Read the features page for the full list, or open a template and look at the document
              before you create one.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/features" className="btn btn-ghost !min-h-9 !py-1.5 text-[12px]">
                Features
              </Link>
              <Link href="/templates" className="btn btn-ghost !min-h-9 !py-1.5 text-[12px]">
                Templates
              </Link>
              <Link href="/for/web-designers" className="btn btn-ghost !min-h-9 !py-1.5 text-[12px]">
                For web designers
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
