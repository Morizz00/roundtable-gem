import React from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/animations";

const nodes = [
  { id: "EARTH", label: "Earth Surface", role: "Origin — crew & manufactured goods", x: 8 },
  { id: "LEO", label: "LEO Depot", role: "Refueling & transfer station", x: 26 },
  { id: "LUNA", label: "Lunar Base Gamma", role: "Regolith processing, mass driver", x: 46 },
  { id: "L2", label: "L2 Waypoint", role: "Deep-space staging", x: 64 },
  { id: "MARS", label: "Mars Gateway", role: "Surface distribution hub", x: 82 },
];

const flows = [
  { from: "Earth", to: "LEO Depot", cargo: "Crew, avionics, precision alloys", cadence: "Weekly" },
  { from: "Luna", to: "LEO Depot", cargo: "Oxygen, water, structural feedstock", cadence: "Every 48 hrs" },
  { from: "Asteroid Belt", to: "L2 Waypoint", cargo: "Nickel-iron, platinum group metals", cadence: "Continuous" },
  { from: "LEO Depot", to: "Mars Gateway", cargo: "Fusion-drive transports, colonists", cadence: "Every 26 months" },
];

const LogisticsInfrastructure: React.FC = () => {
  return (
    <motion.section
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="py-24 px-6"
      style={{ backgroundColor: "#eef1f5", color: "#0d1b2a", fontFamily: "'Source Sans 3', sans-serif" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div variants={fadeUp} className="max-w-2xl mb-14">
          <span className="text-xs uppercase tracking-[0.24em]" style={{ color: "#1e3a5f" }}>
            Logistics & Infrastructure
          </span>
          <h2
            className="text-4xl md:text-5xl mt-4 mb-5 leading-tight"
            style={{ fontFamily: "'Libre Baskerville', serif" }}
          >
            The supply chain that keeps humanity off-world.
          </h2>
          <p className="text-lg" style={{ color: "#4a6080" }}>
            From orbital refueling depots to Martian surface distribution, our logistics network moves cargo, propellant, and
            personnel across the inner solar system on a published cadence.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="p-8 md:p-12 mb-12"
          style={{ backgroundColor: "#f8f9fb", border: "1px solid rgba(30,58,95,0.15)" }}
        >
          <div className="relative h-56">
            <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
              <line x1="8" y1="20" x2="82" y2="20" stroke="rgba(30,58,95,0.25)" strokeWidth="0.3" strokeDasharray="1 1" />
              {nodes.slice(0, -1).map((n, i) => (
                <line
                  key={n.id}
                  x1={n.x}
                  y1="20"
                  x2={nodes[i + 1].x}
                  y2="20"
                  stroke="#1e3a5f"
                  strokeWidth="0.4"
                />
              ))}
              {nodes.map((n) => (
                <g key={n.id}>
                  <circle cx={n.x} cy="20" r="1.4" fill="#1e3a5f" />
                  <circle cx={n.x} cy="20" r="0.5" fill="#b8912f" />
                </g>
              ))}
            </svg>
            <div className="absolute inset-0 flex justify-between items-center">
              {nodes.map((n) => (
                <div key={n.id} className="text-center" style={{ width: "18%" }}>
                  <div className="h-32" />
                  <div className="text-xs uppercase tracking-widest" style={{ color: "#1e3a5f" }}>
                    {n.id}
                  </div>
                  <div className="text-sm mt-1" style={{ color: "#0d1b2a", fontWeight: 600 }}>
                    {n.label}
                  </div>
                  <div className="text-xs mt-1" style={{ color: "#4a6080" }}>
                    {n.role}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="overflow-x-auto">
          <table className="w-full text-sm" style={{ borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#0d1b2a", color: "#f8f9fb" }}>
                <th className="text-left px-5 py-4 uppercase tracking-widest text-xs">Origin</th>
                <th className="text-left px-5 py-4 uppercase tracking-widest text-xs">Destination</th>
                <th className="text-left px-5 py-4 uppercase tracking-widest text-xs">Cargo Profile</th>
                <th className="text-left px-5 py-4 uppercase tracking-widest text-xs">Cadence</th>
              </tr>
            </thead>
            <tbody>
              {flows.map((f) => (
                <tr key={f.from + f.to} style={{ borderBottom: "1px solid rgba(30,58,95,0.15)", backgroundColor: "#f8f9fb" }}>
                  <td className="px-5 py-4" style={{ color: "#0d1b2a", fontWeight: 600 }}>{f.from}</td>
                  <td className="px-5 py-4" style={{ color: "#0d1b2a" }}>{f.to}</td>
                  <td className="px-5 py-4" style={{ color: "#4a6080" }}>{f.cargo}</td>
                  <td className="px-5 py-4" style={{ color: "#b8912f", fontWeight: 600 }}>{f.cadence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default LogisticsInfrastructure;