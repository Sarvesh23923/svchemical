import type { Metadata } from "next";
import { HeroBackdrop } from "@/components/hero/HeroBackdrop";
import { AboutIntro } from "@/components/about/AboutIntro";
import { MissionVision } from "@/components/about/MissionVision";
import { WhatWeDo } from "@/components/about/WhatWeDo";
import { OurApproach } from "@/components/about/OurApproach";

export const metadata: Metadata = {
  title: "About us | Shri Vignesh Chemical",
  description:
    "Shri Vignesh Chemical manufactures PCE admixtures, waterproofing systems, grouts and chemical anchors in Coimbatore, Tamil Nadu.",
};

export default function AboutPage() {
  return (
    <div className="relative isolate overflow-x-clip pt-(--header-h)">
      <HeroBackdrop />
      <main id="main">
        <AboutIntro />
        <MissionVision />
        <WhatWeDo />
        <OurApproach />
      </main>
    </div>
  );
}
