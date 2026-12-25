import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = pageMeta({
  title: "Privacy policy",
  description:
    "How ScopePilot AI handles proposal data, browser storage, server logs, AI requests and cookies. Written in plain language.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      description="How this build of ScopePilot AI handles your data."
      updated="10 December 2026"
      intro="This policy describes what the current build of ScopePilot AI does with data. It is written in plain language and covers browser storage, the AI route, server logs and cookies."
      sections={[
        {
          heading: "What we collect",
          paras: [
            "You can use the public pages and the free tools without an account. This build does not create user accounts and does not ask for a name, phone number or payment card.",
            "Proposal and client records that you create in the workspace are stored in your own browser using local storage. They are not sent to our server. If you clear your browser data, they are deleted.",
            "The four writing tools send the fields you type to our server route, which forwards them to the configured AI provider if one is set. In demo mode, the server returns rules-based text and does not call an external provider.",
          ],
        },
        {
          heading: "Why we use it",
          bullets: [
            "To provide the proposal builder, preview, pricing calculations and PDF export.",
            "To answer requests to the writing tools and return a result to your browser.",
            "To protect the service from abuse, using short-lived rate-limit counters.",
            "To understand coarse, aggregate page use if analytics is enabled by the operator.",
          ],
        },
        {
          heading: "Local browser storage",
          paras: [
            "The workspace stores a single record in localStorage under the key scopepilot.workspace.v1. It contains your proposals and client records. It stays on your device.",
            "This build has no sync, no shared database and no backup. Export a PDF before you clear site data or change device.",
          ],
        },
        {
          heading: "AI processing",
          paras: [
            "If the site operator sets a provider key on the server, text fields from a tool request are sent to that provider to produce a result. The provider's own terms and retention rules apply.",
            "We do not send your whole local workspace. A request contains only the fields you submit in that tool.",
            "No AI output is stored on our server by this build. Rate-limit counters store a coarse client key and a count, not your text.",
          ],
        },
        {
          heading: "Cookies and advertising",
          paras: [
            "This build sets no advertising or tracking cookies. The cookie policy explains what would change if advertising were enabled.",
            "Advertising is disabled unless an approved advertising client identifier is supplied at build time. When enabled, it appears only on editorial and resource pages, never inside the workspace or editor.",
          ],
        },
        {
          heading: "Your choices",
          bullets: [
            "Clear the workspace at any time by clearing site data for this domain.",
            "Use the workspace without the writing tools. The calculator and quote builder run fully in your browser.",
            "Contact us to ask a question about this policy.",
          ],
        },
        {
          heading: "Children",
          paras: [
            "The service is for business use and is not directed at children under 16. We do not knowingly collect data from children.",
          ],
        },
        {
          heading: "Changes and contact",
          paras: [
            "We will update this page when the data handling changes, and change the date at the top.",
            "For privacy questions, email bilalbuledi778@gmail.com.",
          ],
        },
      ]}
    />
  );
}
