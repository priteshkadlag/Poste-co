"use client";

import { useEffect, useRef } from "react";

/**
 * Muted inline video that downloads nothing until it scrolls into view (preload="none").
 * `once` plays a single time and holds the last frame; otherwise it loops and pauses off screen.
 * Visitors who prefer reduced motion get the poster and the controls instead of autoplay.
 */
export function LazyVideo({
  src,
  poster,
  label,
  once = false,
  controls = false,
  className = "",
  width,
  height,
}: {
  src: string;
  poster: string;
  label: string;
  once?: boolean;
  controls?: boolean;
  className?: string;
  width?: number;
  height?: number;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.controls = true;
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          v.play().catch(() => {});
          if (once) io.disconnect();
        } else if (!v.paused) {
          v.pause();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [once]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      width={width}
      height={height}
      muted
      playsInline
      preload="none"
      loop={!once}
      controls={controls}
      className={className}
    />
  );
}
