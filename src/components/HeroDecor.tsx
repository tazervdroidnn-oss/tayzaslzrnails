/**
 * Decorative Christmas set for the opening scene, drawn in SVG (no image files):
 * satin waves with gold edges, warm bokeh lights and the Santa hat.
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
    </div>
  );
}
