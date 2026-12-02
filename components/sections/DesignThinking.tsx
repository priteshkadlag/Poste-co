"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { designThinking } from "@/content/site";

// Hand-drawn feel: a meandering path through 7 stops across a 1400x500 canvas
const STOPS = [
  [80, 330], [280, 150], [470, 340], [690, 170], [900, 350], [1110, 160], [1320, 300],
] as const;
const PATH =
  "M 20 380 C 50 360, 60 340, 80 330 S 200 140, 280 150 S 400 360, 470 340 S 600 150, 690 170 S 830 380, 900 350 S 1030 140, 1110 160 S 1260 320, 1320 300 S 1380 260, 1390 250";

export function DesignThinking() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        if (reduced) return;
        const n = STOPS.length;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ref.current, start: "top top", end: "+=180%", pin: true, scrub: 1 },
        });
        tl.from("[data-path]", { drawSVG: 0, ease: "none", duration: n });
        STOPS.forEach(([x], i) => {
          const at = ((x - 20) / 1370) * n; // roughly where the line reaches this stop
          tl.to(`[data-dot='${i}']`, { attr: { r: 14 }, fill: "#E8A78F", stroke: "#E8A78F", duration: 0.3 }, at)
            .from(`[data-step='${i}']`, { opacity: 0, y: 24, duration: 0.5 }, at);
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section id="method" ref={ref} className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-sand px-gutter py-24 text-forest">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-5">
          <p className="label mb-6 text-forest/60">(Design thinking &amp; service design)</p>
          <h2 className="display h-lg">
            Seven steps, from <em>observation</em> to roadmap
          </h2>
        </div>
        <p className="col-span-12 max-w-md self-end text-ink/75 lg:col-span-4 lg:col-start-9">
          A seven-step approach that studies how customers behave and what they need, then turns it into a marketing roadmap
          and a better on-ground experience.
        </p>
      </div>

      {/* desktop: drawn path */}
      <div className="relative mt-10 hidden lg:block">
        <svg viewBox="0 0 1400 500" className="h-auto w-full overflow-visible" fill="none" aria-hidden>
          <path d={PATH} stroke="#173F37" strokeOpacity="0.12" strokeWidth="1.5" strokeDasharray="4 8" />
          <path data-path d={PATH} stroke="#173F37" strokeWidth="1.6" strokeLinecap="round" />
          {STOPS.map(([x, y], i) => (
            <circle key={i} data-dot={i} cx={x} cy={y} r="7" fill="#E7DBC7" stroke="#173F37" strokeWidth="1.5" />
          ))}
        </svg>
        {STOPS.map(([x, y], i) => (
          <div
            key={i}
            data-step={i}
            className="absolute w-40 -translate-x-1/2"
            style={{ left: `${(x / 1400) * 100}%`, top: `${((y + (y > 250 ? 34 : -120)) / 500) * 100}%` }}
          >
            <p className="label text-blush">0{i + 1}</p>
            <p className="display text-3xl italic">{designThinking[i].step}</p>
            <p className="mt-1 text-xs text-ink/65">{designThinking[i].line}</p>
          </div>
        ))}
      </div>

      {/* mobile: vertical list */}
      <ol className="mt-12 space-y-6 border-l border-forest/25 pl-6 lg:hidden">
        {designThinking.map((d, i) => (
          <li key={d.step} className="relative">
            <span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full bg-blush" aria-hidden />
            <p className="label text-forest/60">0{i + 1}</p>
            <p className="display text-3xl italic">{d.step}</p>
            <p className="text-sm text-ink/70">{d.line}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
