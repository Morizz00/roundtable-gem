"use client";

import { useRef } from "react";
import { useReveal } from "@/components/motion/useReveal";
import { site, type Section } from "@/content/site";
import { IndexMark, useFlight } from "./Section";

const strip = (url: string) => url.replace(/^https?:\/\//, "");

export default function Contact({ data }: { data: Section }) {
  const ref = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  useReveal(ref);
  useFlight(data.id, copy);

  const links = [
    { label: site.links.email, href: `mailto:${site.links.email}` },
    { label: strip(site.links.github), href: site.links.github },
    { label: "linkedin.com/in/mohammed-abdul-moid", href: site.links.linkedin },
    { label: strip(site.links.leetcode).replace(/\/$/, ""), href: site.links.leetcode },
    { label: strip(site.links.kaggle).replace(/^www\./, ""), href: site.links.kaggle },
    { label: strip(site.links.tensortonic).replace(/^www\./, ""), href: site.links.tensortonic },
  ];

  return (
    <section
      ref={ref}
      id={data.id}
      data-section
      aria-labelledby="contact-title"
      className="pointer-events-none relative h-[100svh] min-h-[560px] w-full"
    >
      <div className="absolute left-6 right-6 top-[17%] md:left-[6.6vw] md:right-auto md:top-1/2 md:-translate-y-[50%]">
        <div ref={copy} className="will-change-transform">
        <IndexMark index={data.index} />
        <h2 id="contact-title" data-reveal="mask" className="title mt-5 overflow-hidden pb-[0.06em]">
          <span className="title-grad block">{data.title}</span>
        </h2>
        <p
          data-reveal="mask"
          className="mt-3 overflow-hidden font-display text-[clamp(1.6rem,1rem+2vw,3rem)] font-light uppercase leading-[1] text-ink"
        >
          <span className="block">
            Let&apos;s build
            <br />
            something.
          </span>
        </p>

        <ul className="body-copy mt-9 !text-ink/85">
          {links.map((l) => {
            const external = l.href.startsWith("http");
            return (
              <li key={l.href} data-reveal>
                <a
                  href={l.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="link-quiet pointer-events-auto !text-ink/85 hover:!text-warm"
                >
                  {l.label}
                </a>
              </li>
            );
          })}
          <li data-reveal aria-hidden className="pt-4">
            <span className="rule !w-4" />
          </li>
        </ul>
        </div>
      </div>

    </section>
  );
}
