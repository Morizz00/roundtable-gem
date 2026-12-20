import React from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/animations";

const NODES = [
  {
    body: "Earth",
    role: "Capital, talent, launch capacity",
    exports: "Precision electronics, biotech, personnel",
    x: 12,
  },
  {
    body: "Low-Earth Orbit",
    role: "Assembly, refueling, transit hub",
    exports: "Fabricated structures, propellant",
    x: 30,
  },
  {
    body: "Luna",
    role: "Regolith processing, water ice",
    exports: "Structural feedstock, oxygen, hydrogen",
    x: 50,
  },
  {
    body: "Asteroid Belt",
    role: "Platinum-group metals, volatiles",
    exports: "Refined metals, rare earths",
    x: 72,
  },
  {
    body: "Mars",
    role: "Permanent settlement, agriculture",
    exports: "Agricultural goods, secondary manufacturing",
    x: 88,
  },
];

const SECTORS = [
  { name: "Off-world manufacturing", share: "38%", value: "$912B" },
  { name: "Resource extraction", share: "27%", value: "$648B" },
  { name: "Interplanetary logistics", share: "19%", value: "$456B" },
  { name: "Habitat & settlement", share: "11%", value: "$264B" },
  { name: "Data & communication", share: "5%", value: "$120B" },
];

const MultiplanetaryEconomy: React.FC = () => {
  return (
    <section
      className="relative py-24 md:py-32"
      style={{ backgroundColor: "#f8f9fb", color: "#0d1b2a" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.div variants={fadeUp} className="mb-4">
            <span
              className="text-xs uppercase tracking-[0.28em]"
              style={{
                color: "#b8912f",
                fontFamily: "'Source Sans 3', sans-serif",
              }}
            >
              — Economic Architecture
            </span>
          </motion.div>

          <div className="grid md:grid-cols-12 gap-8 mb-16">
            <motion.h2
              variants={fadeUp}
              className="md:col-span-7 text-4xl md:text-5xl lg:text-6xl leading-[1.05]"
              style={{
                fontFamily: "'Libre Baskerville', serif",
                color: "#0d1b2a",
              }}
            >
              A working economy between worlds, not a slogan.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="md:col-span-5 text-lg leading-relaxed self-end"
              style={{
                color: "#4a6080",
                fontFamily: "'Source Sans 3', sans-serif",
              }}
            >
              Trade routes replace symbolic missions. Each node produces what its physics and geology permit, and consumes what other nodes produce more efficiently.
            </motion.p>
          </div>

          <motion.div
            variants={fadeUp}
            className="relative py-20 mb-20"
            style={{
              backgroundColor: "#eef1f5",
              border: "1px solid rgba(30,58,95,0.15)",
            }}
          >
            <svg
              className="w-full h-24"
              viewBox="0 0 100 12"
              preserveAspectRatio="none"
            >
              <line
                x1="0"
                y1="6"
                x2="100"
                y2="6"
                stroke="#1e3a5f"
                strokeWidth="0.15"
                strokeDasharray="0.4 0.8"
                opacity="0.5"
              />
              {NODES.map((n, i) => (
                <g key={n.body}>
                  <circle
                    cx={n.x}
                    cy="6"
                    r="0.9"
                    fill={i === 0 || i === NODES.length - 1 ? "#b8912f" : "#1e3a5f"}
                  />
                  <circle
                    cx={n.x}
                    cy="6"
                    r="2"
                    fill="none"
                    stroke={i === 0 || i === NODES.length - 1 ? "#b8912f" : "#1e3a5f"}
                    strokeWidth="0.1"
                    opacity="0.4"
                  />
                </g>
              ))}
            </svg>

            <div className="relative grid grid-cols-2 md:grid-cols-5 gap-6 px-6 md:px-10 mt-4">
              {NODES.map((n) => (
                <div key={n.body}>
                  <div
                    className="text-xs uppercase tracking-[0.2em] mb-2"
                    style={{
                      color: "#b8912f",
                      fontFamily: "'Source Sans 3', sans-serif",
                    }}
                  >
                    Node
                  </div>
                  <div
                    className="text-lg md:text-xl mb-2 leading-tight"
                    style={{
                      fontFamily: "'Libre Baskerville', serif",
                      color: "#0d1b2a",
                    }}
                  >
                    {n.body}
                  </div>
                  <div
                    className="text-sm mb-3 leading-snug"
                    style={{
                      color: "#4a6080",
                      fontFamily: "'Source Sans 3', sans-serif",
                    }}
                  >
                    {n.role}
                  </div>
                  <div
                    className="text-xs pt-3"
                    style={{
                      color: "#1e3a5f",
                      fontFamily: "'Source Sans 3', sans-serif",
                      borderTop: "1px solid rgba(30,58,95,0.15)",
                    }}
                  >
                    {n.exports}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid md:grid-cols-12 gap-8">
            <motion.div variants={fadeUp} className="md:col-span-5">
              <h3
                className="text-2xl md:text-3xl mb-4 leading-tight"
                style={{
                  fontFamily: "'Libre Baskerville', serif",
                  color: "#0d1b2a",
                }}
              >
                Projected sector distribution, 2045.
              </h3>
              <p
                className="text-base leading-relaxed"
                style={{
                  color: "#4a6080",
                  fontFamily: "'Source Sans 3', sans-serif",
                }}
              >
                Modeled against internal roadmaps, agency capacity forecasts, and independent economic studies commissioned in 2043.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="md:col-span-7">
              <div
                className="divide-y"
                style={{ borderColor: "rgba(30,58,95,0.15)" }}
              >
                {SECTORS.map((s) => (
                  <div
                    key={s.name}
                    className="grid grid-cols-12 gap-4 py-5 items-baseline"
                    style={{ borderTop: "1px solid rgba(30,58,95,0.15)" }}
                  >
                    <div
                      className="col-span-6 md:col-span-5 text-base"
                      style={{
                        color: "#0d1b2a",
                        fontFamily: "'Source Sans 3', sans-serif",
                      }}
                    >
                      {s.name}
                    </div>
                    <div className="col-span-4 md:col-span-5">
                      <div
                        className="h-[2px] w-full"
                        style={{ backgroundColor: "rgba(30,58,95,0.1)" }}
                      >
                        <div
                          className="h-[2px]"
                          style={{
                            width: s.share,
                            backgroundColor: "#b8912f",
                          }}
                        />
                      </div>
                    </div>
                    <div
                      className="col-span-2 text-right text-sm"
                      style={{
                        color: "#1e3a5f",
                        fontFamily: "'Libre Baskerville', serif",
                      }}
                    >
                      {s.value}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MultiplanetaryEconomy;