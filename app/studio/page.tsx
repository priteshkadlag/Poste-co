import type { Metadata } from "next";
import { Intro } from "@/components/sections/Intro";
import { Approach } from "@/components/sections/Approach";
import { Founder } from "@/components/sections/Founder";
import { Edge } from "@/components/sections/Edge";
import { DesignThinking } from "@/components/sections/DesignThinking";
import { AIHuman } from "@/components/sections/AIHuman";
import { Process } from "@/components/sections/Process";
import { Contact } from "@/components/sections/Contact";
import { RevealText } from "@/components/motion/RevealText";

export const metadata: Metadata = {
  title: "Studio",
  description: "About Poste and Co: founder Riddhika Shah, our approach, design thinking and how we work.",
};

export default function StudioPage() {
  return (
    <>
      <section data-theme="dark" className="bg-forest px-gutter pb-24 pt-44 text-cream">
        <p className="label mb-6 text-sage">(The studio)</p>
        <RevealText as="h1" className="display h-hero max-w-6xl" immediate delay={0.4}>
          Intelligent storytelling, <em className="text-blush">modern</em> design
        </RevealText>
      </section>
      <Intro />
      <Founder />
      <Approach />
      <Edge />
      <DesignThinking />
      <AIHuman />
      <Process />
      <Contact />
    </>
  );
}
