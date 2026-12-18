"use client";

import Link from "next/link";
import { useRef } from "react";
import { ABOUT_INTRO, ABOUT_QUOTE } from "@/content/about";
import { ProductTabsCard } from "@/components/about/ProductTabsCard";
import { CONTACT } from "@/content/products";
import { ArrowIcon, PhoneIcon } from "@/components/ui/icons";
import { gsap, useGSAP, SplitText, MOTION_OK, shownByFallback } from "@/lib/gsap";

/** Glassware ticks: a long mark every tenth, a short one between. */
const TICKS = Array.from({ length: 61 }, (_, i) => i);

/** Point-up hexagon corners around (200, 200). */
const hex = (r: number) =>
  [0, 1, 2, 3, 4, 5].map((k) => {
    const a = (Math.PI / 3) * k - Math.PI / 2;
    return [200 + r * Math.cos(a), 200 + r * Math.sin(a)] as const;
  });
const hexPath = (r: number) => "M" + hex(r).map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L") + " Z";

/**
 * About, section 1: one navy hero on the home page's dark tone and lab grid.
 * The page is already "About us" (nav, address), so it carries no title of its
 * own: a small breadcrumb gives the place and the brochure's p.03 line is the
 * headline, with one paragraph of the introduction and the calls to action.
 * On the right the interactive four-category card, paper on navy. A graduated
 * scale ends the hero, then the brochure's quote stands alone on paper.
 */
