import { cn } from "@/lib/cn";

/** Scalloped arch opening, drawn on a 400 x 300 grid. */
const ARCH =
  "M20 301V128A30 30 0 0 1 48 86A34 34 0 0 1 96 54A36 36 0 0 1 150 34C176 32 192 26 200 10C208 26 224 32 250 34A36 36 0 0 1 304 54A34 34 0 0 1 352 86A30 30 0 0 1 380 128V301";

/** Puts a jharokha (carved balcony window) arch around a photo; give the photo as children. */
export function JharokhaFrame({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("relative aspect-[4/3] overflow-hidden bg-sand-200", className)}>
      {children}
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px size-[calc(100%+2px)]"
      >
        <path d={`M0 0H400V301H0Z${ARCH}Z`} fillRule="evenodd" className="fill-sand-200" />
        <path d={ARCH} fill="none" strokeWidth="5" className="stroke-sand-50" />
        <path d={ARCH} fill="none" strokeWidth="1.5" className="stroke-maroon-700/50" />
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
