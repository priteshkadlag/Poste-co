"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useVelocity, useTransform } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { services } from "@/content/site";
import { Placeholder, type Tone } from "@/components/motion/Placeholder";
import { RevealText } from "@/components/motion/RevealText";

const tones: Tone[] = ["forest", "blush", "sage", "forest", "blush", "sage"];

/** Optional second line under a service, linking to a case study. */
function More({ s }: { s: (typeof services)[number] }) {
  const more = "more" in s ? s.more : undefined;
  if (!more) return null;
  return (
    <Link href={more.href} className="mt-3 block w-fit border-b border-forest/30 pb-0.5 text-sm text-forest hover:border-forest" data-cursor="View">
      {more.text} →
    </Link>
  );
}

export function Services() {
  const [active, setActive] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(0);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 180, damping: 22, mass: 0.6 });
  const vx = useVelocity(sx);
  const rotate = useTransform(vx, [-2000, 2000], [-12, 12], { clamp: true });

  return (
    <section id="services" className="relative bg-sand px-gutter py-[clamp(5rem,12vw,10rem)] text-forest">
      <div className="mb-14 grid grid-cols-12 gap-6">
        <p className="label col-span-12 text-forest/60 md:col-span-3">(What we do)</p>
        <RevealText className="display h-xl col-span-12 md:col-span-9">
          Six ways we <em>write</em> your story
        </RevealText>
      </div>

      {/* Desktop: hover list with floating preview */}
      <ul
        className="hidden md:block"
        onPointerMove={(e) => {
          x.set(e.clientX);
          y.set(e.clientY);
        }}
        onPointerLeave={() => setActive(null)}
      >
        {services.map((s, i) => (
          <li
            key={s.title}
            onPointerEnter={() => setActive(i)}
            className="group grid grid-cols-12 items-baseline gap-6 border-t border-forest/20 py-7 last:border-b"
            data-cursor=""
          >
            <span className="label col-span-1 text-forest/50">0{i + 1}</span>
            <h3
              className={`display col-span-6 text-[clamp(2.5rem,5vw,5rem)] transition-all duration-700 ease-[var(--ease-expo)] ${
                active !== null && active !== i ? "opacity-30" : ""
              } ${active === i ? "translate-x-8 italic" : ""}`}
            >
              {s.title}
            </h3>
            <p
              className={`col-span-4 col-start-9 max-w-xs text-sm text-ink/70 transition-opacity duration-500 ${
                active !== null && active !== i ? "opacity-30" : ""
              }`}
            >
              {s.line}
              <More s={s} />
            </p>
          </li>
        ))}
      </ul>

      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-30 hidden md:block"
        style={{ x: sx, y: sy, rotate }}
      >
        <AnimatePresence>
          {active !== null && (
            <motion.div
              key="preview"
              className="-translate-x-1/2 -translate-y-1/2"
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.4, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
            >
              <div className="stamp bg-cream transition-[width] duration-500 ease-[var(--ease-expo)]" style={{ height: 320, width: Math.round(320 * services[active].aspect) }}>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={active}
                    className="h-full w-full"
                    initial={{ clipPath: "inset(100% 0 0 0)" }}
                    animate={{ clipPath: "inset(0% 0 0 0)" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Placeholder tone={tones[active]} label={services[active].title} src={services[active].image} alt={services[active].title} sizes="320px" className="h-full w-full" />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Mobile: accordion */}
      <ul className="md:hidden">
        {services.map((s, i) => (
          <motion.li layout key={s.title} className="border-t border-forest/20 last:border-b">
            <button
              className="flex w-full items-baseline justify-between gap-4 py-6 text-left"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span className="display text-4xl">{s.title}</span>
              <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-2xl text-blush" aria-hidden>
                +
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 text-ink/75">
                    <p>{s.line}</p>
                    <More s={s} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>
        ))}
      </ul>
      <p className="label mt-10 text-forest/60">Also: photoshoots &amp; creative direction · design thinking &amp; service design</p>
    </section>
  );
}
