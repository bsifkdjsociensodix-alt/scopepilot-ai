import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Badge, Breadcrumbs, JsonLd, SectionHead, breadcrumbLd } from "@/components/ui";
import { IconCheck } from "@/components/icons";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Pricing: free proposal workspace",
  description:
    "ScopePilot AI pricing. The workspace is free to use in this build. Studio and Agency plans are planned for shared access, branding and client delivery.",
  path: "/pricing",
});

const PLANS = [
  {
    name: "Free",
    price: "$0",
    cadence: "no card",
    summary: "The full proposal flow for one person. Use it as long as you like.",
    features: [
      "3 active proposals",
      "All eight templates",
      "Pricing calculator and revision policy",
      "Live preview and PDF export",
      "Client records and private notes",
      "Rules-based demo writer",
    ],
    cta: { href: "/app", label: "Open the workspace" },
    tone: "plain" as const,
  },
  {
    name: "Studio",
    price: "$19",
    cadence: "per month, planned",
    summary: "For a solo freelancer who sends proposals every week.",
    features: [
      "Unlimited proposals",
      "Custom brand colour and logo on documents",
      "Saved section library",
      "Live AI provider with usage log",
      "Proposal version history",
      "Email support",
    ],
    cta: { href: "/contact", label: "Register interest" },
    tone: "featured" as const,
  },
  {
    name: "Agency",
    price: "$49",
    cadence: "per month, planned",
    summary: "For small studios that share templates and send as a team.",
    features: [
      "Everything in Studio",
      "5 seats, then per-seat pricing",
      "Shared templates and locked sections",
      "Roles and permissions",
      "Client-facing proposal links",
      "Priority support",
    ],
    cta: { href: "/contact", label: "Register interest" },
    tone: "plain" as const,
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: `${SITE.name} workspace`,
          description:
            "Proposal software for freelancers and creative studios. Scope, price and present client proposals.",
          brand: { "@type": "Brand", name: SITE.name },
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            url: `${SITE.url}/pricing`,
          },
        }}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "" },
          { name: "Pricing", path: "/pricing" },
        ])}
      />
      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-12 sm:py-16">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Pricing" }]} />
          <h1 className="display mt-4 max-w-3xl text-4xl sm:text-5xl">
            Free to use. Paid plans are planned, not switched on.
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-7 text-text-muted">
            This repository runs as a working product with no payment provider connected. Nothing on
            this page can charge you. The Studio and Agency prices are targets for the next
            milestone, shown so you can plan.
          </p>
        </div>
      </div>

      <section className="shell py-12">
        <div className="grid gap-4 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-card border p-6 ${
                plan.tone === "featured"
                  ? "border-[#c6d4cc] bg-accent-soft/50 shadow-raised"
                  : "border-line bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-[15px] font-semibold">{plan.name}</h2>
                {plan.tone === "featured" ? <Badge tone="accent">Planned</Badge> : null}
              </div>
              <p className="mt-3 text-3xl font-semibold tracking-tight">
                {plan.price}
                <span className="ml-1.5 text-[13px] font-normal text-text-muted">{plan.cadence}</span>
              </p>
              <p className="mt-2 text-[13px] leading-6 text-text-muted">{plan.summary}</p>
              <ul className="mt-5 flex-1 space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2 text-[13px] leading-6">
                    <IconCheck className="mt-1 h-3.5 w-3.5 shrink-0 text-positive" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={plan.cta.href}
                className={`btn mt-5 ${plan.tone === "featured" ? "btn-primary" : "btn-ghost"}`}
              >
                {plan.cta.label}
              </Link>
            </div>
          ))}
        </div>

        <p className="mt-6 rounded-card border border-[#f2e2bf] bg-[#fdf6e7] px-4 py-3 text-[13px] leading-6 text-[#7a5306]">
          <strong className="font-semibold">Read this before you plan a purchase.</strong> No
          subscription is live. No card is collected. If a paid plan launches, the price, the billing
          period and the refund terms will appear on this page and in the{" "}
          <Link href="/refund-policy" className="underline">
            refund policy
          </Link>{" "}
          before any charge.
        </p>
      </section>

      <section className="shell py-12">
        <SectionHead eyebrow="Comparison" title="What changes between plans" />
        <p className="mt-3 text-[12px] text-text-faint sm:hidden">Swipe sideways to compare all plans.</p>
        <div className="mt-6 overflow-x-auto rounded-card border border-line">
          <table className="w-full min-w-[620px] border-collapse text-left text-[13px]">
            <caption className="sr-only">Plan comparison</caption>
            <thead className="bg-surface-sunken">
              <tr>
                <th
                  scope="col"
                  className="sticky left-0 z-10 border-r border-line bg-surface-sunken px-4 py-3 font-medium"
                >
                  Capability
                </th>
                <th scope="col" className="px-4 py-3 font-medium">Free</th>
                <th scope="col" className="px-4 py-3 font-medium">Studio (planned)</th>
                <th scope="col" className="px-4 py-3 font-medium">Agency (planned)</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Active proposals", "3", "Unlimited", "Unlimited"],
                ["Templates", "All 8", "All 8", "All 8 + shared"],
                ["Pricing calculator", "Yes", "Yes", "Yes"],
                ["PDF export", "Yes", "Yes", "Yes"],
                ["Custom brand and logo", "No", "Yes", "Yes"],
                ["Live AI provider", "No", "Yes", "Yes"],
                ["Seats", "1", "1", "5"],
                ["Roles and permissions", "No", "No", "Yes"],
                ["Support", "Help center", "Email", "Priority"],
              ].map((row) => (
                <tr key={row[0]} className="border-t border-line">
                  <th
                    scope="row"
                    className="sticky left-0 z-10 border-r border-line bg-surface px-4 py-2.5 text-left font-normal text-text-muted"
                  >
                    {row[0]}
                  </th>
                  {row.slice(1).map((cell, i) => (
                    <td key={i} className="px-4 py-2.5">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-t border-line bg-surface-sunken py-12">
        <div className="shell max-w-3xl">
          <h2 className="text-xl font-semibold tracking-tight">Pricing questions</h2>
          <div className="mt-5 space-y-3">
            {[
              {
                q: "Is there a free trial?",
                a: "The free workspace is not a trial. It has a real limit of three active proposals and no end date.",
              },
              {
                q: "How are proposal limits counted?",
                a: "Active means a draft or a sent proposal. Accepted and declined proposals do not count against the limit.",
              },
              {
                q: "Can I use the AI writer without paying?",
                a: "The rules-based writer is free and always labelled. A live provider needs a server key that you supply, and its own provider costs apply.",
              },
              {
                q: "Do you offer refunds on a plan I cannot buy?",
                a: "No plan is on sale in this build, so there is nothing to refund. The refund policy explains the terms that would apply if paid plans launch.",
              },
            ].map((item) => (
              <details key={item.q} className="card px-5 py-4">
                <summary className="cursor-pointer text-sm font-medium">{item.q}</summary>
                <p className="mt-2 text-[13px] leading-6 text-text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
