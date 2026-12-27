import { ImageResponse } from "next/og";
import { config } from "@/config";
import { EXAMPLE_DEPTH, FLOOR, squatPose } from "@/lib/squat";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${config.appName}: squat depth check on your iPhone`;

// The hero drawing again, with its light-mode colours written out: this image
// is rendered without the stylesheet, so it can't use the tokens or SquatFigure.
const p = squatPose(EXAMPLE_DEPTH.deep);
const coral = "#f0532e";
const green = "#1b7332";
const plate = "#77777d";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#ffffff",
          color: "#111113",
          padding: "0 64px 0 72px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 600 }}>
          <div style={{ fontSize: 34, fontWeight: 600 }}>{config.appName}</div>
          <div
            style={{
              marginTop: 32,
              fontSize: 72,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              fontWeight: 700,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Film your squat.</span>
            <span style={{ color: "#c2410c" }}>Check your depth.</span>
          </div>
          <div style={{ marginTop: 32, fontSize: 28, color: "#515156" }}>
            Your video is never uploaded.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            background: "#f2f2f7",
            borderRadius: 36,
            padding: 24,
          }}
        >
          <svg
            width="400"
            height="387"
            viewBox="56 40 368 356"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={`M70 ${FLOOR}H410`} stroke="#aeaeb2" strokeWidth="2" />
            <circle cx={p.bar.x} cy={p.bar.y} r="46" stroke={plate} strokeWidth="11" />
            <path
              d={`M${p.toe.x} ${p.toe.y}L${p.ankle.x - 6} ${p.toe.y - 2}L${p.knee.x} ${p.knee.y}L${p.hip.x} ${p.hip.y}L${p.shoulder.x} ${p.shoulder.y}`}
              stroke={coral}
              strokeWidth="21"
            />
            <circle cx={p.head.x} cy={p.head.y} r="21" fill={coral} />
            <path
              d={`M70 ${p.knee.y}H410`}
              stroke="#111113"
              strokeWidth="2.5"
              strokeDasharray="1 8"
            />
            <path
              d={`M${p.hip.x} ${p.hip.y}V${p.knee.y}`}
              stroke={green}
              strokeWidth="5"
            />
            <circle
              cx={p.hip.x}
              cy={p.hip.y}
              r="11"
              fill="#ffffff"
              stroke={green}
              strokeWidth="6"
            />
          </svg>
        </div>
      </div>
    ),
    size,
  );
}
