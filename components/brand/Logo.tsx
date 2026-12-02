// Poste & Co. logo system, exported from logo2.pdf into /public/brand/*.svg.
// Each mark is drawn with a CSS mask, so it takes the current text colour
// (forest on light sections, cream on dark ones). Size it with a height class, e.g. "h-5".

export const BRAND_NAME = "Poste & Co.";

const MARKS = {
  wordmark: { src: "/brand/wordmark.svg", ratio: 6.826 },
  monogram: { src: "/brand/monogram.svg", ratio: 0.642 },
  seal: { src: "/brand/seal.svg", ratio: 1.034 },
  stamp: { src: "/brand/stamp.svg", ratio: 0.825 },
} as const;

export type LogoVariant = keyof typeof MARKS;

type Props = {
  variant?: LogoVariant;
  className?: string;
  /** Set to true when the logo sits next to text that already names the brand */
  decorative?: boolean;
};

export function Logo({ variant = "wordmark", className = "h-5", decorative = false }: Props) {
  const { src, ratio } = MARKS[variant];
  const mask = `url(${src}) center / contain no-repeat`;
  return (
    <span
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : BRAND_NAME}
      aria-hidden={decorative || undefined}
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{ aspectRatio: ratio, mask, WebkitMask: mask }}
    />
  );
}
