/** Structural types shared by the per-locale page content files. */

/** Status pill colours used in the "How it works" mock-ups. */
export type PillTone = "blue" | "sky" | "mint" | "violet" | "grey";

/** Status pill colours used in the Servicios mock-ups. */
export type Tone = "blue" | "green" | "violet" | "grey" | "sky";

export interface Job {
  /** Used for element ids. */
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
}

export type FeatureArt = "records" | "language" | "handoff" | "calls" | "rules" | "safety";

/** Status colours used in the privacy cards. */
export type StatusTone = "ink" | "blue" | "red";

export type Plan = {
  name: string;
  /** Shown big. Prices starting with a currency sign count up when they scroll into view. */
  price: string;
  period?: string;
  description: string;
  badge?: string;
  /** The highlighted (dark) plan. */
  featured?: boolean;
  cta: { label: string; href: string };
  features: string[];
};

/** A table cell: true = included (tick), false = not included (dash), text = shown as is. */
export type CompareValue = boolean | string;
