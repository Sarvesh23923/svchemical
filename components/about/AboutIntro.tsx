"use client";

import { useRef } from "react";
import { ABOUT_GUIDE, ABOUT_HERO } from "@/content/about";
import { AboutTiles } from "@/components/about/AboutTiles";
import { gsap, useGSAP, MOTION_OK, shownByFallback } from "@/lib/gsap";

/**
 * About, section 1, rebuilt from the design canvas: a blueprint-sheet hero with a
 * centred title, a teal rule and one line, then the four interactive drawings,
 * then the guidance headline with its ticked list. Text is the brochure's; the
 * drawings are ours.
 */
export function AboutIntro() {
  const ref = useRef<HTMLElement>(null);
  const [before, after] = ABOUT_GUIDE.title.split(ABOUT_GUIDE.accent);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(ref);
        if (shownByFallback(ref.current?.querySelector("[data-reveal]")))
          return;
        gsap.fromTo(
          q("[data-rise]"),
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            ease: "expo.out",
            stagger: 0.09,
            delay: 0.1,
            clearProps: "transform",
          },
        );
        gsap.from(q("[data-rule]"), {
          scaleX: 0,
          duration: 0.9,
          delay: 0.35,
          ease: "expo.out",
          transformOrigin: "center",
        });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      aria-labelledby="about-title"
      className={
        "relative overflow-hidden border-b border-[#b9d6d1] bg-[#f3f8f7]"
      }
    >
      <div className="relative mx-auto max-w-[84rem] px-5 pt-14 text-center sm:px-8 sm:pt-20 3xl:max-w-[100rem]">
        <h1
          id="about-title"
          data-reveal
          data-rise
          className="text-[clamp(3rem,1.4rem+5vw,5.25rem)] leading-[1.05] font-extrabold tracking-[-0.035em] text-ink [font-stretch:108%]"
        >
          {ABOUT_HERO.title}
        </h1>
        <div
          data-rule
          aria-hidden="true"
          className="mx-auto mt-6 h-1 w-20 rounded-full bg-teal"
        />
        <div
          data-reveal
          data-rise
          className="mx-auto mt-8 max-w-[40em] space-y-5 leading-relaxed"
        >
          {ABOUT_HERO.text.map((t, i) => (
            <p
              key={t}
              className={
                i === 0
                  ? "text-[1.1875rem] font-medium text-ink sm:text-[1.375rem]"
                  : "text-[1.0625rem] text-ink-soft sm:text-[1.125rem]"
              }
            >
              {t}
            </p>
          ))}
        </div>
      </div>

      <div className="relative mt-14 border-y border-[#b9d6d1] bg-[#dcefea] py-12 sm:mt-16 sm:py-14">
        <AboutTiles />
      </div>

      <div className="relative mx-auto flex max-w-[84rem] flex-wrap items-center gap-x-[4.5rem] gap-y-10 px-5 pt-20 pb-20 sm:px-8 sm:pt-24 sm:pb-24 3xl:max-w-[100rem]">
        <div data-reveal data-rise className="min-w-0 flex-[999_1_32rem]">
          <h2 className="max-w-[18ch] text-[clamp(1.9rem,1.2rem+2.4vw,2.75rem)] leading-[1.15] font-extrabold tracking-[-0.03em] text-ink [font-stretch:108%]">
            {before}
            <span className="text-teal-deep">{ABOUT_GUIDE.accent}</span>
            {after}
          </h2>
          <p className="mt-5 max-w-[34em] text-[1.0625rem] leading-relaxed text-ink-soft sm:text-[1.125rem]">
            {ABOUT_GUIDE.text}
          </p>
        </div>
        <ul
          data-reveal
          data-rise
          className="flex flex-[1_1_18rem] flex-col rounded-2xl border border-[#b9d6d1] bg-white px-7 py-3 shadow-[0_18px_36px_-24px_rgba(11,42,74,0.4)]"
        >
          {ABOUT_GUIDE.items.map((t) => (
            <li
              key={t}
              className="flex items-center gap-3.5 border-b border-[#e3eeeb] py-3.5 text-[1.0625rem] font-medium text-ink last:border-b-0"
            >
              <span
                aria-hidden="true"
                className="inline-flex size-[1.625rem] flex-none items-center justify-center rounded-full bg-teal"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
