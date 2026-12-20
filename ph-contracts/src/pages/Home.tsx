import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { fadeUp, stagger, scaleIn, PARALLAX } from "../lib/animations";
import { mediaAssets, mediaByRole } from "../data/media";
import { useRef } from "react";

const PALETTE = {
  bg: "#f8f9fb",
  surface: "#eef1f5",
  fg: "#0d1b2a",
  muted: "#4a6080",
  accent: "#1e3a5f",
  accent2: "#b8912f",
  border: "rgba(30,58,95,0.15)",
};

const headingFont = { fontFamily: "'Libre Baskerville', serif" };
const bodyFont = { fontFamily: "'Source Sans 3', sans-serif" };

const pillars = [
  {
    title: "Orbital Shipyards",
    description: "Modular, zero-gravity assembly facilities enabling rapid construction of interplanetary vessels and orbital infrastructure at unprecedented scale.",
    img: mediaAssets?.[1]?.src,
    link: "/technology/orbital-shipyards",
  },
  {
    title: "Lunar Construction Robotics",
    description: "Autonomous robotic swarms operating in the lunar environment—excavating regolith, positioning modules, and building permanent surface installations.",
    img: mediaAssets?.[2]?.src,
    link: "/technology/lunar-robotics",
  },
  {
    title: "Asteroid Mining",
    description: "Prospecting and extracting rare metals and volatiles from near-Earth and belt asteroids, delivering the raw materials for off-world civilization.",
    img: mediaAssets?.[3]?.src,
    link: "/technology/asteroid-mining",
  },
  {
    title: "Nuclear Propulsion",
    description: "Fusion-class drives that reduce Earth–Mars transit to under 30 days, making the outer solar system an accessible operational theater.",
    img: mediaAssets?.[4]?.src,
    link: "/technology/fusion-propulsion",
  },
  {
    title: "Mars Logistics",
    description: "End-to-end supply chain architecture—orbital depots, surface conveyors, and cargo routing—sustaining permanent Martian settlements.",
    img: mediaAssets?.[5]?.src,
    link: "/technology/mars-logistics",
  },
  {
    title: "Deep-Space Communication",
    description: "Quantum-relay networks and phased-array stations ensuring high-bandwidth, low-latency communication from Earth orbit to the outer planets.",
    img: mediaAssets?.[6]?.src,
    link: "/technology/communication",
  },
];

const milestones = [
  { year: "2031", title: "Founding & Series A", desc: "Helios incorporated; initial propulsion patents filed; $2.4B seed round closed." },
  { year: "2036", title: "Orbital Test Platform", desc: "First modular shipyard truss deployed in LEO; robotic assembly arms validated over 14-month campaign." },
  { year: "2040", title: "Lunar Base Gamma", desc: "Autonomous crawlers complete primary regolith works; Lunar Base Gamma declared operational." },
  { year: "2045", title: "Orion-Class Drive", desc: "Nuclear fusion drive achieves sustained ignition; Mars transit time confirmed at 28 days." },
  { year: "2050", title: "Mars Gateway", desc: "Helios Mars Gateway construction begins; first permanent crew dispatched from Orbital Shipyard Alpha." },
  { year: "2060+", title: "Belt Infrastructure", desc: "Asteroid belt resource extraction network commissioned; deep-space communication relay chain complete.", future: true },
];

