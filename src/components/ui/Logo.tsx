/**
 * The app mark: a barbell with the bar-path trace swinging beneath it.
 *
 * Redrawn as vector from the shipped icon
 * (FormCheckMate/Resources/Assets.xcassets/AppIcon.appiconset/AppIcon.png)
 * so it stays crisp at header size. The raster original is still the favicon
 * and apple-touch-icon: if the icon is redesigned, update this file and
 * public/app-icon.png together.
 *
 * Hidden from screen readers, because the name is always written beside it.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="128 258 768 516" className={className} aria-hidden>
      {/* Barbell: bar, then the inner and outer plates on each side */}
      <g fill="currentColor">
        <rect x="145" y="429" width="735" height="37" rx="18.5" />
        <rect x="265" y="327" width="52" height="237" rx="26" />
        <rect x="707" y="327" width="52" height="237" rx="26" />
        <rect x="170" y="277" width="67" height="337" rx="33.5" />
        <rect x="787" y="277" width="67" height="337" rx="33.5" />
      </g>

      {/* Bar path: the trace the bar leaves through the rep */}
      <path
        d="M255 745C360 690 450 630 535 622C625 616 705 670 768 726L812 618"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="40"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
