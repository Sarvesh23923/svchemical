import type { ReactNode } from "react";
import type { SampleId } from "@/content/products";

/**
 * Bench geometry. viewBox is 720 × 540 and the bench top sits at y = 540.
 * The bench is split into four equal stations (180 wide) so the HTML tabs
 * in the band below line up under each vessel.
 * Cylinder scale: 0 at y = 516, 60 at y = 216 → 5 units per graduation step.
 */
export const BENCH = { width: 720, height: 540 } as const;
export const CYL_ZERO_Y = 516;
export const CYL_UNIT = 5;
export const CYL_MAX = 60;

interface VesselProps {
  id: SampleId;
  lit: boolean;
  onSelect: (id: SampleId) => void;
  children: ReactNode;
}

function Vessel({ id, lit, onSelect, children }: VesselProps) {
  return (
    <g className="vessel" data-sample={id} data-lit={lit} onClick={() => onSelect(id)}>
      {children}
    </g>
  );
}

type StationProps = Omit<VesselProps, "id" | "children"> & { hatchId: string };

/* ---------- 1. Graduated cylinder: PCE admixtures ---------- */
const ticks = Array.from({ length: CYL_MAX / 2 + 1 }, (_, i) => i * 2);

export function Cylinder({ lit, onSelect }: Omit<StationProps, "hatchId">) {
  return (
    <Vessel id="pce" lit={lit} onSelect={onSelect}>
      <rect className="glass" x="64" y="198" width="52" height="326" rx="5" />
      <g data-part="liquid">
        <rect className="mat mat-pce" x="67" y="216" width="46" height="300" />
        <rect className="mat mat-pce-shine" x="73" y="216" width="5" height="300" />
      </g>
      <rect className="mat mat-pce" x="67" y="516" width="46" height="6" />
      <g data-part="bubbles" opacity="0">
        <circle className="mat mat-pce-shine" cx="80" cy="504" r="2.6" />
        <circle className="mat mat-pce-shine" cx="97" cy="508" r="3.4" />
        <circle className="mat mat-pce-shine" cx="88" cy="512" r="2" />
        <circle className="mat mat-pce-shine" cx="104" cy="506" r="2.2" />
      </g>
      <rect className="shine" x="70" y="204" width="3.5" height="312" rx="1.75" />
      <path data-part="meniscus" className="ln" d="M67 516 Q90 523 113 516" style={{ strokeWidth: 1.5 }} />
      {ticks.map((u) => {
        const y = CYL_ZERO_Y - u * CYL_UNIT;
        const major = u % 10 === 0;
        return (
          <g key={u}>
            <line className="tick" x1="67" x2={major ? 83 : 75} y1={y} y2={y} />
            {major && u > 0 && (
              <text className="scale-num" x="122" y={y + 3.5}>
                {u}
              </text>
            )}
          </g>
        );
      })}
      <rect className="ln draw" x="64" y="198" width="52" height="326" rx="5" />
      <path className="ln draw" d="M56 198 H122 M58 198 L51 189" />
      <path className="ln draw" d="M40 540 L52 524 H128 L140 540" />
    </Vessel>
  );
}

/* ---------- 2. Coated specimen: waterproofing ---------- */
export function CoatedTile({ lit, onSelect, hatchId }: StationProps) {
  return (
    <Vessel id="waterproofing" lit={lit} onSelect={onSelect}>
      <rect className="solid" x="200" y="460" width="140" height="80" />
      <rect className="hatch-fill" x="200" y="460" width="140" height="80" fill={`url(#${hatchId})`} />
      <g className="mat">
        <path d="M218 482 l9 -4 l5 7 l-8 5 z M262 500 l11 -2 l2 9 l-10 3 z M300 474 l8 3 l-3 8 l-8 -3 z M236 518 l7 -5 l6 6 l-7 5 z M314 512 l10 1 l-2 9 l-9 -2 z" />
      </g>
      <rect className="ln draw" x="200" y="460" width="140" height="80" />
      <rect data-part="membrane" className="mat mat-teal" x="198" y="450" width="144" height="10" rx="2" />
      <g data-part="drops">
        <ellipse className="mat mat-drop" cx="236" cy="444" rx="6" ry="4.5" />
        <ellipse className="mat mat-drop" cx="270" cy="444" rx="6" ry="4.5" />
        <ellipse className="mat mat-drop" cx="304" cy="444" rx="6" ry="4.5" />
      </g>
    </Vessel>
  );
}

