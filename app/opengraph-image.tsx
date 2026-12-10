import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.title}`;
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
          background: "#080d0e",
          backgroundImage: "radial-gradient(circle at 80% 85%, rgba(247,103,59,0.22), transparent 55%)",
          color: "#e8f1f0",
        }}
      >
        <div style={{ display: "flex", color: "#36e2d7", fontSize: 24, letterSpacing: 6 }}>AVAILABLE FOR OPPORTUNITIES</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 150, lineHeight: 1, fontWeight: 300 }}>Peter</div>
          <div style={{ display: "flex", fontSize: 150, lineHeight: 1, fontStyle: "italic", color: "#a6bec9" }}>Babalola.</div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#a5adac" }}>{site.title} · React · Next.js · React Native</div>
      </div>
    ),
    size,
  );
}
