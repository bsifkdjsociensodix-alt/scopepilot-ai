import type { Metadata } from "next";
import { AiTool } from "@/components/ai-tool";
import { Breadcrumbs, JsonLd, breadcrumbLd } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Service description writer for freelancers",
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
    </>
  );
}
