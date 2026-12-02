"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { approach } from "@/content/site";
import { RevealText } from "@/components/motion/RevealText";

export function Approach() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 85%", toggleActions: "play none none none" } });
        tl.from(row.querySelector("[data-line]"), { scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "expo.inOut" }).from(
          row.querySelectorAll("[data-up]"),
          { yPercent: 100, opacity: 0, duration: 1.1, stagger: 0.08 },
          "-=0.7",
        );
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="bg-linen px-gutter py-[clamp(5rem,12vw,10rem)] text-forest">
      <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
        <RevealText className="display h-xl">
          Our <em>approach</em>
        </RevealText>
        <p className="label max-w-[18rem] text-forest/60">Every brief is made for one client.</p>
      </div>
      <ol>
        {approach.map((a, i) => (
          <li key={i} data-row className="relative">
            <span data-line className="block h-px bg-forest/25" />
            <div className="grid grid-cols-12 gap-6 overflow-hidden py-8 md:py-10">
              <span data-up className="label col-span-2 pt-2 text-blush md:col-span-1">0{i + 1}</span>
              <p data-up className="display col-span-10 text-[clamp(1.5rem,3vw,2.6rem)] leading-[1.1] md:col-span-9 md:col-start-3">
                {a}
              </p>
            </div>
          </li>
        ))}
        <span className="block h-px bg-forest/25" />
      </ol>
    </section>
  );
}
