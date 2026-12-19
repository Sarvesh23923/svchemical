/*
 * About page copy. Only claims the brochure or owner confirms (see PRODUCT.md):
 * no founding year, client names, project counts or certifications.
 */

export const ABOUT_INTRO = {
  /** brochure p.03, "One partner for admixtures, waterproofing and grouts, so every stage of your project works together", shortened */
  title: "One partner for every stage of your project.",
  /** the words in the title that get the highlighter */
  accent: "every stage",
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

/**
 * brochure p.02, the Introduction's second paragraph, word for word: "Every product
 * is backed by practical guidance on selection, dosage and application, so you get
 * the right result on site." The three things it names are the ticked list.
 */
export const ABOUT_GUIDE = {
  title: "Every product, backed by practical guidance.",
  accent: "practical guidance",
  text: "Every product is backed by practical guidance on selection, dosage and application, so you get the right result on site.",
  listLabel: "Practical guidance on",
  items: ["Selection", "Dosage", "Application"],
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
  title: "Four habits behind every product we make. Open each one to see what it means in practice.",
  principles: [
    {
      name: "Measured, not claimed",
      short: "A data sheet with every grade.",
      text: "Every grade comes with its figures, and technical data sheets are available for every product.",
      sheet: ["Water reduction", "Slump retention", "pH", "Solids", "Specific gravity"],
    },
    {
      name: "Practical on site",
      short: "Guidance on selection, dosage and application.",
      text: "Every product is backed by practical guidance on selection, dosage and application, so you get the right result on site.",
    },
    {
      name: "Tailored to your mix",
      short: "Grades blended to suit your mix, climate and site.",
      text: "Grades can be combined or blended into a custom admixture, matched to your mix, climate and site. Compatible with blended cements, fly ash and silica fume.",
    },
    {
      name: "Made for the heat",
      short: "Tropical grades with longer working time.",
      text: "Our tropical vinylester anchor resin gives a longer working time in hot weather.",
    },
  ],
} as const;

/** the hero of the About page: the title, then the brochure's Introduction (p.02), both paragraphs word for word. */
export const ABOUT_HERO = {
  title: "About Us",
  text: [
    "Shri Vignesh Chemical supplies construction chemicals that help concrete perform better and structures last longer. Our range covers PCE admixtures, waterproofing systems, precision grouts and chemical anchors.",
    "Every product is backed by practical guidance on selection, dosage and application, so you get the right result on site.",
  ],
} as const;

/**
 * What each of the mission's three pills opens, one line each, taken from the
 * brochure's Our Product Range page: the PCE line, the waterproofing line and
 * Technical Support. Nothing here the brochure does not say.
 */
export const MISSION_NOTES = [
  "Water reducers, slump retainers and hybrid PCE grades for workable, high-durability concrete.",
  "Coatings, membranes, integral admixtures, waterstops and sealants, basement to roof.",
  "Help with product selection, dosage and application, with data sheets for every grade.",
] as const;

/**
 * What we do. The subtitle and the intro are the brochure's "What We Do" page, in
 * short; the three audiences are the ones it names (ready-mix plants, contractors
 * and builders), each with a line drawn from the cover and the product range page.
 */
export const WHAT_WE_DO = {
  title: "What we do",
  subtitle: "Chemistry that suits your mix, climate and site.",
  text: "We help ready-mix plants, contractors and builders choose the right products, with grades that can be combined or tailored to the job.",
  who: [
    { name: "Ready-mix plants", text: "Admixtures matched to your mix, from water reducers to slump retainers." },
    { name: "Contractors", text: "Waterproofing, grouts and anchors chosen for the job in hand." },
    { name: "Builders", text: "Chemistry for stronger, drier, longer-lasting structures." },
  ],
} as const;
