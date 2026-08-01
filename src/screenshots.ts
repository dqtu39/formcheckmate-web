/**
 * The single register of screenshots that are REAL captures from the iOS app
 * running in the Simulator.
 *
 * A filename appears here only after the actual screen has been captured into
 * public/screenshots/. Anything not listed resolves to null, and the component
 * asking for it renders without a device frame rather than showing a mockup
 * dressed up as a screenshot. Do not add a filename to make a layout look
 * finished — capture the screen, or let the frame stay off.
 *
 * Not captured, and why: results.png, correction.png, capture-cue.png and
 * compare.png all require a completed analysis, which requires real side-on
 * barbell footage. The Simulator has no camera and its photo library is empty,
 * so these screens cannot be reached. Supply a real recording on a device,
 * capture them, and add the filenames here.
 */
const captured = new Set<string>([
  "home.png",
  "placement.png",
]);

/** Logical size of the captured PNGs, in points (iPhone 17 Pro, 1206×2622 @3x). */
export const SHOT_WIDTH = 402;
export const SHOT_HEIGHT = 874;

export function shot(file: string): string | null {
  return captured.has(file) ? `/screenshots/${file}` : null;
}
