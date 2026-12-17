import { Hero } from "@/components/hero/Hero";
import { HeroBackdrop } from "@/components/hero/HeroBackdrop";
import { ProductLines } from "@/components/home/ProductLines";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { HowWeWork } from "@/components/home/HowWeWork";
import { ContactCta } from "@/components/home/ContactCta";

export default function Home() {
  return (
    <div className="relative isolate overflow-x-clip pt-(--header-h)">
      <HeroBackdrop />
      <main id="main">
        <Hero />
        <ProductLines />
        <WhyChooseUs />
        <HowWeWork />
        <ContactCta />
      </main>
    </div>
  );
}
