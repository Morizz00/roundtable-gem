import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, SplitText);

interface SplitTextRevealProps {
  text: string;
  tag?: "h1" | "h2" | "h3" | "p";
  className?: string;
  style?: React.CSSProperties;
}

/** GSAP SplitText word-by-word reveal, masked per-line, for headline copy. */
const SplitTextReveal: React.FC<SplitTextRevealProps> = ({ text, tag = "h1", className, style }) => {
  const container = useRef<HTMLDivElement | null>(null);
  const Tag = tag as keyof JSX.IntrinsicElements;

  useGSAP(
    () => {
      const el = container.current?.querySelector<HTMLElement>("[data-split-text]");
      if (!el) return;
      const split = SplitText.create(el, { type: "lines, words", mask: "lines" });
      gsap.set(split.words, { opacity: 0, y: "100%" });
      gsap.to(split.words, {
        opacity: 1,
        y: "0%",
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.03,
      });
      return () => split.revert();
    },
    { scope: container, dependencies: [text] }
  );

  return (
    <div ref={container}>
      <Tag data-split-text className={className} style={style}>
        {text}
      </Tag>
    </div>
  );
};

export default SplitTextReveal;
