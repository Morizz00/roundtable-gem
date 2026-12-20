import React from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/animations";
import { mediaAssets } from "../data/media";

const STAGES = [
  {
    step: "01",
    title: "Feedstock Intake",
    body: "Raw material from asteroid extraction and lunar regolith processing arrives at the orbital foundry as sintered ingots.",
    metric: "142 tonnes / cycle",
  },
  {
    step: "02",
    title: "Alloy Refinement",
    body: "Zero-gravity electrolysis and vacuum smelting yield structural alloys with tolerances impossible under planetary conditions.",
    metric: "99.994% purity",
  },
  {
    step: "03",
    title: "Robotic Assembly",
    body: "Coordinated manipulator swarms print and weld structural elements directly from CAD, with continuous metrology feedback.",
    metric: "0.02mm tolerance",
  },
  {
    step: "04",
    title: "Integration",
    body: "Finished components dock with the parent vessel or habitat frame. No return trip to Earth. No terrestrial supply dependency.",
    metric: "48h turnaround",
  },
];

const ManufacturingVisualization: React.FC = () => {
  const heroImage = mediaAssets[7]?.src;

  return (
    <section
      className="relative py-24 md:py-32"
      style={{ backgroundColor: "#eef1f5", color: "#0d1b2a" }}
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
              — Manufacturing Pipeline
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-4xl md:text-5xl lg:text-6xl leading-[1.05] mb-6 max-w-4xl"
            style={{
              fontFamily: "'Libre Baskerville', serif",
              color: "#0d1b2a",
            }}
          >
            From regolith to structural component in four autonomous stages.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-lg max-w-2xl mb-16 leading-relaxed"
            style={{
              color: "#4a6080",
              fontFamily: "'Source Sans 3', sans-serif",
            }}
          >
            Our orbital and surface facilities close the manufacturing loop off-world, eliminating the cost floor imposed by Earth-launched supply chains.
          </motion.p>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <motion.div
              variants={fadeUp}
              className="lg:col-span-5 relative aspect-[4/5] overflow-hidden"
              style={{ border: "1px solid rgba(30,58,95,0.15)" }}
            >
              {heroImage && (
                <img
                  src={heroImage}
                  alt="Autonomous orbital manufacturing facility interior"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              )}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(13,27,42,0) 40%, rgba(13,27,42,0.6) 100%)",
                }}
              />
              <div className="absolute bottom-6 left-6 right-6">
                <div
                  className="text-xs uppercase tracking-[0.24em] mb-2"
                  style={{
                    color: "rgba(248,249,251,0.7)",
                    fontFamily: "'Source Sans 3', sans-serif",
                  }}
                >
                  Facility · Foundry Alpha-3
                </div>
                <div
                  className="text-xl leading-tight"
                  style={{
                    fontFamily: "'Libre Baskerville', serif",
                    color: "#f8f9fb",
                  }}
                >
                  L2 Lagrange orbital station, currently operating at 87% capacity.
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-7 space-y-px" style={{ backgroundColor: "rgba(30,58,95,0.15)" }}>
              {STAGES.map((stage, idx) => (
                <motion.div
                  key={stage.step}
                  variants={fadeUp}
                  className="grid grid-cols-12 gap-4 p-6 md:p-8"
                  style={{ backgroundColor: "#f8f9fb" }}
                >
                  <div className="col-span-2 md:col-span-1">
                    <div
                      className="text-2xl"
                      style={{
                        fontFamily: "'Libre Baskerville', serif",
                        color: "#b8912f",
                      }}
                    >
                      {stage.step}
                    </div>
                  </div>
                  <div className="col-span-10 md:col-span-7">
                    <h3
                      className="text-xl md:text-2xl mb-2"
                      style={{
                        fontFamily: "'Libre Baskerville', serif",
                        color: "#0d1b2a",
                      }}
                    >
                      {stage.title}
                    </h3>
                    <p
                      className="text-sm md:text-base leading-relaxed"
                      style={{
                        color: "#4a6080",
                        fontFamily: "'Source Sans 3', sans-serif",
                      }}
                    >
                      {stage.body}
                    </p>
                  </div>
                  <div className="col-span-12 md:col-span-4 md:text-right md:pt-1">
                    <div
                      className="text-xs uppercase tracking-[0.2em] mb-1"
                      style={{
                        color: "#4a6080",
                        fontFamily: "'Source Sans 3', sans-serif",
                      }}
                    >
                      Throughput
                    </div>
                    <div
                      className="text-lg"
                      style={{
                        fontFamily: "'Libre Baskerville', serif",
                        color: "#1e3a5f",
                      }}
                    >
                      {stage.metric}
                    </div>
                  </div>
                  {idx < STAGES.length - 1 && (
                    <div className="col-span-12">
                      <svg
                        className="w-full h-6 mt-2"
                        viewBox="0 0 800 24"
                        preserveAspectRatio="none"
                      >
                        <line
                          x1="12"
                          y1="12"
                          x2="788"
                          y2="12"
                          stroke="#1e3a5f"
                          strokeWidth="1"
                          strokeDasharray="2 4"
                          opacity="0.35"
                        />
                        <circle cx="12" cy="12" r="3" fill="#b8912f" />
                        <circle cx="788" cy="12" r="3" fill="#1e3a5f" />
                      </svg>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ManufacturingVisualization;