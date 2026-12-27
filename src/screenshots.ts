/**
 * The single register of screenshots that are REAL captures from the iOS app
 * running in the Simulator, each in light and dark mode.
 *
 * A name appears here only after the actual screen has been captured into
 * public/screenshots/ as <name>-light.png and <name>-dark.png. Do not add one
 * to make a layout look finished.
 *
 * Not captured, and why: the depth result and the correction card need a
 * completed analysis, which needs real side-on squat footage. The Simulator has
 * no camera, and the app's debug gallery draws those screens from made-up
 * numbers, so a capture of it would not be a real result. History waits for a
 * real history too.
 *
 * These files are cached for a year (vercel.json). When a screen changes, give
 * the new capture a new name instead of replacing the file.
 */
export type Shot = "home" | "placement";

/** Logical size of the captured PNGs, in points (iPhone 17 Pro, 1206×2622 @3x). */
export const SHOT_WIDTH = 402;
export const SHOT_HEIGHT = 874;

export function shotSrc(shot: Shot, mode: "light" | "dark"): string {
  return `/screenshots/${shot}-${mode}.png`;
}
