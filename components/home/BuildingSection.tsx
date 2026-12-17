import { useId, type CSSProperties } from "react";
import type { ProductIcon } from "@/content/site";
import { PRODUCT_LINES } from "@/content/productLines";
import { MaterialChip } from "@/components/home/MaterialChip";

/**
 * A typical building section, basement to roof, marking where each product
 * line goes. Drawn as an architect's section rather than an illustration:
 * hairline outlines, concrete hatched with aggregate, soil hatched, level
 * datums down the side and small text callouts. Colour is kept to the
 * materials themselves.
 *
 * `active` fades every zone, callout and legend item but that line's (see
 * .building in globals.css).
 */
export const LINE_COLOR: Record<ProductIcon, string> = {
  pce: "var(--color-pce)",
  waterproofing: "var(--color-teal)",
  grouts: "var(--color-ink-soft)",
};

/* `key` is the short name the title block shows, so the key keeps to one row */
const LEGEND: readonly { line: ProductIcon; text: string; key: string }[] = [
  { line: "pce", text: "PCE admixtures", key: "PCE" },
  { line: "waterproofing", text: "Waterproofing", key: "Waterproofing" },
  { line: "grouts", text: "Grouts & anchors", key: "Grouts & anchors" },
];

/* viewBox: framed to the drawing plus its annotation (level names on the left,
   callouts on the right) so it sits centred in its panel; ground at y = 330 */
const VB = { x: -2, y: 30, w: 720, h: 465 };

type Rect = readonly [x: number, y: number, w: number, h: number];

/** concrete in section; PCE goes into all of it */
const CONCRETE: readonly Rect[] = [
  [140, 110, 360, 12], // roof slab
  [140, 190, 360, 10], // level 2
  [140, 260, 360, 10], // level 1
  [140, 320, 360, 10], // ground floor
  [140, 122, 12, 298], // columns
  [314, 122, 12, 298],
  [488, 122, 12, 298],
  [134, 420, 372, 16], // raft
  [140, 96, 6, 14], // parapets
  [494, 96, 6, 14],
];

const LEVELS: readonly { name: string; y: number }[] = [
  { name: "Roof", y: 110 },
  { name: "Level 2", y: 190 },
  { name: "Level 1", y: 260 },
  { name: "Ground", y: 320 },
  { name: "Basement", y: 420 },
];

interface Callout {
  line: ProductIcon;
  text: string;
  pt: readonly [number, number];
  at: readonly [number, number];
  align: "center" | "left";
}

const CALLOUTS: readonly Callout[] = [
  { line: "waterproofing", text: "Terraces", pt: [232, 104], at: [232, 50], align: "center" },
  { line: "waterproofing", text: "Water tanks", pt: [459, 82], at: [536, 50], align: "left" },
  { line: "pce", text: "Columns and slabs", pt: [500, 156], at: [536, 156], align: "left" },
  { line: "grouts", text: "Post-installed rebar", pt: [497, 275], at: [536, 226], align: "left" },
  { line: "waterproofing", text: "Wet areas", pt: [232, 255], at: [232, 222], align: "center" },
  { line: "grouts", text: "Column bases", pt: [598, 326], at: [536, 392], align: "left" },
  { line: "waterproofing", text: "Basements", pt: [131, 400], at: [120, 478], align: "center" },
  { line: "pce", text: "Raft", pt: [250, 436], at: [250, 478], align: "center" },
  { line: "grouts", text: "Machine bases", pt: [406, 401], at: [410, 478], align: "center" },
];

const pct = (v: number, start: number, size: number) => `${((v - start) / size) * 100}%`;
const SHIFT = { center: "-50%", left: "0%" } as const;
const place = (x: number, y: number, shiftX: string): CSSProperties => ({
  left: pct(x, VB.x, VB.w),
  top: pct(y, VB.y, VB.h),
  translate: `${shiftX} -50%`,
});

interface BuildingSectionProps {
  /** the line shown: a hover preview, else the legend selection */
  active: ProductIcon | null;
  /** the line picked in the legend (works on touch, where there is no hover) */
  selected: ProductIcon | null;
  onSelect: (line: ProductIcon | null) => void;
}

