import type { Metadata } from "next";
import Link from "next/link";
import { ProposalHealthCheck } from "@/components/proposal-health-check";
import { AdSlot, Breadcrumbs, JsonLd, breadcrumbLd } from "@/components/ui";
import { HEALTH_CHECKS } from "@/lib/proposal-health";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free proposal health check: score your proposal in 12 checks",
  description:
    "Paste a proposal and get an instant score out of 100. The check looks for counted scope, exclusions, price, deposit, timeline, revisions, change requests and a clear next step. Private, in-browser and free.",
  alternates: { canonical: "/tools/proposal-health-check" },
};

const FAQS = [
  {
    q: "How does the proposal health check work?",
    a: "It reads the text you paste and runs 12 transparent rules. The rules look for scope, counted deliverables, exclusions, price, payment schedule, timeline, revision limit, extra-round price, change-request process, validity, client responsibilities and a next step. Each rule has a weight, and the score is the weighted share you passed.",
  },
  {
    q: "Does the tool use AI or send my proposal to a server?",
    a: "No. It is a rule-based check that runs in your browser. It makes no AI call and sends no text to a server. Reloading the page clears the draft.",
  },
  {
    q: "Is a high score a guarantee that my proposal is safe?",
    a: "No. The score shows whether common commercial terms are present. It does not check whether your price is right, whether your clauses are enforceable or whether your tax treatment is correct. Read the document and get legal or tax advice where you need it.",
  },
  {
    q: "What score should I aim for?",
    a: "Aim for 85 or more before a client sees the proposal. The core items are exclusions, price, extra-round price and the change-request process. If any of those are missing, fix them first.",
  },
  {
    q: "Does the check store my text?",
    a: "No. The text lives in the page while you use it and disappears when you leave or reload. There is no account and no email capture.",
  },
];

export default function ProposalHealthCheckPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Proposal Health Check",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description:
              "A free in-browser check that scores a proposal on 12 scope, price, process and decision signals.",
            url: `${SITE.url}/tools/proposal-health-check`,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            featureList: HEALTH_CHECKS.map((c) => c.label),
          },
          breadcrumbLd([
            { name: "Home", path: "" },
            { name: "Free tools", path: "/tools" },
            { name: "Proposal health check", path: "/tools/proposal-health-check" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />

      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-10">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/tools", label: "Free tools" },
              { label: "Proposal health check" },
            ]}
          />
          <p className="eyebrow mt-4 text-accent">New · Free in-browser check</p>
          <h1 className="display mt-3 max-w-3xl text-4xl sm:text-5xl">Proposal health check</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-text-muted">
            Buyers read faster and compare more options in less time. Paste your proposal and check
            it for the 12 terms a client looks for before saying yes: scope, price, revisions,
            change requests and one clear next step. No sign-up, no email and nothing leaves your
            browser.
          </p>
        </div>
      </div>

      <section className="shell py-10">
        <ProposalHealthCheck />
      </section>

      <section className="border-y border-line bg-surface-sunken py-10">
        <div className="shell grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <div className="doc-prose max-w-none">
            <h2>Why the score matters in 2026 and beyond</h2>
            <p>
              More buyers now start software and supplier research with an AI assistant, and those
              assistants read summaries, compare terms and bring shortlists to the buyer. The same
              shift changes how a proposal is read by a person: the key facts need to be easy to
              find. A proposal that hides the price, the timeline or the revision limit is harder
              for a person to approve and harder for a tool to summarise.
            </p>
            <p>
              This check does not promise rankings or AI mentions. It does one useful job: it shows
              whether your document contains the commercial terms a serious buyer expects. Missing
              terms are where unpaid work and slow decisions start.
            </p>
            <h2>How to use the result</h2>
            <p>
              Fix the core items first: exclusions, a price in a named currency, the price of an
              extra round and a change-request process. Then add the smaller items: a validity date,
              the client&apos;s responsibilities and one clear next step. Run the check again after
              editing. For the full document, open the{" "}
              <Link href="/app/proposals/new">proposal builder</Link> and export a print-ready PDF.
            </p>
            <p>
              The check is a writing aid, not legal advice. For the terms behind the proposal, read
              the <Link href="/resources/proposal-checklist">proposal checklist</Link> and the{" "}
              <Link href="/resources/change-request-process">change-request guide</Link>.
            </p>
          </div>
          <div className="card p-5">
            <h2 className="text-[14px] font-semibold">Questions</h2>
            <div className="mt-3 divide-y divide-line">
              {FAQS.map((f) => (
                <details key={f.q} className="py-3">
                  <summary className="cursor-pointer text-[13px] font-medium">{f.q}</summary>
                  <p className="mt-2 text-[12px] leading-5 text-text-muted">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-4 text-[11px] text-text-faint">
              Built by {SITE.name}. No sign-up and no email capture.
            </p>
          </div>
        </div>
      </section>

      <div className="shell py-10">
        <AdSlot />
      </div>
    </>
  );
}
