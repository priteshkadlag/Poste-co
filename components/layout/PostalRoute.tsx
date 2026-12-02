"use client";

import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { useLenis } from "@/lib/lenis";

export type Stop = { id: string; label: string };

/**
 * Wayfinding as a postal route: each section is a stop on a dashed line,
 * and a stamp travels along it with scroll. Click a stop to jump there.
 */
export function PostalRoute({ stops }: { stops: Stop[] }) {
  const lenis = useLenis();
  const { scrollYProgress, scrollY } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const top = useTransform(progress, (v) => `${v * 100}%`);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState<number | null>(null);

  const update = () => {
    const mid = window.innerHeight * 0.45;
    let idx = 0;
    stops.forEach((s, i) => {
      const el = document.getElementById(s.id);
      if (el && el.getBoundingClientRect().top <= mid) idx = i;
    });
    setActive(idx);
    setVisible(window.scrollY > window.innerHeight * 0.6);
  };
  useMotionValueEvent(scrollY, "change", update);
  useEffect(update, []); // eslint-disable-line react-hooks/exhaustive-deps

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { duration: 1.6 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      aria-label="Sections"
      className="fixed left-[calc(var(--gutter)*0.35)] top-1/2 z-[60] hidden -translate-y-1/2 text-cream mix-blend-difference xl:block"
      initial={false}
      animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : -20 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{ pointerEvents: visible ? "auto" : "none" }}
    >
      <div className="relative h-[52vh] w-6">
        <span aria-hidden className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[repeating-linear-gradient(to_bottom,currentColor_0_4px,transparent_4px_9px)] opacity-40" />
        <ol className="absolute inset-0">
          {stops.map((s, i) => (
            <li key={s.id} className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ top: `${(i / (stops.length - 1)) * 100}%` }}>
              <button
                onClick={() => go(s.id)}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                aria-current={active === i ? "step" : undefined}
                aria-label={`Go to ${s.label}`}
                className="group relative flex h-5 w-5 items-center justify-center"
                data-cursor=""
              >
                <span className={`block rounded-full bg-current transition-all duration-500 ${active === i ? "h-2 w-2" : "h-1 w-1 opacity-60"}`} />
                <span
                  className={`label pointer-events-none absolute left-7 whitespace-nowrap text-[0.65rem] transition-all duration-500 ${
                    hover === i ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")} · {s.label}
                </span>
              </button>
            </li>
          ))}
        </ol>
        <motion.span aria-hidden className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ top }}>
          <Logo variant="stamp" decorative className="h-7 -rotate-6" />
        </motion.span>
      </div>
    </motion.nav>
  );
}
