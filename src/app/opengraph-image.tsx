import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { config } from "@/config";
import { hero } from "@/content";
import { REST_FRAME, squatFrame } from "@/lib/squat";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${config.appName}: ${hero.headline.join(" ")}`;

// The hero figure at rest, with its light-mode colours written out: this image
// is rendered without the stylesheet. og-squat.png is that same frame as a PNG,
// because the renderer can't read WebP.
const { hip, knee } = squatFrame(REST_FRAME);
const green = "#1b7332";
const WIDTH = 460;
const HEIGHT = Math.round((WIDTH * 920) / 528);
/** The picture's empty headroom, cut off above the card. */
const CUT = 250;

export default async function OpengraphImage() {
  const png = await readFile(join(process.cwd(), "src/app/og-squat.png"), "base64");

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
          padding: "0 56px 0 72px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 560 }}>
          <div style={{ fontSize: 34, fontWeight: 600 }}>{config.appName}</div>
          <div
            style={{
              marginTop: 32,
              fontSize: 76,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              fontWeight: 700,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>{hero.headline[0]}</span>
            <span style={{ color: "#c2410c" }}>{hero.headline[1]}</span>
          </div>
          <div style={{ marginTop: 32, fontSize: 28, color: "#515156" }}>
            13 lifts. Your video is never uploaded.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            position: "relative",
            overflow: "hidden",
            width: WIDTH + 20,
            height: HEIGHT - CUT,
            background: "#f2f2f7",
            borderRadius: 36,
          }}
        >
          {/* eslint-disable-next-line jsx-a11y/alt-text -- drawn into a picture */}
          <img
            src={`data:image/png;base64,${png}`}
            width={WIDTH}
            height={HEIGHT}
            style={{ position: "absolute", left: 10, top: -CUT }}
          />
          <svg
            width={WIDTH}
            height={HEIGHT}
            viewBox="0 0 1000 1742"
            fill="none"
            strokeLinecap="round"
            style={{ position: "absolute", left: 10, top: -CUT }}
          >
            <path
              d={`M20 ${knee.y}H980`}
              stroke="#111113"
              strokeWidth="9"
              strokeDasharray="1 30"
            />
            <path d={`M${hip.x} ${hip.y}V${knee.y}`} stroke={green} strokeWidth="18" />
            <circle cx={hip.x} cy={hip.y} r="32" fill="#ffffff" stroke={green} strokeWidth="19" />
          </svg>
        </div>
      </div>
    ),
    size,
  );
}
