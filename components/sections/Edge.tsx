"use client";

import { Logo } from "@/components/brand/Logo";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { edge } from "@/content/site";
import { RevealText } from "@/components/motion/RevealText";
import { playPaper } from "@/lib/sound";

const tilt = [-3, 2, 2.5, -2];
const bgs = ["bg-cream", "bg-blush", "bg-sand", "bg-cream"];

export function Edge() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from("[data-deal]", {
        y: -160,
        x: (i) => (i % 2 ? 120 : -120),
        rotate: (i) => (i % 2 ? 22 : -22),
        opacity: 0,
        duration: 1.1,
        ease: "back.out(1.4)",
        stagger: { each: 0.14, onStart: () => playPaper(0.15) },
        scrollTrigger: { trigger: "[data-deck]", start: "top 75%", toggleActions: "play none none none" },
      });
    },
    { scope: ref },
  );

  return (
    <section id="edge" ref={ref} data-theme="dark" className="overflow-hidden bg-forest px-gutter py-[clamp(5rem,12vw,10rem)] text-cream">
      <div className="mb-16 grid grid-cols-12 gap-6">
        <p className="label col-span-12 text-sage md:col-span-3">(Our edge)</p>
        <RevealText className="display h-xl col-span-12 md:col-span-9">
          Four things we <em className="text-blush">never</em> skip
        </RevealText>
      </div>
      <div data-deck className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 md:gap-12">
        {edge.map((e, i) => (
          <div key={e.title} data-deal style={{ rotate: `${tilt[i]}deg` }} className="transition-transform duration-700 ease-[var(--ease-expo)] hover:!rotate-0 hover:-translate-y-2">
            <article className={`${bgs[i]} flex aspect-[3/2] flex-col justify-between p-6 text-forest shadow-[0_30px_60px_-25px_rgba(0,0,0,0.5)] md:p-8`}>
              <div className="flex items-start justify-between">
                <span className="display text-3xl italic">{e.n}</span>
                <Logo variant="stamp" decorative className="h-14 opacity-80" />
              </div>
              <h3 className="display text-[clamp(1.6rem,2.8vw,2.6rem)] leading-[1.05]">{e.title}</h3>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
