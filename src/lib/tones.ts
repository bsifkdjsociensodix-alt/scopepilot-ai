/** Small, consistent colour set for categories and accents. Restrained on purpose. */
export type Tone = "violet" | "teal" | "amber" | "coral" | "sky" | "rose";

export const TONE: Record<
  Tone,
  { tile: string; dot: string; badge: string; border: string; text: string }
> = {
  violet: {
    tile: "tile-violet",
    dot: "bg-accent",
    badge: "border-[#d5e0d9] bg-accent-soft text-accent-strong",
    border: "border-l-accent",
    text: "text-accent-strong",
  },
  teal: {
    tile: "tile-teal",
    dot: "bg-teal",
    badge: "border-[#cbe9e2] bg-teal-soft text-teal",
    border: "border-l-teal",
    text: "text-teal",
  },
  amber: {
    tile: "tile-amber",
    dot: "bg-amber",
    badge: "border-[#f0dfbc] bg-amber-soft text-amber",
    border: "border-l-amber",
    text: "text-amber",
  },
  coral: {
    tile: "tile-coral",
    dot: "bg-coral",
    badge: "border-[#f3d5c8] bg-coral-soft text-coral",
    border: "border-l-coral",
    text: "text-coral",
  },
  sky: {
    tile: "tile-sky",
    dot: "bg-sky",
    badge: "border-[#d6e2dd] bg-sky-soft text-sky",
    border: "border-l-sky",
    text: "text-sky",
  },
  rose: {
    tile: "tile-rose",
    dot: "bg-rose",
    badge: "border-[#f2d3de] bg-rose-soft text-rose",
    border: "border-l-rose",
    text: "text-rose",
  },
};

const CATEGORY_TONE: Record<string, Tone> = {
  "Web design": "violet",
  "Web development": "sky",
  Video: "coral",
  Design: "teal",
  Brand: "amber",
  Marketing: "rose",
  Writing: "teal",
};

export function categoryTone(category: string): Tone {
  return CATEGORY_TONE[category] ?? "violet";
}
