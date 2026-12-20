import React from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/animations";
import { mediaByRole } from "../data/media";
import { ArrowUpRight } from "lucide-react";

const DeepDiveSection: React.FC = () => {
  const img = mediaByRole.section?.src || mediaByRole.hero?.src;

  const specs = [
    { label: "Fusion Reactor Core", value: "1.2 GW continuous" },
    { label: "Habitation Modules", value: "12 crew, 480 m³" },
    { label: "Robotic Assembly Arms", value: "7-axis, vacuum-rated" },
    { label: "Mean Time Between Failure", value: "64,000 hours" },
  ];

  return (
    <motion.section
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="py-24 px-6"
      style={{ backgroundColor: "#f8f9fb", color: "#0d1b2a", fontFamily: "'Source Sans 3', sans-serif" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div variants={fadeUp} className="mb-14 max-w-2xl">
          <span
            className="inline-block text-xs uppercase tracking-[0.24em] px-3 py-1 mb-6"
            style={{
              color: "#1e3a5f",
              border: "1px solid rgba(30,58,95,0.15)",
              backgroundColor: "#eef1f5",
            }}
          >
            Deep Dive · Orbital Shipyards
          </span>
          <h2
            className="text-4xl md:text-5xl leading-tight mb-5"
            style={{ fontFamily: "'Libre Baskerville', serif", color: "#0d1b2a" }}
          >
            Modular construction, engineered for the vacuum.
          </h2>
          <p className="text-lg" style={{ color: "#4a6080" }}>
            Our proprietary shipyard architecture allows rapid deployment and orbital-scale assembly. Every component is
            designed for redundancy, repairability, and continuous operation across decades of service.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <motion.div variants={fadeUp} className="relative">
            {img ? (
              <div className="overflow-hidden" style={{ border: "1px solid rgba(30,58,95,0.15)" }}>
                <img
                  src={img}
                  alt="Orbital shipyard modular construction"
                  loading="lazy"
                  className="w-full h-[520px] object-cover"
                />
              </div>
            ) : (
              <div className="w-full h-[520px]" style={{ backgroundColor: "#eef1f5" }} />
            )}
            <div
              className="absolute bottom-4 left-4 px-4 py-2 text-xs uppercase tracking-widest"
              style={{ backgroundColor: "#0d1b2a", color: "#f8f9fb" }}
            >
              Shipyard Alpha · LEO 412 km
            </div>
          </motion.div>

          <motion.div variants={fadeUp}>
            <div className="space-y-6">
              <div>
                <h3
                  className="text-2xl mb-3"
                  style={{ fontFamily: "'Libre Baskerville', serif", color: "#0d1b2a" }}
                >
                  Architecture
                </h3>
                <p style={{ color: "#4a6080" }}>
                  A triaxial truss network hosts pressurized module bays, robotic assembly cells, and berthing collars for
                  vessels ranging from cargo tenders to interplanetary transports. Feedstock arrives from lunar mass drivers
                  and asteroid processors; finished hulls depart under their own propulsion.
                </p>
              </div>

              <div className="pt-4" style={{ borderTop: "1px solid rgba(30,58,95,0.15)" }}>
                <h4 className="text-sm uppercase tracking-[0.2em] mb-4" style={{ color: "#1e3a5f" }}>
                  Technical Specifications
                </h4>
                <dl className="divide-y" style={{ borderColor: "rgba(30,58,95,0.15)" }}>
                  {specs.map((s) => (
                    <div
                      key={s.label}
                      className="flex justify-between py-3"
                      style={{ borderTop: "1px solid rgba(30,58,95,0.15)" }}
                    >
                      <dt style={{ color: "#4a6080" }}>{s.label}</dt>
                      <dd style={{ color: "#0d1b2a", fontWeight: 600 }}>{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <a
                href="#/technology/orbital-shipyards"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm uppercase tracking-widest"
                style={{
                  backgroundColor: "#1e3a5f",
                  color: "#f8f9fb",
                  borderRadius: "4px",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.82")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                Full technical brief <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default DeepDiveSection;