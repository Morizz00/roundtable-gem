"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/device";
import { scrollStore } from "@/lib/scroll";

/** asteroid-spin.webp: 24 frames, 6 × 4, frame k relit for a turn of k/24 */
const FRAMES = 24;
const COLS = 6;
const ROWS = 4;
const SHEET = "/hero/asteroid-spin.webp";
const IDLE = 0.14; // rad/s, a slow tumble when nobody is touching it
const TAU = Math.PI * 2;

const framePos = (k: number) =>
  `${((k % COLS) / (COLS - 1)) * 100}% ${(Math.floor(k / COLS) / (ROWS - 1)) * 100}%`;

/**
 * The hero asteroid, alive: it turns slowly under a fixed sun (frames from
 * the sprite sheet are rotated back so the light never moves), leans toward
 * the cursor, and can be grabbed and spun. Fragments get the cursor offset as
 * CSS variables (--mx, --my) for parallax.
 */
export default function HeroRock() {
  const wrap = useRef<HTMLDivElement>(null);
  const spin = useRef<HTMLDivElement>(null);
  const fa = useRef<HTMLDivElement>(null);
  const fb = useRef<HTMLDivElement>(null);
  const still = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const st = {
      angle: 0,
      vel: reduced ? 0 : IDLE,
      ready: false,
      drag: null as null | { a: number; t: number; moved: number },
      tilt: { x: 0, y: 0 },
      aim: { x: 0, y: 0 },
    };
    const comp = wrap.current?.closest<HTMLElement>("[data-hero-comp]");

    // swap the static image for the sheet once it has loaded
    const img = new Image();
    img.src = SHEET;
    img.decode().then(
      () => {
        st.ready = true;
        for (const el of [fa.current, fb.current]) if (el) el.style.backgroundImage = `url(${SHEET})`;
        if (still.current) still.current.style.opacity = "0";
      },
      () => {}
    );

    const centre = () => {
      const r = spin.current!.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 };
    };
    const angleAt = (e: PointerEvent) => {
      const c = centre();
      return Math.atan2(e.clientY - c.y, e.clientX - c.x);
    };

    const onMove = (e: PointerEvent) => {
      if (st.drag) {
        const a = angleAt(e);
        let d = a - st.drag.a;
        if (d > Math.PI) d -= TAU;
        if (d < -Math.PI) d += TAU;
        const now = performance.now();
        const dt = Math.max(1, now - st.drag.t) / 1000;
        st.angle += d;
        st.vel = d / dt;
        st.drag = { a, t: now, moved: st.drag.moved + Math.abs(d) };
        return;
      }
      if (e.pointerType !== "mouse" || reduced) return;
      // lean toward the cursor; fragments drift by depth
      const c = centre();
      const nx = Math.max(-1, Math.min(1, (e.clientX - c.x) / (window.innerWidth / 2)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - c.y) / (window.innerHeight / 2)));
      st.aim = { x: nx, y: ny };
      comp?.style.setProperty("--mx", nx.toFixed(3));
      comp?.style.setProperty("--my", ny.toFixed(3));
    };
    const onUp = () => {
      if (!st.drag) return;
      // a tap (no real turn) gives it a kick instead
      if (st.drag.moved < 0.04) st.vel += 4.5;
      st.drag = null;
      document.body.style.cursor = "";
    };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      e.preventDefault();
      st.drag = { a: angleAt(e), t: performance.now(), moved: 0 };
      document.body.style.cursor = "grabbing";
    };

    const hit = spin.current?.parentElement?.querySelector<HTMLElement>("[data-rock-hit]");
    hit?.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (document.hidden || scrollStore.progress > 1.2) return; // off screen

      if (!st.drag) {
        // throws decay back to the idle tumble
        const idle = reduced ? 0 : IDLE;
        st.vel = idle + (st.vel - idle) * Math.exp(-dt * 1.4);
        st.angle += st.vel * dt;
      }
      st.angle = ((st.angle % TAU) + TAU) % TAU;
      if (spin.current) spin.current.style.transform = `rotate(${st.angle}rad)`;

      if (st.ready && fa.current && fb.current) {
        const f = (st.angle / TAU) * FRAMES;
        const k0 = Math.floor(f) % FRAMES;
        const k1 = (k0 + 1) % FRAMES;
        fa.current.style.backgroundPosition = framePos(k0);
        fb.current.style.backgroundPosition = framePos(k1);
        fb.current.style.opacity = (f - Math.floor(f)).toFixed(3);
      }

      const k = 1 - Math.exp(-dt * 4);
      st.tilt.x += (st.aim.x - st.tilt.x) * k;
      st.tilt.y += (st.aim.y - st.tilt.y) * k;
      if (wrap.current)
        wrap.current.style.transform = `perspective(900px) rotateY(${st.tilt.x * 9}deg) rotateX(${-st.tilt.y * 7}deg) translate3d(${st.tilt.x * 6}px, ${st.tilt.y * 5}px, 0)`;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      hit?.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  const layer = "absolute inset-0 bg-no-repeat";
  const size = { backgroundSize: `${COLS * 100}% ${ROWS * 100}%`, backgroundPosition: framePos(0) };

  return (
    <div ref={wrap} className="relative h-full w-full will-change-transform">
      {/* float (CSS animation) and spin (inline transform) live on separate elements */}
      <div className="hero-float h-full w-full">
      <div ref={spin} className="relative h-full w-full">
        {/* first paint: the static render (identical to frame 0) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={still}
          src="/hero/asteroid.webp"
          alt=""
          width={1100}
          height={1100}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 block h-full w-full transition-opacity duration-300"
        />
        <div ref={fa} className={layer} style={size} />
        <div ref={fb} className={layer} style={{ ...size, opacity: 0 }} />
      </div>
      </div>
      {/* grab target: the rock body only, not the transparent corners.
          Phones keep native scrolling here (a tap still kicks the spin). */}
      <div
        data-rock-hit
        aria-hidden
        title="Spin me"
        className="pointer-events-auto absolute inset-[20%] cursor-grab rounded-full md:touch-none"
      />
    </div>
  );
}
