const REGIONS = [
  {
    id: "new-chandigarh",
    name: "New Chandigarh",
    path: "M 128 82 Q 188 58 226 94 Q 248 130 216 162 Q 174 184 138 162 Q 106 122 128 82 Z",
    dot: { x: 172, y: 122 },
    label: { x: 172, y: 58, anchor: "middle" },
  },
  {
    id: "chandigarh",
    name: "Chandigarh",
    path: "M 252 108 Q 322 92 372 128 Q 402 160 386 212 Q 360 252 298 252 Q 238 246 224 194 Q 214 140 252 108 Z",
    dot: { x: 302, y: 168 },
    label: { x: 302, y: 206 },
    grid: true,
  },
  {
    id: "panchkula",
    name: "Panchkula",
    path: "M 428 178 Q 490 162 516 208 Q 532 254 500 290 Q 458 310 424 284 Q 402 228 428 178 Z",
    dot: { x: 466, y: 238 },
    label: { x: 466, y: 320, anchor: "middle" },
  },
  {
    id: "kharar",
    name: "Kharar",
    path: "M 54 248 Q 104 232 136 264 Q 152 300 126 330 Q 84 350 54 324 Q 32 286 54 248 Z",
    dot: { x: 92, y: 292 },
    label: { x: 92, y: 366, anchor: "middle" },
  },
  {
    id: "mohali",
    name: "Mohali",
    path: "M 166 238 Q 230 222 276 258 Q 302 300 282 346 Q 240 382 186 366 Q 140 340 146 290 Q 150 254 166 238 Z",
    dot: { x: 218, y: 292 },
    label: { x: 218, y: 330 },
  },
  {
    id: "zirakpur",
    name: "Zirakpur",
    path: "M 318 358 Q 370 342 400 374 Q 420 406 396 436 Q 356 456 320 436 Q 294 400 318 358 Z",
    dot: { x: 356, y: 390 },
    label: { x: 352, y: 476, anchor: "middle" },
  },
  {
    id: "derabassi",
    name: "Derabassi",
    path: "M 438 418 Q 490 402 516 434 Q 532 466 506 490 Q 464 506 436 486 Q 414 450 438 418 Z",
    dot: { x: 474, y: 452 },
    label: { x: 474, y: 512, anchor: "middle" },
  },
];

const ROADS = [
  // NH-05: Chandigarh → Zirakpur → Derabassi
  "M 322 248 Q 344 310 352 362 Q 380 412 442 446",
  // Kharar → Mohali
  "M 128 296 Q 150 300 168 302",
  // Mohali → Chandigarh
  "M 262 282 Q 284 262 296 248",
  // Chandigarh → Panchkula
  "M 384 210 Q 408 222 428 232",
  // New Chandigarh → Chandigarh
  "M 212 152 Q 234 168 250 182",
];

