import Image from "next/image";

const tones = {
  forest: "from-forest via-[#2a5a4f] to-forest-deep text-cream",
  blush: "from-blush via-[#f0c3b1] to-[#d98f74] text-forest",
  sand: "from-sand via-[#efe5d4] to-[#d8c7aa] text-forest",
  sage: "from-sage via-[#b3c1be] to-[#7b8f8b] text-forest",
} as const;

export type Tone = keyof typeof tones;

/**
 * Shows a photo when `src` is given, otherwise a gradient stand-in.
 * `fit="contain"` suits phone screenshots and posters that must not be cropped.
 */
export function Placeholder({
  tone = "sand",
  label = "Image",
  className = "",
  showLabel = true,
  src,
  alt,
  fit = "cover",
  position = "center",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
}: {
  tone?: Tone;
  label?: string;
  className?: string;
  showLabel?: boolean;
  src?: string;
  alt?: string;
  fit?: "cover" | "contain";
  position?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (src) {
    const positioned = className.split(/\s+/).some((c) => c === "absolute" || c === "fixed");
    return (
      <div className={`${positioned ? "" : "relative"} overflow-hidden bg-gradient-to-br ${tones[tone]} ${className}`}>
        <Image
          src={src}
          alt={alt ?? label}
          fill
          sizes={sizes}
          priority={priority}
          className={fit === "contain" ? "object-contain p-[6%]" : "object-cover"}
          style={{ objectPosition: position }}
        />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`${label} (placeholder)`}
      data-label={showLabel ? label : ""}
      className={`placeholder-img bg-gradient-to-br ${tones[tone]} ${className}`}
    >
      <div className="absolute inset-0 opacity-40 mix-blend-soft-light [background:radial-gradient(circle_at_30%_20%,white,transparent_55%)]" />
    </div>
  );
}
