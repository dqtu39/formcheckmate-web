/**
 * Geometry for the squat drawing used in the hero, the three answers and the
 * link preview image. It is an illustration of the question the app asks (is
 * the hip below the knee?), not the app's own measurement.
 *
 * `depth` is how low the rep went, 0 to 100. The lifter faces right.
 */
export type Verdict = "high" | "close" | "deep";
export type Point = { x: number; y: number };

export const FLOOR = 372;

const ANKLE: Point = { x: 246, y: 352 };
const SHIN = 98;
const THIGH = 104;
const TORSO = 128;
/** How far the hip may sit from the knee line and still be too close to call. */
const CLOSE = 13;

const rad = (deg: number) => (deg * Math.PI) / 180;
const mix = (from: number, to: number, t: number) => from + (to - from) * t;
// Rounded so the server and the browser print the same markup.
const at = (x: number, y: number): Point => ({
  x: Math.round(x * 10) / 10,
  y: Math.round(y * 10) / 10,
});

export function squatPose(depth: number) {
  const t = Math.min(100, Math.max(0, depth)) / 100;
  const shin = rad(mix(14, 36, t));
  const thigh = rad(mix(58, -24, t));

  const knee = at(ANKLE.x + SHIN * Math.sin(shin), ANKLE.y - SHIN * Math.cos(shin));
  const hip = at(knee.x - THIGH * Math.cos(thigh), knee.y - THIGH * Math.sin(thigh));

  // The bar stays over the middle of the foot, so the lean follows the hip.
  const lean = Math.asin((ANKLE.x + 14 - hip.x) / TORSO);
  const shoulder = at(
    hip.x + TORSO * Math.sin(lean),
    hip.y - TORSO * Math.cos(lean),
  );
  const head = at(
    shoulder.x + 34 * Math.sin(lean * 0.7),
    shoulder.y - 34 * Math.cos(lean * 0.7),
  );
  const bar = at(shoulder.x - 8, shoulder.y + 2);
  const elbow = at(shoulder.x - 4, shoulder.y + 44);

  const below = hip.y - knee.y;
  const verdict: Verdict =
    below > CLOSE ? "deep" : below < -CLOSE ? "high" : "close";

  return {
    ankle: ANKLE,
    toe: { x: ANKLE.x + 44, y: 364 },
    knee,
    hip,
    shoulder,
    head,
    bar,
    elbow,
    verdict,
  };
}

/** One depth for each answer, for drawings that don't move. */
export const EXAMPLE_DEPTH: Record<Verdict, number> = {
  high: 36,
  close: 71,
  deep: 94,
};
