import Image from "next/image";
import { sizeOf, type Media } from "@/content/work";
import { LazyVideo } from "./LazyVideo";

/**
 * One case study image or video at its own aspect ratio (no cropping).
 * `strip` fixes the height instead of the width, for rows that scroll sideways.
 */
export function MediaFrame({
  m,
  sizes = "(max-width: 768px) 100vw, 50vw",
  strip = false,
  priority = false,
  className = "",
}: {
  m: Media;
  sizes?: string;
  strip?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const [w, h] = sizeOf(m.src);
  const dim = strip ? "h-[clamp(18rem,62vh,40rem)] w-auto max-w-none" : "h-auto w-full";

  if (m.video) {
    return (
      <figure className={`overflow-hidden ${className}`}>
        <LazyVideo src={m.video} poster={m.src} label={m.alt} once={m.once} controls={m.controls} width={w} height={h} className={`block ${dim}`} />
      </figure>
    );
  }

  const img = (
    <Image
      src={m.src}
      alt={m.alt}
      width={w}
      height={h}
      sizes={strip ? `${Math.round((w / h) * 62)}vh` : sizes}
      priority={priority}
      className={`block ${dim}`}
      style={m.position ? { objectPosition: m.position } : undefined}
    />
  );

  if (m.fit === "contain") {
    return (
      <figure className={`p-[7%] ${className}`} style={{ background: m.bg ?? "var(--cs-panel)" }}>
        {img}
      </figure>
    );
  }
  return <figure className={`overflow-hidden ${className}`}>{img}</figure>;
}
