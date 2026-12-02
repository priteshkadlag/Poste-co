"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { Handwriting } from "@/components/motion/Handwriting";
import { Postmark } from "@/components/postcard/Postmark";

export function Intro() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      let split: SplitText | undefined;
      document.fonts.ready.then(() => {
        split = SplitText.create("[data-ink]", { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0.12 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: "[data-ink]", start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );
      });
      return () => split?.revert();
    },
    { scope: ref },
  );

  return (
    <section id="about" ref={ref} className="relative bg-cream px-gutter py-[clamp(6rem,16vw,14rem)] text-forest">
      <div className="grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 md:col-span-3">
          <p className="label text-forest/60">(About)</p>
          <Postmark className="mt-8 hidden w-44 text-forest/40 md:block" top="Poste" bottom="Since 2018" />
        </div>
        <div className="col-span-12 md:col-span-9">
          <p data-ink className="display h-lg leading-[1.05]">
            We specialise in intelligent storytelling and modern design, shaping every project to reflect the distinct{" "}
            <em>voice</em> and <em>vision</em> of our clients.
          </p>
          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <p className="max-w-md text-ink/75">
              Established in 2018, Poste and Co. was founded by Riddhika Shah, who brings years of industry experience and a
              formal certification in digital marketing from the Indian School of Business.
            </p>
            <p className="max-w-md text-ink/75">
              By combining cultural insight, current trends and advanced digital tools, we help brands stand out with clarity
              and purpose: from brand building to engagement and conversion.
            </p>
          </div>
          <Handwriting text="with care, from Mumbai" className="mt-12 text-4xl text-blush md:text-5xl" />
        </div>
      </div>
    </section>
  );
}
