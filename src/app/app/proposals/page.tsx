"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/ui";
import { StatusBadge } from "@/components/status";
import { IconDoc, IconPlus, IconTrash } from "@/components/icons";
import { formatMoney } from "@/lib/pricing";
import { deleteProposal, useWorkspace } from "@/lib/store";
import type { Proposal } from "@/lib/types";

const FILTERS: { value: "all" | Proposal["status"]; label: string }[] = [
  { value: "all", label: "All" },
  { value: "draft", label: "Drafts" },
  { value: "sent", label: "Sent" },
  { value: "accepted", label: "Accepted" },
  { value: "declined", label: "Declined" },
];

export default function ProposalsPage() {
  const { proposals } = useWorkspace();
  const [filter, setFilter] = useState<"all" | Proposal["status"]>("all");
  const [query, setQuery] = useState("");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...proposals]
      .filter((p) => (filter === "all" ? true : p.status === filter))
      .filter((p) =>
        q
          ? `${p.brief.projectTitle} ${p.brief.clientName} ${p.brief.clientCompany}`
              .toLowerCase()
              .includes(q)
          : true,
      )
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [proposals, filter, query]);

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-text-faint">Proposals</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">All proposals</h1>
        </div>
        <Link href="/app/proposals/new" className="btn btn-primary">
          <IconPlus />
          New proposal
        </Link>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-1">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setFilter(f.value)}
              aria-pressed={filter === f.value}
              className={`rounded-pill border px-3 py-1.5 text-[12px] font-medium transition-colors ${
                filter === f.value
                  ? "border-accent bg-accent-soft text-accent-strong"
                  : "border-line bg-white text-text-muted hover:bg-surface-sunken"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="sm:w-64">
          <label htmlFor="proposal-search" className="sr-only">
            Search proposals
          </label>
          <input
            id="proposal-search"
            className="input"
            placeholder="Search client or project"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="mt-5">
        {shown.length === 0 ? (
          <EmptyState
            icon={<IconDoc className="h-6 w-6" />}
            title={proposals.length === 0 ? "No proposals yet" : "Nothing matches that filter"}
            body={
              proposals.length === 0
                ? "A proposal starts with a short brief. The builder then writes the sections you can edit."
                : "Change the filter or clear the search to see your other proposals."
            }
            action={
              proposals.length === 0 ? (
                <Link href="/app/proposals/new" className="btn btn-primary">
                  Build a proposal
                </Link>
              ) : (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    setFilter("all");
                    setQuery("");
                  }}
                >
                  Clear filters
                </button>
              )
            }
          />
        ) : (
          <ul className="card divide-y divide-line overflow-hidden">
            {shown.map((p) => (
              <li key={p.id} className="flex items-center gap-3 px-4 py-3.5 hover:bg-surface-sunken">
                <Link href={`/app/proposals/${p.id}`} className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {p.brief.projectTitle || "Untitled project"}
                  </p>
                  <p className="mt-0.5 truncate text-[12px] text-text-muted">
                    {p.brief.clientCompany || p.brief.clientName || "No client"} ·{" "}
                    {formatMoney(p.brief.budget, p.brief.currency)} · updated{" "}
                    {new Date(p.updatedAt).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                    })}
                  </p>
                </Link>
                <StatusBadge status={p.status} />
                <button
                  type="button"
                  className="rounded p-2 text-text-faint hover:bg-white hover:text-danger"
                  aria-label={`Delete ${p.brief.projectTitle || "proposal"}`}
                  onClick={() => {
                    if (window.confirm("Delete this proposal? This cannot be undone.")) {
                      deleteProposal(p.id);
                    }
                  }}
                >
                  <IconTrash />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
