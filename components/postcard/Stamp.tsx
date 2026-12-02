type Props = { children: React.ReactNode; className?: string; tone?: string };

/** Perforated postage-stamp frame. */
export function Stamp({ children, className = "", tone = "bg-cream" }: Props) {
  return (
    <div className={`stamp ${tone} ${className}`}>
      <div className="h-full w-full">{children}</div>
    </div>
  );
}
