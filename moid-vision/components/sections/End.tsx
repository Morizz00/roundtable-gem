"use client";

import { useRef } from "react";
import { useReveal } from "@/components/motion/useReveal";
import { site, type Section } from "@/content/site";
import MeteorShower from "./MeteorShower";

export default function End({ data }: { data: Section }) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  const links = [
    { label: "GitHub", href: site.links.github },
    { label: "LinkedIn", href: site.links.linkedin },
    { label: "LeetCode", href: site.links.leetcode },
    { label: "Kaggle", href: site.links.kaggle },
    { label: "TensorTonic", href: site.links.tensortonic },
    { label: "Email", href: `mailto:${site.links.email}` },
  ];

  return (
    <section
      ref={ref}
      id={data.id}
      data-section
      aria-labelledby="end-title"
      className="pointer-events-none relative h-[100svh] min-h-[560px] w-full"
    >
      <MeteorShower />

      <div className="absolute inset-x-0 top-[19%] flex flex-col items-center md:top-[16%]">
        <h2
          id="end-title"
          data-reveal="mask"
          className="overflow-hidden pb-[0.08em] font-display text-[clamp(2.2rem,1.4rem+2.6vw,3.6rem)] font-light leading-none text-ink"
        >
          <span className="block">{data.title}</span>
        </h2>
        <span data-reveal className="mt-7 block h-9 w-px bg-ink/50" aria-hidden />
      </div>

      <footer className="absolute bottom-8 left-6 right-16 md:bottom-10 md:left-[6.6vw]">
        <ul className="body-copy flex flex-wrap gap-x-10 gap-y-2 md:gap-x-14">
          {links.map((l) => {
            const external = l.href.startsWith("http");
            return (
              <li key={l.label} data-reveal>
                <a
                  href={l.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="link-quiet pointer-events-auto !text-ink/80 hover:!text-ink"
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>
        <p data-reveal className="meta mt-5 !text-ink-3">
          © {new Date().getFullYear()} {site.name}
        </p>
      </footer>
    </section>
  );
}
