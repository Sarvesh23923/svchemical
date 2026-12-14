"use client";

import { useRef, type CSSProperties } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const isDigit = (c: string) => c >= "0" && c <= "9";

/**
 * A figure whose digits step by whole line-heights with one overshoot,
 * like a mechanical counter. Non-digit characters stay put.
 * Remount with a new `key` when the character shape changes (e.g. "6" → "40–42").
 */
export function StepFigure({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const chars = [...value];

  useGSAP(
    () => {
      const reduce = !window.matchMedia(MOTION_OK).matches;
      gsap.utils.toArray<HTMLElement>("[data-col]", ref.current).forEach((col, i) => {
        const yPercent = -Number(col.dataset.digit) * 10;
        if (reduce) gsap.set(col, { yPercent });
        else gsap.to(col, { yPercent, duration: 0.75, delay: i * 0.06, ease: "back.out(1.7)", overwrite: true });
      });
    },
    { dependencies: [value], scope: ref },
  );

  return (
    <span className={`inline-flex ${className}`}>
      <span className="sr-only">{value}</span>
      <span ref={ref} className="inline-flex tabular-nums" aria-hidden="true">
        {chars.map((c, i) =>
          isDigit(c) ? (
            <span key={i} className="relative inline-block h-[1em] overflow-hidden">
              {/* GSAP steps the column up to the digit; without JS, CSS places it via --d */}
              <span
                data-col
                data-digit={c}
                className="flex flex-col"
                style={{ "--d": c } as CSSProperties}
              >
                {DIGITS.map((d) => (
                  <span key={d} className="block h-[1em] leading-[1em]">
                    {d}
                  </span>
                ))}
              </span>
            </span>
          ) : (
            <span key={i} className="inline-block leading-[1em]">
              {c}
            </span>
          ),
        )}
      </span>
    </span>
  );
}
