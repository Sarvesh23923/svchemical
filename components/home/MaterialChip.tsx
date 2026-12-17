import { useId } from "react";
import type { ProductIcon } from "@/content/site";

/**
 * A material key, as on a drawing sheet: each product line shown as a tiny
 * section detail drawn the way the building section draws it (hatched
 * concrete, the line's material in its colour). `support` is the data sheet
 * that comes with every grade.
 */
export type ChipKind = ProductIcon | "support";

export function MaterialChip({ kind, className }: { kind: ChipKind; className?: string }) {
  const id = `${useId()}-agg`;

  return (
    <svg viewBox="0 0 40 40" className={`chip ${className ?? ""}`} aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width="10" height="8" patternUnits="userSpaceOnUse">
          <rect width="10" height="8" fill="#eef1f0" />
          <path d="M1.6 2.4 l1.2 -1 l0.4 1.5 z" fill="none" stroke="var(--color-ink)" strokeOpacity="0.3" strokeWidth="0.5" />
          <circle cx="6.5" cy="2" r="0.45" fill="var(--color-ink)" fillOpacity="0.32" />
          <circle cx="3.4" cy="6" r="0.4" fill="var(--color-ink)" fillOpacity="0.32" />
          <circle cx="8.6" cy="5.6" r="0.35" fill="var(--color-ink)" fillOpacity="0.32" />
        </pattern>
      </defs>

      {kind === "pce" && (
        <>
          {/* slab in section, the admixture through all of it */}
          <rect x="5" y="9" width="30" height="22" fill={`url(#${id})`} />
          <rect x="5" y="9" width="30" height="22" fill="var(--color-pce)" fillOpacity="0.42" />
          <rect x="5" y="9" width="30" height="22" className="chip-ln" />
        </>
      )}

      {kind === "waterproofing" && (
        <>
          {/* a wall and slab, wrapped in membrane */}
          <rect x="8" y="12" width="24" height="22" fill={`url(#${id})`} />
          <rect x="8" y="12" width="24" height="22" className="chip-ln" />
          <path d="M5.5 34 V9.5 H34.5 V34" fill="none" stroke="var(--color-teal)" strokeWidth="2.25" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </>
      )}

      {kind === "grouts" && (
        <>
          {/* a base plate on a grout bed, held by two resin anchors */}
          <rect x="4" y="23" width="32" height="13" fill={`url(#${id})`} />
          <rect x="4" y="23" width="32" height="13" className="chip-ln" />
          <rect x="9" y="19.5" width="22" height="3.5" fill="var(--color-ink-soft)" fillOpacity="0.75" />
          <path d="M14 13 V33 M26 13 V33" stroke="var(--color-ink-soft)" strokeWidth="1.75" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <rect x="7" y="15.5" width="26" height="4" className="chip-ln" fill="var(--color-paper)" />
          <path d="M17 15.5 V7 H23 V15.5" className="chip-ln" />
        </>
      )}

      {kind === "support" && (
        <>
          {/* the technical data sheet */}
          <path d="M10 4.5 H24.5 L30 10 V35.5 H10 Z" className="chip-ln" fill="var(--color-paper)" />
          <path d="M24.5 4.5 V10 H30" className="chip-ln" />
          <path d="M14 15 H26 M14 19.5 H26 M14 24 H22 M14 28.5 H24" className="chip-ln chip-rule" />
        </>
      )}
    </svg>
  );
}
