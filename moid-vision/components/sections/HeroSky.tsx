"use client";

import { useEffect, useRef } from "react";
import { scrollStore } from "@/lib/scroll";

/* deterministic so the sky does not reshuffle between visits */
function rng(seed: number) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** cheap smooth value noise for clumping */
function clumps(seed: number) {
  const r = rng(seed);
  const G = 9;
  const v = Array.from({ length: (G + 1) * (G + 1) }, r);
  const s = (t: number) => t * t * (3 - 2 * t);
  return (x: number, y: number) => {
    const gx = x * G, gy = y * G;
    const i = Math.min(G - 1, Math.floor(gx)), j = Math.min(G - 1, Math.floor(gy));
    const u = s(gx - i), w = s(gy - j);
    const a = v[j * (G + 1) + i], b = v[j * (G + 1) + i + 1];
    const c = v[(j + 1) * (G + 1) + i], d = v[(j + 1) * (G + 1) + i + 1];
    return a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w;
  };
}

const NEB = { x: 0.8, y: 0.2 }; // dust concentration, upper right

function drawSky(cv: HTMLCanvasElement) {
  const w = cv.clientWidth, h = cv.clientHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(w * dpr);
  cv.height = Math.round(h * dpr);
  const ctx = cv.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = "#050505";
  ctx.fillRect(0, 0, w, h);

  // faint nebula: a few overlapping warm-grey veils
  ctx.globalCompositeOperation = "lighter";
  const veil = (fx: number, fy: number, fr: number, a: number) => {
    const x = fx * w, y = fy * h, rad = fr * Math.max(w, h);
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, `rgba(196,182,160,${a})`);
    g.addColorStop(0.45, `rgba(170,158,140,${a * 0.35})`);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  };
  veil(NEB.x, NEB.y, 0.26, 0.05);
  veil(NEB.x + 0.06, NEB.y - 0.06, 0.14, 0.05);
  veil(NEB.x - 0.1, NEB.y + 0.1, 0.18, 0.025);
  veil(0.18, 0.62, 0.3, 0.012);

  const r = rng(7);
  const clump = clumps(3);
  const nebDist = (x: number, y: number) => Math.hypot((x - NEB.x) * 1.3, y - NEB.y);
  const star = (x: number, y: number, rad: number, a: number, warm: number) => {
    const c = warm > 0.5 ? "236,226,208" : "222,226,232";
    ctx.fillStyle = `rgba(${c},${a})`;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  };

  // field stars: sparse, clumped, almost all very dim
  const target = Math.round((w * h) / 2600);
  let placed = 0;
  for (let i = 0; i < target * 8 && placed < target; i++) {
    const fx = r(), fy = r();
    const p = Math.pow(clump(fx, fy), 2.2) * 0.9 + Math.exp(-(nebDist(fx, fy) ** 2) / 0.03) * 0.8 + 0.06;
    if (r() > p) continue;
    placed++;
    const roll = r();
    const rad = roll < 0.88 ? 0.35 + r() * 0.35 : 0.65 + r() * 0.35;
    const a = roll < 0.88 ? 0.08 + r() * 0.22 : 0.3 + r() * 0.3;
    star(fx * w, fy * h, rad, a, r());
  }

  // dust: a dense haze of pin-pricks inside the nebula
  for (let i = 0; i < Math.round(target * 0.45); i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(-2 * Math.log(1 - r() * 0.999)) * 0.075;
    const fx = NEB.x + Math.cos(a) * d * 1.3, fy = NEB.y + Math.sin(a) * d * 0.8;
    star(fx * w, fy * h, 0.3 + r() * 0.25, 0.06 + r() * 0.16, r());
  }

  // a handful of brighter stars, each with the faintest halo
  const bright: [number, number][] = [
    [0.31, 0.16], [0.88, 0.41], [0.56, 0.08], [0.12, 0.47], [0.74, 0.12], [0.94, 0.68], [0.42, 0.66],
  ];
  for (const [fx, fy] of bright) {
    const x = fx * w, y = fy * h;
    const g = ctx.createRadialGradient(x, y, 0, x, y, 5);
    g.addColorStop(0, "rgba(240,232,218,0.22)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - 6, y - 6, 12, 12);
    star(x, y, 0.95, 0.85, 1);
  }
  ctx.globalCompositeOperation = "source-over";
}

/**
 * Static hero backdrop (sky + planetary horizon). It covers the WebGL journey
 * while the hero is on screen and dissolves into it as the next section enters.
 */
export default function HeroSky() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const horizon = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    drawSky(cv);
    let t: ReturnType<typeof setTimeout>;
    let lastW = window.innerWidth;
    const onResize = () => {
      // ignore mobile URL-bar height jitter; redraw on real width changes
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      clearTimeout(t);
      t = setTimeout(() => drawSky(cv), 150);
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(
    () =>
      scrollStore.subscribe((p) => {
        const el = wrap.current;
        if (!el) return;
        const k = Math.min(1, Math.max(0, (p - 0.12) / 0.55));
        const fade = 1 - k * k * (3 - 2 * k);
        el.style.opacity = String(fade);
        el.style.visibility = fade < 0.002 ? "hidden" : "visible";
        if (horizon.current) horizon.current.style.transform = `translate3d(0, ${Math.min(1, p) * 14}svh, 0)`;
      }),
    []
  );

  return (
    <div ref={wrap} className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-bg" aria-hidden>
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={horizon}
        src="/hero/horizon.webp"
        alt=""
        width={2400}
        height={320}
        decoding="async"
        className="hero-horizon absolute inset-x-0 bottom-0 h-[15svh] w-full object-cover md:h-[19svh]"
      />
    </div>
  );
}
