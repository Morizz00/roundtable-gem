import React from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/animations";
import { mediaAssets } from "../data/media";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const SPECS = [
  { label: "Specific Impulse", value: "12,400 s", note: "Vacuum, sustained" },
  { label: "Thrust", value: "1.8 MN", note: "Continuous" },
  { label: "Transit to Mars", value: "< 30 days", note: "Hohmann-independent" },
  { label: "Reactor Output", value: "2.4 GW", note: "Fusion, D-³He cycle" },
];

const COMPARISON = [
  { method: "Chemical (RP-1/LOX)", isp: "330 s", mars: "180–260 days" },
  { method: "Nuclear Thermal", isp: "900 s", mars: "90–120 days" },
  { method: "Ion (Xenon)", isp: "4,200 s", mars: "200+ days" },
  { method: "Orion-Class Fusion", isp: "12,400 s", mars: "< 30 days" },
];

const PropulsionSystems: React.FC = () => {
  const img = mediaAssets[4]?.src;

  return (
    <section
      className="relative py-24 md:py-32"
      style={{ backgroundColor: "#0d1b2a", color: "#f8f9fb" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-20">
            <div className="lg:col-span-6">
              <motion.div variants={fadeUp} className="mb-4">
                <span
                  className="text-xs uppercase tracking-[0.28em]"
                  style={{
                    color: "#b8912f",
                    fontFamily: "'Source Sans 3', sans-serif",
                  }}
                >
                  — Propulsion / Orion-Class Fusion Drive
                </span>
              </motion.div>

              <motion.h2
                variants={fadeUp}
                className="text-4xl md:text-5xl lg:text-6xl leading-[1.05] mb-6"
                style={{
                  fontFamily: "'Libre Baskerville', serif",
                  color: "#f8f9fb",
                }}
              >
                Controlled fusion, harnessed as thrust.
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="text-lg leading-relaxed mb-8"
                style={{
                  color: "rgba(248,249,251,0.72)",
                  fontFamily: "'Source Sans 3', sans-serif",
                }}
              >
                The Orion-class drive contains a deuterium–helium-3 reaction inside a superconducting magnetic bottle, then directs the plasma exhaust through a magnetic nozzle. The result: specific impulse an order of magnitude beyond chemical propulsion, and the outer solar system on operational timescales.
              </motion.p>

              <motion.div variants={fadeUp}>
                <Link
                  to="/technologies"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm tracking-[0.14em] uppercase transition-opacity hover:opacity-80"
                  style={{
                    backgroundColor: "#b8912f",
                    color: "#0d1b2a",
                    borderRadius: "4px",
                    fontFamily: "'Source Sans 3', sans-serif",
                    fontWeight: 600,
                  }}
                >
                  Full Technical Brief
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>

            <motion.div
              variants={fadeUp}
              className="lg:col-span-6 relative aspect-[4/3] overflow-hidden"
              style={{ border: "1px solid rgba(184,145,47,0.2)" }}
            >
              {img && (
                <img
                  src={img}
                  alt="Orion-class fusion propulsion engine schematic view"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              )}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(13,27,42,0.2) 0%, rgba(13,27,42,0.75) 100%)",
                }}
              />
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 400 300"
                preserveAspectRatio="none"
              >
                <line x1="120" y1="90" x2="200" y2="90" stroke="#b8912f" strokeWidth="0.8" />
                <circle cx="120" cy="90" r="2.5" fill="#b8912f" />
                <line x1="260" y1="180" x2="340" y2="180" stroke="#b8912f" strokeWidth="0.8" />
                <circle cx="260" cy="180" r="2.5" fill="#b8912f" />
                <line x1="80" y1="220" x2="180" y2="220" stroke="#b8912f" strokeWidth="0.8" />
                <circle cx="80" cy="220" r="2.5" fill="#b8912f" />
              </svg>

              <div className="absolute top-4 left-4">
                <div
                  className="px-2 py-1 text-[10px] tracking-[0.24em] uppercase"
                  style={{
                    backgroundColor: "rgba(13,27,42,0.7)",
                    color: "#b8912f",
                    border: "1px solid rgba(184,145,47,0.3)",
                    fontFamily: "'Source Sans 3', sans-serif",
                  }}
                >
                  FIG. 04 · REACTOR CROSS-SECTION
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            variants={fadeUp}
            className="grid grid-cols-2 md:grid-cols-4 gap-px mb-20"
            style={{ backgroundColor: "rgba(184,145,47,0.15)" }}
          >
            {SPECS.map((spec) => (
              <div
                key={spec.label}
                className="p-6 md:p-8"
                style={{ backgroundColor: "#0d1b2a" }}
              >
                <div
                  className="text-xs uppercase tracking-[0.24em] mb-3"
                  style={{
                    color: "rgba(248,249,251,0.5)",
                    fontFamily: "'Source Sans 3', sans-serif",
                  }}
                >
                  {spec.label}
                </div>
                <div
                  className="text-3xl md:text-4xl mb-2"
                  style={{
                    fontFamily: "'Libre Baskerville', serif",
                    color: "#b8912f",
                  }}
                >
                  {spec.value}
                </div>
                <div
                  className="text-xs"
                  style={{
                    color: "rgba(248,249,251,0.4)",
                    fontFamily: "'Source Sans 3', sans-serif",
                  }}
                >
                  {spec.note}
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div variants={fadeUp}>
            <h3
              className="text-2xl md:text-3xl mb-8"
              style={{
                fontFamily: "'Libre Baskerville', serif",
                color: "#f8f9fb",
              }}
            >
              Comparative propulsion methods.
            </h3>

            <div
              className="overflow-hidden"
              style={{ border: "1px solid rgba(184,145,47,0.15)" }}
            >
              <div
                className="grid grid-cols-12 gap-4 px-6 py-4"
                style={{
                  backgroundColor: "rgba(184,145,47,0.08)",
                  borderBottom: "1px solid rgba(184,145,47,0.2)",
                }}
              >
                <div
                  className="col-span-6 text-xs uppercase tracking-[0.24em]"
                  style={{
                    color: "#b8912f",
                    fontFamily: "'Source Sans 3', sans-serif",
                  }}
                >
                  Method
                </div>
                <div
                  className="col-span-3 text-xs uppercase tracking-[0.24em]"
                  style={{
                    color: "#b8912f",
                    fontFamily: "'Source Sans 3', sans-serif",
                  }}
                >
                  Specific Impulse
                </div>
                <div
                  className="col-span-3 text-xs uppercase tracking-[0.24em] text-right"
                  style={{
                    color: "#b8912f",
                    fontFamily: "'Source Sans 3', sans-serif",
                  }}
                >
                  Earth → Mars
                </div>
              </div>
              {COMPARISON.map((row, i) => {
                const active = i === COMPARISON.length - 1;
                return (
                  <div
                    key={row.method}
                    className="grid grid-cols-12 gap-4 px-6 py-5"
                    style={{
                      backgroundColor: active
                        ? "rgba(184,145,47,0.06)"
                        : "transparent",
                      borderBottom:
                        i < COMPARISON.length - 1
                          ? "1px solid rgba(248,249,251,0.06)"
                          : "none",
                    }}
                  >
                    <div
                      className="col-span-6 text-base"
                      style={{
                        color: active ? "#f8f9fb" : "rgba(248,249,251,0.7)",
                        fontFamily: "'Source Sans 3', sans-serif",
                        fontWeight: active ? 600 : 400,
                      }}
                    >
                      {row.method}
                    </div>
                    <div
                      className="col-span-3 text-base"
                      style={{
                        color: active ? "#b8912f" : "rgba(248,249,251,0.6)",
                        fontFamily: "'Libre Baskerville', serif",
                      }}
                    >
                      {row.isp}
                    </div>
                    <div
                      className="col-span-3 text-base text-right"
                      style={{
                        color: active ? "#b8912f" : "rgba(248,249,251,0.6)",
                        fontFamily: "'Libre Baskerville', serif",
                      }}
                    >
                      {row.mars}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default PropulsionSystems;