"use client";

import { useRef, useState } from "react";
import { ABOUT_CATEGORIES } from "@/content/about";
import { StepFigure } from "@/components/hero/bench/StepFigure";
import { PauseIcon, PlayIcon } from "@/components/ui/icons";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/** How long each category holds the card on the idle tour, in seconds. */
const TOUR = 6.5;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The About hero's interactive card, a paper tag in the home hero's style.
 * A segmented switch of the four categories with a sliding indicator; under it
 * the chosen one's title, stepped figure, caption and two brochure facts.
 *
 * Left alone, it tours the four in order, a thin line filling under the switch
 * for each. The tour has its own pause/play control, pauses on hover or focus,
 * and stops for good the moment the visitor picks a category. It never runs
 * with reduced motion, and the panel is only announced to screen readers once
 * the visitor is driving.
 *
 * The switch is laid out by the card's own width (a container query), not the
 * screen's: four across when the card is wide enough for every label, two by
 * two when it is not (a narrow card beside the text, or a phone).
 */
export function ProductTabsCard() {
  const [i, setI] = useState(0);
  const [tour, setTour] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const run = useRef<gsap.core.Tween | null>(null);
  const shown = useRef(0);
  const last = ABOUT_CATEGORIES.length - 1;
  const cat = ABOUT_CATEGORIES[i];

  useGSAP(
    () => {
      // the text settles in only when the category actually changed, not when the tour is toggled
      const changed = shown.current !== i;
      shown.current = i;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        if (changed) {
          gsap.fromTo(
            gsap.utils.toArray("[data-swap]", root.current),
            { y: 10, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.6, ease: "expo.out", stagger: 0.05, clearProps: "transform,opacity,visibility" },
          );
        }
        if (tour) {
          run.current = gsap.fromTo(
            bar.current,
            { scaleX: 0 },
            { scaleX: 1, duration: TOUR, ease: "none", onComplete: () => setI((n) => (n === last ? 0 : n + 1)) },
          );
        }
        return () => {
          run.current?.kill();
          run.current = null;
        };
      });
    },
    { dependencies: [i, tour], scope: root },
  );

  const hold = () => run.current?.pause();
  const release = () => run.current?.resume();

  const choose = (n: number) => {
    setTour(false);
    setI(n);
  };

  return (
    <div ref={root} onPointerEnter={hold} onPointerLeave={release} onFocus={hold} onBlur={release} className="@container">
      <div className="flex items-center justify-between">
        <p className="sheet-label !text-[0.75rem]">What we make</p>
        <div className="-mr-2 flex items-center gap-1">
          <p aria-hidden="true" className="font-mono text-[0.75rem] tabular-nums text-ink-soft">
            {pad(i + 1)} / {pad(ABOUT_CATEGORIES.length)}
          </p>
          <button
            type="button"
            onClick={() => setTour((t) => !t)}
            aria-label={tour ? "Pause the product tour" : "Play the product tour"}
            className="group grid size-11 place-items-center rounded-full motion-reduce:hidden"
          >
            <span className="grid size-8 place-items-center rounded-full border border-ink/15 text-ink-soft transition-colors duration-200 group-hover:border-ink/40 group-hover:text-ink">
              {tour ? <PauseIcon className="size-[0.9rem]" /> : <PlayIcon className="size-[0.9rem] translate-x-px" />}
            </span>
          </button>
        </div>
      </div>

      <fieldset>
        <legend className="sr-only">Product line</legend>
        <div className="relative grid grid-cols-2 gap-1 rounded-[1.4rem] bg-ground p-1 @[25rem]:grid-cols-4 @[25rem]:gap-0 @[25rem]:rounded-full">
          {/* the indicator slides under the chosen label when four fit across; in the two-by-two the label itself fills */}
          <span
            aria-hidden="true"
            className="absolute top-1 bottom-1 left-1 hidden w-[calc((100%-0.5rem)/4)] rounded-full bg-ink transition-transform duration-500 ease-(--ease-out-expo) motion-reduce:transition-none @[25rem]:block"
            style={{ transform: `translateX(${i * 100}%)` }}
          />
          {ABOUT_CATEGORIES.map((c, n) => (
            <label key={c.id} className="relative z-10">
              <input
                type="radio"
                name="about-category"
                value={c.id}
                checked={n === i}
                onChange={() => choose(n)}
                aria-label={c.tab}
                className="peer sr-only"
              />
              <span className="block cursor-pointer rounded-full px-1.5 py-3 text-center text-[0.85rem] font-medium whitespace-nowrap text-ink-soft transition-colors duration-300 peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-teal-deep hover:text-ink peer-checked:hover:text-paper @[25rem]:peer-checked:bg-transparent">
                {c.short}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* the tour's clock: fills for each category, gone once the visitor takes over or pauses it */}
      <div aria-hidden="true" className={`mt-3 h-[2px] overflow-hidden rounded-full bg-ink/10 transition-opacity duration-500 motion-reduce:hidden ${tour ? "opacity-100" : "opacity-0"}`}>
        <span ref={bar} className="block h-full origin-left scale-x-0 bg-teal" />
      </div>

      {/* announced only once the visitor is driving, so the tour doesn't talk over a screen reader */}
      <div aria-live={tour ? "off" : "polite"} className="flex flex-col pt-6 sm:min-h-[15.5rem]">
        <h3 data-swap className="flex items-center gap-2.5 text-[1.05rem] font-semibold tracking-[-0.01em] text-ink">
          <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ring-1 ring-ink/20 ${cat.swatch}`} />
          {cat.title}
        </h3>
        <p className="mt-4 text-[clamp(3.25rem,2.2rem+3vw,4.75rem)] leading-[0.9] font-extrabold tracking-[-0.045em] whitespace-nowrap text-ink [font-stretch:112%]">
          <StepFigure key={cat.id} value={cat.figure} />
        </p>
        <p data-swap className="mt-2.5 mb-6 max-w-[30ch] text-[0.975rem] leading-snug text-ink-soft">{cat.caption}</p>

        <dl data-swap className="mt-auto grid grid-cols-2 gap-x-6 border-t border-ink/10 pt-4">
          {cat.details.map((d) => (
            <div key={d.label}>
              <dt className="text-[0.8rem] text-ink-soft">{d.label}</dt>
              <dd className="mt-1 text-[0.92rem] leading-snug font-medium text-ink">{d.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
