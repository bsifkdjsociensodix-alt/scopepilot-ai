import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = pageMeta({
  title: "Cookie policy",
  description:
    "What this build of ScopePilot AI stores in your browser, why, and how advertising cookies would be handled if ads are enabled.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie policy"
      description="Browser storage and cookies in this build."
      updated="10 December 2026"
      intro="This page explains what the current build stores in your browser. It also explains what would change if advertising is enabled later."
      sections={[
        {
          heading: "Cookies in this build",
          paras: [
            "This build sets no advertising cookies and no third-party tracking cookies.",
            "The hosting platform may set strictly necessary cookies for routing, load balancing or security. Those cookies do not identify you for marketing.",
          ],
        },
        {
          heading: "Local storage",
          paras: [
            "The workspace writes one local storage record called scopepilot.workspace.v1. It holds your proposals and client records so the app works without an account.",
            "Local storage is not a cookie and is not sent to a server with each request. It stays in your browser until you delete it.",
          ],
        },
        {
          heading: "Consent for advertising",
          paras: [
            "Advertising is disabled by default. If advertising is enabled, the operator must show a consent notice in regions where consent is required, and must not load advertising scripts before consent.",
            "Advertising must not appear inside the proposal editor, next to critical action buttons, or in login and checkout flows.",
          ],
        },
        {
          heading: "Analytics",
          paras: [
            "Analytics is not enabled in this build. If privacy-conscious analytics is added, this page will list the tool, the data it collects and how to opt out.",
          ],
        },
        {
          heading: "How to control storage",
          bullets: [
            "Clear site data in your browser settings to remove the workspace.",
            "Use a private window to start with empty storage each session.",
            "Block third-party scripts with a browser extension if you prefer.",
          ],
        },
        {
          heading: "Contact",
          paras: ["For questions about cookies or storage, email bilalbuledi778@gmail.com."],
        },
      ]}
    />
  );
}
