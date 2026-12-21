import Image from "next/image";

/**
 * Logo wall. Every logo comes from the designer pack's "00 Client logos" folder,
 * flattened to one ink tone (public/images/clients). `small` marks low-resolution files
 * the brief says to show small.
 */
const logos: { name: string; file: string; small?: boolean }[] = [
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

export function Clients() {
  return (
    <section id="clients" aria-labelledby="clients-title" className="bg-linen px-gutter py-[clamp(4rem,9vw,8rem)] text-forest">
      <div className="mb-12 grid grid-cols-12 items-end gap-6">
        <p className="label col-span-12 text-forest/60 md:col-span-3">(Our clients)</p>
        <h2 id="clients-title" className="display h-lg col-span-12 md:col-span-9">
          Names we have <em>written</em> for
        </h2>
      </div>
      <ul className="grid grid-cols-2 border-l border-t border-forest/15 sm:grid-cols-3 lg:grid-cols-5">
        {logos.map((l) => (
          <li key={l.file} className="group flex aspect-[3/2] items-center justify-center border-b border-r border-forest/15">
            <div className={`relative ${l.small ? "h-[38%] w-[45%]" : "h-[52%] w-[72%]"}`}>
              <Image
                src={`/images/clients/${l.file}.webp`}
                alt={l.name}
                fill
                sizes="240px"
                className="object-contain opacity-80 transition-opacity duration-500 group-hover:opacity-100"
              />
            </div>
          </li>
        ))}
        {pending.map((n) => (
          <li key={n} className="flex aspect-[3/2] items-center justify-center border-b border-r border-forest/15 p-[10%] text-center">
            <span className="display text-[clamp(1.1rem,1.6vw,1.6rem)] italic leading-tight text-forest/70">{n}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
