import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, FlaskConical } from "lucide-react";
import { Link } from "react-router-dom";
import { fadeUp, stagger } from "../lib/animations";
import { mediaByRole } from "../data/media";

const CollaborativeResearchCTA: React.FC = () => {
  const bg = mediaByRole.atmosphere?.src || mediaByRole.section?.src || mediaByRole.hero?.src;

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: "#f8f9fb" }}
    >
      <div className="relative min-h-[80vh] w-full flex items-center justify-center">
        {/* Full-bleed banner image */}
        <div className="absolute inset-0 z-0">
          {bg ? (
            <img
              src={bg}
              alt="Deep space research and engineering collaboration"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <div
              className="absolute inset-0"
              style={{ backgroundColor: "#0d1b2a" }}
            />
          )}

          {/* Scrim — dark to preserve legibility over imagery */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(13,27,42,0.78) 0%, rgba(13,27,42,0.62) 45%, rgba(13,27,42,0.85) 100%)"
            }}
          />
          {/* Subtle accent tint from left */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(30,58,95,0.55) 0%, rgba(30,58,95,0.15) 40%, rgba(13,27,42,0.0) 70%)"
            }}
          />
        </div>

        {/* Floating content over banner */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative z-10 w-full max-w-5xl mx-auto px-6 py-24 sm:py-32"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-3 py-1.5 mb-8"
            style={{
              border: "1px solid rgba(184,145,47,0.45)",
              backgroundColor: "rgba(184,145,47,0.10)",
              borderRadius: "2px"
            }}
          >
            <FlaskConical size={14} style={{ color: "#b8912f" }} />
            <span
              className="text-xs uppercase tracking-[0.18em]"
              style={{
                color: "#b8912f",
                fontFamily: "'Source Sans 3', sans-serif",
                fontWeight: 600
              }}
            >
              Research Partnerships
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-4xl sm:text-5xl md:text-6xl leading-[1.08] mb-6 max-w-3xl"
            style={{
              color: "#f8f9fb",
              fontFamily: "'Libre Baskerville', serif",
              fontWeight: 700
            }}
          >
            Join the vanguard of scientific discovery.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-lg sm:text-xl max-w-2xl mb-10 leading-relaxed"
            style={{
              color: "rgba(238,241,245,0.82)",
              fontFamily: "'Source Sans 3', sans-serif"
            }}
          >
            We actively seek principal investigators, laboratories, and engineering
            teams pursuing breakthroughs in space infrastructure, propulsion, and
            off-world resource utilization. Bring the problem — we bring the platform.
          </motion.p>

          {/* Focus areas — text list, no card grid, no icons repeated */}
          <motion.div
            variants={fadeUp}
            className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3 mb-12 max-w-2xl"
          >
            {[
              "Fusion containment & plasma dynamics",
              "Regolith-derived structural materials",
              "Autonomous swarm construction logic",
              "Long-baseline optical relay networks",
              "Closed-loop life support ecologies",
              "Zero-g precision manufacturing"
            ].map((topic) => (
              <div
                key={topic}
                className="flex items-start gap-3 text-sm"
                style={{
                  color: "rgba(238,241,245,0.78)",
                  fontFamily: "'Source Sans 3', sans-serif"
                }}
              >
                <span
                  className="mt-2 flex-shrink-0"
                  style={{
                    width: 6,
                    height: 6,
                    backgroundColor: "#b8912f",
                    display: "inline-block"
                  }}
                />
                <span>{topic}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            <Link
              to="/press"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-80"
              style={{
                backgroundColor: "#1e3a5f",
                color: "#f8f9fb",
                borderRadius: "2px",
                fontFamily: "'Source Sans 3', sans-serif",
                letterSpacing: "0.02em"
              }}
            >
              Propose a Research Project
              <ArrowRight size={16} />
            </Link>

            <a
              href="mailto:research@helios-interplanetary.com"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-colors"
              style={{
                backgroundColor: "transparent",
                color: "#f8f9fb",
                border: "1px solid rgba(248,249,251,0.35)",
                borderRadius: "2px",
                fontFamily: "'Source Sans 3', sans-serif",
                letterSpacing: "0.02em"
              }}
            >
              Contact R&amp;D Directly
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-12 pt-8 flex flex-col sm:flex-row gap-6 sm:gap-12"
            style={{ borderTop: "1px solid rgba(248,249,251,0.15)" }}
          >
            <div>
              <div
                className="text-3xl mb-1"
                style={{
                  color: "#b8912f",
                  fontFamily: "'Libre Baskerville', serif",
                  fontWeight: 700
                }}
              >
                47
              </div>
              <div
                className="text-xs uppercase tracking-widest"
                style={{
                  color: "rgba(238,241,245,0.65)",
                  fontFamily: "'Source Sans 3', sans-serif"
                }}
              >
                Active Research Partners
              </div>
            </div>
            <div>
              <div
                className="text-3xl mb-1"
                style={{
                  color: "#b8912f",
                  fontFamily: "'Libre Baskerville', serif",
                  fontWeight: 700
                }}
              >
                18
              </div>
              <div
                className="text-xs uppercase tracking-widest"
                style={{
                  color: "rgba(238,241,245,0.65)",
                  fontFamily: "'Source Sans 3', sans-serif"
                }}
              >
                Universities Enrolled
              </div>
            </div>
            <div>
              <div
                className="text-3xl mb-1"
                style={{
                  color: "#b8912f",
                  fontFamily: "'Libre Baskerville', serif",
                  fontWeight: 700
                }}
              >
                $412M
              </div>
              <div
                className="text-xs uppercase tracking-widest"
                style={{
                  color: "rgba(238,241,245,0.65)",
                  fontFamily: "'Source Sans 3', sans-serif"
                }}
              >
                Co-Funded Since 2041
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CollaborativeResearchCTA;