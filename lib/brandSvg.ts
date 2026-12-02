import { readFileSync } from "node:fs";
import { join } from "node:path";

/** Read a logo SVG from /public/brand, recolour it, and return a data URI for next/og images. */
export function brandSvgDataUri(name: "wordmark" | "monogram" | "seal" | "stamp", color: string) {
  const svg = readFileSync(join(process.cwd(), "public", "brand", `${name}.svg`), "utf8")
    .replaceAll("currentColor", color)
    // glyph paths without their own fill inherit it from the root element
    .replace("<svg ", `<svg fill="${color}" `);
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
