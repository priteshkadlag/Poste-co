import { Marquee } from "@/components/motion/Marquee";

const row1 = ["Sailesh Singhania", "IMC Ladies' Wing", "Sokka Design Studio", "Ātisuto", "Sharrp Ventures", "Harsh Mariwala", "Space Alchemist"];
const row2 = ["Crafts Council of Karnataka", "Sterhagen & Carysil", "Pegara", "Formscape Global", "JSF Industries", "KIAP", "Aura", "Honar Group", "The Johri", "Childreach"];

export function Clients() {
  return (
    <section id="clients" aria-label="Our clients" className="overflow-hidden bg-linen py-[clamp(4rem,9vw,8rem)] text-forest">
      <p className="label mb-10 px-gutter text-forest/60">(Our clients)</p>
      <ul className="sr-only">
        {[...row1, ...row2].map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <div aria-hidden className="space-y-2">
        <Marquee items={row1} className="display text-[clamp(2.5rem,6vw,6rem)] italic" />
        <Marquee items={row2} reverse className="display text-[clamp(2.5rem,6vw,6rem)] text-forest/40" />
      </div>
    </section>
  );
}
