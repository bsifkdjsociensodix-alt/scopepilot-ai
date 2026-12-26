import type { Metadata } from "next";
import Link from "next/link";
import { PricingCalculator } from "@/components/pricing-calculator";
import { Breadcrumbs, JsonLd, breadcrumbLd } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Freelance pricing calculator, free with no sign-up",
  description:
    "Calculate a freelance project price with discount, an estimated tax rate you set, a 50% deposit and the effective hourly rate. Eleven currencies. No sign-up.",
  path: "/tools/pricing-calculator",
});

const FAQS = [
  {
    q: "How do I set an hourly rate for a fixed project?",
    a: "Enter your honest hour estimate and the price you plan to quote. The tool divides the price by the hours and shows the effective rate. If the result is far below your target rate, the scope or the price needs to change.",
  },
  {
    q: "Does the calculator know my tax rate?",
    a: "No. Tax rules differ by country, region and client type. You enter a rate and the tool shows an estimate. It is not tax advice.",
  },
  {
    q: "What deposit should I ask for?",
    a: "The tool shows a 50% deposit as a common starting point. Your contract, project length and cash flow needs decide the real number. Many studios use 30–50%.",
  },
  {
    q: "Can I use this for a retainer?",
    a: "Yes. Set the fixed price to the monthly fee, set the hours to the monthly allowance and read the effective rate. Use the milestone split for any upfront portion.",
  },
];

export default function PricingCalculatorPage() {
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
          { name: "Pricing calculator", path: "/tools/pricing-calculator" },
        ])}
      />
      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-10">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/tools", label: "Free tools" },
              { label: "Pricing calculator" },
            ]}
          />
          <h1 className="display mt-4 text-4xl">Freelance pricing calculator</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-text-muted">
            Price a project in your own currency, check the effective hourly rate and see the
            milestone split. Everything updates as you type and nothing is sent anywhere.
          </p>
        </div>
      </div>

      <section className="shell py-10">
        <PricingCalculator />
      </section>

      <section className="border-t border-line bg-surface-sunken py-10">
        <div className="shell grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <div className="doc-prose max-w-none">
            <h2>How to use the result</h2>
            <p>
              A price is not a rate. A fixed project price hides the hours. Enter your honest hour
              estimate and read the effective rate. If it sits below the rate you need to run the
              business, either cut the scope or raise the price. Do not absorb the gap.
            </p>
            <p>
              The deposit figure is a cash-flow tool, not a trust signal. A deposit covers the first
              weeks of work and filters out clients who are not ready to commit. Set it in your
              contract and repeat it in the proposal.
            </p>
            <p>
              Read the{" "}
              <Link href="/resources/freelance-pricing">guide to freelance pricing</Link> for a longer
              method, including how to present three price options without confusing the client.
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
