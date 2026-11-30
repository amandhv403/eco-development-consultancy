import React from "react";

/**
 * Illustrative data-visual components. They show STRUCTURE only —
 * every chart is labelled "Illustrative" and contains no real figures.
 */

function Tag() {
  return (
    <span className="absolute right-3 top-3 border border-fg/30 px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-fg/70">
      Illustrative
    </span>
  );
}

export function KpiTile({ label, hint }: { label: string; hint: string }) {
  return (
    <div className="relative border border-fg/15 bg-card p-6">
      <Tag />
      <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-fg/60">{label}</p>
      <p className="mt-6 font-serif text-5xl text-fg/25">— —</p>
      <p className="mt-4 text-sm leading-relaxed text-fg/70">{hint}</p>
    </div>
  );
}

export function LineChartIllustration() {
  return (
    <div className="relative border border-fg/15 bg-card p-6">
      <Tag />
      <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-fg/60">Occupancy pattern — structure only</p>
      <svg viewBox="0 0 400 180" className="mt-5 w-full" role="img" aria-label="Illustrative line chart showing a seasonal occupancy pattern, not real data">
        {[30, 70, 110, 150].map((y) => (
          <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.12" />
        ))}
        <polyline
          points="0,130 40,120 80,95 120,70 160,85 200,50 240,60 280,100 320,80 360,55 400,40"
          fill="none"
          className="stroke-accent"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <polyline
          points="0,140 40,135 80,128 120,120 160,125 200,110 240,112 280,122 320,118 360,108 400,100"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="2"
          strokeDasharray="5 5"
        />
      </svg>
      <div className="mt-3 flex gap-5 text-xs text-fg/60">
        <span className="flex items-center gap-2"><span className="inline-block h-[3px] w-5 bg-accent" /> Peak season</span>
        <span className="flex items-center gap-2"><span className="inline-block h-[2px] w-5 bg-fg/45" /> Off-season</span>
      </div>
    </div>
  );
}

export function BarChartIllustration() {
  const bars = [40, 62, 48, 75, 58, 88, 70];
  return (
    <div className="relative border border-fg/15 bg-card p-6">
      <Tag />
      <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-fg/60">Revenue streams — structure only</p>
      <svg viewBox="0 0 400 180" className="mt-5 w-full" role="img" aria-label="Illustrative bar chart showing revenue streams, not real data">
        {bars.map((h, i) => (
          <rect
            key={i}
            x={14 + i * 55}
            y={170 - h * 1.6}
            width="34"
            height={h * 1.6}
            className={i % 2 ? "fill-fg/30" : "fill-accent"}
          />
        ))}
        <line x1="0" x2="400" y1="170" y2="170" stroke="currentColor" strokeOpacity="0.4" />
      </svg>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-fg/60">
        <span>Rooms</span>
        <span>Food &amp; beverage</span>
        <span>Events</span>
        <span>Activities</span>
        <span>Other</span>
      </div>
    </div>
  );
}

export function DonutIllustration() {
  return (
    <div className="relative border border-fg/15 bg-card p-6">
      <Tag />
      <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-fg/60">Cost areas — structure only</p>
      <div className="mt-5 flex items-center gap-8">
        <svg viewBox="0 0 120 120" className="h-36 w-36" role="img" aria-label="Illustrative donut chart of cost areas, not real data">
          <circle cx="60" cy="60" r="44" fill="none" stroke="currentColor" strokeOpacity="0.14" strokeWidth="18" />
          <circle cx="60" cy="60" r="44" fill="none" className="stroke-accent" strokeWidth="18" strokeDasharray="110 276" transform="rotate(-90 60 60)" />
          <circle cx="60" cy="60" r="44" fill="none" stroke="currentColor" strokeOpacity="0.5" strokeWidth="18" strokeDasharray="70 276" strokeDashoffset="-110" transform="rotate(-90 60 60)" />
          <circle cx="60" cy="60" r="44" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="18" strokeDasharray="50 276" strokeDashoffset="-180" transform="rotate(-90 60 60)" />
        </svg>
        <ul className="space-y-2 text-sm text-fg/70">
          <li className="flex items-center gap-2"><span className="h-2.5 w-2.5 bg-accent" /> Staffing</li>
          <li className="flex items-center gap-2"><span className="h-2.5 w-2.5 bg-fg/50" /> Utilities &amp; supplies</li>
          <li className="flex items-center gap-2"><span className="h-2.5 w-2.5 bg-fg/30" /> Maintenance</li>
          <li className="flex items-center gap-2"><span className="h-2.5 w-2.5 bg-fg/15" /> Other</li>
        </ul>
      </div>
    </div>
  );
}
