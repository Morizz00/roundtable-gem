import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Link } from "react-router-dom";

gsap.registerPlugin(useGSAP);

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
}

const DEFAULT_CLASS =
  "inline-flex items-center justify-center px-6 py-3 text-[12px] uppercase tracking-[0.28em]";

/**
 * Pointer-tracking magnetic hover via gsap.quickTo. Internal (`/...`) hrefs
 * route through react-router's Link so HashRouter navigation stays intact;
 * external hrefs render as a real anchor.
 */
const MagneticButton: React.FC<MagneticButtonProps> = ({ children, href, className }) => {
  const wrapper = useRef<HTMLDivElement | null>(null);
  const quickX = useRef<((value: number) => void) | null>(null);
  const quickY = useRef<((value: number) => void) | null>(null);

  useGSAP(
    () => {
      if (!wrapper.current) return;
      quickX.current = gsap.quickTo(wrapper.current, "x", { duration: 0.5, ease: "power3.out" });
      quickY.current = gsap.quickTo(wrapper.current, "y", { duration: 0.5, ease: "power3.out" });
    },
    { scope: wrapper }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!wrapper.current || !quickX.current || !quickY.current) return;
    const rect = wrapper.current.getBoundingClientRect();
    quickX.current((e.clientX - rect.left - rect.width / 2) * 0.35);
    quickY.current((e.clientY - rect.top - rect.height / 2) * 0.35);
  };

  const handleMouseLeave = () => {
    quickX.current?.(0);
    quickY.current?.(0);
  };

  const cls = className ?? DEFAULT_CLASS;
  const isInternal = href?.startsWith("/") ?? false;

  return (
    <div
      ref={wrapper}
      className="inline-block"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {href ? (
        isInternal ? (
          <Link to={href} className={cls}>
            {children}
          </Link>
        ) : (
          <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
            {children}
          </a>
        )
      ) : (
        <button type="button" className={cls}>
          {children}
        </button>
      )}
    </div>
  );
};

export default MagneticButton;
