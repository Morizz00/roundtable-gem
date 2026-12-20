import React from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/animations";
import { mediaAssets } from "../data/media";
import { ArrowUpRight } from "lucide-react";

const PILLARS = [
  {
    id: "01",
    title: "Orbital Shipyards",
    body: "Modular assembly platforms in low-Earth and cislunar orbit that construct interplanetary vessels beyond the tyranny of the gravity well.",
    tag: "Infrastructure",
    image: 1,
  },
  {
    id: "02",
    title: "Lunar Construction Robotics",
    body: "Autonomous crawler swarms that excavate regolith, sinter habitats, and lay the foundations of permanent lunar settlement.",
    tag: "Robotics",
    image: 2,
  },
  {
    id: "03",
    title: "Asteroid Mining",
    body: "Prospecting and extraction of platinum-group metals, volatiles, and structural materials from near-Earth objects.",
    tag: "Resources",
    image: 3,
  },
  {
    id: "04",
    title: "Nuclear Propulsion",
    body: "Orion-class fusion drives delivering the specific impulse required for sub-thirty-day transits to Mars and reliable outer-system access.",
    tag: "Propulsion",
    image: 4,
  },
  {
    id: "05",
    title: "Mars Logistics",
    body: "Cargo cyclers, surface depots, and Gateway stations that turn Mars from a destination into a working supply chain node.",
    tag: "Logistics",
    image: 5,
  },
  {
    id: "06",
    title: "Autonomous Manufacturing",
    body: "Self-sufficient facilities that reprocess raw feedstock into structural components, engine parts, and habitat modules in situ.",
    tag: "Manufacturing",
    image: 7,
  },
];

const CompanyPillars: React.FC = () => {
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
          className="grid md:grid-cols-12 gap-8 mb-16"
        >
          <motion.div variants={fadeUp} className="md:col-span-4">
            <div
              className="text-xs uppercase tracking-[0.28em] mb-4"
              style={{ color: "#b8912f", fontFamily: "'Source Sans 3', sans-serif" }}
            >
              — Company Pillars
            </div>
          </motion.div>
          <motion.div variants={fadeUp} className="md:col-span-8">
            <h2
              className="text-4xl md:text-5xl lg:text-6xl leading-[1.05] mb-6"
              style={{ fontFamily: "'Libre Baskerville', serif", color: "#0d1b2a" }}
            >
              The engineering disciplines behind a solar system civilization.
            </h2>
            <p
              className="text-lg max-w-2xl"
              style={{ color: "#4a6080", fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Six vertically integrated programs, each solving a load-bearing problem in the transition from planetary to interplanetary industry.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px"
          style={{ backgroundColor: "rgba(30,58,95,0.15)" }}
        >
          {PILLARS.map((pillar) => {
            const img = mediaAssets[pillar.image]?.src;
            return (
              <motion.article
                key={pillar.id}
                variants={fadeUp}
                className="group relative p-8 md:p-10 flex flex-col justify-between min-h-[420px] overflow-hidden"
                style={{ backgroundColor: "#eef1f5" }}
              >
                {img && (
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    aria-hidden="true"
                  >
                    <img
                      src={img}
                      alt=""
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(13,27,42,0.85) 0%, rgba(13,27,42,0.95) 100%)",
                      }}
                    />
                  </div>
                )}

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-8">
                    <span
                      className="text-xs tracking-[0.24em] uppercase transition-colors"
                      style={{
                        color: "#4a6080",
                        fontFamily: "'Source Sans 3', sans-serif",
                      }}
                    >
                      {pillar.id} · {pillar.tag}
                    </span>
                    <ArrowUpRight
                      className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-opacity"
                      style={{ color: "#b8912f" }}
                    />
                  </div>

                  <h3
                    className="text-2xl md:text-3xl mb-4 leading-tight transition-colors group-hover:text-white"
                    style={{
                      fontFamily: "'Libre Baskerville', serif",
                      color: "#0d1b2a",
                    }}
                  >
                    {pillar.title}
                  </h3>
                </div>

                <p
                  className="relative z-10 text-base leading-relaxed transition-colors group-hover:text-white/80"
                  style={{
                    color: "#4a6080",
                    fontFamily: "'Source Sans 3', sans-serif",
                  }}
                >
                  {pillar.body}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default CompanyPillars;