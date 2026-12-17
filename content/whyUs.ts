/**
 * Home "Why choose us", from the brochure (pages 2 and 7). Every line here is
 * printed in the brochure; do not add claims it does not make.
 */

export const WHY_TITLE = "A dependable partner for the chemistry behind your concrete.";

/** brochure p.02, "What We Do" */
export const WHY_INTRO =
  "We help ready-mix plants, contractors and builders choose chemistry that suits their mix, climate and site, from the first pour to the final finish.";

export interface Reason {
  name: string;
  /** a figure the brochure itself prints, backing the reason */
  figure: string;
  /** what the figure counts */
  unit: string;
  text: string;
}

/** in the bento's reading order: wide tile, tall tile, then the two small ones */
export const REASONS: readonly Reason[] = [
  {
    name: "Complete range",
    figure: "4",
    unit: "product lines, one supplier",
    text: "Admixtures, waterproofing, grouts and anchors from a single supplier.",
  },
  {
    name: "Tailored solutions",
    figure: "8",
    unit: "PCE grades, blended to order",
    text: "Grades and blends matched to your mix, climate and site.",
  },
  {
    name: "Technical guidance",
    figure: "TDS",
    unit: "with every product",
    text: "Support with product selection, dosage and application.",
  },
  {
    name: "Flexible supply",
    figure: "225 kg",
    unit: "drums, or by tanker",
    text: "Drums, bags and bulk delivery to suit project scale.",
  },
];

export interface Step {
  name: string;
  text: string;
  /** what the step covers, read straight off its brochure line */
  covers: readonly string[];
}

/** brochure p.07, "How We Work": the order is the process */
export const STEPS: readonly Step[] = [
  {
    name: "Understand",
    text: "We learn your mix, site conditions and load needs.",
    covers: ["Your mix", "Site conditions", "Load needs"],
  },
  {
    name: "Recommend",
    text: "We suggest the right grade or system for the job.",
    covers: ["The right grade", "The right system"],
  },
  {
    name: "Supply",
    text: "Products delivered with technical data sheets.",
    covers: ["Drums, bags or bulk", "Technical data sheets"],
  },
  {
    name: "Support",
    text: "Guidance on dosage and application as you build.",
    covers: ["Dosage", "Application", "On site, as you build"],
  },
];

export const WORK_LINE = "The best value comes from chemistry that works perfectly on site.";
