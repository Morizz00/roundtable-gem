import React from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/animations";

const milestones = [
  { year: "2030", title: "Company Foundation", desc: "Helios established with charter to build permanent off-world infrastructure.", status: "past" },
  { year: "2038", title: "Shipyard Alpha Assembly", desc: "First orbital construction cell activated in low Earth orbit.", status: "past" },
  { year: "2045", title: "Lunar Base Gamma", desc: "Autonomous robotics complete pressurized habitat at Shackleton Crater.", status: "present" },
  { year: "2052", title: "Mars Gateway Online", desc: "Cislunar supply chain extended to Martian orbit; first sustained crew rotation.", status: "future" },
  { year: "2064", title: "Asteroid Belt Refinery", desc: "Continuous metals throughput enters solar-system economy.", status: "future" },
  { year: "2074", title: "Europa Expedition", desc: "Fusion-drive crewed transit to the outer solar system.", status: "future" },
];

const MissionTimeline: React.FC = () => {
  return (
    <motion.section
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="py-24 px-6"
      style={{ backgroundColor: "#0d1b2a", color: "#f8f9fb", fontFamily: "'Source Sans 3', sans-serif" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div variants={fadeUp} className="max-w-2xl mb-16">
          <span className="text-xs uppercase tracking-[0.24em]" style={{ color: "#b8912f" }}>
            Mission Timeline
          </span>
          <h2
            className="text-4xl md:text-5xl mt-4 mb-5 leading-tight"
            style={{ fontFamily: "'Libre Baskerville', serif", color: "#f8f9fb" }}
          >
            Five decades of solar system engineering.
          </h2>
          <p className="text-lg" style={{ color: "rgba(248,249,251,0.7)" }}>
            Every milestone below is either delivered, under construction, or scheduled against a funded roadmap.
          </p>
        </motion.div>

        <div className="relative">
          <div
            className="absolute left-0 right-0 top-8 h-px"
            style={{ backgroundColor: "rgba(248,249,251,0.15)" }}
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {milestones.map((m) => {
              const isFuture = m.status === "future";
              const isPresent = m.status === "present";
              return (
                <motion.div key={m.year} variants={fadeUp} className="relative">
                  <div className="flex justify-center mb-6">
                    <div
                      className="relative flex items-center justify-center"
                      style={{
                        width: 20,
                        height: 20,
                        backgroundColor: isFuture ? "#0d1b2a" : "#b8912f",
                        border: isFuture ? "1px dashed #b8912f" : "1px solid #b8912f",
                        borderRadius: "2px",
                      }}
                    >
                      {isPresent && (
                        <span
                          className="absolute inset-0"
                          style={{ backgroundColor: "#b8912f", opacity: 0.35 }}
                        />
                      )}
                    </div>
                  </div>
                  <div
                    className="text-xs uppercase tracking-widest mb-2 text-center"
                    style={{ color: isFuture ? "rgba(184,145,47,0.7)" : "#b8912f" }}
                  >
                    {m.year}
                  </div>
                  <div
                    className="text-lg mb-2 text-center"
                    style={{ fontFamily: "'Libre Baskerville', serif", color: "#f8f9fb" }}
                  >
                    {m.title}
                  </div>
                  <p className="text-sm text-center" style={{ color: "rgba(248,249,251,0.6)" }}>
                    {m.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div variants={fadeUp} className="mt-16 flex flex-wrap gap-6 text-xs uppercase tracking-widest">
          <span className="flex items-center gap-2" style={{ color: "rgba(248,249,251,0.7)" }}>
            <span style={{ width: 12, height: 12, backgroundColor: "#b8912f" }} /> Delivered
          </span>
          <span className="flex items-center gap-2" style={{ color: "rgba(248,249,251,0.7)" }}>
            <span style={{ width: 12, height: 12, backgroundColor: "#b8912f", opacity: 0.5 }} /> In progress
          </span>
          <span className="flex items-center gap-2" style={{ color: "rgba(248,249,251,0.7)" }}>
            <span style={{ width: 12, height: 12, border: "1px dashed #b8912f" }} /> Scheduled
          </span>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default MissionTimeline;