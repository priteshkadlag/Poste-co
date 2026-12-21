import Image from "next/image";

/**
 * Client wall, set as a sheet of postage stamps. Every logo comes from the designer pack's
 * "00 Client logos" folder, flattened to one ink tone (public/images/clients). `small` marks
 * low-resolution files the brief says to show small.
 *
 * Two rows drift in opposite directions (pure CSS, see .stamp-row in globals.css) and pause on
 * hover. Each stamp sits at a slight tilt, straightens on hover and takes an ink cancellation.
 * Clients with no logo file yet ride a third row as handwritten address labels.
 */
type Logo = { name: string; file: string; small?: boolean };

const logos: Logo[] = [
  { name: "JSF Industries", file: "jsf-industries" },
  { name: "Rudra Spiritual Pursuits", file: "rudra-spiritual-pursuits" },
  { name: "Pegara", file: "pegara" },
  { name: "Sailesh Singhania", file: "sailesh-singhania" },
  { name: "Ātisuto", file: "atisuto" },
  { name: "Crafts Council of Karnataka", file: "crafts-council-of-karnataka" },
  { name: "Carysil", file: "carysil" },
  { name: "Sternhagen Germany", file: "sternhagen" },
  { name: "Foodhall Cookery Studio", file: "foodhall-cookery-studio" },
  { name: "Formscape Global", file: "formscape-global" },
  { name: "Honar Group", file: "honar-group" },
  { name: "Casa Tito, House of Cards", file: "casa-tito" },
  { name: "The Creative Company", file: "the-creative-company" },
  { name: "Group Satellite", file: "group-satellite" },
  { name: "Aarambh", file: "aarambh" },
  { name: "Doree", file: "doree" },
  { name: "Little Nests Design Studio", file: "little-nests" },
  { name: "LOI", file: "loi" },
  { name: "Marine Nets by SK Fishnet Industries", file: "marine-nets" },
  { name: "Jaya Mehrotra", file: "jaya-mehrotra" },
  { name: "Spatial Wellness", file: "spatial-wellness" },
  { name: "Bhimthadi Jatra", file: "bhimthadi-jatra", small: true },
  { name: "KIAP, Kanzen Institute Asia-Pacific", file: "kiap", small: true },
];

/** Clients with no logo file in "00 Client logos" yet. Set in type until the files arrive. */
const pending = [
  "IMC Ladies' Wing",
  "Harsh Mariwala",
  "Sharrp Ventures",
  "Sokka Design Studio",
  "Space Alchemist",
  "Lateral Events",
  "ChildReach",
  "Vartika Sethi",
  "The Johri",
];

/** Stamp paper colours, cycled so neighbouring stamps never match. */
const papers = ["bg-cream", "bg-[#f6e7dc]", "bg-[#e9efe9]", "bg-[#f3ead8]"];
const tilts = [-3, 2, -1.5, 3.5, -2.5, 1, -4, 2.5];

const half = Math.ceil(logos.length / 2);
const rows = [logos.slice(0, half), logos.slice(half)];

function Stamp({ logo, index }: { logo: Logo; index: number }) {
  const no = String(index + 1).padStart(2, "0");
  return (
    <li
      className="stamp-item group relative mx-[clamp(0.6rem,1.4vw,1.25rem)] shrink-0"
      style={{ "--tilt": `${tilts[index % tilts.length]}deg` } as React.CSSProperties}
    >
      <div className="drop-shadow-[0_6px_10px_rgba(23,63,55,0.12)] transition-[filter] duration-500 group-hover:drop-shadow-[0_14px_22px_rgba(23,63,55,0.2)]">
        <div
          className={`stamp relative flex h-[clamp(9rem,12vw,11.5rem)] w-[clamp(13rem,18vw,17rem)] flex-col ${papers[index % papers.length]}`}
        >
          <div className="m-[6px] flex flex-1 flex-col border border-forest/20 px-4 pb-1.5 pt-3">
            <div className="relative flex-1">
              <div className={`absolute inset-0 m-auto ${logo.small ? "h-[70%] w-[55%]" : "h-[88%] w-[92%]"}`}>
                <Image
                  src={`/images/clients/${logo.file}.webp`}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 200px, 280px"
                  className="object-contain"
                />
              </div>
            </div>
            <div className="mt-1 flex items-baseline justify-between font-sans text-[0.5rem] uppercase tracking-[0.18em] text-forest/45">
              <span>Poste</span>
              <span>No. {no}</span>
            </div>
          </div>
          {/* ink cancellation, appears on hover */}
          <svg
            aria-hidden
            viewBox="0 0 120 60"
            className="pointer-events-none absolute -right-6 top-3 w-[60%] rotate-[-14deg] scale-90 text-blush opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-90"
            fill="none"
            stroke="currentColor"
          >
            <circle cx="26" cy="30" r="22" strokeWidth="1.6" />
            <circle cx="26" cy="30" r="15" strokeWidth="1" />
            <text x="26" y="33" textAnchor="middle" fill="currentColor" stroke="none" style={{ fontSize: 8, letterSpacing: "0.1em" }}>
              P&amp;CO
            </text>
            {[18, 26, 34, 42].map((y) => (
              <path key={y} d={`M52 ${y} q8 -4 16 0 t16 0 t16 0 t16 0`} strokeWidth="1.4" />
            ))}
          </svg>
        </div>
      </div>
    </li>
  );
}

export function Clients() {
  return (
    <section id="clients" aria-labelledby="clients-title" className="overflow-hidden bg-linen py-[clamp(4rem,9vw,8rem)] text-forest">
      <div className="mb-14 grid grid-cols-12 items-end gap-6 px-gutter">
        <p className="label col-span-12 text-forest/60 md:col-span-3">(Our clients)</p>
        <h2 id="clients-title" className="display h-lg col-span-12 md:col-span-7">
          Names we have <em>written</em> for
        </h2>
        <p className="col-span-12 max-w-[22rem] text-sm leading-relaxed text-forest/70 md:col-span-2">
          {logos.length + pending.length} brands, one stamp each. Hover to frank one.
        </p>
      </div>

      {/* Full list for screen readers; the rows below are decorative duplicates. */}
      <ul className="sr-only">
        {[...logos.map((l) => l.name), ...pending].map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>

      <div aria-hidden className="flex flex-col gap-[clamp(1.25rem,3vw,2.5rem)]">
        {rows.map((row, r) => (
          <div key={r} className="stamp-row" data-dir={r % 2 ? "right" : "left"}>
            {[0, 1].map((copy) => (
              <ul key={copy} className="stamp-track py-6">
                {row.map((l, i) => (
                  <Stamp key={l.file} logo={l} index={r * half + i} />
                ))}
              </ul>
            ))}
          </div>
        ))}

        <div className="stamp-row border-y border-forest/15" data-dir="left" data-speed="slow">
          {[0, 1].map((copy) => (
            <ul key={copy} className="stamp-track items-center py-5">
              {pending.map((n) => (
                <li key={n} className="flex shrink-0 items-center">
                  <span className="display px-[2.2vw] text-[clamp(1.4rem,2.6vw,2.4rem)] italic text-forest/75">{n}</span>
                  <span className="text-[0.7em] text-blush">✉</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
