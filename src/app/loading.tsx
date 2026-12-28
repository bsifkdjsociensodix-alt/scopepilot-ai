export default function Loading() {
  return (
    <main id="main" aria-busy="true" className="mx-auto max-w-5xl px-5 py-16">
      <div className="animate-pulse space-y-4">
        <div className="h-3 w-28 rounded bg-surface-sunken" />
        <div className="h-9 w-2/3 max-w-md rounded bg-surface-sunken" />
        <div className="h-4 w-full max-w-xl rounded bg-surface-sunken" />
        <div className="grid gap-4 pt-4 sm:grid-cols-2">
          <div className="h-32 rounded-card bg-surface-sunken" />
          <div className="h-32 rounded-card bg-surface-sunken" />
        </div>
      </div>
      <span className="sr-only">Loading…</span>
    </main>
  );
}
