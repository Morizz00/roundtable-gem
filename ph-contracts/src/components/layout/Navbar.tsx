import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

interface NavItem {
  to: string;
  label: string;
}

interface NavbarProps {
  brandName: string;
  navItems: NavItem[];
  ctaLabel?: string;
  ctaTo?: string;
  /** Max items shown inline on desktop before the rest collapse into "More". */
  maxVisible?: number;
}

/**
 * Deterministic, scaffold-owned navbar -- never LLM-authored, never orphaned
 * (App.tsx always renders it via render_kit_app_tsx). Structurally overflow-safe
 * regardless of page count: caps visible inline links to `maxVisible` and moves
 * the rest into a "More" dropdown instead of letting them wrap mid-word.
 */
const Navbar: React.FC<NavbarProps> = ({ brandName, navItems, ctaLabel, ctaTo, maxVisible = 5 }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  // Never render a separate CTA button that duplicates an existing nav link.
  const ctaDuplicatesNavItem = !!ctaTo && navItems.some((item) => item.to === ctaTo);
  const showCta = !!ctaTo && !!ctaLabel && !ctaDuplicatesNavItem;

  const visibleItems = navItems.slice(0, maxVisible);
  const overflowItems = navItems.slice(maxVisible);

  const linkStyle = (active: boolean): React.CSSProperties => ({
    fontFamily: "var(--kit-font-body)",
    fontSize: 12,
    letterSpacing: "0.16em",
    textTransform: "uppercase",
    fontWeight: 400,
    color: active ? "var(--kit-accent)" : "var(--kit-fg)",
    opacity: active ? 1 : 0.8,
    textDecoration: "none",
    whiteSpace: "nowrap",
  });

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        width: "100%",
        background: scrolled ? "var(--kit-surface)" : "transparent",
        opacity: scrolled ? 0.92 : 1,
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--kit-border)" : "1px solid transparent",
        transition: "background 300ms ease, border-color 300ms ease",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between gap-6">
        <Link
          to="/"
          style={{
            fontFamily: "var(--kit-font-heading)",
            fontWeight: 500,
            fontSize: 22,
            color: "var(--kit-fg)",
            textDecoration: "none",
            whiteSpace: "nowrap",
          }}
        >
          {brandName}
        </Link>

        <nav className="hidden lg:flex items-center gap-6" style={{ minWidth: 0 }}>
          {visibleItems.map((item) => (
            <Link key={item.to} to={item.to} style={linkStyle(pathname === item.to)}>
              {item.label}
            </Link>
          ))}
          {overflowItems.length > 0 && (
            <div style={{ position: "relative" }}>
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                style={{
                  ...linkStyle(overflowItems.some((item) => item.to === pathname)),
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                More
              </button>
              {moreOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "calc(100% + 12px)",
                    right: 0,
                    minWidth: 180,
                    background: "var(--kit-surface)",
                    border: "1px solid var(--kit-border)",
                    borderRadius: 4,
                    padding: "8px 0",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  {overflowItems.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      style={{ ...linkStyle(pathname === item.to), padding: "8px 16px" }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </nav>

        {showCta && (
          <Link
            to={ctaTo!}
            className="hidden lg:inline-flex items-center px-6 py-3"
            style={{
              background: "transparent",
              border: "1px solid var(--kit-accent)",
              borderRadius: 2,
              color: "var(--kit-accent)",
              fontFamily: "var(--kit-font-body)",
              fontSize: 11,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            {ctaLabel}
          </Link>
        )}

        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="lg:hidden inline-flex items-center px-4 py-2"
          style={{
            background: "transparent",
            border: "1px solid var(--kit-border)",
            borderRadius: 4,
            color: "var(--kit-fg)",
            fontFamily: "var(--kit-font-body)",
            fontSize: 11,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
          aria-label="Toggle menu"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden" style={{ background: "var(--kit-surface)", borderTop: "1px solid var(--kit-border)" }}>
          <div className="px-6 py-6 flex flex-col gap-4">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} style={linkStyle(pathname === item.to)}>
                {item.label}
              </Link>
            ))}
            {showCta && (
              <Link
                to={ctaTo!}
                className="inline-flex items-center justify-center px-6 py-3 mt-2"
                style={{
                  background: "transparent",
                  border: "1px solid var(--kit-accent)",
                  borderRadius: 2,
                  color: "var(--kit-accent)",
                  fontFamily: "var(--kit-font-body)",
                  fontSize: 11,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                }}
              >
                {ctaLabel}
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
