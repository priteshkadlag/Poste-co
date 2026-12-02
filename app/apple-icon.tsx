import { ImageResponse } from "next/og";
import { brandSvgDataUri } from "@/lib/brandSvg";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const mark = brandSvgDataUri("monogram", "#FFFAF4");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#173F37" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mark} width={77} height={120} alt="" />
      </div>
    ),
    size,
  );
}
