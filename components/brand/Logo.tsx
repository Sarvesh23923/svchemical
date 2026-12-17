/**
 * Vector redraw of the Shri Vignesh Chemical logo: open hexagon with
 * molecule nodes and a teal "V" holding liquid. Replace with the original
 * vector artwork when it is available.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      {/* bonds to the molecule nodes */}
      <g stroke="var(--logo-line, var(--color-ink))" strokeWidth="2.5" strokeLinecap="round">
        <path d="M44 11 L52 5" />
        <path d="M10 32 H3" />
        <path d="M44 53 L50 59" />
      </g>
      {/* open hexagon, broken where the V breaks through */}
      <path
        d="M37 11 H44 L56 32 L44 53 H20 L8 32 L20 11 H24"
        fill="none"
        stroke="var(--logo-line, var(--color-ink))"
        strokeWidth="5.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* the V with liquid */}
      <path d="M19 30 L29 45 L45 19" fill="none" stroke="var(--color-teal)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 33 Q26 30 31 33 T40 32 L29 45 Z" fill="var(--color-teal)" />
      <g fill="var(--color-teal-light)">
        <circle cx="33" cy="25" r="2" />
        <circle cx="37" cy="21" r="1.4" />
        <circle cx="31" cy="20" r="1.1" />
      </g>
      {/* nodes */}
      <g fill="var(--color-teal)">
        <circle cx="53" cy="5" r="4" />
        <circle cx="4" cy="32" r="4" />
        <circle cx="50" cy="59" r="4" />
      </g>
    </svg>
  );
}

/** `tone="dark"` redraws the lines and wordmark for the navy band. */
export function Logo({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <span
      className={`inline-flex items-center gap-2.5 ${dark ? "[--logo-line:var(--color-paper)]" : ""} ${className}`}
    >
      <LogoMark className="size-10 shrink-0" />
      <span className="flex flex-col leading-none font-logo">
        <span className={`text-[1.2rem] font-bold tracking-[-0.01em] ${dark ? "text-paper" : "text-ink"}`}>
          Shri Vignesh
        </span>
        <span
          className={`mt-1 pl-px text-[0.62rem] font-semibold tracking-[0.42em] ${dark ? "text-teal-light" : "text-teal-deep"}`}
        >
          CHEMICAL
        </span>
      </span>
    </span>
  );
}
