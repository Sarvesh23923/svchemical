"use client";

import { useRef, useState, type ReactNode } from "react";
import { WHAT_WE_DO } from "@/content/about";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

const INK = "var(--color-ink)";
const TEAL = "var(--color-teal)";
const MIST = "#cfeae3";
const MUTE = "#7f97a8";

const ic = {
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "#3bb5a5",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** one icon per audience: a mixer truck, a hard hat, a building with a crane */
const ICONS: readonly ReactNode[] = [
  <svg key="r" {...ic} aria-hidden="true">
    <ellipse cx="10" cy="11" rx="7" ry="4.5" transform="rotate(-12 10 11)" />
    <path d="M16 9h3l3 4v4h-6" />
    <circle cx="7" cy="18" r="2" />
    <circle cx="18" cy="18" r="2" />
  </svg>,
  <svg key="c" {...ic} aria-hidden="true">
    <path d="M4 16a8 8 0 0 1 16 0z" />
    <path d="M3 16h18v2H3z" />
    <path d="M10 8V5h4v3" />
  </svg>,
  <svg key="b" {...ic} aria-hidden="true">
    <path d="M4 21V8h9v13" />
    <path d="M7 11h3M7 15h3" />
    <path d="M16 21V4M16 4h6M16 4l-3 2" />
    <path d="M21 4v4" />
    <path d="M2 21h20" />
  </svg>,
];

const line = {
  fill: "none",
  stroke: INK,
  strokeWidth: 1.6,
  strokeLinejoin: "round",
  strokeLinecap: "round",
} as const;

/** the drawing inside each card; its part moves while the card is picked or hovered */
function Scene({ i }: { i: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 220" className="h-auto w-full">
      <defs>
        <pattern
          id="wd-bp"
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
      </defs>
      <rect width="320" height="220" rx="12" fill="url(#wd-bp)" />
      <g {...line}>
        <path d="M16 190 H304" strokeWidth="2" />
        {i === 0 && (
          <>
            {/* a mixer truck beside a silo */}
            <path d="M30 190 V70 Q52 52 74 70 V190" fill={MIST} />
            <path
              d="M30 100 H74 M30 130 H74 M30 160 H74"
              stroke={MUTE}
              strokeWidth="1"
            />
            <rect
              x="31"
              y="112"
              width="42"
              height="14"
              fill={TEAL}
              stroke="none"
            />
            <path d="M74 84 H108 V104" stroke={TEAL} strokeWidth="3" />
            <path
              d="M120 178 V150 H210 L226 126 H264 L286 150 V178 Z"
              fill="#fbfdfc"
            />
            <path d="M232 132 H258 L272 150 H232 Z" fill={MIST} />
            <g className="wd-spin" style={{ transformOrigin: "164px 122px" }}>
              <path
                d="M126 142 Q126 100 164 94 Q206 100 206 142 Z"
                fill={TEAL}
                opacity="0.9"
              />
              <path
                d="M134 138 Q150 112 190 118 M134 124 Q158 100 198 108"
                stroke="#fff"
                strokeWidth="1.6"
              />
            </g>
            <circle cx="146" cy="182" r="10" fill="#fbfdfc" />
            <circle cx="254" cy="182" r="10" fill="#fbfdfc" />
          </>
        )}
        {i === 1 && (
          <>
            {/* a wall section: render, membrane and grout bed with a fixed anchor */}
            <path d="M40 190 V50 H190 V190" fill="#fbfdfc" />
            <path d="M40 90 H190 M40 130 H190 M40 160 H190" strokeWidth="1" />
            <path
              d="M190 50 H214 V190 H190"
              fill={TEAL}
              opacity="0.85"
              stroke={INK}
            />
            <path d="M214 50 H224 V190 H214" fill={MIST} />
            <path
              d="M224 70 H300 M224 70 V100"
              strokeWidth="2.4"
              stroke={TEAL}
            />
            <rect x="228" y="100" width="64" height="12" fill={MIST} />
            <path d="M260 112 V150" strokeWidth="3" />
            <circle cx="260" cy="158" r="8" fill="#fbfdfc" />
            <path
              className="wd-drop"
              d="M120 54 q-5 9 0 14 q5 -5 0 -14"
              fill={TEAL}
              stroke="none"
            />
          </>
        )}
        {i === 2 && (
          <>
            {/* a tower crane over a frame going up */}
            <path d="M50 190 V28 M62 190 V28" strokeWidth="1.2" />
            <path d="M24 38 H300 M24 46 H300" strokeWidth="1.2" />
            <path d="M56 12 L24 38 M56 12 L290 38" strokeWidth="1.1" />
            <rect x="24" y="46" width="16" height="12" fill={INK} />
            <g className="wd-trolley">
              <path d="M216 46 V104" strokeWidth="1" />
              <path d="M200 112 H232" stroke={TEAL} strokeWidth="3" />
            </g>
            <rect x="120" y="120" width="140" height="8" fill={TEAL} />
            <rect x="120" y="152" width="140" height="8" fill={MIST} />
            <path
              d="M130 128 V152 M190 128 V152 M250 128 V152 M130 160 V190 M190 160 V190 M250 160 V190"
              strokeWidth="1.8"
            />
          </>
        )}
      </g>
    </svg>
  );
}

/**
 * About, section 3, from the design canvas, now interactive: each of the three
 * audiences (ready-mix plants, contractors, builders) is a card with its own
 * drawing; hover it or pick it and the drawing starts working (the drum turns,
 * the coat drips, the load travels). Wording is the brochure's own.
 */
export function WhatWeDo() {
  const ref = useRef<HTMLElement>(null);
  const [who, setWho] = useState(-1);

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
        gsap.from(q("[data-who]"), {
          y: 36,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.1,
          clearProps: "transform",
          scrollTrigger: {
            trigger: q("[data-who]")[0],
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
      aria-labelledby="wwd-title"
      className="relative border-y border-[#b9d6d1] bg-[#f3f8f7]"
    >
      <style>{`
        @keyframes wd-spin{to{transform:rotate(360deg)}}
        @keyframes wd-drop{0%{transform:translateY(0);opacity:1}85%{transform:translateY(90px);opacity:1}100%{opacity:0}}
        @keyframes wd-trolley{from{transform:translateX(-30px)}to{transform:translateX(30px)}}
        .wd-spin{animation:wd-spin 6s linear infinite;animation-play-state:paused}
        .wd-drop{animation:wd-drop 2.2s ease-in infinite;animation-play-state:paused}
        .wd-trolley{animation:wd-trolley 3.6s ease-in-out infinite alternate;animation-play-state:paused}
        [data-on="true"] .wd-spin,[data-on="true"] .wd-drop,[data-on="true"] .wd-trolley,.group:hover .wd-spin,.group:hover .wd-drop,.group:hover .wd-trolley{animation-play-state:running}
        @media (prefers-reduced-motion: reduce){.wd-spin,.wd-drop,.wd-trolley{animation:none}}
      `}</style>
      <div className="mx-auto w-full max-w-[84rem] px-5 py-20 text-center sm:px-8 sm:py-24 lg:py-28 3xl:max-w-[100rem]">
        <header
          data-head
          className="mx-auto flex max-w-[44rem] flex-col items-center"
        >
          <h2
            id="wwd-title"
            className="text-[clamp(2.5rem,1.5rem+3.2vw,4.5rem)] leading-[0.95] font-extrabold tracking-[-0.04em] text-ink [font-stretch:112%]"
          >
            {WHAT_WE_DO.title}
          </h2>
          <span
            aria-hidden="true"
            className="mt-6 h-1 w-16 rounded-full bg-teal"
          />
          <p className="mt-6 text-[clamp(1.25rem,1rem+0.8vw,1.5rem)] leading-snug font-semibold tracking-[-0.01em] text-teal-deep">
            {WHAT_WE_DO.subtitle}
          </p>
          <p className="mt-5 max-w-[36em] text-[1.0625rem] leading-relaxed text-ink-soft sm:text-[1.125rem]">
            {WHAT_WE_DO.text}
          </p>
        </header>

        <ul
          aria-label="Who we help"
          className="mt-14 grid gap-5 text-left sm:mt-16 md:grid-cols-3 md:gap-7"
        >
          {WHAT_WE_DO.who.map((w, i) => {
            const on = who === i;
            return (
              <li key={w.name} data-who>
                <button
                  type="button"
                  aria-pressed={on}
                  data-on={on}
                  onClick={() => setWho(on ? -1 : i)}
                  className={`group relative block h-full w-full cursor-pointer overflow-hidden rounded-2xl border p-7 text-left transition-[translate,box-shadow,border-color] duration-500 ease-(--ease-out-expo) hover:-translate-y-1.5 hover:border-teal focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-teal sm:p-8 ${
                    on
                      ? "border-teal bg-white shadow-[0_30px_48px_-28px_rgb(11_42_74/0.5)]"
                      : "border-[#b9d6d1] bg-white shadow-[0_16px_32px_-26px_rgb(11_42_74/0.4)] hover:shadow-[0_30px_48px_-28px_rgb(11_42_74/0.5)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 origin-left bg-teal transition-transform duration-500 ease-(--ease-out-expo) motion-reduce:transition-none ${on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                  />
                  <span className="flex items-start justify-between">
                    <span
                      aria-hidden="true"
                      className="inline-flex size-14 items-center justify-center rounded-xl bg-ink transition-transform duration-500 ease-(--ease-out-expo) group-hover:scale-105 group-hover:-rotate-3 motion-reduce:transition-none"
                    >
                      {ICONS[i]}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`text-[2.5rem] leading-none font-extrabold tracking-[-0.04em] [font-stretch:108%] transition-colors duration-300 ${on ? "text-teal" : "text-[#cfe9e4]"}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span className="mt-6 block text-[1.5rem] leading-snug font-bold tracking-[-0.01em] text-ink">
                    {w.name}
                  </span>
                  <span className="mt-2.5 block max-w-[22em] text-[1.0625rem] leading-relaxed text-ink-soft">
                    {w.text}
                  </span>
                  <span className="mt-6 block">
                    <Scene i={i} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
