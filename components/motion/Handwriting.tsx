"use client";

import { useRef, type ElementType } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  duration?: number;
  /** scrub with scroll instead of playing once */
  scrub?: boolean;
  immediate?: boolean;
};

/** Script text "written" left to right with a soft clip-path wipe. */
export function Handwriting({ text, as: Tag = "span", className = "", delay = 0, duration, scrub = false, immediate = false }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        el,
        { clipPath: "inset(-20% 100% -40% -5%)" },
        {
          clipPath: "inset(-20% -5% -40% -5%)",
          duration: duration ?? Math.max(1.2, text.length * 0.06),
          delay,
          ease: scrub ? "none" : "power1.inOut",
          scrollTrigger: immediate
            ? undefined
            : scrub
              ? { trigger: el, start: "top 85%", end: "top 45%", scrub: 0.6 }
              : { trigger: el, start: "top 88%", toggleActions: "play none none none" },
        },
      );
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={`font-script inline-block ${className}`}>
      {text}
    </Tag>
  );
}
