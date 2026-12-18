/**
 * About page copy. Only claims the brochure or owner confirms (see PRODUCT.md):
 * no founding year, client names, project counts or certifications.
 */

export const ABOUT_INTRO = {
  /** brochure p.03, "One partner for admixtures, waterproofing and grouts, so every stage of your project works together", shortened */
  title: "One partner for every stage of your project.",
  /** brochure p.02, "Introduction", word for word */
  lead: "Shri Vignesh Chemical supplies construction chemicals that help concrete perform better and structures last longer. Our range covers PCE admixtures, waterproofing systems, precision grouts and chemical anchors.",
} as const;

/**
 * The About intro tag, one entry per category. Every line is taken from the
 * company brochure (pp. 04–06); the figures are counted from its tables.
 * Do not add claims it does not make.
 */
export interface AboutCategory {
  id: "pce" | "waterproofing" | "grouts" | "anchors";
  /** the pill label, and its short form for the switch */
  tab: string;
  short: string;
  /** the line's material colour, as a Tailwind background class */
  swatch: string;
  /** the tag's title */
  title: string;
  figure: string;
  caption: string;
  details: readonly { label: string; value: string }[];
}

export const ABOUT_CATEGORIES: readonly AboutCategory[] = [
  {
    id: "pce",
    tab: "PCE Admixtures",
    short: "PCE",
    swatch: "bg-pce",
    title: "Polycarboxylate Ether (PCE)",
    figure: "8",
    caption: "grades, blended to build a custom admixture for your mix",
    details: [
      { label: "Water reduction", value: "40–50%" },
      { label: "Slump retention", value: "3–4 h" },
    ],
  },
  {
    id: "waterproofing",
    tab: "Waterproofing",
    short: "Waterproofing",
    swatch: "bg-teal",
    title: "Waterproofing Systems",
    figure: "6",
    caption: "systems, basement to roof",
    details: [
      { label: "Terraces", value: "Coatings for small roofs; membranes or PU for large ones" },
      { label: "Basements", value: "Pre-applied membranes, integral admixtures, waterstops" },
    ],
  },
  {
    id: "grouts",
    tab: "Grouts",
    short: "Grouts",
    swatch: "bg-grout",
    title: "Cementitious & Epoxy Grouts",
    figure: "2",
    caption: "grout types, for precise fixing",
    details: [
      { label: "Cementitious", value: "Non-shrink, free-flowing powders: just add water" },
      { label: "Epoxy", value: "Machine bases, crane rails" },
    ],
  },
  {
    id: "anchors",
    tab: "Anchors",
    short: "Anchors",
    swatch: "bg-teal-light",
    title: "Chemical Anchors",
    figure: "4",
    caption: "anchor resin types",
    details: [
      { label: "Pure epoxy", value: "Heavy rebar, post-installed reinforcement" },
      { label: "Vinylester", value: "Concrete and masonry, fast return to service" },
    ],
  },
];

/** brochure p.02, the Introduction's pull-quote; `accent` is the part that gets the drawn underline. */
export const ABOUT_QUOTE = {
  /** the two lines of the quote, so the block shrinks to the wider one and centres exactly */
  line1: "Strong structures start",
  line2: "with the",
  accent: "right chemistry.",
  /** the signature under the quote */
  source: "Shri Vignesh Chemical",
} as const;

/**
 * Mission and vision, shown as one pair. The brochure states neither, so both are
 * drawn from its own lines ("help concrete perform better and structures last
 * longer"; "practical guidance on selection, dosage and application";
 * "stronger, drier, longer-lasting structures"; "from the first pour to the final
 * finish"; one partner for every stage) and carry no facts beyond them. Confirm
 * the wording with the owner.
 */
export const MV = { title: "Mission and vision" } as const;

export const MISSION = {
  no: "01",
  when: "Today",
  label: "Our mission",
  /** the statement, cut so its two key phrases can be picked out */
  pre: "To supply construction chemicals that help concrete",
  mark1: "perform better",
  mid: "and",
  mark2: "structures last longer",
  /** scannable pillars, each a phrase from the brochure */
  pills: ["Performs better", "Lasts longer", "Practical guidance"],
} as const;

export const VISION = {
  no: "02",
  when: "Ahead",
  label: "Our vision",
  /** the statement, cut so its key phrase can be picked out */
  pre: "To be the partner behind",
  mark: "stronger, drier, longer-lasting structures",
  /** the quieter line beneath */
  support: "One supplier whose chemistry works from the first pour to the final finish.",
} as const;

/**
 * Our approach: four principles, each something the brochure itself states
 * (pp.03-06). Framed as commitments so they do not repeat the home page's
 * "Why choose us" tiles.
 */
export const APPROACH = {
  label: "Our approach",
  title: "How we think about the chemistry we make.",
  principles: [
    {
      name: "Measured, not claimed",
      tag: "Technical data sheets",
      text: "Every grade comes with its figures: water reduction, slump retention, pH, solids and specific gravity, in a technical data sheet.",
    },
    {
      name: "Practical on site",
      tag: "Selection and dosage",
      text: "Guidance on selection, dosage and application, so you get the right result on site.",
    },
    {
      name: "Made for the heat",
      tag: "Tropical grades",
      text: "Tropical anchor grades and resins with a longer working time in hot weather.",
    },
    {
      name: "Working together",
      tag: "One partner",
      text: "Admixtures, waterproofing, grouts and anchors that work together across every stage, from mixing concrete to sealing the roof.",
    },
  ],
} as const;
