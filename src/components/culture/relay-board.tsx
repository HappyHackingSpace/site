"use client";

import { useEffect, useRef, useState } from "react";

type Seg = "TL" | "TR" | "R" | "BR" | "BL" | "L" | "MD" | "MU";
const W = 300;
const H = 140;
const MID = W / 2;
const SEGS: Record<Seg, [number, number, number, number]> = {
  TL: [0, 0, MID, 0],
  TR: [MID, 0, W, 0],
  R: [W, 0, W, H],
  BR: [W, H, MID, H],
  BL: [MID, H, 0, H],
  L: [0, H, 0, 0],
  MD: [MID, 0, MID, H],
  MU: [MID, H, MID, 0],
};
const SPEED = 90;

// The clockwise loop with two relay-thrown points in the middle: A sends the train down
// the crossover from the top, B sends it up from the bottom.
const next = (s: Seg, a: boolean, b: boolean): Seg =>
  ({
    TL: a ? "MD" : "TR",
    TR: "R",
    R: "BR",
    BR: b ? "MU" : "BL",
    BL: "L",
    L: "TL",
    MD: "BL",
    MU: "TR",
  })[s] as Seg;

const at = (s: Seg, d: number) => {
  const [x1, y1, x2, y2] = SEGS[s];
  const len = Math.hypot(x2 - x1, y2 - y1);
  const k = Math.min(1, d / len);
  return [x1 + (x2 - x1) * k, y1 + (y2 - y1) * k] as const;
};

function Switch({
  name,
  on,
  set,
  labels,
}: {
  name: string;
  on: boolean;
  set: (v: boolean) => void;
  labels: { straight: string; diverted: string };
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => set(!on)}
      className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-left text-sm transition-colors ${on ? "border-flag/60 text-white" : "border-white/10 text-dust hover:text-white"}`}
    >
      <span
        className={`size-3 ${on ? "bg-flag" : "border border-white/30"}`}
        aria-hidden
      />
      <span>
        {name}{" "}
        <span className="font-pixel text-[11px] text-ash">
          {on ? labels.diverted : labels.straight}
        </span>
      </span>
    </button>
  );
}

export function RelayBoard({
  labels,
}: {
  labels: {
    a: string;
    b: string;
    straight: string;
    diverted: string;
    caption: string;
    label: string;
  };
}) {
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const sw = useRef({ a, b });
  useEffect(() => {
    sw.current = { a, b };
  }, [a, b]);
  const [cars, setCars] = useState<(readonly [number, number])[]>([[40, 0]]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seg: Seg = "TL";
    let d = 40;
    let last = performance.now();
    const trail: (readonly [number, number])[] = [];
    let raf = 0;
    const tick = (now: number) => {
      d += (Math.min(64, now - last) / 1000) * SPEED;
      last = now;
      const [x1, y1, x2, y2] = SEGS[seg];
      const len = Math.hypot(x2 - x1, y2 - y1);
      while (d >= len) {
        d -= len;
        seg = next(seg, sw.current.a, sw.current.b);
        break;
      }
      trail.unshift(at(seg, d));
      trail.length = Math.min(trail.length, 25);
      setCars([trail[0], trail[12], trail[24]].filter(Boolean));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const track = (s: Seg, on: boolean) => {
    const [x1, y1, x2, y2] = SEGS[s];
    return (
      <line
        key={s}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        className={on ? "stroke-white/40" : "stroke-white/10"}
        strokeWidth={4}
        strokeDasharray="2 4"
      />
    );
  };
  return (
    <figure className="rounded-xl border border-white/10 bg-void p-6">
      <svg
        viewBox={`-12 -12 ${W + 24} ${H + 24}`}
        className="w-full"
        role="img"
        aria-label={labels.label}
      >
        {(["TL", "TR", "R", "BR", "BL", "L"] as Seg[]).map((s) =>
          track(s, true),
        )}
        {track("MD", a || b)}
        <rect
          x={MID - 5}
          y={-5}
          width={10}
          height={10}
          className={a ? "fill-flag" : "fill-white/20"}
        />
        <rect
          x={MID - 5}
          y={H - 5}
          width={10}
          height={10}
          className={b ? "fill-flag" : "fill-white/20"}
        />
        {cars.map(([x, y], i) => (
          <rect
            key={i}
            x={x - 6}
            y={y - 6}
            width={12}
            height={12}
            className={i ? "fill-flag/60" : "fill-flag"}
          />
        ))}
      </svg>
      <div className="mt-5 flex flex-wrap gap-3">
        <Switch name={labels.a} on={a} set={setA} labels={labels} />
        <Switch name={labels.b} on={b} set={setB} labels={labels} />
      </div>
      <figcaption className="mt-5 max-w-md text-sm text-dust">
        {labels.caption}
      </figcaption>
    </figure>
  );
}