/* ---------- 3. Flow cone: grouts ---------- */
export function FlowCone({ lit, onSelect, clipId }: Omit<StationProps, "hatchId"> & { clipId: string }) {
  return (
    <Vessel id="grouts" lit={lit} onSelect={onSelect}>
      <defs>
        <clipPath id={clipId}>
          <path d="M421 353 H479 L454 408 H446 Z" />
        </clipPath>
      </defs>

      {/* stand */}
      <path className="ln draw" d="M410 540 L428 382 M490 540 L472 382 M424 382 H476" />

      {/* funnel: the grout level drops inside the clipped interior */}
      <path className="glass" d="M418 350 H482 L455 410 H445 Z" />
      <g clipPath={`url(#${clipId})`}>
        <rect data-part="funnel-grout" className="mat mat-grout" x="416" y="360" width="68" height="52" />
      </g>
      <path className="shine-line" d="M425 355 L446 402" />
      <path className="ln draw" d="M412 350 H488 M418 350 L445 410 H455 L482 350" />
      <rect className="ln draw" x="446" y="410" width="8" height="14" />

      <rect className="glass" x="426" y="492" width="48" height="48" />
      {/* pour: nozzle tip down into the beaker, drawn behind the rising fill */}
      <path data-part="stream" className="stream" d="M450 425 V538" />
      <rect data-part="beaker-fill" className="mat mat-grout-deep" x="427" y="500" width="46" height="39" />
      <rect className="shine" x="430" y="497" width="3" height="38" rx="1.5" />
      <path className="ln draw" d="M418 492 H426 V540 H474 V492 H482" />
    </Vessel>
  );
}

/* ---------- 4. Cartridge over drilled block: chemical anchors ---------- */
export function AnchorCartridge({ lit, onSelect, hatchId }: StationProps) {
  return (
    <Vessel id="anchors" lit={lit} onSelect={onSelect}>
      <rect className="solid" x="570" y="440" width="120" height="100" />
      <rect className="hatch-fill" x="570" y="440" width="120" height="100" fill={`url(#${hatchId})`} />
      <rect x="622" y="440" width="16" height="72" fill="var(--color-ground)" />
      <rect data-part="hole-resin" className="mat mat-teal" x="624" y="442" width="12" height="68" />
      <path className="ln draw" d="M570 540 V440 H622 V512 H638 V440 H690 V540" />

      <rect className="glass" x="610" y="330" width="40" height="72" />
      <g data-part="chambers">
        <rect className="mat mat-teal" x="613" y="344" width="15" height="56" />
        <rect className="mat mat-drop" x="632" y="344" width="15" height="56" />
      </g>
      <rect className="shine" x="615" y="334" width="2.5" height="64" rx="1.25" />
      <rect className="ln draw" x="610" y="330" width="20" height="72" />
      <rect className="ln draw" x="630" y="330" width="20" height="72" />
      <g data-part="plunger">
        <rect className="ln" x="606" y="318" width="48" height="8" rx="2" />
        <path className="ln" d="M620 318 V306 M640 318 V306 M612 306 H648" />
      </g>
      <path className="glass" d="M620 402 H640 L633 434 H627 Z" />
      <path data-part="resin-line" className="resin-line" d="M630 404 V432" />
      <path className="ln draw" d="M620 402 L627 434 H633 L640 402" />
      <path className="ln" d="M626 408 L634 412 L626 417 L634 421 L627 426" style={{ strokeWidth: 1.25 }} />
    </Vessel>
  );
}
