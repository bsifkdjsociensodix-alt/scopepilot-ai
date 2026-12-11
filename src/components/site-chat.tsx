"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { IconArrow, IconLogo } from "./icons";

type ChatLink = { href: string; label: string };
type Message = { id: number; from: "bot" | "you"; text: string; links?: ChatLink[] };

const CHIPS = [
  "What does it cost?",
  "Do you have a template?",
  "How does it work?",
  "Is the AI live?",
];

/** Keyword answers. Every claim here is checked against the site pages. */
const ANSWERS: { match: RegExp; text: string; links?: ChatLink[] }[] = [
  {
    match: /(price|pricing|cost|how much|free|trial|plan|paid|charge|subscription)/,
    text: "The workspace is free and needs no card. Studio ($19) and Agency ($49) are planned prices only. No payment provider is connected, so nothing can charge you.",
    links: [
      { href: "/pricing", label: "See pricing" },
      { href: "/app", label: "Open the workspace" },
    ],
  },
  {
    match: /(template|proposal example|example proposal|proposal design)/,
    text: "There are eight proposal templates, from website design to video editing, SEO and branding. Each one starts with a priced scope you can edit.",
    links: [
      { href: "/templates", label: "Browse templates" },
      { href: "/templates/website-design-proposal", label: "Website design example" },
    ],
  },
  {
    match: /(tool|calculator|quote|generate a quote|estimate|timeline)/,
    text: "Six free tools work without an email: a pricing calculator, a quote generator, a scope generator, a timeline generator, a service description writer and a client email writer.",
    links: [
      { href: "/tools", label: "Open the tools" },
      { href: "/tools/pricing-calculator", label: "Pricing calculator" },
    ],
  },
  {
    match: /(scope creep|revision|change request|extra work|out of scope|unlimited)/,
    text: "Scope creep comes from loose words like revision, page and round. Name the count, set the revision rounds, and list what is not included.",
    links: [
      { href: "/resources/scope-creep", label: "Scope creep guide" },
      { href: "/resources/proposal-checklist", label: "Proposal checklist" },
    ],
  },
  {
    match: /(ai|writer|write for me|language model|gpt|live model)/,
    text: "The writer in this build is rules based, so it needs no API key and costs nothing. A live model with an usage log is listed as a planned Studio feature.",
    links: [
      { href: "/how-it-works", label: "How it works" },
      { href: "/tools/email-writer", label: "Try the writer" },
    ],
  },
  {
    match: /(start|sign up|signup|account|workspace|begin|use it|demo)/,
    text: "You can start now. The workspace opens in the browser and keeps your work on this device. No sign up and no email needed.",
    links: [
      { href: "/app", label: "Open the workspace" },
      { href: "/app/proposals/new", label: "Start a proposal" },
    ],
  },
  {
    match: /(who|designer|video|editor|studio|freelanc|agency|for me|right for)/,
    text: "It is built for web designers, video editors and small creative studios. Each group has a page with the usual problems and a matching template.",
    links: [
      { href: "/for/web-designers", label: "Web designers" },
      { href: "/for/video-editors", label: "Video editors" },
      { href: "/for/creative-studios", label: "Creative studios" },
    ],
  },
  {
    match: /(how|work|step|process|flow|long|send|export|pdf)/,
    text: "Four steps: write the brief, set the scope, price the work, then send a clean document. The preview and PDF export are built in.",
    links: [
      { href: "/how-it-works", label: "See the steps" },
      { href: "/features", label: "All features" },
    ],
  },
  {
    match: /(question|faq|help|support|contact|email|human|talk to)/,
    text: "The FAQ answers 21 questions. For anything else, send an email and a person will reply.",
    links: [
      { href: "/faq", label: "Read the FAQ" },
      { href: "/contact", label: "Contact page" },
    ],
  },
  {
    match: /(privacy|data|store|save|secure|delete my)/,
    text: "Proposals stay in your browser in this build. The privacy page covers what is stored and how to clear it.",
    links: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/cookies", label: "Cookie policy" },
    ],
  },
];

const FALLBACK =
  "I answer from these site pages only, so I do not know that one. Try one of the links below, or email hello@scopepilot.ai.";

