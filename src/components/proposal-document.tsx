import { formatMoney } from "@/lib/pricing";
import { calculateTotals } from "@/lib/pricing";
import type { LineItem, Proposal } from "@/lib/types";

const THEME = {
  navy: {
    cover: "bg-[#101312] text-white",
    ink: "text-[#101312]",
    rule: "border-[#dfe1dc]",
    accent: "text-[#24483d]",
    chip: "bg-[#101312] text-white",
    tableHead: "bg-[#f2f2ee]",
    muted: "text-[#5f6863]",
  },
  ivory: {
    cover: "bg-[#f7f2e8] text-[#20180f]",
    ink: "text-[#20180f]",
    rule: "border-[#e2d9c8]",
    accent: "text-[#8a5a1f]",
    chip: "bg-[#20180f] text-[#f7f2e8]",
    tableHead: "bg-[#f2ebdd]",
    muted: "text-[#6b6152]",
  },
  graphite: {
    cover: "bg-[#1b1d21] text-white",
    ink: "text-[#1b1d21]",
    rule: "border-[#dcdee3]",
    accent: "text-[#333a37]",
    chip: "bg-[#1b1d21] text-white",
    tableHead: "bg-[#f2f3f5]",
    muted: "text-[#5f6863]",
  },
} as const;

function lineTotal(item: LineItem) {
  return item.quantity * item.unitPrice;
}

