/**
 * Decorative Christmas set for the opening scene, drawn in SVG (no image files):
 * satin waves with gold edges, warm bokeh lights, a ribbon bow, hanging ornaments,
 * the Santa hat and the two Christmas trees that sway in the corners.
 * Everything here is aria-hidden and purely visual.
 */

export function SantaHat({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 72 60" aria-hidden="true">
      <defs>
        <linearGradient id="tn-hat-red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0504f" />
          <stop offset=".55" stopColor="#c81f2c" />
          <stop offset="1" stopColor="#7d0d17" />
        </linearGradient>
        <radialGradient id="tn-hat-fur" cx=".4" cy=".3" r=".8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e6dfd8" />
        </radialGradient>
      </defs>
      <path d="M12 46 C 15 26, 30 8, 50 8 C 60 8, 66 16, 63 27 C 58 20, 50 21, 47 30 L 45 46 Z" fill="url(#tn-hat-red)" />
      <path d="M22 40 C 26 26, 36 15, 50 12" fill="none" stroke="#ff8a86" strokeOpacity=".35" strokeWidth="2" strokeLinecap="round" />
      <rect x="5" y="40" width="48" height="14" rx="7" fill="url(#tn-hat-fur)" />
      <path d="M10 47 h38" stroke="#d9d0c7" strokeWidth="1" strokeDasharray="2 3" strokeLinecap="round" />
      <circle cx="63" cy="30" r="7.5" fill="url(#tn-hat-fur)" />
      <circle cx="61" cy="28" r="2.2" fill="#fff" />
    </svg>
  );
}

function Ornament({ className, color }: { className: string; color: "red" | "gold" }) {
  const id = "tn-orn-" + color;
  return (
    <svg className={className} viewBox="0 0 100 240" aria-hidden="true">
      <defs>
        <radialGradient id={id} cx=".35" cy=".32" r=".75">
          {color === "red" ? (
            <>
              <stop offset="0" stopColor="#ff6f7c" />
              <stop offset=".35" stopColor="#c11d33" />
              <stop offset="1" stopColor="#4d0613" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#fff3d4" />
              <stop offset=".35" stopColor="#d8b06a" />
              <stop offset="1" stopColor="#6e4c1c" />
            </>
          )}
        </radialGradient>
        <linearGradient id={id + "-cap"} x1="0" x2="1">
          <stop offset="0" stopColor="#8f6c35" />
          <stop offset=".5" stopColor="#f2dca8" />
          <stop offset="1" stopColor="#8f6c35" />
        </linearGradient>
      </defs>
      <line x1="50" y1="0" x2="50" y2="128" stroke="#c8a56a" strokeOpacity=".7" strokeWidth="1.2" />
      <path d="M44 126 a6 6 0 0 1 12 0" fill="none" stroke="#c8a56a" strokeWidth="2" />
      <rect x="40" y="128" width="20" height="12" rx="2" fill={"url(#" + id + "-cap)"} />
      <circle cx="50" cy="182" r="44" fill={"url(#" + id + ")"} />
      <ellipse cx="36" cy="164" rx="10" ry="6" fill="#fff" fillOpacity=".45" transform="rotate(-35 36 164)" />
      <path d="M12 190 C 30 200, 70 200, 88 190" fill="none" stroke="#f2dca8" strokeOpacity=".35" strokeWidth="1.5" />
    </svg>
  );
}

/* ---------- Árvore de Natal ---------- */

type Ball = [x: number, y: number, r: number, tone: "wine" | "gold"];
type Tier = { d: string; garland: string; balls: Ball[]; lights: [number, number][]; snow: string };

