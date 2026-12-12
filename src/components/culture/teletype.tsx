"use client";

import { useEffect, useRef, useState } from "react";

const CPS = 55;

/** Prints the hacker ethic a character at a time once it scrolls into view. */
export function Teletype({
  lines,
  labels,
}: {
  lines: string[];
  labels: { reprint: string; caption: string };
}) {
  const total = lines.reduce((n, l) => n + l.length, 0);
  const [shown, setShown] = useState(0);
  const [run, setRun] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let start = 0;
    const tick = (now: number) => {
      if (still) return setShown(total);
      start ||= now;
      const n = Math.floor(((now - start) / 1000) * CPS);
      setShown(Math.min(total, n));
      if (n < total) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      raf = requestAnimationFrame(tick);
    });
    if (box.current) io.observe(box.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [run, total]);

  const parts = lines.map((l, i) => {
    const before = lines.slice(0, i).reduce((n, x) => n + x.length, 0);
    const len = Math.max(0, Math.min(l.length, shown - before));
    return { text: l.slice(0, len), typing: len > 0 && len < l.length };
  });
  return (
    <figure className="rounded-xl border border-white/10 bg-void p-6">
      {/* Screen readers get the whole text at once; the typing is only for the eye. */}
      <ol className="sr-only">
        {lines.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ol>
      <div
        ref={box}
        aria-hidden
        className="min-h-80 font-pixel text-[13px] leading-relaxed text-chalk"
      >
        {parts.map(({ text: part, typing }, i) => {
          if (!part) return null;
          return (
            <p key={i} className={`flex gap-3 ${i >= 6 ? "text-flag" : ""}`}>
              <span className="text-ash">{String(i + 1).padStart(2, "0")}</span>
              <span>
                {part}
                {typing && (
                  <span className="ms-0.5 inline-block h-3.5 w-2 translate-y-0.5 bg-flag" />
                )}
              </span>
            </p>
          );
        })}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <figcaption className="max-w-sm text-sm text-dust">
          {labels.caption}
        </figcaption>
        <button
          type="button"
          onClick={() => {
            setShown(0);
            setRun((r) => r + 1);
          }}
          className="font-pixel text-[12px] text-ash hover:text-flag"
        >
          {labels.reprint}
        </button>
      </div>
    </figure>
  );
}
