import React from "react";
import { motion } from "framer-motion";
import SplitTextReveal from "../motion/SplitTextReveal";
import MagneticButton from "../buttons/MagneticButton";

interface CtaLink {
  label: string;
  href: string;
}

interface SplitHeroProps {
  title: string;
  subtitle: string;
  image: string;
  ctaPrimary: CtaLink;
}

/**
 * Unequal split-screen hero (~55/45, never a perfect mirror): content column
 * + full-bleed image column. This is the layout `hero_pattern/split_asymmetric`
 * resolves to (saas/product/marketplace).
 */
const SplitHero: React.FC<SplitHeroProps> = ({ title, subtitle, image, ctaPrimary }) => {
  return (
    <section
      className="relative grid grid-cols-1 md:grid-cols-[55fr_45fr]"
      style={{ minHeight: "100vh" }}
    >
      <div
        className="flex flex-col justify-center px-6 md:px-14 py-20 md:py-0 order-2 md:order-1"
        style={{ background: "var(--kit-bg)" }}
      >
        <div className="max-w-md">
          <SplitTextReveal
            text={title}
            tag="h1"
            className="leading-[1.02] tracking-tight"
            style={{
              fontFamily: "var(--kit-font-heading)",
              color: "var(--kit-fg)",
              fontSize: "clamp(36px, 5vw, 64px)",
              fontWeight: 400,
            }}
          />
          <p
            className="mt-6 text-[16px] leading-[1.7]"
            style={{ color: "var(--kit-muted)", fontFamily: "var(--kit-font-body)" }}
          >
            {subtitle}
          </p>
          <div className="mt-8">
            <MagneticButton href={ctaPrimary.href}>{ctaPrimary.label}</MagneticButton>
          </div>
        </div>
      </div>
      <div className="relative order-1 md:order-2 overflow-hidden" style={{ minHeight: "50vh" }}>
        {image && (
          <motion.img
            src={image}
            alt=""
            className="absolute inset-0 w-full h-full"
            style={{ objectFit: "cover", objectPosition: "center" }}
            whileHover={{ scale: 1.02, rotate: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        )}
      </div>
    </section>
  );
};

export default SplitHero;
