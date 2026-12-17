"use client";

import type { MouseEvent } from "react";
import { ArrowIcon } from "@/components/ui/icons";

/**
 * Glides back to the top of the page; jumps instead under reduced motion.
 * Without JS the "#" link still returns to the top.
 */
export function BackToTop() {
  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    // keyboard activation (no pointer, so detail is 0): hand focus to the skip link
    // at the top, so tabbing carries on from there, without a second jump
    if (e.detail === 0) document.querySelector<HTMLElement>("body a[href]")?.focus({ preventScroll: true });
  }

  return (
    <a
      href="#"
      onClick={onClick}
      className="foot-top group inline-flex items-center gap-3 rounded-full py-1 pr-1 pl-4 text-[0.9375rem] font-semibold text-paper"
    >
      Back to top
      <span className="foot-top-ring grid size-9 place-items-center rounded-full">
        <ArrowIcon className="size-[1rem] -rotate-90 transition-transform duration-300 ease-(--ease-out-expo) group-hover:-translate-y-0.5" />
      </span>
    </a>
  );
}
