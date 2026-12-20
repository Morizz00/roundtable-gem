import React from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/animations";

const PARTNERS = [
  "NASA",
  "ESA",
  "JAXA",
  "Lockheed Martin",
  "SpaceX",
  "Blue Origin",
  "US Space Force",
  "UNOOSA",
];

const TrustBar: React.FC = () => {
  return (
    <motion.section
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="py-16 px-6"
      style={{
        backgroundColor: "#eef1f5",
        borderTop: "1px solid rgba(30,58,95,0.15)",
        borderBottom: "1px solid rgba(30,58,95,0.15)",
        fontFamily: "'Source Sans 3', sans-serif",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div variants={fadeUp} className="text-center mb-10">
          <span
            className="text-xs uppercase tracking-[0.28em]"
            style={{ color: "#4a6080" }}
          >
            Trusted by agencies, primes, and governments
          </span>
        </motion.div>
        <motion.div
          variants={fadeUp}
          className="flex flex-nowrap md:flex-wrap justify-start md:justify-center items-center gap-x-10 gap-y-6 overflow-x-auto"
        >
          {PARTNERS.map((p) => (
            <span
              key={p}
              className="whitespace-nowrap text-sm md:text-base uppercase tracking-[0.22em]"
              style={{
                color: "#0d1b2a",
                fontFamily: "'Libre Baskerville', serif",
                fontWeight: 600,
                opacity: 0.72,
              }}
            >
              {p}
            </span>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default TrustBar;