// Four layered tiers, drawn from the base up so each one overlaps the one below it.
const TIERS: Tier[] = [
  {
    d: "M100 150 C 80 184, 50 222, 12 248 Q 32 259, 52 251 Q 76 262, 100 254 Q 124 262, 148 251 Q 168 259, 188 248 C 150 222, 120 184, 100 150 Z",
    garland: "M26 236 Q 100 206, 174 230",
    balls: [[40, 240, 6, "wine"], [78, 226, 5, "gold"], [124, 232, 6, "wine"], [160, 241, 5.5, "gold"]],
    lights: [[34, 232], [58, 223], [94, 216], [140, 222], [166, 228]],
    snow: "M101 154 C 112 174, 130 198, 152 220",
  },
  {
    d: "M100 108 C 84 136, 60 168, 30 194 Q 46 204, 62 197 Q 80 206, 100 199 Q 120 206, 138 197 Q 154 204, 170 194 C 140 168, 116 136, 100 108 Z",
    garland: "M40 182 Q 100 158, 160 178",
    balls: [[54, 187, 5, "gold"], [100, 172, 5.5, "wine"], [146, 185, 5, "wine"]],
    lights: [[46, 178], [74, 167], [124, 166], [152, 174]],
    snow: "M101 112 C 110 128, 124 148, 140 166",
  },
  {
    d: "M100 66 C 88 88, 70 116, 48 140 Q 60 149, 72 143 Q 86 151, 100 145 Q 114 151, 128 143 Q 140 149, 152 140 C 130 116, 112 88, 100 66 Z",
    garland: "M58 130 Q 100 112, 142 126",
    balls: [[72, 133, 4.6, "wine"], [124, 121, 4.2, "gold"]],
    lights: [[64, 126], [90, 117], [112, 116], [136, 122]],
    snow: "M101 70 C 108 84, 118 100, 130 114",
  },
  {
    d: "M100 34 C 92 52, 80 72, 66 92 Q 74 98, 82 94 Q 91 100, 100 95 Q 109 100, 118 94 Q 126 98, 134 92 C 120 72, 108 52, 100 34 Z",
    garland: "M76 86 Q 100 76, 124 84",
    balls: [[93, 72, 3.6, "gold"], [113, 87, 3.4, "wine"]],
    lights: [[82, 82], [102, 79], [120, 82]],
    snow: "M101 38 C 106 50, 113 62, 121 74",
  },
];

const STAR = "100,11 103.23,19.55 112.36,19.98 105.23,25.7 107.64,34.52 100,29.5 92.36,34.52 94.77,25.7 87.64,19.98 96.77,19.55";

/**
 * Christmas tree in the brand palette (deep green, champagne gold and wine), lit from the
 * side that faces the centre of the page. The foliage sways and bends from the trunk while
 * the gold-rimmed pot stays still; the lights twinkle and the star glows.
 */
