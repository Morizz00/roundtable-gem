"use client";

/**
 * Hover state shared by the WebGL scene and the DOM (cursor hint, Lab list).
 * Plain mutable store + subscribe, same pattern as lib/scroll.ts.
 */
export type Hint = { title: string; action: string } | null;

type Listener<T> = (v: T) => void;

function store<T>(initial: T) {
  let value = initial;
  const listeners = new Set<Listener<T>>();
  return {
    get: () => value,
    set(v: T) {
      if (v === value) return;
      value = v;
      listeners.forEach((l) => l(v));
    },
    subscribe(l: Listener<T>) {
      listeners.add(l);
      l(value);
      return () => {
        listeners.delete(l);
      };
    },
  };
}

/** what the pointer is over in the 3D scene (drives the cursor hint) */
export const hintStore = store<Hint>(null);

/** which Lab moon is highlighted (index into labItems), from 3D or the DOM list */
export const labStore = store<number | null>(null);

/** 0..1: how hard the camera is "jumping" right now (written by CameraRig). */
export const warp = { value: 0 };

export function openExternal(href: string) {
  if (href.startsWith("mailto:")) window.location.href = href;
  else window.open(href, "_blank", "noopener,noreferrer");
}
