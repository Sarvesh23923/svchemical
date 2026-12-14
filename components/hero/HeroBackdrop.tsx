/**
 * The lab wall behind the header and hero: a soft daylight wash and a faint
 * drawing-sheet grid. Purely decorative, all light tones.
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="hero-daylight absolute inset-0" />
      <div className="hero-grid absolute inset-0" />
    </div>
  );
}
