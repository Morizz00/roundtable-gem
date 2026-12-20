import { motion } from "framer-motion";
import { fadeUp, stagger, scaleIn } from "../lib/animations";

const PALETTE = { bg: "#f8f9fb", surface: "#eef1f5", fg: "#0d1b2a", muted: "#4a6080", accent: "#1e3a5f", accent2: "#b8912f", border: "rgba(30,58,95,0.15)" };
const H = { fontFamily: "'Libre Baskerville', serif" };
const B = { fontFamily: "'Source Sans 3', sans-serif" };

const team = [
  { name: "Dr. Aris Thorne", title: "Chief Executive Officer", bg: "Aerospace Engineering, MIT. Former Director of Advanced Projects, NASA JPL. 22 years leading large-scale space systems programs." },
  { name: "Elara Vance", title: "Chief Architect", bg: "Structural Engineering & Industrial Design, ETH Zürich. Designed the modular truss systems used in Orbital Shipyard Alpha." },
  { name: "Kenji Tanaka", title: "Chief Technology Officer", bg: "Nuclear Physics, Caltech. Led the Orion-Class fusion drive development program from ignition test through operational certification." },
  { name: "Anya Sharma", title: "Chief Operating Officer", bg: "Operations Research, Stanford. Built Helios's cross-planetary logistics architecture and oversaw commissioning of Lunar Base Gamma." },
  { name: "Dr. Lena Petrova", title: "Head of Propulsion R&D", bg: "Plasma Physics, Moscow Institute of Physics and Technology. 18 patents in magnetically confined fusion propulsion." },
  { name: "Marcus Webb", title: "Chief Financial Officer", bg: "Finance & Economics, Wharton. Structured Series B–D rounds totaling $14.7B. Former Managing Director, Goldman Sachs Space & Defense." },
];

const milestones = [
  { label: "Series A Closed", date: "Q3 2031", value: "$2.4B" },
  { label: "Series B Closed", date: "Q1 2034", value: "$5.1B" },
  { label: "Series C Closed", date: "Q2 2037", value: "$9.8B" },
  { label: "Series D Closed", date: "Q4 2042", value: "$14.7B" },
  { label: "Revenue Run Rate", date: "FY 2048", value: "$4.2B" },
  { label: "Projected Revenue", date: "FY 2055", value: "$38B" },
];

export default function PageInvestors() {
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
            Investors
          </motion.h1>
          <motion.p
            style={B}
            className="text-xl md:text-2xl leading-relaxed opacity-90"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.6, 1], delay: 0.2 }}
          >
            Investment thesis and team.
          </motion.p>
        </motion.div>
      </section>

      {/* Team Section */}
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
            Leadership
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12">
            {team.map((member, idx) => (
              <motion.div key={idx} variants={fadeUp}>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ ...H, color: PALETTE.accent }}
                >
                  {member.name}
                </h3>
                <p
                  className="text-sm font-semibold mb-3"
                  style={{ ...B, color: PALETTE.accent2 }}
                >
                  {member.title}
                </p>
                <p
                  className="text-sm leading-relaxed"
                  style={{ ...B, color: PALETTE.muted }}
                >
                  {member.bg}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Milestones Section */}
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
            Funding & Growth
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {milestones.map((milestone, idx) => (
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
                <p
                  className="text-xs uppercase tracking-widest mb-2"
                  style={{ ...B, color: PALETTE.muted }}
                >
                  {milestone.date}
                </p>
                <h3
                  className="text-2xl font-bold mb-2"
                  style={{ ...H, color: PALETTE.accent }}
                >
                  {milestone.value}
                </h3>
                <p
                  className="text-sm"
                  style={{ ...B, color: PALETTE.muted }}
                >
                  {milestone.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </main>
  );
}