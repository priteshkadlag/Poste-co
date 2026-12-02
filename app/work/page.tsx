import type { Metadata } from "next";
import { RevealText } from "@/components/motion/RevealText";
import { WorkIndex } from "@/components/sections/WorkIndex";
import { MoreWork } from "@/components/sections/MoreWork";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Work",
  description: "Brand launches, identities, social, film and live event coverage by Poste and Co, Mumbai.",
};

export default function WorkPage() {
  return (
    <>
      <section className="bg-cream px-gutter pb-24 pt-40 text-forest">
        <p className="label mb-6 text-forest/60">(Client work)</p>
        <RevealText as="h1" className="display h-hero mb-16" immediate delay={0.4}>
          Postcards, <em>sent</em>
        </RevealText>
        <WorkIndex />
      </section>
      <MoreWork />
      <Contact />
    </>
  );
}
