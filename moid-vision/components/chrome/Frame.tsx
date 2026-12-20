"use client";

import { useEffect, useState } from "react";
import FlightDeck from "./FlightDeck";
import { scrollStore, scrollToSection } from "@/lib/scroll";
import { callouts, sections, sectionIndex, site, type SectionId } from "@/content/site";

const NAV: { label: string; target: SectionId }[] = [
  { label: "Work", target: "roundtableci" },
  { label: "Projects", target: "contextiq" },
  { label: "Research", target: "research" },
  { label: "About", target: "about" },
  { label: "Contact", target: "contact" },
];

const total = sections.length;
const pad = (n: number) => String(n).padStart(2, "0");

export default function Frame() {
  const [current, setCurrent] = useState(0);

  useEffect(
    () =>
      scrollStore.subscribe((p) => {
        const i = Math.min(total - 1, Math.max(0, Math.round(p)));
        setCurrent((prev) => (prev === i ? prev : i));
      }),
    []
  );

  const go = (e: React.MouseEvent, target: SectionId) => {
    e.preventDefault();
    scrollToSection(sectionIndex(target));
  };

  const showCoords = current === 0 || current === total - 1;

  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      {/* top bar */}
      <header className="absolute inset-x-0 top-0 flex items-start justify-between px-6 pt-6 md:px-[4.2vw] md:pt-8">
        <a
          href="#hero"
          onClick={(e) => go(e, "hero")}
          className="pointer-events-auto meta flex items-center gap-4 !text-ink !tracking-[0.12em]"
          aria-label={`${site.name}: back to top`}
        >
          <span className="relative block h-[15px] w-[15px]" aria-hidden>
            <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-ink/80" />
            <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-ink/80" />
          </span>
          {site.wordmark}
        </a>

        <div className="flex items-start gap-10 lg:gap-16">
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-8 lg:gap-12">
              {NAV.map((item) => {
                const active = sections[current]?.id === item.target;
                return (
                  <li key={item.label}>
                    <a
                      href={`#${item.target}`}
                      onClick={(e) => go(e, item.target)}
                      aria-current={active ? "true" : undefined}
                      className={`pointer-events-auto meta transition-colors duration-500 hover:!text-ink ${
                        active ? "!text-ink" : ""
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="meta relative hidden min-w-[9.5rem] text-right sm:block" aria-hidden>
            <div
              className="flex items-center justify-end gap-5 whitespace-nowrap transition-opacity duration-700"
              style={{ opacity: showCoords ? 1 : 0 }}
            >
              <span>
                {site.coords.lat} {site.coords.lng}
              </span>
              <span className="block h-[15px] w-[15px] rounded-full border border-ink/60" />
            </div>
            <div
              className="absolute right-0 top-0 transition-opacity duration-700"
              style={{ opacity: current > 0 && current < total - 1 ? 1 : 0 }}
            >
              [ {pad(current + 1)} / {pad(total)} ]
            </div>
            <div
              className="mt-2 transition-opacity duration-700"
              style={{ opacity: current === total - 1 ? 1 : 0 }}
            >
              [ {pad(total)} / {pad(total)} ]
            </div>
          </div>
        </div>
      </header>

      {/* scroll cue — hero only */}
      <button
        type="button"
        onClick={() => scrollToSection(1)}
        className="pointer-events-auto absolute bottom-7 left-6 flex items-center gap-5 transition-opacity duration-700 md:bottom-10 md:left-[4.2vw]"
        style={{ opacity: current === 0 ? 1 : 0, pointerEvents: current === 0 ? "auto" : "none" }}
        aria-label="Scroll to explore"
      >
        <span className="relative block h-[22px] w-[22px] rounded-full border border-ink/70">
          <span className="absolute left-1/2 top-[5px] h-[3px] w-[3px] -translate-x-1/2 animate-[cue_2.2s_ease-in-out_infinite] rounded-full bg-ink" />
        </span>
        <span className="meta !text-ink/80">Scroll to explore</span>
      </button>

      {/* hero-only index rail: mirrors the numbered callouts */}
      <nav
        aria-label="Jump to"
        className="absolute bottom-8 right-6 hidden flex-col items-end transition-opacity duration-700 md:bottom-10 md:right-[4.2vw] md:flex"
        style={{ opacity: current === 0 ? 1 : 0, pointerEvents: current === 0 ? "auto" : "none" }}
      >
        <span className="mb-3 block h-10 w-px bg-ink/50" aria-hidden />
        <ul className="meta flex flex-col items-end gap-[0.45rem] !tracking-[0.1em]">
          {callouts.map((c) => (
            <li key={c.n}>
              <a
                href={`#${c.target}`}
                onClick={(e) => go(e, c.target)}
                aria-label={c.label}
                tabIndex={current === 0 ? 0 : -1}
                className="pointer-events-auto transition-colors duration-300 hover:!text-ink"
              >
                {c.n}
              </a>
            </li>
          ))}
        </ul>
        <span className="mt-3 block h-px w-3 bg-ink/70" aria-hidden />
      </nav>

      <FlightDeck />

      {/* crosshair (every section but the hero) */}
      <div
        className="absolute bottom-8 right-6 h-6 w-6 transition-opacity duration-700 md:bottom-10 md:right-[4.2vw]"
        style={{ opacity: current === 0 ? 0 : 1 }}
        aria-hidden
      >
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-ink/70" />
        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-ink/70" />
      </div>
    </div>
  );
}
