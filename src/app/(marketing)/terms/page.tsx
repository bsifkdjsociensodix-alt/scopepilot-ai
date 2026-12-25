import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = pageMeta({
  title: "Terms of service",
  description:
    "The terms for using ScopePilot AI: acceptable use, no legal or tax advice, intellectual property, availability and liability.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      description="The rules for using ScopePilot AI."
      updated="10 December 2026"
      intro="These terms cover your use of ScopePilot AI. By using the service, you agree to them. If you do not agree, do not use the service."
      sections={[
        {
          heading: "The service",
          paras: [
            "ScopePilot AI is a proposal workspace for freelancers and small studios. It helps you write, price, present and export client proposals.",
            "This build stores proposals in your browser. It is provided as a working product in development. Features may change, and data stored only in a browser can be lost.",
          ],
        },
        {
          heading: "No professional advice",
          paras: [
            "The service does not provide legal, tax, accounting or financial advice. Proposal text, revision clauses, tax fields and pricing suggestions are starting points.",
            "You are responsible for the contracts you send, the prices you set and the tax you charge. Have your terms reviewed by a qualified professional.",
          ],
        },
        {
          heading: "Your content",
          paras: [
            "You keep ownership of the text, client data and files you put into the service. You grant us the limited permission needed to process a request and return a result.",
            "You must have the right to use any client information you enter. Do not enter personal data you are not permitted to process.",
          ],
        },
        {
          heading: "Acceptable use",
          bullets: [
            "Do not use the service to send unlawful, deceptive or harassing content.",
            "Do not attempt to break authentication, rate limits or access controls.",
            "Do not use the service to generate spam, fake reviews or misleading claims.",
            "Do not resell the service as your own product without written permission.",
            "Do not upload malware or attempt to disrupt the service.",
          ],
        },
        {
          heading: "AI output",
          paras: [
            "AI-assisted text can be wrong. It may contain inaccurate statements or unsuitable clauses. Read and edit every result before you send it to a client.",
            "Demo mode uses fixed rules, not a language model. The interface labels which mode produced a result.",
          ],
        },
        {
          heading: "Availability and changes",
          paras: [
            "We aim to keep the service available but do not guarantee uninterrupted access. Maintenance, provider outages and hosting issues can interrupt it.",
            "We may change or remove features. Where a change would remove access to paid functionality, we will give reasonable notice.",
          ],
        },
        {
          heading: "Limitation of liability",
          paras: [
            "To the extent permitted by law, the service is provided as is. We are not liable for lost profits, lost client work, lost data stored in a browser, or indirect damages.",
            "Nothing in these terms limits liability that cannot be limited by law.",
          ],
        },
        {
          heading: "Governing law and contact",
          paras: [
            "These terms are governed by the laws of the operator's place of business. The operator will publish its legal entity details before it sells paid plans.",
            "Questions: bilalbuledi778@gmail.com.",
          ],
        },
      ]}
    />
  );
}
