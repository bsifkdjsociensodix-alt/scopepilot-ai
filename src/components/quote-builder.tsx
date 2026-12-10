"use client";

import { useEffect, useMemo, useState } from "react";
import { SelectField, TextField } from "./form";
import { IconPlus, IconTrash } from "./icons";
import { calculateTotals, CURRENCIES, formatMoney } from "@/lib/pricing";
import type { CurrencyCode, LineItem } from "@/lib/types";

const seed = (): LineItem[] => [
  { id: "q1", label: "Design and build", detail: "Agreed page list", quantity: 1, unitPrice: 3200, kind: "service" },
  { id: "q2", label: "Content migration", detail: "Up to 10 pages", quantity: 10, unitPrice: 45, kind: "service" },
];

export function QuoteBuilder() {
  const [client, setClient] = useState("Northwind Studio");
  const [project, setProject] = useState("Marketing website");
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [items, setItems] = useState<LineItem[]>(seed);
  const [discount, setDiscount] = useState("0");
  const [tax, setTax] = useState("0");
  const [validUntil, setValidUntil] = useState("");

  useEffect(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    setValidUntil(d.toISOString().slice(0, 10));
  }, []);

  const totals = useMemo(
    () =>
      calculateTotals({
        mode: "fixed",
        lineItems: items,
        discountPercent: Number(discount) || 0,
        taxPercent: Number(tax) || 0,
        hourlyRate: 0,
        estimatedHours: 0,
      }),
    [items, discount, tax],
  );

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr] lg:items-start">
      <div className="card p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Client" value={client} onChange={setClient} />
          <TextField label="Project" value={project} onChange={setProject} />
          <SelectField
            label="Currency"
            value={currency}
            onChange={(v) => setCurrency(v as CurrencyCode)}
            options={CURRENCIES.map((c) => ({ value: c.code, label: `${c.code} — ${c.label}` }))}
          />
          <div>
            <label className="field-label" htmlFor="valid-until">Valid until</label>
            <input
              id="valid-until"
              type="date"
              className="input"
              value={validUntil}
              onChange={(e) => setValidUntil(e.target.value)}
            />
          </div>
          <TextField label="Discount (%)" type="number" min={0} max={100} value={discount} onChange={setDiscount} />
          <TextField label="Estimated tax (%)" type="number" min={0} max={100} value={tax} onChange={setTax} />
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between">
            <h2 className="text-[13px] font-semibold">Line items</h2>
            <button
              type="button"
              className="btn btn-quiet !min-h-8 !py-1 text-[12px]"
              onClick={() =>
                setItems([
                  ...items,
                  { id: Math.random().toString(36).slice(2, 8), label: "New item", detail: "", quantity: 1, unitPrice: 0, kind: "service" },
                ])
              }
            >
              <IconPlus className="h-3.5 w-3.5" />
              Add item
            </button>
          </div>
          <ul className="mt-2 space-y-2">
            {items.map((item) => (
              <li key={item.id} className="rounded-lg border border-line p-2.5">
                <div className="grid gap-2 sm:grid-cols-[1fr_64px_88px_auto]">
                  <input
                    className="input"
                    value={item.label}
                    aria-label="Item name"
                    onChange={(e) => setItems(items.map((i) => (i.id === item.id ? { ...i, label: e.target.value } : i)))}
                  />
                  <input
                    className="input tabular"
                    type="number"
                    min={0}
                    aria-label={`Quantity for ${item.label}`}
                    value={item.quantity}
                    onChange={(e) => setItems(items.map((i) => (i.id === item.id ? { ...i, quantity: Number(e.target.value) || 0 } : i)))}
                  />
                  <input
                    className="input tabular"
                    type="number"
                    min={0}
                    aria-label={`Price for ${item.label}`}
                    value={item.unitPrice}
                    onChange={(e) => setItems(items.map((i) => (i.id === item.id ? { ...i, unitPrice: Number(e.target.value) || 0 } : i)))}
                  />
                  <button
                    type="button"
                    className="rounded p-2 text-text-faint hover:text-danger"
                    aria-label={`Remove ${item.label}`}
                    onClick={() => setItems(items.filter((i) => i.id !== item.id))}
                  >
                    <IconTrash />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div id="quote-print" className="rounded-card border border-line bg-white p-5">
        <div className="flex items-start justify-between gap-3 border-b border-line pb-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-text-faint">Quotation</p>
            <h2 className="mt-1 text-lg font-semibold">{project || "Project"}</h2>
            <p className="text-[12px] text-text-muted">For {client || "Client"}</p>
          </div>
          <div className="text-right text-[11px] text-text-muted">
            <p>Issued {new Date().toLocaleDateString("en-GB")}</p>
            {validUntil ? <p>Valid until {new Date(validUntil).toLocaleDateString("en-GB")}</p> : null}
          </div>
        </div>
        <table className="mt-3 w-full text-left text-[12px]">
          <thead>
            <tr className="text-text-faint">
              <th scope="col" className="py-1 font-medium">Item</th>
              <th scope="col" className="py-1 text-right font-medium">Qty</th>
              <th scope="col" className="py-1 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr key={i.id} className="border-t border-line">
                <td className="py-2">{i.label || "Item"}</td>
                <td className="tabular py-2 text-right">{i.quantity}</td>
                <td className="tabular py-2 text-right">{formatMoney(i.quantity * i.unitPrice, currency)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-line">
              <td colSpan={2} className="py-1.5 text-text-muted">Subtotal</td>
              <td className="tabular py-1.5 text-right">{formatMoney(totals.subtotal, currency)}</td>
            </tr>
            {totals.discount > 0 ? (
              <tr>
                <td colSpan={2} className="py-1.5 text-text-muted">Discount</td>
                <td className="tabular py-1.5 text-right">−{formatMoney(totals.discount, currency)}</td>
              </tr>
            ) : null}
            {totals.tax > 0 ? (
              <tr>
                <td colSpan={2} className="py-1.5 text-text-muted">Estimated tax</td>
                <td className="tabular py-1.5 text-right">{formatMoney(totals.tax, currency)}</td>
              </tr>
            ) : null}
            <tr className="border-t border-line font-semibold">
              <td colSpan={2} className="py-2">Total</td>
              <td className="tabular py-2 text-right">{formatMoney(totals.total, currency)}</td>
            </tr>
          </tfoot>
        </table>
        <p className="mt-3 text-[10px] leading-4 text-text-faint">
          Estimate for the items listed. Tax figures depend on the rate entered and are not tax
          advice. Third-party costs are excluded unless listed.
        </p>
        <button type="button" className="btn btn-ghost mt-4 !min-h-9 !py-1.5 text-[12px] no-print" onClick={() => window.print()}>
          Print or save as PDF
        </button>
        <p className="mt-2 text-[11px] text-text-faint no-print">
          For a clean print, this page prints the whole view. Use the proposal editor for a
          full document.
        </p>
      </div>
    </div>
  );
}
