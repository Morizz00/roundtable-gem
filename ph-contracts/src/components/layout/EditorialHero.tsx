import React from "react";
import HeroReveal from "../motion/HeroReveal";
import PremiumOutlineButton from "../buttons/PremiumOutlineButton";

interface CtaLink {
  label: string;
  href: string;
}

interface EditorialHeroProps {
  title: string;
  subtitle: string;
  eyebrow: string;
  image: string;
  ctaPrimary: CtaLink;
  ctaSecondary?: CtaLink;
  /** Two short text fragments rendered along the bottom rule (e.g. address, hours). */
  meta?: { left: string; right: string };
  /** Optional ambient overlay rendered above the image, below the content (e.g. an Aurora/Noise background component). */
  background?: React.ReactNode;
}

/**
 * Bottom-anchored, asymmetric editorial hero: full-bleed image + scrim,
 * 12-col grid with an 8-col headline block and a 4-col offset subhead/CTA
 * block. Promoted from a real, already-verified-good generation rather than
 * rewritten from scratch -- this is the layout `hero_pattern/editorial_offset`
 * resolves to.
 */
const EditorialHero: React.FC<EditorialHeroProps> = ({
  title,
  subtitle,
  eyebrow,
  image,
  ctaPrimary,
  ctaSecondary,
  meta,
  background,
}) => {
  return (
    <section className="relative" style={{ minHeight: "100vh" }}>
      {image && (
        <div className="absolute inset-0" style={{ zIndex: 0 }}>
          <img
            src={image}
            alt=""
            className="w-full h-full"
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        </div>
      )}

      <div
        className="absolute inset-0"
        style={{
          zIndex: 1,
          background:
            "linear-gradient(180deg, rgba(10,8,7,0.55) 0%, rgba(10,8,7,0.35) 40%, rgba(10,8,7,0.85) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          zIndex: 1,
          background:
            "linear-gradient(90deg, rgba(10,8,7,0.55) 0%, rgba(10,8,7,0.15) 45%, rgba(10,8,7,0.0) 70%)",
        }}
      />

      {background && <div style={{ position: "absolute", inset: 0, zIndex: 2 }}>{background}</div>}

      <HeroReveal>
        <div
          className="min-h-screen flex flex-col justify-end relative"
          style={{ zIndex: 3 }}
        >
          <div className="max-w-7xl mx-auto w-full px-6 md:px-10 pb-20 md:pb-28">
            <div className="grid grid-cols-12 gap-6 md:gap-10 items-end">
              <div className="col-span-12 md:col-span-8">
                <div data-reveal className="mb-6 flex items-center gap-3">
                  <span
                    className="inline-block"
                    style={{ width: 42, height: 1, background: "var(--kit-accent)" }}
                  />
                  <span
                    className="text-[11px] uppercase tracking-[0.36em]"
                    style={{ color: "var(--kit-accent)" }}
                  >
                    {eyebrow}
                  </span>
                </div>

                <h1
                  data-reveal
                  className="leading-[0.95] tracking-tight"
                  style={{
                    fontFamily: "var(--kit-font-heading)",
                    color: "var(--kit-fg)",
                    fontWeight: 300,
                    fontSize: "clamp(48px, 8vw, 92px)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {title}
                </h1>
              </div>

              <div
                className="col-span-12 md:col-span-4 md:pl-8 md:border-l"
                style={{ borderColor: "var(--kit-border)" }}
              >
                <p
                  data-reveal
                  className="mb-8 text-[15px] leading-[1.7]"
                  style={{ color: "var(--kit-muted)", fontFamily: "var(--kit-font-body)", maxWidth: 340 }}
                >
                  {subtitle}
                </p>

                <div data-reveal className="flex flex-col sm:flex-row gap-4">
                  <PremiumOutlineButton href={ctaPrimary.href}>{ctaPrimary.label}</PremiumOutlineButton>
                  {ctaSecondary && (
                    <PremiumOutlineButton href={ctaSecondary.href}>
                      {ctaSecondary.label}
                    </PremiumOutlineButton>
                  )}
                </div>
              </div>
            </div>

            {meta && (
              <div
                data-reveal
                className="mt-16 pt-6 border-t flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                style={{ borderColor: "var(--kit-border)" }}
              >
                <div
                  className="text-[10px] uppercase tracking-[0.36em]"
                  style={{ color: "var(--kit-muted)", fontFamily: "var(--kit-font-body)" }}
                >
                  {meta.left}
                </div>
                <div
                  className="text-[10px] uppercase tracking-[0.36em]"
                  style={{ color: "var(--kit-muted)", fontFamily: "var(--kit-font-body)" }}
                >
                  {meta.right}
                </div>
              </div>
            )}
          </div>
        </div>
      </HeroReveal>
    </section>
  );
};

export default EditorialHero;
