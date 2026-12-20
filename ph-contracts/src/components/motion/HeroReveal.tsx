import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface HeroRevealProps {
  /** Wrap the elements that should animate in with a data-reveal attribute. */
  children: React.ReactNode;
  /** Seconds between each revealed element's start time. */
  stagger?: number;
}

/**
 * GSAP staggered fade+rise entrance for direct children marked with
 * `data-reveal`. Replaces the Framer Motion `variants={stagger}` pattern with
 * a real GSAP timeline, scoped and auto-cleaned via useGSAP.
 */
const HeroReveal: React.FC<HeroRevealProps> = ({ children, stagger = 0.12 }) => {
  const container = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const targets = container.current?.querySelectorAll<HTMLElement>("[data-reveal]");
      if (!targets || targets.length === 0) return;
      gsap.set(targets, { opacity: 0, y: 28 });
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger,
      });
    },
    { scope: container, dependencies: [stagger] }
  );

  return <div ref={container}>{children}</div>;
};

export default HeroReveal;
