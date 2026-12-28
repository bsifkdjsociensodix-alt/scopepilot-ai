"use client";

import { useMemo, useState } from "react";
import { TextField, SelectField } from "./form";
import { CURRENCIES, formatMoney, impliedRate, suggestMilestones } from "@/lib/pricing";
import type { CurrencyCode, PricingMode } from "@/lib/types";

function amountError(
  raw: string,
  label: string,
  opts?: { percent?: boolean; allowZero?: boolean },
): string | undefined {
  const trimmed = raw.trim();
  if (trimmed === "") return `Enter the ${label}.`;
  const n = Number(trimmed);
  if (!Number.isFinite(n)) return "Enter a valid number.";
  if (n < 0) return `The ${label} can't be negative.`;
  if (opts?.percent && n > 100) return "Enter a percentage between 0 and 100.";
  if (!opts?.percent && n > 1_000_000_000_000)
    return "That number looks too large — check for extra zeros.";
  return undefined;
}

export function PricingCalculator() {
  const [mode, setMode] = useState<PricingMode>("fixed");
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [price, setPrice] = useState("4500");
  const [rate, setRate] = useState("95");
  const [hours, setHours] = useState("48");
  const [discount, setDiscount] = useState("0");
  const [tax, setTax] = useState("0");

  const values = {
    price: Math.max(0, Number(price) || 0),
    rate: Math.max(0, Number(rate) || 0),
    hours: Math.max(0, Number(hours) || 0),
    discount: Math.min(100, Math.max(0, Number(discount) || 0)),
    tax: Math.min(100, Math.max(0, Number(tax) || 0)),
  };

  // Inline validation: calculations always use safe clamped values above,
  // but the user sees a specific message instead of a silent correction.
  const priceError = amountError(price, mode === "hourly" ? "hourly rate" : "project price");
  const hoursError = amountError(hours, "estimated hours", { allowZero: true });
  const discountError = amountError(discount, "discount", { percent: true });
  const taxError = amountError(tax, "tax rate", { percent: true });

  // The calculator has no line items, so the base comes from the mode.
  const base = mode === "hourly" ? values.rate * values.hours : values.price;
  const computed = useMemo(() => {
    const discountAmount = (base * values.discount) / 100;
    const taxable = Math.max(0, base - discountAmount);
    const taxAmount = (taxable * values.tax) / 100;
    const total = taxable + taxAmount;
    return {
      discountAmount,
      taxable,
      taxAmount,
      total,
      deposit: total / 2,
    };
  }, [base, values.discount, values.tax]);

  const effective = impliedRate(computed.taxable, values.hours);
  const milestones = suggestMilestones(computed.total, mode);

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_0.85fr] lg:items-start">
      <div className="card p-5 sm:p-6">
        <div role="radiogroup" aria-label="Pricing model" className="grid gap-2 sm:grid-cols-3">
          {(
            [
              ["fixed", "Fixed", "One project price"],
              ["hourly", "Hourly", "Rate × hours"],
              ["milestone", "Milestone", "Split by phase"],
            ] as [PricingMode, string, string][]
          ).map(([value, label, note]) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={mode === value}
              onClick={() => setMode(value)}
              className={`rounded-lg border p-3 text-left ${
                mode === value ? "border-accent bg-accent-soft/50" : "border-line hover:bg-surface-sunken"
              }`}
            >
              <span className="block text-[13px] font-semibold">{label}</span>
              <span className="mt-0.5 block text-[11px] text-text-muted">{note}</span>
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <SelectField
            label="Currency"
            value={currency}
            onChange={(v) => setCurrency(v as CurrencyCode)}
            options={CURRENCIES.map((c) => ({ value: c.code, label: `${c.code} — ${c.label}` }))}
          />
          {mode === "hourly" ? (
            <TextField label="Hourly rate" type="number" inputMode="decimal" min={0} value={rate} onChange={setRate} error={priceError} />
          ) : (
            <TextField label="Project price" type="number" inputMode="decimal" min={0} value={price} onChange={setPrice} error={priceError} />
          )}
          <TextField
            label="Estimated hours"
            type="number"
            inputMode="decimal"
            min={0}
            value={hours}
            onChange={setHours}
            hint="Your honest estimate, not the number the client wants."
            error={hoursError}
          />
          <TextField label="Discount (%)" type="number" inputMode="decimal" min={0} max={100} value={discount} onChange={setDiscount} error={discountError} />
          <TextField
            label="Estimated tax (%)"
            type="number"
            inputMode="decimal"
            min={0}
            max={100}
            value={tax}
            onChange={setTax}
            hint="Enter your own rate. This tool does not know your tax rules."
            error={taxError}
          />
        </div>
      </div>

      <div className="space-y-3">
        <div className="card p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-text-faint">
            Quote summary
          </p>
          <dl className="mt-3 space-y-1.5 text-[13px]">
            <Row label={mode === "hourly" ? `${values.hours} h × ${formatMoney(values.rate, currency)}` : "Base price"} value={formatMoney(base, currency)} />
            <Row label={`Discount ${values.discount}%`} value={`−${formatMoney(computed.discountAmount, currency)}`} />
            <Row label={`Estimated tax ${values.tax}%`} value={formatMoney(computed.taxAmount, currency)} />
            <div className="flex items-baseline justify-between border-t border-line pt-2 text-base font-semibold">
              <dt>Total</dt>
              <dd className="tabular">{formatMoney(computed.total, currency)}</dd>
            </div>
            <Row label="Suggested deposit (50%)" value={formatMoney(computed.deposit, currency)} />
          </dl>
          <p className="mt-3 rounded-md bg-surface-sunken px-3 py-2 text-[12px] leading-5 text-text-muted">
            {effective.note}
          </p>
        </div>

        <div className="card p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-text-faint">
            Milestone split
          </p>
          <ul className="mt-3 space-y-2">
            {milestones.map((m) => (
              <li key={m.name} className="flex items-center justify-between gap-2 text-[13px]">
                <span className="text-text-muted">
                  {m.name} <span className="text-text-faint">· {m.percent}%</span>
                </span>
                <span className="tabular font-medium">{formatMoney(m.amount, currency)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[11px] leading-5 text-text-faint">
            Adjust the split in the proposal editor. This is a suggestion, not a payment term.
          </p>
        </div>

        <p className="px-1 text-[11px] leading-5 text-text-faint">
          Tax amounts are estimates based on the rate you enter. ScopePilot does not provide tax
          advice or country tax rates.
        </p>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-text-muted">{label}</dt>
      <dd className="tabular">{value}</dd>
    </div>
  );
}
