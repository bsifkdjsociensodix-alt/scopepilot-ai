import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = pageMeta({
  title: "Refund policy",
  description:
    "Refund terms for ScopePilot AI. No paid plan is on sale in this build. This page states the policy that would apply when paid plans launch.",
  path: "/refund-policy",
});

export default function RefundPage() {
  return (
    <LegalPage
      title="Refund policy"
      description="Refund terms now and after paid plans launch."
      updated="10 December 2026"
      intro="No paid plan is on sale in this build, so no charge can be made and there is nothing to refund. This page states the policy that will apply when paid plans launch."
      sections={[
        {
          heading: "Current status",
          paras: [
            "The workspace is free to use. There is no checkout, no card field and no billing integration in this repository.",
            "If you see a page that asks for payment in the name of ScopePilot AI, do not pay. Report it to bilalbuledi778@gmail.com.",
          ],
        },
        {
          heading: "Planned policy for monthly plans",
          bullets: [
            "Cancel at any time from the billing settings. Access continues to the end of the paid period.",
            "Request a refund within 14 days of the first payment if the product did not work as described.",
            "Refunds after the first 14 days are at the operator's discretion, except where local law requires a refund.",
            "Renewal payments can be refunded if the request arrives before the renewal is used, within 7 days.",
          ],
        },
        {
          heading: "Planned policy for annual plans",
          bullets: [
            "Request a refund within 30 days of the first payment for a full refund.",
            "After 30 days, a pro-rata refund may be offered at the operator's discretion.",
            "Discounts and credits are not refundable in cash.",
          ],
        },
        {
          heading: "How to request a refund",
          paras: [
            "Email bilalbuledi778@gmail.com from the address on the account, with the invoice number and the reason. We aim to answer within three working days.",
            "Approved refunds return to the original payment method. Bank processing time is outside our control.",
          ],
        },
        {
          heading: "Statutory rights",
          paras: [
            "Nothing in this policy limits rights you have under consumer law in your country. If local law gives you a stronger right, that right applies.",
            "Business purchases may not have the same statutory protections as consumer purchases.",
          ],
        },
      ]}
    />
  );
}
