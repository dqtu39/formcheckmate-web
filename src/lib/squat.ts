import frames from "./squat-frames.json";

/**
 * The 3D squat in the hero: 33 pictures of one rep, standing to full depth,
 * rendered from the app's own figure (tools/lift-art in the app's repo).
 *
 * `hip` and `knee` are where those joints sit in each picture, in units where
 * the picture is FIGURE.width wide. `gap` is how far the hip is above the knee
 * in centimetres; below is negative. It illustrates the question the app asks,
 * not the app's own measurement.
 */
export type Verdict = "high" | "close" | "deep";

export const FIGURE = { width: 1000, height: 1742 };
export const LAST_FRAME = frames.length - 1;

/** Where the slider rests, and the picture in the page before scripts run. */
export const REST_FRAME = 30;

/** How far the hip may sit from knee level and still be too close to call. */
const CLOSE_CM = 4;

export function frameSrc(frame: number): string {
  return `/figures/squat/squat-${String(frame).padStart(2, "0")}.webp`;
}

export function squatFrame(frame: number) {
  const { hip, knee, gap } = frames[frame];
  const verdict: Verdict =
    gap > CLOSE_CM ? "high" : gap < -CLOSE_CM ? "deep" : "close";
  return {
    hip: { x: hip[0], y: hip[1] },
    knee: { x: knee[0], y: knee[1] },
    verdict,
  };
}
