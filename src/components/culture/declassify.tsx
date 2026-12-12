"use client";

import { useState } from "react";

type Labels = {
  caption: string;
  all: string;
  record: string;
  protected: string;
  stamp: string;
};

/** Information should be free: each line of the ethic starts redacted and is freed by a click, except private data. */
export function Declassify({
  lines,
  labels,
}: {
  lines: string[];
  labels: Labels;
}) {
  const [open, setOpen] = useState<boolean[]>(() => lines.map(() => false));
  const [denied, setDenied] = useState(0);
  const free = (i: number) => setOpen((o) => o.map((v, j) => v || j === i));
  const done = open.every(Boolean);

  return (
    <figure className="rounded-xl border border-white/10 bg-void p-6">
      <div className="flex items-center justify-between gap-4">
        <span
          className={`border px-2 py-0.5 font-pixel text-[11px] ${done ? "border-white/20 text-ash line-through" : "border-flag/60 text-flag"}`}
        >
          {labels.stamp}
        </span>
        <button
          type="button"
          onClick={() => setOpen(lines.map(() => true))}
          className="font-pixel text-[12px] text-ash hover:text-flag"
        >
          {labels.all}
        </button>
      </div>
      <ol className="mt-5 space-y-2.5 font-pixel text-[13px] leading-relaxed">
        {lines.map((l, i) => (
          <li key={l} className="flex gap-3">
            <span className="text-ash">{String(i + 1).padStart(2, "0")}</span>
            <button
              type="button"
              onClick={() => free(i)}
              aria-expanded={open[i]}
              className={`text-start transition-colors duration-500 ${open[i] ? (i >= 6 ? "text-flag" : "text-chalk") : "cursor-pointer bg-white/85 text-transparent hover:bg-white"}`}
            >
              {l}
            </button>
          </li>
        ))}
        <li className="flex gap-3 border-t border-white/10 pt-3">
          <span className="text-ash">··</span>
          <span>
            <span className="text-ash">{labels.record}: </span>
            <button
              type="button"
              onClick={() => setDenied((d) => d + 1)}
              aria-describedby="declassify-protected"
              className="bg-white/85 text-transparent"
              key={denied}
              style={{ animation: denied ? "flash 0.4s" : undefined }}
            >
              ██████████████████
            </button>
            <span
              id="declassify-protected"
              className={`mt-1 block text-[12px] ${denied ? "text-flag" : "sr-only"}`}
            >
              {labels.protected}
            </span>
          </span>
        </li>
      </ol>
      <figcaption className="mt-6 max-w-md text-sm text-dust">
        {labels.caption}
      </figcaption>
    </figure>
  );
}
