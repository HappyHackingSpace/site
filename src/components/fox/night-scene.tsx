"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLive } from "@/components/live/live";
import { useI18n } from "@/i18n/client";
import { intlOf } from "@/i18n/locales";
import { fmt } from "@/i18n/rich";
import { moonLit, moonName, moonPhase } from "@/lib/moon";
import { drawLive, drawStatic, layout, type Layout } from "./night-canvas";
import { PALETTE, SPACE_FOX, SPACE_FOX_KICK } from "./sprites";
import { drawSky, drawSkyLive } from "./space-canvas";

const HEIGHT = 260;
const AWAKE_MS = 9000;
const SAY_MS = 7000;

const when = (lang: string, t: number) =>
  new Intl.DateTimeFormat(intlOf(lang), {
    timeZone: "Europe/Istanbul",
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(t);
const clip = (s: string, n = 96) =>
  s.length > n ? `${s.slice(0, n - 1)}…` : s;
const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Anything on the page can call the fox: the terminal's `fox` command does. */
export const FOX_EVENT = "hhs:fox";

type Say = { text: string; key: number };

/**
 * The fox floats in the sky over Amed, like the old city's stars. Point at it and
 * it paddles; click it and it somersaults and tells you what is going on.
 */
function SpaceFox({
  asleep,
  say,
  hop,
  onPoke,
  label,
}: {
  asleep: boolean;
  say: Say | null;
  hop: number;
  onPoke: () => void;
  label: string;
}) {
  const body = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const [tick, setTick] = useState(0);
  const [flips, setFlips] = useState(0);

  // It drifts on a slow figure of eight and tilts with its own motion.
  useEffect(() => {
    const el = body.current;
    const sky = el?.parentElement;
    if (!el || !sky) return;
    let raf = 0;
    const still = reducedMotion();
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      const w = sky.clientWidth;
      const h = sky.clientHeight;
      const speed = asleep ? 0.4 : 1;
      const a = t * 0.00007 * speed;
      const x = still ? 0.55 : 0.5 + 0.3 * Math.sin(a);
      const y = still ? 0.45 : 0.45 + 0.18 * Math.sin(a * 2 + 0.6);
      const turn = still ? 0 : 14 * Math.cos(a) + 6 * Math.sin(t * 0.0009);
      // Only the fox tilts; its speech bubble stays level.
      el.style.transform = `translate(${x * w - 34}px, ${y * h - 32}px)`;
      if (tilt.current) tilt.current.style.transform = `rotate(${turn}deg)`;
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [asleep]);

  useEffect(() => {
    if (!hover || asleep) return;
    const id = setInterval(() => setTick((n) => n + 1), 170);
    return () => clearInterval(id);
  }, [hover, asleep]);

  // A new merge or event makes it jump the same way a click does.
  useEffect(() => {
    if (!hop) return;
    const id = setTimeout(() => setFlips((f) => f + 1), 0);
    return () => clearTimeout(id);
  }, [hop]);

  const rows = hover && !asleep && tick % 2 ? SPACE_FOX_KICK : SPACE_FOX;
  const closed = asleep || (hover && tick % 9 === 4);

  return (
    <div ref={body} className="absolute left-0 top-0 will-change-transform">
      {say && (
        <p
          key={say.key}
          className="fox-say absolute bottom-full left-1/2 mb-3 w-max max-w-[min(20rem,80vw)] -translate-x-1/2 border border-flag/50 bg-basalt px-3 py-2 font-pixel text-[12px] leading-snug text-mortar"
        >
          {say.text}
        </p>
      )}
      {asleep && (
        <span aria-hidden className="absolute -top-2 left-[52px]">
          {[0, 1, 2].map((i) => (
            <svg
              key={i}
              viewBox="0 0 4 4"
              width={8 + i * 2}
              height={8 + i * 2}
              className="fox-z absolute"
              style={{ animationDelay: `${i * 1.1}s` }}
              shapeRendering="crispEdges"
            >
              <path
                d="M0 0h4v1h-4zM2 1h1v1h-1zM1 2h1v1h-1zM0 3h4v1h-4z"
                fill="#efe9dc"
              />
            </svg>
          ))}
        </span>
      )}
      <div ref={tilt}>
        <button
          type="button"
          aria-label={label}
          className="relative block cursor-pointer outline-offset-4"
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
          onClick={() => {
            setFlips((f) => f + 1);
            onPoke();
          }}
        >
          <svg
            key={flips}
            viewBox="0 0 17 16"
            width={68}
            height={64}
            shapeRendering="crispEdges"
            className={flips ? "space-fox-flip" : ""}
            aria-hidden
          >
            <circle cx="8.5" cy="6" r="5.6" fill="rgba(239,233,220,0.07)" />
            {rows.flatMap((row, y) =>
              [...row].map((ch, x) =>
                ch === "." ? null : (
                  <rect
                    key={`${x}-${y}`}
                    x={x}
                    y={y}
                    width="1"
                    height="1"
                    fill={
                      ch === "H"
                        ? "rgba(239,233,220,0.75)"
                        : ch === "E" && closed
                          ? PALETTE.Y
                          : PALETTE[ch]
                    }
                  />
                ),
              ),
            )}
          </svg>
          {/* The jet puff: a spark behind its tail that flickers as it drifts. */}
          {!asleep && (
            <svg
              viewBox="0 0 3 3"
              width="8"
              height="8"
              className="space-spark absolute -left-3 top-9"
              shapeRendering="crispEdges"
              aria-hidden
            >
              <path d="M1 0h1v3h-1zM0 1h3v1h-3z" fill="#ffd82b" />
            </svg>
          )}
          {flips > 0 && (
            <span
              key={`b${flips}`}
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2"
            >
              {Array.from({ length: 8 }, (_, i) => (
                <svg
                  key={i}
                  viewBox="0 0 3 3"
                  width="8"
                  height="8"
                  className="space-burst absolute"
                  style={
                    {
                      "--dx": `${Math.cos((i / 8) * Math.PI * 2) * 56}px`,
                      "--dy": `${Math.sin((i / 8) * Math.PI * 2) * 56}px`,
                    } as React.CSSProperties
                  }
                  shapeRendering="crispEdges"
                >
                  <path
                    d="M1 0h1v3h-1zM0 1h3v1h-3z"
                    fill={i % 2 ? "#efe9dc" : "#ffd82b"}
                  />
                </svg>
              ))}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}

/** The sky's dots: drawn once per resize, with twinkles and the glider on top. */
function Sky({ phase }: { phase: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = canvas.current;
    const el = cv?.parentElement;
    if (!cv || !el) return;
    const still = document.createElement("canvas");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let raf = 0;
    let last = 0;
    let w = 0;
    let h = 0;
    const paint = (t: number) => {
      const ctx = cv.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(still, 0, 0, w, h);
      drawSkyLive(ctx, w, h, t / 1000);
    };
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (t - last < 66) return;
      last = t;
      paint(t);
    };
    const resize = () => {
      w = el.clientWidth;
      h = el.clientHeight;
      for (const c of [cv, still]) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      const sctx = still.getContext("2d");
      if (sctx) {
        sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawSky(sctx, w, h, phase);
      }
      paint(performance.now());
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting && !reducedMotion())
        raf = requestAnimationFrame(loop);
    });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [phase]);
  return (
    <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full" />
  );
}

/**
 * Amed at night: the sky with the fox in it, over the walls, the gate and the
 * Ten-Eyed Bridge. The fox sleeps while the door of the space is locked, wakes
 * when someone is in, and jumps when someone ships.
 */
export function NightScene() {
  const { data, now } = useLive();
  const {
    t: { fox: t, live },
    lang,
    city,
  } = useI18n();
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [say, setSay] = useState<Say | null>(null);
  const [hop, setHop] = useState(0);
  const [awakeUntil, setAwakeUntil] = useState(0);
  const [line, setLine] = useState(0);
  const seen = useRef<Set<string> | null>(null);

  const door = data?.door;
  const known = !!door && door.state !== "unknown" && !door.stale;
  const open = known && door.state === "open";
  const asleep = known && !open && now > awakeUntil;
  const phase = moonPhase(now || Date.parse("2026-01-01"));
  // moonName gives "waxing crescent"; the dictionary keys it as waxingCrescent.
  const moon =
    t.moon[
      moonName(phase).replace(/ (\w)/g, (_, c: string) =>
        c.toUpperCase(),
      ) as keyof typeof t.moon
    ];
  const skyPhase = Math.round(phase * 100) / 100;

  const lines = useMemo(() => {
    const out: string[] = [];
    if (open) out.push(t.says.open);
    else if (known) out.push(t.says.locked);
    else out.push(t.says.unknown);
    const next = data?.events[0];
    if (next)
      out.push(
        fmt(t.says.next, { title: next.title, when: when(lang, next.start) }),
      );
    const merge = data?.activity.find((a) => a.what === "mergedPr");
    if (merge)
      out.push(
        clip(
          fmt(merge.detail ? t.says.mergedDetail : t.says.merged, {
            who: merge.who,
            repo: merge.repo,
            detail: merge.detail ?? "",
          }),
        ),
      );
    out.push(fmt(t.says.moon, { moon, lit: Math.round(moonLit(phase) * 100) }));
    return out;
  }, [data, open, known, phase, t, lang, moon]);

  const speak = (text: string) => setSay({ text, key: Date.now() });

  useEffect(() => {
    if (!say) return;
    const t = setTimeout(() => setSay(null), SAY_MS);
    return () => clearTimeout(t);
  }, [say]);

  // Size the canvas and redraw the still city whenever the width changes.
  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const still = document.createElement("canvas");
    let lay: Layout | null = null;
    let raf = 0;
    let last = 0;
    let visible = false;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const paint = (t: number) => {
      const ctx = cv.getContext("2d");
      if (!ctx || !lay) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, lay.w, lay.h);
      ctx.drawImage(still, 0, 0, lay.w, lay.h);
      drawLive(ctx, lay, t / 1000, cv.dataset.open === "1");
    };
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      // Fifteen frames a second is plenty for twinkling and a slow river.
      if (t - last < 66) return;
      last = t;
      paint(t);
    };
    const resize = () => {
      const w = el.clientWidth;
      lay = layout(w, HEIGHT);
      for (const c of [cv, still]) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(HEIGHT * dpr);
      }
      cv.style.width = `${w}px`;
      cv.style.height = `${HEIGHT}px`;
      const sctx = still.getContext("2d");
      if (sctx) {
        sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawStatic(sctx, lay, moonPhase(Date.now()), false);
      }
      paint(performance.now());
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reducedMotion()) raf = requestAnimationFrame(loop);
    });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  // Something new on GitHub: the fox wakes up, jumps and tells you who.
  useEffect(() => {
    const list = data?.activity;
    if (!list) return;
    if (!seen.current) {
      seen.current = new Set(list.map((a) => a.id));
      return;
    }
    const fresh = list.filter((a) => !seen.current!.has(a.id));
    if (!fresh.length) return;
    fresh.forEach((a) => seen.current!.add(a.id));
    const a = fresh[0];
    const timer = setTimeout(() => {
      setAwakeUntil(Date.now() + AWAKE_MS);
      setHop((h) => h + 1);
      speak(
        clip(
          fmt(a.detail ? t.says.activityDetail : t.says.activity, {
            who: a.who,
            what: live.activity[a.what],
            repo: a.repo,
            detail: a.detail ?? "",
          }),
        ),
      );
    }, 0);
    return () => clearTimeout(timer);
  }, [data, t]);

  const poke = () => {
    setAwakeUntil(Date.now() + AWAKE_MS);
    setHop((h) => h + 1);
    speak(lines[line % lines.length]);
    setLine((i) => i + 1);
  };

  const pokeRef = useRef(poke);
  useEffect(() => {
    pokeRef.current = poke;
  });
  useEffect(() => {
    const call = () => {
      wrap.current?.scrollIntoView({
        behavior: reducedMotion() ? "auto" : "smooth",
        block: "end",
      });
      setTimeout(() => pokeRef.current(), 600);
    };
    window.addEventListener(FOX_EVENT, call);
    return () => window.removeEventListener(FOX_EVENT, call);
  }, []);

  return (
    <div
      ref={wrap}
      className="relative mt-10 select-none"
      data-open={open ? "1" : "0"}
    >
      <div className="relative h-[300px] overflow-hidden md:h-[420px]">
        <Sky phase={skyPhase} />
        <SpaceFox
          asleep={asleep}
          say={say}
          hop={hop}
          onPoke={poke}
          label={asleep ? t.scene.wake : t.scene.ask}
        />
      </div>
      <div className="relative overflow-hidden" style={{ height: HEIGHT }}>
        <canvas
          ref={canvas}
          data-open={open ? "1" : "0"}
          className="absolute inset-0"
          role="img"
          aria-label={fmt(open ? t.scene.ariaOpen : t.scene.aria, {
            city,
            moon,
          })}
        />
        <p className="absolute bottom-2 right-4 font-pixel text-[10px] text-shade">
          {fmt(t.scene.caption, { city, moon })}
        </p>
      </div>
      <div aria-live="polite" className="sr-only">
        {say?.text}
      </div>
    </div>
  );
}
