"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/**
 * Forest dot that grows into a blush disc with a label.
 * Mark elements with data-cursor="View" | "Drag" | "Read" | "" (empty = grow only).
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [onDark, setOnDark] = useState(false);
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const x = useSpring(mx, { stiffness: 500, damping: 40, mass: 0.3 });
  const y = useSpring(my, { stiffness: 500, damping: 40, mass: 0.3 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const move = (e: PointerEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      const t = e.target as HTMLElement | null;
      const hit = t?.closest<HTMLElement>("[data-cursor], a, button, input, textarea, select, label");
      if (!hit) setLabel(null);
      else setLabel(hit.dataset.cursor ?? "");
      setOnDark(Boolean(t?.closest("[data-theme='dark']")));
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [mx, my]);

  if (!enabled) return null;
  const active = label !== null;
  const big = Boolean(label);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100]"
      style={{ x, y }}
    >
      <motion.div
        className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
        animate={{
          width: big ? 88 : active ? 34 : 9,
          height: big ? 88 : active ? 34 : 9,
          backgroundColor: big ? "#E8A78F" : active ? "rgba(232,167,143,0.35)" : onDark ? "#FFFAF4" : "#173F37",
        }}
        transition={{ type: "spring", stiffness: 350, damping: 28 }}
      >
        <AnimatePresence>
          {big && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="label text-[0.6rem] tracking-[0.25em] text-forest"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
