"use client";

import { useRef } from "react";
import { CONTACT } from "@/content/products";
import { ArrowIcon, PhoneIcon } from "@/components/ui/icons";
import { gsap, useGSAP, SplitText, MOTION_OK, shownByFallback } from "@/lib/gsap";

export function HeroCopy() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(ref);
        // JS arrived after the fallback already showed the copy: leave it as it is.
        if (shownByFallback(ref.current?.querySelector("[data-reveal]"))) return;

        // The headline is split into lines only once its web font is in, so a late font
        // swap can't re-wrap the lines mid-animation. It stays hidden until then.
        let played = false;
        const revealHeadline = contextSafe!(() => {
          const h1 = ref.current?.querySelector("h1");
          if (!h1 || shownByFallback(h1)) return;
          SplitText.create(h1, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) => {
              gsap.set(h1, { visibility: "visible" });
              if (played) return; // later re-splits (resize) keep the lines still
              played = true;
              return gsap.from(self.lines, { yPercent: 108, duration: 1.15, ease: "expo.out", stagger: 0.09, delay: 0.15 });
            },
          });
        });
        document.fonts.ready.then(revealHeadline);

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

      <p data-reveal data-rise className="mt-6 lg:short:mt-4 max-w-[34rem] text-[1.075rem] 3xl:max-w-[38rem] 3xl:text-[1.25rem] leading-relaxed text-ink-soft sm:text-[1.15rem] lg:short:text-[1.05rem]">
        We manufacture PCE admixtures, waterproofing systems, grouts and chemical anchors in Coimbatore, and help you
        choose the right grade, dosage and application for your mix, climate and site.
      </p>

      <div data-reveal data-rise className="mt-9 lg:short:mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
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
