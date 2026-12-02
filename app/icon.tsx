import { ImageResponse } from "next/og";
import { brandSvgDataUri } from "@/lib/brandSvg";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  const mark = brandSvgDataUri("monogram", "#FFFAF4");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#173F37", borderRadius: 12 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mark} width={30} height={47} alt="" />
      </div>
    ),
    size,
  );
}
