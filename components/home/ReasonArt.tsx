import { useId, type CSSProperties } from "react";

/**
 * Line drawings for "Why choose us", in the site's technical style: navy
 * outlines at one non-scaling weight, hatched concrete, and colour kept to the
 * materials (PCE amber, waterproofing teal, grout grey). One per reason.
 */
export type ReasonArtKind = "range" | "tailored" | "guidance" | "supply";

export function ReasonArt({ kind, className }: { kind: ReasonArtKind; className?: string }) {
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
        <clipPath id={`${id}-tank`}>
          <rect x="96" y="40" width="44" height="24" rx="12" />
        </clipPath>
      </defs>

      {kind === "range" && (
        <>
          {/* four samples, one bench: admixture, waterproofing, grout & anchor, data sheet */}
          <path d="M4 76.5 H156" className="ra-ln" />
          <path d="M4 80.5 H156" className="ra-ln ra-faint" />
          {/* graduated cylinder of PCE */}
          <path d="M18 30 V73 a3 3 0 0 0 3 3 H31 a3 3 0 0 0 3 -3 V30" className="ra-glass" />
          <path d="M19 48 H33 V73 a2 2 0 0 1 -2 2 H21 a2 2 0 0 1 -2 -2 Z" fill="var(--color-pce)" fillOpacity="0.75" className="ra-fill" style={{ "--rise": 1.5 } as CSSProperties} />
          <path d="M19 48 H33" stroke="var(--color-pce-shine)" strokeWidth="1.5" className="ra-meniscus" style={{ "--lift": "-13.5px" } as CSSProperties} />
          <path d="M18 30 V73 a3 3 0 0 0 3 3 H31 a3 3 0 0 0 3 -3 V30 M15 30 H37" className="ra-ln" />
          <path d="M34 38 H30 M34 46 H30 M34 54 H31.5 M34 62 H30" className="ra-ln ra-faint" />
          {/* a block wrapped in membrane */}
          <rect x="52" y="50" width="26" height="26" fill={`url(#${id})`} />
          <rect x="52" y="50" width="26" height="26" className="ra-ln" />
          <path d="M49.5 76 V47.5 H80.5 V76" fill="none" stroke="var(--color-teal)" strokeWidth="2.25" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          {/* base plate on grout, held by two anchors */}
          <rect x="94" y="60" width="30" height="16" fill={`url(#${id})`} />
          <rect x="94" y="60" width="30" height="16" className="ra-ln" />
          <rect x="99" y="56.5" width="20" height="3.5" fill="var(--color-ink-soft)" fillOpacity="0.75" />
          <path d="M103 48 V73 M115 48 V73" stroke="var(--color-ink-soft)" strokeWidth="1.75" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <rect x="97" y="52.5" width="24" height="4" className="ra-ln ra-paper" />
          <path d="M106 52.5 V42 H112 V52.5" className="ra-ln" />
          {/* the data sheet */}
          <path d="M134 36 H148 L153 41 V76 H134 Z" className="ra-ln ra-paper" />
          <path d="M148 36 V41 H153 M138 48 H149 M138 53 H149 M138 58 H145 M138 63 H148" className="ra-ln ra-faint" />
        </>
      )}

      {kind === "tailored" && (
        <>
          {/* three blend controls: mix, climate, site; each set to its own point */}
          {[
            { y: 22, at: 92, to: 124, c: "var(--color-pce)" },
            { y: 44, at: 58, to: 104, c: "var(--color-teal)" },
            { y: 66, at: 118, to: 74, c: "var(--color-grout-deep)" },
          ].map(({ y, at, to, c }) => (
            <g key={y}>
              <path d={`M14 ${y} H146`} className="ra-ln ra-faint" />
              {[14, 47, 80, 113, 146].map((x) => (
                <path key={x} d={`M${x} ${y + 6} V${y + 9}`} className="ra-ln ra-faint" />
              ))}
              {/* on hover each control retunes: the track stretches and the knob slides to its new point */}
              <path
                d={`M14 ${y} H${at}`}
                stroke={c}
                strokeWidth="3"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                className="ra-track"
                style={{ "--stretch": (to - 14) / (at - 14) } as CSSProperties}
              />
              <g className="ra-knob" style={{ "--slide": `${to - at}px` } as CSSProperties}>
                <circle cx={at} cy={y} r="6.5" className="ra-ln ra-paper" />
                <circle cx={at} cy={y} r="2.5" fill={c} />
              </g>
            </g>
          ))}
        </>
      )}

      {kind === "guidance" && (
        <>
          {/* a data sheet with its table, and a measured dose */}
          <path d="M22 10 H62 L72 20 V80 H22 Z" className="ra-ln ra-paper" />
          <path d="M62 10 V20 H72" className="ra-ln" />
          <path d="M30 24 H52" className="ra-ln" />
          <path d="M30 34 H64 M30 42 H64 M30 50 H64 M30 58 H64 M46 34 V58" className="ra-ln ra-faint" />
          <path d="M30 68 H56 M30 73 H48" className="ra-ln ra-faint" />
          {/* beaker */}
          <path d="M98 34 V74 a4 4 0 0 0 4 4 H130 a4 4 0 0 0 4 -4 V34" className="ra-glass" />
          <path d="M99 56 H133 V74 a3 3 0 0 1 -3 3 H102 a3 3 0 0 1 -3 -3 Z" fill="var(--color-pce)" fillOpacity="0.75" className="ra-fill" style={{ "--rise": 1.3 } as CSSProperties} />
          <path d="M99 56 H133" stroke="var(--color-pce-shine)" strokeWidth="1.5" className="ra-meniscus" style={{ "--lift": "-6.3px" } as CSSProperties} />
          <path d="M98 34 V74 a4 4 0 0 0 4 4 H130 a4 4 0 0 0 4 -4 V34 M95 34 H137" className="ra-ln" />
          <path d="M98 44 H104 M98 52 H102 M98 60 H104 M98 68 H102" className="ra-ln ra-faint" />
          {/* the dose, falling */}
          <g className="ra-drop">
            <path d="M116 14 C116 14 111 21 111 24.5 a5 5 0 0 0 10 0 C121 21 116 14 116 14 Z" fill="var(--color-teal-light)" fillOpacity="0.85" />
            <path d="M116 14 C116 14 111 21 111 24.5 a5 5 0 0 0 10 0 C121 21 116 14 116 14 Z" className="ra-ln" />
          </g>
          <path d="M116 34 V44" className="ra-ln ra-faint ra-trail" strokeDasharray="2 3" />
        </>
      )}

      {kind === "supply" && (
        <>
          {/* drum, bag and bulk tanker on one ground line; on hover the drum and bag are loaded in turn, the tank fills and the tanker rolls on */}
          <path d="M4 78.5 H156" className="ra-ln" />
          {/* drum */}
          <g className="ra-load">
            <rect x="10" y="30" width="30" height="48" rx="3" fill="var(--color-pce)" fillOpacity="0.32" />
            <rect x="10" y="30" width="30" height="48" rx="3" className="ra-ln" />
            <path d="M10 42 H40 M10 66 H40" className="ra-ln" />
            <path d="M16 30 V27 H22 V30" className="ra-ln" />
          </g>
          {/* bag */}
          <g className="ra-load ra-load-2">
            <path d="M54 78 C52 66 52 50 56 42 L60 36 H76 L80 42 C84 50 84 66 82 78 Z" fill="var(--color-grout)" fillOpacity="0.4" />
            <path d="M54 78 C52 66 52 50 56 42 L60 36 H76 L80 42 C84 50 84 66 82 78 Z" className="ra-ln" />
            <path d="M60 36 C64 33 72 33 76 36 M58 52 H78" className="ra-ln ra-faint" />
          </g>
          {/* tanker */}
          <g className="ra-drive">
            <rect x="96" y="40" width="44" height="24" rx="12" fill="var(--color-teal-mist)" />
            {/* the load inside the tank, rising */}
            <g clipPath={`url(#${id}-tank)`}>
              <rect x="96" y="40" width="44" height="24" fill="var(--color-pce)" fillOpacity="0.8" className="ra-tank" />
            </g>
            <rect x="96" y="40" width="44" height="24" rx="12" className="ra-ln" />
            <path d="M110 40 V36 H118 V40" className="ra-ln" />
            <path d="M140 52 H146 L152 60 V70 H92 V64" className="ra-ln" />
            <path d="M140 52 V64 H152" className="ra-ln ra-faint" />
            {[104, 140].map((cx) => (
              <g key={cx} className="ra-wheel">
                <circle cx={cx} cy="71.5" r="5.5" className="ra-ln ra-paper" />
                <path d={`M${cx - 3.5} 71.5 H${cx + 3.5} M${cx} 68 V75`} className="ra-ln ra-faint" />
              </g>
            ))}
          </g>
        </>
      )}
    </svg>
  );
}
