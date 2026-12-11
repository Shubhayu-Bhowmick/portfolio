import { ImageResponse } from "next/og";

export const alt = "Shubhayu Bhowmick: I build AI tools that check their own work.";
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
          padding: 72,
          background: "#0e100f",
          color: "#f1f2ee",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ fontSize: 34, fontWeight: 600 }}>Shubhayu Bhowmick</div>
          <div style={{ fontSize: 26, color: "#8f948d" }}>AI engineer, India</div>
        </div>
        <div style={{ fontSize: 86, lineHeight: 1, letterSpacing: "-0.04em", maxWidth: 980 }}>
          I build AI tools that check their own work.
        </div>
      </div>
    ),
    size,
  );
}
