import Link from "next/link";
import type { Metadata } from "next";
import { IconArrow, IconCalc, IconClock, IconDoc, IconScope, IconPen, IconShield } from "@/components/icons";

export const metadata: Metadata = { title: "Tools" };

const TOOLS = [
  { href: "/tools/proposal-health-check", icon: <IconShield />, name: "Proposal health check", body: "Score a draft on 12 scope, price and process signals." },
  { href: "/tools/scope-creep-calculator", icon: <IconCalc />, name: "Scope creep calculator", body: "Measure the extra hours you worked for free." },
  { href: "/tools/pricing-calculator", icon: <IconCalc />, name: "Pricing calculator", body: "Check a price and the effective hourly rate." },
  { href: "/tools/quote-generator", icon: <IconDoc />, name: "Quote generator", body: "An itemised quote you can print." },
  { href: "/tools/scope-generator", icon: <IconScope />, name: "Scope generator", body: "Turn deliverables into a scope statement." },
  { href: "/tools/timeline-generator", icon: <IconClock />, name: "Timeline generator", body: "Four phases with review and handover." },
  { href: "/tools/service-description", icon: <IconPen />, name: "Service description", body: "Plain copy for a service page." },
  { href: "/tools/email-writer", icon: <IconDoc />, name: "Email writer", body: "Proposal email and follow-up." },
];

export default function AppToolsPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="eyebrow text-text-faint">Tools</p>
      <h1 className="mt-1 text-2xl font-semibold tracking-tight">Workspace tools</h1>
      <p className="mt-1 text-sm text-text-muted">
        These open the public tools. They do not read your workspace data.
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {TOOLS.map((t) => (
          <li key={t.href}>
            <Link href={t.href} className="card flex items-start gap-3 p-4 hover:bg-white">
              <span className="mt-0.5 text-accent">{t.icon}</span>
              <span className="flex-1">
                <span className="block text-[13px] font-semibold">{t.name}</span>
                <span className="mt-0.5 block text-[12px] leading-5 text-text-muted">{t.body}</span>
              </span>
              <IconArrow className="mt-0.5 h-4 w-4 text-text-faint" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
