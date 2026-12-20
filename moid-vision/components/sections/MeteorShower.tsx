"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/device";
import { scrollStore } from "@/lib/scroll";
import { sectionIndex } from "@/content/site";

const COUNT = 26;

/** deterministic spread so server and client markup always match */
const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

const METEORS = Array.from({ length: COUNT }, (_, i) => ({
  left: -10 + rnd(i, 1) * 130, // vw, starts across and beyond the right edge
  top: -6 + rnd(i, 2) * 38, // vh, only the sky above the horizon
  len: 90 + rnd(i, 3) * 190, // tail length, px
  dur: 5 + rnd(i, 4) * 8, // full cycle incl. the quiet gap, s
  delay: -rnd(i, 5) * 12, // negative: already mid-shower on arrival
  travel: 520 + rnd(i, 6) * 700, // px
  bright: 0.55 + rnd(i, 7) * 0.45,
}));

/**
 * Meteors crossing the dusk sky of the finale: thin warm streaks with a bright
 * head, falling toward the lower left in short bursts. Pure CSS animation on a
 * container whose opacity follows the scroll, so it costs nothing elsewhere.
 */
export default function MeteorShower() {
  const wrap = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => setOn(!prefersReducedMotion()), []);

  useEffect(() => {
    const end = sectionIndex("end");
    return scrollStore.subscribe((p) => {
      const el = wrap.current;
      if (!el) return;
      const k = Math.min(1, Math.max(0, (p - (end - 0.6)) / 0.5));
      el.style.opacity = (k * k * (3 - 2 * k)).toFixed(3);
      el.style.visibility = k < 0.005 ? "hidden" : "visible";
    });
  }, []);

  if (!on) return null;
  return (
    <div ref={wrap} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" style={{ opacity: 0 }}>
      {METEORS.map((m, i) => (
        <span
          key={i}
          className="meteor absolute block"
          style={
            {
              left: `${m.left}vw`,
              top: `${m.top}vh`,
              width: `${m.len}px`,
              animationDuration: `${m.dur}s`,
              animationDelay: `${m.delay}s`,
              ["--travel" as string]: `-${m.travel}px`,
              ["--b" as string]: m.bright,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
