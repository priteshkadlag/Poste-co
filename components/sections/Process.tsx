"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { process } from "@/content/site";
import { Logo } from "@/components/brand/Logo";
import { playStamp } from "@/lib/sound";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

/** Each step is a postage stamp stuck onto one envelope. */
const STAMPS = [
  { bg: "bg-forest", fg: "text-cream", right: 4, top: 7, rotate: 4 },
  { bg: "bg-blush", fg: "text-forest", right: 17.5, top: 9, rotate: -5 },
  { bg: "bg-sage", fg: "text-forest", right: 31, top: 6, rotate: 3 },
  { bg: "bg-[#d9c6a5]", fg: "text-forest", right: 44.5, top: 10, rotate: -3 },
  { bg: "bg-forest-deep", fg: "text-cream", right: 58, top: 7, rotate: 6 },
];

function Cancellation({ i }: { i: number }) {
  // round postmark ring with wavy franking lines, struck over the stamp's corner
  return (
    <svg
      data-mark={i}
      viewBox="0 0 120 60"
      aria-hidden
      className="pointer-events-none absolute -bottom-[22%] -left-[38%] w-[95%] text-forest/70"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="28" cy="30" r="24" strokeWidth="1.4" />
      <circle cx="28" cy="30" r="17" strokeWidth="0.8" />
      <text x="28" y="33" textAnchor="middle" fill="currentColor" stroke="none" style={{ fontSize: 8, letterSpacing: "0.12em" }} className="font-sans">
        {process[i].n}
      </text>
      {[20, 30, 40].map((y) => (
        <path key={y} strokeWidth="1.2" d={`M 56 ${y} q 8 -6 16 0 t 16 0 t 16 0 t 16 0`} />
      ))}
    </svg>
  );
}

