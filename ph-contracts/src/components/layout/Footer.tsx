import React from "react";
import { Link } from "react-router-dom";

interface NavItem {
  to: string;
  label: string;
}

interface FooterProps {
  brandName: string;
  navItems: NavItem[];
}

/**
 * Deterministic, scaffold-owned footer -- never LLM-authored, never orphaned.
 * Deliberately simple/generic (brand + nav + copyright) for v1: address/social/
 * legal links need a structured planner schema field this session didn't add.
 */
const Footer: React.FC<FooterProps> = ({ brandName, navItems }) => {
  const year = new Date().getFullYear();
  return (
    <footer style={{ borderTop: "1px solid var(--kit-border)", background: "var(--kit-bg)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <Link
          to="/"
          style={{
            fontFamily: "var(--kit-font-heading)",
            fontWeight: 500,
            fontSize: 18,
            color: "var(--kit-fg)",
            textDecoration: "none",
          }}
        >
          {brandName}
        </Link>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              style={{
                fontFamily: "var(--kit-font-body)",
                fontSize: 12,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--kit-muted)",
                textDecoration: "none",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <span
          style={{
            fontFamily: "var(--kit-font-body)",
            fontSize: 12,
            color: "var(--kit-muted)",
            whiteSpace: "nowrap",
          }}
        >
          © {year} {brandName}
        </span>
      </div>
    </footer>
  );
};

export default Footer;
