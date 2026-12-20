import React from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/animations";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const TECH = [
  {
    id: "01",
    name: "Orbital Shipyards",
    line: "Modular hull assembly in LEO.",
    path: "/technology/orbital-shipyards",
  },
  {
    id: "02",
    name: "Lunar Construction Robotics",
    line: "Autonomous swarms building habitats.",
    path: "/technology/lunar-robotics",
  },
  {
    id: "03",
    name: "Asteroid Mining",
    line: "Metals sourced beyond Earth's gravity well.",
    path: "/technologies",
  },
  {
    id: "04",
    name: "Nuclear Propulsion",
    line: "Fusion-drive transports for interplanetary transit.",
    path: "/technologies",
  },
  {
    id: "05",
    name: "Mars Logistics",
    line: "Continuous supply between Earth and Mars.",
    path: "/technologies",
  },
  {
    id: "06",
    name: "Deep-Space Communication",
    line: "Optical relays across the inner system.",
    path: "/technologies",
  },
  {
    id: "07",
    name: "Autonomous Manufacturing",
    line: "In-space production of complex components.",
    path: "/technologies",
  },
];

const TechnologyOverview: React.FC = () => {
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
        <motion.div variants={fadeUp} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.24em]" style={{ color: "#1e3a5f" }}>
              Core Technologies
            </span>
            <h2
              className="text-4xl md:text-5xl mt-4 leading-tight"
              style={{ fontFamily: "'Libre Baskerville', serif" }}
            >
              Seven disciplines. One continuous infrastructure.
            </h2>
          </div>
          <p className="max-w-md text-lg" style={{ color: "#4a6080" }}>
            The engineered systems that make permanent human presence beyond Earth economically and operationally viable.
          </p>
        </motion.div>

        <div
          className="grid grid-cols-1 md:grid-cols-2"
          style={{ border: "1px solid rgba(30,58,95,0.15)", backgroundColor: "#eef1f5" }}
        >
          {TECH.map((t, i) => (
            <motion.div key={t.id} variants={fadeUp}>
              <Link
                to={t.path}
                className="group flex items-start justify-between gap-6 p-8 h-full"
                style={{
                  backgroundColor: "#f8f9fb",
                  borderRight: i % 2 === 0 ? "1px solid rgba(30,58,95,0.15)" : "none",
                  borderBottom: i < TECH.length - 2 ? "1px solid rgba(30,58,95,0.15)" : "none",
                  transition: "background-color 0.25s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#eef1f5")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#f8f9fb")}
              >
                <div className="flex-1">
                  <div className="text-xs tracking-widest mb-3" style={{ color: "#b8912f" }}>
                    {t.id}
                  </div>
                  <h3
                    className="text-2xl mb-2"
                    style={{ fontFamily: "'Libre Baskerville', serif", color: "#0d1b2a" }}
                  >
                    {t.name}
                  </h3>
                  <p style={{ color: "#4a6080" }}>{t.line}</p>
                </div>
                <ArrowUpRight
                  size={22}
                  style={{ color: "#1e3a5f", flexShrink: 0, marginTop: 8 }}
                />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default TechnologyOverview;