export function Process() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const stamps = gsap.utils.toArray<HTMLElement>("[data-stamp]");
        const marks = gsap.utils.toArray<SVGElement>("[data-mark]");
        let last = -1;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: "[data-process-pin]",
            start: "top top",
            end: "+=280%",
            pin: true,
            scrub: 0.8,
            onUpdate(self) {
              const t = self.progress * tl.duration();
              const idx = Math.min(process.length - 1, Math.max(0, Math.floor(t - 0.2)));
              if (idx !== last) {
                last = idx;
                setActive(idx);
              }
            },
          },
        });

        stamps.forEach((s, i) => {
          const t = i;
          gsap.set(s, { x: 320 + i * 30, y: -360, rotate: STAMPS[i].rotate * 6, scale: 1.5, opacity: 0 });
          gsap.set(marks[i], { opacity: 0, scale: 1.8, transformOrigin: "30% 50%" });
          tl.to(s, { opacity: 1, duration: 0.12 }, t)
            .to(
              s,
              {
                motionPath: { path: [{ x: 170, y: -220 }, { x: 40, y: -40 }, { x: 0, y: 0 }], curviness: 1.25 },
                rotate: STAMPS[i].rotate,
                scale: 1,
                duration: 0.6,
                ease: "power2.in",
              },
              t,
            )
            .call(() => playStamp(0.55), [], t + 0.6)
            .to(marks[i], { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(3)" }, t + 0.6)
            .fromTo("[data-envelope]", { y: 0 }, { y: 6, duration: 0.06, yoyo: true, repeat: 1 }, t + 0.6);
        });

        const end = process.length;
        tl.fromTo(
          "[data-delivered]",
          { opacity: 0, scale: 2.2, rotate: -40 },
          { opacity: 0.92, scale: 1, rotate: -14, duration: 0.35, ease: "back.out(2.5)" },
          end,
        )
          .call(() => playStamp(1), [], end + 0.3)
          .to("[data-envelope]", { rotate: -2.5, y: -14, duration: 0.6, ease: "power2.out" }, end + 0.3)
          .to({}, { duration: 0.4 });
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.from("[data-stamp]", {
          y: -60,
          rotate: (i: number) => STAMPS[i].rotate * 5,
          opacity: 0,
          duration: 0.8,
          ease: "back.out(1.6)",
          stagger: 0.12,
          scrollTrigger: { trigger: "[data-envelope]", start: "top 80%", toggleActions: "play none none none" },
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="process" className="relative overflow-hidden bg-sand text-forest">
      <div data-process-pin className="flex min-h-[100svh] items-center px-gutter py-24 lg:h-[100svh] lg:py-0">
        <div className="grid w-full grid-cols-12 items-center gap-y-14 lg:gap-x-10">
          {/* Left: the route in words */}
          <div className="col-span-12 lg:col-span-5">
            <p className="label mb-6 text-forest/60">(How we work)</p>
            <h2 className="display h-lg">
              Five stamps, <em>one</em> delivery
            </h2>
            <p className="mt-6 max-w-sm text-ink/70">
              A clear path from first conversation to work that is ready for the world.
            </p>

            <ol className="mt-12 space-y-1">
              {process.map((p, i) => {
                const on = reduced || active === i;
                return (
                  <li key={p.step} className="flex items-baseline gap-5 border-t border-forest/15 py-3 last:border-b">
                    <span className={`label w-6 transition-colors duration-500 ${on ? "text-blush" : "text-blush lg:text-forest/35"}`}>{p.n}</span>
                    <div className="flex-1">
                      <span
                        className={`display block text-[clamp(1.6rem,2.4vw,2.4rem)] leading-none transition-all duration-500 ${
                          on ? "translate-x-2 italic text-forest" : "text-forest lg:text-forest/30"
                        }`}
                      >
                        {p.step}
                      </span>
                      {/* phones and reduced motion: every description is visible */}
                      <span className={`mt-2 block text-sm text-ink/70 ${reduced ? "" : "lg:hidden"}`}>{p.line}</span>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="relative mt-8 hidden h-16 lg:block" aria-live="polite">
              {!reduced && (
                <AnimatePresence mode="wait">
                  <motion.p
                    key={active}
                    className="max-w-sm text-ink/80"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {process[active].line}
                  </motion.p>
                </AnimatePresence>
              )}
            </div>
          </div>

          {/* Right: the envelope collecting stamps */}
          <div className="col-span-12 lg:col-span-7">
            <div
              data-envelope
              className="relative aspect-[3/2] w-full bg-cream shadow-[0_40px_80px_-40px_rgba(23,63,55,0.55)]"
            >
              {/* airmail edge */}
              <div aria-hidden className="absolute inset-0 border-[6px] border-transparent [border-image:repeating-linear-gradient(135deg,#E8A78F_0_14px,transparent_14px_24px,#173F37_24px_38px,transparent_38px_48px)_8]" />

              <div className="absolute left-[6%] top-[9%] max-w-[30%]">
                <p className="label text-[0.625rem] text-forest/55">From</p>
                <Logo className="mt-2 h-3 lg:h-4" />
                <p className="mt-2 text-[0.7rem] leading-snug text-forest/60 lg:text-xs">
                  267, Pushpanjali,
                  <br />
                  Khar (W), Mumbai
                </p>
              </div>

              {STAMPS.map((s, i) => (
                <div
                  key={i}
                  data-stamp
                  aria-hidden
                  className="absolute w-[13.5%]"
                  style={{ right: `${s.right}%`, top: `${s.top}%`, transform: `rotate(${s.rotate}deg)`, zIndex: 10 - i }}
                >
                  <div className={`stamp ${s.bg} ${s.fg} aspect-[4/5] shadow-[0_6px_14px_-6px_rgba(0,0,0,0.35)]`}>
                    <div className="flex h-full flex-col items-center justify-between border border-black/10 p-[8%] text-center">
                      <span className="label text-[clamp(0.5rem,0.6vw,0.6rem)] tracking-[0.15em] opacity-80">{process[i].n}</span>
                      <Logo variant="monogram" decorative className="h-[34%] opacity-90" />
                      <span className="display text-[clamp(0.65rem,1vw,1rem)] italic leading-none">{process[i].step}</span>
                    </div>
                  </div>
                  <Cancellation i={i} />
                </div>
              ))}

              <div className="absolute bottom-[12%] right-[8%] w-[48%]">
                <p className="font-script text-[clamp(1.8rem,3.4vw,3.4rem)] leading-none">To the world,</p>
                <div className="lined mt-3 h-[4.2rem]" />
                <p className="label text-[0.625rem] text-forest/55">c/o your brand</p>
              </div>

              <div
                data-delivered
                aria-hidden
                className="pointer-events-none absolute bottom-[14%] left-[10%] w-[26%] text-[#b5543a] opacity-90 lg:opacity-0 lg:motion-reduce:opacity-90"
                style={{ transform: "rotate(-14deg)" }}
              >
                <Logo variant="seal" decorative className="w-full" />
                <p className="label mt-1 text-center text-[0.625rem]">Delivered</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
