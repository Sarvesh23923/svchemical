"use client";

import { PCE_GRADES, type Sample } from "@/content/products";
import { PauseIcon, PlayIcon } from "@/components/ui/icons";
import { StepFigure } from "./StepFigure";

interface SampleTagProps {
  sample: Sample;
  gradeIndex: number;
  onGradeChange: (index: number) => void;
  /** on: the visitor's choice. running: on and not held (hover, off screen). cycle: restarts the ring per sample. */
  tour: { available: boolean; on: boolean; running: boolean; interval: number; cycle: string; toggle: () => void };
  panelId: string;
  tabId: string;
}

const shapeOf = (v: string) => v.replace(/\d/g, "0");

/** The lab sample tag: what the lit vessel is, in the brochure's own numbers. */
export function SampleTag({ sample, gradeIndex, onGradeChange, tour, panelId, tabId }: SampleTagProps) {
  const isPce = sample.id === "pce";
  const grade = PCE_GRADES[gradeIndex];
  const figure = isPce ? grade.reduction : sample.figure.value;
  const unit = isPce ? "%" : sample.figure.unit;

  return (
    <div
      id={panelId}
      role="tabpanel"
      aria-labelledby={tabId}
      data-reveal
      data-tag
      className="relative rounded-[4px] border border-ink/10 bg-paper p-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_2px_6px_-2px_rgb(11_42_74/0.08),0_32px_60px_-34px_rgb(11_42_74/0.45)] sm:p-7 lg:[@media(max-height:800px)]:p-5"
    >
      {tour.available && (
        <button
          type="button"
          onClick={tour.toggle}
          aria-label={tour.on ? "Pause the bench tour" : "Play the bench tour"}
          title={tour.on ? "Pause the tour" : "Play the tour"}
          className="group absolute top-3 right-3 z-10 grid size-11 sm:top-4 sm:right-4 place-items-center rounded-full"
        >
          {/* the visible control: a hairline disc whose ring fills until the next sample lights */}
          <span className="relative grid size-8 place-items-center rounded-full border border-ink/15 bg-paper text-ink-soft transition-colors duration-200 group-hover:border-ink/40 group-hover:text-ink">
            {tour.on ? <PauseIcon className="size-[0.9rem]" /> : <PlayIcon className="size-[0.9rem] translate-x-px" />}
            {tour.on && (
              <svg aria-hidden="true" viewBox="0 0 32 32" className="pointer-events-none absolute -inset-px -rotate-90">
                <circle
                  key={tour.cycle}
                  cx="16"
                  cy="16"
                  r="15.5"
                  pathLength={1}
                  className="tour-ring"
                  style={{ animationDuration: `${tour.interval}s`, animationPlayState: tour.running ? "running" : "paused" }}
                />
              </svg>
            )}
          </span>
        </button>
      )}

      {/* One grid for the whole tag, so the figure, summary and details share columns and rows. */}
      <div className="grid gap-x-8 lg:max-xl:gap-x-6 md:grid-cols-[minmax(10.5rem,auto)_minmax(0,1fr)]">
        <h2 data-swap className="pr-12 text-[1.05rem] font-semibold tracking-[-0.01em] text-ink md:col-span-2">
          {sample.name}
        </h2>

        <div className="mt-4 lg:[@media(max-height:800px)]:mt-2.5">
          <p className="text-[clamp(2.6rem,min(1.6rem+2.2vw,7.6svh),3.9rem)] leading-[0.9] font-extrabold tracking-[-0.04em] whitespace-nowrap text-ink [font-stretch:110%]">
            <StepFigure key={shapeOf(figure)} value={figure} />
            {unit && <span className="ml-1 text-[0.55em] font-bold tracking-normal">{unit}</span>}
          </p>
          <p data-swap className="mt-2 text-[0.95rem] leading-snug text-ink-soft">
            {sample.figure.caption}
            {isPce && <span className="block text-ink">{grade.bestFor}</span>}
          </p>
        </div>

        <div className="mt-4 lg:[@media(max-height:800px)]:mt-2.5">
          <p data-swap className="max-w-[46ch] text-[0.95rem] leading-relaxed text-ink-soft">
            {sample.summary}
          </p>

          {isPce && (
            <fieldset data-swap className="mt-3">
              <legend className="sr-only">PCE water reducer grade</legend>
              <div className="inline-flex rounded-full bg-ground p-1">
                {PCE_GRADES.map((g, i) => (
                  <label key={g.id} className="relative">
                    <input
                      type="radio"
                      name="pce-grade"
                      value={g.id}
                      checked={i === gradeIndex}
                      onChange={() => onGradeChange(i)}
                      className="peer sr-only"
                    />
                    <span className="block cursor-pointer rounded-full px-3.5 py-2 text-[0.85rem] lg:max-xl:px-3 font-medium whitespace-nowrap text-ink-soft transition-colors duration-200 peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-teal-deep hover:text-ink peer-checked:hover:text-paper">
                      {g.label}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}
        </div>

        {/* details sit in the same two columns as the figure and the summary */}
        <dl
          data-swap
          className="mt-5 grid grid-cols-2 gap-x-8 border-t border-ink/10 pt-4 md:col-span-2 md:grid-cols-subgrid lg:[@media(max-height:800px)]:mt-3.5 lg:[@media(max-height:800px)]:pt-3"
        >
          {sample.details.map((d) => (
            <div key={d.label}>
              <dt className="text-[0.8rem] text-ink-soft">{d.label}</dt>
              <dd className="mt-1 text-[0.92rem] leading-snug font-medium text-ink">{d.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
