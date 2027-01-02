const drawings = {
  clothes: (
    <>
      <path
        d="M72 28l18-6q10 11 20 0l18 6 25 23-15 16-10-7v42H72V60l-10 7-15-16z"
        className="fill-jodhpur-600"
      />
      <path d="M90 22q10 11 20 0l5 2q-15 17-30 0z" className="fill-saffron-500" />
      <path d="M47 51l15 16 5-4-15-16zM153 51l-15 16-5-4 15-16z" className="fill-saffron-500" />
      <path
        d="M72 74q7-6 14 0t14 0 14 0 14 0M72 83q7-6 14 0t14 0 14 0 14 0"
        className="fill-none stroke-sand-50"
        strokeWidth="3"
      />
      <path d="M75 108h50l7 36h-27l-5-20-5 20H68z" className="fill-maroon-700" />
      <path d="M75 108h50l1 7H74z" className="fill-saffron-500" />
    </>
  ),
  bottle: (
    <>
      <path d="M84 40h32v10q12 5 12 18v64q0 12-12 12H84q-12 0-12-12V68q0-13 12-18z" className="fill-jodhpur-600" />
      <path d="M78 78q11-7 22 0t22 0v53q0 7-7 7H85q-7 0-7-7z" className="fill-sand-50" opacity="0.35" />
      <rect x="80" y="22" width="40" height="20" rx="5" className="fill-maroon-700" />
      <path d="M90 22v20M100 22v20M110 22v20" className="stroke-saffron-500" strokeWidth="2.5" />
      <path
        d="M72 98q7-6 14 0t14 0 14 0 14 0M72 108q7-6 14 0t14 0 14 0 14 0"
        className="fill-none stroke-saffron-500"
        strokeWidth="3.5"
      />
      <path d="M148 62q11 14 11 21a11 11 0 01-22 0q0-7 11-21zM50 92q8 10 8 16a8 8 0 01-16 0q0-6 8-16z" className="fill-jodhpur-600" />
    </>
  ),
  towel: (
    <>
      <path d="M36 32h128" className="stroke-dusk-900" strokeWidth="6" strokeLinecap="round" />
      <path d="M118 30h24v84h-24z" className="fill-saffron-600" />
      <path d="M60 36q0-8 8-8h66q-8 0-8 8v94H60z" className="fill-saffron-500" />
      <path d="M60 98h66v6H60zM60 110h66v6H60z" className="fill-maroon-700" />
      <path
        d="M64 130v10M73 130v10M82 130v10M93 130v10M104 130v10M113 130v10M122 130v10"
        className="stroke-saffron-600"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g className="fill-sand-50">
        {[
          [93, 50],
          [82, 61],
          [104, 61],
          [71, 72],
          [93, 72],
          [115, 72],
          [82, 83],
          [104, 83],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3" />
        ))}
      </g>
    </>
  ),
  nails: (
    <>
      <g fill="#c98f63">
        <rect x="44" y="46" width="15" height="58" rx="7.5" />
        <rect x="61" y="32" width="15" height="70" rx="7.5" />
        <rect x="78" y="28" width="15" height="74" rx="7.5" />
        <rect x="95" y="38" width="15" height="64" rx="7.5" />
        <rect x="105" y="78" width="15" height="50" rx="7.5" transform="rotate(45 112 116)" />
        <path d="M44 84h66v34q0 18-18 18H62q-18 0-18-18z" />
      </g>
      <g className="fill-sand-50">
        <rect x="47.5" y="49" width="8" height="9" rx="3.5" />
        <rect x="64.5" y="35" width="8" height="9" rx="3.5" />
        <rect x="81.5" y="31" width="8" height="9" rx="3.5" />
        <rect x="98.5" y="41" width="8" height="9" rx="3.5" />
        <rect x="108.5" y="81" width="8" height="9" rx="3.5" transform="rotate(45 112 116)" />
      </g>
      <path d="M52 136h50v10H52z" className="fill-jodhpur-600" />
      <circle cx="151" cy="60" r="11" className="fill-none stroke-saffron-500" strokeWidth="5" />
      <path d="M144 42h14l4 5-11 10-11-10z" className="fill-jodhpur-600" />
      <circle cx="151" cy="55" r="25" className="fill-none stroke-maroon-700" strokeWidth="5" />
      <path d="M133.5 37.5l35 35" className="stroke-maroon-700" strokeWidth="5" />
    </>
  ),
} as const;

export type KitDrawing = keyof typeof drawings;

/** Small drawings of what players bring to training. Decorative: the text beside them says the same. */
export function KitIllustration({ name, className }: { name: KitDrawing; className?: string }) {
  return (
    <svg viewBox="0 0 200 160" aria-hidden="true" className={className}>
      <circle cx="100" cy="82" r="74" className="fill-sand-200" opacity="0.7" />
      {drawings[name]}
    </svg>
  );
}