const partners = ["NASA", "ESA", "JAXA", "US Space Force", "Lockheed Martin", "Airbus Defence", "ISRO", "UNOOSA"];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], ["0%", `${PARALLAX.bgRate * 100}%`]);

  const heroSrc = mediaByRole?.hero?.src;

  return (
    <div style={{ backgroundColor: PALETTE.bg, ...bodyFont }}>
      {/* ── HERO ── */}
      <div ref={heroRef} style={{ position: "relative", minHeight: "100vh" }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", zIndex: 0 }}>
          <motion.div style={{ y: bgY, height: "115%", width: "100%", position: "absolute", top: 0, left: 0 }}>
            {heroSrc && (
              <img
                src={heroSrc}
                alt="Solar system vista from orbit"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }}
              />
            )}
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(13,27,42,0.72) 0%, rgba(13,27,42,0.55) 50%, rgba(13,27,42,0.85) 100%)" }} />
          </motion.div>
        </div>

        <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", justifyContent: "center", minHeight: "100vh", padding: "0 1.5rem" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", width: "100%", paddingTop: "9rem", paddingBottom: "6rem" }}>
            <motion.div variants={stagger} initial="hidden" animate="visible">
              <motion.div variants={fadeUp}>
                <span style={{
                  display: "inline-block",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: PALETTE.accent2,
                  border: `1px solid ${PALETTE.accent2}`,
                  borderRadius: "2px",
                  padding: "0.25rem 0.75rem",
                  marginBottom: "1.5rem",
                  ...bodyFont,
                }}>• Interplanetary Infrastructure</span>
              </motion.div>
              <motion.h1 variants={fadeUp} style={{
                ...headingFont,
                fontSize: "clamp(2.8rem, 6vw, 4.5rem)",
                fontWeight: 700,
                lineHeight: 1.1,
                color: "#f8f9fb",
                maxWidth: "52rem",
                marginBottom: "1.5rem",
              }}>
                Building humanity's infrastructure across the Solar System
              </motion.h1>
              <motion.p variants={fadeUp} style={{
                ...bodyFont,
                fontSize: "1.15rem",
                color: "rgba(248,249,251,0.72)",
                maxWidth: "36rem",
                marginBottom: "2.5rem",
                lineHeight: 1.6,
              }}>
                Engineering the permanent foundation for multi-planetary civilization—orbital shipyards to Mars logistics.
              </motion.p>
              <motion.div variants={fadeUp} style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <Link
                  to="/technologies"
                  style={{
                    backgroundColor: PALETTE.accent,
                    color: "#f8f9fb",
                    padding: "0.875rem 1.75rem",
                    borderRadius: "4px",
                    border: "none",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    letterSpacing: "0.04em",
                    textDecoration: "none",
                    display: "inline-block",
                    ...bodyFont,
                  }}
                >
                  Explore Technologies
                </Link>
                <Link
                  to="/investors"
                  style={{
                    backgroundColor: "transparent",
                    color: "#f8f9fb",
                    padding: "0.875rem 1.75rem",
                    borderRadius: "4px",
                    border: "1px solid rgba(248,249,251,0.35)",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    letterSpacing: "0.04em",
                    textDecoration: "none",
                    display: "inline-block",
                    ...bodyFont,
                  }}
                >
                  Invest in the Future
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── TRUST BAR ── */}
      <div style={{ backgroundColor: PALETTE.surface, borderTop: `1px solid ${PALETTE.border}`, borderBottom: `1px solid ${PALETTE.border}`, padding: "1.25rem 1.5rem" }}>
        <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", overflowX: "auto" }}>
            <span style={{ ...bodyFont, fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: PALETTE.muted, whiteSpace: "nowrap", marginRight: "0.5rem" }}>Trusted by</span>
            {partners.map((p) => (
              <span key={p} style={{ ...bodyFont, fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: PALETTE.accent, padding: "0.25rem 0.75rem", border: `1px solid ${PALETTE.border}`, borderRadius: "2px", whiteSpace: "nowrap" }}>{p}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── TECHNOLOGY PILLARS ── */}
      <section style={{ padding: "6rem 1.5rem", backgroundColor: PALETTE.bg }}>
        <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
            <motion.div variants={fadeUp} style={{ marginBottom: "3.5rem" }}>
              <span style={{ ...bodyFont, fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: PALETTE.accent2, display: "block", marginBottom: "0.75rem" }}>Core Technologies</span>
              <h2 style={{ ...headingFont, fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", fontWeight: 700, color: PALETTE.fg, maxWidth: "40rem", lineHeight: 1.2 }}>The pillars of our civilization-building engine</h2>
            </motion.div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
              {pillars.map((p) => (
                <motion.div key={p.title} variants={scaleIn}>
                  <Link to={p.link} style={{ textDecoration: "none" }}>
                    <div style={{ backgroundColor: PALETTE.surface, border: `1px solid ${PALETTE.border}`, borderRadius: "4px", overflow: "hidden", cursor: "pointer" }}>
                      {p.img && (
                        <div style={{ height: "180px", overflow: "hidden" }}>
                          <img src={p.img} alt={p.title} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                        </div>
                      )}
                      <div style={{ padding: "1.5rem" }}>
                        <h3 style={{ ...headingFont, fontSize: "1.05rem", fontWeight: 700, color: PALETTE.fg, marginBottom: "0.6rem" }}>{p.title}</h3>
                        <p style={{ ...bodyFont, fontSize: "0.88rem", color: PALETTE.muted, lineHeight: 1.65, marginBottom: "1rem" }}>{p.description}</p>
                        <span style={{ ...bodyFont, fontSize: "0.78rem", fontWeight: 600, color: PALETTE.accent, letterSpacing: "0.06em" }}>Learn More →</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── MISSION TIMELINE ── */}
      <section style={{ padding: "6rem 1.5rem", backgroundColor: PALETTE.surface, borderTop: `1px solid ${PALETTE.border}` }}>
        <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
            <motion.div variants={fadeUp} style={{ marginBottom: "3.5rem" }}>
              <span style={{ ...bodyFont, fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: PALETTE.accent2, display: "block", marginBottom: "0.75rem" }}>Mission Timeline</span>
              <h2 style={{ ...headingFont, fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", fontWeight: 700, color: PALETTE.fg, lineHeight: 1.2 }}>Charting progress across decades</h2>
            </motion.div>
            <div style={{ position: "relative", paddingLeft: "2rem" }}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "2px", backgroundColor: PALETTE.border }} />
              {milestones.map((m, i) => (
                <motion.div key={m.year} variants={fadeUp} style={{ position: "relative", marginBottom: i < milestones.length - 1 ? "2.5rem" : 0, paddingLeft: "1.5rem" }}>
                  <div style={{ position: "absolute", left: "-2.45rem", top: "0.3rem", width: "10px", height: "10px", borderRadius: "50%", backgroundColor: m.future ? PALETTE.accent2 : PALETTE.accent, border: `2px solid ${PALETTE.bg}` }} />
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap" }}>
                    <span style={{ ...bodyFont, fontSize: "0.78rem", fontWeight: 700, color: m.future ? PALETTE.accent2 : PALETTE.accent, letterSpacing: "0.06em", minWidth: "3.5rem", marginTop: "0.15rem" }}>{m.year}</span>
                    <div>
                      <h3 style={{ ...headingFont, fontSize: "1rem", fontWeight: 700, color: PALETTE.fg, marginBottom: "0.3rem" }}>{m.title}</h3>
                      <p style={{ ...bodyFont, fontSize: "0.88rem", color: PALETTE.muted, lineHeight: 1.6, maxWidth: "52rem" }}>{m.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── ORBITAL MAP SECTION ── */}
      <section style={{ padding: "6rem 1.5rem", backgroundColor: PALETTE.bg, borderTop: `1px solid ${PALETTE.border}` }}>
        <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
            <motion.div variants={fadeUp} style={{ marginBottom: "3rem" }}>
              <span style={{ ...bodyFont, fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: PALETTE.accent2, display: "block", marginBottom: "0.75rem" }}>Operational Presence</span>
              <h2 style={{ ...headingFont, fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", fontWeight: 700, color: PALETTE.fg, lineHeight: 1.2 }}>Our footprint across the Solar System</h2>
            </motion.div>
            <motion.div variants={scaleIn} style={{ backgroundColor: PALETTE.surface, border: `1px solid ${PALETTE.border}`, borderRadius: "4px", padding: "2.5rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "2rem" }}>
              {[
                { name: "Orbital Shipyard Alpha", orbit: "LEO — 420 km", status: "Operational", role: "Primary vessel construction hub" },
                { name: "Lunar Base Gamma", orbit: "Shackleton Crater, Luna", status: "Operational", role: "Regolith processing & surface construction" },
                { name: "Mars Gateway", orbit: "Martian Orbit — 320 km", status: "Under Construction", role: "Interplanetary logistics hub" },
                { name: "Ceres Mining Platform", orbit: "Asteroid Belt", status: "Projected 2062", role: "Rare metal & volatile extraction" },
              ].map((loc) => (
                <div key={loc.name} style={{ borderLeft: `3px solid ${loc.status === "Operational" ? PALETTE.accent : PALETTE.accent2}`, paddingLeft: "1rem" }}>
                  <p style={{ ...bodyFont, fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: loc.status === "Operational" ? PALETTE.accent : PALETTE.accent2, marginBottom: "0.35rem" }}>{loc.status}</p>
                  <h3 style={{ ...headingFont, fontSize: "0.95rem", fontWeight: 700, color: PALETTE.fg, marginBottom: "0.25rem" }}>{loc.name}</h3>
                  <p style={{ ...bodyFont, fontSize: "0.8rem", color: PALETTE.muted, marginBottom: "0.35rem" }}>{loc.orbit}</p>
                  <p style={{ ...bodyFont, fontSize: "0.82rem", color: PALETTE.muted, lineHeight: 1.5 }}>{loc.role}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── INVESTOR CTA ── */}
      <section style={{ position: "relative", overflow: "hidden", borderTop: `1px solid ${PALETTE.border}` }}>
        {mediaAssets?.[5]?.src && (
          <img src={mediaAssets[5].src} alt="Mars colonization blueprint" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0 }} />
        )}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(13,27,42,0.92) 0%, rgba(13,27,42,0.7) 100%)", zIndex: 1 }} />
        <div style={{ position: "relative", zIndex: 2, maxWidth: "72rem", margin: "0 auto", padding: "6rem 1.5rem" }}>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
            <motion.div variants={fadeUp}>
              <span style={{ ...bodyFont, fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: PALETTE.accent2, display: "block", marginBottom: "0.75rem" }}>For Investors</span>
              <h2 style={{ ...headingFont, fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", fontWeight: 700, color: "#f8f9fb", maxWidth: "38rem", lineHeight: 1.2, marginBottom: "1rem" }}>Invest in the dawn of multi-planetary civilization</h2>
              <p style={{ ...bodyFont, fontSize: "1rem", color: "rgba(248,249,251,0.72)", maxWidth: "34rem", lineHeight: 1.65, marginBottom: "2rem" }}>A projected $40 trillion market by 2080. First-mover infrastructure. Unparalleled strategic position in the coming space economy.</p>
              <Link
                to="/investors"
                style={{
                  backgroundColor: PALETTE.accent2,
                  color: "#f8f9fb",
                  padding: "0.875rem 1.75rem",
                  borderRadius: "4px",
                  border: "none",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  letterSpacing: "0.04em",
                  textDecoration: "none",
                  display: "inline-block",
                  ...bodyFont,
                }}
              >
                View Investment Opportunity
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}