"use client";

import Link from "next/link";
import { EmptyState } from "@/components/ui";
import { StatusBadge } from "@/components/status";
import { IconArrow, IconDoc, IconPlus, IconUsers } from "@/components/icons";
import { formatMoney } from "@/lib/pricing";
import { useWorkspace } from "@/lib/store";
import { TEMPLATES } from "@/lib/templates";
import { categoryTone, TONE } from "@/lib/tones";

export default function WorkspaceOverview() {
  const { proposals, clients } = useWorkspace();
  const active = proposals.filter((p) => p.status === "draft" || p.status === "sent");
  const accepted = proposals.filter((p) => p.status === "accepted");
  const pipeline = active.reduce((sum, p) => sum + (p.brief.budget || 0), 0);
  const won = accepted.reduce((sum, p) => sum + (p.brief.budget || 0), 0);
  const recent = [...proposals]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 5);

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-text-faint">Overview</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">Your workspace</h1>
          <p className="mt-1 text-sm text-text-muted">
            Drafts, live proposals and the money still in play.
          </p>
        </div>
        <Link href="/app/proposals/new" className="btn btn-primary">
          <IconPlus />
          New proposal
        </Link>
      </div>

      <dl className="mt-6 grid gap-3 sm:grid-cols-3">
        {[
          { label: "Active proposals", value: String(active.length), note: "Draft or sent", border: "border-l-accent", tone: "text-accent-strong" },
          { label: "Value in play", value: formatMoney(pipeline, "USD"), note: "Sum of budgets, mixed currencies not converted", border: "border-l-teal", tone: "text-teal" },
          { label: "Accepted value", value: formatMoney(won, "USD"), note: `${accepted.length} accepted proposal${accepted.length === 1 ? "" : "s"}`, border: "border-l-amber", tone: "text-amber" },
        ].map((stat) => (
          <div key={stat.label} className={`card border-l-2 p-4 ${stat.border}`}>
            <dt className="text-[12px] font-medium text-text-faint">{stat.label}</dt>
            <dd className={`tabular mt-1.5 text-xl font-semibold ${stat.tone}`}>{stat.value}</dd>
            <p className="mt-1 text-[11px] leading-4 text-text-faint">{stat.note}</p>
          </div>
        ))}
      </dl>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[15px] font-semibold">Recent proposals</h2>
            <Link href="/app/proposals" className="text-[13px] font-medium text-accent-strong hover:underline">
              View all
            </Link>
          </div>
          {recent.length === 0 ? (
            <EmptyState
              icon={<IconDoc className="h-6 w-6" />}
              title="No proposals yet"
              body="Start from a template. The builder fills the scope and pricing from your brief, and you can change every line."
              action={
                <Link href="/app/proposals/new" className="btn btn-primary">
                  Build your first proposal
                </Link>
              }
            />
          ) : (
            <ul className="card divide-y divide-line overflow-hidden">
              {recent.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/app/proposals/${p.id}`}
                    className="flex items-center justify-between gap-3 px-4 py-3.5 hover:bg-surface-sunken"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {p.brief.projectTitle || "Untitled project"}
                      </p>
                      <p className="mt-0.5 truncate text-[12px] text-text-muted">
                        {p.brief.clientCompany || p.brief.clientName || "No client"} ·{" "}
                        {formatMoney(p.brief.budget, p.brief.currency)}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <StatusBadge status={p.status} />
                      <IconArrow className="h-4 w-4 text-text-faint" />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-6">
            <h2 className="mb-3 text-[15px] font-semibold">Start from a template</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {TEMPLATES.slice(0, 4).map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/app/proposals/new?template=${t.slug}`}
                    className="card flex items-center justify-between gap-3 p-3.5 text-[13px] hover:bg-surface-sunken"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${TONE[categoryTone(t.category)].dot}`} />
                      <span className="truncate font-medium">{t.name}</span>
                    </span>
                    <IconArrow className="h-3.5 w-3.5 shrink-0 text-text-faint" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <aside className="space-y-4">
          <div className="card p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[13px] font-semibold">Clients</h2>
              <IconUsers className="h-4 w-4 text-text-faint" />
            </div>
            <p className="tabular mt-2 text-xl font-semibold">{clients.length}</p>
            <p className="mt-1 text-[12px] text-text-muted">
              Add a client record to keep notes and proposal history in one place.
            </p>
            <Link href="/app/clients" className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium text-accent-strong hover:underline">
              Open clients
              <IconArrow className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="card p-4">
            <h2 className="text-[13px] font-semibold">Before you send</h2>
            <ul className="mt-2 space-y-2 text-[12px] leading-5 text-text-muted">
              <li>Count the deliverables. A number cannot be argued with.</li>
              <li>Name the revision rounds and the price of an extra round.</li>
              <li>List the exclusions, including third-party costs.</li>
              <li>Check the effective hourly rate in the pricing tab.</li>
              <li>Export the PDF and read it on a phone.</li>
            </ul>
          </div>

          <div className="rounded-card border border-[#ded6fb] bg-accent-soft/60 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-strong">
              Demo mode
            </p>
            <p className="mt-1 text-[12px] leading-5 text-text-muted">
              The writer uses fixed rules, not a language model. Add a server key to enable live
              generation. The label on each result always shows which one ran.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
