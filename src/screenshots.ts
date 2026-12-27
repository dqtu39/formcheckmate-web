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
 * Not captured, and why: results-depth.png and correction.png need a completed
 * analysis, which needs real side-on squat footage. The Simulator has no camera,
 * and the app's debug gallery draws those screens from made-up numbers, so a
 * capture of it would not be a real result. Film a set on a device, capture
 * them, and add the filenames here. history.png is only reachable in the
 * Simulator with seeded demo data, so it waits for a real history too.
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
