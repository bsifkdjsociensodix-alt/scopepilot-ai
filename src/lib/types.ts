export type CurrencyCode =
  | "USD"
  | "EUR"
  | "GBP"
  | "CAD"
  | "AUD"
  | "NZD"
  | "SGD"
  | "AED"
  | "INR"
  | "BRL"
  | "ZAR";

export type PricingMode = "fixed" | "hourly" | "milestone";

export type LineItem = {
  id: string;
  label: string;
  detail?: string;
  quantity: number;
  unitPrice: number;
  kind: "service" | "addon" | "discount";
};

export type Milestone = {
  id: string;
  name: string;
  summary: string;
  amount: number;
  duration: string;
};

export type RevisionPolicy = {
  includedRounds: number;
  extraRoundPrice: number;
  supportDays: number;
};

export type Brief = {
  clientName: string;
  clientCompany: string;
  clientEmail: string;
  projectTitle: string;
  projectDescription: string;
  industry: string;
  services: string[];
  deliverables: string[];
  timelineWeeks: number;
  startDate: string;
  budget: number;
  currency: CurrencyCode;
  pricingMode: PricingMode;
  hourlyRate: number;
  estimatedHours: number;
  taxPercent: number;
  discountPercent: number;
  revisionRounds: number;
  extraRoundPrice: number;
  supportDays: number;
  exclusions: string[];
  additionalRequirements: string;
};

export type ProposalSection = {
  id: string;
  title: string;
  /** Paragraphs and bullets in plain text. Empty array renders nothing. */
  blocks: string[];
  bullets: string[];
  locked?: boolean;
};

export type Proposal = {
  id: string;
  status: "draft" | "sent" | "accepted" | "declined";
  templateId: string;
  theme: "navy" | "ivory" | "graphite";
  createdAt: string;
  updatedAt: string;
  brief: Brief;
  sections: ProposalSection[];
  lineItems: LineItem[];
  milestones: Milestone[];
  paymentSchedule: { id: string; label: string; percent: number }[];
  revisionPolicy: RevisionPolicy;
  notes: string;
  generatedBy: "demo-rules" | "provider";
};

export type Client = {
  id: string;
  name: string;
  company: string;
  email: string;
  notes: string;
  createdAt: string;
};

export type Totals = {
  subtotal: number;
  discount: number;
  taxable: number;
  tax: number;
  total: number;
  deposit: number;
};
