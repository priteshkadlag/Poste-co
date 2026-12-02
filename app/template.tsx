"use client";

import { Logo } from "@/components/brand/Logo";
import { ScrollReset } from "@/components/layout/ScrollReset";
import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Route transition: a sand panel carrying a postmark wipes away to reveal the page. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollReset />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[150] flex items-center justify-center bg-sand text-forest motion-reduce:hidden"
        initial={{ clipPath: "inset(0 0 0% 0)" }}
        animate={{ clipPath: "inset(0 0 100% 0)" }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
      >
        <motion.span
          className="flex"
          initial={{ opacity: 1, scale: 1, rotate: -8 }}
          animate={{ opacity: 0, scale: 0.9, rotate: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Logo variant="seal" decorative className="h-28" />
        </motion.span>
      </motion.div>
      {children}
    </>
  );
}
