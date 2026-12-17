"use client";

/**
 * Single place where GSAP plugins are registered.
 * Import gsap and its helpers from here, never from "gsap" directly,
 * so registration happens once and tree-shaking stays predictable.
 */
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, DrawSVGPlugin, ScrollTrigger, SplitText);

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/**
 * True once the CSS reveal fallback (globals.css) has shown this element, which
 * happens when JS arrives late. Intros check it first, so content that is
 * already on screen is never hidden again to replay its entrance.
 */
export function shownByFallback(el: Element | null | undefined): boolean {
  return !!el && getComputedStyle(el).visibility === "visible";
}

export { gsap, useGSAP, ScrollTrigger, SplitText };
