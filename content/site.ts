/**
 * Site navigation, from the website sitemap. Routes are planned pages; keep labels
 * in the brochure's own words.
 */

export type ProductIcon = "pce" | "waterproofing" | "grouts";

export interface ProductLink {
  label: string;
  href: string;
  /** one line from the brochure, shown under the label */
  blurb: string;
  icon: ProductIcon;
}

export interface NavLink {
  label: string;
  href: string;
}

export const PRODUCTS_HREF = "/products";

export const PRODUCT_LINKS: readonly ProductLink[] = [
  {
    label: "PCE Admixtures",
    href: "/products/pce-admixtures",
    blurb: "Water reducers, slump retainers and hybrid grades",
    icon: "pce",
  },
  {
    label: "Waterproofing Systems",
    href: "/products/waterproofing-systems",
    blurb: "Six systems, from basement to roof",
    icon: "waterproofing",
  },
  {
    label: "Grouts & Anchors",
    href: "/products/grouts-and-anchors",
    blurb: "Cementitious and epoxy grouts, anchor resins",
    icon: "grouts",
  },
];

/** Top-level links either side of the Products menu. */
export const NAV_BEFORE: readonly NavLink[] = [{ label: "About", href: "/about" }];
export const NAV_AFTER: readonly NavLink[] = [
  { label: "Technical Support", href: "/technical-support" },
  { label: "Contact", href: "/contact" },
];

/** True when `href` is the current page or a section the current page sits under. */
export function isCurrent(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}
