"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Image settles from a slight zoom to rest as it scrolls through the viewport. */
export function Parallax({ children, className = "", amount = 0.14 }: { children: ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const inner = ref.current!.firstElementChild as HTMLElement;
      gsap.fromTo(
        inner,
        { scale: 1 + amount, yPercent: -amount * 30 },
        { scale: 1, yPercent: amount * 30, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } },
      );
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div className="will-change-transform">{children}</div>
    </div>
  );
}
