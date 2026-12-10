const BODY = "google-site-verification: google28e9c8ccb0a904b0.html\n";

export const dynamic = "force-static";

export function GET() {
  return new Response(BODY, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
    },
  });
}