export function ProposalDocument({
  proposal,
  layout = "classic",
  compact = false,
  embedded = false,
}: {
  proposal: Proposal;
  layout?: "classic" | "editorial" | "sidebar" | "checklist";
  compact?: boolean;
  /** True when shown inside a page that already has its own h1. */
  embedded?: boolean;
}) {
  const Title = embedded ? "h2" : "h1";
  const t = THEME[proposal.theme] ?? THEME.navy;
  const { brief, sections, lineItems, milestones } = proposal;
  const totals = calculateTotals({
    mode: brief.pricingMode,
    lineItems,
    discountPercent: brief.discountPercent,
    taxPercent: brief.taxPercent,
    hourlyRate: brief.hourlyRate,
    estimatedHours: brief.estimatedHours,
  });
  const client = brief.clientCompany || brief.clientName || "Client";
  const date = new Date(proposal.createdAt).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const services = lineItems.filter((i) => i.kind === "service");

  const summaryBlock = (
    <div className={`rounded-lg border p-4 ${t.rule}`}>
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] opacity-60">Total</p>
      <p className="tabular text-2xl font-semibold">{formatMoney(totals.total, brief.currency)}</p>
      <p className="mt-1 text-[11px] opacity-70">
        {brief.pricingMode === "hourly"
          ? `${brief.estimatedHours}h at ${formatMoney(brief.hourlyRate, brief.currency)}/h`
          : "Fixed price for the agreed scope"}
      </p>
      <p className="mt-3 text-[10px] uppercase tracking-[0.14em] opacity-60">Deposit</p>
      <p className="tabular text-sm font-medium">{formatMoney(totals.deposit, brief.currency)}</p>
    </div>
  );

  return (
    <article
      className={`proposal-doc overflow-hidden bg-white ${compact ? "rounded-lg border" : "rounded-xl border"} ${t.rule}`}
    >
      <header className={`doc-cover ${t.cover} px-6 ${compact ? "py-6" : "py-9"}`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">
              Proposal
            </p>
            <Title data-doc-title className={`mt-2 max-w-[34ch] font-semibold ${compact ? "text-lg" : "text-2xl"}`}>
              {brief.projectTitle || "Untitled project"}
            </Title>
            <p className="mt-3 text-xs opacity-80">
              Prepared for {client}
              {brief.clientName && brief.clientCompany ? ` · ${brief.clientName}` : ""}
            </p>
          </div>
          <div className="shrink-0 whitespace-nowrap text-right text-[10px] uppercase tracking-[0.14em] opacity-70">
            <p>{date}</p>
            <p className="mt-1">Valid 30 days</p>
          </div>
        </div>
        {layout === "sidebar" && !compact ? (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <CoverFact label="Services" value={`${services.length}`} />
            <CoverFact label="Deliverables" value={`${brief.deliverables.length}`} />
            <CoverFact label="Timeline" value={`${brief.timelineWeeks} wk`} />
            <CoverFact label="Revisions" value={`${brief.revisionRounds}`} />
          </div>
        ) : null}
      </header>

      <div className={layout === "sidebar" ? "grid lg:grid-cols-[1fr_220px]" : ""}>
        <div className={`px-6 ${compact ? "py-5" : "py-8"} space-y-7`}>
          {sections.map((section) => {
            if (section.id === "pricing") {
              return (
                <section key={section.id} className="space-y-3">
                  <SectionTitle index={sections.indexOf(section)} title={section.title} theme={t} />
                  {section.blocks.map((b, i) => (
                    <p key={i} className={`text-[13px] leading-6 ${t.muted}`}>
                      {b}
                    </p>
                  ))}
                  <PricingTable
                    lineItems={lineItems}
                    currency={brief.currency}
                    totals={totals}
                    theme={t}
                    compact={compact}
                  />
                  <div className="grid gap-2 sm:grid-cols-3">
                    {milestones.map((m) => (
                      <div key={m.id} className={`rounded-md border p-3 ${t.rule}`}>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] opacity-60">
                          {m.duration}
                        </p>
                        <p className="mt-1 text-xs font-medium">{m.name}</p>
                        <p className={`tabular mt-1 text-xs ${t.muted}`}>
                          {formatMoney(m.amount, brief.currency)}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              );
            }

            return (
              <section key={section.id}>
                <SectionTitle index={sections.indexOf(section)} title={section.title} theme={t} />
                {layout === "checklist" && section.id === "deliverables" ? (
                  <ul className="mt-2 space-y-1.5">
                    {section.bullets.map((b, i) => (
                      <li key={i} className="flex gap-2 text-[13px] leading-6">
                        <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${t.chip}`} />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <>
                    {section.blocks.map((b, i) => (
                      <p key={i} className="mt-1.5 text-[13px] leading-6">
                        {b}
                      </p>
                    ))}
                    {section.bullets.length ? (
                      <ul className="mt-2 space-y-1.5">
                        {section.bullets.map((b, i) => (
                          <li key={i} className="flex gap-2 text-[13px] leading-6">
                            <span className={`mt-[7px] h-1 w-1 shrink-0 rounded-full opacity-50 ${t.chip}`} />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </>
                )}
              </section>
            );
          })}

          <footer className={`border-t pt-5 text-[11px] ${t.rule} ${t.muted}`}>
            <p className="font-medium">
              {brief.clientCompany || brief.clientName || "Client"} ·{" "}
              {brief.projectTitle || "Project proposal"}
            </p>
            <p className="mt-1">
              This proposal is valid for 30 days. Prices are estimates for the scope listed and
              exclude third-party costs unless stated. Tax figures are estimates, not tax advice.
            </p>
          </footer>
        </div>

        {layout === "sidebar" ? (
          <aside className={`order-first border-b px-6 py-6 lg:order-none lg:border-b-0 lg:border-l ${t.rule}`}>
            <div className="lg:sticky lg:top-6 space-y-4">
              {summaryBlock}
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] opacity-60">
                  Includes
                </p>
                <ul className={`mt-2 space-y-1 text-[11px] leading-5 ${t.muted}`}>
                  {brief.deliverables.slice(0, 5).map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        ) : null}
      </div>
    </article>
  );
}

function CoverFact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-[0.14em] opacity-60">{label}</p>
      <p className="tabular mt-0.5 text-sm font-medium">{value}</p>
    </div>
  );
}

function SectionTitle({
  index,
  title,
  theme,
}: {
  index: number;
  title: string;
  theme: (typeof THEME)[keyof typeof THEME];
}) {
  return (
    <h2 className={`flex items-baseline gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] ${theme.ink}`}>
      <span className={`tabular text-[10px] font-medium opacity-40`}>
        {String(index + 1).padStart(2, "0")}
      </span>
      {title}
    </h2>
  );
}

function PricingTable({
  lineItems,
  currency,
  totals,
  theme,
  compact,
}: {
  lineItems: LineItem[];
  currency: Proposal["brief"]["currency"];
  totals: ReturnType<typeof calculateTotals>;
  theme: (typeof THEME)[keyof typeof THEME];
  compact?: boolean;
}) {
  return (
    <div className={`overflow-hidden rounded-md border ${theme.rule}`}>
      <table className="w-full border-collapse text-left text-[12px]">
        <thead className={theme.tableHead}>
          <tr>
            <th scope="col" className="px-3 py-2 font-medium">Item</th>
            {!compact ? <th scope="col" className="px-3 py-2 text-right font-medium">Qty</th> : null}
            <th scope="col" className="px-3 py-2 text-right font-medium">Price</th>
          </tr>
        </thead>
        <tbody>
          {lineItems.map((item) => (
            <tr key={item.id} className={`border-t ${theme.rule}`}>
              <td className="px-3 py-2">
                <span className="font-medium">{item.label}</span>
                {item.detail && !compact ? (
                  <span className={`mt-0.5 block text-[11px] ${theme.muted}`}>{item.detail}</span>
                ) : null}
              </td>
              {!compact ? <td className="tabular px-3 py-2 text-right">{item.quantity}</td> : null}
              <td className="tabular px-3 py-2 text-right">
                {formatMoney(lineTotal(item), currency)}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot className={theme.tableHead}>
          <tr className={`border-t ${theme.rule}`}>
            <td className="px-3 py-2" colSpan={compact ? 1 : 2}>Subtotal</td>
            <td className="tabular px-3 py-2 text-right">{formatMoney(totals.subtotal, currency)}</td>
          </tr>
          {totals.discount > 0 ? (
            <tr>
              <td className="px-3 py-2" colSpan={compact ? 1 : 2}>Discount</td>
              <td className="tabular px-3 py-2 text-right">−{formatMoney(totals.discount, currency)}</td>
            </tr>
          ) : null}
          {totals.tax > 0 ? (
            <tr>
              <td className="px-3 py-2" colSpan={compact ? 1 : 2}>Estimated tax</td>
              <td className="tabular px-3 py-2 text-right">{formatMoney(totals.tax, currency)}</td>
            </tr>
          ) : null}
          <tr className={`border-t ${theme.rule}`}>
            <td className="px-3 py-2 font-semibold" colSpan={compact ? 1 : 2}>Total</td>
            <td className="tabular px-3 py-2 text-right font-semibold">
              {formatMoney(totals.total, currency)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
