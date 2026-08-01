import { ImageResponse } from "next/og";
import { config } from "@/config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${config.appName} — barbell form analysis on your iPhone`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#0a0a0b",
          padding: "80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "#ff6b35",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Drawn, not typed — a glyph here forces a dynamic font fetch
                that fails during the build. */}
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12.5 9.5 18 20 6.5" />
            </svg>
          </div>
          <div style={{ fontSize: 34, color: "#f5f5f7", fontWeight: 600 }}>
            {config.appName}
          </div>
        </div>

        <div
          style={{
            marginTop: 48,
            fontSize: 78,
            lineHeight: 1.1,
            color: "#f5f5f7",
            fontWeight: 700,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <span>Film one set.</span>
          <span style={{ color: "#ff6b35" }}>Get one thing to fix.</span>
        </div>

        <div style={{ marginTop: 40, fontSize: 28, color: "rgba(245,245,247,0.62)" }}>
          On-device form analysis · Squat · Deadlift · Bench
        </div>
      </div>
    ),
    size,
  );
}
