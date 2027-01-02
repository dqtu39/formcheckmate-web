/**
 * The single register of screenshots from the iOS app running in the
 * Simulator, each in light and dark mode. Nothing here is a mock-up.
 *
 * A name appears here only after the actual screen has been captured into
 * public/screenshots/ as <name>-light.webp and <name>-dark.webp. Do not add one
 * to make a layout look finished.
 *
 * `result`, `recap` and `start` show the app's built-in sample data, because
 * the Simulator has no camera. Where a visitor could take a number for a real
 * result, the page says "sample numbers" beside it (`note` in content.ts).
 *
 * These files are cached for a year (vercel.json). When a screen changes, give
 * the new capture a new name instead of replacing the file.
 */
export type Shot = "start" | "setup" | "result" | "not-scored" | "recap";

/** Logical size of the captures, in points (iPhone 17 Pro, 1206×2622 @3x). */
export const SHOT_WIDTH = 402;
export const SHOT_HEIGHT = 874;

export function shotSrc(shot: Shot, mode: "light" | "dark"): string {
  return `/screenshots/${shot}-${mode}.webp`;
}
