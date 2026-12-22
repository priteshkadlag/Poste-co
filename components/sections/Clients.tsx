import Image from "next/image";
import Link from "next/link";

/**
 * Client wall, set as a bento grid. Every logo comes from the designer pack's "00 Client logos"
 * folder, flattened to one ink tone (public/images/clients).
 *
 * Clients with a case study get a large tile that links to it. On hover a tile turns forest green,
 * the logo turns cream and the client's name slides up. `small` marks low-resolution files the
 * brief says to show small.
 */
type Logo = { name: string; file: string; small?: boolean; slug?: string; work?: string };

const logos: Logo[] = [
  { name: "JSF Industries", file: "jsf-industries", slug: "jsf-industries", work: "Logo · Website" },
  { name: "Carysil", file: "carysil" },
  { name: "Foodhall Cookery Studio", file: "foodhall-cookery-studio" },
  { name: "Rudra Spiritual Pursuits", file: "rudra-spiritual-pursuits", slug: "rudra-spiritual-pursuits", work: "Rebrand · Retreats · Packaging" },
  { name: "Formscape Global", file: "formscape-global" },
  { name: "Honar Group", file: "honar-group" },
  { name: "Casa Tito, House of Cards", file: "casa-tito" },
  { name: "Pegara", file: "pegara", slug: "pegara", work: "Rebrand · Photo shoot" },
  { name: "The Creative Company", file: "the-creative-company" },
  { name: "Group Satellite", file: "group-satellite" },
  { name: "Ātisuto", file: "atisuto", slug: "atisuto", work: "Rebrand · Website · Content" },
  { name: "Aarambh", file: "aarambh" },
  { name: "Doree", file: "doree" },
  { name: "Little Nests Design Studio", file: "little-nests" },
  { name: "Sailesh Singhania", file: "sailesh-singhania", slug: "sailesh-singhania", work: "Brand launch · Social · PR" },
  { name: "LOI", file: "loi" },
  { name: "Marine Nets by SK Fishnet Industries", file: "marine-nets" },
  { name: "Jaya Mehrotra", file: "jaya-mehrotra" },
  { name: "Crafts Council of Karnataka", file: "crafts-council-of-karnataka", slug: "crafts-council-of-karnataka", work: "Event · Digital strategy" },
  { name: "Sternhagen Germany", file: "sternhagen" },
  { name: "Spatial Wellness", file: "spatial-wellness" },
  { name: "Bhimthadi Jatra", file: "bhimthadi-jatra", small: true },
  { name: "KIAP, Kanzen Institute Asia-Pacific", file: "kiap", small: true },
];

/** Clients with no logo file in "00 Client logos" yet. Set in type until the files arrive. */
const pending: { name: string; slug?: string }[] = [
  { name: "IMC Ladies' Wing", slug: "imc-ladies-wing" },
  { name: "Space Alchemist", slug: "space-alchemist" },
  { name: "Harsh Mariwala" },
  { name: "Sharrp Ventures" },
  { name: "Sokka Design Studio" },
  { name: "Lateral Events" },
  { name: "ChildReach" },
  { name: "Vartika Sethi" },
  { name: "The Johri" },
];

const total = logos.length + pending.length;

function Tile({ l }: { l: Logo }) {
  const big = Boolean(l.slug);
  const body = (
    <>
      <div
        className={`relative transition-[filter,transform] duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-3 group-hover:[filter:brightness(0)_invert(0.96)] ${
          big ? "h-[46%] w-[70%]" : l.small ? "h-[42%] w-[48%]" : "h-[52%] w-[76%]"
        }`}
      >
        <Image src={`/images/clients/${l.file}.webp`} alt={l.name} fill sizes={big ? "(max-width: 768px) 90vw, 400px" : "220px"} className="object-contain" />
      </div>
      <span className="pointer-events-none absolute inset-x-4 bottom-3 translate-y-3 text-center text-[0.7rem] leading-snug text-cream opacity-0 transition-all duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0 group-hover:opacity-100">
        {l.name}
      </span>
      {big && (
        <>
          <span className="label absolute left-4 top-4 text-[0.6rem] text-forest/45 transition-colors duration-500 group-hover:text-cream/60">
            {l.work}
          </span>
          <span className="label absolute right-4 top-4 text-[0.6rem] text-blush transition-transform duration-500 group-hover:translate-x-1">
            Read the story →
          </span>
        </>
      )}
    </>
  );
  const cls = `group relative flex items-center justify-center overflow-hidden rounded-[1.25rem] border border-forest/10 bg-cream transition-colors duration-500 hover:border-forest hover:bg-forest ${
    big ? "col-span-2 row-span-2" : ""
  }`;
  return l.slug ? (
    <Link href={`/work/${l.slug}`} className={cls} data-cursor="Read">
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function Clients() {
  return (
    <section id="clients" aria-labelledby="clients-title" className="bg-linen px-gutter py-[clamp(4rem,9vw,8rem)] text-forest">
      <div className="mb-14 grid grid-cols-12 items-end gap-6">
        <p className="label col-span-12 text-forest/60 md:col-span-3">(Our clients)</p>
        <h2 id="clients-title" className="display h-lg col-span-12 md:col-span-6">
          Names we have <em>written</em> for
        </h2>
        <p className="col-span-12 flex items-baseline gap-3 md:col-span-3 md:justify-end">
          <span className="display text-[clamp(3rem,6vw,5.5rem)] leading-none">{total}</span>
          <span className="label max-w-[9rem] text-forest/60">brands across India and the UAE</span>
        </p>
      </div>

      <div className="grid auto-rows-[8.5rem] grid-flow-dense grid-cols-2 gap-3 md:auto-rows-[9.5rem] md:grid-cols-4 lg:grid-cols-6">
        {logos.map((l) => (
          <Tile key={l.file} l={l} />
        ))}
        <a
          href="#contact"
          className="group col-span-2 flex flex-col justify-between rounded-[1.25rem] bg-forest p-5 text-cream transition-colors duration-500 hover:bg-blush hover:text-forest md:col-span-1"
          data-cursor="Write"
        >
          <span className="label text-[0.6rem] opacity-60">No. {String(total + 1).padStart(2, "0")}</span>
          <span className="display text-[1.6rem] italic leading-tight">
            Your brand, <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">next →</span>
          </span>
        </a>
      </div>

      <p className="mt-10 max-w-5xl text-[clamp(1.1rem,1.8vw,1.5rem)] leading-relaxed text-forest/70">
        <span className="label mr-3 align-middle text-forest/50">Also</span>
        {pending.map((p, i) => (
          <span key={p.name} className="display italic">
            {p.slug ? (
              <Link href={`/work/${p.slug}`} className="border-b border-forest/25 transition-colors hover:border-forest hover:text-forest">
                {p.name}
              </Link>
            ) : (
              p.name
            )}
            {i < pending.length - 1 && <span className="mx-2 not-italic text-blush">·</span>}
          </span>
        ))}
      </p>
    </section>
  );
}