export function BuildingSection({ active, selected, onSelect }: BuildingSectionProps) {
  const uid = useId();
  const soilId = `${uid}-soil`;
  const concreteId = `${uid}-concrete`;
  const fadeId = `${uid}-fade`;
  const wipeId = `${uid}-wipe`;

  return (
    <div className="building sheet" data-active={active ?? undefined}>
      <div className="sheet-field px-1 pt-5 pb-3 sm:px-6 sm:pt-8 xl:px-9 xl:pt-10">
        {/* registration marks at the corners of the drawing field */}
        <span aria-hidden="true" className="sheet-mark top-2.5 left-2.5" />
        <span aria-hidden="true" className="sheet-mark top-2.5 right-2.5 rotate-90" />
        <span aria-hidden="true" className="sheet-mark right-2.5 bottom-2.5 rotate-180" />
        <span aria-hidden="true" className="sheet-mark bottom-2.5 left-2.5 -rotate-90" />
        {/* phones crop the empty annotation margins (slice), from md the full frame shows */}
        <div className="@container relative mx-auto aspect-[600/465] w-full md:aspect-[720/465]">
          <svg
            viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 block size-full"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <pattern id={soilId} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="9" stroke="var(--color-ink)" strokeOpacity="0.09" strokeWidth="1" />
              </pattern>
              {/* concrete in section: scattered aggregate, as on a drawing */}
              <pattern id={concreteId} width="16" height="12" patternUnits="userSpaceOnUse">
                <rect width="16" height="12" fill="#eef1f0" />
                <g fill="none" stroke="var(--color-ink)" strokeOpacity="0.28" strokeWidth="0.6">
                  <path d="M2.5 3.2 l1.6 -1.4 l0.6 2 z M10.5 8.6 l1.8 -0.8 l-0.2 1.9 z" />
                </g>
                <g fill="var(--color-ink)" fillOpacity="0.3">
                  <circle cx="7.5" cy="2.5" r="0.55" />
                  <circle cx="13.5" cy="4.5" r="0.45" />
                  <circle cx="4.5" cy="9.5" r="0.5" />
                  <circle cx="9" cy="5.8" r="0.35" />
                </g>
              </pattern>
              <linearGradient id={`${fadeId}-g`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#fff" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <mask id={fadeId} maskUnits="userSpaceOnUse" x={VB.x} y="330" width={VB.w} height="170">
                <rect x={VB.x} y="330" width={VB.w} height="170" fill={`url(#${fadeId}-g)`} />
              </mask>
              {/* the materials are revealed from the foundation up */}
              <clipPath id={wipeId}>
                <rect data-wipe x={VB.x} y={VB.y} width={VB.w} height={VB.h} />
              </clipPath>
            </defs>

            {/* ground */}
            <rect x={VB.x + 20} y="330" width={VB.w - 40} height="170" fill={`url(#${soilId})`} mask={`url(#${fadeId})`} />
            <rect x="131" y="330" width="378" height="108" fill="var(--color-ground)" />

            {/* level datums */}
            <g className="b-datum">
              {LEVELS.map(({ name, y }) => (
                <g key={name}>
                  <path d={`M100 ${y} H134`} strokeDasharray="3 3" />
                  <path d={`M112 ${y - 7} H124 L118 ${y} Z`} />
                </g>
              ))}
            </g>

            {/* concrete */}
            <g fill={`url(#${concreteId})`}>
              {CONCRETE.map(([x, y, w, h]) => (
                <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} />
              ))}
              <rect x="380" y="56" width="84" height="49" />
              <rect x="360" y="404" width="92" height="16" />
              <rect x="576" y="330" width="40" height="22" />
            </g>

            {/* ---- materials: each line's, in its colour ---- */}
            <g clipPath={`url(#${wipeId})`}>
              <g data-zone="pce" fill="var(--color-pce)" fillOpacity="0.3">
                {CONCRETE.map(([x, y, w, h]) => (
                  <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} />
                ))}
              </g>
              <g data-zone="waterproofing" fill="none" stroke="var(--color-teal)" strokeWidth="2.25" strokeLinejoin="round">
                <path d="M146 107.5 H494" />
                <rect x="385" y="61" width="74" height="44" fill="color-mix(in oklab, var(--color-teal-mist) 60%, var(--color-paper))" strokeWidth="1.75" />
                <path d="M164 238 V257.5 H300 V238" />
                <path d="M131.5 334 V438.5 H508.5 V334" />
              </g>
              <g data-zone="grouts" fill="var(--color-ink-soft)" fillOpacity="0.75">
                <rect x="366" y="399" width="80" height="5" />
                <rect x="587" y="325" width="22" height="5" />
                <path d="M480 268 H506 M480 282 H506" stroke="var(--color-ink-soft)" strokeWidth="1.75" strokeLinecap="round" />
              </g>
            </g>

            {/* ---- outlines ---- */}
            <g className="b-ln">
              <path d={`M${VB.x + 20} 330 H131.5 M508.5 330 H${VB.w + VB.x - 20}`} />
              {CONCRETE.map(([x, y, w, h]) => (
                <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} />
              ))}
              <rect x="380" y="56" width="84" height="49" />
              {/* pump set on its plinth */}
              <rect x="360" y="404" width="92" height="16" />
              <rect x="364" y="396" width="84" height="3" />
              <rect x="374" y="366" width="42" height="30" rx="3" />
              <rect x="420" y="371" width="22" height="25" rx="2" />
              <path d="M416 381 H420 M384 366 V360 H406 V366" />
              {/* canopy: steel beam fixed to the column with resin anchors, on a post */}
              <rect x="500" y="262" width="5" height="26" />
              <rect x="505" y="271" width="101" height="8" />
              <rect x="595" y="279" width="6" height="41" />
              <rect x="585" y="321" width="26" height="4" />
              <rect x="576" y="330" width="40" height="22" />
            </g>

            {/* leaders and markers */}
            <g data-labels>
              {CALLOUTS.map((c) => (
                <g key={c.text} data-zone={c.line}>
                  <path d={`M${c.pt[0]} ${c.pt[1]} L${c.at[0]} ${c.at[1]}`} className="b-leader max-md:hidden" />
                  <circle cx={c.pt[0]} cy={c.pt[1]} r="2.75" fill={LINE_COLOR[c.line]} stroke="var(--color-paper)" strokeWidth="1.25" />
                </g>
              ))}
            </g>
          </svg>

          {/* annotation: HTML, so it stays crisp at any drawing size */}
          <div aria-hidden="true" className="absolute inset-0 max-md:hidden">
            {LEVELS.map(({ name, y }) => (
              <span
                key={name}
                className="absolute text-[clamp(0.58rem,1.5cqw,0.7rem)] leading-none font-medium tracking-[0.08em] whitespace-nowrap text-ink-soft uppercase"
                style={place(96, y - 4, "-100%")}
              >
                {name}
              </span>
            ))}
            {CALLOUTS.map((c) => (
              <span
                key={c.text}
                data-zone={c.line}
                data-label
                className="absolute bg-ground px-1.5 py-0.5 text-[clamp(0.68rem,1.95cqw,0.84rem)] leading-none font-medium whitespace-nowrap text-ink"
                style={place(c.at[0], c.at[1], SHIFT[c.align])}
              >
                {c.text}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* title block: the key (which doubles as the control), then the drawing's particulars */}
      <div className="relative grid border-t border-ink/14 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="px-3 py-3 sm:px-5 md:py-3.5">
          <p className="sheet-label">Key</p>
          <div role="group" aria-label="Highlight a product line in the drawing" className="mt-1.5 -ml-2 flex flex-wrap gap-x-0.5 gap-y-1 lg:flex-nowrap">
            {LEGEND.map((l) => {
              const on = selected === l.line;
              return (
                <button
                  key={l.line}
                  type="button"
                  data-legend
                  data-zone={l.line}
                  aria-pressed={on}
                  onClick={() => onSelect(on ? null : l.line)}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-[3px] whitespace-nowrap border border-transparent pr-2.5 pl-1.5 text-[0.8125rem] font-medium text-ink transition-[background-color,border-color,box-shadow] duration-200 hover:border-ink/15 hover:bg-paper/70 aria-pressed:border-ink/25 aria-pressed:bg-paper aria-pressed:shadow-[0_6px_14px_-10px_rgb(11_42_74/0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep"
                >
                  <MaterialChip kind={l.line} className="size-6 shrink-0" />
                  {l.key}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex gap-6 border-t border-ink/14 px-3 py-3 sm:px-5 md:block md:border-t-0 md:border-l md:py-3.5">
          <div>
            <p className="sheet-label">Drawing</p>
            <p className="mt-1.5 text-[0.8125rem] leading-snug font-semibold text-ink">Typical section</p>
          </div>
          <div className="md:mt-2.5">
            <p className="sheet-label">Scale</p>
            <p className="mt-1.5 text-[0.8125rem] leading-snug font-semibold text-ink">Not to scale</p>
          </div>
        </div>
      </div>

      {/* small screens hide the callouts, so the picked line's places are spelled out here */}
      <p aria-live="polite" className="border-t border-ink/14 px-3 py-3 text-[0.85rem] leading-snug text-ink-soft sm:px-5 md:hidden">
        {selected ? (
          <>
            <span className="font-semibold text-ink">{LEGEND.find((l) => l.line === selected)?.text}:</span>{" "}
            {PRODUCT_LINES.find((p) => p.icon === selected)?.places.join(", ")}
          </>
        ) : (
          "Tap a material in the key to see where it goes."
        )}
      </p>
    </div>
  );
}
