import { ImageResponse } from "next/og";
import { brandSvgDataUri } from "@/lib/brandSvg";

export const alt = "Poste & Co.: brand, content and design studio, Mumbai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  const wordmark = brandSvgDataUri("wordmark", "#FFFAF4");
  const seal = brandSvgDataUri("seal", "#E8A78F");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#173F37", color: "#FFFAF4", padding: 72, fontFamily: "serif" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={wordmark} width={410} height={60} alt="" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={seal} width={150} height={145} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 88, lineHeight: 1 }}>
          <span>The world before us</span>
          <span style={{ fontStyle: "italic", color: "#E8A78F" }}>is a postcard.</span>
        </div>
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#93A5A2" }}>BRAND · CONTENT · DESIGN · MUMBAI, EST. 2018</div>
      </div>
    ),
    size,
  );
}
