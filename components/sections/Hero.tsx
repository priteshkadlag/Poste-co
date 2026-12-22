"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { onSiteLoaded } from "@/components/layout/Preloader";
import { Placeholder } from "@/components/motion/Placeholder";
import { Desk } from "@/components/postcard/Desk";

/** Postcard built in CSS 3D. Outer layer tilts with the pointer (Motion), inner layer flips on scroll (GSAP). */
function Postcard() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 18 });
  const glare = useTransform(mx, [-0.5, 0.5], ["20%", "80%"]);
  const glareBg = useTransform(glare, (g) => `radial-gradient(circle at ${g} 30%, white, transparent 50%)`);

  return (
    <motion.div
      className="relative w-full [perspective:1600px]"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      data-cursor="Read"
    >
      <motion.div style={{ rotateX: rx, rotateY: ry }} className="[transform-style:preserve-3d]">
        <div data-card className="relative aspect-[3/2] w-full [transform-style:preserve-3d]">
          {/* FRONT */}
          <div className="absolute inset-0 overflow-hidden rounded-[6px] bg-cream p-3 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)] [backface-visibility:hidden]">
            <Placeholder tone="blush" label="Santorini, Greece" src="/images/free/santorini-greece.webp" alt="Blue domed church above the sea in Oia, Santorini" position="center 45%" sizes="(max-width: 768px) 92vw, 640px" priority className="h-full w-full rounded-[3px]" />
            <div className="pointer-events-none absolute inset-3 rounded-[3px] bg-gradient-to-t from-forest/70 via-transparent to-forest/30" />
            <div className="pointer-events-none absolute inset-3 flex flex-col justify-between p-5 text-cream">
              <span className="label">Greetings from</span>
              <span className="display text-[clamp(2.5rem,6vw,5.5rem)] italic leading-[0.85]">everywhere</span>
            </div>
            <motion.div
              className="pointer-events-none absolute inset-0 opacity-50 mix-blend-soft-light"
              style={{ background: glareBg }}
            />
          </div>
          {/* BACK */}
          <div className="absolute inset-0 flex rounded-[6px] bg-cream p-5 text-forest shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)] [backface-visibility:hidden] [transform:rotateY(180deg)] md:p-7">
            <div className="flex w-[58%] flex-col justify-between border-r border-forest/20 pr-5">
              <span className="label text-forest/60">Dear world,</span>
              <p data-write className="font-script text-[clamp(1.6rem,3.2vw,2.8rem)] leading-[1.05]">
                Imagine the stories we can write on it.
              </p>
              <span className="font-script text-2xl text-forest/70">Poste &amp; Co</span>
            </div>
            <div className="flex flex-1 flex-col justify-end pl-5">
              <div className="label space-y-3 text-forest/70">
                <p>Your brand</p>
                <p>Its story</p>
                <p>The world</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current!;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const card = root.querySelector<HTMLElement>("[data-card]")!;
      const write = root.querySelector<HTMLElement>("[data-write]")!;

      let split: SplitText | undefined;
      const cleanupLoaded = onSiteLoaded(() => {
        document.fonts.ready.then(() => {
          gsap.set("[data-hero-hidden]", { visibility: "visible" });
          if (reduced) return;
          split = SplitText.create("[data-hero-title]", { type: "words,lines", mask: "lines", linesClass: "split-line" });
          const tl = gsap.timeline();
          tl.from(split.words, { yPercent: 115, rotate: 3, duration: 1.6, stagger: 0.04, ease: "expo.out" })
            .from("[data-hero-fade]", { opacity: 0, y: 20, duration: 1, stagger: 0.1, ease: "power3.out" }, 0.5)
            .from(card, { yPercent: 30, rotateZ: -8, opacity: 0, duration: 1.8, ease: "expo.out" }, 0.2);
        });
      });

      if (reduced) return cleanupLoaded;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root, start: "top top", end: "+=130%", pin: true, scrub: 1 },
        });
        tl.to(card, { rotateY: 180, rotateZ: -4, scale: 1.08, ease: "power2.inOut", duration: 1 })
          .fromTo(write, { clipPath: "inset(-20% 100% -40% -5%)" }, { clipPath: "inset(-20% -5% -40% -5%)", ease: "none", duration: 0.6 }, 0.55)
          .to("[data-hero-title]", { yPercent: -25, opacity: 0.15, ease: "none", duration: 1 }, 0)
          .to("[data-scroll-cue]", { opacity: 0, duration: 0.2 }, 0)
          .to("[data-desk]", { y: (i: number) => -140 - i * 70, rotate: (i: number) => (i % 2 ? 6 : -6), ease: "none", duration: 1 }, 0);
      });
      mm.add("(max-width: 767px)", () => {
        gsap.to(card, {
          rotateY: 180,
          ease: "power2.inOut",
          scrollTrigger: { trigger: card, start: "top 60%", end: "bottom 20%", scrub: 1 },
        });
      });

      return () => {
        cleanupLoaded();
        split?.revert();
        mm.revert();
      };
    },
    { scope: ref },
  );

  return (
    <section id="top"
      ref={ref}
      data-theme="dark"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-forest px-gutter pb-10 pt-28 text-cream"
    >
      <div className="grid flex-1 grid-cols-12 items-center gap-y-12 md:gap-x-8">
        <div className="col-span-12 lg:col-span-6" data-hero-hidden style={{ visibility: "hidden" }}>
          <p data-hero-fade className="label mb-8 text-sage">
            Brand, content &amp; design studio · Mumbai, est. 2018
          </p>
          <h1 data-hero-title className="display h-hero">
            The world before us is a <em className="text-blush">postcard</em>
          </h1>
          <p data-hero-fade className="mt-8 max-w-sm text-cream/70">
            Imagine the stories we can write on it. We help brands work out their story, then tell it.
          </p>
        </div>
        <div className="relative col-span-12 lg:col-span-6" data-hero-hidden style={{ visibility: "hidden" }}>
          <div className="mx-auto w-[92%] max-w-[560px] lg:max-w-[640px]">
            <Postcard />
          </div>
        </div>
      </div>
      <Desk bounds={ref} />
      <div data-scroll-cue className="relative z-10 mt-10 flex items-center gap-4 text-cream/60">
        <span className="relative block h-12 w-px overflow-hidden bg-cream/20">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2s_cubic-bezier(0.76,0,0.24,1)_infinite] bg-cream" />
        </span>
        <span className="label">Scroll to read</span>
        <span className="label hidden text-cream/40 lg:inline">· Or pick up a postcard</span>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}
