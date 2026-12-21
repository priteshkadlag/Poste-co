import Link from "next/link";
import type { CSSProperties } from "react";
import { baskerville } from "@/app/fonts";
import { sizeOf, type GalleryGroup, type Media, type Paragraph, type Project, type Story } from "@/content/work";
import { RevealText } from "@/components/motion/RevealText";
import { Handwriting } from "@/components/motion/Handwriting";
import { Postmark } from "@/components/postcard/Postmark";
import { MediaFrame } from "./MediaFrame";

const THEMES: Record<"default" | "rudra", CSSProperties> = {
  default: {
    "--cs-bg": "var(--color-cream)",
    "--cs-fg": "var(--color-forest)",
    "--cs-accent": "var(--color-blush)",
    "--cs-panel": "var(--color-sand)",
    "--cs-font": "var(--font-display)",
  } as CSSProperties,
  // Rudra's 2026 brand guidelines: Midnight, Sky, Creme and Libre Baskerville
  rudra: {
    "--cs-bg": "#f3eee6",
    "--cs-fg": "#0c223f",
    "--cs-accent": "#609cce",
    "--cs-panel": "#e6ded1",
    "--cs-font": "var(--font-baskerville), Georgia, serif",
  } as CSSProperties,
};

const serif = "[font-family:var(--cs-font)]";

function ParagraphMedia({ p }: { p: Paragraph }) {
  const media = p.media ?? [];
  if (p.layout === "before-after") return <BeforeAfter items={media} />;
  return (
    <div className={media.length > 1 ? "grid grid-cols-2 items-start gap-4" : ""}>
      {media.map((m, k) => (
        <MediaFrame key={m.src} m={m} className={media.length > 1 && k === 1 ? "mt-16" : ""} sizes="(max-width: 768px) 100vw, 45vw" />
      ))}
    </div>
  );
}

/** Old logo small on the left, the new one (and anything under it) larger on the right. */
function BeforeAfter({ items }: { items: Media[] }) {
  const [before, ...after] = items;
  return (
    <div className="grid grid-cols-12 items-end gap-4">
      <div className="col-span-4">
        <p className="label mb-3 opacity-60">Before</p>
        <MediaFrame m={before} sizes="(max-width: 768px) 33vw, 15vw" />
      </div>
      <div className="col-span-8 space-y-4">
        <p className="label opacity-60">After</p>
        {after.map((m) => (
          <MediaFrame key={m.src} m={m} sizes="(max-width: 768px) 66vw, 30vw" />
        ))}
      </div>
    </div>
  );
}

function Gallery({ g }: { g: GalleryGroup }) {
  if (g.layout === "before-after") {
    return (
      <div className="max-w-4xl px-gutter">
        <BeforeAfter items={g.items} />
      </div>
    );
  }
  if (g.layout === "strip") {
    return (
      <ul className="flex gap-4 overflow-x-auto px-gutter pb-4 [scrollbar-width:thin] md:gap-6" aria-label={g.title}>
        {g.items.map((m) => (
          <li key={m.src} className="shrink-0">
            <MediaFrame m={m} strip />
          </li>
        ))}
      </ul>
    );
  }
  // masonry: images keep their own shape, so nothing is cropped
  return (
    <div className="gap-6 px-gutter [column-fill:balance] sm:columns-2 lg:columns-3">
      {g.items.map((m) => (
        <MediaFrame key={m.src} m={m} className="mb-6 break-inside-avoid" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
      ))}
    </div>
  );
}

