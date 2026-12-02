import { Placeholder } from "@/components/motion/Placeholder";
import { Handwriting } from "@/components/motion/Handwriting";
import { RevealText } from "@/components/motion/RevealText";

export function Founder() {
  return (
    <section id="founder" className="bg-cream px-gutter py-[clamp(5rem,12vw,10rem)] text-forest">
      <div className="grid grid-cols-12 items-center gap-y-12 md:gap-x-10">
        <div className="col-span-12 md:col-span-5">
          <div className="stamp mx-auto aspect-[4/5] w-[85%] -rotate-2 bg-sand md:w-full">
            <Placeholder tone="sage" label="Portrait of Riddhika Shah" src="/images/studio/riddhika-shah.webp" alt="Riddhika Shah, founder of Poste and Co" position="center 25%" sizes="(max-width: 768px) 85vw, 40vw" className="h-full w-full" />
          </div>
        </div>
        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <p className="label mb-6 text-forest/60">Founder &amp; creative visionary</p>
          <RevealText className="display h-xl">Riddhika Shah</RevealText>
          <p className="mt-8 max-w-lg text-ink/75">
            Riddhika has years of industry experience and a formal certification in digital marketing from the Indian
            School of Business. She founded Poste and Co in 2018.
          </p>
          <Handwriting text="Riddhika" className="mt-10 text-6xl text-forest md:text-7xl" duration={1.6} />
        </div>
      </div>
    </section>
  );
}
