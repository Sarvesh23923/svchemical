import { HeroCopy } from "./HeroCopy";
import { TrialBench } from "./bench/TrialBench";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="flex min-h-[calc(100svh-5rem)] flex-col pt-6 lg:pt-2">
      <TrialBench copy={<HeroCopy />} />
    </section>
  );
}
