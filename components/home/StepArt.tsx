import { useId } from "react";

/**
 * Line drawings for "How we work", one per step, in the same style as the
 * reason drawings (shares the .reason-art strokes): navy outlines, hatched
 * concrete, colour on the materials only. Drawn on a 160×88 canvas.
 */
export type StepArtKind = "understand" | "recommend" | "supply" | "support";

export function StepArt({ kind, className }: { kind: StepArtKind; className?: string }) {
  const id = `${useId()}-agg`;

  return (
    <svg viewBox="0 0 160 88" className={`reason-art ${className ?? ""}`} aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width="10" height="8" patternUnits="userSpaceOnUse">
          <rect width="10" height="8" fill="#eef1f0" />
          <path d="M1.6 2.4 l1.2 -1 l0.4 1.5 z" fill="none" stroke="var(--color-ink)" strokeOpacity="0.3" strokeWidth="0.5" />
          <circle cx="6.5" cy="2" r="0.45" fill="var(--color-ink)" fillOpacity="0.32" />
          <circle cx="3.4" cy="6" r="0.4" fill="var(--color-ink)" fillOpacity="0.32" />
        </pattern>
      </defs>

      {kind === "understand" && (
        <>
          {/* the mix, the climate and the load: a test cube under the lens, a thermometer beside it */}
          <path d="M8 80.5 H152" className="ra-ln" />
          <rect x="26" y="36" width="44" height="44" fill={`url(#${id})`} />
          <rect x="26" y="36" width="44" height="44" className="ra-ln" />
          <path d="M26 36 L36 28 H80 L70 36 M80 28 V72 L70 80" className="ra-ln" />
          {/* load arrows on the cube */}
          <path d="M48 10 V22 M44 18 L48 23 L52 18" className="ra-ln" />
          {/* the lens */}
          <circle cx="92" cy="44" r="15" fill="var(--color-teal-mist)" fillOpacity="0.6" />
          <circle cx="92" cy="44" r="15" className="ra-ln" />
          <path d="M103 55 L116 68" stroke="var(--color-ink)" strokeWidth="4" strokeLinecap="round" />
          <path d="M85 38 a9 9 0 0 1 8 -4" className="ra-ln ra-faint" />
          {/* thermometer */}
          <rect x="134" y="18" width="9" height="50" rx="4.5" className="ra-ln ra-paper" />
          <path d="M138.5 40 V68" stroke="var(--color-pce)" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="138.5" cy="70" r="6" fill="var(--color-pce)" />
          <circle cx="138.5" cy="70" r="6" className="ra-ln" />
          <path d="M143 28 H147 M143 36 H146 M143 44 H147 M143 52 H146" className="ra-ln ra-faint" />
        </>
      )}

      {kind === "recommend" && (
        <>
          {/* a recommendation: three grades weighed, one chosen */}
          <path d="M14 8 H54 L64 18 V80 H14 Z" className="ra-ln ra-paper" />
          <path d="M54 8 V18 H64" className="ra-ln" />
          <path d="M22 24 H44 M22 34 H56 M22 41 H56 M22 48 H50 M22 62 H56 M22 69 H44" className="ra-ln ra-faint" />
          {[
            { y: 16, on: false },
            { y: 38, on: true },
            { y: 60, on: false },
          ].map(({ y, on }) => (
            <g key={y}>
              <rect x="80" y={y} width="66" height="14" rx="7" className={on ? "" : "ra-ln ra-paper"} fill={on ? "var(--color-teal)" : undefined} />
              {on ? (
                <>
                  <circle cx="139" cy={y + 7} r="4.5" fill="var(--color-paper)" />
                  <path d={`M136.8 ${y + 7} l1.6 1.6 l3 -3.2`} fill="none" stroke="var(--color-teal-deep)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d={`M88 ${y + 7} H122`} stroke="var(--color-paper)" strokeOpacity="0.85" strokeWidth="2" strokeLinecap="round" />
                </>
              ) : (
                <path d={`M88 ${y + 7} H116`} className="ra-ln ra-faint" />
              )}
            </g>
          ))}
          <path d="M64 45 H76" className="ra-ln" strokeDasharray="2 3" />
        </>
      )}

      {kind === "supply" && (
        <>
          {/* delivered with its data sheet: a drum, a bag, and the TDS tied on */}
          <path d="M6 80.5 H154" className="ra-ln" />
          <rect x="18" y="30" width="34" height="50" rx="3" fill="var(--color-pce)" fillOpacity="0.4" />
          <rect x="18" y="30" width="34" height="50" rx="3" className="ra-ln" />
          <path d="M18 43 H52 M18 67 H52 M25 30 V26 H32 V30" className="ra-ln" />
          <path d="M66 80 C64 68 64 52 68 44 L72 38 H90 L94 44 C98 52 98 68 96 80 Z" fill="var(--color-grout)" fillOpacity="0.45" />
          <path d="M66 80 C64 68 64 52 68 44 L72 38 H90 L94 44 C98 52 98 68 96 80 Z" className="ra-ln" />
          <path d="M72 38 C76 35 86 35 90 38 M70 56 H92" className="ra-ln ra-faint" />
          {/* the data sheet, tied to the drum */}
          <path d="M52 34 C80 18 104 18 116 26" className="ra-ln ra-faint" strokeDasharray="2 3" />
          <path d="M112 22 H136 L144 30 V72 H112 Z" className="ra-ln ra-paper" />
          <path d="M136 22 V30 H144 M118 36 H136 M118 43 H138 M118 50 H138 M118 57 H132" className="ra-ln ra-faint" />
          <rect x="118" y="62" width="20" height="6" rx="1.5" fill="var(--color-teal)" />
        </>
      )}

      {kind === "support" && (
        <>
          {/* guidance as you build: a measured dose poured into the mix */}
          <path d="M6 80.5 H154" className="ra-ln" />
          {/* the mix, in a pan */}
          <path d="M74 52 H138 L132 80 H80 Z" fill={`url(#${id})`} />
          <path d="M77 60 H135" stroke="var(--color-pce)" strokeOpacity="0.8" strokeWidth="2" />
          <path d="M74 52 H138 L132 80 H80 Z" className="ra-ln" />
          {/* the measuring jug, tipped */}
          <g transform="rotate(32 44 30)">
            <path d="M28 14 V44 a3 3 0 0 0 3 3 H55 a3 3 0 0 0 3 -3 V14" className="ra-glass" />
            <path d="M29 30 H57 V44 a2 2 0 0 1 -2 2 H31 a2 2 0 0 1 -2 -2 Z" fill="var(--color-pce)" fillOpacity="0.8" />
            <path d="M28 14 V44 a3 3 0 0 0 3 3 H55 a3 3 0 0 0 3 -3 V14 M58 14 l5 -3" className="ra-ln" />
            <path d="M28 22 H33 M28 30 H32 M28 38 H33" className="ra-ln ra-faint" />
          </g>
          {/* the pour */}
          <path d="M70 26 C76 30 92 36 98 52" fill="none" stroke="var(--color-pce)" strokeWidth="3" strokeLinecap="round" />
          {/* a dosage note */}
          <path d="M112 12 H148 V36 H112 Z" className="ra-ln ra-paper" />
          <path d="M118 20 H140 M118 27 H134" className="ra-ln ra-faint" />
          <path d="M112 36 L106 44" className="ra-ln ra-faint" />
        </>
      )}
    </svg>
  );
}
