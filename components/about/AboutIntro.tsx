"use client";

import { useRef, type ReactNode } from "react";
import { ABOUT_GUIDE, ABOUT_HERO } from "@/content/about";
import { AboutHeroArt } from "@/components/about/AboutHeroArt";
import { gsap, useGSAP, MOTION_OK, shownByFallback } from "@/lib/gsap";

const FACTS: { text: string; icon: ReactNode }[] = [
  {
    text: "Based in Coimbatore",
    icon: (
      <>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  },
  {
    text: "Four product lines",
    icon: (
      <>
        <path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2" />
        <path d="M8.5 2h7M7 16h10" />
      </>
    ),
  },
  {
    text: "Drums, bags and bulk",
    icon: (
      <>
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9" />
        <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
        <circle cx="17" cy="18" r="2" />
        <circle cx="7" cy="18" r="2" />
      </>
    ),
  },
];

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
          { y: 28, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            ease: "expo.out",
            stagger: 0.12,
            clearProps: "transform",
          },
        );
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
      <div className="relative overflow-hidden bg-[#eef4f3]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(11,42,74,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(11,42,74,0.05) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -right-24 size-[46rem] -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(18,153,138,0.18), rgba(18,153,138,0) 100%)",
          }}
        />
        <div className="relative mx-auto grid max-w-[77.5rem] items-center gap-10 px-5 py-14 sm:px-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-12 lg:min-h-[48.75rem] lg:grid-cols-[minmax(0,37.5rem)_minmax(0,1fr)] lg:py-16">
          <div className="min-w-0">
            <h1
              id="about-title"
              data-reveal
              data-rise
              className="text-[clamp(3.25rem,1.5rem+6vw,5.5rem)] leading-none font-extrabold tracking-[-0.045em] text-ink"
            >
              {ABOUT_HERO.title}
            </h1>
            <div data-reveal data-rise>
              <p className="mt-7 max-w-[27em] text-[1.1875rem] leading-relaxed font-medium text-ink sm:text-[1.375rem]">
                {ABOUT_HERO.text[0]
                  .split(/(perform better|last longer)/)
                  .map((t, i) =>
                    i % 2 ? (
                      <span key={i} className="text-[#0b6f65]">
                        {t}
                      </span>
                    ) : (
                      t
                    ),
                  )}
              </p>
              <p className="mt-4 max-w-[32em] text-[1.0625rem] leading-relaxed text-[#34506d]">
                {ABOUT_HERO.text[1]}
              </p>
            </div>
            <div data-reveal data-rise className="mt-9 flex flex-wrap gap-3">
              <a
                href="/products"
                className="inline-flex items-center rounded-full bg-ink px-7 py-4 text-[1rem] font-bold text-white transition-colors duration-200 hover:bg-[#12998a] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#12998a]"
              >
                See our products
              </a>
              <a
                href="tel:+919514077701"
                className="inline-flex items-center rounded-full border border-ink/35 px-7 py-4 text-[1rem] font-bold text-ink transition-colors duration-200 hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#12998a]"
              >
                Call +91 95140 77701
              </a>
            </div>
            <ul
              data-reveal
              data-rise
              className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-[#b9d6d1] pt-6"
            >
              {FACTS.map((f) => (
                <li
                  key={f.text}
                  className="flex items-center gap-3 text-[0.9375rem] font-medium text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex size-9 flex-none items-center justify-center rounded-[10px] bg-ink"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#3bb5a5"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {f.icon}
                    </svg>
                  </span>
                  {f.text}
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal data-rise className="relative min-w-0">
            <AboutHeroArt className="mx-auto h-auto max-h-[42.5rem] w-full" />
            <div className="absolute right-0 bottom-[9%] flex items-center gap-3.5 rounded-[14px] bg-white px-5 py-4 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.18)] sm:-right-2.5 sm:bottom-[150px]">
              <span
                aria-hidden="true"
                className="inline-flex size-10 flex-none items-center justify-center rounded-[10px] bg-[#cfe9e4]"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0b6f65"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <path d="M14 2v6h6" />
                  <path d="m9 15 2 2 4-4" />
                </svg>
              </span>
              <span>
                <span className="block text-[0.9375rem] font-bold text-ink">
                  A data sheet with every grade
                </span>
                <span className="block text-[0.8125rem] text-[#34506d]">
                  Technical data sheets for every product
                </span>
              </span>
            </div>
          </div>
        </div>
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
