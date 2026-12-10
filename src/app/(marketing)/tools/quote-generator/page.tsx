import type { Metadata } from "next";
import { QuoteBuilder } from "@/components/quote-builder";
import { Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = {
  title: "Free quote generator for freelancers",
  description:
    "Create an itemised client quote with quantity, unit price, discount, estimated tax and a validity date. Print or save as PDF. No account needed.",
  alternates: { canonical: "/tools/quote-generator" },
};

export default function QuoteGeneratorPage() {
  return (
    <>
      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-10">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/tools", label: "Free tools" },
              { label: "Quote generator" },
            ]}
          />
          <h1 className="display mt-4 text-4xl">Quote generator</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-text-muted">
            A quote is shorter than a proposal: items, prices, a validity date. Use this when the
            client already knows the scope and needs a number.
          </p>
        </div>
      </div>
      <section className="shell py-10">
        <QuoteBuilder />
      </section>
      <section className="border-t border-line bg-surface-sunken py-10">
        <div className="shell doc-prose max-w-prose">
          <h2>Quote or proposal?</h2>
          <p>
            A quote states a price for known work. A proposal explains the work, then states the
            price. If the client has not agreed the deliverables, a quote will be argued with. Send a
            proposal instead.
          </p>
          <p>
            Keep the validity window short enough to protect you from cost changes. Thirty days is
            common. State what happens after the date instead of leaving it open.
          </p>
        </div>
      </section>
    </>
  );
}
