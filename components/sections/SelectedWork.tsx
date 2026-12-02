"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { projects } from "@/content/work";
import { FlipCard } from "@/components/postcard/FlipCard";
import { RevealText } from "@/components/motion/RevealText";

export function SelectedWork() {
  const ref = useRef<HTMLElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const total = String(projects.length).padStart(2, "0");

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const track = ref.current!.querySelector<HTMLElement>("[data-track]")!;
        const cards = gsap.utils.toArray<HTMLElement>("[data-slide]");
        const distance = () => track.scrollWidth - window.innerWidth;
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: "[data-pin]",
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate(self) {
              gsap.set("[data-progress]", { scaleX: self.progress });
              const i = Math.min(cards.length, Math.floor(self.progress * cards.length) + 1);
              if (counter.current) counter.current.textContent = String(i).padStart(2, "0");
            },
          },
        });
        // gentle parallax/tilt of each card as it travels
        cards.forEach((c, i) => {
          gsap.fromTo(
            c,
            { rotate: i % 2 ? 2.5 : -2.5, y: i % 2 ? 40 : -20 },
            {
              rotate: i % 2 ? -1.5 : 1.5,
              y: i % 2 ? -20 : 30,
              ease: "none",
              scrollTrigger: { trigger: c, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="work" className="bg-cream text-forest">
      <div className="px-gutter pt-[clamp(5rem,12vw,10rem)] pb-10">
        <div className="grid grid-cols-12 items-end gap-6">
          <p className="label col-span-12 text-forest/60 md:col-span-3">(Selected work)</p>
          <RevealText className="display h-xl col-span-12 md:col-span-6">
            Postcards from <em>our clients</em>
          </RevealText>
          <p className="col-span-12 max-w-xs text-sm text-ink/70 md:col-span-3">
            <span className="hidden [@media(hover:hover)]:inline">Hover over a card to turn it over.</span>
            <span className="[@media(hover:hover)]:hidden">Tap a card to read the story.</span>
          </p>
        </div>
      </div>

      <div data-pin className="relative md:flex md:h-[100svh] md:flex-col md:justify-center md:overflow-hidden">
        <div data-track className="flex flex-col gap-14 px-gutter pb-20 md:w-max md:flex-row md:items-center md:gap-[6vw] md:pb-0 md:pr-[10vw]">
          {projects.map((p, i) => (
            <div key={p.slug} data-slide className="w-full md:w-[min(46vw,620px)]">
              <FlipCard p={p} index={i} />
            </div>
          ))}
          <Link
            href="/work"
            data-cursor="View"
            className="group flex aspect-square w-full shrink-0 flex-col items-center justify-center gap-4 rounded-full border border-forest/25 text-center transition-colors duration-700 hover:bg-forest hover:text-cream md:w-[26vw]"
          >
            <span className="label">All work</span>
            <span className="display text-5xl italic">See every<br />postcard →</span>
          </Link>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-8 hidden items-center gap-6 px-gutter md:flex">
          <span className="label tabular-nums text-forest/70">
            <span ref={counter}>01</span> / {total}
          </span>
          <span className="relative h-px flex-1 bg-forest/15">
            <span data-progress className="absolute inset-0 origin-left scale-x-0 bg-forest" />
          </span>
          <span className="label text-forest/50">Scroll</span>
        </div>
      </div>
    </section>
  );
}
