"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useState } from "react";
import type { Project } from "@/content/work";
import { Placeholder } from "@/components/motion/Placeholder";
import { Postmark } from "./Postmark";
import { playPaper } from "@/lib/sound";

/** Project postcard. Hover or focus flips it to show the handwritten back. */
export function FlipCard({ p, index, className = "" }: { p: Project; index: number; className?: string }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <Link
      href={`/work/${p.slug}`}
      className={`group block [perspective:1400px] ${className}`}
      onMouseEnter={() => {
        setFlipped(true);
        playPaper(0.12);
      }}
      onMouseLeave={() => setFlipped(false)}
      onFocus={() => setFlipped(true)}
      onBlur={() => setFlipped(false)}
      data-cursor="View"
      aria-label={`${p.client}: ${p.discipline}. ${p.summary}`}
    >
      <motion.div
        className="relative aspect-[4/5] w-full [transform-style:preserve-3d] md:aspect-[5/4]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 90, damping: 16, mass: 0.9 }}
      >
        {/* front */}
        <div className="absolute inset-0 flex flex-col bg-cream p-3 text-forest shadow-[0_30px_60px_-30px_rgba(23,63,55,0.45)] [backface-visibility:hidden]">
          <div className="relative flex-1 overflow-hidden">
            <Placeholder tone={p.tone} label={p.client} src={p.cover?.src} alt={p.cover?.alt} fit={p.cover?.fit} position={p.cover?.position} sizes="(max-width: 768px) 100vw, 46vw" className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-105" />
            <div className="stamp absolute right-3 top-3 flex h-[4.5rem] w-16 flex-col items-center justify-center bg-cream text-forest">
              <span className="label text-[0.625rem] tracking-[0.15em]">{p.location === "Dubai & India" ? "UAE·IN" : p.location === "Dubai" ? "UAE" : "India"}</span>
              <span className="display text-xl italic">{String(index + 1).padStart(2, "0")}</span>
            </div>
          </div>
          <div className="flex items-end justify-between gap-4 px-1 pt-4">
            <div>
              <p className="label mb-2 text-forest/55">{p.discipline}</p>
              <h3 className="display text-[clamp(1.8rem,2.6vw,2.6rem)] leading-none">{p.client}</h3>
            </div>
            <div className="text-right">
              <p className="display text-[clamp(1.8rem,2.6vw,2.6rem)] italic leading-none text-blush">{p.stat.value}</p>
              <p className="label mt-1 text-[0.625rem] text-forest/60">{p.stat.label}</p>
            </div>
          </div>
        </div>
        {/* back */}
        <div className="lined absolute inset-0 flex flex-col justify-between bg-cream p-6 text-forest shadow-[0_30px_60px_-30px_rgba(23,63,55,0.45)] [backface-visibility:hidden] [transform:rotateY(180deg)] md:p-8">
          <div className="flex items-start justify-between">
            <Postmark className="w-36 text-forest/45" draw={false} top={p.location} bottom={p.year ?? "Poste & Co"} />
            <span className="label text-forest/50">No. {String(index + 1).padStart(2, "0")}</span>
          </div>
          <p className="font-script text-[clamp(2.2rem,3.6vw,3.6rem)] leading-[1.05]">
            {p.note[0]}
            <br />
            {p.note[1]}
          </p>
          <div className="flex items-end justify-between border-t border-forest/20 pt-4">
            <p className="max-w-[80%] text-sm text-ink/70">{p.summary}</p>
            <span className="label text-blush">Read →</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
