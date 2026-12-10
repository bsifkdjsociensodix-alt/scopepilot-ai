import { createProposal, emptyBrief } from "./generator";
import { getTemplate } from "./templates";
import type { Proposal } from "./types";

const sampleBrief = emptyBrief({
  clientName: "Mara Ellison",
  clientCompany: "Northwind Studio",
  clientEmail: "mara@northwind.example",
  projectTitle: "Marketing website redesign",
  projectDescription:
    "We need a new marketing site that explains our three services and makes it easy to book a call. The current site is slow and hard to edit.",
  industry: "Professional services",
  services: ["Website strategy", "UI design", "Webflow build", "Launch support"],
  deliverables: getTemplate("website-design-proposal")!.deliverables,
  exclusions: getTemplate("website-design-proposal")!.exclusions,
  timelineWeeks: 7,
  startDate: "2026-12-01",
  budget: 6800,
  estimatedHours: 80,
  currency: "USD",
  revisionRounds: 2,
  extraRoundPrice: 300,
  supportDays: 30,
});

export const SAMPLE_PROPOSAL: Proposal = {
  ...createProposal(sampleBrief, "website-design-proposal"),
  id: "sample-website-design",
  createdAt: "2026-11-20T09:00:00.000Z",
  updatedAt: "2026-11-20T09:00:00.000Z",
  milestones: [
    {
      id: "m1",
      name: "Kickoff and discovery",
      summary: "Sitemap, content outline and design direction.",
      amount: 2720,
      duration: "Week 1",
    },
    {
      id: "m2",
      name: "Design and build",
      summary: "Page designs and responsive build.",
      amount: 2380,
      duration: "Week 3",
    },
    {
      id: "m3",
      name: "Launch and handoff",
      summary: "Final revisions, launch and handover.",
      amount: 1700,
      duration: "Week 6",
    },
  ],
};
