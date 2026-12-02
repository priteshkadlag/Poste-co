"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  /** start immediately instead of on scroll */
  immediate?: boolean;
  by?: "lines" | "words";
};

/** Masked line-by-line reveal using GSAP SplitText. */
export function RevealText({ as: Tag = "h2", children, className = "", delay = 0, immediate = false, by = "lines" }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.from(el, { opacity: 0, duration: 0.6 });
        return;
      }
      let split: SplitText | undefined;
      document.fonts.ready.then(() => {
        split = SplitText.create(el, {
          type: by === "lines" ? "lines" : "words,lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(by === "lines" ? self.lines : self.words, {
              yPercent: 110,
              rotate: 2,
              duration: 1.3,
              stagger: by === "lines" ? 0.09 : 0.04,
              delay,
              ease: "expo.out",
              scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%", toggleActions: "play none none none" },
            });
          },
        });
        gsap.set(el, { visibility: "visible" });
      });
      return () => split?.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={`${className} [visibility:hidden] motion-reduce:[visibility:visible]`}>
      {children}
    </Tag>
  );
}
