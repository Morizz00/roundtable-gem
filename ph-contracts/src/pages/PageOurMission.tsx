import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { fadeUp, stagger, scaleIn } from "../lib/animations";

const PALETTE = { bg: "#f8f9fb", surface: "#eef1f5", fg: "#0d1b2a", muted: "#4a6080", accent: "#1e3a5f", accent2: "#b8912f", border: "rgba(30,58,95,0.15)" };
const H = { fontFamily: "'Libre Baskerville', serif" };
const B = { fontFamily: "'Source Sans 3', sans-serif" };

const timeline = [
  { era: "1957–1972", title: "First Leap", desc: "Sputnik to Apollo: humanity proved it could leave Earth and survive. The Moon confirmed that planetary bodies were reachable human destinations." },
  { era: "1973–2019", title: "Infrastructure Era", desc: "Space stations, GPS constellations, Hubble, Mars rovers. Civilization quietly became dependent on orbital infrastructure without fully recognizing the dependency." },
  { era: "2020–2035", title: "Commercial Inflection", desc: "Reusable launch vehicles collapsed per-kg costs from $54,000 to under $1,000. Private capital flooded into launch, satellite, and in-space services." },
  { era: "2036–2050", title: "Helios Epoch", desc: "Orbital Shipyard Alpha commissioned. Lunar Base Gamma operational. Mars Gateway under construction. The first permanent multi-body human civilization takes form." },
  { era: "2051–2080", title: "Solar System Economy", desc: "Asteroid belt resource networks, Europa reconnaissance, and deep-space communication rings complete the infrastructure of a fully interplanetary human civilization.", future: true },
];

const pillars = [
  { title: "Expanding Civilization", body: "Earth has finite land, resources, and resilience to catastrophic risk. Expanding the operating envelope of civilization to multiple planetary bodies is the single most significant risk-mitigation strategy available to our species." },
  { title: "Multi-Planetary Economy", body: "Asteroid belts contain more iron, nickel, platinum, and water than all terrestrial reserves combined. Off-world manufacturing in zero-gravity enables material properties impossible on Earth's surface—opening entirely new industrial sectors." },
  { title: "Long-Term Survival", body: "No single-planet civilization is existentially robust. Helios is building the redundancy layer: parallel population centers, independent energy sources, and diversified resource production across the solar system." },
];

export default function PageOurMission() {
  return (
    <main style={{ backgroundColor: PALETTE.bg }}>
      {/* Hero Section */}
      <section
        style={{
          minHeight: "100vh",
          backgroundColor: PALETTE.accent,
          color: PALETTE.bg,
          ...B,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.6, 1] }}
          className="max-w-4xl mx-auto px-6 text-center z-10 relative"
        >
          <motion.h1
            style={H}
            className="text-5xl md:text-6xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.6, 1], delay: 0.1 }}
          >
            Our Mission
          </motion.h1>
          <motion.p
            style={B}
            className="text-xl md:text-2xl leading-relaxed opacity-90"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.6, 1], delay: 0.2 }}
          >
            Building a multi-planetary human civilization.
          </motion.p>
        </motion.div>
      </section>

      {/* Timeline Section */}
      <section
        style={{
          backgroundColor: PALETTE.bg,
          color: PALETTE.fg,
          ...B,
          padding: "6rem 1.5rem",
        }}
      >
        <motion.div
          className="max-w-5xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.h2
            style={H}
            className="text-4xl md:text-5xl font-bold mb-16 leading-tight"
            variants={fadeUp}
          >
            The Eras of Space Expansion
          </motion.h2>

          <div className="space-y-12">
            {timeline.map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                style={{
                  paddingBottom: "2rem",
                  borderBottom: `1px solid ${PALETTE.border}`,
                  opacity: item.future ? 0.75 : 1,
                }}
              >
                <div className="flex flex-col md:flex-row md:items-start md:gap-8">
                  <div className="flex-shrink-0 mb-4 md:mb-0">
                    <span
                      className="text-2xl font-bold"
                      style={{ ...H, color: PALETTE.accent }}
                    >
                      {item.era}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3
                      className="text-2xl font-bold mb-2"
                      style={{ ...H, color: PALETTE.fg }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-base leading-relaxed"
                      style={{ ...B, color: PALETTE.muted }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Pillars Section */}
      <section
        style={{
          backgroundColor: PALETTE.surface,
          color: PALETTE.fg,
          ...B,
          padding: "6rem 1.5rem",
        }}
      >
        <motion.div
          className="max-w-5xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.h2
            style={H}
            className="text-4xl md:text-5xl font-bold mb-16 leading-tight"
            variants={fadeUp}
          >
            The Three Pillars
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {pillars.map((pillar, idx) => (
              <motion.div
                key={idx}
                variants={scaleIn}
                style={{
                  padding: "2rem",
                  backgroundColor: PALETTE.bg,
                  border: `1px solid ${PALETTE.border}`,
                  borderRadius: "8px",
                }}
              >
                <h3
                  className="text-xl font-bold mb-4"
                  style={{ ...H, color: PALETTE.accent }}
                >
                  {pillar.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ ...B, color: PALETTE.muted }}
                >
                  {pillar.body}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section
        style={{
          backgroundColor: PALETTE.accent,
          color: PALETTE.bg,
          ...B,
          padding: "4rem 1.5rem",
          textAlign: "center",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.6, 1] }}
          viewport={{ once: true }}
        >
          <h2 style={H} className="text-3xl md:text-4xl font-bold mb-6">
            Join Us in Building the Future
          </h2>
          <Link
            to="/careers"
            className="inline-block px-8 py-3 rounded text-lg font-semibold"
            style={{
              backgroundColor: PALETTE.accent2,
              color: PALETTE.fg,
              transition: "opacity 0.3s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Explore Careers
          </Link>
        </motion.div>
      </section>
    </main>
  );
}