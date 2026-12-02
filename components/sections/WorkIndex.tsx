"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { projects } from "@/content/work";
import { FlipCard } from "@/components/postcard/FlipCard";

const FILTERS = ["All", "India", "Dubai"] as const;

export function WorkIndex() {
  const [f, setF] = useState<(typeof FILTERS)[number]>("All");
  const list = useMemo(() => projects.filter((p) => f === "All" || p.location.includes(f)), [f]);

  return (
    <>
      <div className="mb-14 flex flex-wrap gap-2" role="group" aria-label="Filter by location">
        {FILTERS.map((x) => (
          <button
            key={x}
            onClick={() => setF(x)}
            aria-pressed={f === x}
            className="relative rounded-full border border-forest/25 px-5 py-2 text-sm"
          >
            {f === x && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-forest" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
            <span className={`relative ${f === x ? "text-cream" : ""}`}>{x}</span>
          </button>
        ))}
      </div>
      <motion.ul layout className="grid gap-x-10 gap-y-16 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={projects.indexOf(p) % 2 ? "md:mt-24" : ""}
            >
              <FlipCard p={p} index={projects.indexOf(p)} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
