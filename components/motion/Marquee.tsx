"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Infinite marquee that speeds up and skews with scroll velocity; hover pauses. */
export function Marquee({ items, reverse = false, className = "" }: { items: string[]; reverse?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = ref.current?.querySelector<HTMLElement>(".marquee-track");
      if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const dir = reverse ? 1 : -1;
      const tween = gsap.fromTo(
        track,
        { xPercent: reverse ? -50 : 0 },
        { xPercent: reverse ? 0 : -50, duration: 40, ease: "none", repeat: -1 },
      );
      let paused = false;
      const skewTo = gsap.quickTo(track, "skewX", { duration: 0.5, ease: "power3" });
      const st = ScrollTrigger.create({
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate(self) {
          const v = self.getVelocity();
          if (!paused) gsap.to(tween, { timeScale: 1 + Math.min(Math.abs(v) / 300, 5), duration: 0.2, overwrite: true, onComplete: () => { gsap.to(tween, { timeScale: 1, duration: 1.2 }); } });
          skewTo(gsap.utils.clamp(-8, 8, (v / -200) * dir));
        },
        onLeave: () => skewTo(0),
      });
      const el = ref.current!;
      const enter = () => { paused = true; gsap.to(tween, { timeScale: 0, duration: 0.6, overwrite: true }); };
      const leave = () => { paused = false; gsap.to(tween, { timeScale: 1, duration: 0.6, overwrite: true }); };
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
      return () => {
        st.kill();
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      };
    },
    { scope: ref },
  );

  const row = (
    <>
      {items.map((it, i) => (
        <span key={i} className="flex items-center">
          <span className="px-[2.5vw]">{it}</span>
          <span aria-hidden className="text-blush text-[0.5em]">✦</span>
        </span>
      ))}
    </>
  );

  return (
    <div ref={ref} className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className="marquee-track">
        <div className="flex shrink-0">{row}</div>
        <div className="flex shrink-0" aria-hidden>{row}</div>
      </div>
    </div>
  );
}
