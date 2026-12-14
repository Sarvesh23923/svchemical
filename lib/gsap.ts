"use client";

/**
 * Single place where GSAP plugins are registered.
 * Import gsap and its helpers from here, never from "gsap" directly,
 * so registration happens once and tree-shaking stays predictable.
 */
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, DrawSVGPlugin, SplitText);

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export { gsap, useGSAP, SplitText };
