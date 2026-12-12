"use client";

import { useEffect, useState } from "react";
import { fmt } from "@/i18n/rich";

type Labels = {
  on: string;
  off: string;
  hint: string;
  count: string;
  caption: string;
};

const describe = (el: Element) => {
  const r = el.getBoundingClientRect();
  const cls = [...el.classList]
    .slice(0, 3)
    .map((c) => `.${c}`)
    .join("");
  return `<${el.tagName.toLowerCase()}${cls ? ` ${cls}` : ""}> ${Math.round(r.width)}×${Math.round(r.height)}`;
};

/** Hacking as tinkering: outlines every element of the page you're reading so you can see how it's built. */
export function PageXray({ labels }: { labels: Labels }) {
  const [on, setOn] = useState(false);
  const [count, setCount] = useState(0);
  const [hover, setHover] = useState("");

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("xray", on);
    if (!on) return;
    const move = (e: PointerEvent) =>
      e.target instanceof Element && setHover(describe(e.target));
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOn(false);
    addEventListener("pointerover", move);
    addEventListener("keydown", esc);
    return () => {
      root.classList.remove("xray");
      removeEventListener("pointerover", move);
      removeEventListener("keydown", esc);
    };
  }, [on]);

  return (
    <figure className="rounded-xl border border-white/10 bg-void p-6">
      <button
        type="button"
        aria-pressed={on}
        onClick={() => {
          setCount(document.body.querySelectorAll("*").length);
          setOn(!on);
        }}
        className={`w-full rounded-lg border px-5 py-4 text-start text-lg transition-colors ${on ? "border-flag bg-flag text-basalt" : "border-white/15 text-white hover:border-flag/60"}`}
      >
        {on ? labels.off : labels.on}
      </button>
      <div
        className="mt-5 min-h-24 font-pixel text-[12px] leading-relaxed text-ash"
        aria-live="polite"
      >
        {on ? (
          <>
            <p className="text-chalk">
              {fmt(labels.count, { n: count.toLocaleString() })}
            </p>
            <p className="mt-2 break-all text-flag">{hover || labels.hint}</p>
          </>
        ) : (
          <p>{labels.hint}</p>
        )}
      </div>
      <figcaption className="mt-5 max-w-md text-sm text-dust">
        {labels.caption}
      </figcaption>
    </figure>
  );
}
