"use client";

import { gsap } from "@/lib/gsap";
import type { SampleId } from "@/content/products";
import { CYL_MAX, CYL_UNIT } from "./Vessels";

/**
 * Per-station "enter" timelines. Each runs from empty to full, so a station
 * always ends in the same resting state whether it is lit or not.
 */

const part = (root: Element, name: string) => root.querySelector<SVGElement>(`[data-part="${name}"]`);
const parts = (root: Element, name: string) =>
  root.querySelectorAll<SVGElement>(`[data-part="${name}"] > *`);

export function setPceLevel(root: Element, level: number, animate = true) {
  const liquid = part(root, "liquid");
  const meniscus = part(root, "meniscus");
  const vars = { duration: animate ? 0.9 : 0, ease: "back.out(1.4)", overwrite: true };
  gsap.to(liquid, { ...vars, scaleY: level / CYL_MAX, transformOrigin: "50% 100%" });
  gsap.to(meniscus, { ...vars, y: -level * CYL_UNIT });
}

function enterPce(root: Element, level: number) {
  const tl = gsap.timeline();
  const liquid = part(root, "liquid");
  const meniscus = part(root, "meniscus");
  const bubbleGroup = part(root, "bubbles");
  const bubbles = parts(root, "bubbles");

  tl.fromTo(
    liquid,
    { scaleY: 0, transformOrigin: "50% 100%" },
    { scaleY: level / CYL_MAX, duration: 1.5, ease: "power3.out" },
  )
    .fromTo(meniscus, { y: 0 }, { y: -level * CYL_UNIT, duration: 1.5, ease: "power3.out" }, 0)
    .set(bubbleGroup, { opacity: 1 }, 0.2)
    .fromTo(
      bubbles,
      { y: 0, opacity: 0.9 },
      { y: () => -level * CYL_UNIT * gsap.utils.random(0.55, 0.9), opacity: 0, duration: 1.6, ease: "power1.in", stagger: 0.18 },
      0.2,
    );
  return tl;
}

function enterWaterproofing(root: Element) {
  const tl = gsap.timeline();
  const drops = parts(root, "drops");
  tl.fromTo(
    part(root, "membrane"),
    { scaleX: 0, transformOrigin: "0% 50%" },
    { scaleX: 1, duration: 0.8, ease: "expo.out" },
  )
    .fromTo(
      drops,
      { y: -110, scaleX: 0.75, scaleY: 1.35, opacity: 0, transformOrigin: "50% 100%" },
      { y: 0, opacity: 1, duration: 0.55, ease: "power2.in", stagger: 0.16 },
      0.25,
    )
    .to(drops, { scaleX: 1.3, scaleY: 0.7, duration: 0.18, ease: "power1.out", stagger: 0.16 }, 0.8)
    .to(drops, { scaleX: 1, scaleY: 1, duration: 0.5, ease: "elastic.out(1, 0.45)", stagger: 0.16 }, 0.98)
    // the water never gets in: the last bead runs off the coated edge
    .to(drops[2], { x: 44, duration: 0.6, ease: "power2.in" }, 1.6)
    .to(drops[2], { y: 70, opacity: 0, duration: 0.45, ease: "power2.in" }, 2.15)
    .set(drops[2], { x: 0, y: 0 }, 2.7)
    .to(drops[2], { opacity: 1, duration: 0.4 }, 2.7);
  return tl;
}

function enterGrouts(root: Element) {
  const tl = gsap.timeline();
  const stream = part(root, "stream");
  tl.set(stream, { opacity: 1 })
    // the stream leaves the nozzle and reaches the beaker floor
    .fromTo(stream, { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration: 0.35, ease: "power2.in" }, 0)
    // funnel level drops inside its clipped interior
    .fromTo(part(root, "funnel-grout"), { y: 0 }, { y: 40, duration: 2, ease: "power1.inOut" }, 0)
    .fromTo(
      part(root, "beaker-fill"),
      { scaleY: 0, transformOrigin: "50% 100%" },
      { scaleY: 1, duration: 1.8, ease: "power1.out" },
      0.25,
    )
    // the tail of the stream falls in after the funnel empties
    .to(stream, { drawSVG: "100% 100%", duration: 0.35, ease: "power2.in" }, 2)
    .set(stream, { opacity: 0 });
  return tl;
}

function enterAnchors(root: Element) {
  const tl = gsap.timeline();
  tl.fromTo(part(root, "plunger"), { y: 0 }, { y: 12, duration: 1.4, ease: "power1.inOut" })
    .fromTo(part(root, "chambers"), { scaleY: 1, transformOrigin: "50% 100%" }, { scaleY: 0.8, duration: 1.4, ease: "power1.inOut" }, 0)
    .fromTo(part(root, "resin-line"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.4, ease: "none" }, 0.1)
    .fromTo(
      part(root, "hole-resin"),
      { scaleY: 0, transformOrigin: "50% 100%" },
      { scaleY: 1, duration: 1.1, ease: "power2.out" },
      0.45,
    );
  return tl;
}

export function enterStation(root: Element, id: SampleId, pceLevel: number) {
  switch (id) {
    case "pce":
      return enterPce(root, pceLevel);
    case "waterproofing":
      return enterWaterproofing(root);
    case "grouts":
      return enterGrouts(root);
    case "anchors":
      return enterAnchors(root);
  }
}
