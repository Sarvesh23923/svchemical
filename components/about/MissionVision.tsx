"use client";

import { useRef, useState, type FocusEvent, type PointerEvent } from "react";
import { MISSION, MISSION_NOTES, MV, VISION } from "@/content/about";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

type Id = "mission" | "vision";

const INK = "var(--color-ink)";
const TEAL = "var(--color-teal)";
const MIST = "#cfe9e4";
const SW = "transition-colors duration-500 delay-100 ease-out";

const CORNER =
  "absolute right-0 bottom-0 flex h-32 w-36 items-center justify-center rounded-tl-[5.5rem] sm:h-40 sm:w-44 sm:rounded-tl-[6.5rem]";
const ART = "mt-5 ml-5 size-[4.5rem] sm:mt-6 sm:ml-6 sm:size-20";
const CARD =
  "group relative isolate flex min-h-[34rem] flex-col overflow-hidden rounded-[10px] p-6 pb-44 transition-[translate,box-shadow] duration-[900ms] ease-[cubic-bezier(0.45,0,0.2,1)] hover:-translate-y-1 hover:shadow-[0_32px_56px_-28px_rgb(11_42_74/0.55)] sm:min-h-[35rem] sm:p-10 sm:pb-12";

/**
 * About, section 2, rebuilt from the design canvas: two cards of one height. The
 * mission (teal mist, navy corner) has three pills; pick one and the brochure's
 * line for it shows below. The vision (navy on a lab grid, teal-mist corner) has a
 * bar that runs "first pour" to "final finish". Hover a card (or focus inside it)
 * and it floods with its corner's tone, its column eases wider while the other
 * takes the rest, and its corner grows and its drawing turns. The statements are
 * drawn from the brochure's own lines; the owner should confirm their wording.
 */
