"use client";

import { useSyncExternalStore } from "react";
import type { Client, Proposal } from "./types";

export type WorkspaceState = {
  proposals: Proposal[];
  clients: Client[];
  demo: boolean;
};

const KEY = "scopepilot.workspace.v1";
const EMPTY: WorkspaceState = { proposals: [], clients: [], demo: true };

let state: WorkspaceState = EMPTY;
let hydrated = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

export function hydrate() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as WorkspaceState;
      state = {
        proposals: Array.isArray(parsed.proposals) ? parsed.proposals : [],
        clients: Array.isArray(parsed.clients) ? parsed.clients : [],
        demo: true,
      };
      emit();
    }
  } catch {
    // A corrupt local record must not break the app. Start empty.
    state = EMPTY;
  }
}

function persist() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Quota or private mode: the app keeps working for this session.
  }
}

function set(next: WorkspaceState) {
  state = next;
  persist();
  emit();
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  hydrate();
  return () => listeners.delete(listener);
}

export function getSnapshot() {
  return state;
}

export function getServerSnapshot() {
  return EMPTY;
}

export function useWorkspace(): WorkspaceState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function saveProposal(proposal: Proposal) {
  hydrate();
  const exists = state.proposals.some((p) => p.id === proposal.id);
  const next = {
    ...proposal,
    updatedAt: new Date().toISOString(),
  };
  set({
    ...state,
    proposals: exists
      ? state.proposals.map((p) => (p.id === proposal.id ? next : p))
      : [next, ...state.proposals],
  });
}

export function deleteProposal(id: string) {
  hydrate();
  set({ ...state, proposals: state.proposals.filter((p) => p.id !== id) });
}

export function getProposal(id: string): Proposal | undefined {
  hydrate();
  return state.proposals.find((p) => p.id === id);
}

export function saveClient(client: Client) {
  hydrate();
  const exists = state.clients.some((c) => c.id === client.id);
  set({
    ...state,
    clients: exists
      ? state.clients.map((c) => (c.id === client.id ? client : c))
      : [client, ...state.clients],
  });
}

export function deleteClient(id: string) {
  hydrate();
  set({ ...state, clients: state.clients.filter((c) => c.id !== id) });
}

export function clearWorkspace() {
  if (typeof window !== "undefined") window.localStorage.removeItem(KEY);
  hydrated = true;
  set(EMPTY);
}