export function ChristmasTree({ side }: { side: "left" | "right" }) {
  const id = "tn-tree-" + side;
  const url = (name: string) => "url(#" + id + "-" + name + ")";
  let light = 0;

  const tier = (index: number) => {
    const { d, garland, balls, lights, snow } = TIERS[index];
    return (
      <g key={index}>
        {index > 0 && <path d={d} transform="translate(0 7)" fill="#04100a" fillOpacity=".55" />}
        <path d={d} fill={url("leaf")} />
        <path d={d} fill={url("shade")} />
        <path d={snow} fill="none" stroke="#fffaf0" strokeOpacity=".88" strokeWidth="3.4" strokeLinecap="round" />
        <path d={garland} fill="none" stroke="#e6cf9f" strokeOpacity=".35" strokeWidth=".8" />
        <path d={garland} fill="none" stroke={url("rim")} strokeWidth="2.6" strokeLinecap="round" strokeDasharray="0.1 5.2" />
        {balls.map(([x, y, r, tone]) => (
          <g key={x + "-" + y}>
            <circle cx={x} cy={y} r={r} fill={url(tone)} />
            <circle cx={x - r * 0.35} cy={y - r * 0.4} r={r * 0.32} fill="#fff" fillOpacity=".55" />
          </g>
        ))}
        {lights.map(([x, y]) => {
          light += 1;
          return (
            <g key={"l" + x + "-" + y} className="tn-tree-light" style={{ animationDelay: ((light * 0.43) % 2.4) * -1 + "s" }}>
              <circle cx={x} cy={y} r="4.2" fill="#ffd89a" fillOpacity=".28" />
              <circle cx={x} cy={y} r="1.6" fill="#fff6e0" />
            </g>
          );
        })}
      </g>
    );
  };

  return (
    <svg className={"tn-tree tn-tree--" + side} viewBox="0 0 200 300" aria-hidden="true">
      <defs>
        <linearGradient id={id + "-leaf"} x1="0" x2="1">
          <stop offset="0" stopColor="#0b1d15" />
          <stop offset=".55" stopColor="#1d4233" />
          <stop offset="1" stopColor="#3b6e55" />
        </linearGradient>
        <linearGradient id={id + "-shade"} x1="0" y1="0" x2="0" y2="1">
          <stop offset=".4" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".34" />
        </linearGradient>
        <linearGradient id={id + "-rim"} x1="0" x2="1">
          <stop offset="0" stopColor="#a9864d" />
          <stop offset=".5" stopColor="#fff3da" />
          <stop offset="1" stopColor="#c8a56a" />
        </linearGradient>
        <radialGradient id={id + "-wine"} cx=".35" cy=".3" r=".75">
          <stop offset="0" stopColor="#ff8796" />
          <stop offset=".4" stopColor="#b52a4b" />
          <stop offset="1" stopColor="#4d0613" />
        </radialGradient>
        <radialGradient id={id + "-gold"} cx=".35" cy=".3" r=".75">
          <stop offset="0" stopColor="#fff3d4" />
          <stop offset=".4" stopColor="#d8b06a" />
          <stop offset="1" stopColor="#6e4c1c" />
        </radialGradient>
        <radialGradient id={id + "-halo"}>
          <stop offset="0" stopColor="#fff1cc" stopOpacity=".9" />
          <stop offset=".4" stopColor="#f2dca8" stopOpacity=".35" />
          <stop offset="1" stopColor="#f2dca8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + "-star"} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff7e2" />
          <stop offset=".5" stopColor="#e6cf9f" />
          <stop offset="1" stopColor="#a9864d" />
        </linearGradient>
        <linearGradient id={id + "-pot"} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a2153" />
          <stop offset=".5" stopColor="#5a1229" />
          <stop offset="1" stopColor="#2b0a16" />
        </linearGradient>
      </defs>

      <g className="tn-tree-sway">
        <rect x="93" y="246" width="14" height="16" fill="#3a2418" />
        {tier(0)}
        <g className="tn-tree-bend">
          {tier(1)}
          <g className="tn-tree-bend tn-tree-bend--top">
            {tier(2)}
            {tier(3)}
            <circle className="tn-tree-halo" cx="100" cy="24" r="24" fill={url("halo")} />
            <polygon className="tn-tree-star" points={STAR} fill={url("star")} stroke="#fff3da" strokeWidth=".6" />
          </g>
        </g>
      </g>

      <rect x="64" y="257" width="72" height="9" rx="2" fill={url("rim")} />
      <path d="M68 266 L 132 266 L 125 298 L 75 298 Z" fill={url("pot")} />
      <path d="M71 279 L 129 279" stroke="#e6cf9f" strokeOpacity=".7" strokeWidth="1.1" />
      <path d="M100 293 C 95 289.5, 94 284.5, 97.2 284.1 C 98.6 283.9, 99.6 285, 100 285.8 C 100.4 285, 101.4 283.9, 102.8 284.1 C 106 284.5, 105 289.5, 100 293 Z" fill="#e6cf9f" />
    </svg>
  );
}

