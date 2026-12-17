/**
 * Product content for the hero trial bench.
 * Every figure here comes from the company brochure. Do not add numbers
 * that are not in the brochure or confirmed by the owner (see PRODUCT.md).
 */

export type SampleId = "pce" | "waterproofing" | "grouts" | "anchors";

export interface Figure {
  /** Digits step like an odometer; other characters stay fixed. */
  value: string;
  unit?: string;
  caption: string;
}

export interface Sample {
  id: SampleId;
  /** Short label on the bench tab. */
  tab: string;
  /** One-line scope under the tab label (from the brochure). */
  scope: string;
  name: string;
  summary: string;
  figure: Figure;
  details: ReadonlyArray<{ label: string; value: string }>;
}

export interface PceGrade {
  id: string;
  label: string;
  /** Meniscus height on the cylinder's 0–60 scale. */
  level: number;
  bestFor: string;
}

export const PCE_GRADES: ReadonlyArray<PceGrade> = [
  { id: "standard", label: "Standard", level: 42, bestFor: "Everyday ready-mix concrete" },
  { id: "high", label: "High", level: 48, bestFor: "Higher grades, leaner water" },
  { id: "high-range", label: "High-Range", level: 50, bestFor: "Maximum water reduction" },
];

export const SAMPLES: ReadonlyArray<Sample> = [
  {
    id: "pce",
    tab: "PCE admixtures",
    scope: "Reducers, retainers, hybrid",
    name: "Polycarboxylate ether",
    summary: "Superplasticisers that let concrete flow with far less water, then cure denser and stronger.",
    figure: { value: "8", caption: "grades, blendable for your mix" },
    details: [
      { label: "Slump retention", value: "Up to 3.5–4 h" },
      { label: "Supplied in", value: "225 kg drums or tanker" },
    ],
  },
  {
    id: "waterproofing",
    tab: "Water\u00ADproofing", // soft hyphen: breaks only on the narrowest phones
    scope: "Basement to roof",
    name: "Waterproofing systems",
    summary: "Coatings, membranes, PU and polyurea, integral admixtures, waterstops and sealants.",
    figure: { value: "6", caption: "systems, basement to roof" },
    details: [
      { label: "Terraces", value: "Coatings, membranes or PU" },
      { label: "Basements", value: "Pre-applied membranes, waterstops" },
    ],
  },
  {
    id: "grouts",
    tab: "Grouts",
    scope: "Cementitious and epoxy",
    name: "Precision grouts",
    summary: "Non-shrink grouts that fill voids and carry heavy loads, with excellent flow and stability.",
    figure: { value: "2", caption: "grout chemistries" },
    details: [
      { label: "Cementitious", value: "Free-flowing, just add water" },
      { label: "Epoxy", value: "Machine bases, crane rails" },
    ],
  },
  {
    id: "anchors",
    tab: "Anchors",
    scope: "Rebar and threaded rod",
    name: "Chemical anchors",
    summary: "Resin systems for rebar and threaded rod in dry, damp or wet holes, with tropical grades for hot sites.",
    figure: { value: "4", caption: "anchor resin grades" },
    details: [
      { label: "Pure epoxy", value: "Heavy, post-installed rebar" },
      { label: "Vinylester", value: "Fast return to service" },
    ],
  },
];

export const CONTACT = {
  phoneDisplay: "+91 95140 77701",
  phoneHref: "tel:+919514077701",
  email: "director@svchems.in",
  dataSheetHref: "mailto:director@svchems.in?subject=Technical%20data%20sheet%20request",
  city: "Coimbatore, Tamil Nadu",
  /** the brochure's address, split for display */
  street: "6/528K, Palakkad Main Road",
  locality: "B.K. Pudur / Kuniamuthur, Coimbatore 641008",
  mapHref:
    "https://www.google.com/maps/search/?api=1&query=6%2F528K%20Palakkad%20Main%20Road%2C%20Kuniamuthur%2C%20Coimbatore%20641008",
} as const;
