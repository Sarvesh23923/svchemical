"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { STEPS, WORK_LINE } from "@/content/whyUs";
import { StepArt, type StepArtKind } from "@/components/home/StepArt";
import { ArrowIcon } from "@/components/ui/icons";

const ART: readonly StepArtKind[] = ["understand", "recommend", "supply", "support"];
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * How we work, as a rail and a stage on the paper ground. The rail lists
 * the four steps in process order, joined by a line that PCE fills down to the
 * chosen step; the stage shows that one step large: its drawing, number, name,
 * brochure line and what it covers, with previous and next arrows of its own.
 *
 * The rail is a tablist (arrow keys, Home, End); on phones it runs across the
 * top of the stage as four numbered tabs.
 */
export function HowWeWork() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const last = STEPS.length - 1;
  const go = (i: number, focus = false) => {
    const to = Math.max(0, Math.min(last, i));
    setActive(to);
    if (focus) tabs.current[to]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const to =
      e.key === "ArrowDown" || e.key === "ArrowRight" ? active + 1
      : e.key === "ArrowUp" || e.key === "ArrowLeft" ? active - 1
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (to === null) return;
    e.preventDefault();
    go(to, true);
  };

  const step = STEPS[active];

  return (
    <section aria-labelledby="work-title" className="relative isolate overflow-hidden border-t border-ink/8 bg-paper text-ink">
      <div className="mx-auto w-full max-w-[84rem] px-5 py-20 sm:px-8 sm:py-24 lg:py-28 3xl:max-w-[100rem]">
        <header className="mx-auto flex max-w-[40rem] flex-col items-center text-center">
          <h2
            id="work-title"
            className="text-[clamp(2.5rem,1.5rem+3.2vw,4.5rem)] leading-[0.95] font-extrabold tracking-[-0.04em] text-ink [font-stretch:112%]"
          >
            How we work
          </h2>
          <p className="mt-5 max-w-[30rem] text-[1.125rem] leading-relaxed text-balance text-ink-soft sm:text-[1.1875rem]">
            {WORK_LINE}
          </p>
        </header>

        <div className="mt-12 grid gap-6 sm:mt-16 lg:grid-cols-12 lg:gap-x-10 xl:gap-x-14">
          {/* the rail: the four steps in order, the flow filled down to the chosen one */}
          <div
            role="tablist"
            aria-label="How we work, step by step"
            aria-orientation="vertical"
            onKeyDown={onKey}
            className="relative grid grid-cols-4 gap-2 lg:col-span-4 lg:grid-cols-1 lg:gap-0 lg:self-center"
          >
            {/* the line behind the numbers, with PCE in it */}
            <div
              aria-hidden="true"
              className="work-pipe absolute top-6 right-[12.5%] left-[12.5%] h-1 -translate-y-1/2 lg:top-[2.625rem] lg:right-auto lg:bottom-[3.1875rem] lg:left-[1.375rem] lg:h-auto lg:w-1 lg:translate-y-0 lg:-translate-x-1/2"
            >
              <div className="work-flow absolute inset-0 origin-left lg:origin-top" style={{ "--fill": active / last } as CSSProperties} />
            </div>

            {STEPS.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.name}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  id={`work-tab-${i}`}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  aria-controls="work-stage"
                  tabIndex={on ? 0 : -1}
                  onClick={() => go(i)}
                  data-reached={i <= active || undefined}
                  className="work-tab group/tab relative flex flex-col items-center gap-2.5 rounded-[8px] py-1 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep lg:flex-row lg:items-start lg:gap-5 lg:py-5 lg:text-left"
                >
                  <span className="work-dot relative grid size-11 shrink-0 place-items-center rounded-full text-[0.875rem] font-bold tabular-nums">
                    {pad(i + 1)}
                  </span>
                  <span className="min-w-0 lg:pt-1">
                    <span className="work-tab-name block text-[0.8125rem] leading-tight font-bold sm:text-[1rem] lg:text-[1.375rem]">
                      {s.name}
                    </span>
                    <span className="mt-1 hidden truncate text-[0.9375rem] leading-snug text-ink-soft lg:block">{s.covers.join(" · ")}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* the stage: the chosen step, large */}
          <div
            id="work-stage"
            role="tabpanel"
            aria-labelledby={`work-tab-${active}`}
            className="work-stage relative isolate overflow-hidden rounded-[14px] lg:col-span-8"
          >
            <div aria-hidden="true" className="band-grid absolute inset-0 -z-10" />
            <div key={active} className="work-stage-in grid md:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
              <div className="flex flex-col p-6 sm:p-9 lg:p-11">
                <p className="tabular-nums" aria-hidden="true">
                  <span className="text-[clamp(4rem,3rem+3vw,6rem)] leading-[0.85] font-extrabold tracking-[-0.05em] text-teal-light [font-stretch:112%]">
                    {pad(active + 1)}
                  </span>
                  <span className="ml-2 text-[1rem] font-semibold text-band-text/70">/ {pad(STEPS.length)}</span>
                </p>
                <h3 className="mt-6 text-[clamp(1.75rem,1.4rem+1vw,2.375rem)] leading-tight font-extrabold tracking-[-0.025em] text-paper">
                  <span className="sr-only">Step {active + 1}: </span>
                  {step.name}
                </h3>
                <p className="mt-3 max-w-[26rem] text-[1.125rem] leading-relaxed text-pretty text-band-text">{step.text}</p>
                <ul aria-label="What this step covers" className="mt-6 grid gap-2.5 text-[1rem] font-medium text-paper">
                  {step.covers.map((c) => (
                    <li key={c} className="flex items-center gap-3">
                      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-pce" />
                      {c}
                    </li>
                  ))}
                </ul>

                {/* previous and next, kept with the step they change */}
                <div className="mt-auto flex items-center gap-3 pt-10">
                  <button
                    type="button"
                    onClick={() => go(active - 1)}
                    disabled={active === 0}
                    aria-label="Previous step"
                    className="work-arrow grid size-12 place-items-center rounded-full"
                  >
                    <ArrowIcon className="size-5 rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(active + 1)}
                    disabled={active === last}
                    aria-label="Next step"
                    className="work-arrow grid size-12 place-items-center rounded-full"
                  >
                    <ArrowIcon className="size-5" />
                  </button>
                  {active < last && (
                    <span aria-hidden="true" className="ml-2 text-[0.9375rem] font-semibold text-band-text">
                      Next: <span className="text-paper">{STEPS[active + 1].name}</span>
                    </span>
                  )}
                </div>
              </div>

              {/* the drawing, in a large curved panel like the bento's corners */}
              <div className="relative min-h-60 md:min-h-[26rem]">
                <div
                  aria-hidden="true"
                  className="absolute -right-px -bottom-px grid h-full w-[92%] place-items-center rounded-tl-[10rem] bg-teal-mist pt-8 pl-10 md:h-[92%] md:w-full md:rounded-tl-[14rem]"
                >
                  <StepArt kind={ART[active]} className="work-art h-auto w-[78%] max-w-[22rem]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
