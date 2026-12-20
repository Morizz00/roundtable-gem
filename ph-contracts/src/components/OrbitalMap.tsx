import React, { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/animations";

type Location = {
  id: string;
  name: string;
  status: "operational" | "construction" | "planned";
  body: string;
  desc: string;
  cx: number;
  cy: number;
  ringR: number;
};

const LOCATIONS: Location[] = [
  { id: "shipyard", name: "Shipyard Alpha", status: "operational", body: "Low Earth Orbit", desc: "Modular hull assembly, 412 km altitude.", cx: 30, cy: 50, ringR: 8 },
  { id: "luna", name: "Lunar Base Gamma", status: "operational", body: "Shackleton Crater", desc: "Regolith processing and mass driver.", cx: 44, cy: 30, ringR: 20 },
  { id: "l2", name: "L2 Waypoint", status: "construction", body: "Earth–Sun L2", desc: "Deep-space staging platform.", cx: 60, cy: 55, ringR: 30 },
  { id: "mars", name: "Mars Gateway", status: "construction", body: "Martian Orbit", desc: "Interplanetary transfer & surface link.", cx: 78, cy: 40, ringR: 42 },
  { id: "belt", name: "Ceres Refinery", status: "planned", body: "Asteroid Belt", desc: "Nickel-iron & PGM extraction.", cx: 88, cy: 62, ringR: 56 },
];

const statusColor = (s: Location["status"]) =>
  s === "operational" ? "#b8912f" : s === "construction" ? "#1e3a5f" : "rgba(30,58,95,0.4)";

const OrbitalMap: React.FC = () => {
  const [active, setActive] = useState<Location>(LOCATIONS[0]);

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
        <motion.div variants={fadeUp} className="max-w-2xl mb-12">
          <span className="text-xs uppercase tracking-[0.24em]" style={{ color: "#1e3a5f" }}>
            Operational Map
          </span>
          <h2
            className="text-4xl md:text-5xl mt-4 mb-5 leading-tight"
            style={{ fontFamily: "'Libre Baskerville', serif" }}
          >
            Where Helios operates today.
          </h2>
          <p className="text-lg" style={{ color: "#4a6080" }}>
            Live facilities, construction sites, and scheduled outposts across the inner solar system.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <motion.div variants={fadeUp} className="lg:col-span-2">
            <div
              className="relative aspect-[4/3] w-full"
              style={{ backgroundColor: "#eef1f5", border: "1px solid rgba(30,58,95,0.15)" }}
            >
              <svg viewBox="0 0 100 75" className="absolute inset-0 w-full h-full">
                {LOCATIONS.map((l) => (
                  <circle
                    key={"ring-" + l.id}
                    cx="30"
                    cy="50"
                    r={l.ringR}
                    fill="none"
                    stroke="rgba(30,58,95,0.15)"
                    strokeWidth="0.15"
                    strokeDasharray="0.6 0.6"
                  />
                ))}
                <circle cx="30" cy="50" r="2.4" fill="#1e3a5f" />
                <text x="30" y="56" textAnchor="middle" fontSize="2" fill="#4a6080" style={{ letterSpacing: "0.15em" }}>
                  EARTH
                </text>
                {LOCATIONS.map((l) => (
                  <g
                    key={l.id}
                    style={{ cursor: "pointer" }}
                    onClick={() => setActive(l)}
                    onMouseEnter={() => setActive(l)}
                  >
                    <circle cx={l.cx} cy={l.cy} r="2.6" fill="none" stroke={statusColor(l.status)} strokeWidth="0.3" />
                    <circle cx={l.cx} cy={l.cy} r="1.2" fill={statusColor(l.status)} />
                    <text x={l.cx + 3.5} y={l.cy + 0.8} fontSize="1.8" fill="#0d1b2a" style={{ letterSpacing: "0.05em" }}>
                      {l.name}
                    </text>
                  </g>
                ))}
              </svg>
              <div
                className="absolute bottom-3 left-3 px-3 py-2 text-xs uppercase tracking-widest"
                style={{ backgroundColor: "#0d1b2a", color: "#f8f9fb" }}
              >
                Sol System · Inner
              </div>
            </div>

            <div className="flex flex-wrap gap-5 mt-5 text-xs uppercase tracking-widest" style={{ color: "#4a6080" }}>
              <span className="flex items-center gap-2">
                <span style={{ width: 10, height: 10, backgroundColor: "#b8912f" }} /> Operational
              </span>
              <span className="flex items-center gap-2">
                <span style={{ width: 10, height: 10, backgroundColor: "#1e3a5f" }} /> Under construction
              </span>
              <span className="flex items-center gap-2">
                <span style={{ width: 10, height: 10, border: "1px solid rgba(30,58,95,0.4)" }} /> Scheduled
              </span>
            </div>
          </motion.div>

          <motion.div variants={fadeUp}>
            <div
              className="p-6"
              style={{ backgroundColor: "#eef1f5", border: "1px solid rgba(30,58,95,0.15)" }}
            >
              <div className="text-xs uppercase tracking-widest mb-3" style={{ color: statusColor(active.status) }}>
                {active.status}
              </div>
              <h3
                className="text-2xl mb-1"
                style={{ fontFamily: "'Libre Baskerville', serif", color: "#0d1b2a" }}
              >
                {active.name}
              </h3>
              <div className="text-sm mb-4" style={{ color: "#1e3a5f" }}>
                {active.body}
              </div>
              <p style={{ color: "#4a6080" }}>{active.desc}</p>

              <div className="mt-6 pt-6" style={{ borderTop: "1px solid rgba(30,58,95,0.15)" }}>
                <div className="space-y-3">
                  {LOCATIONS.map((l) => (
                    <button
                      key={l.id}
                      onClick={() => setActive(l)}
                      className="w-full flex items-center justify-between text-left px-3 py-2"
                      style={{
                        backgroundColor: active.id === l.id ? "#f8f9fb" : "transparent",
                        border: "1px solid rgba(30,58,95,0.15)",
                        color: "#0d1b2a",
                      }}
                    >
                      <span className="text-sm">{l.name}</span>
                      <span
                        className="text-xs uppercase tracking-widest"
                        style={{ color: statusColor(l.status) }}
                      >
                        ●
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default OrbitalMap;