/**
 * IndexNow key file. Serves the INDEXNOW_KEY env value at a stable URL so
 * the keyLocation submitted to IndexNow endpoints resolves to the key.
 * Returns 404 while IndexNow is not configured.
 */
export function GET() {
  const key = process.env.INDEXNOW_KEY ?? "";
  if (!/^[A-Za-z0-9-]{8,128}$/.test(key)) {
    return new Response("IndexNow is not configured.\n", { status: 404 });
  }
  return new Response(key, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
