"use client";

import { useRef, useState, type ReactNode } from "react";
import { MISSION, MV, VISION } from "@/content/about";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

type Id = "mission" | "vision";

/** Everything in a tile that swaps when its tone floods: [at rest, lit]. */
const TONE = {
  light: {
    text: ["text-ink", "text-paper"],
    soft: ["text-ink-soft", "text-band-text"],
    accent: ["text-teal-deep", "text-teal-light"],
    kicker: ["text-teal-deep", "text-teal-light"],
    pill: ["border-ink/25 text-ink", "border-paper/35 text-paper"],
  },
  dark: {
    text: ["text-paper", "text-ink"],
    soft: ["text-band-text", "text-ink-soft"],
    accent: ["text-teal-light", "text-teal-deep"],
    kicker: ["text-teal-light", "text-teal-deep"],
    pill: ["border-paper/35 text-paper", "border-ink/25 text-ink"],
  },
} as const;

interface TileProps {
  id: Id;
  dark?: boolean;
  lit: boolean;
  onHover: (on: boolean) => void;
  onTap: () => void;
  no: string;
  when: string;
  label: string;
  className: string;
  /** the drawing in the corner panel */
  art: ReactNode;
  /** the statement, under the title */
  children: (t: {
    c: (k: keyof (typeof TONE)["light"]) => string;
  }) => ReactNode;
}

/**
 * One tile, built like the home page's "Why choose us" tiles: a fill with its
 * bottom-right corner cut away, a corner panel of the opposite tone holding the
 * drawing, and a flood of that tone from the corner. The flood runs on hover
 * (as at home), and also on a tap or a scroll cue, which hover never gives on
 * touch; `lit` drives it, so every colour and the drawing follow.
 */
