"use client";

import { useEffect, useRef } from "react";
import { hintStore } from "@/lib/interact";

/** Small label that follows the mouse while it is over an interactive body. */
export default function CursorHint() {
  const el = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLSpanElement>(null);
  const action = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !el.current) return;
      el.current.style.transform = `translate3d(${e.clientX + 18}px, ${e.clientY + 16}px, 0)`;
    };
    window.addEventListener("pointermove", move, { passive: true });
    const off = hintStore.subscribe((h) => {
      if (!el.current) return;
      el.current.style.opacity = h ? "1" : "0";
      if (h && title.current && action.current) {
        title.current.textContent = h.title;
        action.current.textContent = h.action;
      }
    });
    return () => {
      window.removeEventListener("pointermove", move);
      off();
    };
  }, []);

  return (
    <div
      ref={el}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden opacity-0 transition-opacity duration-200 md:block"
    >
      <div className="border border-hair bg-black/70 px-3 py-2 backdrop-blur-sm">
        <span ref={title} className="meta block !text-ink" />
        <span ref={action} className="meta mt-1 block !text-[0.6rem] !text-ink-3" />
      </div>
    </div>
  );
}
