"use client";

import { useState, type CSSProperties, type ReactNode } from "react";

const ORIG: CSSProperties = {
  transformBox: "fill-box",
  transformOrigin: "50% 100%",
  transition: "transform 1.2s cubic-bezier(0.16,1,0.3,1)",
};
const MONO = "var(--font-mono, 'IBM Plex Mono', ui-monospace, monospace)";
const INK = "var(--color-ink)";
const TEAL = "var(--color-teal)";
const MIST = "#cfeae3";
const MUTE = "#7f97a8";

const PLAY = "M8 5v14l11-7z";
const REPLAY = "M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5";

function Tile({
  aria,
  on,
  onPick,
  art,
  d,
  label,
  hint,
  doneHint,
}: {
  label: string;
  hint: string;
  doneHint: string;
  aria: string;
  on: boolean;
  onPick: () => void;
  art: ReactNode;
  d: string;
}) {
  return (
    <li data-reveal data-rise>
      <button
        type="button"
        onClick={onPick}
        aria-pressed={on}
        aria-label={aria}
        className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-[10px] border border-[#b9d6d1] bg-paper p-0 text-left outline outline-1 outline-[#b9d6d1] shadow-[0_14px_28px_-20px_rgba(11,42,74,0.5)] transition-[transform,border-color,box-shadow] duration-400 ease-(--ease-out-expo) hover:-translate-y-1 hover:border-teal hover:shadow-[0_22px_34px_-20px_rgba(11,42,74,0.55)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-teal"
      >
        {art}
        <span
          aria-hidden="true"
          className={`absolute inset-x-2.5 bottom-2.5 flex items-center gap-2 rounded-lg border border-[#b9d6d1] bg-white/95 px-3 py-2 text-[0.8125rem] leading-tight shadow-[0_10px_20px_-14px_rgba(11,42,74,0.5)] transition-[opacity,transform] duration-400 ease-(--ease-out-expo) group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 ${on ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
        >
          <span
            className={`size-2 flex-none rounded-full ${on ? "bg-teal" : "bg-[#b9d6d1]"}`}
          />
          <span className="min-w-0">
            <span className="block font-bold text-ink">{label}</span>
            <span className="block truncate text-ink-soft">
              {on ? doneHint : hint}
            </span>
          </span>
        </span>
        <span
          aria-hidden="true"
          className="absolute top-2.5 right-2.5 inline-flex size-[1.875rem] items-center justify-center rounded-full border border-[#b9d6d1] bg-white opacity-70 transition-[opacity,transform] duration-300 group-hover:scale-110 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke={TEAL}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={d} />
          </svg>
        </span>
      </button>
    </li>
  );
}

const frame = {
  viewBox: "0 0 320 240",
  className: "block size-full",
  role: "img",
} as const;
const line = {
  fill: "none",
  stroke: INK,
  strokeWidth: 1.6,
  strokeLinejoin: "round",
  strokeLinecap: "round",
} as const;

/**
 * About, the four drawings: the plant, the lab, the site and the support, each a
 * line drawing in the site's ink, teal and mist. Pick one to set it going (fill the
 * tank, run a slump test, move the load, tick the checklist); pick again to reset.
 * Our own drawings, not photographs of any real plant, lab or site.
 */
export function AboutTiles() {
  const [t0, setT0] = useState(false);
  const [t1, setT1] = useState(false);
  const [t2, setT2] = useState(false);
  const [done, setDone] = useState(false);

  const tick = (i: number): CSSProperties => ({
    strokeDasharray: 16,
    transition: `stroke-dashoffset 0.5s ease ${(i * 0.12).toFixed(2)}s`,
    strokeDashoffset: done ? 0 : 16,
  });

  return (
    <>
      <style>{`
        @keyframes ab-flow{to{stroke-dashoffset:-28}}
        @keyframes ab-bob{from{transform:translateY(0)}to{transform:translateY(8px)}}
        @keyframes ab-drip{0%{transform:translateY(0);opacity:1}80%{transform:translateY(16px);opacity:1}100%{transform:translateY(18px);opacity:0}}
        .ab-bob{animation:ab-bob 3.4s ease-in-out infinite alternate}
        .ab-drip{animation:ab-drip 1.8s ease-in infinite}
        @media (prefers-reduced-motion: reduce){.ab-bob,.ab-drip{animation:none}}
      `}</style>
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <pattern
            id="ab-bp"
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <rect width="16" height="16" fill="#fbfdfc" />
            <path
              d="M16 0 H0 V16"
              fill="none"
              stroke="#e1edea"
              strokeWidth="0.8"
            />
          </pattern>
          <pattern
            id="ab-hatch"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <rect width="8" height="8" fill="#eef4f2" />
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="8"
              stroke="#b8c9cf"
              strokeWidth="1"
            />
          </pattern>
          <pattern
            id="ab-grain"
            width="14"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="3" cy="4" r="1.3" fill="#a9b9b6" />
            <circle cx="10" cy="10" r="0.9" fill="#a9b9b6" />
          </pattern>
        </defs>
      </svg>

      <ul className="mx-auto grid w-full max-w-[84rem] grid-cols-2 gap-3 px-5 sm:gap-6 sm:px-8 lg:grid-cols-4 3xl:max-w-[100rem]">
        {/* 1: the plant; the tank fills and the pipe flows */}
        <Tile
          aria="Fill the tank: Our plant"
          label="Our plant"
          hint="Tap to fill the tank"
          doneHint="Tank filling · tap to reset"
          on={t0}
          onPick={() => setT0((v) => !v)}
          d={t0 ? REPLAY : PLAY}
          art={
            <svg
              {...frame}
              aria-label="Our plant: storage tanks, a pipe rack, the plant building and drums of product"
            >
              <rect width="320" height="240" fill="url(#ab-bp)" />
              <rect
                x="0"
                y="200"
                width="320"
                height="40"
                fill="url(#ab-hatch)"
              />
              <g {...line}>
                <path d="M30 200 V82 Q55 62 80 82 V200" fill={MIST} />
                <rect
                  x="31"
                  y="150"
                  width="48"
                  height="49"
                  fill={TEAL}
                  opacity="0.4"
                  stroke="none"
                  style={{ ...ORIG, transform: `scaleY(${t0 ? 2.3 : 1})` }}
                />
                <path
                  d="M30 104 H80 M30 132 H80 M30 160 H80"
                  stroke={MUTE}
                  strokeWidth="1"
                />
                <rect
                  x="30"
                  y="112"
                  width="50"
                  height="14"
                  fill={TEAL}
                  stroke="none"
                />
                <path d="M100 200 V110 Q120 96 140 110 V200" fill="#fbfdfc" />
                <path
                  d="M100 132 H140 M100 160 H140"
                  stroke={MUTE}
                  strokeWidth="1"
                />
                <path
                  d="M80 92 H176 M80 98 H176 M140 120 H176"
                  strokeWidth="1.4"
                />
                <path
                  d="M176 95 H80"
                  stroke={TEAL}
                  strokeWidth="3"
                  style={{
                    strokeDasharray: "6 6",
                    transition: "opacity 0.4s ease",
                    animation: "ab-flow 0.9s linear infinite",
                    opacity: t0 ? 1 : 0,
                  }}
                />
                <path
                  d="M120 98 V110 M160 98 V130 M156 130 H164"
                  strokeWidth="1.2"
                />
                <path d="M176 200 V132 H300 V200" fill="#fbfdfc" />
                <path
                  d="M176 132 L200 114 V132 L224 114 V132 L248 114 V132 L272 114 V132 L296 114 V132"
                  fill={MIST}
                />
                <path
                  d="M186 142 h16 v10 h-16 z M210 142 h16 v10 h-16 z M234 142 h16 v10 h-16 z"
                  strokeWidth="1.2"
                />
                <path d="M258 162 H292 V200 H258 Z" fill="#e6efed" />
                <path
                  d="M258 170 H292 M258 178 H292 M258 186 H292 M258 194 H292"
                  stroke={MUTE}
                  strokeWidth="0.8"
                />
                <path d="M0 200 H320" strokeWidth="1.8" />
                <circle cx="124" cy="150" r="7" fill="#ffffff" />
                <path d="M124 150 l4 -4" strokeWidth="1.2" />
              </g>
              <path
                d="M84 86 V200 M91 86 V200 M84 94 H91M84 104 H91M84 114 H91M84 124 H91M84 134 H91M84 144 H91M84 154 H91M84 164 H91M84 174 H91M84 184 H91M84 194 H91"
                fill="none"
                stroke={INK}
                strokeWidth="1"
              />
              <g stroke={INK} strokeWidth="1.4">
                <rect
                  x="186"
                  y="174"
                  width="18"
                  height="26"
                  rx="2"
                  fill={TEAL}
                />
                <rect
                  x="208"
                  y="174"
                  width="18"
                  height="26"
                  rx="2"
                  fill="#fbfdfc"
                />
                <rect
                  x="230"
                  y="174"
                  width="18"
                  height="26"
                  rx="2"
                  fill="#fbfdfc"
                />
                <rect
                  x="197"
                  y="148"
                  width="18"
                  height="26"
                  rx="2"
                  fill="#fbfdfc"
                />
                <path
                  d="M186 183 H204 M186 191 H204 M208 183 H226 M208 191 H226 M230 183 H248 M230 191 H248 M197 157 H215 M197 165 H215"
                  strokeWidth="0.8"
                />
              </g>
            </svg>
          }
        />

        {/* 2: the lab; a burette doses a beaker, then the slump is measured */}
        <Tile
          aria="Run a slump test: In the lab"
          label="In the lab"
          hint="Tap to run a slump test"
          doneHint="Slump measured · tap to reset"
          on={t1}
          onPick={() => setT1((v) => !v)}
          d={t1 ? REPLAY : PLAY}
          art={
            <svg
              {...frame}
              aria-label="In the lab: a burette dosing into a beaker, and a slump test with the slump measured"
            >
              <rect width="320" height="240" fill="url(#ab-bp)" />
              <g {...line}>
                <path d="M16 196 H304" strokeWidth="2" />
                <path d="M16 202 H304" stroke={MUTE} strokeWidth="1" />
                <rect x="34" y="188" width="56" height="8" fill="#fbfdfc" />
                <path d="M52 188 V30" strokeWidth="2" />
                <path d="M52 62 H96 M92 56 V68" />
                <rect x="92" y="34" width="10" height="110" fill="#fbfdfc" />
                <path
                  d="M92 50 h4 M92 60 h6 M92 70 h4 M92 80 h6 M92 90 h4 M92 100 h6 M92 110 h4 M92 120 h6"
                  strokeWidth="0.9"
                />
                <rect
                  x="93"
                  y="96"
                  width="8"
                  height="47"
                  fill={TEAL}
                  stroke="none"
                  style={{ ...ORIG, transform: `scaleY(${t1 ? 0.4 : 1})` }}
                />
                <path d="M90 146 H104 M97 144 V156" />
                <path d="M78 160 V196 H116 V160" fill="#fbfdfc" />
                <rect
                  x="79"
                  y="176"
                  width="36"
                  height="19"
                  fill={TEAL}
                  stroke="none"
                  opacity="0.85"
                  style={{ ...ORIG, transform: `scaleY(${t1 ? 1.8 : 1})` }}
                />
                <path d="M78 170 h6 M78 180 h6 M78 188 h6" strokeWidth="0.9" />
                <g
                  style={{
                    transition: "opacity 0.8s ease 0.4s",
                    opacity: t1 ? 1 : 0,
                  }}
                >
                  <path
                    d="M174 196 L190 98 H230 L246 196"
                    stroke={MUTE}
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M162 196 Q168 150 196 140 Q214 134 230 140 Q254 150 260 196 Z"
                    fill={MIST}
                  />
                  <path
                    d="M162 196 Q168 150 196 140 Q214 134 230 140 Q254 150 260 196 Z"
                    fill="url(#ab-grain)"
                    stroke="none"
                  />
                  <path d="M276 98 V138" stroke={TEAL} />
                  <path
                    d="M272 104 L276 98 L280 104 M272 132 L276 138 L280 132"
                    stroke={TEAL}
                  />
                  <path
                    d="M234 98 H284 M234 138 H284"
                    stroke={MUTE}
                    strokeWidth="0.9"
                  />
                </g>
                <g
                  style={{
                    transition:
                      "transform 1s cubic-bezier(0.16,1,0.3,1), opacity 0.8s ease",
                    transform: `translateY(${t1 ? -70 : 0}px)`,
                    opacity: t1 ? 0 : 1,
                  }}
                >
                  <path d="M174 196 L190 98 H230 L246 196 Z" fill={MIST} />
                  <path
                    d="M174 196 L190 98 H230 L246 196 Z"
                    fill="url(#ab-grain)"
                    stroke="none"
                  />
                  <path d="M186 98 H234" strokeWidth="2.4" />
                </g>
              </g>
              <circle
                className="ab-drip"
                cx="97"
                cy="160"
                r="2.6"
                fill={TEAL}
              />
              <text
                x="284"
                y="122"
                fontFamily={MONO}
                fontSize="10"
                fill={INK}
                style={{
                  transition: "opacity 0.8s ease 0.6s",
                  opacity: t1 ? 1 : 0,
                }}
              >
                slump
              </text>
            </svg>
          }
        />

        {/* 3: the site; the crane carries its load along the jib */}
        <Tile
          aria="Move the load: On site"
          label="On site"
          hint="Tap to move the load"
          doneHint="Load in place · tap to reset"
          on={t2}
          onPick={() => setT2((v) => !v)}
          d={t2 ? REPLAY : PLAY}
          art={
            <svg
              {...frame}
              aria-label="On site: a lattice tower crane carrying rebar over a building under construction"
            >
              <rect width="320" height="240" fill="url(#ab-bp)" />
              <rect
                x="0"
                y="204"
                width="320"
                height="36"
                fill="url(#ab-hatch)"
              />
              <path
                d="M40 44 V204 M52 44 V204 M40 204 L52 192 M52 192 L40 180 M40 180 L52 168 M52 168 L40 156 M40 156 L52 144 M52 144 L40 132 M40 132 L52 120 M52 120 L40 108 M40 108 L52 96 M52 96 L40 84 M40 84 L52 72 M52 72 L40 60 M40 60 L52 48"
                fill="none"
                stroke={INK}
                strokeWidth="1.1"
              />
              <path
                d="M20 36 H308 M20 44 H308 M20 44 L32 36 M32 36 L44 44 M44 44 L56 36 M56 36 L68 44 M68 44 L80 36 M80 36 L92 44 M92 44 L104 36 M104 36 L116 44 M116 44 L128 36 M128 36 L140 44 M140 44 L152 36 M152 36 L164 44 M164 44 L176 36 M176 36 L188 44 M188 44 L200 36 M200 36 L212 44 M212 44 L224 36 M224 36 L236 44 M236 44 L248 36 M248 36 L260 44 M260 44 L272 36 M272 36 L284 44 M284 44 L296 36 M296 36 L308 44"
                fill="none"
                stroke={INK}
                strokeWidth="1.1"
              />
              <path
                d="M46 18 L20 36 M46 18 L300 36 M46 18 V36"
                fill="none"
                stroke={INK}
                strokeWidth="1.1"
              />
              <rect x="20" y="44" width="16" height="12" fill={INK} />
              <path
                d="M46 18 V6 L60 11 L46 15"
                fill={TEAL}
                stroke={INK}
                strokeWidth="1"
              />
              <rect
                x="54"
                y="44"
                width="14"
                height="12"
                fill="#fbfdfc"
                stroke={INK}
                strokeWidth="1.2"
              />
              <g
                style={{
                  transition: "transform 1.6s cubic-bezier(0.65,0,0.35,1)",
                  transform: `translateX(${t2 ? 52 : 0}px)`,
                }}
              >
                <g className="ab-bob">
                  <path d="M206 44 V104" stroke={INK} strokeWidth="1" />
                  <rect x="200" y="44" width="12" height="5" fill={INK} />
                  <path
                    d="M190 104 L206 98 L222 104"
                    fill="none"
                    stroke={INK}
                    strokeWidth="1"
                  />
                  <path
                    d="M176 106 H236 M176 110 H236 M176 114 H236"
                    stroke={TEAL}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </g>
              </g>
              <g fill="none" stroke={INK} strokeWidth="1.6">
                <rect x="140" y="124" width="150" height="8" fill={TEAL} />
                <rect x="140" y="156" width="150" height="8" fill={MIST} />
                <rect x="140" y="184" width="150" height="8" fill={MIST} />
                <path
                  d="M150 132 V156 M196 132 V156 M242 132 V156 M282 132 V156 M150 164 V184 M196 164 V184 M242 164 V184 M282 164 V184 M150 192 V204 M196 192 V204 M242 192 V204 M282 192 V204"
                  strokeWidth="1.8"
                />
                <path
                  d="M296 100 V204 M308 100 V204 M290 116 H312 M290 140 H312 M290 164 H312 M290 188 H312"
                  stroke={MUTE}
                  strokeWidth="1"
                />
                <path
                  d="M160 104 V124 M180 104 V124 M200 112 V124 M260 104 V124 M280 104 V124"
                  stroke={MUTE}
                  strokeWidth="0.9"
                />
                <path d="M0 204 H320" strokeWidth="1.8" />
              </g>
            </svg>
          }
        />

        {/* 4: the support; the checklist ticks off */}
        <Tile
          aria="Tick the checklist: On-site support"
          label="On-site support"
          hint="Tap to tick the checklist"
          doneHint="All checked · tap to reset"
          on={done}
          onPick={() => setDone((v) => !v)}
          d={done ? REPLAY : PLAY}
          art={
            <svg
              {...frame}
              aria-label="On-site support: a hard hat, a checked clipboard and rolled drawings"
            >
              <rect width="320" height="240" fill="url(#ab-bp)" />
              <g {...line}>
                <path d="M10 180 H310" strokeWidth="2" />
                <path d="M10 188 H310" stroke={MUTE} strokeWidth="1" />
                <path
                  d="M50 172 Q52 116 96 112 Q140 116 142 172 Z"
                  fill="#ffffff"
                />
                <path
                  d="M36 172 Q36 180 46 180 H146 Q156 180 156 172 Z"
                  fill="#ffffff"
                />
                <path
                  d="M88 113 Q86 140 88 172 M104 113 Q106 140 104 172"
                  strokeWidth="1.2"
                />
                <path d="M58 150 H134" stroke={TEAL} strokeWidth="5" />
                <rect
                  x="170"
                  y="94"
                  width="62"
                  height="86"
                  rx="4"
                  fill="#d9c7a2"
                />
                <rect
                  x="176"
                  y="104"
                  width="50"
                  height="70"
                  fill="#ffffff"
                  strokeWidth="1"
                />
                <rect
                  x="190"
                  y="88"
                  width="22"
                  height="12"
                  rx="2"
                  fill={MUTE}
                />
                <path
                  d="M182 118 l3 3 l6 -6"
                  stroke={TEAL}
                  strokeWidth="2.4"
                  style={tick(0)}
                />
                <path
                  d="M182 136 l3 3 l6 -6"
                  stroke={TEAL}
                  strokeWidth="2.4"
                  style={tick(1)}
                />
                <path
                  d="M182 154 l3 3 l6 -6"
                  stroke={TEAL}
                  strokeWidth="2.4"
                  style={tick(2)}
                />
                <path
                  d="M196 118 H220 M196 136 H216 M196 154 H220"
                  strokeWidth="1"
                />
                <path d="M240 160 H300 M240 180 H300" />
                <ellipse cx="240" cy="170" rx="5" ry="10" fill="#ffffff" />
                <ellipse cx="300" cy="170" rx="5" ry="10" fill="#e6efed" />
                <path d="M248 142 H304 M248 160 H304" />
                <ellipse cx="248" cy="151" rx="4.5" ry="9" fill="#ffffff" />
                <ellipse cx="304" cy="151" rx="4.5" ry="9" fill={MIST} />
                <path
                  d="M270 160 V180 M270 142 V160"
                  stroke={TEAL}
                  strokeWidth="2"
                />
              </g>
            </svg>
          }
        />
      </ul>
    </>
  );
}
