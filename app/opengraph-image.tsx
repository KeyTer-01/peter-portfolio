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
          background: "#0f0d0b",
          backgroundImage: "radial-gradient(circle at 80% 85%, rgba(247,103,59,0.22), transparent 55%)",
          color: "#f4eee4",
        }}
      >
        <div style={{ display: "flex", color: "#f7673b", fontSize: 24, letterSpacing: 6 }}>AVAILABLE FOR OPPORTUNITIES</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 150, lineHeight: 1, fontWeight: 300 }}>Peter</div>
          <div style={{ display: "flex", fontSize: 150, lineHeight: 1, fontStyle: "italic", color: "#d3b992" }}>Babalola.</div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#b2ada5" }}>{site.title} · React · Next.js · React Native</div>
      </div>
    ),
    size,
  );
}
