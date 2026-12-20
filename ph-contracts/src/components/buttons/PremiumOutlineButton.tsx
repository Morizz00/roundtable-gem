import React from "react";
import { Link } from "react-router-dom";

interface PremiumOutlineButtonProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
}

const DEFAULT_CLASS =
  "inline-flex items-center justify-center px-6 py-3 text-[12px] uppercase tracking-[0.28em] transition-opacity hover:opacity-80";

const STYLE: React.CSSProperties = {
  border: "1px solid var(--kit-accent)",
  color: "var(--kit-accent)",
  background: "transparent",
  borderRadius: 2,
};

/**
 * Thin outline / transparent-fill button -- formalizes the editorial CTA
 * pattern already proven in real generated output. Uses kit CSS variables,
 * never a raw hex, and routes internal hrefs through Link.
 */
const PremiumOutlineButton: React.FC<PremiumOutlineButtonProps> = ({ children, href, className }) => {
  const cls = className ?? DEFAULT_CLASS;

  if (!href) {
    return (
      <button type="button" className={cls} style={STYLE}>
        {children}
      </button>
    );
  }

  const isInternal = href.startsWith("/");
  if (isInternal) {
    return (
      <Link to={href} className={cls} style={STYLE}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} style={STYLE} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
};

export default PremiumOutlineButton;
