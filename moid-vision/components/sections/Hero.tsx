"use client";

import { useEffect, useRef, useState } from "react";
import { useReveal } from "@/components/motion/useReveal";
import { callouts, hero, sectionIndex, site, type SectionId } from "@/content/site";
import { scrollStore, scrollToSection } from "@/lib/scroll";
import { IndexMark } from "./Section";
import HeroSky from "./HeroSky";
import HeroRock from "./HeroRock";

/*
 * Everything below is authored in the coordinates of the reference artwork
 * (a 1271 × 842 frame), cropped to BOX. Positions map 1:1 to the mockup and
 * scale with the container.
 */
const BOX = { x: 156, y: 95, w: 960, h: 660 };
const C = { x: 636, y: 383 };
const pctX = (x: number) => `${((x - BOX.x) / BOX.w) * 100}%`;
const pctY = (y: number) => `${((y - BOX.y) / BOX.h) * 100}%`;
const pctW = (w: number) => `${(w / BOX.w) * 100}%`;

type Orbit = { rx: number; ry: number; rot: number };
const INNER: Orbit = { rx: 376, ry: 86, rot: 0 };
const OUTER: Orbit = { rx: 468, ry: 168, rot: -8 };

const deg = Math.PI / 180;
function onOrbit(o: Orbit, t: number): [number, number] {
  const x = o.rx * Math.cos(t * deg), y = o.ry * Math.sin(t * deg);
  const c = Math.cos(o.rot * deg), s = Math.sin(o.rot * deg);
  return [C.x + x * c - y * s, C.y + x * s + y * c];
}

/** node on an orbit → elbow (offset) → underline the label sits on */
const NODES: Record<string, { orbit: Orbit; t: number; dx: number; dy: number; side: "l" | "r" }> = {
  roundtableci: { orbit: OUTER, t: 245, dx: -80, dy: -62, side: "l" },
  research: { orbit: OUTER, t: 140, dx: -56, dy: 42, side: "l" },
  forklore: { orbit: OUTER, t: 318, dx: 64, dy: -56, side: "r" },
  about: { orbit: INNER, t: 22, dx: 66, dy: 44, side: "r" },
  contact: { orbit: OUTER, t: 62, dx: 84, dy: 56, side: "r" },
};
const LINE = 58;
/** asteroid image size (the rock itself fills ~65% of the square) */
const ROCK = 292;
/** how far the word moves right so the O lands on the centre */
const WORD_SHIFT = 27;

const leaders = callouts.map((c) => {
  const n = NODES[c.target];
  const dot = onOrbit(n.orbit, n.t);
  const elbow: [number, number] = [dot[0] + n.dx, dot[1] + n.dy];
  const end: [number, number] = [elbow[0] + (n.side === "l" ? -LINE : LINE), elbow[1]];
  return { ...c, dot, elbow, end, side: n.side };
});

const ellipsePath = (o: Orbit) => {
  const a = onOrbit(o, 0), b = onOrbit(o, 180);
  return `M${a[0]} ${a[1]}A${o.rx} ${o.ry} ${o.rot} 1 1 ${b[0]} ${b[1]}A${o.rx} ${o.ry} ${o.rot} 1 1 ${a[0]} ${a[1]}`;
};
/** lower half of the inner orbit, drawn again in front of the asteroid */
const frontArc = (() => {
  const a = onOrbit(INNER, 0), b = onOrbit(INNER, 180);
  return `M${a[0]} ${a[1]}A${INNER.rx} ${INNER.ry} 0 0 1 ${b[0]} ${b[1]}`;
})();

const CROSS: [number, number][] = [
  [520, 250],
  [770, 262],
  [512, 506],
  [782, 494],
];

/** debris: [x, y, size, image, behind wordmark?, rotation] in reference coords */
const FRAGMENTS: [number, number, number, number, boolean, number][] = [
  [470, 296, 48, 1, true, 0],
  [712, 250, 20, 3, true, 120],
  [930, 350, 26, 5, true, 40],
  [758, 300, 34, 2, false, -20],
  [722, 478, 56, 4, false, 10],
  [552, 494, 30, 6, false, 65],
  [420, 440, 32, 3, false, -35],
];

function Svg({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <svg
      viewBox={`${BOX.x} ${BOX.y} ${BOX.w} ${BOX.h}`}
      className={`absolute inset-0 h-full w-full overflow-visible ${className}`}
      fill="none"
      aria-hidden
    >
      {children}
    </svg>
  );
}

const d = (s: number) => ({ style: { animationDelay: `${s}s` } });

