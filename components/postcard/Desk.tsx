"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useEffect, useRef, useState, type RefObject } from "react";
import { projects } from "@/content/work";
import { onSiteLoaded } from "@/components/layout/Preloader";
import { playPaper } from "@/lib/sound";

/** Where each loose postcard lands on the hero "desk" (desktop only). */
const SPOTS = [
  { slug: "imc-ladies-wing", pos: "left-[41%] top-[11%]", w: "w-[9.5vw] max-w-40", rotate: -9 },
  { slug: "sokka-design-studio", pos: "right-[3%] top-[13%]", w: "w-[10vw] max-w-44", rotate: 8 },
  { slug: "sharrp-summit", pos: "left-[30%] bottom-[2%]", w: "w-[9vw] max-w-36", rotate: 6 },
  { slug: "sterhagen-carysil", pos: "left-[43%] bottom-[4%]", w: "w-[10vw] max-w-44", rotate: -5 },
];

/**
 * Real client postcards scattered around the hero. Dealt in after the preloader,
 * draggable (throw them around), click or Enter to open the case study.
 * Layers: [data-desk] = GSAP scroll drift (set up in Hero) · deal = Motion · drag = Motion.
 */
export function Desk({ bounds }: { bounds: RefObject<HTMLElement | null> }) {
  const router = useRouter();
  const [dealt, setDealt] = useState(false);
  const [top, setTop] = useState<string | null>(null);
  // a drag should never count as a click
  const dragging = useRef(false);
  const lastDragEnd = useRef(0);

  useEffect(() => onSiteLoaded(() => setTimeout(() => setDealt(true), 650)), []);

  return (
    <div className="pointer-events-none absolute inset-0 z-20 hidden lg:block" aria-label="Postcards from our work">
      {SPOTS.map((s, i) => {
        const p = projects.find((x) => x.slug === s.slug);
        if (!p?.cover) return null;
        const open = () => {
          if (dragging.current || Date.now() - lastDragEnd.current < 300) return;
          router.push(`/work/${p.slug}`);
        };
        return (
          <div key={s.slug} data-desk className={`absolute ${s.pos} ${s.w}`} style={{ zIndex: top === s.slug ? 5 : 1 }}>
            <motion.div
              initial={{ y: "-120vh", rotate: s.rotate * 4, opacity: 0 }}
              animate={dealt ? { y: 0, rotate: s.rotate, opacity: 1 } : undefined}
              transition={{ type: "spring", stiffness: 70, damping: 14, mass: 1, delay: i * 0.12 }}
              onAnimationComplete={() => dealt && playPaper(0.12)}
            >
              <motion.div
                drag
                dragConstraints={bounds}
                dragElastic={0.15}
                dragTransition={{ power: 0.35, timeConstant: 260 }}
                whileHover={{ scale: 1.05, rotate: -s.rotate * 0.4 }}
                whileDrag={{ scale: 1.1, rotate: 0, cursor: "grabbing" }}
                onDragStart={() => {
                  dragging.current = true;
                  setTop(s.slug);
                  playPaper(0.22);
                }}
                onDragEnd={() => {
                  lastDragEnd.current = Date.now();
                  setTimeout(() => (dragging.current = false), 0);
                  playPaper(0.1);
                }}
                onTap={open}
                onKeyDown={(e) => e.key === "Enter" && open()}
                role="link"
                tabIndex={0}
                aria-label={`Open case study: ${p.client}`}
                data-cursor="Drag"
                className="pointer-events-auto cursor-grab touch-none bg-cream p-[6%] pb-[4%] text-forest shadow-[0_25px_50px_-18px_rgba(0,0,0,0.6)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                  <Image
                    src={p.cover.src}
                    alt=""
                    fill
                    sizes="12vw"
                    draggable={false}
                    className={p.cover.fit === "contain" ? "object-contain" : "object-cover"}
                    style={{ objectPosition: p.cover.position ?? "center" }}
                  />
                </div>
                <p className="text-balance pt-[6%] text-center font-script text-[clamp(1rem,1.3vw,1.35rem)] leading-none">{p.client}</p>
              </motion.div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