function answerFor(question: string): { text: string; links?: ChatLink[] } {
  const q = question.toLowerCase();
  const hit = ANSWERS.find((a) => a.match.test(q));
  if (hit) return { text: hit.text, links: hit.links };
  return {
    text: FALLBACK,
    links: [
      { href: "/features", label: "Features" },
      { href: "/pricing", label: "Pricing" },
      { href: "/faq", label: "FAQ" },
    ],
  };
}

export function SiteChat() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      from: "bot",
      text: "Hi. I am the ScopePilot guide. Ask me about scope, pricing or templates and I will point you to the right page.",
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open]);

  function send(text: string) {
    const q = text.trim();
    if (!q) return;
    const answer = answerFor(q);
    setMessages((prev) => [
      ...prev,
      { id: prev.length + 1, from: "you", text: q },
      { id: prev.length + 2, from: "bot", text: answer.text, links: answer.links },
    ]);
    setDraft("");
  }

  return (
    <>
      {open ? (
        <div
          className="chat-panel fixed bottom-[84px] left-3 right-3 z-50 flex max-h-[calc(100dvh-120px)] flex-col overflow-hidden rounded-card border border-line bg-white shadow-raised sm:left-auto sm:right-6 sm:w-[360px]"
          role="dialog"
          aria-label="Site guide"
        >
          <div className="flex items-start gap-3 border-b border-line bg-surface-sunken px-4 py-3">
            <span className="logo-badge mt-0.5">
              <IconLogo className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold">ScopePilot guide</p>
              <p className="text-[11px] leading-4 text-text-faint">
                Answers from these pages. No live agent.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="-mr-1 -mt-1 rounded-lg p-1.5 text-text-faint hover:bg-white hover:text-text"
            >
              <span className="sr-only">Close site guide</span>
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            {messages.map((m) => (
              <div key={m.id} className={m.from === "you" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={
                    m.from === "you"
                      ? "max-w-[85%] rounded-2xl rounded-br-md bg-accent-strong px-3.5 py-2.5 text-[13px] leading-5 text-white"
                      : "max-w-[88%] rounded-2xl rounded-bl-md bg-surface-sunken px-3.5 py-2.5 text-[13px] leading-5 text-text-muted"
                  }
                >
                  <p>{m.text}</p>
                  {m.links?.length ? (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.links.map((l) => (
                        <Link
                          key={l.href}
                          href={l.href}
                          onClick={() => setOpen(false)}
                          className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-2.5 py-1 text-[11px] font-semibold text-accent-strong hover:border-[#cfc7fa]"
                        >
                          {l.label}
                          <IconArrow className="h-3 w-3" />
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-line px-4 pt-3">
            {CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => send(chip)}
                className="rounded-full border border-line bg-white px-2.5 py-1 text-[11px] font-medium text-text-muted hover:border-[#cfc7fa] hover:text-accent-strong"
              >
                {chip}
              </button>
            ))}
          </div>

          <form
            className="flex items-center gap-2 px-3 py-3"
            onSubmit={(e) => {
              e.preventDefault();
              send(draft);
            }}
          >
            <label htmlFor="chat-question" className="sr-only">
              Your question
            </label>
            <input
              id="chat-question"
              ref={inputRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type a question"
              autoComplete="off"
              className="min-w-0 flex-1 rounded-lg border border-line bg-white px-3 py-2 text-[13px] outline-none placeholder:text-text-faint focus:border-[#cfc7fa]"
            />
            <button
              type="submit"
              className="btn btn-primary !min-h-0 !px-3 !py-2"
              aria-label="Send question"
            >
              <IconArrow className="h-4 w-4" />
            </button>
          </form>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close site guide" : "Open site guide"}
        className="chat-launcher fixed bottom-5 right-5 z-50 inline-flex h-12 items-center gap-2 rounded-full px-4 text-sm font-semibold text-white sm:right-6"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
          <IconLogo className="h-4 w-4" />
        </span>
        <span className="hidden sm:inline">Ask the guide</span>
        <span className="sm:hidden">Ask</span>
      </button>
    </>
  );
}