function Tile({
  id,
  dark,
  lit,
  onHover,
  onTap,
  no,
  when,
  label,
  className,
  art,
  children,
}: TileProps) {
  const tone = TONE[dark ? "dark" : "light"];
  const c = (k: keyof typeof tone) => tone[k][lit ? 1 : 0];
  const swap = "transition-colors duration-500 delay-100 ease-out";

  return (
    <li
      data-tile
      data-lit={lit ? "true" : "false"}
      onPointerEnter={(e) => e.pointerType === "mouse" && onHover(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && onHover(false)}
      onPointerUp={(e) => e.pointerType !== "mouse" && onTap()}
      className={`relative isolate flex min-h-[22rem] flex-col overflow-hidden rounded-[10px] p-6 transition-[translate,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:min-h-[30rem] sm:p-8 ${
        lit
          ? `z-10 -translate-y-1 shadow-[0_32px_56px_-28px_rgb(11_42_74/0.55)]`
          : ""
      } ${className}`}
    >
      {/* the tile's fill, with its bottom-right corner cut away so only the corner panel meets the rounded edge */}
      <div
        aria-hidden="true"
        className={`tile-fill absolute inset-0 -z-20 ${dark ? "bg-ink" : "bg-teal-mist"}`}
      />
      {dark && (
        <div aria-hidden="true" className="band-grid absolute inset-0 -z-20" />
      )}
      {/* the flood: the corner panel's tone, spreading out from its corner */}
      <div
        aria-hidden="true"
        className={`tile-flood absolute inset-0 -z-10 rounded-[10px] ${dark ? "bg-teal-mist" : "bg-ink"}`}
      />

      <p className={`flex items-center gap-3 ${swap} ${c("kicker")}`}>
        <span
          aria-hidden="true"
          className="font-mono text-[0.8rem] tabular-nums"
        >
          {no}
        </span>
        <span aria-hidden="true" className="h-px w-6 bg-current opacity-60" />
        <span className="sheet-label !text-[0.75rem] !text-current">
          {when}
        </span>
      </p>
      <h3
        className={`mt-4 text-[1.0625rem] leading-snug font-bold ${swap} ${c("text")}`}
      >
        {label}
      </h3>

      {children({ c: (k) => `${swap} ${c(k)}` })}

      {/* the corner panel: the opposite tone, holding the drawing */}
      <div
        aria-hidden="true"
        className={`absolute right-0 bottom-0 grid h-[10rem] w-[40%] max-w-[17rem] place-items-center sm:h-[12rem] rounded-tl-[7.5rem] ${dark ? "bg-teal-mist" : "bg-ink"}`}
      >
        <div
          className={`h-auto w-[38%] max-w-[6rem] origin-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${lit ? "scale-[1.12]" : ""} ${id === "mission" ? "text-band-text" : "text-ink"}`}
        >
          {art}
        </div>
      </div>
    </li>
  );
}

/**
 * About, section 2: mission and vision as one pair, a bento in the home page's own
 * language. Two tiles side by side, equal by default, in
 * the alternating tones the home bento uses: teal mist with a navy corner panel,
 * and navy with a teal-mist one. "01 Today" and "02 Ahead" tie them into one
 * story. The mission's statement is followed by three pills (phrases from the
 * brochure) so it can be skimmed; the vision keeps a quieter line beneath.
 *
 * Hover floods a tile as at home, and the grid eases the lit tile wider while the
 * other takes the rest (equal again on leave); that is desktop only, so the mobile
 * stack never changes. A tap does the same flood on touch, and on touch
 * devices each tile also floods once, in turn, as the pair scrolls into view, so
 * the effect is seen. Colour alone carries no content: the text reads the same
 * either way, and nothing here needs a mouse.
 */
export function MissionVision() {
  const ref = useRef<HTMLElement>(null);
  const [hover, setHover] = useState<Id | null>(null);
  const [pinned, setPinned] = useState<Id | null>(null);
  const [cue, setCue] = useState<Id | null>(null);
  const lit = (id: Id) => hover === id || pinned === id || cue === id;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(ref);
        const touchOnly = window.matchMedia("(hover: none)").matches;
        const timers: number[] = [];
        // the tiles settle into place; position only, so no text is ever hidden
        gsap.from(q("[data-tile]"), {
          y: 36,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.1,
          clearProps: "transform",
          scrollTrigger: {
            trigger: q("[data-tile]")[0],
            start: "top 85%",
            once: true,
            // on touch there is no hover, so each tile floods once, in turn, as a cue
            onEnter: () => {
              if (!touchOnly) return;
              timers.push(window.setTimeout(() => setCue("mission"), 900));
              timers.push(window.setTimeout(() => setCue("vision"), 2300));
              timers.push(window.setTimeout(() => setCue(null), 3700));
            },
          },
        });
        return () => timers.forEach((t) => window.clearTimeout(t));
      });
    },
    { scope: ref },
  );

  const tap = (id: Id) => () => setPinned((p) => (p === id ? null : id));

  const mark = (c: (k: "accent") => string, text: string) => (
    <span className={c("accent")}>{text}</span>
  );

  return (
    <section
      ref={ref}
      aria-labelledby="mv-title"
      className="relative border-t border-ink/8 bg-ground"
    >
      <div className="mx-auto w-full max-w-[84rem] px-5 py-20 sm:px-8 sm:py-24 lg:py-28 3xl:max-w-[100rem]">
        <header className="mx-auto flex max-w-[44rem] flex-col items-center text-center">
          <h2
            id="mv-title"
            className="text-[clamp(2.5rem,1.5rem+3.2vw,4.5rem)] leading-[0.95] font-extrabold tracking-[-0.04em] text-ink [font-stretch:112%]"
          >
            {MV.title}
          </h2>
        </header>

        <ul
          className={`mt-12 grid gap-3 sm:mt-16 sm:gap-4 md:transition-[grid-template-columns] md:duration-700 md:ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
            lit("mission")
              ? "md:grid-cols-[1.2fr_0.8fr]"
              : lit("vision")
                ? "md:grid-cols-[0.84fr_1.16fr]"
                : "md:grid-cols-2"
          }`}
        >
          <Tile
            id="mission"
            lit={lit("mission")}
            onHover={(on) => setHover(on ? "mission" : null)}
            onTap={tap("mission")}
            no={MISSION.no}
            when={MISSION.when}
            label={MISSION.label}
            className=""
            art={
              /* a target */
              <svg
                viewBox="0 0 48 48"
                className="h-auto w-full"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
              >
                <circle
                  cx="24"
                  cy="24"
                  r="19"
                  vectorEffect="non-scaling-stroke"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="11"
                  vectorEffect="non-scaling-stroke"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="3"
                  fill="var(--color-teal-light)"
                  stroke="none"
                />
                <path
                  d="M24 2 V9 M24 39 V46 M2 24 H9 M39 24 H46"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            }
          >
            {({ c }) => (
              <>
                <p
                  className={`mt-4 max-w-[26ch] text-[clamp(1.5rem,1.05rem+1.6vw,2.375rem)] leading-[1.12] font-extrabold tracking-[-0.03em] text-balance [font-stretch:108%] ${c("text")}`}
                >
                  {MISSION.pre} {mark(c, MISSION.mark1)} {MISSION.mid}{" "}
                  {mark(c, MISSION.mark2)}.
                </p>
                <div className="mt-auto flex min-h-[10rem] items-end pt-6 sm:min-h-[12rem]">
                  <ul
                    aria-label="In short"
                    className="flex max-w-[56%] flex-wrap gap-2"
                  >
                    {MISSION.pills.map((t) => (
                      <li
                        key={t}
                        className={`rounded-full border px-3.5 py-1.5 text-[0.85rem] font-medium ${c("pill")}`}
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </Tile>

          <Tile
            id="vision"
            dark
            lit={lit("vision")}
            onHover={(on) => setHover(on ? "vision" : null)}
            onTap={tap("vision")}
            no={VISION.no}
            when={VISION.when}
            label={VISION.label}
            className=""
            art={
              /* an eye on the horizon */
              <svg
                viewBox="0 0 48 48"
                className="h-auto w-full"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  d="M3 24 C10 12 17 8 24 8 S38 12 45 24 C38 36 31 40 24 40 S10 36 3 24 Z"
                  vectorEffect="non-scaling-stroke"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="7"
                  vectorEffect="non-scaling-stroke"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="2.5"
                  fill="var(--color-teal-deep)"
                  stroke="none"
                />
              </svg>
            }
          >
            {({ c }) => (
              <>
                <p
                  className={`mt-4 max-w-[22ch] text-[clamp(1.5rem,1.05rem+1.6vw,2.375rem)] leading-[1.12] font-extrabold tracking-[-0.03em] text-balance [font-stretch:108%] ${c("text")}`}
                >
                  {VISION.pre} {mark(c, VISION.mark)}.
                </p>
                <div className="mt-auto flex min-h-[10rem] items-end pt-6 sm:min-h-[12rem]">
                  <p
                    className={`max-w-[56%] text-[0.975rem] leading-relaxed text-pretty sm:text-[1.0625rem] ${c("soft")}`}
                  >
                    {VISION.support}
                  </p>
                </div>
              </>
            )}
          </Tile>
        </ul>
      </div>
    </section>
  );
}
