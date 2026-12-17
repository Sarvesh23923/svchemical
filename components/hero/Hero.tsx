import { HeroCopy } from "./HeroCopy";
import { TrialBench } from "./bench/TrialBench";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="flex min-h-[calc(100svh-var(--header-h))] flex-col pt-6 lg:pt-2">
      <TrialBench copy={<HeroCopy />} />
    </section>
  );
}
