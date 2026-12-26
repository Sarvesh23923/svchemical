"use client";

import { useRef, useState, type ReactNode } from "react";
import { APPROACH } from "@/content/about";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

const INK = "var(--color-ink)";
const TEAL = "var(--color-teal)";
const MIST = "#cfeae3";
const MUTE = "#7f97a8";
const MONO = "var(--font-mono, 'IBM Plex Mono', ui-monospace, monospace)";

const line = {
  fill: "none",
  stroke: INK,
  strokeWidth: 1.6,
  strokeLinejoin: "round",
  strokeLinecap: "round",
} as const;
const mini = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "#3bb5a5",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** the small icon each folded panel carries */
const MINI: readonly ReactNode[] = [
  <svg key="0" {...mini} aria-hidden="true">
    <path d="M7 3h7l5 5v13H7z" />
    <path d="M14 3v5h5M10 13h6M10 17h6" />
  </svg>,
  <svg key="1" {...mini} aria-hidden="true">
    <path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4A1.5 1.5 0 0 0 19 19l-5-10V3" />
  </svg>,
  <svg key="2" {...mini} aria-hidden="true">
    <path d="M4 6h4v6H4zM10 6h4v6h-4zM16 6h4v6h-4z" />
    <path d="M6 12v3h12v-3M12 15v5" />
  </svg>,
  <svg key="3" {...mini} aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>,
];

const Tick = () => (
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke={TEAL}
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12l5 5 9-10" />
  </svg>
);

