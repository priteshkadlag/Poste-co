import type { MetadataRoute } from "next";
import { projects } from "@/content/work";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://posteandco.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/work", "/studio", "/contact"].map((p) => ({ url: `${base}${p}`, priority: p === "" ? 1 : 0.8 })),
    ...projects.map((p) => ({ url: `${base}/work/${p.slug}`, priority: 0.6 })),
  ];
}
