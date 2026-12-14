"use client";

import { useRef } from "react";
import { CONTACT } from "@/content/products";
import { ArrowIcon, PhoneIcon } from "@/components/ui/icons";
import { gsap, useGSAP, SplitText, MOTION_OK } from "@/lib/gsap";

export function HeroCopy() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(ref);
        gsap.set(q("[data-reveal]"), { visibility: "visible" });
        SplitText.create(q("h1"), {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, { yPercent: 108, duration: 1.15, ease: "expo.out", stagger: 0.09, delay: 0.15 }),
        });
        gsap.fromTo(
          q("[data-rise]"),
          { y: 18, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1, ease: "expo.out", stagger: 0.1, delay: 0.55 },
        );
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="max-w-[36rem] 3xl:max-w-[42rem]">
      <h1
        id="hero-title"
        data-reveal
        className="text-[clamp(2.3rem,min(1rem+3vw,6.8svh),3.75rem)] 3xl:text-[clamp(3.75rem,min(1rem+2.2vw,6.8svh),4.25rem)] leading-[0.98] font-extrabold tracking-[-0.035em] text-balance text-ink [font-stretch:108%]"
      >
        Strong structures start with the right chemistry.
      </h1>

      <p data-reveal data-rise className="mt-6 max-w-[34rem] text-[1.075rem] 3xl:max-w-[38rem] 3xl:text-[1.25rem] leading-relaxed text-ink-soft sm:text-[1.15rem]">
        We manufacture PCE admixtures, waterproofing systems, grouts and chemical anchors in Coimbatore, and help you
        choose the right grade, dosage and application for your mix, climate and site.
      </p>

      <div data-reveal data-rise className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
        <a
          href={CONTACT.phoneHref}
          className="inline-flex h-13 items-center gap-2.5 rounded-full bg-ink pr-6 pl-5 text-[1rem] font-semibold text-paper shadow-[0_12px_24px_-14px_rgb(11_42_74/0.7)] transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-teal-deep active:translate-y-0"
        >
          <PhoneIcon className="size-[1.15rem]" />
          Call {CONTACT.phoneDisplay}
        </a>
        <a
          href={CONTACT.dataSheetHref}
          className="group inline-flex h-11 items-center gap-2 text-[1rem] font-semibold text-ink underline decoration-ink/30 underline-offset-[0.3em] transition-colors hover:decoration-ink"
        >
          Request a data sheet
          <ArrowIcon className="size-[1.1rem] transition-transform duration-300 ease-(--ease-out-expo) group-hover:translate-x-1" />
        </a>
      </div>
    </div>
  );
}
