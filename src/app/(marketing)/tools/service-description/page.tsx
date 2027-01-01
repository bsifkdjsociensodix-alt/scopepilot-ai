import type { Metadata } from "next";
import { AiTool } from "@/components/ai-tool";
import Link from "next/link";
import { Breadcrumbs, JsonLd, breadcrumbLd } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Service description writer: inclusions, exclusions, revisions",
  description:
    "Write a short, plain service description for your website or proposal. It states what the service covers, what it needs from the client and how it is priced.",
  path: "/tools/service-description",
});

export default function ServiceDescriptionPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Service description writer",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description:
              "Write a short, plain service description covering what the service includes, what the client provides and how it is priced.",
            url: `${SITE.url}/tools/service-description`,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          },
          breadcrumbLd([
            { name: "Home", path: "" },
            { name: "Free tools", path: "/tools" },
            { name: "Service description", path: "/tools/service-description" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What should a service description include?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Three things: what the service covers as counted items (pages, videos, rounds), what you need from the client (assets, logins, approvals and deadlines), and how it is priced. Anything not listed is excluded by default.",
                },
              },
              {
                "@type": "Question",
                name: "Is the service description writer free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. It runs in demo mode and labels its output. Nothing you type is stored on a server, and the text is editable before you use it.",
                },
              },
              {
                "@type": "Question",
                name: "How is a service description different from a sales paragraph?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sales copy promises outcomes. A service description defines deliverables: counted, bounded and priced. Clients accept prices more easily when the items are specific, and you are protected when they ask for more.",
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
              { label: "Service description" },
            ]}
          />
          <h1 className="display mt-4 text-4xl">Service description writer</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-text-muted">
            A service description should answer three things: what it covers, what you need from the
            client, and how the price works.
          </p>
        </div>
      </div>
      <section className="shell py-10">
        <AiTool task="service-description" />
      </section>
      <section className="border-t border-line bg-surface-sunken py-10">
        <div className="shell doc-prose max-w-prose">
          <h2>Keep it specific</h2>
          <p>
            “Beautiful design that converts” tells a client nothing. “Five page designs, two revision
            rounds, delivered in three weeks” tells them what they are buying. Specific copy also
            makes the price easier to accept.
          </p>
        </div>
      </section>
      <section className="shell py-10">
        <div className="doc-prose max-w-prose">
          <h2>Service description questions</h2>
          <h3>What should a service description include?</h3>
          <p>
            Three things: what the service covers as counted items (pages, videos, rounds), what
            you need from the client (assets, logins, approvals and deadlines), and how it is
            priced. Anything not listed is excluded by default.
          </p>
          <h3>Is the service description writer free?</h3>
          <p>
            Yes. It runs in demo mode and labels its output. Nothing you type is stored on a
            server, and the text is editable before you use it.
          </p>
          <h3>How is a service description different from a sales paragraph?</h3>
          <p>
            Sales copy promises outcomes. A service description defines deliverables: counted,
            bounded and priced. Clients accept prices more easily when the items are specific, and
            you are protected when they ask for more. For the full document structure around the
            description, see the{" "}
            <Link
              href="/resources/proposal-checklist"
              className="font-medium text-accent-strong underline underline-offset-2 hover:text-text"
            >
              proposal checklist
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
