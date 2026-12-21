"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { Placeholder, type Tone } from "@/components/motion/Placeholder";
import { contact } from "@/content/site";
import { useLenis } from "@/lib/lenis";
import { playPaper, setSound, useSound } from "@/lib/sound";

/** `aspect` is the image's width / height, so the menu preview shows it whole. */
const links: { href: string; label: string; tone: Tone; image: string; aspect: number }[] = [
  { href: "/", label: "Home", tone: "forest", image: "/images/free/fort-mumbai.webp", aspect: 2 / 3 },
  { href: "/work", label: "Work", tone: "blush", image: "/images/work/pegara/pegara-gara-saree-313.webp", aspect: 1067 / 1600 },
  { href: "/studio", label: "Studio", tone: "sage", image: "/images/studio/riddhika-shah.webp", aspect: 615 / 922 },
  { href: "/contact", label: "Write to us", tone: "sand", image: "/images/free/wax-seal-envelopes.webp", aspect: 4 / 5 },
];

export function Nav() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const lenis = useLenis();
  const soundOn = useSound();

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 160 && !open);
  });

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[80] px-gutter pt-5 mix-blend-difference text-cream"
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="Poste & Co., home" data-cursor="" className="-my-2 inline-flex py-3">
            <Logo decorative className="h-[13px] md:h-[15px]" />
          </Link>
          <div className="flex items-center gap-8">
          <button
            onClick={() => setSound(!soundOn)}
            aria-pressed={soundOn}
            aria-label={soundOn ? "Turn sound off" : "Turn sound on"}
            className="label hidden items-center gap-2 py-2 md:flex"
            data-cursor=""
          >
            <span className="flex h-3 items-end gap-[2px]" aria-hidden>
              {[0, 1, 2, 3].map((b) => (
                <motion.span
                  key={b}
                  className="block w-px bg-current"
                  animate={soundOn ? { height: ["30%", "100%", "45%", "80%", "30%"] } : { height: "30%" }}
                  transition={soundOn ? { duration: 0.9 + b * 0.15, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
                />
              ))}
            </span>
            Sound {soundOn ? "on" : "off"}
          </button>
          <button
            onClick={() => {
              playPaper(0.2);
              setOpen((o) => !o);
            }}
            aria-expanded={open}
            aria-controls="site-menu"
            className="group relative label -my-1 flex items-center gap-3 py-3"
            data-cursor=""
          >
            <span className="relative block overflow-hidden h-[1.1em]">
              <motion.span className="block" animate={{ y: open ? "-100%" : "0%" }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                <span className="block">Menu</span>
                <span className="block">Close</span>
              </motion.span>
            </span>
            <span className="flex flex-col gap-[5px]" aria-hidden>
              <motion.span className="block h-px w-6 bg-current" animate={{ rotate: open ? 45 : 0, y: open ? 3 : 0 }} />
              <motion.span className="block h-px w-6 bg-current" animate={{ rotate: open ? -45 : 0, y: open ? -3 : 0 }} />
            </span>
          </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            data-theme="dark"
            className="fixed inset-0 z-[70] bg-forest text-cream px-gutter"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(100% 0 0% 0)" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="grid h-full grid-cols-12 items-center gap-6 pt-24 pb-10">
              <nav className="col-span-12 md:col-span-7" aria-label="Primary">
                <ul>
                  {links.map((l, i) => (
                    <li key={l.href} className="overflow-hidden">
                      <motion.div
                        initial={{ y: "110%" }}
                        animate={{ y: "0%" }}
                        exit={{ y: "-110%" }}
                        transition={{ duration: 0.9, delay: 0.25 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <Link
                          href={l.href}
                          onMouseEnter={() => setHover(i)}
                          onMouseLeave={() => setHover(null)}
                          onFocus={() => setHover(i)}
                          className="group flex items-baseline gap-5 py-1"
                        >
                          <span className="label text-sage w-8">0{i + 1}</span>
                          <span
                            className={`display h-xl italic transition-[opacity,transform] duration-500 ease-[var(--ease-expo)] ${
                              hover !== null && hover !== i ? "opacity-30" : ""
                            } group-hover:translate-x-4 ${pathname === l.href ? "text-blush" : ""}`}
                          >
                            {l.label}
                          </span>
                        </Link>
                      </motion.div>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="relative col-span-5 hidden h-[min(58svh,34rem)] md:block">
                <AnimatePresence mode="popLayout">
                  {hover !== null && (
                    <motion.div
                      key={hover}
                      className="stamp absolute inset-0 mx-auto h-full bg-cream"
                      style={{ width: `calc(min(58svh, 34rem) * ${links[hover].aspect})` }}
                      initial={{ opacity: 0, rotate: -6, scale: 0.9 }}
                      animate={{ opacity: 1, rotate: hover % 2 ? 3 : -3, scale: 1 }}
                      exit={{ opacity: 0, rotate: 6, scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 160, damping: 20 }}
                    >
                      <Placeholder tone={links[hover].tone} label={links[hover].label} src={links[hover].image} alt="" sizes="(max-width: 1440px) 30vw, 420px" className="h-full w-full" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <motion.div
                className="col-span-12 flex flex-wrap justify-between gap-6 self-end border-t border-cream/15 pt-6 text-sm text-cream/70"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.6 } }}
                exit={{ opacity: 0 }}
              >
                <a href={`mailto:${contact.email}`} className="hover:text-blush">{contact.email}</a>
                <a href={contact.phoneHref} className="hover:text-blush">{contact.phone}</a>
                <span>Khar (W), Mumbai</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
