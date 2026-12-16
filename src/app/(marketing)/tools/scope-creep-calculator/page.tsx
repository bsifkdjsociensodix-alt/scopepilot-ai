import type { Metadata } from "next";
import Link from "next/link";
import { ScopeCreepCalculator } from "@/components/scope-creep-calculator";
import { Breadcrumbs, JsonLd, breadcrumbLd } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Scope creep cost calculator for freelancers",
  description:
    "Add up the work you did outside the agreed scope: extra hours, extra revision rounds and the effective hourly rate. Eleven currencies, no sign-up.",
  path: "/tools/scope-creep-calculator",
});

const FAQS = [
  {
    q: "What counts as scope creep?",
    a: "Work that is delivered inside the project but was not in the agreed deliverables: a new page, a new section, a second round of changes, extra meetings or a new platform. A late change of direction is scope creep too.",
  },
  {
    q: "How do I bill the extra hours?",
    a: "Send the request back as a change request with the hours, the price and the new date. Do not add the work to the current invoice silently. A written change keeps the original proposal honest.",
  },
  {
    q: "Why use an hourly rate for a fixed project?",
    a: "A fixed price hides the hours you spend. The rate turns unbilled work into a number you can compare against the hourly rate you need. It is an internal check, not the price you quote.",
  },
  {
    q: "Does this tool store my numbers?",
    a: "No. The calculation runs in your browser. Nothing is sent to the server and nothing is saved when you close the page.",
  },
];

export default function ScopeCreepCalculatorPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "" },
          { name: "Free tools", path: "/tools" },
          { name: "Scope creep calculator", path: "/tools/scope-creep-calculator" },
        ])}
      />
      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-10">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/tools", label: "Free tools" },
              { label: "Scope creep calculator" },
            ]}
          />
          <h1 className="display mt-4 text-4xl">Scope creep cost calculator</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-text-muted">
            Most projects lose money in small pieces: one more page, one more round, one more call.
            Add those pieces here and see the amount you worked for free.
          </p>
        </div>
      </div>

      <section className="shell py-10">
        <ScopeCreepCalculator />
      </section>

      <section className="border-t border-line bg-surface-sunken py-10">
        <div className="shell grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <div className="doc-prose max-w-none">
            <h2>Use the number in the next proposal</h2>
            <p>
              The total is not a complaint about the client. It is a measurement of your own
              estimate. If the unbilled hours come from a deliverable you forgot to list, add it to
              your standard scope list. If they come from a client who keeps adding work, add the
              change-request step to the proposal.
            </p>
            <p>
              A useful habit: write the revision limit in the proposal as a number of rounds, and
              write the hourly rate for any round after that. The client sees the limit before the
              work starts, so the extra round is a decision, not a surprise.
            </p>
            <p>
              Read the <Link href="/resources/scope-creep">guide to scope creep</Link> for the four
              lists that stop most of it, or open the{" "}
              <Link href="/app/proposals/new">proposal builder</Link> to put the change-request
              clause in a document.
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
    </>
  );
}
