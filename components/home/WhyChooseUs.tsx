"use client";

import Link from "next/link";
import { useRef } from "react";
import { REASONS, WHY_TITLE, type Reason } from "@/content/whyUs";
import { ReasonArt, type ReasonArtKind } from "@/components/home/ReasonArt";
import { ArrowIcon } from "@/components/ui/icons";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

interface TileProps {
  reason: Reason;
  art: ReasonArtKind;
  dark?: boolean;
  className: string;
}

/**
 * One bento tile: the name, the figure (one the brochure prints) and what it
 * counts at the top, the brochure line at the foot, and the reason's drawing
 * in a rounded corner panel of the opposite tone, bottom-right.
 */
function Tile({ reason, art, dark, className }: TileProps) {
  // on hover the corner panel's tone floods the tile, so every colour swaps to the other side
  const t = dark
    ? {
        name: "text-paper group-hover:text-ink",
        figure: "text-teal-light group-hover:text-ink",
        unit: "text-paper group-hover:text-ink",
        line: "text-band-text group-hover:text-ink-soft",
      }
    : {
        name: "text-ink group-hover:text-paper",
        figure: "text-ink group-hover:text-teal-light",
        unit: "text-ink group-hover:text-paper",
        line: "text-ink-soft group-hover:text-band-text",
      };
  const swap = "transition-colors duration-500 delay-100 ease-out";

  return (
    <li
      data-tile
      className={`group relative isolate flex min-h-[19rem] flex-col overflow-hidden rounded-[10px] p-6 transition-[translate,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_28px_50px_-30px_rgb(11_42_74/0.5)] sm:min-h-[21rem] sm:p-8 ${className}`}
    >
      {/* the tile's fill, with its bottom-right corner cut away so only the corner panel meets the rounded edge (no seam) */}
      <div aria-hidden="true" className={`tile-fill absolute inset-0 -z-20 ${dark ? "bg-ink" : "bg-teal-mist"}`} />
      {dark && <div aria-hidden="true" className="band-grid absolute inset-0 -z-20" />}
      {/* the flood: the corner panel's tone, spreading out from its corner on hover */}
      <div
        aria-hidden="true"
        className={`tile-flood absolute inset-0 -z-10 rounded-[10px] ${dark ? "bg-teal-mist" : "bg-ink"}`}
      />

      <h3 className={`text-[1.0625rem] leading-snug font-bold ${t.name} ${swap}`}>{reason.name}</h3>
      <p
        className={`mt-5 origin-left text-[clamp(3.25rem,2.3rem+2.6vw,5rem)] leading-[0.9] font-extrabold tracking-[-0.045em] whitespace-nowrap tabular-nums [font-stretch:112%] ${t.figure} transition-[color,translate] duration-500 delay-100 ease-out group-hover:-translate-y-1`}
      >
        {reason.figure}
      </p>
      <p className={`mt-3 text-[1rem] leading-snug font-semibold ${t.unit} ${swap}`}>{reason.unit}</p>
      <p className={`mt-auto max-w-[56%] pt-8 text-[0.975rem] leading-relaxed text-pretty sm:max-w-[54%] ${t.line} ${swap}`}>
        {reason.text}
      </p>

      {/* the corner panel: a quarter-round of the opposite tone holding the drawing */}
      <div
        aria-hidden="true"
        className={`absolute -right-px -bottom-px grid h-[52%] w-[40%] max-w-[17rem] place-items-end rounded-tl-[7.5rem] pr-5 pb-6 sm:pr-7 sm:pb-8 ${
          dark ? "bg-teal-mist" : "bg-ink"
        }`}
      >
        <ReasonArt
          kind={art}
          className={`h-auto w-[82%] max-w-[11rem] origin-bottom-right transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.12] ${dark ? "" : "on-dark"}`}
        />
      </div>
    </li>
  );
}

/**
 * Why choose us: a centred title over a bento of the four reasons, two rows
 * of alternating width and tone, each tile led by a figure the brochure itself
 * prints, with its drawing in a rounded corner panel. On hover the panel's
 * tone floods the tile and the drawing acts out its reason.
 */
export function WhyChooseUs() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(ref);
        // the tiles settle into the bento; position only, so no text is ever hidden
        gsap.from(q("[data-tile]"), {
          y: 36,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.08,
          clearProps: "transform",
          scrollTrigger: { trigger: q("[data-tile]")[0], start: "top 85%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby="why-title" className="relative border-t border-ink/8 bg-ground">
      <div className="mx-auto w-full max-w-[84rem] px-5 py-20 sm:px-8 sm:py-24 lg:py-28 3xl:max-w-[100rem]">
        {/* the title, centred over the bento */}
        <header className="mx-auto flex max-w-[44rem] flex-col items-center text-center">
          <h2
            id="why-title"
            className="text-[clamp(3rem,1.6rem+4.4vw,5.5rem)] leading-[0.92] font-extrabold tracking-[-0.04em] text-balance text-ink [font-stretch:112%]"
          >
            Why choose us
          </h2>
          <p className="mt-6 max-w-[34rem] text-[1.1875rem] leading-relaxed text-balance text-ink-soft sm:text-[1.25rem]">
            {WHY_TITLE}
          </p>
          <Link
            href="/about"
            className="group/about mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline decoration-ink/25 decoration-2 underline-offset-[6px] transition-colors hover:decoration-ink"
          >
            About us
            <ArrowIcon className="size-4 transition-transform duration-200 group-hover/about:translate-x-0.5" />
          </Link>
        </header>

        {/* the bento: two rows of alternating width (7/5, then 5/7) and tone (navy and teal mist, crosswise), each tile led by a figure the brochure prints */}
        <ul className="mt-12 grid gap-3 sm:mt-16 sm:gap-4 md:grid-cols-12">
          <Tile reason={REASONS[0]} art="range" dark className="md:col-span-7" />
          <Tile reason={REASONS[1]} art="tailored" className="md:col-span-5" />
          <Tile reason={REASONS[2]} art="guidance" className="max-md:order-4 md:col-span-5" />
          <Tile reason={REASONS[3]} art="supply" dark className="max-md:order-3 md:col-span-7" />
        </ul>
      </div>

    </section>
  );
}
