"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/i18n/link";
import { fmt } from "@/i18n/rich";

export type StripEvent = {
  slug: string;
  title: string;
  date: string;
  year: number;
  kind: Kind;
};
type Kind = "weekly" | "workshops" | "amas" | "hackathons" | "events";
type Labels = {
  caption: string;
  play: string;
  pause: string;
  reset: string;
  generation: string;
} & Record<Kind, string>;

const TONE: Record<Kind, string> = {
  weekly: "bg-white/25",
  events: "bg-white/55",
  workshops: "bg-flag/50",
  amas: "bg-white",
  hackathons: "bg-flag",
};
const COLS = 40;
const PAD = 4;

/** Every event as a cell, oldest first; run it and our history becomes a Game of Life board. */
export function EventStrip({
  events,
  labels,
}: {
  events: StripEvent[];
  labels: Labels;
}) {
  const rows = Math.ceil(events.length / COLS) + PAD * 2;
  const seed = () => {
    const g = new Uint8Array(rows * COLS);
    events.forEach(
      (_, i) => (g[(PAD + Math.floor(i / COLS)) * COLS + (i % COLS)] = 1),
    );
    return g;
  };
  const [grid, setGrid] = useState(seed);
  const [gen, setGen] = useState(0);
  const [running, setRunning] = useState(false);
  const [hover, setHover] = useState<StripEvent | null>(null);
  const timer = useRef(0);

  useEffect(() => {
    if (!running) return;
    timer.current = window.setInterval(() => {
      setGrid((g) => {
        const n = new Uint8Array(g.length);
        for (let y = 0; y < rows; y++)
          for (let x = 0; x < COLS; x++) {
            let c = 0;
            for (let dy = -1; dy <= 1; dy++)
              for (let dx = -1; dx <= 1; dx++)
                if (dx || dy)
                  c +=
                    g[
                      ((y + dy + rows) % rows) * COLS + ((x + dx + COLS) % COLS)
                    ];
            const alive = g[y * COLS + x];
            n[y * COLS + x] = c === 3 || (alive && c === 2) ? 1 : 0;
          }
        return n;
      });
      setGen((v) => v + 1);
    }, 140);
    return () => clearInterval(timer.current);
  }, [running, rows]);

  const reset = () => {
    setRunning(false);
    setGrid(seed());
    setGen(0);
  };

  return (
    <figure className="rounded-xl border border-white/10 bg-void p-6">
      <div
        className="grid gap-[3px]"
        style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
      >
        {Array.from(grid, (alive, i) => {
          const e = gen === 0 ? events[i - PAD * COLS] : undefined;
          if (e)
            return (
              <Link
                key={i}
                href={`/events/${e.slug}`}
                onMouseEnter={() => setHover(e)}
                onFocus={() => setHover(e)}
                onMouseLeave={() => setHover(null)}
                aria-label={`${e.date}, ${e.title}`}
                className={`aspect-square ${TONE[e.kind]} hover:outline hover:outline-1 hover:outline-white`}
              />
            );
          return (
            <span
              key={i}
              aria-hidden
              className={`aspect-square ${alive ? "bg-flag" : "bg-white/[0.04]"}`}
            />
          );
        })}
      </div>
      <div className="mt-5 flex min-h-10 flex-wrap items-center gap-x-5 gap-y-2">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="rounded-lg border border-flag/60 px-4 py-2 text-sm text-white hover:bg-flag hover:text-basalt"
        >
          {running ? labels.pause : labels.play}
        </button>
        {gen > 0 && (
          <>
            <button
              type="button"
              onClick={reset}
              className="font-pixel text-[12px] text-ash hover:text-flag"
            >
              {labels.reset}
            </button>
            <span className="font-pixel text-[12px] text-ash">
              {fmt(labels.generation, { n: gen })}
            </span>
          </>
        )}
        {gen === 0 && hover && (
          <span className="text-sm text-white">
            <span className="font-pixel text-[11px] text-ash">
              {hover.date}
            </span>{" "}
            {hover.title}
          </span>
        )}
      </div>
      {gen === 0 && (
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-dust">
          {(Object.keys(TONE) as Kind[]).map((k) => (
            <li key={k} className="flex items-center gap-2">
              <span className={`size-2.5 ${TONE[k]}`} aria-hidden />
              {labels[k]}
            </li>
          ))}
        </ul>
      )}
      <figcaption className="mt-5 max-w-md text-sm text-dust">
        {labels.caption}
      </figcaption>
    </figure>
  );
}
