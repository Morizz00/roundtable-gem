"use client";

import { useEffect, useRef } from "react";
import { sections } from "@/content/site";
import { scrollStore, scrollToSection } from "@/lib/scroll";
import { warp } from "@/lib/interact";

const last = sections.length - 1;

/**
 * Mission-control telemetry laid over the space scenes: a vertical ruler with
 * a tick per section and a marker that rides the scroll, plus a live readout
 * of the current sector and warp factor. Purely a read-out of real state.
 */
export default function FlightDeck() {
  const marker = useRef<HTMLSpanElement>(null);
  const readout = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const warpEl = useRef<HTMLSpanElement>(null);
  const idx = useRef(0);

  useEffect(() => {
    const off = scrollStore.subscribe((p) => {
      const c = Math.min(last, Math.max(0, p));
      if (marker.current) marker.current.style.top = `${(c / last) * 100}%`;
      const i = Math.round(c);
      if (i !== idx.current) idx.current = i;
      if (label.current) {
        label.current.textContent = `${String(i + 1).padStart(2, "0")} · ${sections[i].id.toUpperCase()}`;
      }
      if (readout.current) readout.current.style.opacity = i === 0 ? "0" : "1";
    });
    // the browser scrollbar lights up while the page is moving
    let idle: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      document.documentElement.classList.add("is-scrolling");
      clearTimeout(idle);
      idle = setTimeout(() => document.documentElement.classList.remove("is-scrolling"), 650);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (warpEl.current) warpEl.current.textContent = `WARP ${(warp.value * 9.9).toFixed(1).padStart(4, "0")}`;
    };
    raf = requestAnimationFrame(tick);
    return () => {
      off();
      window.removeEventListener("scroll", onScroll);
      clearTimeout(idle);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* left ruler */}
      <div
        aria-hidden
        className="absolute bottom-[18%] left-[1.6vw] top-[18%] hidden w-3 md:block"
        style={{ opacity: 0.9 }}
      >
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-ink/15" />
        {sections.map((s, i) => (
          <button
            key={s.id}
            type="button"
            tabIndex={-1}
            onClick={() => scrollToSection(i)}
            className="pointer-events-auto absolute left-0 h-3 w-3 -translate-y-1/2"
            style={{ top: `${(i / last) * 100}%` }}
            title={s.title}
          >
            <span className="absolute left-1/2 top-1/2 h-px w-2 -translate-x-1/2 bg-ink/40 transition-all duration-300 hover:w-3 hover:bg-ink" />
          </button>
        ))}
        <span
          ref={marker}
          className="absolute left-1/2 block h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-warm bg-black"
          style={{ top: "0%" }}
        />
      </div>

      {/* telemetry */}
      <div
        ref={readout}
        aria-hidden
        className="meta absolute bottom-7 right-[calc(4.2vw+2.8rem)] hidden flex-col items-end gap-1 text-right transition-opacity duration-700 md:bottom-10 md:flex"
        style={{ opacity: 0 }}
      >
        <span ref={label} className="!text-ink/80" />
        <span ref={warpEl} className="!text-[0.62rem] !text-ink-3" />
      </div>
    </>
  );
}
