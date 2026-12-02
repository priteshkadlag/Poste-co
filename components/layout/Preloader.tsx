"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { Logo } from "@/components/brand/Logo";
import { playPaper, playStamp } from "@/lib/sound";

/**
 * "A letter arrives": a sealed envelope lands, is franked (the counter is the franking meter),
 * the wax seal breaks, the flap opens, the Mumbai postcard slides out and grows into the hero.
 * Waits for fonts and page load before opening. Once per session; skipped for reduced motion.
 */
export function Preloader() {
  const [show, setShow] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const skipped = useRef(false);

  useEffect(() => {
    const finish = () => {
      document.documentElement.dataset.loaded = "true";
      window.dispatchEvent(new Event("poste:loaded"));
    };
    const seen = sessionStorage.getItem("poste-loaded");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced || !root.current) {
      setShow(false);
      finish();
      return;
    }

    document.documentElement.style.overflow = "hidden";
    const el = root.current;
    const q = <T extends Element = HTMLElement>(s: string) => el.querySelector<T>(s)!;
    const envelope = q("[data-envelope]");
    const card = q("[data-card]");
    const flap = q("[data-flap]");
    const seal = q("[data-seal]");
    const meter = { v: 0 };
    const setMeter = () => {
      if (count.current) count.current.textContent = String(Math.round(meter.v)).padStart(3, "0");
    };

    // real readiness: fonts + window load (capped so a slow asset never blocks forever)
    const ready = Promise.race([
      Promise.all([
        document.fonts?.ready ?? Promise.resolve(),
        document.readyState === "complete" ? Promise.resolve() : new Promise((r) => window.addEventListener("load", r, { once: true })),
      ]),
      new Promise((r) => setTimeout(r, 6000)),
    ]);

    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem("poste-loaded", "1");
        document.documentElement.style.overflow = "";
        setShow(false);
      },
    });
    tlRef.current = tl;

    // 1. the envelope lands
    tl.fromTo(envelope, { y: -70, rotate: -9, opacity: 0, scale: 0.92 }, { y: 0, rotate: -2, opacity: 1, scale: 1, duration: 1, ease: "power3.out" })
      .call(() => !skipped.current && playPaper(0.15), [], 0.55)
      // 2. franked: meter ticks to 90 while waiting, stamp thuds, cancellation lines draw
      .to(meter, { v: 90, duration: 1.6, ease: "power1.inOut", onUpdate: setMeter }, 0.35)
      .fromTo("[data-pre-stamp]", { scale: 1.9, rotate: -24, opacity: 0 }, { scale: 1, rotate: 6, opacity: 1, duration: 0.42, ease: "back.out(2.4)" }, 0.75)
      .call(() => !skipped.current && playStamp(0.6), [], 0.95)
      .from("[data-wave]", { drawSVG: 0, duration: 0.7, stagger: 0.08, ease: "power2.inOut" }, 1.05)
      .addLabel("ready", 1.9)
      // pause here until the page is genuinely ready
      .add(() => {
        if (skipped.current) return; // jumping to the end must not stop here
        tl.pause();
        ready.then(() => tl.resume());
      }, "ready")
      .to(meter, { v: 100, duration: 0.35, ease: "power2.out", onUpdate: setMeter }, "ready")
      // 3. the seal breaks, the flap opens
      .to(seal, { scale: 1.18, duration: 0.14, ease: "power2.out" }, "ready+=0.3")
      .call(() => !skipped.current && playStamp(0.35), [], "ready+=0.42")
      .to(seal, { scale: 0.6, rotate: 35, y: 30, opacity: 0, duration: 0.45, ease: "power2.in" }, "ready+=0.44")
      .to(flap, { rotateX: 180, duration: 0.7, ease: "power2.inOut" }, "ready+=0.45")
      .set(flap, { zIndex: 1 }, "ready+=0.8")
      // 4. the postcard slides out
      .to(card, { yPercent: -62, rotate: -3, duration: 0.8, ease: "power3.out" }, "ready+=0.95")
      .call(() => !skipped.current && playPaper(0.25), [], "ready+=0.95")
      .set(card, { zIndex: 40 }, "ready+=1.6")
      // 5. the envelope falls away, the card grows to fill the screen and becomes the hero
      .to(envelope.querySelectorAll("[data-env-part]"), { y: "120vh", rotate: 8, duration: 0.8, ease: "power3.in" }, "ready+=1.6")
      .to("[data-pre-meta]", { opacity: 0, duration: 0.3 }, "ready+=1.6")
      .to(
        card,
        {
          // measured on screen at this moment, so the envelope's tilt and the slide-out are included
          x: () => {
            const r = card.getBoundingClientRect();
            return `+=${window.innerWidth / 2 - (r.left + r.width / 2)}`;
          },
          y: () => {
            const r = card.getBoundingClientRect();
            return `+=${window.innerHeight / 2 - (r.top + r.height / 2)}`;
          },
          rotate: 2, // cancels the envelope's -2deg so the card ends square to the screen
          scale: () => Math.max(window.innerWidth / card.offsetWidth, window.innerHeight / card.offsetHeight) * 1.08,
          duration: 1.05,
          ease: "expo.inOut",
        },
        "ready+=1.8",
      )
      .to("[data-card-text]", { opacity: 0, duration: 0.3 }, "ready+=1.8")
      .to(el, { backgroundColor: "rgba(255,250,244,0)", duration: 0.4 }, "ready+=2.2")
      .add(() => {
        el.style.pointerEvents = "none"; // never block the page while fading out
        finish();
      }, "ready+=2.45")
      .to(el, { opacity: 0, duration: 0.55, ease: "power1.out" }, "ready+=2.5");

    return () => {
      tl.kill();
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (!show) return null;

  return (
    <div
      ref={root}
      data-preloader
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-cream text-forest"
    >
      <div data-envelope aria-hidden className="relative w-[min(78vw,460px)] opacity-0 [perspective:1100px]">
        <div className="relative aspect-[3/2]">
          {/* back of the envelope */}
          <div data-env-part className="absolute inset-0 bg-[#ddcdb0] shadow-[0_40px_80px_-40px_rgba(23,63,55,0.55)]" />

          {/* the postcard inside */}
          <div data-card className="absolute inset-x-[5%] top-[7%] z-[2] aspect-[3/2] overflow-hidden bg-cream p-[2.5%] shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]">
            <div className="relative h-full w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/free/gateway-of-india.webp" alt="" className="h-full w-full object-cover" style={{ objectPosition: "center 40%" }} fetchPriority="high" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-forest/30" />
              <div data-card-text className="absolute inset-0 flex flex-col justify-between p-[5%] text-cream">
                <span className="label text-[0.55rem]">Greetings from</span>
                <span className="display text-[clamp(1.8rem,6vw,3rem)] italic leading-none">Mumbai</span>
              </div>
            </div>
          </div>

          {/* front pocket */}
          <div
            data-env-part
            className="absolute inset-0 z-[3] bg-[#e9dcc6] [clip-path:polygon(0_0,50%_58%,100%_0,100%_100%,0_100%)]"
          >
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden>
              <path d="M0 200 L130 105 M300 200 L170 105" stroke="#173F37" strokeOpacity="0.1" strokeWidth="1" fill="none" />
            </svg>
            {/* franking: stamp + cancellation */}
            <div data-pre-meta className="absolute bottom-[10%] left-[7%] text-forest">
              <p className="label text-[0.55rem] text-forest/55">India post · Mumbai GPO</p>
              <p className="mt-1 font-sans text-sm tabular-nums tracking-[0.3em]">
                ₹ <span ref={count}>000</span>
              </p>
            </div>
            <div className="absolute bottom-[10%] right-[6%] flex items-center">
              <svg viewBox="0 0 120 40" className="mr-[-10px] w-24 text-forest/55" fill="none" stroke="currentColor" aria-hidden>
                {[10, 20, 30].map((y) => (
                  <path key={y} data-wave strokeWidth="1.3" d={`M 2 ${y} q 9 -6 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0`} />
                ))}
              </svg>
              <div data-pre-stamp className="opacity-0">
                <Logo variant="stamp" decorative className="h-16 text-[#b5543a]" />
              </div>
            </div>
          </div>

          {/* top flap + wax seal */}
          <div
            data-flap
            data-env-part
            className="absolute inset-x-0 top-0 z-[4] h-[58%] origin-top [transform-style:preserve-3d]"
          >
            <div className="absolute inset-0 bg-[#d6c3a1] [backface-visibility:hidden] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
            <div className="absolute inset-0 bg-[#cdb894] [transform:rotateX(180deg)] [backface-visibility:hidden] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
          </div>
          <div
            data-seal
            data-env-part
            className="absolute left-1/2 top-[58%] z-[5] flex h-[18%] w-auto -translate-x-1/2 -translate-y-1/2 items-center justify-center"
          >
            <div className="flex aspect-square h-full items-center justify-center rounded-full bg-[#9e3b2a] text-[#f0ebd8] shadow-[inset_0_-4px_8px_rgba(0,0,0,0.35),0_4px_10px_-2px_rgba(0,0,0,0.4)]">
              <Logo variant="monogram" decorative className="h-[62%]" />
            </div>
          </div>
        </div>
      </div>

      <div data-pre-meta aria-hidden className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3">
        <Logo decorative className="h-3.5" />
      </div>
      <button
        data-pre-meta
        onClick={() => {
          skipped.current = true;
          tlRef.current?.progress(1);
        }}
        className="label absolute bottom-7 right-[var(--gutter)] py-2 text-forest/50 hover:text-forest"
      >
        Skip intro
      </button>
    </div>
  );
}

/** Resolve when the preloader has finished (or immediately if skipped). */
export function onSiteLoaded(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  if (document.documentElement.dataset.loaded === "true") {
    cb();
    return () => {};
  }
  window.addEventListener("poste:loaded", cb, { once: true });
  return () => window.removeEventListener("poste:loaded", cb);
}
