import { SITE } from "@/lib/site";

export const dynamic = "force-static";

/**
 * ads.txt (IAB Tech Lab). Emits the Google seller line only when an AdSense
 * client id is configured via NEXT_PUBLIC_ADSENSE_CLIENT (ca-pub-XXXXXXXX).
 * Until then the file explains that no seller network is connected, which is
 * valid and prevents a placeholder seller id from being misread as real.
 */
export function GET() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "";
  const lines: string[] = [
    `# ${SITE.name} — ads.txt`,
    "# No authorized digital seller account is connected yet.",
  ];
  if (/^ca-pub-\d+$/.test(client)) {
    lines.push(`${client.replace("ca-", "")}, DIRECT, f08c47fec0942fa0`);
    lines[1] = "# Google AdSense connected via NEXT_PUBLIC_ADSENSE_CLIENT.";
  }
  return new Response(`${lines.join("\n")}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
