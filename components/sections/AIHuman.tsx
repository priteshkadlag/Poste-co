"use client";

import Image from "next/image";
import { motion, useMotionValue, useTransform, animate } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

/** Backdrops: JSF villa doors for AI, hand drawn brand motifs for people. Both are our own work. */
const AI_IMG = "/images/work/jsf-industries/jsf-industries-villa-doors.webp";
const PEOPLE_IMG = "/images/work/pegara/pegara-brand-book-3.webp";

const AI_TEXT = "Research, brand personas and faster edits.";

function Typer({ start }: { start: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(AI_TEXT.length);
    let i = 0;
    const id = setInterval(() => {
      i++;
      setN(i);
      if (i >= AI_TEXT.length) clearInterval(id);
    }, 45);
    return () => clearInterval(id);
  }, [start]);
  return (
    <span>
      <span className="sr-only">{AI_TEXT}</span>
      <span aria-hidden>
        {AI_TEXT.slice(0, n)}
        <span className="ml-0.5 inline-block w-[0.55em] animate-pulse bg-cream/80">&nbsp;</span>
      </span>
    </span>
  );
}

/** Split screen: AI (typed) vs People (handwritten). Drag the divider to compare. */
export function AIHuman() {
  const wrap = useRef<HTMLDivElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  const inViewSplit = useInView(wrap, { once: true, margin: "-20% 0px" });
  const inViewStack = useInView(stack, { once: true, margin: "-15% 0px" });
  const x = useMotionValue(0);
  const [w, setW] = useState(0);

  useEffect(() => {
    const measure = () => {
      const width = wrap.current?.offsetWidth ?? 0;
      setW(width);
      x.set(width / 2);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [x]);

  const clip = useTransform(x, (v) => `inset(0 ${Math.max(0, w - v)}px 0 0)`);

  const nudge = (d: number) => animate(x, Math.min(w, Math.max(0, x.get() + d)), { type: "spring", stiffness: 200, damping: 25 });

  return (
    <section id="ai" className="bg-cream px-gutter py-[clamp(5rem,12vw,10rem)] text-forest">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <h2 className="display h-xl">
          AI with a <em>human hand</em>
        </h2>
        <p className="label hidden text-forest/60 md:block">Drag the line ↔</p>
      </div>
      {/* phones: the two sides stacked */}
      <div ref={stack} className="space-y-3 md:hidden">
        <div data-theme="dark" className="relative overflow-hidden bg-forest p-7 text-cream">
          <Image src={AI_IMG} alt="" fill sizes="100vw" className="object-cover opacity-15 grayscale" />
          <span className="label relative text-sage">AI</span>
          <p className="relative mt-6 min-h-[4.5rem] font-mono text-base leading-relaxed text-cream/90">
            <span className="text-blush">&gt; </span>
            {inViewStack && <Typer start />}
          </p>
        </div>
        <div className="relative overflow-hidden bg-sand p-7">
          <Image src={PEOPLE_IMG} alt="" fill sizes="100vw" className="object-cover opacity-30 mix-blend-multiply" />
          <span className="label relative text-forest/60">People</span>
          <p className={`relative mt-6 font-script text-[2.1rem] leading-[1.1] transition-[clip-path] duration-[2.5s] ease-in-out ${inViewStack ? "[clip-path:inset(-20%_-5%_-20%_-5%)]" : "[clip-path:inset(-20%_100%_-20%_-5%)]"}`}>
            Every idea, word and design is chosen and finished by hand.
          </p>
        </div>
      </div>

      <div ref={wrap} className="relative hidden h-[min(70vh,560px)] select-none overflow-hidden md:block">
        {/* People (base layer) */}
        <div className="absolute inset-0 flex flex-col justify-between bg-sand p-8 md:p-14">
          <Image src={PEOPLE_IMG} alt="" fill sizes="100vw" className="object-cover object-center opacity-35 mix-blend-multiply" />
          <div className="relative flex justify-end">
            <span className="label text-forest/60">People</span>
          </div>
          <p className={`relative ml-auto max-w-[44%] text-right font-script text-[clamp(1.8rem,3.6vw,3.8rem)] leading-[1.1] transition-[clip-path] duration-[2.5s] ease-in-out ${inViewSplit ? "[clip-path:inset(-20%_-5%_-20%_-5%)]" : "[clip-path:inset(-20%_100%_-20%_-5%)]"}`}>
            Every idea, word and design is chosen and finished by hand.
          </p>
        </div>
        {/* AI (clipped top layer) */}
        <motion.div data-theme="dark" className="absolute inset-0 flex flex-col justify-between bg-forest p-8 text-cream md:p-14" style={{ clipPath: clip }}>
          <Image src={AI_IMG} alt="" fill sizes="100vw" className="object-cover opacity-20 grayscale" />
          <span className="label relative text-sage">AI</span>
          <p className="relative max-w-[44%] font-mono text-[clamp(1rem,1.8vw,1.5rem)] leading-relaxed text-cream/90">
            <span className="text-blush">&gt; </span>
            <Typer start={inViewSplit} />
          </p>
        </motion.div>
        {/* divider */}
        <motion.div
          drag="x"
          dragConstraints={wrap}
          dragElastic={0}
          dragMomentum={false}
          style={{ x }}
          className="absolute inset-y-0 left-0 z-10 -ml-6 flex w-12 cursor-ew-resize justify-center"
          data-cursor="Drag"
          role="slider"
          aria-label="Compare AI and people"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={w ? Math.round((x.get() / w) * 100) : 50}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") nudge(-w * 0.05);
            if (e.key === "ArrowRight") nudge(w * 0.05);
          }}
        >
          <span className="h-full w-px bg-blush" />
          <span className="absolute top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-blush text-forest">
            ↔
          </span>
        </motion.div>
      </div>
    </section>
  );
}