export function StoryPage({ p, s, next }: { p: Project; s: Story; next: Project }) {
  const cover = p.cover;
  const portrait = cover ? sizeOf(cover.src)[1] > sizeOf(cover.src)[0] : false;

  return (
    <article style={THEMES[s.theme ?? "default"]} className={`bg-[var(--cs-bg)] text-[var(--cs-fg)] ${s.theme === "rudra" ? baskerville.variable : ""}`}>
      {/* 1-3. Title, year and work, client name */}
      <header className="px-gutter pb-16 pt-40">
        <div className="mb-10 flex flex-wrap items-center gap-x-8 gap-y-2">
          <Link href="/work" className="label -my-2 py-3 opacity-60 hover:opacity-100">← All work</Link>
          <p className="label opacity-60">{s.meta}</p>
        </div>
        <RevealText as="h2" className={`display h-xl max-w-[18ch] ${serif}`} immediate delay={0.4}>
          {s.title}
        </RevealText>
        <div className="mt-14 grid grid-cols-12 gap-y-6 border-t border-current/15 pt-8 md:gap-x-10">
          <h1 className={`display h-md col-span-12 md:col-span-5 ${serif}`}>{s.h1 ?? p.client}</h1>
          <p className="col-span-12 max-w-xl text-lg leading-relaxed opacity-80 md:col-span-6 md:col-start-7">{s.subtitle}</p>
        </div>
      </header>

      {/* 4. Cover */}
      {cover && (
        <div className="px-gutter">
          <div className={portrait ? "flex justify-center bg-[var(--cs-panel)] py-[clamp(1.5rem,4vw,4rem)]" : ""}>
            <MediaFrame m={cover} priority sizes="100vw" className={portrait ? "w-[min(100%,62svh)]" : "w-full"} />
          </div>
        </div>
      )}

      {/* 5. The story */}
      <section aria-label="The story" className="space-y-[clamp(4rem,10vw,9rem)] px-gutter py-[clamp(5rem,11vw,10rem)]">
        {s.paragraphs.map((para, k) => {
          const flip = k % 2 === 1;
          const hasMedia = !!para.media?.length;
          return (
            <div key={k} className="grid grid-cols-12 items-center gap-y-10 md:gap-x-10">
              <div className={`col-span-12 ${hasMedia ? `md:col-span-5 ${flip ? "md:order-2 md:col-start-8" : ""}` : "md:col-span-7 md:col-start-4"}`}>
                <p className="label mb-5 opacity-50">{String(k + 1).padStart(2, "0")}</p>
                <p className={`leading-relaxed ${hasMedia ? "text-lg" : `text-[clamp(1.3rem,2vw,1.75rem)] ${serif}`}`}>{para.text}</p>
              </div>
              {hasMedia && (
                <div className={`col-span-12 md:col-span-6 ${flip ? "md:order-1" : "md:col-start-7"}`}>
                  <ParagraphMedia p={para} />
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* 6. Stat row */}
      <section aria-label="In numbers" className="px-gutter">
        <dl className={`grid gap-y-10 border-y border-current/15 py-14 md:gap-x-10 ${s.stats.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {s.stats.map((st) => (
            <div key={st.label}>
              <dt className="sr-only">{st.label}</dt>
              <dd className={`display text-[clamp(2.6rem,5vw,4.75rem)] italic leading-none ${serif}`}>{st.value}</dd>
              <dd className="label mt-4 opacity-60">{st.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 7. Gallery */}
      <div className="space-y-[clamp(4rem,8vw,7rem)] py-[clamp(5rem,11vw,10rem)]">
        {s.gallery.map((g, k) => (
          <section key={k} aria-label={g.title ?? "Gallery"}>
            {g.title && <h2 className={`display h-md mb-10 px-gutter ${serif}`}>{g.title}</h2>}
            <Gallery g={g} />
          </section>
        ))}
      </div>

      {/* 8. P.S., the back of the postcard */}
      <section aria-label="Postscript" className="px-gutter pb-[clamp(5rem,10vw,9rem)]">
        <div className="lined relative mx-auto max-w-5xl bg-[var(--cs-panel)]/40 px-[clamp(1.5rem,6vw,5rem)] py-[clamp(3rem,7vw,6rem)]">
          <Postmark className="absolute right-[6%] top-[10%] hidden w-36 opacity-40 md:block" draw={false} top={p.location} bottom={p.year ?? "Poste & Co"} />
          <Handwriting text="P.S." className="text-[clamp(3.5rem,7vw,6rem)] leading-none text-[var(--cs-accent)]" />
          <p className={`display mt-6 max-w-[22ch] text-[clamp(2.2rem,4.6vw,4.4rem)] italic leading-[1.05] ${serif}`}>{s.ps}</p>
        </div>
      </section>

      {/* 9. Call to action, links */}
      <section className="grid grid-cols-12 items-end gap-y-8 px-gutter pb-[clamp(5rem,10vw,9rem)] md:gap-x-10">
        <p className={`display h-md col-span-12 md:col-span-7 ${serif}`}>{s.cta.line}</p>
        <div className="col-span-12 flex flex-wrap items-center gap-x-8 gap-y-4 md:col-span-5 md:justify-end">
          <a
            href="#contact"
            data-cursor="Write"
            className="rounded-full bg-[var(--cs-fg)] px-8 py-4 text-sm font-medium tracking-wide text-[var(--cs-bg)] transition-opacity hover:opacity-85"
          >
            {s.cta.button} →
          </a>
          <Link href="/#services" className="label border-b border-current/30 pb-1 opacity-70 hover:opacity-100">Our services</Link>
          {s.link && (
            <a href={s.link.href} target="_blank" rel="noopener noreferrer" className="label border-b border-current/30 pb-1 opacity-70 hover:opacity-100">
              {s.link.label} ↗
            </a>
          )}
        </div>
      </section>

      {/* 10. Next postcard */}
      <Link href={`/work/${next.slug}`} data-cursor="Next" className="group block border-t border-current/15 px-gutter py-20">
        <p className="label mb-4 opacity-60">Next postcard</p>
        <p className="display h-xl transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-6">
          {next.client} <em className="text-blush">→</em>
        </p>
      </Link>
    </article>
  );
}
