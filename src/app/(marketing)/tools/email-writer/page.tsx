import type { Metadata } from "next";
import { AiTool } from "@/components/ai-tool";
import { Breadcrumbs, JsonLd, breadcrumbLd } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Client email writer: cover letter & polite follow-up",
  description:
    "Write a short proposal email or a polite follow-up. Each draft asks for one clear reply and avoids pressure tactics or invented urgency.",
  path: "/tools/email-writer",
});

export default function EmailWriterPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Client email and follow-up writer",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description:
              "Write a short proposal email or a polite follow-up that asks for one clear reply.",
            url: `${SITE.url}/tools/email-writer`,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          },
          breadcrumbLd([
            { name: "Home", path: "" },
            { name: "Free tools", path: "/tools" },
            { name: "Email writer", path: "/tools/email-writer" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What does the email writer produce?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Two short drafts: a proposal cover email that sends the document, and a polite follow-up that asks for one clear reply. Pick a tone for each, and tell the follow-up how many days have passed.",
                },
              },
            {
                "@type": "Question",
                name: "Is the email writer free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. It runs in demo mode and labels its output. Nothing you type is stored on a server, and every draft is editable before you copy it.",
                },
              },
            {
                "@type": "Question",
                name: "How do I follow up without pressure?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Give the client two easy answers — proceed, or change the scope — and a clear next step. Never invent a deadline or a discount that does not exist; a false deadline is a quick way to lose a referral.",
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
              { label: "Email writer" },
            ]}
          />
          <h1 className="display mt-4 text-4xl">Client email and follow-up writer</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-text-muted">
            One email to send the proposal, one to follow up. Both ask for a clear answer instead of
            “let me know what you think”.
          </p>
        </div>
      </div>
      <section className="shell py-10">
        <div className="grid gap-5 lg:grid-cols-2 lg:items-start">
          <div>
            <h2 className="mb-3 text-[15px] font-semibold">Proposal email</h2>
            <AiTool task="client-email" />
          </div>
          <div>
            <h2 className="mb-3 text-[15px] font-semibold">Follow-up email</h2>
            <AiTool task="follow-up" />
          </div>
        </div>
      </section>
      <section className="border-t border-line bg-surface-sunken py-10">
        <div className="shell doc-prose max-w-prose">
          <h2>Follow up without pressure</h2>
          <p>
            A follow-up is a service to a busy client. Give them two easy answers: not now, or change
            the scope. Vague chasing creates work for both sides.
          </p>
          <p>
            Never invent a deadline or a discount that does not exist. A false deadline is a quick way
            to lose a referral.
          </p>
        </div>
      </section>
      <section className="shell py-10">
        <div className="doc-prose max-w-prose">
          <h2>Email writer questions</h2>
          <h3>What does the email writer produce?</h3>
          <p>Two short drafts: a proposal cover email that sends the document, and a polite follow-up that asks for one clear reply. Pick a tone for each, and tell the follow-up how many days have passed.</p>
          <h3>Is the email writer free?</h3>
          <p>Yes. It runs in demo mode and labels its output. Nothing you type is stored on a server, and every draft is editable before you copy it.</p>
          <h3>How do I follow up without pressure?</h3>
          <p>Give the client two easy answers — proceed, or change the scope — and a clear next step. Never invent a deadline or a discount that does not exist; a false deadline is a quick way to lose a referral.</p>
        </div>
      </section>
    </>
  );
}
