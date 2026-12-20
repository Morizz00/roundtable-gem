import { motion } from "framer-motion";
import { fadeUp, stagger, scaleIn } from "../lib/animations";

const PALETTE = { bg: "#f8f9fb", surface: "#eef1f5", fg: "#0d1b2a", muted: "#4a6080", accent: "#1e3a5f", accent2: "#b8912f", border: "rgba(30,58,95,0.15)" };
const H = { fontFamily: "'Libre Baskerville', serif" };
const B = { fontFamily: "'Source Sans 3', sans-serif" };

const openRoles = [
  { title: "Senior Aerospace Engineer — Orbital Assembly", dept: "Engineering", level: "Senior", location: "Orbital Shipyard Alpha / Remote" },
  { title: "Fusion Propulsion Systems Engineer", dept: "Engineering", level: "Senior", location: "Houston, TX" },
  { title: "Autonomous Systems Robotics Lead", dept: "Engineering", level: "Lead", location: "Houston, TX" },
  { title: "Mars Logistics Mission Planner", dept: "Operations", level: "Mid", location: "Houston, TX" },
  { title: "Deep-Space Communication Network Architect", dept: "Engineering", level: "Senior", location: "Silicon Valley, CA" },
  { title: "AI/ML Research Scientist — Space Applications", dept: "R&D", level: "Research", location: "Remote" },
  { title: "Materials Science Engineer — Extreme Environments", dept: "R&D", level: "Senior", location: "Houston, TX" },
  { title: "Chief of Staff — CEO Office", dept: "Operations", level: "Senior", location: "Houston, TX" },
  { title: "Investor Relations Associate", dept: "Finance", level: "Mid", location: "New York, NY" },
  { title: "Mission Safety & Redundancy Analyst", dept: "Engineering", level: "Mid", location: "Houston, TX" },
];

const disciplines = [
  { name: "Aerospace Engineering", desc: "Vessel structural design, orbital mechanics, re-entry systems, and assembly platform architecture." },
  { name: "Propulsion Systems", desc: "Fusion drive development, plasma confinement, magnetic nozzle engineering, and thermodynamics at extreme scales." },
  { name: "Robotics & Autonomy", desc: "Swarm intelligence, manipulation systems, SLAM navigation in GPS-denied environments, and AI-driven mission planning." },
  { name: "Materials Science", desc: "Novel alloys, regolith-based composites, radiation-shielding materials, and structural systems for vacuum and high-radiation environments." },
  { name: "Mission Operations", desc: "Logistics planning, manifest management, crew coordination, and real-time command of multi-body space operations." },
  { name: "Deep-Space Communication", desc: "Phased arrays, quantum relays, signal processing, and end-to-end architecture for interplanetary networks." },
];

export default function PageCareers() {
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
            Careers
          </motion.h1>
          <motion.p
            style={B}
            className="text-xl md:text-2xl leading-relaxed opacity-90"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.6, 1], delay: 0.2 }}
          >
            Build the future of interplanetary civilization.
          </motion.p>
        </motion.div>
      </section>

      {/* Disciplines Section */}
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
            Core Disciplines
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {disciplines.map((disc, idx) => (
              <motion.div
                key={idx}
                variants={scaleIn}
                style={{
                  padding: "2rem",
                  backgroundColor: PALETTE.surface,
                  border: `1px solid ${PALETTE.border}`,
                  borderRadius: "8px",
                }}
              >
                <h3
                  className="text-lg font-bold mb-3"
                  style={{ ...H, color: PALETTE.accent }}
                >
                  {disc.name}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ ...B, color: PALETTE.muted }}
                >
                  {disc.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Open Roles Section */}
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
            Open Positions
          </motion.h2>

          <div className="space-y-6">
            {openRoles.map((role, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                style={{
                  padding: "1.5rem",
                  backgroundColor: PALETTE.bg,
                  border: `1px solid ${PALETTE.border}`,
                  borderRadius: "8px",
                }}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between md:gap-6">
                  <div className="flex-1">
                    <h3
                      className="text-lg font-bold mb-2"
                      style={{ ...H, color: PALETTE.fg }}
                    >
                      {role.title}
                    </h3>
                    <div className="flex flex-wrap gap-3 text-xs">
                      <span
                        style={{
                          ...B,
                          padding: "0.25rem 0.75rem",
                          backgroundColor: PALETTE.surface,
                          borderRadius: "4px",
                          color: PALETTE.muted,
                        }}
                      >
                        {role.dept}
                      </span>
                      <span
                        style={{
                          ...B,
                          padding: "0.25rem 0.75rem",
                          backgroundColor: PALETTE.surface,
                          borderRadius: "4px",
                          color: PALETTE.muted,
                        }}
                      >
                        {role.level}
                      </span>
                      <span
                        style={{
                          ...B,
                          padding: "0.25rem 0.75rem",
                          backgroundColor: PALETTE.surface,
                          borderRadius: "4px",
                          color: PALETTE.muted,
                        }}
                      >
                        {role.location}
                      </span>
                    </div>
                  </div>
                </div>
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
            Ready to join Helios?
          </h2>
          <p style={B} className="text-lg mb-6 opacity-90">
            Send your resume and a brief note about why space matters to you.
          </p>
          <a
            href="mailto:careers@helios.space"
            className="inline-block px-8 py-3 rounded text-lg font-semibold"
            style={{
              backgroundColor: PALETTE.accent2,
              color: PALETTE.fg,
              transition: "opacity 0.3s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Apply Now
          </a>
        </motion.div>
      </section>
    </main>
  );
}