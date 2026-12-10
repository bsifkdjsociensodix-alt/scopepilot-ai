import type { Metadata } from "next";
import { AiTool } from "@/components/ai-tool";
import { Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = {
  title: "Client email and follow-up writer",
  description:
    "Write a short proposal email or a polite follow-up. Each draft asks for one clear reply and avoids pressure tactics or invented urgency.",
  alternates: { canonical: "/tools/email-writer" },
};

export default function EmailWriterPage() {
  return (
    <>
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
    </>
  );
}
