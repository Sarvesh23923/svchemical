"use client";

import { useRef, useState, type ReactNode } from "react";
import { APPROACH } from "@/content/about";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

const pad = (n: number) => String(n).padStart(2, "0");

const ico = { viewBox: "0 0 32 32", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", className: "size-8" } as const;

/** One line drawing per principle, in the same hairline style as the rest of the site. */
const ICONS: readonly ReactNode[] = [
  // measured: a ruler with ticks
  <svg key="m" {...ico} aria-hidden="true">
    <rect x="3" y="11" width="26" height="10" rx="1.5" />
    <path d="M8 11v4M13 11v6M18 11v4M23 11v6" />
  </svg>,
  // practical on site: a hard hat
  <svg key="p" {...ico} aria-hidden="true">
    <path d="M5 22a11 11 0 0 1 22 0Z" />
    <path d="M3 22h26M16 11V7M12 12.5V9M20 12.5V9" />
  </svg>,
  // made for the heat: a sun
  <svg key="h" {...ico} aria-hidden="true">
    <circle cx="16" cy="16" r="5.5" />
    <path d="M16 3v3M16 26v3M3 16h3M26 16h3M6.8 6.8l2.1 2.1M23.1 23.1l2.1 2.1M25.2 6.8l-2.1 2.1M8.9 23.1l-2.1 2.1" />
  </svg>,
  // working together: two linked rings
  <svg key="w" {...ico} aria-hidden="true">
    <circle cx="12" cy="16" r="7" />
    <circle cx="20" cy="16" r="7" />
  </svg>,
];

/** A dashed, gently waving link from one step to the next; it alternates up and down, and turns solid once reached. */
function Link({ up, done }: { up: boolean; done: boolean }) {
  return (
    <svg
      data-link
      aria-hidden="true"
      viewBox="0 0 200 40"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute top-[2.25rem] left-[calc(50%+3.75rem)] hidden h-8 w-[calc(100%-7.5rem)] transition-colors duration-500 lg:block ${done ? "text-teal" : "text-teal-deep/45"}`}
    >
      <path
        d={up ? "M2 28 C60 4 120 4 198 22" : "M2 14 C60 38 120 38 198 18"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray={done ? undefined : "5 6"}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/**
 * About, section 3: our approach as four steps along a line, each a round node
 * with its drawing, a number tag and a dashed link to the next, the title, a line
 * of text and a tag beneath. The step in focus (hover, keyboard or tap) rings up
 * with a soft glow, the steps before it get a teal ring and the links to it turn
 * solid. Stacks as a list on small screens.
 */
export function OurApproach() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(ref);
        // position and the links only, so no text is ever hidden
        gsap.from(q("[data-head] > *"), {
          y: 24,
          duration: 1,
          ease: "expo.out",
          stagger: 0.08,
          clearProps: "transform",
          scrollTrigger: { trigger: q("[data-head]")[0], start: "top 85%", once: true },
        });
        const tl = gsap.timeline({ scrollTrigger: { trigger: q("[data-step]")[0], start: "top 88%", once: true } });
        tl.from(q("[data-step]"), { y: 32, duration: 1, ease: "expo.out", stagger: 0.12, clearProps: "transform" }).from(
          q("[data-link]"),
          { opacity: 0, duration: 0.9, ease: "power2.out", stagger: 0.12 },
          0.5,
        );
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby="approach-title" className="relative border-t border-ink/8 bg-paper">
      <div className="mx-auto w-full max-w-[84rem] px-5 py-20 sm:px-8 sm:py-24 lg:py-28 3xl:max-w-[100rem]">
        <header data-head className="mx-auto flex max-w-[44rem] flex-col items-center text-center">
          <h2
            id="approach-title"
            className="text-[clamp(3rem,1.6rem+4.4vw,5.5rem)] leading-[0.92] font-extrabold tracking-[-0.04em] text-balance text-ink [font-stretch:112%]"
          >
            {APPROACH.label}
          </h2>
          <p className="mt-6 max-w-[34rem] text-[1.1875rem] leading-relaxed text-balance text-ink-soft sm:text-[1.25rem]">
            {APPROACH.title}
          </p>
        </header>

        <ol className="mt-14 grid gap-x-6 gap-y-12 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {APPROACH.principles.map((p, i) => (
            <li
              key={p.name}
              data-step
              className="relative flex flex-col items-center text-center"
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-current={active === i ? "step" : undefined}
                className="flex min-h-11 cursor-pointer flex-col items-center rounded-2xl text-center focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-teal"
              >
                {/* the node: a dotted outer ring, a disc, the drawing. The active one fills deep teal, the ones before it get a teal ring */}
                <span className="relative grid size-24 place-items-center rounded-full border border-dashed border-ink/25 sm:size-26">
                  <span
                    aria-hidden="true"
                    className={`absolute -inset-5 rounded-full bg-teal-mist blur-2xl transition-opacity duration-700 ${active === i ? "opacity-90" : "opacity-0"}`}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 rounded-full border border-teal transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${active === i ? "scale-[1.14] opacity-100" : "scale-100 opacity-0"}`}
                  />
                  <span
                    className={`relative grid size-[76%] place-items-center rounded-full transition-[background-color,color,scale,box-shadow] duration-500 ${
                      i === active
                        ? "scale-105 bg-teal-deep text-paper shadow-[0_20px_36px_-16px_rgb(14_116_105/0.55)]"
                        : i < active
                          ? "bg-teal-mist text-teal-deep ring-2 ring-teal/40"
                          : "bg-teal-mist text-teal-deep"
                    }`}
                  >
                    {ICONS[i]}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute -top-1 -left-1 grid size-7 place-items-center rounded-full bg-ink font-mono text-[0.7rem] text-paper tabular-nums"
                  >
                    {pad(i + 1)}
                  </span>
                </span>
                <span
                  className={`mt-6 text-[1.25rem] leading-snug font-bold tracking-[-0.01em] transition-colors duration-300 ${active === i ? "text-teal-deep" : "text-ink"}`}
                >
                  {p.name}
                </span>
              </button>
              {i < APPROACH.principles.length - 1 && <Link up={i % 2 === 0} done={i < active} />}
              <p
                className={`mt-3 max-w-[19rem] text-[1rem] leading-relaxed transition-colors duration-300 ${active === i ? "text-ink" : "text-ink-soft"}`}
              >
                {p.text}
              </p>
              <p
                className={`mt-4 rounded-full border px-3.5 py-1.5 text-[0.8rem] font-medium transition-colors duration-500 ${active === i ? "border-teal-deep bg-teal-deep text-paper" : "border-ink/20 text-ink-soft"}`}
              >
                {p.tag}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