export function AboutIntro() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(ref);
        if (shownByFallback(ref.current?.querySelector("[data-reveal]"))) return;

        gsap.from(q("[data-fill]"), { scaleX: 0, duration: 1.9, ease: "power2.inOut", transformOrigin: "left center", delay: 0.3 });
        gsap.fromTo(
          q("[data-rise]"),
          { y: 18, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1, ease: "expo.out", stagger: 0.1, delay: 0.5 },
        );

        // the quote strip: its underline draws as it scrolls into view
        gsap.from(q("[data-underline]"), {
          drawSVG: "0%",
          duration: 1,
          ease: "power2.inOut",
          scrollTrigger: { trigger: q("[data-quote]")[0], start: "top 80%", once: true },
        });
        gsap.from(q("[data-quote] > *"), {
          y: 20,
          duration: 1,
          ease: "expo.out",
          stagger: 0.1,
          clearProps: "transform",
          scrollTrigger: { trigger: q("[data-quote]")[0], start: "top 85%", once: true },
        });

        // the headline is split into words only once its web font is in, so a late
        // font swap can't re-wrap it mid-animation; it stays hidden until then
        let played = false;
        const revealHeadline = contextSafe!(() => {
          const h1 = ref.current?.querySelector("h1");
          if (!h1 || shownByFallback(h1)) return;
          SplitText.create(h1, {
            type: "words",
            mask: "words",
            autoSplit: true,
            onSplit: (self) => {
              gsap.set(h1, { visibility: "visible" });
              if (played) return;
              played = true;
              return gsap
                .timeline({ delay: 0.15 })
                .from(self.words, { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.06 });
            },
          });
        });
        document.fonts.ready.then(revealHeadline);
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby="about-title">
      <div className="relative isolate overflow-hidden bg-ink text-paper">
        <div aria-hidden="true" className="band-grid absolute inset-0 -z-10" />
        {/* a teal glow low on the right, and the logo's hexagon drawn faintly behind the card */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_80%_at_88%_100%,rgb(18_153_138/0.32),transparent_70%)]" />
        <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute top-1/2 -right-32 -z-10 hidden size-[34rem] -translate-y-1/2 lg:block xl:right-0 xl:size-[40rem]" fill="none">
          {[190, 140, 90].map((r, i) => (
            <path key={r} d={hexPath(r)} stroke="var(--color-band-text)" strokeOpacity={0.16 - i * 0.03} strokeWidth="1.25" strokeLinejoin="round" />
          ))}
          {hex(190).map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i % 2 ? 4 : 6.5} fill="var(--color-teal-light)" fillOpacity={i % 2 ? 0.45 : 0.8} />
          ))}
        </svg>

        <div className="mx-auto grid w-full max-w-[84rem] items-center gap-12 px-5 pt-10 pb-20 sm:px-8 sm:pt-12 sm:pb-24 lg:grid-cols-12 lg:gap-x-14 lg:pt-14 lg:pb-24 3xl:max-w-[100rem]">
          <div className="lg:col-span-7">
            {/* where we are: the page's own title, kept small */}
            <nav data-reveal data-rise aria-label="Breadcrumb">
              <ol className="sheet-label flex items-center gap-2 !text-[0.75rem] !text-band-text">
                <li>
                  <Link href="/" className="-my-3 inline-block py-3 transition-colors hover:text-paper focus-visible:outline-teal-light">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="!text-teal-light">About us</li>
              </ol>
            </nav>

            <h1
              id="about-title"
              data-reveal
              className="mt-6 max-w-[18ch] text-[clamp(2.3rem,min(1rem+3vw,6.8svh),3.75rem)] leading-[0.98] font-extrabold tracking-[-0.035em] text-balance text-paper [font-stretch:108%] 3xl:max-w-[20ch] 3xl:text-[clamp(3.75rem,min(1rem+2.2vw,6.8svh),4.25rem)]"
            >
              {ABOUT_INTRO.title}
            </h1>

            <p data-reveal data-rise className="mt-6 max-w-[34rem] text-[1.075rem] leading-relaxed text-paper sm:text-[1.15rem] 3xl:max-w-[38rem] 3xl:text-[1.25rem]">{ABOUT_INTRO.lead}</p>

            <div data-reveal data-rise className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href={CONTACT.phoneHref}
                className="inline-flex h-13 items-center gap-2.5 rounded-full bg-paper pr-6 pl-5 text-[1rem] font-semibold text-ink shadow-[0_12px_24px_-14px_rgb(0_0_0/0.6)] transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-teal-mist focus-visible:outline-teal-light active:translate-y-0"
              >
                <PhoneIcon className="size-[1.15rem]" />
                Call {CONTACT.phoneDisplay}
              </a>
              <Link
                href="/products"
                className="group inline-flex h-11 items-center gap-2 text-[1rem] font-semibold text-paper underline decoration-paper/35 underline-offset-[0.3em] transition-colors hover:decoration-paper focus-visible:outline-teal-light"
              >
                See our products
                <ArrowIcon className="size-[1.1rem] transition-transform duration-300 ease-(--ease-out-expo) group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <aside aria-label="Our product lines at a glance" className="lg:col-span-5">
            <div
              data-reveal
              data-rise
              className="relative mx-auto max-w-[30rem] rounded-[4px] border border-ink/10 bg-paper p-5 text-ink shadow-[0_40px_70px_-30px_rgb(0_0_0/0.55)] sm:p-7 lg:mx-0 lg:ml-auto"
            >
              <ProductTabsCard />
            </div>
          </aside>
        </div>

        {/* the graduated scale that ends the hero */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 mx-auto h-7 w-full max-w-[84rem] px-5 sm:px-8 3xl:max-w-[100rem]">
          <div className="relative h-full">
            <div data-fill className="absolute bottom-0 left-0 h-[2px] w-full bg-teal-light" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between">
              {TICKS.map((i) => (
                <span key={i} className={`w-px bg-band-text/55 ${i % 10 === 0 ? "h-4" : i % 5 === 0 ? "h-3" : "h-1.5"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* the brochure's quote, on paper */}
      <figure data-quote className="bg-paper">
        <div className="mx-auto flex w-full max-w-[84rem] justify-center px-5 py-8 sm:px-8 sm:py-10 3xl:max-w-[100rem]">
          {/* the block is centred in the strip; the mark hangs just left of the first word, so the text itself stays centred */}
          <div className="w-fit max-w-full text-left">
            <blockquote>
              <p className="relative w-fit text-[clamp(1.75rem,1.1rem+2.4vw,3.25rem)] leading-[1.05] font-extrabold tracking-[-0.035em] text-ink [font-stretch:110%]">
                {/* sized in em so it scales with the quote; above the text on phones, hanging at its left from tablet up */}
                <svg aria-hidden="true" viewBox="0 0 64 48" className="mb-3 block h-[0.62em] w-[0.82em] text-teal sm:absolute sm:top-[0.12em] sm:right-full sm:mr-[0.32em] sm:mb-0" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <path d="M26 6 H8 a3 3 0 0 0 -3 3 V26 a3 3 0 0 0 3 3 H18 C18 36 14 41 8 43 L10 46 C22 41 29 33 29 22 V9 a3 3 0 0 0 -3 -3 Z" />
              <path d="M58 6 H40 a3 3 0 0 0 -3 3 V26 a3 3 0 0 0 3 3 H50 C50 36 46 41 40 43 L42 46 C54 41 61 33 61 22 V9 a3 3 0 0 0 -3 -3 Z" />
                </svg>
                <span className="block sm:whitespace-nowrap">{ABOUT_QUOTE.line1}</span>{" "}
                <span className="block sm:whitespace-nowrap">
                  {ABOUT_QUOTE.line2}{" "}
                  <span className="relative inline-block whitespace-nowrap text-teal-deep">
                  {ABOUT_QUOTE.accent}
                  <svg aria-hidden="true" viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-[0.14em] h-[0.2em] w-full">
                    <path data-underline d="M3 9 C60 3 130 12 190 6 S270 8 297 4" fill="none" stroke="var(--color-pce)" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  </svg>
                  </span>
                </span>
              </p>
            </blockquote>
            <figcaption className="sheet-label mt-4 !text-[0.75rem]">{ABOUT_QUOTE.source}</figcaption>
          </div>
        </div>
      </figure>
    </section>
  );
}
