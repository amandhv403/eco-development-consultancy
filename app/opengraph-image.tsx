import { ImageResponse } from "next/og";
import { brand } from "@/lib/brand";

export const alt = `${brand.name} — ${brand.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(160deg, #183C2E 0%, #315B43 100%)",
          padding: 72,
          color: "#FAF9F5",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, textTransform: "uppercase", color: "#E9E3D4" }}>
          {brand.tagline}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>From Vision to Reality.</div>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05, color: "#C6F432" }}>From Development to Growth.</div>
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#E9E3D4" }}>{brand.name} · {brand.country}</div>
      </div>
    ),
    { ...size }
  );
}
