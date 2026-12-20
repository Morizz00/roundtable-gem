import React, { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/animations";
import { mediaByRole, mediaAssets } from "../data/media";

type Robot = {
  name: string;
  role: string;
  mass: string;
  power: string;
  autonomy: string;
  desc: string;
  imgIdx: number;
};

const ROBOTS: Robot[] = [
  {
    name: "Lunar Crawler LC-9",
    role: "Regolith excavation",
    mass: "3,200 kg",
    power: "12 kW solar + RTG backup",
    autonomy: "Level 4 — supervised swarm",
    desc: "Six-tracked excavator designed for polar crater operations. Extracts and pre-sorts regolith at 40 m³ per shift.",
    imgIdx: 2,
  },
  {
    name: "Sky Crane SC-4",
    role: "Heavy module placement",
    mass: "1,800 kg",
    power: "Regenerative fuel cell",
    autonomy: "Level 3 — teleop-assisted",
    desc: "Vectored-thrust lander that positions habitat modules and structural trusses with 5 cm placement tolerance.",
    imgIdx: 1,
  },
  {
    name: "Assembler AR-12",
    role: "Structural joining",
    mass: "680 kg",
    power: "8 kW tethered",
    autonomy: "Level 5 — full autonomy",
    desc: "Seven-axis welding and fastening arm for pressurized structures. Certified for vacuum and 1/6 g operation.",
    imgIdx: 7,
  },
];

const RoboticsShowcase: React.FC = () => {
  const [active, setActive] = useState(0);
  const hero = mediaByRole.section?.src || mediaByRole.hero?.src;
  const robot = ROBOTS[active];
  const robotImg = mediaAssets[robot.imgIdx]?.src || hero;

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
        <motion.div variants={fadeUp} className="max-w-2xl mb-14">
          <span className="text-xs uppercase tracking-[0.24em]" style={{ color: "#b8912f" }}>
            Lunar Robotics
          </span>
          <h2
            className="text-4xl md:text-5xl mt-4 mb-5 leading-tight"
            style={{ fontFamily: "'Libre Baskerville', serif", color: "#f8f9fb" }}
          >
            Autonomous agents of lunar expansion.
          </h2>
          <p className="text-lg" style={{ color: "rgba(248,249,251,0.7)" }}>
            A coordinated fleet designed for the extreme environments of the Moon — excavation, transport, and structural
            assembly, all operating on a shared behavioral substrate.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <motion.div variants={fadeUp} className="lg:col-span-3">
            {robotImg ? (
              <div className="overflow-hidden" style={{ border: "1px solid rgba(248,249,251,0.15)" }}>
                <img
                  key={robot.name}
                  src={robotImg}
                  alt={robot.name}
                  loading="lazy"
                  className="w-full h-[520px] object-cover"
                />
              </div>
            ) : (
              <div className="w-full h-[520px]" style={{ backgroundColor: "rgba(248,249,251,0.05)" }} />
            )}
            <div className="mt-4 text-xs uppercase tracking-widest" style={{ color: "rgba(248,249,251,0.6)" }}>
              Test article · Shackleton simulation range · 03:41 UTC
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="lg:col-span-2">
            <div className="space-y-3 mb-8">
              {ROBOTS.map((r, i) => (
                <button
                  key={r.name}
                  onClick={() => setActive(i)}
                  className="w-full text-left p-5"
                  style={{
                    backgroundColor: i === active ? "rgba(184,145,47,0.08)" : "transparent",
                    border:
                      i === active
                        ? "1px solid rgba(184,145,47,0.5)"
                        : "1px solid rgba(248,249,251,0.15)",
                    transition: "opacity 0.2s",
                  }}
                >
                  <div
                    className="text-lg mb-1"
                    style={{ fontFamily: "'Libre Baskerville', serif", color: "#f8f9fb" }}
                  >
                    {r.name}
                  </div>
                  <div className="text-xs uppercase tracking-widest" style={{ color: "#b8912f" }}>
                    {r.role}
                  </div>
                </button>
              ))}
            </div>

            <div
              className="p-5"
              style={{ border: "1px solid rgba(248,249,251,0.15)", backgroundColor: "rgba(248,249,251,0.03)" }}
            >
              <p className="mb-5" style={{ color: "rgba(248,249,251,0.8)" }}>
                {robot.desc}
              </p>
              <dl className="text-sm">
                {[
                  ["Mass", robot.mass],
                  ["Power", robot.power],
                  ["Autonomy", robot.autonomy],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="flex justify-between py-2"
                    style={{ borderTop: "1px solid rgba(248,249,251,0.1)" }}
                  >
                    <dt style={{ color: "rgba(248,249,251,0.6)" }}>{k}</dt>
                    <dd style={{ color: "#f8f9fb", fontWeight: 600 }}>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default RoboticsShowcase;