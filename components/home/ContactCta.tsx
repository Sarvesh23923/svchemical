"use client";

import Link from "next/link";
import { useId, useRef, type ComponentType, type SVGProps } from "react";
import { CONTACT } from "@/content/products";
import { PRODUCT_LINKS } from "@/content/site";
import { MaterialChip } from "@/components/home/MaterialChip";
import { ArrowIcon, MailIcon, PhoneIcon, PinIcon, SheetIcon } from "@/components/ui/icons";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

interface Row {
  label: string;
  value: string;
  sub?: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  external?: boolean;
}

const ROWS: readonly Row[] = [
  { label: "Call", value: CONTACT.phoneDisplay, href: CONTACT.phoneHref, icon: PhoneIcon },
  { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}`, icon: MailIcon },
  {
    label: "Visit",
    value: CONTACT.street,
    sub: CONTACT.locality,
    href: CONTACT.mapHref,
    icon: PinIcon,
    external: true,
  },
  { label: "Data sheet", value: "Request a TDS", href: CONTACT.dataSheetHref, icon: SheetIcon },
];

/** Short names for the topic pills, as in the product range key, so they sit on one row. */
const TOPIC = { pce: "PCE", waterproofing: "Waterproofing", grouts: "Grouts & anchors" } as const;

/**
 * The home page's close, on the ground tone: the brochure's last line, and the
 * contact details on a paper drawing sheet headed by a schematic location plan.
 */
export function ContactCta() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(ref);
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ref.current, start: "top 75%", once: true },
          defaults: { ease: "expo.out" },
        });
        // position only, so no text is ever hidden
        tl.from(q("[data-rise]"), { y: 28, duration: 1.1, stagger: 0.08, clearProps: "transform" })
          .from(q("[data-bead]"), { drawSVG: "0%", duration: 1.2, ease: "power2.inOut" }, 0.35)
          .from(q("[data-row]"), { y: 18, duration: 0.9, stagger: 0.07, clearProps: "transform" }, 0.15)
          .from(q("[data-road]"), { drawSVG: "0%", duration: 1.4, ease: "power2.inOut" }, 0.3)
          .from(q(".plan-pin"), { y: -14, duration: 0.8, ease: "back.out(2)", clearProps: "transform" }, 1.1);
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden border-t border-ink/8 bg-ground text-ink"
    >
      <div aria-hidden="true" className="cta-field absolute inset-0 -z-10" />
      <div className="mx-auto grid w-full max-w-[84rem] gap-14 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-32 3xl:max-w-[100rem]">
        <div className="lg:col-span-7">
          <h2
            id="contact-title"
            data-rise
            className="max-w-[12ch] text-[clamp(2.75rem,1.2rem+5.4vw,5.75rem)] leading-[0.95] font-extrabold tracking-[-0.04em] text-balance text-ink [font-stretch:112%] 3xl:text-[6.5rem]"
          >
            Let&rsquo;s build something that{" "}
            <span className="relative inline-block whitespace-nowrap">
              lasts.
              <svg
                aria-hidden="true"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="cta-bead absolute -bottom-[0.1em] left-0 h-[0.16em] w-[92%]"
              >
                <path data-bead d="M3 7 C 40 3, 70 10, 110 6 S 170 3, 197 6" />
              </svg>
            </span>
          </h2>
          <p
            data-rise
            className="mt-7 max-w-[34rem] text-[1.075rem] leading-relaxed text-pretty text-ink-soft sm:text-[1.1875rem]"
          >
            Tell us your mix, site conditions and load needs. We&rsquo;ll suggest the right grade or system for
            the job, and stay with you as you build.
          </p>
          <div data-rise className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex h-13 items-center gap-2.5 rounded-full bg-ink pr-6 pl-5 text-[1rem] font-semibold text-paper shadow-[0_12px_24px_-14px_rgb(11_42_74/0.7)] transition-[background-color,translate] duration-200 hover:-translate-y-px hover:bg-teal-deep focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-teal-deep active:translate-y-0"
            >
              <PhoneIcon className="size-[1.15rem]" />
              Call {CONTACT.phoneDisplay}
            </a>
            <Link
              href="/contact"
              className="group inline-flex h-11 items-center gap-2 text-[1rem] font-semibold text-ink underline decoration-ink/30 underline-offset-[0.3em] transition-colors hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-teal-deep"
            >
              Send an enquiry
              <ArrowIcon className="size-[1.1rem] transition-transform duration-300 ease-(--ease-out-expo) group-hover:translate-x-1" />
            </Link>
          </div>

          <div data-rise className="mt-12 max-w-[40rem] border-t border-ink/10 pt-7">
            <p className="sheet-label">Or ask us about</p>
            <ul className="mt-4 flex flex-wrap gap-2.5 lg:flex-nowrap">
              {PRODUCT_LINKS.map((p) => (
                <li key={p.href}>
                  <a
                    href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Enquiry: ${p.label}`)}`}
                    className="cta-topic group inline-flex h-12 items-center gap-2.5 rounded-full pr-4.5 pl-1.5 text-[0.95rem] font-semibold text-ink outline-none"
                  >
                    <span className="cta-topic-chip grid size-9 place-items-center rounded-full">
                      <MaterialChip kind={p.icon} className="size-7" />
                    </span>
                    {TOPIC[p.icon]}
                    <MailIcon className="size-[0.95rem] text-ink-soft transition-[translate,color] duration-300 ease-(--ease-out-expo) group-hover:translate-x-0.5 group-hover:text-teal-deep" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <span aria-hidden="true" className="sheet-mark -top-3 -left-3" />
          <span aria-hidden="true" className="sheet-mark -top-3 -right-3 rotate-90" />
          <span aria-hidden="true" className="sheet-mark -right-3 -bottom-3 rotate-180" />
          <span aria-hidden="true" className="sheet-mark -bottom-3 -left-3 -rotate-90" />

          <div className="cta-sheet relative overflow-hidden rounded-[10px]">
            <figure data-row className="relative border-b border-ink/10">
              <LocationPlan className="block aspect-[480/170] w-full" />
              <figcaption className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 px-5 pt-4 sm:px-6">
                <span className="sheet-label">Location plan</span>
                <span className="sheet-label text-right">Not to scale</span>
              </figcaption>
            </figure>

            <div data-row className="flex items-end justify-between gap-4 px-5 pt-5 pb-2 sm:px-6">
              <p className="text-[1.1875rem] leading-tight font-bold tracking-[-0.01em] text-ink">Shri Vignesh Chemical</p>
              <p className="sheet-label pb-0.5 text-right">{CONTACT.city}</p>
            </div>

            <ul className="px-2 pb-2 sm:px-3 sm:pb-3">
              {ROWS.map(({ label, value, sub, href, icon: Icon, external }) => (
                <li key={label} data-row className="border-b border-ink/8 last:border-b-0">
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    data-visit={external ? "" : undefined}
                    className="cta-row group relative isolate grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-4 rounded-[8px] px-3 py-4 outline-none"
                  >
                    <span className="cta-icon grid size-10 place-items-center rounded-full">
                      <Icon className="size-[1.1rem]" />
                    </span>
                    <span className="min-w-0">
                      <span className="sheet-label block">{label}</span>
                      <span className="mt-1.5 block truncate text-[1.0625rem] font-semibold text-ink sm:text-[1.125rem]">
                        {value}
                      </span>
                      {sub && <span className="mt-0.5 block truncate text-[0.875rem] text-ink-soft">{sub}</span>}
                    </span>
                    <ArrowIcon
                      className={`size-[1.1rem] text-ink-soft transition-[translate,color] duration-300 ease-(--ease-out-expo) group-hover:translate-x-1 group-hover:text-ink ${external ? "-rotate-45" : ""}`}
                    />
                    {external && <span className="sr-only"> (opens Google Maps in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * A schematic location plan, drawn like the rest of the site: the main road,
 * a side lane, neighbouring plots in outline and ours in PCE hatch with a pin.
 * Schematic only, labelled "Not to scale".
 */
function LocationPlan({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 480 170" className={`cta-plan ${className ?? ""}`} aria-hidden="true">
      <defs>
        <pattern id={`${id}-hatch`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="6" className="plan-plot-fill" />
          <line x1="0" y1="0" x2="0" y2="6" className="plan-hatch" />
        </pattern>
        <path id={`${id}-road`} d="M-10 126 C 120 118, 260 92, 490 66" />
      </defs>

      {/* neighbouring plots */}
      <g className="plan-faint">
        <path d="M24 70h56v34H24zM92 66h52v38H92zM262 40h50v42h-50zM322 30h58v40h-58zM392 22h70v34h-70z" />
        <path d="M40 150h70v30H40zM126 140h64v40h-64zM212 128h44v52h-44zM300 112h66v68h-66zM382 100h44v80h-44z" />
      </g>


      {/* the main road */}
      <path d="M-10 114 C 120 106, 260 80, 490 54 L490 78 C 260 104, 120 130, -10 138Z" className="plan-road" />
      <path d="M232 92 C 236 64, 238 40, 236 -10 H256 C 258 38, 256 60, 252 88Z" className="plan-road" />
      <path data-road d="M-10 114 C 120 106, 260 80, 490 54" className="plan-ln" />
      <path data-road d="M-10 138 C 120 130, 260 104, 490 78" className="plan-ln" />
      <path d="M-10 126 C 120 118, 260 92, 490 66" className="plan-dash" />
      {/* the side lane */}
      <path d="M232 92 C 236 64, 238 40, 236 -10" className="plan-ln" />
      <path d="M252 88 C 256 60, 258 38, 256 -10" className="plan-ln" />

      <text className="plan-text">
        <textPath href={`#${id}-road`} startOffset="64%" dy="-1">
          PALAKKAD MAIN ROAD
        </textPath>
      </text>

      {/* our plot, in PCE hatch, with its door number on a leader */}
      <path d="M160 56h58v32l-58 5z" fill={`url(#${id}-hatch)`} />
      <path d="M160 56h58v32l-58 5z" className="plan-ln" />
      <path d="M160 60 L134 40 H76" className="plan-leader" />
      <circle cx="160" cy="60" r="1.6" className="plan-north-arrow" />
      <text x="76" y="36" className="plan-text plan-text-strong">
        6/528K
      </text>

      {/* the pin: the outer group places it, the inner one is what moves */}
      <g transform="translate(189 76)">
        <circle r="12" className="plan-pulse" />
        <g className="plan-pin">
          <ellipse rx="5" ry="1.8" className="plan-pin-shadow" />
          <path d="M0 0 C -6 -7, -9 -11, -9 -16 a9 9 0 0 1 18 0 c0 5 -3 9 -9 16Z" className="plan-pin-body" />
          <circle cy="-16" r="3.2" className="plan-pin-dot" />
        </g>
      </g>

      {/* north point */}
      <g transform="translate(452 140)" className="plan-north">
        <circle r="14" className="plan-ln" />
        <path d="M0 -10 L5 6 L0 2 L-5 6Z" className="plan-north-arrow" />
        <text y="-18" textAnchor="middle" className="plan-text">N</text>
      </g>
    </svg>
  );
}
