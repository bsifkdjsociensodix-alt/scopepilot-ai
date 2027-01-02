import type { Metadata } from "next";
import { QuoteBuilder } from "@/components/quote-builder";
import { Breadcrumbs, JsonLd, breadcrumbLd } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Free quote generator: line items, tax and total",
  description:
    "Create an itemised client quote with quantity, unit price, discount, estimated tax and a validity date. Print or save as PDF. No account needed.",
  path: "/tools/quote-generator",
});

export default function QuoteGeneratorPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Quote generator",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description:
              "Create an itemised client quote with quantity, unit price, discount, tax estimate and a validity date, then print or save as PDF.",
            url: `${SITE.url}/tools/quote-generator`,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          },
          breadcrumbLd([
            { name: "Home", path: "" },
            { name: "Free tools", path: "/tools" },
            { name: "Quote generator", path: "/tools/quote-generator" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What does the quote generator produce?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "An itemised quote from your line items: quantity and unit price per item, subtotal, discount, your estimated tax and a total, with a validity date. Print it or save it as a PDF from your browser.",
                },
              },
            {
                "@type": "Question",
                name: "Is the quote generator free? Do I need an account?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "It is free and needs no account. Everything runs in your browser on this device.",
                },
              },
            {
                "@type": "Question",
                name: "Should I send a quote or a proposal?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Send a quote when the deliverables are already agreed and the client mainly needs a number. Send a proposal when the work itself still needs explaining — a quote for unagreed scope will be argued with. Keep the validity window short (thirty days is common) and state what happens after it expires.",
                },
              },
            ],
          },
        ]}
      />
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
      <section className="shell py-10">
        <div className="doc-prose max-w-prose">
          <h2>Quote generator questions</h2>
          <h3>What does the quote generator produce?</h3>
          <p>An itemised quote from your line items: quantity and unit price per item, subtotal, discount, your estimated tax and a total, with a validity date. Print it or save it as a PDF from your browser.</p>
          <h3>Is the quote generator free? Do I need an account?</h3>
          <p>It is free and needs no account. Everything runs in your browser on this device.</p>
          <h3>Should I send a quote or a proposal?</h3>
          <p>Send a quote when the deliverables are already agreed and the client mainly needs a number. Send a proposal when the work itself still needs explaining — a quote for unagreed scope will be argued with. Keep the validity window short (thirty days is common) and state what happens after it expires.</p>
        </div>
      </section>
    </>
  );
}
