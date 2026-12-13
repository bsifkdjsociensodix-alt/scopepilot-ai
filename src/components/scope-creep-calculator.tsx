"use client";

import { useMemo, useState } from "react";

const CURRENCIES = [
  { code: "USD", label: "USD $" },
  { code: "EUR", label: "EUR €" },
  { code: "GBP", label: "GBP £" },
  { code: "INR", label: "INR ₹" },
  { code: "AUD", label: "AUD $" },
  { code: "CAD", label: "CAD $" },
];

function toNumber(value: string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

function money(value: number, code: string) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: code,
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

export function ScopeCreepCalculator() {
  const [rate, setRate] = useState("65");
  const [extraHours, setExtraHours] = useState("6");
  const [rounds, setRounds] = useState("2");
  const [hoursPerRound, setHoursPerRound] = useState("3");
  const [currency, setCurrency] = useState("USD");

  const result = useMemo(() => {
    const hourly = toNumber(rate);
    const revisionHours = toNumber(rounds) * toNumber(hoursPerRound);
    const totalHours = toNumber(extraHours) + revisionHours;
    const cost = totalHours * hourly;
    return { hourly, revisionHours, totalHours, cost, halfCost: cost / 2 };
  }, [rate, extraHours, rounds, hoursPerRound]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
      <div className="card p-5">
        <h2 className="text-[15px] font-semibold">What changed after the proposal</h2>
        <p className="mt-1 text-[12px] leading-5 text-text-muted">
          Enter the work you did that was not in the agreed scope. The tool shows what it cost you.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="field-label">Your hourly rate</span>
            <input
              className="input tabular"
              inputMode="decimal"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
          </label>
          <label className="block">
            <span className="field-label">Currency</span>
            <select
              className="input"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block sm:col-span-2">
            <span className="field-label">Extra hours you worked</span>
            <input
              className="input tabular"
              inputMode="decimal"
              value={extraHours}
              onChange={(e) => setExtraHours(e.target.value)}
            />
            <span className="field-hint">
              Work that is not in the proposal: new pages, new sections, research, meetings.
            </span>
          </label>
          <label className="block">
            <span className="field-label">Extra revision rounds</span>
            <input
              className="input tabular"
              inputMode="decimal"
              value={rounds}
              onChange={(e) => setRounds(e.target.value)}
            />
          </label>
          <label className="block">
            <span className="field-label">Hours per round</span>
            <input
              className="input tabular"
              inputMode="decimal"
              value={hoursPerRound}
              onChange={(e) => setHoursPerRound(e.target.value)}
            />
          </label>
        </div>
      </div>

      <div className="card p-5">
        <h2 className="text-[15px] font-semibold">What it cost you</h2>
        <dl className="mt-4 divide-y divide-line text-[13px]">
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="text-text-muted">Hours in extra revisions</dt>
            <dd className="tabular font-medium">{result.revisionHours}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="text-text-muted">Total unbilled hours</dt>
            <dd className="tabular font-medium">{result.totalHours}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="font-medium">Work you did not bill</dt>
            <dd className="tabular text-[15px] font-semibold">
              {money(result.cost, currency)}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="text-text-muted">One change request would recover</dt>
            <dd className="tabular font-medium">{money(result.halfCost, currency)}</dd>
          </div>
        </dl>
        <p className="mt-4 text-[11px] leading-5 text-text-faint">
          The last row assumes you bill half of the extra work. The number is a prompt, not a
          contract. Nothing is saved or sent.
        </p>
      </div>
    </div>
  );
}
