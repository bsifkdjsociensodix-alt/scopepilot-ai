import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex min-h-dvh max-w-lg flex-col justify-center px-5 py-16">
      <p className="eyebrow text-text-faint">404</p>
      <h1 className="display mt-2 text-4xl">That page is not here</h1>
      <p className="mt-3 text-[15px] leading-7 text-text-muted">
        The link may be old, or the page may have moved. The proposal workspace and the guides are
        still available.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Go to the home page
        </Link>
        <Link href="/templates" className="btn btn-ghost">
          Browse templates
        </Link>
      </div>
    </main>
  );
}
