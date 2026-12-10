import type { Proposal } from "@/lib/types";

const MAP = {
  draft: { label: "Draft", class: "text-text-muted bg-surface-sunken border-line" },
  sent: { label: "Sent", class: "text-[#1d4ed8] bg-[#eff4ff] border-[#d3e0fb]" },
  accepted: { label: "Accepted", class: "text-[var(--positive)] bg-[#edf7f2] border-[#cfe9dd]" },
  declined: { label: "Declined", class: "text-danger bg-[#fdf1f2] border-[#f3d3d7]" },
} as const;

export function StatusBadge({ status }: { status: Proposal["status"] }) {
  const s = MAP[status];
  return (
    <span className={`inline-flex items-center rounded-pill border px-2 py-0.5 text-[11px] font-medium ${s.class}`}>
      {s.label}
    </span>
  );
}
