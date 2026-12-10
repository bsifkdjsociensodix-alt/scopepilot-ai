"use client";

import Link from "next/link";
import { useState } from "react";
import { TextArea, TextField } from "@/components/form";
import { EmptyState } from "@/components/ui";
import { IconPlus, IconTrash, IconUsers } from "@/components/icons";
import { deleteClient, saveClient, useWorkspace } from "@/lib/store";
import type { Client } from "@/lib/types";

const blank = (): Client => ({
  id: Math.random().toString(36).slice(2, 10),
  name: "",
  company: "",
  email: "",
  notes: "",
  createdAt: new Date().toISOString(),
});

export default function ClientsPage() {
  const { clients, proposals } = useWorkspace();
  const [draft, setDraft] = useState<Client | null>(null);
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!draft) return;
    if (!draft.name.trim() && !draft.company.trim()) {
      setError("Add a contact name or a company name.");
      return;
    }
    saveClient({ ...draft, name: draft.name.trim(), company: draft.company.trim() });
    setDraft(null);
    setError("");
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-text-faint">Clients</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">Client records</h1>
          <p className="mt-1 text-sm text-text-muted">
            Keep contact details and notes next to the proposals you send.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setDraft(blank())}>
          <IconPlus />
          Add client
        </button>
      </div>

      {draft ? (
        <form onSubmit={submit} className="card mt-5 p-5" noValidate>
          <h2 className="text-[15px] font-semibold">New client</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <TextField
              label="Contact name"
              value={draft.name}
              onChange={(v) => setDraft({ ...draft, name: v })}
            />
            <TextField
              label="Company"
              value={draft.company}
              onChange={(v) => setDraft({ ...draft, company: v })}
            />
            <TextField
              label="Email"
              type="email"
              value={draft.email}
              onChange={(v) => setDraft({ ...draft, email: v })}
            />
          </div>
          <div className="mt-4">
            <TextArea
              label="Notes"
              value={draft.notes}
              onChange={(v) => setDraft({ ...draft, notes: v })}
              hint="Context that matters later: decision maker, budget range, how they give feedback."
            />
          </div>
          {error ? (
            <p role="alert" className="mt-3 text-sm text-danger">
              {error}
            </p>
          ) : null}
          <div className="mt-4 flex gap-2">
            <button type="submit" className="btn btn-primary">
              Save client
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => setDraft(null)}>
              Cancel
            </button>
          </div>
        </form>
      ) : null}

      <div className="mt-6">
        {clients.length === 0 ? (
          <EmptyState
            icon={<IconUsers className="h-6 w-6" />}
            title="No clients yet"
            body="A client record keeps the contact, the notes and every proposal you sent in one place."
            action={
              <button type="button" className="btn btn-primary" onClick={() => setDraft(blank())}>
                Add your first client
              </button>
            }
          />
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {clients.map((c) => {
              const related = proposals.filter(
                (p) =>
                  p.brief.clientEmail === c.email ||
                  (!!c.company && p.brief.clientCompany === c.company),
              );
              return (
                <li key={c.id} className="card p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{c.company || c.name}</p>
                      <p className="truncate text-[12px] text-text-muted">
                        {c.name}
                        {c.email ? ` · ${c.email}` : ""}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm("Delete this client record?")) deleteClient(c.id);
                      }}
                      className="rounded p-1.5 text-text-faint hover:bg-surface-sunken hover:text-danger"
                      aria-label={`Delete ${c.company || c.name}`}
                    >
                      <IconTrash />
                    </button>
                  </div>
                  {c.notes ? (
                    <p className="mt-2 whitespace-pre-wrap text-[12px] leading-5 text-text-muted">
                      {c.notes}
                    </p>
                  ) : null}
                  <p className="mt-3 border-t border-line pt-2 text-[12px] text-text-faint">
                    {related.length} proposal{related.length === 1 ? "" : "s"}
                  </p>
                  {related.length ? (
                    <ul className="mt-1 space-y-1">
                      {related.map((p) => (
                        <li key={p.id}>
                          <Link
                            href={`/app/proposals/${p.id}`}
                            className="text-[12px] text-accent-strong hover:underline"
                          >
                            {p.brief.projectTitle || "Untitled"}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
