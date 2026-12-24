/** Tall palace blocks behind the main wall: x, y, width. */
const palace = [
  [500, 84, 70],
  [570, 62, 96],
  [666, 44, 88],
  [754, 66, 104],
  [858, 54, 62],
  [920, 82, 70],
] as const;

/** Rounded bastions along the wall: centre x, top y, half width. */
const bastions = [
  [404, 104, 30],
  [476, 98, 26],
  [1010, 96, 28],
  [1082, 108, 32],
] as const;

/** Domed pavilions on the roofline: centre x, base y, scale. */
const chhatris = [
  [524, 84, 0.8],
  [594, 62, 0.9],
  [644, 62, 0.9],
  [710, 44, 1.25],
  [780, 66, 0.9],
  [832, 66, 0.9],
  [889, 54, 1],
  [962, 82, 0.8],
] as const;

const cityHouses = [
  [0, 34, 46],
  [46, 24, 38],
  [84, 40, 52],
  [136, 28, 44],
  [180, 44, 40],
  [220, 30, 56],
  [276, 38, 42],
  [318, 24, 50],
  [368, 34, 40],
  [408, 22, 54],
  [462, 30, 44],
  [506, 20, 60],
  [566, 28, 40],
  [606, 18, 58],
  [664, 26, 46],
  [710, 20, 52],
  [762, 30, 42],
  [804, 20, 56],
  [860, 28, 48],
  [908, 22, 44],
  [952, 34, 52],
  [1004, 24, 40],
  [1044, 36, 50],
  [1094, 26, 46],
  [1140, 42, 44],
  [1184, 28, 56],
  [1240, 38, 42],
  [1282, 26, 50],
  [1332, 44, 46],
  [1378, 30, 62],
] as const;

function crenels(from: number, to: number, y: number) {
  let d = "";
  for (let x = from; x + 5 <= to; x += 10) d += `M${x} ${y + 1}v-5a2.5 2.5 0 0 1 5 0v5z`;
  return d;
}

/** Stylised Mehrangarh Fort above the blue city; the lowest edge blends into the footer. */
export function FortSilhouette() {
  return (
    <svg
      viewBox="0 0 1440 220"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className="pointer-events-none block h-32 w-full sm:h-44 lg:aspect-[1440/220] lg:h-auto"
    >
      <path
        d="M0 176C120 150 210 168 320 148S520 150 640 140 900 146 1040 142 1290 158 1440 138V220H0Z"
        className="fill-sand-300/50"
      />
      <g className="fill-jodhpur-600" opacity="0.42">
        {/* Rock the fort stands on */}
        <path d="M262 220L300 192L326 186L346 162L372 156L380 136H1106L1118 158L1146 166L1160 188L1200 196L1236 220Z" />
        <path d="M396 112H1092V150H396Z" />
        <path d={crenels(436, 1050, 112)} />
        {palace.map(([x, y, w]) => (
          <g key={x}>
            <path d={`M${x} ${y}h${w}V130h-${w}z`} />
            <path d={`M${x - 3} ${y}h${w + 6}v4h-${w + 6}z`} />
          </g>
        ))}
        {bastions.map(([x, y, r]) => (
          <g key={x}>
            <path d={`M${x - r} ${y}h${2 * r}l5 58h-${2 * r + 10}z`} />
            <path d={crenels(x - r, x + r, y)} />
          </g>
        ))}
        {chhatris.map(([x, y, s]) => (
          <path
            key={x}
            transform={`translate(${x} ${y}) scale(${s})`}
            d="M-12 1V-1H12V1ZM-10 0V-12H-8V0ZM-1 0V-12H1V0ZM8 0V-12H10V0ZM-13 -12H13V-14H-13ZM-10 -14C-10 -22 -4 -24 0 -29C4 -24 10 -22 10 -14ZM-0.7 -28H0.7V-34H-0.7Z"
          />
        ))}
      </g>
      {/* Palace windows */}
      <g className="fill-sand-50/70">
        {palace.map(([x, y, w]) =>
          Array.from({ length: Math.floor((w - 10) / 14) }, (_, i) => (
            <path key={`${x}-${i}`} d={`M${x + 9 + i * 14} ${y + 22}v-6a3 3.5 0 0 1 6 0v6z`} />
          )),
        )}
      </g>
      <g className="fill-jodhpur-600" opacity="0.75">
        {cityHouses.map(([x, h, w]) => (
          <path key={x} d={`M${x} ${212 - h}h${w + 0.5}V220h-${w + 0.5}z`} />
        ))}
      </g>
      <g className="fill-saffron-300/80">
        {cityHouses.map(([x, h, w], i) =>
          i % 3 === 1 ? null : <path key={x} d={`M${x + w / 2 - 2} ${225 - h}h4v5h-4z`} />,
        )}
      </g>
      <path d="M0 212C240 200 420 214 720 206S1220 212 1440 202V221H0Z" className="fill-dusk-900" />
    </svg>
  );
}
