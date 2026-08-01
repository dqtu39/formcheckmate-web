/**
 * The app mark: a barbell with the bar-path trace swinging beneath it.
 *
 * Redrawn as vector from the shipped icon
 * (FormCheckMate/Resources/Assets.xcassets/AppIcon.appiconset/AppIcon.png)
 * so it stays crisp at nav size. The raster original is still the favicon and
 * apple-touch-icon — if the icon is ever redesigned, this file and
 * public/app-icon.png have to be updated together.
 *
 * `plate` draws the icon's rounded dark background. Keep it on where the icon
 * is standing in for the App Store listing; turn it off in the nav and footer,
 * where a dark plate on a dark page reads as a smudge and the bare mark has
 * far more contrast.
 *
 * Coordinates are in the source artwork's 1024 space either way.
 */
export function Logo({
  className = "",
  plate = true,
  id = "fcm-logo",
}: {
  className?: string;
  plate?: boolean;
  id?: string;
}) {
  // Gradient ids are document-global, so each instance needs its own.
  const gradientId = `${id}-bg`;

  return (
    <svg
      // Without the plate, crop to the artwork's bounds so the mark isn't
      // swimming in the icon's padding.
      viewBox={plate ? "0 0 1024 1024" : "128 258 768 516"}
      className={className}
      role="img"
      aria-label="FormCheckMate"
    >
      {plate && (
        <>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1b1b1d" />
              <stop offset="1" stopColor="#2b1d18" />
            </linearGradient>
          </defs>
          <rect
            width="1024"
            height="1024"
            rx="225"
            fill={`url(#${gradientId})`}
          />
        </>
      )}

      {/* Barbell — bar, then the inner and outer plates on each side */}
      <g fill="currentColor">
        <rect x="145" y="429" width="735" height="37" rx="18.5" />
        <rect x="265" y="327" width="52" height="237" rx="26" />
        <rect x="707" y="327" width="52" height="237" rx="26" />
        <rect x="170" y="277" width="67" height="337" rx="33.5" />
        <rect x="787" y="277" width="67" height="337" rx="33.5" />
      </g>

      {/* Bar path — the trace the bar leaves through the rep */}
      <path
        d="M255 745C360 690 450 630 535 622C625 616 705 670 768 726L812 618"
        fill="none"
        stroke="#ff6b35"
        strokeWidth="40"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
