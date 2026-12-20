"use client";

import type Lenis from "lenis";

/**
 * Tiny mutable scroll store shared by the DOM and the WebGL scene.
 * `progress` is measured in sections: 0 = first section fully in view,
 * 1 = second section fully in view, etc. Read it inside useFrame (no React
 * re-render); subscribe only for coarse UI like the HUD counter.
 */
type Listener = (progress: number) => void;

const state = {
  progress: 0,
  lenis: null as Lenis | null,
  listeners: new Set<Listener>(),
};

export const scrollStore = {
  get progress() {
    return state.progress;
  },
  set(progress: number) {
    state.progress = progress;
    state.listeners.forEach((l) => l(progress));
  },
  subscribe(l: Listener) {
    state.listeners.add(l);
    l(state.progress);
    return () => {
      state.listeners.delete(l);
    };
  },
  setLenis(l: Lenis | null) {
    state.lenis = l;
  },
};

export function scrollToSection(index: number) {
  const el = document.querySelectorAll<HTMLElement>("[data-section]")[index];
  if (!el) return;
  if (state.lenis) {
    state.lenis.scrollTo(el, { duration: 2.4 });
  } else {
    el.scrollIntoView({ behavior: "auto" });
  }
}

/** Measure progress against the real section offsets (they are 100svh each). */
export function readProgress() {
  const vh = window.innerHeight || 1;
  return window.scrollY / vh;
}
