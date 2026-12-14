import { SiteHeader } from "@/components/layout/SiteHeader";
import { Hero } from "@/components/hero/Hero";
import { HeroBackdrop } from "@/components/hero/HeroBackdrop";

export default function Home() {
  return (
    <>
      <div className="relative isolate">
        <HeroBackdrop />
        <SiteHeader />
        <main>
          <Hero />
        </main>
      </div>
    </>
  );
}
