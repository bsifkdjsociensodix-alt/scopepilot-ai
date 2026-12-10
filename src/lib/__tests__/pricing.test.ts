import { describe, expect, it } from "vitest";
import {
  calculateTotals,
  formatMoney,
  impliedRate,
  lineAmount,
  suggestMilestones,
} from "../pricing";
import type { LineItem } from "../types";

const item = (over: Partial<LineItem> = {}): LineItem => ({
  id: "a",
  label: "Design",
  quantity: 1,
  unitPrice: 1000,
  kind: "service",
  ...over,
});

describe("lineAmount", () => {
  it("multiplies quantity by unit price", () => {
    expect(lineAmount(item({ quantity: 3, unitPrice: 250 }))).toBe(750);
  });

  it("rounds to two decimals", () => {
    expect(lineAmount(item({ quantity: 3, unitPrice: 0.1 }))).toBe(0.3);
  });
});

describe("calculateTotals", () => {
  it("sums service lines and applies tax", () => {
    const totals = calculateTotals({
      mode: "fixed",
      lineItems: [item(), item({ id: "b", label: "Build", unitPrice: 2000 })],
      discountPercent: 0,
      taxPercent: 10,
      hourlyRate: 0,
      estimatedHours: 0,
    });
    expect(totals.subtotal).toBe(3000);
    expect(totals.discount).toBe(0);
    expect(totals.tax).toBe(300);
    expect(totals.total).toBe(3300);
    expect(totals.deposit).toBe(1650);
  });

  it("uses rate x hours in hourly mode and ignores line prices", () => {
    const totals = calculateTotals({
      mode: "hourly",
      lineItems: [item({ unitPrice: 99999 })],
      discountPercent: 0,
      taxPercent: 0,
      hourlyRate: 90,
      estimatedHours: 40,
    });
    expect(totals.subtotal).toBe(3600);
    expect(totals.total).toBe(3600);
  });

  it("applies percentage and item discounts without going below zero", () => {
    const totals = calculateTotals({
      mode: "fixed",
      lineItems: [item({ unitPrice: 1000 }), item({ id: "d", label: "Discount", quantity: 1, unitPrice: -150, kind: "discount" })],
      discountPercent: 10,
      taxPercent: 0,
      hourlyRate: 0,
      estimatedHours: 0,
    });
    // 1000 base - 150 item discount - 100 percent discount
    expect(totals.subtotal).toBe(1000);
    expect(totals.discount).toBe(250);
    expect(totals.total).toBe(750);
  });

  it("clamps discount above the base", () => {
    const totals = calculateTotals({
      mode: "fixed",
      lineItems: [item({ unitPrice: 500 })],
      discountPercent: 100,
      taxPercent: 20,
      hourlyRate: 0,
      estimatedHours: 0,
    });
    expect(totals.discount).toBe(500);
    expect(totals.taxable).toBe(0);
    expect(totals.tax).toBe(0);
    expect(totals.total).toBe(0);
  });

  it("does not produce NaN from invalid input", () => {
    const totals = calculateTotals({
      mode: "fixed",
      lineItems: [item({ quantity: Number.NaN, unitPrice: 100 })],
      discountPercent: Number.NaN,
      taxPercent: Number.NaN,
      hourlyRate: 0,
      estimatedHours: 0,
    });
    expect(Number.isFinite(totals.total)).toBe(true);
    expect(totals.total).toBe(0);
  });
});

describe("suggestMilestones", () => {
  it("splits fixed pricing 40/35/25 and sums to the total", () => {
    const parts = suggestMilestones(1000, "fixed");
    expect(parts.map((p) => p.percent)).toEqual([40, 35, 25]);
    expect(parts.reduce((s, p) => s + p.amount, 0)).toBe(1000);
  });

  it("splits hourly pricing 40/30/30", () => {
    expect(suggestMilestones(900, "hourly").map((p) => p.percent)).toEqual([40, 30, 30]);
  });
});

describe("impliedRate", () => {
  it("warns on a low effective rate", () => {
    const result = impliedRate(400, 40);
    expect(result.rate).toBe(10);
    expect(result.note).toContain("low");
  });

  it("handles zero hours safely", () => {
    const result = impliedRate(1000, 0);
    expect(result.rate).toBe(0);
    expect(result.note).toContain("hour estimate");
  });
});

describe("formatMoney", () => {
  it("uses the right symbol and grouping", () => {
    expect(formatMoney(1234.5, "USD")).toBe("$1,234.50");
    expect(formatMoney(1234.5, "EUR")).toBe("€1,234.50");
    expect(formatMoney(1234.5, "GBP")).toBe("£1,234.50");
  });

  it("uses no decimals for INR", () => {
    expect(formatMoney(1234.5, "INR")).toBe("₹1,235");
  });
});
