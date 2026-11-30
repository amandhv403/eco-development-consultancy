"use client";

import { useState } from "react";

/**
 * Interactive before/after comparison slider.
 * Pass any two nodes (images or illustrations) as `before` and `after`.
 */
export function BeforeAfter({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
  note,
}: {
  before: React.ReactNode;
  after: React.ReactNode;
  beforeLabel?: string;
  afterLabel?: string;
  note?: string;
}) {
  const [pos, setPos] = useState(50);

  return (
    <figure>
      <div className="relative aspect-[16/10] w-full select-none overflow-hidden bg-charcoal">
        <div className="absolute inset-0">{after}</div>
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          {before}
        </div>
        <div className="pointer-events-none absolute inset-y-0 w-[3px] bg-lime" style={{ left: `calc(${pos}% - 1.5px)` }} aria-hidden />
        <span className="pointer-events-none absolute left-4 top-4 bg-charcoal/85 px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-offwhite">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute right-4 top-4 bg-lime px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-olive">
          {afterLabel}
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Drag to compare before and after"
          className="ba-range absolute inset-0 h-full w-full opacity-100"
        />
      </div>
      {note && <figcaption className="mt-3 text-xs text-fg/60">{note}</figcaption>}
    </figure>
  );
}
