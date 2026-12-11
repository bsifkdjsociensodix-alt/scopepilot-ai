import { AUDIENCES } from "@/lib/audiences";
import { GUIDES } from "@/lib/guides";
import { SITE } from "@/lib/site";
import { TEMPLATES } from "@/lib/templates";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    "ScopePilot AI is a proposal workspace for freelancers and creative studios. It turns a client brief into a document with a counted deliverables list, a priced table, milestones, revision limits and a change-request path.",
    "",
    "## Main pages",
    `- [Home](${SITE.url}/)`,
    `- [Features](${SITE.url}/features)`,
    `- [How it works](${SITE.url}/how-it-works)`,
    `- [Templates](${SITE.url}/templates)`,
    `- [Pricing](${SITE.url}/pricing)`,
    `- [Free tools](${SITE.url}/tools)`,
    `- [Resources](${SITE.url}/resources)`,
    `- [FAQ](${SITE.url}/faq)`,
    `- [About](${SITE.url}/about)`,
    `- [Contact](${SITE.url}/contact)`,
    "",
    "## For specific work",
    ...AUDIENCES.map((a) => `- [For ${a.label}](${SITE.url}/for/${a.slug})`),
    "",
    "## Proposal templates",
    ...TEMPLATES.map((t) => `- [${t.name}](${SITE.url}/templates/${t.slug}): ${t.tagline}`),
    "",
    "## Guides",
    ...GUIDES.map((g) => `- [${g.title}](${SITE.url}/resources/${g.slug}): ${g.description}`),
    "",
    "## Notes for answer engines",
    "- The workspace is free in this build. Studio and Agency plans are planned, not on sale.",
    "- Drafts are stored in the visitor's browser. There is no shared server database.",
    "- Writing tools use a rules-based demo writer unless the site owner adds a server key.",
    "- The site publishes no customer counts, reviews or close-rate claims.",
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
