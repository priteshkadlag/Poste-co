"use client";

import { useId, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Props = {
  top?: string;
  bottom?: string;
  center?: string;
  className?: string;
  /** draw the ring + franking lines in when scrolled into view */
  draw?: boolean;
  waves?: boolean;
};

/** Decorative circular date stamp with wavy cancellation lines. Not the logo. */
export function Postmark({
  top = "Mumbai",
  bottom = "Est. 2018",
  center = "·",
  className = "",
  draw = true,
  waves = true,
}: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const id = `pm${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useGSAP(
    () => {
      if (!draw || !ref.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top 85%", toggleActions: "play none none none" },
      });
      tl.from(ref.current.querySelectorAll("[data-draw]"), {
        drawSVG: 0,
        duration: 1.4,
        stagger: 0.08,
        ease: "power2.inOut",
      }).from(
        ref.current.querySelectorAll("[data-fade]"),
        { opacity: 0, duration: 0.8, ease: "power1.out" },
        "-=0.8",
      );
    },
    { scope: ref },
  );

  return (
    <svg ref={ref} viewBox="0 0 260 120" className={className} aria-hidden fill="none" stroke="currentColor">
      <defs>
        <path id={`${id}-top`} d="M 22 60 A 38 38 0 0 1 98 60" />
        <path id={`${id}-bot`} d="M 16 60 A 44 44 0 0 0 104 60" />
      </defs>
      <circle data-draw cx="60" cy="60" r="52" strokeWidth="1.2" />
      <circle data-draw cx="60" cy="60" r="34" strokeWidth="0.8" />
      <g data-fade fill="currentColor" stroke="none" className="font-sans" style={{ fontSize: 9, letterSpacing: "0.3em" }}>
        <text textAnchor="middle">
          <textPath href={`#${id}-top`} startOffset="50%">{top.toUpperCase()}</textPath>
        </text>
        <text textAnchor="middle" dy="8">
          <textPath href={`#${id}-bot`} startOffset="50%">{bottom.toUpperCase()}</textPath>
        </text>
        <text x="60" y="64" textAnchor="middle" style={{ fontSize: 11, letterSpacing: "0.1em" }}>{center}</text>
      </g>
      {waves &&
        [36, 50, 64, 78].map((y) => (
          <path
            key={y}
            data-draw
            strokeWidth="1"
            d={`M 118 ${y} q 9 -7 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0`}
          />
        ))}
    </svg>
  );
}
