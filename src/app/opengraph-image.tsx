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
          {/* The app mark, drawn rather than typed — a glyph here forces a
              dynamic font fetch that fails during the build. Geometry is kept
              in sync with components/ui/Logo.tsx by hand; Satori can't take a
              className, so it can't reuse that component directly. */}
          <svg width="64" height="64" viewBox="0 0 1024 1024">
            <rect width="1024" height="1024" rx="225" fill="#231a18" />
            <g fill="#f2f2f5">
              <rect x="145" y="429" width="735" height="37" rx="18.5" />
              <rect x="265" y="327" width="52" height="237" rx="26" />
              <rect x="707" y="327" width="52" height="237" rx="26" />
              <rect x="170" y="277" width="67" height="337" rx="33.5" />
              <rect x="787" y="277" width="67" height="337" rx="33.5" />
            </g>
            <path
              d="M255 745C360 690 450 630 535 622C625 616 705 670 768 726L812 618"
              fill="none"
              stroke="#ff6b35"
              strokeWidth="40"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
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
