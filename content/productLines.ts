/**
 * Home page product range, from the brochure (pages 3–6). Every claim here is
 * printed in the brochure; do not add claims it does not make.
 */
import { PRODUCT_LINKS, type ProductLink } from "./site";

export interface ProductLine extends ProductLink {
  summary: string;
  /** where the line goes in a building: the brochure's own usage lists */
  places: readonly string[];
  /** names what the product page holds */
  cta: string;
}

const link = (href: string) => {
  const found = PRODUCT_LINKS.find((p) => p.href === href);
  if (!found) throw new Error(`No product link for ${href}`);
  return found;
};

export const PRODUCT_LINES: readonly ProductLine[] = [
  {
    ...link("/products/pce-admixtures"),
    summary: "Water reducers, slump retainers and hybrid grades for workable, high-durability concrete.",
    places: ["Columns and slabs", "Raft and basement walls"],
    cta: "See all eight grades",
  },
  {
    ...link("/products/waterproofing-systems"),
    summary: "Coatings, membranes, integral admixtures, waterstops and sealants, basement to roof.",
    places: ["Terraces", "Wet areas", "Basements", "Water tanks"],
    cta: "See the six systems",
  },
  {
    ...link("/products/grouts-and-anchors"),
    summary: "Cementitious and epoxy grouts plus resin anchors for precise, load-bearing fixing.",
    places: ["Machine bases", "Column bases", "Post-installed rebar"],
    cta: "See grouts and the resin guide",
  },
];

/** The brochure's fourth "line": advice rather than a product. Closes the range list. */
export const SUPPORT_LINE = {
  label: "Technical support",
  href: "/technical-support",
  summary: "Help with product selection, dosage and application, with data sheets for every grade.",
  cta: "Talk to our team",
} as const;
