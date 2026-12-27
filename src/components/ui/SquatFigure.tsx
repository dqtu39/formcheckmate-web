import { FLOOR, squatPose } from "@/lib/squat";

/** Side view of a lifter at the bottom of a rep, with a line at knee level. */
export function SquatFigure({
  depth,
  /** The moving hero drawing: labelled, with headroom to stand up in. */
  labels = false,
  className = "",
}: {
  depth: number;
  labels?: boolean;
  className?: string;
}) {
  const p = squatPose(depth);
  const [from, to] = labels ? [24, 456] : [70, 410];
  const tone = `var(--color-${p.verdict})`;

  return (
    <svg
      viewBox={labels ? "0 -14 480 404" : "56 40 368 345"}
      className={className}
      aria-hidden
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M${from} ${FLOOR}H${to}`} stroke="var(--color-line-strong)" strokeWidth="2" />

      {/* Barbell, end on */}
      <circle cx={p.bar.x} cy={p.bar.y} r="46" stroke="var(--color-plate)" strokeWidth="11" />

      <g stroke="var(--color-accent)" strokeWidth="21">
        <path d={`M${p.toe.x} ${p.toe.y}L${p.ankle.x - 6} ${p.toe.y - 2}L${p.knee.x} ${p.knee.y}L${p.hip.x} ${p.hip.y}L${p.shoulder.x} ${p.shoulder.y}`} />
        <path
          d={`M${p.shoulder.x} ${p.shoulder.y}L${p.elbow.x} ${p.elbow.y}L${p.bar.x + 14} ${p.bar.y + 8}`}
          strokeWidth="13"
        />
      </g>
      <circle cx={p.head.x} cy={p.head.y} r="21" fill="var(--color-accent)" />
      <circle cx={p.bar.x} cy={p.bar.y} r="6" fill="var(--color-plate)" />

      {/* Knee level, and how far the hip is from it */}
      <path
        d={`M${from} ${p.knee.y}H${to}`}
        stroke="var(--color-ink)"
        strokeWidth="2.5"
        strokeDasharray="1 8"
      />
      <path d={`M${p.hip.x} ${p.hip.y}V${p.knee.y}`} stroke={tone} strokeWidth="5" />
      <circle cx={p.knee.x} cy={p.knee.y} r="6.5" fill="var(--color-surface)" />
      <circle
        cx={p.hip.x}
        cy={p.hip.y}
        r="11"
        fill="var(--color-surface)"
        stroke={tone}
        strokeWidth="6"
      />

      {labels && (
        <g fill="var(--color-ink-2)" fontSize="17" fontWeight="600">
          <text x="456" y={p.knee.y - 11} textAnchor="end">
            Knee level
          </text>
          <text x={p.hip.x - 24} y={p.hip.y + 6} textAnchor="end">
            Hip
          </text>
        </g>
      )}
    </svg>
  );
}