export function MissionVision() {
  const ref = useRef<HTMLElement>(null);
  const [pick, setPick] = useState(0);
  const [lit, setLit] = useState<Id | null>(null);

  const watch = (id: Id) => ({
    onPointerEnter: (e: PointerEvent) =>
      e.pointerType === "mouse" && setLit(id),
    onPointerLeave: (e: PointerEvent) =>
      e.pointerType === "mouse" && setLit(null),
    // touch and pen have no hover, so a tap toggles the card's flood
    onPointerUp: (e: PointerEvent) => {
      if (e.pointerType !== "mouse") setLit((cur) => (cur === id ? null : id));
    },
    onFocus: () => setLit(id),
    onBlur: (e: FocusEvent<HTMLElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setLit(null);
    },
  });
  const m = lit === "mission";
  const v = lit === "vision";

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(ref);
        // position only, so no text is ever hidden
        gsap.from(q("[data-card]"), {
          y: 36,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.1,
          clearProps: "transform",
          scrollTrigger: {
            trigger: q("[data-card]")[0],
            start: "top 88%",
            once: true,
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby="mv-title" className="relative bg-paper">
      <style>{`
        @keyframes mv-fill{from{width:0}to{width:calc(100% - 14px)}}
        @keyframes mv-travel{from{left:2px}to{left:calc(100% - 12px)}}
        .mv-fill{animation:mv-fill 4.5s cubic-bezier(0.45,0,0.2,1) infinite}
        .mv-travel{animation:mv-travel 4.5s cubic-bezier(0.45,0,0.2,1) infinite}
        @media (prefers-reduced-motion: reduce){.mv-fill{animation:none;width:calc(100% - 14px)}.mv-travel{display:none}}
      `}</style>
      <div className="mx-auto w-full max-w-[84rem] px-5 py-20 sm:px-8 sm:py-24 lg:py-28 3xl:max-w-[100rem]">
        <h2
          id="mv-title"
          className="text-center text-[clamp(2.5rem,1.5rem+3.2vw,4.5rem)] leading-[0.95] font-extrabold tracking-[-0.04em] text-ink [font-stretch:112%]"
        >
          {MV.title}
        </h2>

        <div className="mt-12 grid gap-4 sm:mt-14 sm:gap-6 md:grid-cols-2">
          {/* the mission */}
          <article
            data-card
            data-tile
            data-lit={m ? "true" : "false"}
            {...watch("mission")}
            className={CARD}
          >
            <div
              aria-hidden="true"
              className="tile-fill absolute inset-0 -z-20 bg-[#cfe9e4]"
            />
            <div
              aria-hidden="true"
              className="tile-flood absolute inset-0 -z-10 rounded-[10px] bg-ink"
            />
            <p
              className={`flex items-center gap-3 font-mono text-[0.75rem] tracking-[0.08em] uppercase ${SW} ${m ? "text-teal-light" : "text-teal-deep"}`}
            >
              {MISSION.no}{" "}
              <span aria-hidden="true" className="h-px w-7 bg-current" />{" "}
              {MISSION.when}
            </p>
            <h3
              className={`mt-6 text-[1rem] font-semibold ${SW} ${m ? "text-paper" : "text-ink"}`}
            >
              {MISSION.label}
            </h3>
            <p
              className={`mt-3.5 max-w-[13em] text-[clamp(1.6rem,1.05rem+1.8vw,2.375rem)] leading-[1.12] font-extrabold tracking-[-0.025em] [font-stretch:108%] ${SW} ${m ? "text-paper" : "text-ink"}`}
            >
              {MISSION.pre}{" "}
              <span
                className={`${SW} ${m ? "text-teal-light" : "text-teal-deep"}`}
              >
                {MISSION.mark1}
              </span>{" "}
              {MISSION.mid}{" "}
              <span
                className={`${SW} ${m ? "text-teal-light" : "text-teal-deep"}`}
              >
                {MISSION.mark2}
              </span>
              .
            </p>
            <div
              role="group"
              aria-label="In short"
              className="relative z-10 mt-8 flex max-w-[56%] min-w-[14rem] flex-col items-start gap-2"
            >
              {MISSION.pills.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={pick === i}
                  onClick={() => setPick(i)}
                  className={`min-h-10 rounded-full border px-4 py-2 text-[0.875rem] font-medium transition-[background-color,color,border-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-light ${
                    pick === i
                      ? m
                        ? "border-paper bg-paper text-ink"
                        : "border-ink bg-ink text-paper"
                      : m
                        ? "border-paper/40 text-paper hover:border-paper"
                        : "border-ink/30 text-ink hover:border-ink"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <p
              aria-live="polite"
              className={`relative z-10 mt-4 max-w-[54%] min-w-[14rem] text-[0.9375rem] leading-relaxed sm:min-h-[4.5rem] ${SW} ${m ? "text-band-text" : "text-ink-soft"}`}
            >
              {MISSION_NOTES[pick]}
            </p>
            <div aria-hidden="true" className={`${CORNER} bg-ink`}>
              <svg viewBox="0 0 120 120" className={ART}>
                <g fill="none" stroke="#3bb5a5" strokeWidth="1.6">
                  <circle cx="60" cy="52" r="34" />
                  <circle cx="60" cy="52" r="20" />
                  <path d="M60 8 V26 M60 78 V96 M16 52 H34 M86 52 H104" />
                </g>
                <circle cx="60" cy="52" r="5" fill="#3bb5a5" />
                <path
                  d="M60 52 L100 12"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M100 12 L90 13 M100 12 L99 22 M94 18 L88 24"
                  stroke="#ffffff"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <g fill="none" stroke={MIST} strokeWidth="1.4">
                  <path d="M40 112 V92 H80 V112" />
                  <path d="M40 92 L48 84 H88 L80 92 M88 84 V104 L80 112" />
                </g>
              </svg>
            </div>
          </article>

          {/* the vision */}
          <article
            data-card
            data-tile
            data-lit={v ? "true" : "false"}
            {...watch("vision")}
            className={CARD}
          >
            <div
              aria-hidden="true"
              className="tile-fill absolute inset-0 -z-20 bg-ink"
            />
            <div
              aria-hidden="true"
              className="band-grid absolute inset-0 -z-20"
            />
            <div
              aria-hidden="true"
              className="tile-flood absolute inset-0 -z-10 rounded-[10px] bg-[#cfe9e4]"
            />
            <p
              className={`flex items-center gap-3 font-mono text-[0.75rem] tracking-[0.08em] uppercase ${SW} ${v ? "text-teal-deep" : "text-[#3bb5a5]"}`}
            >
              {VISION.no}{" "}
              <span aria-hidden="true" className="h-px w-7 bg-current" />{" "}
              {VISION.when}
            </p>
            <h3
              className={`mt-6 text-[1rem] font-semibold ${SW} ${v ? "text-ink" : "text-paper"}`}
            >
              {VISION.label}
            </h3>
            <p
              className={`mt-3.5 max-w-[13em] text-[clamp(1.6rem,1.05rem+1.8vw,2.375rem)] leading-[1.12] font-extrabold tracking-[-0.025em] [font-stretch:108%] ${SW} ${v ? "text-ink" : "text-paper"}`}
            >
              {VISION.pre}{" "}
              <span
                className={`${SW} ${v ? "text-teal-deep" : "text-[#3bb5a5]"}`}
              >
                {VISION.mark}
              </span>
              .
            </p>
            <p
              className={`mt-7 max-w-[52%] min-w-[14rem] text-[1rem] leading-relaxed ${SW} ${v ? "text-ink-soft" : "text-[#c9d8e4]"}`}
            >
              {VISION.support}
            </p>
            <div aria-hidden="true" className="mt-8 max-w-[54%] min-w-[14rem]">
              <div
                className={`mb-2.5 flex justify-between font-mono text-[0.6875rem] tracking-[0.06em] ${SW} ${v ? "text-teal-deep" : "text-[#3bb5a5]"}`}
              >
                <span>FIRST POUR</span>
                <span>FINAL FINISH</span>
              </div>
              <div className="relative h-3.5">
                <div
                  className={`absolute top-1.5 right-[7px] left-[7px] h-0.5 ${v ? "bg-ink/20" : "bg-[#b9d6d1]/30"}`}
                />
                <div
                  className={`mv-fill absolute top-1.5 left-[7px] h-0.5 ${v ? "bg-teal-deep" : "bg-[#3bb5a5]"}`}
                />
                <span
                  className={`absolute top-0 left-0 size-3.5 rounded-full ${v ? "bg-teal-deep" : "bg-[#3bb5a5]"}`}
                />
                <span
                  className={`absolute top-0 right-0 size-3.5 rounded-full border-2 ${v ? "border-teal-deep bg-[#cfe9e4]" : "border-[#3bb5a5] bg-ink"}`}
                />
                <span
                  className={`mv-travel absolute top-0.5 size-2.5 rounded-full ${v ? "bg-ink" : "bg-white"}`}
                />
              </div>
            </div>
            <div aria-hidden="true" className={`${CORNER} bg-[#cfe9e4]`}>
              <svg viewBox="0 0 120 120" className={ART}>
                <path d="M6 100 H114" stroke={INK} strokeWidth="1.6" />
                <circle
                  cx="88"
                  cy="40"
                  r="12"
                  fill="none"
                  stroke={TEAL}
                  strokeWidth="1.6"
                />
                <path
                  d="M88 20 V14 M106 40 H112 M101 27 L105 23"
                  stroke={TEAL}
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                <path
                  d="M8 100 V84 H20 V100 M112 100 V80 H100 V100"
                  fill="none"
                  stroke={INK}
                  strokeWidth="1.2"
                />
                <g
                  fill="none"
                  stroke={INK}
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                >
                  <path d="M24 100 V56 H60 V100" />
                  <path
                    d="M24 70 H60 M24 84 H60 M36 56 V100 M48 56 V100"
                    strokeWidth="1"
                  />
                  <path d="M66 100 V30 M72 100 V30 M60 30 H110 M66 22 L60 30 M66 22 L110 30" />
                </g>
                <rect x="25" y="57" width="10" height="12" fill={TEAL} />
                <path d="M98 30 V48" stroke={INK} strokeWidth="1" />
                <rect x="92" y="48" width="12" height="4" fill={TEAL} />
              </svg>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
