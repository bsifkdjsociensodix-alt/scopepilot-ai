import type { CurrencyCode, LineItem, PricingMode, Totals } from "./types";

export const CURRENCIES: { code: CurrencyCode; label: string; symbol: string }[] = [
  { code: "USD", label: "US Dollar", symbol: "$" },
  { code: "EUR", label: "Euro", symbol: "€" },
  { code: "GBP", label: "British Pound", symbol: "£" },
  { code: "CAD", label: "Canadian Dollar", symbol: "CA$" },
  { code: "AUD", label: "Australian Dollar", symbol: "A$" },
  { code: "NZD", label: "New Zealand Dollar", symbol: "NZ$" },
  { code: "SGD", label: "Singapore Dollar", symbol: "S$" },
  { code: "AED", label: "UAE Dirham", symbol: "AED " },
  { code: "INR", label: "Indian Rupee", symbol: "₹" },
  { code: "BRL", label: "Brazilian Real", symbol: "R$" },
  { code: "ZAR", label: "South African Rand", symbol: "R" },
];

export function currencySymbol(code: CurrencyCode): string {
  return CURRENCIES.find((c) => c.code === code)?.symbol ?? "$";
}

export function formatMoney(amount: number, code: CurrencyCode): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const decimals = code === "INR" ? 0 : 2;
  return `${currencySymbol(code)}${safe.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

export function lineAmount(item: LineItem): number {
  const quantity = Number.isFinite(item.quantity) ? item.quantity : 0;
  const price = Number.isFinite(item.unitPrice) ? item.unitPrice : 0;
  return round2(quantity * price);
}

export function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export type PricingInput = {
  mode: PricingMode;
  lineItems: LineItem[];
  discountPercent: number;
  taxPercent: number;
  hourlyRate: number;
  estimatedHours: number;
};

export function calculateTotals(input: PricingInput): Totals {
  const services = input.lineItems.filter((i) => i.kind !== "discount");
  const serviceTotal = services.reduce((sum, i) => sum + lineAmount(i), 0);
  const itemDiscounts = input.lineItems
    .filter((i) => i.kind === "discount")
    .reduce((sum, i) => sum + Math.abs(lineAmount(i)), 0);

  let base = serviceTotal;
  if (input.mode === "hourly") {
    base = round2(input.hourlyRate * input.estimatedHours);
  }

  const percentDiscount = round2(base * (clamp(input.discountPercent, 0, 100) / 100));
  const discount = round2(Math.min(base, itemDiscounts + percentDiscount));
  const taxable = round2(Math.max(0, base - discount));
  const tax = round2(taxable * (clamp(input.taxPercent, 0, 100) / 100));
  const total = round2(taxable + tax);

  return {
    subtotal: round2(base),
    discount,
    taxable,
    tax,
    total,
    deposit: round2(total * 0.5),
  };
}

/** Suggested milestone split for fixed project pricing. */
export function suggestMilestones(total: number, mode: PricingMode) {
  const split =
    mode === "hourly"
      ? [
          { name: "Kickoff and first sprint", percent: 40 },
          { name: "Mid-project delivery", percent: 30 },
          { name: "Final handoff", percent: 30 },
        ]
      : [
          { name: "Kickoff and discovery", percent: 40 },
          { name: "Design and build", percent: 35 },
          { name: "Launch and handoff", percent: 25 },
        ];
  const amounts = split.map((s) => round2((total * s.percent) / 100));
  // Absorb rounding drift into the last milestone so parts always sum to total.
  const drift = round2(total - amounts.reduce((sum, a) => sum + a, 0));
  if (amounts.length > 0) amounts[amounts.length - 1] = round2(amounts[amounts.length - 1] + drift);
  return split.map((s, i) => ({ ...s, amount: amounts[i] }));
}

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/**
 * Sanity check the price against the estimated hours.
 * Returns the implied hourly rate and a plain-language note.
 */
export function impliedRate(
  total: number,
  estimatedHours: number,
): { rate: number; note: string } {
  if (estimatedHours <= 0) {
    return { rate: 0, note: "Add an hour estimate to see the effective rate." };
  }
  const rate = round2(total / estimatedHours);
  let note = `This price equals about ${rate.toFixed(0)} per hour across ${estimatedHours} estimated hours.`;
  if (rate < 25) note += " That is low for most skilled creative work.";
  return { rate, note };
}