/** the open panel's picture: panel 1 is the data sheet itself, the others a drawing */
function Picture({ i, sheet }: { i: number; sheet?: readonly string[] }) {
  if (i === 0 && sheet) {
    return (
      <div className="min-w-0 flex-[1_1_17rem] -rotate-[1.5deg] rounded-[6px] border border-[#b9d6d1] border-t-4 border-t-teal bg-white px-5 py-5 shadow-[0_16px_32px_-20px_rgb(11_42_74/0.35)]">
        <p className="mb-2.5 text-[1rem] font-semibold text-ink">
          Every data sheet lists
        </p>
        <ul className="font-mono text-[0.875rem]">
          {sheet.map((t) => (
            <li
              key={t}
              className="flex items-center gap-2.5 border-b border-[#e6efed] py-2 last:border-b-0"
            >
              <Tick />
              {t}
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 260"
      className="h-auto max-w-[27rem] min-w-0 flex-[1_1_17rem]"
    >
      <rect width="320" height="260" fill="url(#ap-bp)" rx="12" />
      {i === 1 && (
        <>
          <g {...line}>
            <path d="M24 222 H296" />
            {/* wall: block courses, the right half plastered with a fresh coat */}
            <path d="M176 222 V84 H292 V222" fill="#fbfdfc" />
            <path
              d="M176 116 H292 M176 148 H292 M176 180 H292"
              strokeWidth="1"
            />
            <path
              d="M206 84 V116 M246 116 V148 M206 148 V180 M246 180 V222 M276 84 V116"
              strokeWidth="1"
            />
            <path d="M176 84 H232 V222 H176 Z" fill="none" />
            <path
              d="M232 84 H292 V222 H232 Z"
              fill={TEAL}
              stroke="none"
              opacity="0.88"
            />
            <path d="M232 84 V222" stroke={INK} strokeWidth="2" />
            {/* pail with a measuring band */}
            <path d="M34 128 H112 L104 222 H42 Z" fill="#fbfdfc" />
            <path d="M31 128 H115" strokeWidth="2.4" />
            <path d="M38 150 H108 L106 176 H40 Z" fill={MIST} />
            <path d="M52 188 h12 M52 200 h8 M52 212 h12" strokeWidth="1" />
            <path d="M40 128 C40 88 106 88 106 128" />
            {/* trowel */}
            <g transform="rotate(-24 150 188)">
              <path
                d="M126 176 L174 176 L186 188 L174 200 L126 200 Z"
                fill={MIST}
              />
              <path d="M126 188 H108" strokeWidth="5" />
              <path d="M108 188 H92" strokeWidth="8" stroke={TEAL} />
            </g>
          </g>
          <text x="40" y="74" fontFamily={MONO} fontSize="11" fill={INK}>
            mix on site
          </text>
          <text x="236" y="70" fontFamily={MONO} fontSize="11" fill={INK}>
            apply
          </text>
        </>
      )}
      {i === 2 && (
        <>
          <g {...line}>
            <g fill="#fbfdfc">
              <path d="M28 40 H76 V100 H28 Z" />
              <path d="M60 40 V30 H72 V40 M34 40 Q34 30 44 30 H52" />
              <path d="M130 40 H178 V100 H130 Z" />
              <path d="M162 40 V30 H174 V40 M136 40 Q136 30 146 30 H154" />
              <path d="M232 40 H280 V100 H232 Z" />
              <path d="M264 40 V30 H276 V40 M238 40 Q238 30 248 30 H256" />
            </g>
            <rect
              x="29"
              y="70"
              width="46"
              height="29"
              fill={MIST}
              stroke="none"
            />
            <rect
              x="131"
              y="60"
              width="46"
              height="39"
              fill={TEAL}
              stroke="none"
            />
            <rect
              x="233"
              y="80"
              width="46"
              height="19"
              fill={INK}
              stroke="none"
            />
            <path
              d="M52 100 V130 H154 M154 100 V150 M256 100 V130 H154"
              strokeWidth="2"
            />
            <circle cx="154" cy="130" r="5" fill="#fbfdfc" />
            <path
              d="M112 150 H196 V226 Q196 238 184 238 H124 Q112 238 112 226 Z"
              fill="#fbfdfc"
            />
            <rect
              x="113"
              y="186"
              width="82"
              height="51"
              fill={TEAL}
              stroke="none"
              opacity="0.9"
            />
            <path d="M154 150 V200 M140 200 H168" strokeWidth="2" />
            <path
              d="M208 176 L230 176 M208 196 H222"
              stroke={MUTE}
              strokeWidth="1"
            />
          </g>
          <text x="210" y="216" fontFamily={MONO} fontSize="11" fill={INK}>
            your blend
          </text>
        </>
      )}
      {i === 3 && (
        <>
          <g
            fill="none"
            stroke="#c99a2e"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <circle cx="270" cy="50" r="18" fill="#fbeec9" />
            <path d="M270 22 V26 M270 74 V78 M242 50 H246 M294 50 H298 M250 30 L253 33 M287 67 L290 70 M250 70 L253 67 M287 33 L290 30" />
          </g>
          <g {...line}>
            <rect x="190" y="100" width="110" height="140" fill={MIST} />
            <rect
              x="190"
              y="100"
              width="110"
              height="140"
              fill="url(#ap-grain)"
              stroke="none"
            />
            <path d="M190 100 V240" strokeWidth="2.2" />
            <path
              d="M190 162 H262 M190 178 H262 M262 162 V178"
              fill="#fbfdfc"
            />
            <rect
              x="191"
              y="163"
              width="66"
              height="14"
              fill="#e9d6a8"
              stroke="none"
            />
            <path d="M30 154 H150 V186 H30 Z" fill="#fbfdfc" />
            <path d="M150 162 H186 L194 168 L186 176 H150" fill={TEAL} />
            <path d="M30 186 L46 230 H60 L48 186" fill="#fbfdfc" />
            <path d="M60 186 Q66 206 58 220" strokeWidth="2.4" />
            <path d="M20 170 H30 M14 160 V180" />
            <path d="M44 154 V186 M90 154 V186" stroke={MUTE} strokeWidth="1" />
          </g>
          <text x="196" y="96" fontFamily={MONO} fontSize="11" fill={INK}>
            drilled hole · resin
          </text>
        </>
      )}
    </svg>
  );
}

/**
 * About, the last section, from the design canvas: four panels in a row, one open
 * at a time. The open one is wide, on white with a teal top edge, and shows a
 * picture and the brochure's line; the others fold to teal-mist with a small icon
 * and a short line. Pick a panel (or its + mark) to open it, pick it again to
 * close it. On small screens the panels stack.
 */
export function OurApproach() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(-1);
  const hovered = useRef(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(ref);
        // position only, so no text is ever hidden
        gsap.from(q("[data-head] > *"), {
          y: 24,
          duration: 1,
          ease: "expo.out",
          stagger: 0.08,
          clearProps: "transform",
          scrollTrigger: {
            trigger: q("[data-head]")[0],
            start: "top 85%",
            once: true,
          },
        });
        gsap.from(q("[data-panel]"), {
          y: 32,
          duration: 1,
          ease: "expo.out",
          stagger: 0.08,
          clearProps: "transform",
          scrollTrigger: {
            trigger: q("[data-panel]")[0],
            start: "top 90%",
            once: true,
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      aria-labelledby="approach-title"
      className="relative bg-paper"
    >
      <style>{`
        @keyframes ap-rise{from{opacity:0;transform:translateY(18px)}}
        @keyframes ap-flow{to{stroke-dashoffset:-28}}
        .ap-in{animation:ap-rise 0.8s cubic-bezier(0.16,1,0.3,1) both}
        .ap-flow{animation:ap-flow 1.2s linear infinite}
        @media (prefers-reduced-motion: reduce){.ap-in,.ap-flow{animation:none}}
      `}</style>
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <pattern
            id="ap-bp"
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
            id="ap-grain"
            width="14"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="3" cy="4" r="1.3" fill="#a9b9b6" />
            <circle cx="10" cy="10" r="0.9" fill="#a9b9b6" />
          </pattern>
        </defs>
      </svg>

      <div className="mx-auto w-full max-w-[84rem] px-5 py-20 sm:px-8 sm:py-24 lg:py-28 3xl:max-w-[100rem]">
        <header
          data-head
          className="mx-auto flex max-w-[44rem] flex-col items-center text-center"
        >
          <h2
            id="approach-title"
            className="text-[clamp(2.5rem,1.5rem+3.2vw,4.5rem)] leading-[0.95] font-extrabold tracking-[-0.04em] text-ink [font-stretch:112%]"
          >
            {APPROACH.label}
          </h2>
          <span
            aria-hidden="true"
            className="mt-6 h-1 w-16 rounded-full bg-teal"
          />
          <p className="mt-6 max-w-[34em] text-[1.1875rem] leading-relaxed text-ink-soft">
            {APPROACH.title}
          </p>
        </header>
        <div
          onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(-1)}
          className="mt-14 flex flex-col gap-3 sm:mt-16 lg:h-[38rem] lg:flex-row"
        >
          {APPROACH.principles.map((p, i) => {
            const on = open === i;
            return (
              <div
                key={p.name}
                data-panel
                onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
                className={`flex min-w-0 flex-col rounded-2xl border transition-[background-color,box-shadow] duration-500 ease-(--ease-out-expo) lg:flex-[1_1_0%] ${
                  on
                    ? "border-[#b9d6d1] border-t-[3px] border-t-teal bg-white shadow-[0_26px_44px_-30px_rgb(11_42_74/0.45)]"
                    : "border-transparent border-t-[3px] border-t-transparent bg-[#cfe9e4] hover:bg-[#c3e3dc]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`ap-${i}`}
                  onPointerDown={(e) => {
                    hovered.current = e.pointerType === "mouse";
                  }}
                  onClick={() => setOpen(on && !hovered.current ? -1 : i)}
                  onFocus={() => setOpen(i)}
                  className="group/head flex min-h-11 w-full cursor-pointer items-start justify-between gap-4 p-6 text-left text-ink focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-teal"
                >
                  <span className="flex flex-col gap-2">
                    <span
                      aria-hidden="true"
                      className={`text-[0.8125rem] font-bold tracking-[0.18em] ${on ? "text-teal-deep" : "text-ink/55"}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[1.375rem] leading-tight font-bold tracking-[-0.01em]">
                      {p.name}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`inline-flex size-8 flex-none items-center justify-center rounded-full border text-[1.25rem] leading-none transition-[background-color,color,border-color] duration-200 group-hover/head:border-teal group-hover/head:bg-teal group-hover/head:text-white ${
                      on
                        ? "border-teal bg-teal text-white"
                        : "border-[#9fb8c4] text-ink"
                    }`}
                  >
                    {on ? "−" : "+"}
                  </span>
                </button>

                {on ? (
                  <div
                    id={`ap-${i}`}
                    className="ap-in flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-6 pb-7 [&>*]:flex-none [&>div]:w-full [&>svg]:w-full [&>svg]:max-w-none"
                  >
                    <Picture i={i} sheet={"sheet" in p ? p.sheet : undefined} />
                    <div className="flex min-w-0 flex-col gap-5">
                      <p className="text-[1.0625rem] leading-relaxed text-ink">
                        {p.text}
                      </p>
                      <p className="border-l-[3px] border-teal bg-[#eaf5f2] py-3 pr-4 pl-4 text-[1rem] leading-snug font-medium text-teal-deep">
                        {p.short}
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div
                      aria-hidden="true"
                      className="relative hidden flex-1 items-center justify-center lg:flex"
                    >
                      <span className="absolute size-64 rounded-full border border-[#b9d6d1]/70" />
                      <span className="absolute size-44 rounded-full border border-[#a9cfc7]" />
                      <span className="relative inline-flex size-24 items-center justify-center rounded-3xl bg-ink shadow-[0_18px_32px_-18px_rgb(11_42_74/0.6)] transition-transform duration-500 ease-(--ease-out-expo) [&_svg]:size-11">
                        {MINI[i]}
                      </span>
                    </div>
                    <div className="mt-auto hidden px-6 pb-7 lg:block">
                      <p className="border-t border-[#a9cfc7] pt-4 text-[1rem] leading-snug font-medium text-ink">
                        {p.short}
                      </p>
                      <p className="mt-2 text-[0.8125rem] font-semibold tracking-[0.12em] text-teal-deep uppercase">
                        Hover to explore
                      </p>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>{" "}
      </div>
    </section>
  );
}
