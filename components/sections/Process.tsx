"use client";

import Image from "next/image";
import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { process } from "@/content/site";

/**
 * Five steps as a zig-zag timeline. Each step pairs its words with a picture from our own work,
 * alternating sides. A line draws down the centre as the section scrolls past; nothing is pinned.
 */
const PICS = [
  { src: "/images/work/imc-ladies-wing/imc-ladies-wing-exhibition-2025.webp", alt: "The team at the IMC Ladies' Wing exhibition" },
  { src: "/images/work/pegara/pegara-brand-book-2.webp", alt: "Pegara brand book colour palette page" },
  { src: "/images/work/pegara/pegara-gara-embroidery-detail.webp", alt: "Close look at hand embroidered Pegara Gara" },
  { src: "/images/work/jsf-industries/jsf-industries-logo-colourways.webp", alt: "JSF Industries logo tested in four colourways" },
  { src: "/images/work/jsf-industries/jsf-industries-website-mobile.webp", alt: "The live JSF Industries website on mobile" },
];

export function Process() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 70%"] });
  const line = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  const last = process.length - 1;

  return (
    <section ref={ref} id="process" className="relative overflow-hidden bg-cream px-gutter py-[clamp(5rem,11vw,9rem)] text-forest">
      <div className="mb-[clamp(3rem,7vw,6rem)] text-center">
        <p className="label mb-5 text-forest/60">(How we work)</p>
        <h2 className="display h-lg">
          Five steps, <em className="text-blush">one</em> delivery
        </h2>
        <p className="mx-auto mt-5 max-w-md text-ink/70">A clear path from first conversation to work that is ready for the world.</p>
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* centre line: faint track plus the drawn part */}
        <span aria-hidden className="absolute bottom-0 left-5 top-0 w-px bg-forest/12 md:left-1/2" />
        <motion.span
          aria-hidden
          className="absolute left-5 top-0 h-full w-px origin-top bg-blush md:left-1/2"
          style={{ scaleY: line }}
        />

        <ol className="space-y-[clamp(3.5rem,8vw,7rem)]">
          {process.map((p, i) => {
            const flip = i % 2 === 1;
            const end = i === last;
            return (
              <li key={p.step} className="relative grid items-center gap-8 pl-14 md:grid-cols-2 md:gap-[clamp(3rem,8vw,7rem)] md:pl-0">
                {/* node on the line */}
                <motion.span
                  aria-hidden
                  className={`absolute left-5 top-8 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border text-xs md:left-1/2 md:top-1/2 md:-translate-y-1/2 ${
                    end ? "border-forest bg-forest text-cream" : "border-blush bg-cream text-forest"
                  }`}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                >
                  {p.n}
                </motion.span>

                {/* words */}
                <motion.div
                  className={flip ? "md:order-2" : "md:text-right"}
                  initial={{ opacity: 0, x: flip ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-25% 0px" }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="label text-blush">Step {p.n}</p>
                  <h3 className="display mt-2 text-[clamp(3rem,6.5vw,6rem)] italic leading-[0.9]">
                    {p.step}
                    {end && <span className="text-blush">.</span>}
                  </h3>
                  <p className={`mt-4 max-w-sm text-[1.05rem] leading-relaxed text-ink/75 ${flip ? "" : "md:ml-auto"}`}>{p.line}</p>
                </motion.div>

                {/* picture */}
                <motion.figure
                  className={`group relative ${flip ? "md:order-1" : ""}`}
                  initial={{ opacity: 0, y: 60, rotate: flip ? -4 : 4 }}
                  whileInView={{ opacity: 1, y: 0, rotate: flip ? -1.5 : 1.5 }}
                  viewport={{ once: true, margin: "-20% 0px" }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand shadow-[0_30px_60px_-35px_rgba(23,63,55,0.55)]">
                    <Image
                      src={PICS[i].src}
                      alt={PICS[i].alt}
                      fill
                      sizes="(max-width: 768px) 85vw, 520px"
                      className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-105"
                    />
                  </div>
                  <span
                    aria-hidden
                    className={`display pointer-events-none absolute -bottom-8 text-[clamp(5rem,10vw,9rem)] italic leading-none text-forest/[0.07] ${flip ? "-left-4" : "-right-4"}`}
                  >
                    {p.n}
                  </span>
                </motion.figure>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
