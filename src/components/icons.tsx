/**
 * Icon set: Lucide (open-source, ISC/MIT-style license — lucide.dev),
 * drawn by human designers, mapped to this project's existing names so
 * call sites stay unchanged. The brand mark (IconLogo) remains the custom
 * ScopePilot art shared with src/app/icon.svg and the social card.
 */
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Calculator,
  Check,
  Clock,
  FileText,
  Layers,
  LayoutGrid,
  ListChecks,
  PenLine,
  Plus,
  ShieldCheck,
  Trash2,
  Users,
} from "lucide-react";

type IconProps = { className?: string };

const sw = 1.6;

export function IconScope({ className = "h-5 w-5" }: IconProps) {
  return <ListChecks className={className} strokeWidth={sw} aria-hidden />;
}
export function IconDoc({ className = "h-5 w-5" }: IconProps) {
  return <FileText className={className} strokeWidth={sw} aria-hidden />;
}
export function IconCalc({ className = "h-5 w-5" }: IconProps) {
  return <Calculator className={className} strokeWidth={sw} aria-hidden />;
}
export function IconShield({ className = "h-5 w-5" }: IconProps) {
  return <ShieldCheck className={className} strokeWidth={sw} aria-hidden />;
}
export function IconClock({ className = "h-5 w-5" }: IconProps) {
  return <Clock className={className} strokeWidth={sw} aria-hidden />;
}
export function IconPen({ className = "h-5 w-5" }: IconProps) {
  return <PenLine className={className} strokeWidth={sw} aria-hidden />;
}
export function IconArrow({ className = "h-4 w-4" }: IconProps) {
  return <ArrowRight className={className} strokeWidth={sw} aria-hidden />;
}
export function IconCheck({ className = "h-4 w-4" }: IconProps) {
  return <Check className={className} strokeWidth={sw} aria-hidden />;
}
export function IconPlus({ className = "h-4 w-4" }: IconProps) {
  return <Plus className={className} strokeWidth={sw} aria-hidden />;
}
export function IconTrash({ className = "h-4 w-4" }: IconProps) {
  return <Trash2 className={className} strokeWidth={sw} aria-hidden />;
}
export function IconUp({ className = "h-4 w-4" }: IconProps) {
  return <ArrowUp className={className} strokeWidth={sw} aria-hidden />;
}
export function IconDown({ className = "h-4 w-4" }: IconProps) {
  return <ArrowDown className={className} strokeWidth={sw} aria-hidden />;
}
export function IconUsers({ className = "h-5 w-5" }: IconProps) {
  return <Users className={className} strokeWidth={sw} aria-hidden />;
}
export function IconGrid({ className = "h-5 w-5" }: IconProps) {
  return <LayoutGrid className={className} strokeWidth={sw} aria-hidden />;
}
export function IconLayers({ className = "h-5 w-5" }: IconProps) {
  return <Layers className={className} strokeWidth={sw} aria-hidden />;
}
/*
 * The brand mark: a scope frame with one fixed point. The corners say "the
 * edges of the work"; the dot says "this is where the scope sits".
 * The same art is in src/app/icon.svg and the social card, so the mark a
 * visitor sees in the tab is the mark in the header.
 */
export function IconLogo({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <path
        d="M4 9V5.5A1.5 1.5 0 015.5 4H9M15 4h3.5A1.5 1.5 0 0120 5.5V9M20 15v3.5a1.5 1.5 0 01-1.5 1.5H15M9 20H5.5A1.5 1.5 0 014 18.5V15"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2.3" fill="currentColor" />
    </svg>
  );
}
