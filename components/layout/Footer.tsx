"use client";

import { Logo } from "@/components/brand/Logo";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { contact } from "@/content/site";
import { useLenis } from "@/lib/lenis";
import { Postmark } from "@/components/postcard/Postmark";

function MumbaiClock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit" });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{t || "--:--:--"}</span>;
}

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const lenis = useLenis();

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from("[data-wordmark-logo]", {
        yPercent: 105,
        ease: "none",
        scrollTrigger: { trigger: "[data-wordmark]", start: "top bottom", end: "bottom bottom", scrub: 0.8 },
      });
    },
    { scope: ref },
  );

  return (
    <footer ref={ref} data-theme="dark" className="relative overflow-hidden bg-forest-deep text-cream">
      <div className="px-gutter pt-20">
        <div className="grid grid-cols-12 gap-y-10 gap-x-6 border-b border-cream/15 pb-14 text-sm">
          <div className="col-span-12 md:col-span-4">
            <p className="label text-sage mb-4">Studio</p>
            <p className="text-cream/80">
              {contact.address[0]}
              <br />
              {contact.address[1]}
            </p>
          </div>
          <div className="col-span-6 md:col-span-3">
            <p className="label text-sage mb-4">Write</p>
            <a className="block py-1.5 hover:text-blush" href={`mailto:${contact.email}`}>{contact.email}</a>
            <a className="block py-1.5 hover:text-blush" href={contact.phoneHref}>{contact.phone}</a>
          </div>
          <div className="col-span-6 md:col-span-2">
            <p className="label text-sage mb-4">Follow</p>
            {contact.socials.map((s) => (
              <a key={s.label} className="block py-1.5 hover:text-blush" href={s.href}>{s.label}</a>
            ))}
          </div>
          <div className="col-span-12 md:col-span-3 flex md:justify-end items-start gap-6">
            <div>
              <p className="label text-sage mb-4">Mumbai, IST</p>
              <MumbaiClock />
            </div>
            <button
              onClick={() => (lenis ? lenis.scrollTo(0, { duration: 2 }) : window.scrollTo({ top: 0, behavior: "smooth" }))}
              className="group relative -mt-2 flex h-24 w-20 shrink-0 flex-col items-center justify-center bg-cream text-forest stamp transition-transform duration-500 hover:-rotate-6"
              data-cursor="Top"
            >
              <span className="label text-[0.625rem]">Back</span>
              <span className="display text-2xl italic">to top</span>
            </button>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 py-6 text-xs text-cream/50">
          <span>© 2018–{new Date().getFullYear()} Poste and Co. Brand, content and design studio.</span>
          <span className="flex items-center gap-6">
            <Link href="/work" className="py-2 hover:text-cream">Work</Link>
            <Link href="/studio" className="py-2 hover:text-cream">Studio</Link>
            <Link href="/contact" className="py-2 hover:text-cream">Contact</Link>
          </span>
        </div>
      </div>
      <Postmark className="pointer-events-none absolute right-[6%] top-10 hidden w-56 text-cream/15 md:block" top="Poste" bottom="Mumbai" />
      <div data-wordmark className="overflow-hidden px-gutter pb-10 pt-2 text-cream">
        <div data-wordmark-logo>
          <Logo className="block w-[min(22rem,60vw)]" />
        </div>
      </div>
    </footer>
  );
}
