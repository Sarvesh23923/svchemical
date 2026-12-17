"use client";

import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import { PRODUCT_LINES, SUPPORT_LINE } from "@/content/productLines";
import { PRODUCTS_HREF, type ProductIcon } from "@/content/site";
import { ArrowIcon } from "@/components/ui/icons";
import { BuildingSection, LINE_COLOR } from "@/components/home/BuildingSection";
import { MaterialChip } from "@/components/home/MaterialChip";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/**
 * The product range against a building cut from basement to roof, laid out
 * as a drawing sheet: a material key of the three lines on the left, each drawn
 * as it appears in the section, and on the right the sheet showing where each
 * one goes. Pointing at or
 * focusing a line brings its places forward in the drawing.
 *
 * Motion is one moment: as the drawing enters, the materials fill in from the
 * foundation up, then the labels settle. Text is never hidden.
 */
export function ProductLines() {
  const ref = useRef<HTMLElement>(null);
  // hover/focus previews a line; the legend selection holds one (and is how touch gets there)
  const [preview, setActive] = useState<ProductIcon | null>(null);
  const [selected, setSelected] = useState<ProductIcon | null>(null);
  const active = preview ?? selected;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(ref);
        const tl = gsap.timeline({
          scrollTrigger: { trigger: q(".building")[0], start: "top 75%", once: true },
          defaults: { ease: "expo.out" },
        });
        tl.from(q("[data-wipe]"), { attr: { y: 500, height: 0 }, duration: 1.8, ease: "power3.inOut" })
          .from(q("[data-labels] > g"), { autoAlpha: 0, duration: 0.6, stagger: 0.06, clearProps: "opacity,visibility" }, 1)
          .from(
            q("[data-label]"),
            // opacity only: the labels' own CSS translate places them
            { autoAlpha: 0, duration: 0.8, stagger: 0.06, clearProps: "opacity,visibility" },
            1,
          );
      });
    },
    { scope: ref },
  );

  // only a real mouse previews a line; a tap simply follows the link
  const hoverIn = (icon: ProductIcon) => (e: PointerEvent) => e.pointerType === "mouse" && setActive(icon);
  const hoverOut = (e: PointerEvent) => e.pointerType === "mouse" && setActive(null);

  return (
    <section ref={ref} aria-labelledby="range-title" className="relative bg-paper py-20 sm:py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 3xl:max-w-[100rem]">
        {/* a wide split: the claim on the left, what it means on the right, ruled off like a sheet header */}
        <header className="grid gap-6 border-b border-ink/12 pb-10 lg:grid-cols-12 lg:items-end lg:gap-x-10 lg:pb-14 xl:gap-x-16">
          <h2
            id="range-title"
            className="max-w-[16ch] text-[clamp(2.2rem,1.1rem+3.4vw,4.25rem)] leading-[0.98] font-extrabold tracking-[-0.035em] text-balance text-ink [font-stretch:108%] lg:col-span-7"
          >
            One partner, from the mix to the roof.
          </h2>
          <p className="max-w-[34rem] text-[1.075rem] leading-relaxed text-pretty text-ink-soft sm:text-[1.125rem] lg:col-span-5 lg:pb-1.5">
            Admixtures, waterproofing and grouts made to work together, so every stage of your project is covered
            by one supplier.
          </p>
        </header>

        <div className="grid gap-x-10 lg:grid-cols-12 xl:gap-x-16">
          {/* the drawing: after the heading on small screens; from lg it rides beside the key, centred */}
          <figure className="-mx-5 mt-10 sm:mx-0 sm:mt-12 lg:col-span-7 lg:col-start-6 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:self-stretch">
            {/* a sticky box as tall as the viewport (or the key, if that is shorter), with the sheet centred in it */}
            <div className="lg:sticky lg:top-(--header-h) lg:flex lg:h-[calc(100svh-var(--header-h))] lg:max-h-full lg:flex-col lg:[justify-content:safe_center] lg:py-8">
              <BuildingSection active={active} selected={selected} onSelect={setSelected} />
            </div>
            <figcaption className="sr-only">
              Where each product line is used in a building, from the basement raft to the terrace and water tank.
            </figcaption>
          </figure>

          {/* the material key: each line drawn as it appears in the section */}
          <ul className="mt-8 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:mt-10">
            {PRODUCT_LINES.map((line) => (
              <li
                key={line.href}
                onPointerEnter={hoverIn(line.icon)}
                onPointerLeave={hoverOut}
                data-current={active === line.icon || undefined}
                className="group relative -mx-3 grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 rounded-[4px] border-b border-ink/10 px-3 py-7 transition-[background-color,box-shadow] duration-300 last:border-b-0 data-current:bg-ground data-current:shadow-[inset_0_0_0_1px_rgb(11_42_74/0.07)] sm:-mx-4 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-x-5 sm:px-4 sm:py-8"
              >
                <MaterialChip
                  kind={line.icon}
                  className="mt-0.5 size-12 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-current:-translate-y-0.5 group-data-current:scale-[1.04] sm:size-14"
                />
                <div>
                  <h3 className="text-[clamp(1.4rem,1.2rem+0.75vw,1.8rem)] leading-[1.1] font-bold tracking-[-0.02em] text-ink">
                    <Link
                      href={line.href}
                      onFocus={() => setActive(line.icon)}
                      onBlur={() => setActive(null)}
                      className="rounded-[2px] underline decoration-transparent decoration-2 underline-offset-[7px] transition-[text-decoration-color] duration-300 group-hover:decoration-teal/50 group-data-current:decoration-teal/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-deep"
                    >
                      {line.label}
                    </Link>
                  </h3>
                  <p className="mt-2.5 max-w-[34rem] text-[1.0625rem] leading-relaxed text-pretty text-ink-soft">{line.summary}</p>
                  {/* the same markers the drawing uses, so a place here finds its spot there */}
                  <ul aria-label={`Where ${line.label} are used`} className="mt-3.5 flex flex-wrap gap-x-4 gap-y-1.5 text-[0.875rem] text-ink">
                    {line.places.map((place) => (
                      <li key={place} className="inline-flex items-center gap-2">
                        <span aria-hidden="true" className="size-[7px] shrink-0 rounded-full" style={{ background: LINE_COLOR[line.icon] }} />
                        {place}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={line.href}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="group/cta mt-2.5 inline-flex min-h-11 items-center gap-2 text-[0.975rem] font-semibold text-teal-deep"
                  >
                    {line.cta}
                    <ArrowIcon className="size-4 transition-transform duration-300 group-hover/cta:translate-x-1" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>

          {/* the brochure's fourth line: advice, closing the key under a double rule */}
          <div className="relative -mx-3 mt-2 grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 border-t-[3px] border-double border-ink/20 px-3 pt-7 sm:-mx-4 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-x-5 sm:px-4 lg:col-span-5 lg:col-start-1">
            <MaterialChip kind="support" className="mt-0.5 size-12 sm:size-14" />
            <div>
              <h3 className="text-[1.125rem] leading-snug font-bold tracking-[-0.01em] text-ink">{SUPPORT_LINE.label}</h3>
              <p className="mt-1.5 max-w-[34rem] text-[0.975rem] leading-relaxed text-pretty text-ink-soft">{SUPPORT_LINE.summary}</p>
              <Link
                href={SUPPORT_LINE.href}
                className="group/support mt-1.5 inline-flex min-h-11 items-center gap-2 font-semibold text-teal-deep"
              >
                {SUPPORT_LINE.cta}
                <ArrowIcon className="size-4 transition-transform duration-300 group-hover/support:translate-x-1" />
              </Link>
            </div>
          </div>

          <Link
            href={PRODUCTS_HREF}
            className="group/all mt-10 inline-flex min-h-11 items-center gap-2 justify-self-start font-semibold text-ink underline decoration-ink/25 decoration-2 underline-offset-[6px] transition-colors hover:decoration-ink lg:col-span-5 lg:col-start-1"
          >
            Browse the full range
            <ArrowIcon className="size-4 transition-transform duration-200 group-hover/all:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
