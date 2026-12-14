"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { PCE_GRADES, SAMPLES, CONTACT, type SampleId } from "@/content/products";
import { gsap, useGSAP, MOTION_OK, shownByFallback } from "@/lib/gsap";
import { useActiveOnScreen, usePrefersReducedMotion } from "@/lib/hooks";
import { AnchorCartridge, BENCH, CoatedTile, Cylinder, FlowCone } from "./Vessels";
import { enterStation, setPceLevel } from "./motion";
import { SampleTag } from "./SampleTag";

const TOUR_INTERVAL = 7; // seconds a station stays lit while touring

/**
 * The hero's interactive half: four samples on a bench, a sample tag, and
 * the bench band carrying the tabs. Server-rendered hero copy comes in as `copy`.
 */
export function TrialBench({ copy }: { copy: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const benchRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const stationTl = useRef(new Map<SampleId, gsap.core.Timeline>());
  const mounted = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [gradeIndex, setGradeIndex] = useState(0);
  const [touring, setTouring] = useState(true);
  const [hovering, setHovering] = useState(false);

  const reduced = usePrefersReducedMotion();
  const onScreen = useActiveOnScreen(benchRef);
  const uid = useId();
  const hatchId = `${uid}-hatch`;
  const glassId = `${uid}-glass`;
  const shadowId = `${uid}-shadow`;
  const panelId = `${uid}-panel`;
  const tabId = (id: SampleId) => `${uid}-tab-${id}`;

  const active = SAMPLES[activeIndex];
  const level = PCE_GRADES[gradeIndex].level;

  const station = (id: SampleId) => root.current?.querySelector(`[data-sample="${id}"]`) ?? null;

  const playStation = (id: SampleId) => {
    const el = station(id);
    if (!el) return;
    stationTl.current.get(id)?.progress(1).kill();
    stationTl.current.set(id, enterStation(el, id, PCE_GRADES[gradeIndex].level));
  };

  /* ---------- load choreography (runs once) ---------- */
  useGSAP(
    () => {
      const pce = station("pce");
      if (pce) setPceLevel(pce, level, false);

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        // JS arrived after the fallback already showed the bench: skip the entrance rather than replay it.
        if (shownByFallback(root.current?.querySelector("[data-reveal]"))) return;
        const tl = gsap.timeline({ delay: 0.3, defaults: { ease: "expo.out" } });
        tl.set(q("[data-reveal]"), { visibility: "visible" })
          .fromTo(q("[data-band]"), { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 1.2 }, 0)
          .fromTo(q("[data-tab]"), { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.07 }, 0.45)
          .from(q(".draw"), { drawSVG: "0%", duration: 1.4, stagger: 0.045, ease: "power2.inOut" }, 0.1)
          .from(q(".glass, .hatch-fill, .tick, .scale-num, .vessel .mat:not(circle)"), {
            opacity: 0,
            duration: 0.9,
            stagger: 0.004,
            clearProps: "opacity",
          }, 0.7)
          .fromTo(q("[data-tag]"), { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1 }, 1.1);
        if (pce) tl.add(enterStation(pce, "pce", level), 1.2);
      });
    },
    { scope: root },
  );

  /* ---------- station change ---------- */
  useGSAP(
    () => {
      if (!mounted.current || reduced) return;
      playStation(active.id);
      gsap.fromTo(
        gsap.utils.toArray("[data-tag] [data-swap]", root.current),
        { y: 8, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.04, ease: "expo.out", overwrite: true, clearProps: "transform" },
      );
    },
    { dependencies: [activeIndex], scope: root },
  );

  /* ---------- PCE grade change: the meniscus moves to the new figure ---------- */
  useGSAP(
    () => {
      if (!mounted.current) return;
      const pce = station("pce");
      if (pce) setPceLevel(pce, level, !reduced);
    },
    { dependencies: [gradeIndex], scope: root },
  );

  useEffect(() => {
    mounted.current = true;
  }, []);

  /* ---------- idle tour, in process order ---------- */
  // One countdown per lit sample. Hover or leaving the screen pauses it (and the button's ring) in place,
  // so it resumes where it stopped instead of restarting.
  const tourOn = touring && !reduced;
  const tourRunning = tourOn && !hovering && onScreen;
  const tourCall = useRef<gsap.core.Tween | null>(null);
  useEffect(() => {
    if (!tourOn) return;
    const call = gsap.delayedCall(TOUR_INTERVAL, () => setActiveIndex((i) => (i + 1) % SAMPLES.length));
    tourCall.current = call;
    return () => {
      call.kill();
      tourCall.current = null;
    };
  }, [tourOn, activeIndex]);
  useEffect(() => {
    tourCall.current?.paused(!tourRunning);
  }, [tourRunning, tourOn, activeIndex]);

  const toggleTour = () => {
    // pressing play is an explicit request: start now, even with the pointer resting on the bench
    if (!touring) setHovering(false);
    setTouring((t) => !t);
  };

  const select = (index: number) => {
    setTouring(false);
    if (index !== activeIndex) setActiveIndex(index);
    else if (!reduced) playStation(SAMPLES[index].id);
  };

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = SAMPLES.length - 1;
    const next =
      e.key === "ArrowRight" ? (activeIndex === last ? 0 : activeIndex + 1)
      : e.key === "ArrowLeft" ? (activeIndex === 0 ? last : activeIndex - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  const selectById = (id: SampleId) => select(SAMPLES.findIndex((s) => s.id === id));

  return (
    <div ref={root} className="flex flex-1 flex-col">
      {/* Below lg: copy → bench → tabs → tag. From lg the bench column fills the height under the header: the tag
          pins to its top (in flow at lg, floating over the short samples from xl) and the bench fills the rest,
          sized off the column width (cqw) so it never crops sideways. */}
      <div className="max-lg:contents lg:mx-auto lg:grid lg:w-full lg:max-w-[90rem] 3xl:max-w-[104rem] lg:flex-1 lg:grid-cols-12 lg:gap-x-8 lg:px-10 xl:gap-x-10 xl:px-12">
        <div className="order-1 px-5 sm:px-8 lg:col-span-5 lg:self-center lg:px-0 lg:pb-10">{copy}</div>

        <figure
          className="max-lg:contents lg:@container lg:relative lg:order-2 lg:col-span-7 lg:flex lg:flex-col lg:pt-4 xl:pt-5"
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
          onPointerLeave={() => setHovering(false)}
        >
          <figcaption className="sr-only">
            A lab bench with four samples: a graduated cylinder of liquid PCE admixture, a coated concrete
            specimen shedding water, a grout flow cone, and an anchor resin cartridge over a drilled block.
          </figcaption>

          <div className="order-4 px-5 py-8 sm:px-8 lg:order-1 lg:mb-4 lg:p-0 xl:absolute xl:mb-0 xl:top-5 xl:right-0 xl:z-10 xl:w-[min(80%,37rem)] 3xl:w-[min(80%,42rem)]">
            <SampleTag
              sample={active}
              gradeIndex={gradeIndex}
              onGradeChange={(i) => {
                setTouring(false);
                setGradeIndex(i);
              }}
              tour={{
                available: !reduced,
                on: tourOn,
                running: tourRunning,
                interval: TOUR_INTERVAL,
                cycle: String(activeIndex),
                toggle: toggleTour,
              }}
              panelId={panelId}
              tabId={tabId(active.id)}
            />
          </div>

          <div
            ref={benchRef}
            data-reveal
            className="relative order-2 mx-5 mt-14 aspect-[720/350] sm:mx-8 lg:order-2 lg:m-0 lg:mt-auto lg:aspect-auto lg:min-h-[48.6cqw] lg:max-h-[75cqw] lg:flex-1"
          >
            <div aria-hidden="true" data-station={active.id} className="bench-glow" />
            <svg
              viewBox={`0 0 ${BENCH.width} ${BENCH.height}`}
              preserveAspectRatio="xMidYMax slice"
              className="absolute inset-0 block size-full overflow-visible"
              style={{ "--glass": `url(#${glassId})` } as CSSProperties}
              aria-hidden="true"
            >
              <defs>
                <pattern id={hatchId} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="9" stroke="var(--color-ink)" strokeOpacity="0.16" strokeWidth="1.6" />
                </pattern>
                {/* glass: brighter at the edges, faintly tinted through the middle */}
                <linearGradient id={glassId} x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
                  <stop offset="0.45" stopColor="#e4f2ef" stopOpacity="0.9" />
                  <stop offset="1" stopColor="#d3e6e2" stopOpacity="0.95" />
                </linearGradient>
                <radialGradient id={shadowId}>
                  <stop offset="0" stopColor="#0b2a4a" stopOpacity="0.2" />
                  <stop offset="1" stopColor="#0b2a4a" stopOpacity="0" />
                </radialGradient>
              </defs>
              {/* soft contact shadows where each sample meets the bench */}
              <g fill={`url(#${shadowId})`}>
                <ellipse cx="90" cy="540" rx="62" ry="9" />
                <ellipse cx="270" cy="540" rx="86" ry="10" />
                <ellipse cx="450" cy="540" rx="58" ry="8" />
                <ellipse cx="630" cy="540" rx="76" ry="10" />
              </g>
              <Cylinder lit={active.id === "pce"} onSelect={selectById} />
              <CoatedTile lit={active.id === "waterproofing"} onSelect={selectById} hatchId={hatchId} />
              <FlowCone lit={active.id === "grouts"} onSelect={selectById} clipId={`${uid}-funnel`} />
              <AnchorCartridge lit={active.id === "anchors"} onSelect={selectById} hatchId={hatchId} />
            </svg>
          </div>
        </figure>
      </div>

      {/* the bench top: a navy epoxy band carrying the sample tabs */}
      <div className="relative order-3">
        <div data-band data-reveal aria-hidden="true" className="bench-top absolute inset-0" />
        <div className="relative mx-auto grid w-full max-w-[90rem] 3xl:max-w-[104rem] px-5 sm:px-8 lg:grid-cols-12 lg:gap-x-8 lg:px-10 xl:gap-x-10 xl:px-12">
          <p data-tab data-reveal className="hidden self-center py-6 text-[0.9rem] leading-relaxed text-band-text lg:col-span-5 lg:block">
            Manufactured in {CONTACT.city}.<br />A technical data sheet with every grade.
          </p>
          <div role="tablist" aria-label="Product lines" className="grid grid-cols-4 lg:col-span-7">
            {SAMPLES.map((s, i) => {
              const selected = i === activeIndex;
              return (
                <button
                  key={s.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={tabId(s.id)}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={panelId}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={onTabKey}
                  data-tab
                  data-reveal
                  className={`group relative flex min-h-[4.5rem] flex-col items-center justify-center gap-1 px-1 pt-5 pb-4 text-center text-[0.8rem] leading-tight font-medium transition-colors duration-300 sm:text-[0.95rem] lg:min-h-[5.75rem] ${
                    selected ? "text-paper" : "text-band-text hover:text-paper"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 top-0 h-[3px] origin-left bg-teal-light transition-transform duration-500 ease-(--ease-out-expo) ${
                      selected ? "scale-x-100" : "scale-x-0 group-hover:scale-x-25"
                    }`}
                  />
                  <span>{s.tab}</span>
                  <span
                    className={`hidden text-[0.75rem] font-normal transition-colors duration-300 sm:block lg:max-xl:hidden ${
                      selected ? "text-band-text" : "text-band-text/70"
                    }`}
                  >
                    {s.scope}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
