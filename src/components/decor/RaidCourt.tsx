/** Defenders, standing in an arc in their half: centre x, y. */
const defenders = [
  [960, 118],
  [1060, 176],
  [1120, 252],
  [1140, 335],
  [1108, 418],
  [1046, 478],
  [950, 508],
] as const;

/**
 * A kabaddi court seen from above, with one raid: over the middle line, past
 * the baulk and bonus lines, a touch, and home. ScrollMotion draws the path
 * ("data-draw"); without it, the finished path shows.
 */
export function RaidCourt({ className }: { className?: string }) {
  return (
    <svg data-draw viewBox="0 0 1300 620" aria-hidden="true" className={className}>
      <rect x="6" y="6" width="1288" height="608" rx="28" className="fill-jodhpur-700" />
      <g className="fill-none stroke-sand-50" strokeWidth="5" opacity="0.55">
        <path d="M40 40h1220v540H40zM40 94h1220M40 526h1220M650 40v540M296 94v432M1004 94v432" />
        <path d="M202 94v432M1098 94v432" strokeDasharray="20 14" />
      </g>
      <g className="fill-maroon-700 stroke-sand-50" strokeWidth="5">
        {defenders.map(([x, y]) => (
          <circle key={y} cx={x} cy={y} r="20" />
        ))}
      </g>
      <path
        data-draw-line
        pathLength="1"
        d="M470 330C560 240 640 230 730 262S880 330 940 270 1040 222 1096 250C1060 300 1020 318 960 352S800 452 700 424 570 400 520 440"
        className="fill-none stroke-saffron-500"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <circle cx="470" cy="330" r="24" className="fill-saffron-500 stroke-sand-50" strokeWidth="6" />
    </svg>
  );
}