export default function HeroDecor() {
  return (
    <div className="tn-decor" aria-hidden="true">
      <div className="tn-bokeh">
        {Array.from({ length: 7 }, (_, index) => <i key={index} />)}
      </div>

      <svg className="tn-silk" viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="tn-silk-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7a1736" stopOpacity=".75" />
            <stop offset="1" stopColor="#2b0a16" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="tn-silk-b" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a2153" stopOpacity=".55" />
            <stop offset="1" stopColor="#3a0c1f" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="tn-gold-edge" x1="0" x2="1">
            <stop offset="0" stopColor="#c8a56a" stopOpacity="0" />
            <stop offset=".35" stopColor="#f2dca8" />
            <stop offset=".7" stopColor="#c8a56a" />
            <stop offset="1" stopColor="#c8a56a" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Top-right satin: its gold edge runs below the header, between the menu and the button. */}
        <g className="tn-silk-drift tn-silk-drift--a">
          <path d="M880 -40 C 900 80, 960 200, 1080 230 S 1210 280, 1260 300 L 1260 -40 Z" fill="url(#tn-silk-b)" />
          <path d="M880 -40 C 900 80, 960 200, 1080 230 S 1210 280, 1260 300" fill="none" stroke="url(#tn-gold-edge)" strokeWidth="2" />
        </g>
        <g className="tn-silk-drift tn-silk-drift--b">
          <path d="M-60 640 C 220 520, 430 760, 700 610 S 1080 430, 1260 520 L 1260 640 C 1080 560, 900 740, 700 720 S 230 650, -60 780 Z" fill="url(#tn-silk-a)" />
          <path d="M-60 640 C 220 520, 430 760, 700 610 S 1080 430, 1260 520" fill="none" stroke="url(#tn-gold-edge)" strokeWidth="1.6" strokeOpacity=".8" />
        </g>
        <g className="tn-silk-drift tn-silk-drift--c">
          <path className="tn-silk-shine" d="M-60 880 C 260 760, 640 960, 1260 800" fill="none" stroke="url(#tn-gold-edge)" strokeWidth="3" />
          <path d="M-60 900 C 260 790, 640 990, 1260 830" fill="none" stroke="#c8a56a" strokeOpacity=".25" strokeWidth="1" />
        </g>
      </svg>

      <svg className="tn-bow" viewBox="0 0 280 320">
        <defs>
          <linearGradient id="tn-satin" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#b52a4b" />
            <stop offset=".45" stopColor="#7a1430" />
            <stop offset="1" stopColor="#3f0716" />
          </linearGradient>
          <linearGradient id="tn-satin-hi" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ff9db0" stopOpacity="0" />
            <stop offset=".5" stopColor="#ff9db0" stopOpacity=".45" />
            <stop offset="1" stopColor="#ff9db0" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M-20 70 C 60 90, 90 120, 112 150 L 96 162 C 72 132, 40 112, -20 100 Z" fill="url(#tn-satin)" stroke="#d6b47a" strokeWidth="1.2" />
        <path d="M118 152 C 70 80, 20 60, 18 118 C 16 170, 80 170, 118 152 Z" fill="url(#tn-satin)" stroke="#d6b47a" strokeWidth="1.4" />
        <path d="M122 150 C 170 70, 240 70, 238 128 C 236 184, 160 176, 122 150 Z" fill="url(#tn-satin)" stroke="#d6b47a" strokeWidth="1.4" />
        <path d="M30 110 C 50 90, 80 100, 104 140" fill="none" stroke="url(#tn-satin-hi)" strokeWidth="6" strokeLinecap="round" />
        <path d="M132 140 C 160 100, 210 96, 226 120" fill="none" stroke="url(#tn-satin-hi)" strokeWidth="6" strokeLinecap="round" />
        <path d="M110 160 C 100 210, 70 260, 40 320 L 70 320 C 100 270, 120 220, 126 166 Z" fill="url(#tn-satin)" stroke="#d6b47a" strokeWidth="1.2" />
        <path d="M128 162 C 150 210, 190 250, 236 290 L 214 306 C 172 266, 140 220, 118 168 Z" fill="url(#tn-satin)" stroke="#d6b47a" strokeWidth="1.2" />
        <ellipse cx="120" cy="154" rx="17" ry="14" fill="url(#tn-satin)" stroke="#e8cc91" strokeWidth="1.6" />
        <ellipse cx="115" cy="149" rx="6" ry="3.5" fill="#ffb3c2" fillOpacity=".4" />
      </svg>

      <Ornament className="tn-ornament tn-ornament--gold" color="gold" />
      <Ornament className="tn-ornament tn-ornament--right" color="red" />
    </div>
  );
}
