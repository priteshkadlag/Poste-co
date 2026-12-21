"use client";

import { Logo } from "@/components/brand/Logo";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useActionState, useEffect, useRef, useState } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { contact } from "@/content/site";
import { Magnetic } from "@/components/motion/Magnetic";
import { Postmark } from "@/components/postcard/Postmark";
import { playStamp } from "@/lib/sound";

const NEEDS = ["Brand strategy", "Identity", "Social media", "Content & film", "Website", "Event coverage", "Something else"];

const field =
  "w-full border-b border-forest/25 bg-transparent py-3 font-display text-2xl placeholder:text-forest/35 focus:border-forest focus:outline-none";

export function Contact({ standalone = false }: { standalone?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { once: true, margin: "-25% 0px" });
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { ok: false });
  const [needs, setNeeds] = useState<string[]>([]);
  const sent = state.ok;
  useEffect(() => {
    if (sent) playStamp(0.9);
  }, [sent]);
  const opened = inView || standalone;

  return (
    <section data-theme="dark" className="relative overflow-hidden bg-forest px-gutter py-[clamp(5rem,12vw,10rem)] text-cream" id="contact">
      <div className="grid grid-cols-12 gap-y-12 md:gap-x-10">
        <div className="col-span-12 md:col-span-4">
          <p className="label mb-6 text-sage">(Connect)</p>
          <h2 className="display h-lg whitespace-nowrap">
            Write <em className="text-blush">to us.</em>
          </h2>
          <p className="mt-8 max-w-sm text-cream/70">Tell us about your brand and what you need.</p>
          <a
            href={contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Chat"
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-cream/30 px-6 py-3 text-sm font-medium tracking-wide transition-colors hover:border-blush hover:bg-blush hover:text-forest"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 fill-current">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
            </svg>
            WhatsApp us
          </a>
          <dl className="mt-12 space-y-6 text-sm">
            <div>
              <dt className="label mb-1 text-sage">Call</dt>
              <dd><a href={contact.phoneHref} className="inline-block py-1 text-lg hover:text-blush">{contact.phone}</a></dd>
            </div>
            <div>
              <dt className="label mb-1 text-sage">Email</dt>
              <dd><a href={`mailto:${contact.email}`} className="inline-block py-1 text-lg hover:text-blush">{contact.email}</a></dd>
            </div>
            <div>
              <dt className="label mb-1 text-sage">Visit</dt>
              <dd className="text-lg">{contact.address[0]}<br />{contact.address[1]}</dd>
            </div>
          </dl>
        </div>

        {/* Envelope */}
        <div ref={wrap} className="relative col-span-12 md:col-span-8">
          <motion.div
            className="relative mx-auto max-w-3xl"
            animate={sent ? { x: "130%", rotate: 12, opacity: 0 } : { x: 0, rotate: 0, opacity: 1 }}
            transition={sent ? { duration: 1.1, delay: 1.6, ease: [0.76, 0, 0.24, 1] } : { duration: 0 }}
          >
            <div className="relative pt-16 md:pt-[8%] [perspective:1200px] [clip-path:inset(-60%_-20%_0_-20%)]">
              {/* back of envelope */}
              <div className="absolute inset-x-0 bottom-0 top-16 bg-[#e1d3bb] md:top-[8%]" />
              {/* letter */}
              <motion.div
                className="relative z-10 mx-[4%] bg-cream p-6 pb-[150px] text-forest shadow-[0_-10px_40px_-20px_rgba(0,0,0,0.4)] md:p-10 md:pb-[170px]"
                initial={false}
                animate={opened ? (sent ? { y: "40%" } : { y: "0%" }) : { y: "55%" }}
                transition={{ duration: 1.2, delay: opened && !sent ? 0.6 : 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <form action={action} noValidate className="relative space-y-7" aria-describedby="form-status">
                  <div className="flex items-start justify-between">
                    <p className="font-script text-4xl">Dear Poste &amp; Co,</p>
                    <Logo variant="stamp" decorative className="h-20 rotate-3 text-[#b5543a]" />
                  </div>

                  <div className="grid gap-7 md:grid-cols-2">
                    <label className="block">
                      <span className="label text-forest/60">My name is</span>
                      <input name="name" required autoComplete="name" className={field} placeholder="Your name" aria-invalid={!!state.errors?.name} />
                      {state.errors?.name && <span className="mt-1 block text-sm text-[#a4442a]">{state.errors.name}</span>}
                    </label>
                    <label className="block">
                      <span className="label text-forest/60">Call me on</span>
                      <input name="phone" type="tel" required autoComplete="tel" className={field} placeholder="+91 98765 43210" aria-invalid={!!state.errors?.phone} />
                      {state.errors?.phone && <span className="mt-1 block text-sm text-[#a4442a]">{state.errors.phone}</span>}
                    </label>
                  </div>
                  <label className="block">
                    <span className="label text-forest/60">Reply to</span>
                    <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@brand.com" aria-invalid={!!state.errors?.email} />
                    {state.errors?.email && <span className="mt-1 block text-sm text-[#a4442a]">{state.errors.email}</span>}
                  </label>

                  <fieldset>
                    <legend className="label mb-3 text-forest/60">We need help with</legend>
                    <div className="flex flex-wrap gap-2">
                      {NEEDS.map((n) => {
                        const on = needs.includes(n);
                        return (
                          <label key={n} className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-blush ${on ? "border-forest bg-forest text-cream" : "border-forest/25 hover:border-forest"}`}>
                            <input
                              type="checkbox"
                              name="needs"
                              value={n}
                              className="sr-only"
                              checked={on}
                              onChange={() => setNeeds((v) => (on ? v.filter((x) => x !== n) : [...v, n]))}
                            />
                            {n}
                          </label>
                        );
                      })}
                    </div>
                    {state.errors?.needs && <span className="mt-2 block text-sm text-[#a4442a]">{state.errors.needs}</span>}
                  </fieldset>

                  <label className="block">
                    <span className="label text-forest/60">Anything else (optional)</span>
                    <textarea name="message" rows={3} className={`${field} lined resize-none text-xl leading-[2.1rem]`} placeholder="Tell us about your brand…" aria-invalid={!!state.errors?.message} />
                    {state.errors?.message && <span className="mt-1 block text-sm text-[#a4442a]">{state.errors.message}</span>}
                  </label>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p id="form-status" role="status" aria-live="polite" className="text-sm">
                      {state.errors?.form && <span className="text-[#a4442a]">{state.errors.form}</span>}
                      {sent && "Posted. We'll write back soon."}
                    </p>
                    <Magnetic>
                      <button
                        type="submit"
                        disabled={pending || sent}
                        className="rounded-full bg-forest px-8 py-4 text-sm font-medium tracking-wide text-cream transition-colors hover:bg-blush hover:text-forest disabled:opacity-60"
                        data-cursor="Send"
                      >
                        {pending ? "Sealing…" : sent ? "Sent" : "Seal & send →"}
                      </button>
                    </Magnetic>
                  </div>

                  <AnimatePresence>
                    {sent && (
                      <motion.div
                        className="pointer-events-none absolute right-[8%] top-[30%] text-[#b5543a]"
                        initial={{ scale: 2.2, rotate: -25, opacity: 0 }}
                        animate={{ scale: 1, rotate: -12, opacity: 0.85 }}
                        transition={{ type: "spring", stiffness: 400, damping: 14 }}
                      >
                        <Postmark className="w-64" draw={false} top="Received" bottom="Mumbai" center="✓" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </motion.div>
              {/* front pocket of envelope */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[130px] bg-sand shadow-[0_-12px_30px_-20px_rgba(0,0,0,0.35)] md:h-[150px] [clip-path:polygon(0_0,50%_55%,100%_0,100%_100%,0_100%)]" />
              {/* flap */}
              <motion.div
                className="pointer-events-none absolute inset-x-0 top-16 z-[5] h-16 origin-top md:top-[8%] md:h-[30%] bg-[#d8c7aa] [clip-path:polygon(0_0,100%_0,50%_100%)]"
                initial={false}
                animate={{ rotateX: opened ? 180 : 0 }}
                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                style={{ zIndex: opened ? 5 : 30 }}
              />
            </div>
          </motion.div>
          <AnimatePresence>
            {sent && (
              <motion.p
                className="absolute inset-0 flex items-center justify-center text-center font-script text-6xl text-cream"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.6, duration: 0.8 }}
              >
                Thank you. Your letter is on its way.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
