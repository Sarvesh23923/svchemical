import type { ProductIcon } from "@/content/site";

/**
 * Small drawings of the bench samples, for the navigation: the same line
 * weight and material colours as the hero bench, at icon scale.
 */
export function ProductGlyph({ icon, className }: { icon: ProductIcon; className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="var(--color-ink)"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {icon === "pce" && (
        <>
          {/* graduated cylinder, PCE liquid to the 40 mark */}
          <rect x="18" y="18" width="12" height="25" rx="1.5" fill="var(--color-pce)" stroke="none" />
          <rect x="17" y="5" width="14" height="38" rx="2" />
          <path d="M15 5h18M17 9l-2-2.5M17 26h4M17 31h6M17 36h4M17 21h6" strokeWidth={1.2} />
          <path d="M13 47l3-4h16l3 4" />
        </>
      )}
      {icon === "waterproofing" && (
        <>
          {/* coated concrete block shedding water */}
          <rect x="8" y="26" width="32" height="18" fill="#e2e8e6" stroke="none" />
          <path d="M13 44l10-18M21 44l10-18M29 44l10-18" stroke="var(--color-ink)" strokeOpacity={0.16} strokeWidth={1.2} />
          <rect x="8" y="26" width="32" height="18" />
          <rect x="7" y="22" width="34" height="4" rx="1" fill="var(--color-teal-light)" stroke="none" />
          <ellipse cx="16" cy="17" rx="2.4" ry="1.8" fill="var(--color-teal-mist)" stroke="var(--color-teal-deep)" strokeWidth={1.1} />
          <ellipse cx="24" cy="15" rx="2.4" ry="1.8" fill="var(--color-teal-mist)" stroke="var(--color-teal-deep)" strokeWidth={1.1} />
          <ellipse cx="32" cy="17" rx="2.4" ry="1.8" fill="var(--color-teal-mist)" stroke="var(--color-teal-deep)" strokeWidth={1.1} />
        </>
      )}
      {icon === "grouts" && (
        <>
          {/* flow cone pouring grout into a beaker, beside an anchor rod in a drilled block */}
          <path d="M8 6h16l-6.5 11h-3z" fill="#eef1f0" />
          <path d="M16 17v6" stroke="var(--color-grout-deep)" strokeWidth={2} />
          <rect x="10" y="32" width="12" height="12" fill="var(--color-grout)" stroke="none" />
          <path d="M9 26v18h14V26" />
          <rect x="29" y="30" width="13" height="14" fill="#e2e8e6" />
          <rect x="33.5" y="30" width="4" height="10" fill="var(--color-teal-mist)" stroke="none" />
          <path d="M35.5 14v24" strokeWidth={1.8} />
          <path d="M33 14h5" />
        </>
      )}
    </svg>
  );
}
