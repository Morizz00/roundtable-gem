"use client";

import { useRef } from "react";
import { useReveal } from "@/components/motion/useReveal";
import { mapCopy, type Section } from "@/content/site";
import { IndexMark } from "./Section";

/** Copy that frames the constellation (the stars themselves live in the 3D scene). */
export default function MapIntro({ data }: { data: Section }) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  return (
    <section
      ref={ref}
      id={data.id}
      data-section
      aria-label={data.title}
      className="pointer-events-none relative h-[100svh] min-h-[560px] w-full overflow-hidden"
    >
      <div className="absolute left-6 top-[15%] md:left-[4.2vw] md:top-[26%]">
        <IndexMark index={data.index} />
        <h2 className="body-copy mt-6 !text-ink">
          {mapCopy.lead.map((l) => (
            <span key={l} data-reveal className="block">
              {l}
            </span>
          ))}
        </h2>
        <span data-reveal className="rule mt-6 !w-5" />
        <p className="body-copy mt-6">
          {mapCopy.hint.map((l) => (
            <span key={l} data-reveal className="block">
              {l}
            </span>
          ))}
        </p>
      </div>

      <p
        className="meta absolute right-6 top-[15%] text-right !leading-[1.9] !text-ink/90 md:right-[4.6vw] md:top-[52%] md:text-left"
        aria-hidden
      >
        {mapCopy.side.map((l) => (
          <span key={l} data-reveal className="block">
            {l}
          </span>
        ))}
      </p>
    </section>
  );
}
