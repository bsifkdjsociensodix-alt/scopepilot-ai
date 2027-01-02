export const SITE = {
  name: "ScopePilot AI",
  tagline: "Win Better Clients. Deliver With Confidence.",
  description:
    "ScopePilot AI helps web designers, video editors, agencies and creative studios turn client briefs into clear, priced proposals with a protected scope.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://scopepilot-ai-iota.vercel.app",
  email: "bilalbuledi778@gmail.com",
  founded: "2026",
  /** Last content review. Keeps sitemap lastmod stable between deploys. */
  updated: "2026-12-24",
};

export const NAV = [
  { href: "/features", label: "Features" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/templates", label: "Templates" },
  { href: "/pricing", label: "Pricing" },
  { href: "/resources", label: "Resources" },
];

export const FOOTER_GROUPS = [
  {
    title: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/templates", label: "Proposal templates" },
      { href: "/pricing", label: "Pricing" },
      { href: "/tools", label: "Free tools" },
      { href: "/tools/proposal-health-check", label: "Proposal health check" },
    ],
  },
  {
    title: "Who it is for",
    links: [
      { href: "/use-cases", label: "Use cases" },
      { href: "/countries", label: "Countries we serve" },
      { href: "/for/web-designers", label: "Web designers" },
      { href: "/for/video-editors", label: "Video editors" },
      { href: "/for/creative-studios", label: "Creative studios" },
      { href: "/for/wordpress-developers", label: "WordPress developers" },
      { href: "/for/ui-ux-designers", label: "UI/UX designers" },
      { href: "/for/logo-designers", label: "Logo designers" },
      { href: "/for/copywriters", label: "Copywriters" },
      { href: "/for/youtube-editors", label: "YouTube editors" },
      { href: "/for/podcast-editors", label: "Podcast editors" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/resources", label: "Blog and guides" },
      { href: "/help", label: "Help center" },
      { href: "/resources/proposal-checklist", label: "Proposal checklist" },
      { href: "/resources/scope-creep", label: "Scope creep guide" },
      { href: "/resources/international-proposals", label: "International proposals" },
      { href: "/resources/proposal-software-guide", label: "Choosing proposal software" },
      { href: "/resources/freelance-pricing", label: "Freelance pricing guide" },
      { href: "/resources/fixed-vs-hourly-pricing", label: "Fixed price vs hourly" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/editorial", label: "Editorial policy" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of service" },
      { href: "/cookies", label: "Cookie policy" },
      { href: "/refund-policy", label: "Refund policy" },
    ],
  },
];
