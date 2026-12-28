"use client";

import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      id="main"
      className="mx-auto flex min-h-dvh max-w-2xl flex-col justify-center px-5 py-16"
    >
      <p className="eyebrow text-text-faint">Something went wrong</p>
      <h1 className="display mt-2 text-4xl">This page hit a snag</h1>
      <p className="mt-3 text-[15px] leading-7 text-text-muted">
        Your saved proposals in this browser are untouched. Try loading the page again — if it
        keeps happening, start from the home page and tell us what you were doing.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className="btn btn-primary" onClick={reset}>
          Try again
        </button>
        <Link href="/" className="btn btn-ghost">
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
