"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useState } from "react";
import { moreWork } from "@/content/work";
import { Placeholder, type Tone } from "@/components/motion/Placeholder";

const tones: Tone[] = ["sage", "blush", "forest", "sand"];

export function MoreWork() {
  const [hover, setHover] = useState<number | null>(null);
  const y = useMotionValue(0);
  const sy = useSpring(y, { stiffness: 200, damping: 25 });

  return (
    <section className="relative bg-cream px-gutter pb-[clamp(5rem,12vw,10rem)] text-forest">
      <div className="grid grid-cols-12 gap-6">
        <p className="label col-span-12 pb-6 text-forest/60 md:col-span-3">(More of our work)</p>
        <ul
          className="relative col-span-12 md:col-span-9"
          onPointerMove={(e) => y.set(e.clientY - e.currentTarget.getBoundingClientRect().top)}
          onPointerLeave={() => setHover(null)}
        >
          {moreWork.map((w, i) => (
            <li
              key={w.client}
              onPointerEnter={() => setHover(i)}
              className="flex items-baseline justify-between gap-4 border-t border-forest/15 py-4 last:border-b"
            >
              <span
                className={`display text-[clamp(1.5rem,2.6vw,2.4rem)] transition-all duration-500 ${
                  hover !== null && hover !== i ? "opacity-30" : ""
                } ${hover === i ? "translate-x-3 italic" : ""}`}
              >
                {w.client}
              </span>
              <span className="label text-right text-forest/55">{w.work}</span>
            </li>
          ))}
          <motion.div aria-hidden className="pointer-events-none absolute right-[22%] top-0 hidden md:block" style={{ y: sy }}>
            <AnimatePresence>
              {hover !== null && (
                <motion.div
                  key={hover}
                  className="-translate-y-1/2"
                  initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1, rotate: hover % 2 ? 4 : -4 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 220, damping: 22 }}
                >
                  <Placeholder tone={tones[hover % tones.length]} label={moreWork[hover].client} src={moreWork[hover].image} alt={`${moreWork[hover].client}: ${moreWork[hover].work}`} sizes="160px" className="h-40 w-32" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </ul>
      </div>
    </section>
  );
}