function Fragment({ f, i }: { f: (typeof FRAGMENTS)[number]; i: number }) {
  const [x, y, size, img, behind, rot] = f;
  // nearer pieces (in front of the word, larger) drift further with the cursor
  const depth = (behind ? 5 : 14) * (0.6 + size / 90);
  return (
    <div
      className="hud-fade absolute"
      style={{
        left: pctX(x - size / 2),
        top: pctY(y - size / 2),
        width: pctW(size),
        aspectRatio: "1",
        animationDelay: `${1 + i * 0.08}s`,
        transform: `translate3d(calc(var(--mx, 0) * ${-depth.toFixed(1)}px), calc(var(--my, 0) * ${-depth.toFixed(1)}px), 0)`,
        transition: "transform 0.9s cubic-bezier(0.2, 0.7, 0.1, 1)",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/hero/frag-${img}.webp`}
        alt=""
        width={300}
        height={300}
        decoding="async"
        className="hero-drift block h-full w-full"
        style={{ ["--r" as string]: `${rot}deg`, animationDuration: `${22 + i * 5}s`, animationDelay: `${-i * 3}s` }}
      />
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const rock = useRef<HTMLDivElement>(null);
  const [hot, setHot] = useState<string | null>(null);
  useReveal(ref, { immediate: true });

  // the asteroid lags the page a little as it scrolls away (depth)
  useEffect(
    () =>
      scrollStore.subscribe((p) => {
        if (rock.current) rock.current.style.transform = `translate3d(0, ${Math.min(1.2, p) * 22}%, 0)`;
      }),
    []
  );

  const go = (e: React.MouseEvent, target: SectionId) => {
    e.preventDefault();
    scrollToSection(sectionIndex(target));
  };

  return (
    <section
      ref={ref}
      id="hero"
      data-section
      className="pointer-events-none relative h-[100svh] min-h-[560px] w-full overflow-hidden"
    >
      <HeroSky />

      <h1 className="sr-only">
        {site.name}: {hero.roles.join(" ")} {hero.about.join(" ")}
      </h1>

      {/* left column */}
      <div className="absolute left-6 top-[11%] md:left-[4.2vw] md:top-[14%]" aria-hidden>
        <IndexMark index="01" />
        <p className="body-copy mt-5 !text-ink">
          {hero.roles.map((l) => (
            <span key={l} data-reveal className="block">
              {l}
            </span>
          ))}
        </p>
        <span data-reveal className="rule mt-6 !w-4" />
        {/* the longer line is desktop-only; on phones it lives in the sr-only h1 */}
        <div className="hidden md:block">
          <p className="body-copy mt-6">
            {hero.about.map((l) => (
              <span key={l} data-reveal className="block">
                {l}
              </span>
            ))}
          </p>
          <span data-reveal className="rule mt-6 !w-4" />
        </div>
      </div>

      {/* right statement */}
      <div className="absolute right-6 top-[11%] text-right md:right-[4.2vw] md:top-[35%] md:text-left" aria-hidden>
        <p className="body-copy !text-ink/90">
          {hero.motto.map((l) => (
            <span key={l} data-reveal className="block">
              {l}
            </span>
          ))}
        </p>
        <span data-reveal className="rule ml-auto mt-4 !w-4 md:ml-0" />
      </div>

      {/* central composition */}
      <div data-hero-comp className="absolute left-1/2 top-[44%] aspect-[960/660] w-[min(112vw,114vh)] -translate-x-1/2 -translate-y-[43.6%] [container-type:inline-size] md:top-[45.5%] md:w-[min(75.5vw,114vh)]">
        {/* back plane: orbits, axes, crosshairs */}
        <Svg>
          <defs>
            <linearGradient id="hud-h" x1="150" x2="1122" y1="0" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#ece6da" stopOpacity="0" />
              <stop offset="0.2" stopColor="#ece6da" stopOpacity="0.32" />
              <stop offset="0.8" stopColor="#ece6da" stopOpacity="0.32" />
              <stop offset="1" stopColor="#ece6da" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="hud-v" x1="0" x2="0" y1="110" y2="740" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#ece6da" stopOpacity="0" />
              <stop offset="0.25" stopColor="#ece6da" stopOpacity="0.22" />
              <stop offset="0.75" stopColor="#ece6da" stopOpacity="0.22" />
              <stop offset="1" stopColor="#ece6da" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g strokeWidth="0.75">
            <path className="hud-draw hidden md:block" pathLength={1} d={ellipsePath(OUTER)} stroke="#ece6da" strokeOpacity="0.16" {...d(0.2)} />
            <path className="hud-draw" pathLength={1} d={ellipsePath(INNER)} stroke="#ece6da" strokeOpacity="0.4" {...d(0.35)} />
            <path className="hud-draw" pathLength={1} d={`M150 ${C.y}H1122`} stroke="url(#hud-h)" {...d(0.5)} />
            <path className="hud-draw" pathLength={1} d={`M${C.x} 110V740`} stroke="url(#hud-v)" {...d(0.5)} />
          </g>
          <g className="hud-fade hidden md:block" stroke="#ece6da" strokeOpacity="0.38" strokeWidth="0.75" {...d(1.1)}>
            {CROSS.map(([x, y]) => (
              <path key={`${x}${y}`} d={`M${x - 5} ${y}H${x + 5}M${x} ${y - 5}V${y + 5}`} />
            ))}
          </g>
          <g className="hud-fade" fill="#ece6da" {...d(0.9)}>
            <circle cx={onOrbit(INNER, 180)[0]} cy={C.y} r={2.6} fillOpacity="0.75" />
            <circle cx={onOrbit(INNER, 0)[0]} cy={C.y} r={2.6} fillOpacity="0.75" />
            <circle className="hidden md:block" cx={onOrbit(OUTER, 90)[0]} cy={onOrbit(OUTER, 90)[1]} r={1.8} fillOpacity="0.5" />
            <circle className="hidden md:block" cx={onOrbit(OUTER, 270)[0]} cy={onOrbit(OUTER, 270)[1]} r={1.8} fillOpacity="0.5" />
          </g>
        </Svg>

        {/* debris behind the lettering */}
        {FRAGMENTS.filter((f) => f[4]).map((f, i) => (
          <Fragment key={`b${i}`} f={f} i={i} />
        ))}

        {/* wordmark: shifted so its "O" sits on the orbit centre, where the asteroid takes its place */}
        <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: pctX(C.x + WORD_SHIFT), top: pctY(C.y - 4) }} aria-hidden>
          <div data-reveal="mask" className="overflow-hidden px-[2cqw] pb-[0.04em] pt-[0.08em]">
            <span className="hero-word block">{hero.wordmark}</span>
          </div>
        </div>

        {/* the asteroid: the subject, overlapping the wordmark */}
        <div
          ref={rock}
          className="absolute will-change-transform"
          style={{ left: pctX(C.x - ROCK / 2), top: pctY(C.y - 6 - ROCK / 2), width: pctW(ROCK), aspectRatio: "1" }}
        >
          <div className="hud-fade h-full w-full" {...d(0.6)}>
            <HeroRock />
          </div>
        </div>

        {/* debris in front */}
        {FRAGMENTS.filter((f) => !f[4]).map((f, i) => (
          <Fragment key={`f${i}`} f={f} i={i + 3} />
        ))}

        {/* front plane: near half of the inner orbit + leaders and nodes */}
        <Svg>
          <path className="hud-draw" pathLength={1} d={frontArc} stroke="#ece6da" strokeOpacity="0.4" strokeWidth="0.75" {...d(0.35)} />
          <g className="hidden md:block">
            {leaders.map((l, i) => (
              <g key={l.label}>
                <path
                  className="hud-draw"
                  pathLength={1}
                  d={`M${l.dot[0]} ${l.dot[1]}L${l.elbow[0]} ${l.elbow[1]}H${l.end[0]}`}
                  stroke="#ece6da"
                  strokeOpacity={hot === l.target ? 0.7 : 0.32}
                  strokeWidth="0.75"
                  style={{ animationDelay: `${0.9 + i * 0.1}s`, transition: "stroke-opacity .4s ease" }}
                />
                <circle
                  className="hud-fade"
                  cx={l.dot[0]}
                  cy={l.dot[1]}
                  r={hot === l.target ? 3.6 : 2.6}
                  fill={hot === l.target ? "#f3dcb0" : "#ece6da"}
                  fillOpacity={hot === l.target ? 1 : 0.8}
                  style={{ animationDelay: `${1.1 + i * 0.1}s`, transition: "all .4s ease" }}
                />
              </g>
            ))}
          </g>
        </Svg>

        {/* labels (desktop / tablet) */}
        <nav aria-label="Sections" className="hidden md:block">
          {leaders.map((l, i) => {
            const left = l.side === "l";
            return (
              <a
                key={l.label}
                href={`#${l.target}`}
                onClick={(e) => go(e, l.target)}
                onMouseEnter={() => setHot(l.target)}
                onMouseLeave={() => setHot(null)}
                onFocus={() => setHot(l.target)}
                onBlur={() => setHot(null)}
                className="hud-fade hud-callout pointer-events-auto absolute -translate-y-full pb-[0.5em]"
                style={{
                  top: pctY(l.end[1]),
                  ...(left ? { left: pctX(l.end[0]) } : { right: `calc(100% - ${pctX(l.end[0])})`, textAlign: "right" }),
                  animationDelay: `${1.2 + i * 0.1}s`,
                }}
              >
                <span className="block text-ink-3">{l.n}</span>
                <span className="block">{l.label}</span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* phones: the same five destinations as a quiet row under the composition */}
      <nav aria-label="Sections" className="absolute inset-x-6 top-[66%] md:hidden">
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          {callouts.map((c, i) => (
            <li key={c.n} className="hud-fade" style={{ animationDelay: `${1.2 + i * 0.08}s` }}>
              <a href={`#${c.target}`} onClick={(e) => go(e, c.target)} className="hud-callout pointer-events-auto">
                <span className="mr-2 text-ink-3">{c.n}</span>
                {c.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
