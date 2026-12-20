"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/device";

gsap.registerPlugin(ScrollTrigger);

/**
 * Reveals children of `root`:
 *  [data-reveal="mask"]  → inner element slides up out of an overflow mask
 *  [data-reveal]         → fade + rise, staggered in DOM order
 * Plays when the section is mostly in view, reverses when it leaves, so the
 * copy always "arrives" with the camera.
 */
export function useReveal(root: RefObject<HTMLElement>, opts: { immediate?: boolean } = {}) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const masks = el.querySelectorAll<HTMLElement>('[data-reveal="mask"] > *');
      const items = el.querySelectorAll<HTMLElement>('[data-reveal]:not([data-reveal="mask"])');

      const tl = gsap.timeline({ paused: true });
      if (masks.length)
        tl.fromTo(masks, { yPercent: 110 }, { yPercent: 0, duration: 1.3, ease: "expo.out", stagger: 0.08 }, 0);
      if (items.length)
        tl.fromTo(
          items,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.1, ease: "power3.out", stagger: 0.06 },
          0.15
        );

      if (opts.immediate) {
        tl.delay(0.6).play();
        return;
      }

      ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "bottom 45%",
        onEnter: () => tl.timeScale(1).play(),
        onEnterBack: () => tl.timeScale(1).play(),
        onLeave: () => tl.timeScale(2.2).reverse(),
        onLeaveBack: () => tl.timeScale(2.2).reverse(),
      });
    }, el);

    return () => ctx.revert();
  }, [root, opts.immediate]);
}
