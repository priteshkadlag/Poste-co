import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/work";
import { Placeholder } from "@/components/motion/Placeholder";
import { RevealText } from "@/components/motion/RevealText";
import { Handwriting } from "@/components/motion/Handwriting";
import { Postmark } from "@/components/postcard/Postmark";
import { Contact } from "@/components/sections/Contact";
import { Parallax } from "@/components/motion/Parallax";
import { StoryPage } from "@/components/work/StoryPage";

/** Canonical addresses stay on the launch domain, whatever host serves the mock. */
const CANONICAL = "https://posteandco.com";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const canonical = `${CANONICAL}/work/${p.slug}`;
  if (!p.story) return { title: p.client, description: p.summary, alternates: { canonical } };
  const { title, description } = p.story.seo;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, images: p.cover ? [{ url: p.cover.src, alt: p.cover.alt }] : undefined },
  };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];

  if (p.story) {
    return (
      <>
        <StoryPage p={p} s={p.story} next={next} />
        <Contact />
      </>
    );
  }

  return (
    <>
      <article className="bg-cream text-forest">
        <header className="px-gutter pb-16 pt-40">
          <div className="mb-10 flex flex-wrap items-center gap-x-8 gap-y-2">
            <Link href="/work" className="label -my-2 py-3 text-forest/60 hover:text-forest">← All work</Link>
            <span className="label text-forest/60">Client work · {p.location}</span>
            <span className="label text-forest/60">{p.discipline}</span>
          </div>
          <RevealText as="h1" className="display h-hero" immediate delay={0.4}>
            {p.client}
          </RevealText>
          <p className="mt-10 max-w-2xl font-display text-[clamp(1.4rem,2.4vw,2.2rem)] leading-snug">{p.summary}</p>
        </header>

        <div className="px-gutter">
          <div className="stamp bg-sand">
            <Parallax>
            <Placeholder tone={p.tone} label={`${p.client}: hero image`} src={p.cover?.src} alt={p.cover?.alt} fit={p.cover?.fit} position={p.cover?.position} sizes="100vw" priority className="aspect-[16/9] w-full" />
            </Parallax>
          </div>
        </div>

        <section className="grid grid-cols-12 gap-y-12 px-gutter py-[clamp(4rem,10vw,9rem)] md:gap-x-10">
          <aside className="col-span-12 space-y-8 md:col-span-4">
            <div>
              <p className="display text-7xl italic text-blush">{p.stat.value}</p>
              <p className="label mt-2 text-forest/60">{p.stat.label}</p>
            </div>
            {p.handle && (
              <p>
                <span className="label block text-forest/60">On Instagram</span>
                <span className="text-lg">{p.handle}</span>
              </p>
            )}
            <Postmark className="w-48 text-forest/40" top={p.location} bottom={p.year ?? "Poste & Co"} />
          </aside>
          <div className="col-span-12 space-y-6 text-lg leading-relaxed text-ink/80 md:col-span-7 md:col-start-6">
            {p.body.map((b, k) => (
              <p key={k}>{b}</p>
            ))}
            <Handwriting text={`${p.note[0]} ${p.note[1]}`} className="pt-6 text-5xl text-forest" />
          </div>
        </section>

        <section className="grid gap-6 px-gutter pb-[clamp(4rem,10vw,9rem)] md:grid-cols-3">
          {(p.gallery ?? []).map((g, k) => (
            <Placeholder
              key={g.src}
              tone="sand"
              label={g.alt}
              src={g.src}
              alt={g.alt}
              fit={g.fit}
              position={g.position}
              sizes="(max-width: 768px) 100vw, 33vw"
              className={`aspect-[4/5] ${k === 1 ? "md:mt-20" : ""}`}
            />
          ))}
        </section>

        <Link href={`/work/${next.slug}`} data-cursor="Next" className="group block border-t border-forest/15 px-gutter py-20">
          <p className="label mb-4 text-forest/60">Next postcard</p>
          <p className="display h-xl transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-6">
            {next.client} <em className="text-blush">→</em>
          </p>
        </Link>
      </article>
      <Contact />
    </>
  );
}
