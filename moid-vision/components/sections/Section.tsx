"use client";

import { useEffect, useRef, useState } from "react";
import { sectionIndex, type Section as SectionData, type Stat } from "@/content/site";
import { useReveal } from "@/components/motion/useReveal";
import { prefersReducedMotion } from "@/lib/device";
import { scrollStore } from "@/lib/scroll";

/** Small index + hairline, e.g. "02 —" */
export function IndexMark({ index }: { index: string }) {
  return (
    <div data-reveal className="meta !text-ink-2">
      <span>{index}</span>
      <span className="rule mt-2" />
    </div>
  );
}

export function Cta({ href, label }: { href: string; label: string }) {
  const external = href.startsWith("http");
  return (
    <a
      data-reveal
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="cta pointer-events-auto meta !text-ink !tracking-[0.2em]"
    >
      {label}
      <span className="arrow" aria-hidden>
        →
      </span>
    </a>
  );
}

const fmt = (s: Stat, v: number) => `${s.prefix ?? ""}${v.toFixed(s.decimals ?? 0)}${s.suffix ?? ""}`;

/** A number that counts up the first time it scrolls into view. */
function StatFigure({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  // server and first paint show the real value (no-JS, crawlers, reduced motion)
  const [v, setV] = useState(stat.value);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    setV(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const k = Math.min(1, (now - t0) / 1500);
          setV(stat.value * (1 - Math.pow(1 - k, 4)));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [stat.value]);

  return (
    <div ref={ref} data-reveal>
      <div className="font-display text-[clamp(1.6rem,1.1rem+1.4vw,2.5rem)] font-light leading-none text-ink lining-nums tabular-nums">
        <span aria-hidden>{fmt(stat, v)}</span>
        <span className="sr-only">{fmt(stat, stat.value)}</span>
      </div>
      <div className="meta mt-2 max-w-[17ch] !normal-case !tracking-[0.04em] !leading-[1.45]">{stat.label}</div>
    </div>
  );
}

export function Stats({ items, mobile = true }: { items: Stat[]; mobile?: boolean }) {
  return (
    <div className={`mt-7 max-w-[34rem] grid-cols-3 gap-x-5 gap-y-5 md:mt-9 md:grid md:gap-x-8 ${mobile ? "grid" : "hidden"}`}>
      {items.map((s) => (
        <StatFigure key={s.label} stat={s} />
      ))}
    </div>
  );
}

const smooth = (x: number, a: number, b: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * Drives a section's copy from the scroll position, so it dissolves into the
 * flight instead of being cut at the section edge: it fades, drifts a little
 * with the scroll and softens as it leaves, and the title fills in with a
 * gradient as it arrives. Writes styles directly (no React re-renders).
 */
export function useFlight(id: SectionData["id"], el: React.RefObject<HTMLElement>) {
  useEffect(() => {
    const idx = sectionIndex(id);
    const reduced = prefersReducedMotion();
    return scrollStore.subscribe((p) => {
      const node = el.current;
      if (!node) return;
      const d = p - idx;
      const a = Math.abs(d);
      const k = Math.min(1, Math.max(0, (0.6 - a) / 0.36));
      node.style.setProperty("--k", k.toFixed(3));
      if (reduced) return;
      const op = 1 - smooth(a, 0.3, 0.68);
      node.style.opacity = op.toFixed(3);
      node.style.visibility = op < 0.003 ? "hidden" : "visible";
      node.style.filter = a > 0.22 ? `blur(${(smooth(a, 0.22, 0.68) * 7).toFixed(2)}px)` : "";
      node.style.transform = `translate3d(0, ${(-d * 7).toFixed(2)}vh, 0)`;
    });
  }, [id, el]);
}

/**
 * Standard project section. Copy sits on `data.side` (left by default), the
 * 3D body (rendered by the fixed <Universe/> canvas) on the other.
 */
export default function Section({ data }: { data: SectionData }) {
  const ref = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  useReveal(ref);
  useFlight(data.id, copy);
  const right = data.side === "right";

  return (
    <section
      ref={ref}
      id={data.id}
      data-section
      aria-labelledby={`${data.id}-title`}
      className="pointer-events-none relative h-[100svh] min-h-[560px] w-full"
    >
      <div
        className={`absolute left-6 right-6 top-[15%] md:top-1/2 md:w-[min(36rem,44vw)] md:-translate-y-1/2 ${
          right ? "md:left-auto md:right-[6.2vw]" : "md:left-[6.6vw] md:right-auto"
        }`}
      >
        <div ref={copy} className="will-change-transform">
        <IndexMark index={data.index} />

        <h2 id={`${data.id}-title`} data-reveal="mask" className="title mt-5 overflow-hidden pb-[0.06em]">
          <span className="title-grad block">{data.title}</span>
        </h2>

        {data.tags && (
          <p data-reveal className="meta mt-4 md:mt-5">
            {data.tags.join(" / ")}
          </p>
        )}
        {data.subtitle && (
          <p data-reveal className="meta mt-4 md:mt-5">
            {data.subtitle}
          </p>
        )}

        {data.blurb && (
          <p data-reveal className="body-copy mt-5 max-w-[46ch] !text-ink/80 md:mt-7">
            {data.blurb.join(" ")}
          </p>
        )}

        {data.stats && <Stats items={data.stats} mobile={data.mobileStats !== false} />}

        {data.cta && (
          <div className="mt-7 md:mt-9">
            <Cta href={data.cta.href} label={data.cta.label} />
          </div>
        )}

        {data.list && (
          <p data-reveal className="meta mt-8 hidden max-w-[34rem] !leading-[2] md:block">
            {data.listTitle && <span className="mr-3 !text-ink-3">{data.listTitle} —</span>}
            <span className="!text-ink/75">{data.list.join("  ·  ")}</span>
          </p>
        )}
        {data.extra?.map((x) => (
          <p key={x.title} data-reveal className="meta mt-2 hidden max-w-[34rem] !leading-[2] md:block">
            <span className="mr-3 !text-ink-3">{x.title} —</span>
            <span className="!text-ink/75">{x.items.join("  ·  ")}</span>
          </p>
        ))}
        </div>
      </div>
    </section>
  );
}
