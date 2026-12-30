import { cn } from "@/lib/cn";

/** Scalloped arch opening, drawn on a grid 400 wide and `height` tall. */
const arch = (height: number) =>
  `M20 ${height + 1}V128A30 30 0 0 1 48 86A34 34 0 0 1 96 54A36 36 0 0 1 150 34C176 32 192 26 200 10C208 26 224 32 250 34A36 36 0 0 1 304 54A34 34 0 0 1 352 86A30 30 0 0 1 380 128V${height + 1}`;

/** Puts a jharokha (carved balcony window) arch around a photo; give the photo as children. */
export function JharokhaFrame({
  portrait,
  ratio,
  className,
  children,
}: {
  portrait?: boolean;
  /** Width divided by height, to fit a photo exactly instead of cropping it to 4:3 or 4:5. */
  ratio?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const height = portrait ? 500 : 300;
  const opening = arch(height);
  return (
    <div className={cn("relative overflow-hidden bg-sand-200", portrait ? "aspect-[4/5]" : "aspect-[4/3]", className)}
      style={{ aspectRatio: ratio }}
    >
      {children}
      <svg
        viewBox={`0 0 400 ${height}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px size-[calc(100%+2px)]"
      >
        <path d={`M0 0H400V${height + 1}H0Z${opening}Z`} fillRule="evenodd" className="fill-sand-200" />
        <path d={opening} fill="none" strokeWidth="5" className="stroke-sand-50" />
        <path d={opening} fill="none" strokeWidth="1.5" className="stroke-maroon-700/50" />
        {[42, 358].map((x) => (
          <g key={x} className="fill-maroon-700/45">
            <circle cx={x} cy="36" r="3.5" />
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <circle key={a} cx={x} cy="26" r="2.2" transform={`rotate(${a} ${x} 36)`} />
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}