export default function TricityMap() {
  return (
    <div className="relative bg-white rounded-4xl border border-stone-200 shadow-premium p-6 sm:p-7 max-w-xl mx-auto overflow-hidden">
      {/* header */}
      <div className="flex items-start justify-between mb-4 px-1">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brass-600 mb-1.5">
            Tricity Coverage
          </p>
          <h3 className="font-display text-xl font-semibold text-navy-950">
            One region. Every micro-market.
          </h3>
        </div>
      </div>

      {/* map */}
      <div className="relative rounded-2xl bg-gradient-to-b from-stone-25 to-stone-50 border border-stone-200/70 overflow-hidden">
        <style>{`
          .tmap-region .tmap-fill { fill: #ffffff; stroke: #C3D5E7; transition: fill .25s ease, stroke .25s ease; }
          .tmap-region:hover .tmap-fill { fill: #FAF6EE; stroke: #C4A05C; }
          .tmap-region .tmap-name { fill: #3D4C5E; transition: fill .25s ease; }
          .tmap-region:hover .tmap-name { fill: #0A1B30; }
          .tmap-region { cursor: pointer; }
        `}</style>
        <svg viewBox="0 0 560 540" className="w-full h-auto" role="img" aria-label="Map of the Tricity region — Chandigarh, Panchkula, Mohali, Zirakpur, Kharar, New Chandigarh and Derabassi">
          <defs>
            <pattern id="tmapSectorGrid" width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M16 0H0V16" fill="none" stroke="#102844" strokeOpacity="0.09" strokeWidth="1" />
            </pattern>
            <radialGradient id="tmapGlow" cx="50%" cy="42%" r="65%">
              <stop offset="0%" stopColor="#B08D4A" stopOpacity="0.07" />
              <stop offset="100%" stopColor="#B08D4A" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* soft regional glow */}
          <rect x="0" y="0" width="560" height="540" fill="url(#tmapGlow)" />

          {/* Shivalik foothills — top right */}
          <g stroke="#E3DED2" strokeWidth="2.5" fill="none" strokeLinecap="round">
            <path d="M 336 52 Q 362 30 388 50 Q 416 26 448 48 Q 478 26 510 50" />
            <path d="M 366 74 Q 392 54 418 72 Q 448 52 478 72" />
          </g>
          <text x="510" y="76" textAnchor="end" fontSize="10.5" fontWeight="600" fill="#93A1B1" letterSpacing="1.5">SHIVALIK FOOTHILLS</text>

          {/* Sukhna Lake */}
          <path
            d="M 396 96 Q 430 84 452 104 Q 462 124 442 138 Q 410 148 390 130 Q 380 108 396 96 Z"
            fill="#E1EAF3"
            stroke="#C3D5E7"
            strokeWidth="1.5"
          />
          <text x="422" y="122" textAnchor="middle" fontSize="10" fontStyle="italic" fontWeight="600" fill="#628CB4">Sukhna</text>

          {/* roads (under regions' markers, over fills) */}
          <g fill="none" stroke="#96B4D1" strokeWidth="2" strokeDasharray="1 7" strokeLinecap="round" opacity="0.9">
            {ROADS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
          {/* Airport Road corridor — brass */}
          <path
            d="M 258 330 Q 296 352 318 392"
            fill="none"
            stroke="#C4A05C"
            strokeWidth="2"
            strokeDasharray="1 7"
            strokeLinecap="round"
          />
          <text x="252" y="368" fontSize="9.5" fontWeight="700" fill="#96733A" letterSpacing="0.8" transform="rotate(38 252 368)">AIRPORT RD</text>
          <text x="366" y="322" fontSize="9.5" fontWeight="700" fill="#628CB4" letterSpacing="0.8" transform="rotate(64 366 322)">NH-05</text>

          {/* regions */}
          {REGIONS.map((r) => (
            <g key={r.id} className="tmap-region">
              <path className="tmap-fill" d={r.path} strokeWidth="1.5" />
              {r.grid && <path d={r.path} fill="url(#tmapSectorGrid)" stroke="none" pointerEvents="none" />}
              {/* marker */}
              <circle cx={r.dot.x} cy={r.dot.y} r="11" fill="#C4A05C" opacity="0.18" className="animate-pulse-soft" />
              <circle cx={r.dot.x} cy={r.dot.y} r="5" fill="#B08D4A" stroke="#ffffff" strokeWidth="2" />
              {/* label */}
              <text
                className="tmap-name"
                x={r.label.x}
                y={r.label.y}
                textAnchor={(r.label.anchor as "middle" | "end") || "middle"}
                fontSize="13"
                fontWeight="700"
              >
                {r.name}
              </text>
            </g>
          ))}

          {/* compass */}
          <g transform="translate(42 60)">
            <circle r="16" fill="#ffffff" stroke="#E3DED2" strokeWidth="1.5" />
            <path d="M 0 -9 L 3.5 5 L 0 2.5 L -3.5 5 Z" fill="#B08D4A" />
            <text y="-22" textAnchor="middle" fontSize="10" fontWeight="800" fill="#68788A">N</text>
          </g>
        </svg>
      </div>

      {/* stats */}
      <div className="grid grid-cols-3 gap-3 mt-4">
        {[
          { k: "Coverage", v: "7 markets" },
          { k: "Corridors", v: "PR7 · Airport Rd" },
          { k: "Assets", v: "Plots to SCOs" },
        ].map((f) => (
          <div key={f.k} className="bg-white border border-stone-200/80 rounded-xl px-3.5 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-faint">{f.k}</p>
            <p className="text-[13.5px] font-bold text-navy-900 mt-0.5">{f.v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
