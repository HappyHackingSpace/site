"use client";

import { useEffect, useState } from "react";

type Labels = { caption: string; noState: string };

/** Hackerspaces announce their door in a shared format, SpaceAPI. This is ours, fetched live. */
export function SpaceApiTerminal({ labels }: { labels: Labels }) {
  const [json, setJson] = useState<Record<string, unknown> | null>(null);
  useEffect(() => {
    const load = () =>
      fetch("/spaceapi.json")
        .then((r) => r.json())
        .then(setJson)
        .catch(() => {});
    load();
    const id = setInterval(load, 60_000);
    return () => clearInterval(id);
  }, []);

  const shown = json && {
    api_compatibility: json.api_compatibility,
    space: json.space,
    state: json.state,
    location: {
      lat: (json.location as { lat: number })?.lat,
      lon: (json.location as { lon: number })?.lon,
    },
    feeds: json.feeds,
  };
  const lines = shown ? JSON.stringify(shown, null, 2).split("\n") : [];
  return (
    <figure className="rounded-xl border border-white/10 bg-void p-6">
      <pre
        className="overflow-x-auto font-pixel text-[12px] leading-relaxed text-chalk"
        dir="ltr"
      >
        <span className="text-ash">$ </span>curl -s
        https://happyhacking.space/spaceapi.json
        {"\n"}
        {lines.map((l, i) => (
          <span
            key={i}
            className={/"state"|"open"|"lastchange"/.test(l) ? "text-flag" : ""}
          >
            {l}
            {"\n"}
          </span>
        ))}
        {json && !json.state && (
          <span className="text-ash">{`// ${labels.noState}`}</span>
        )}
      </pre>
      <figcaption className="mt-5 max-w-md text-sm text-dust">
        {labels.caption}
      </figcaption>
    </figure>
  );
}
