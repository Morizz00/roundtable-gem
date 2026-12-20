import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/animations";

const PALETTE = {
  bg: "#f8f9fb",
  surface: "#eef1f5",
  fg: "#0d1b2a",
  muted: "#4a6080",
  accent: "#1e3a5f",
  accent2: "#b8912f",
  border: "rgba(30,58,95,0.15)",
};
const H = { fontFamily: "'Libre Baskerville', serif" };
const B = { fontFamily: "'Source Sans 3', sans-serif" };

const releases = [
  {
    date: "March 12, 2050",
    title: "Helios Mars Gateway Construction Begins",
    summary:
      "First permanent crew departs Orbital Shipyard Alpha to commence structural assembly of the Mars Gateway habitat complex.",
  },
  {
    date: "September 4, 2045",
    title: "Orion-Class Fusion Drive Certified for Flight",
    summary:
      "Sustained ignition campaign concludes with Earth–Mars transit confirmed at 28 days under operational thrust profiles.",
  },
  {
    date: "June 18, 2040",
    title: "Lunar Base Gamma Declared Operational",
    summary:
      "Autonomous crawler fleet completes primary regolith works; surface installations enter continuous habitation mode.",
  },
  {
    date: "January 9, 2036",
    title: "Orbital Shipyard Alpha Truss Deployed",
    summary:
      "First modular shipyard truss commissioned in LEO following a 14-month robotic assembly validation campaign.",
  },
];

export default function PagePress() {
  return (
    <main style={{ backgroundColor: PALETTE.bg }}>
      <section
        style={{
          minHeight: "70vh",
          backgroundColor: PALETTE.accent,
          color: PALETTE.bg,
          ...B,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "8rem 1.5rem 4rem",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 style={H} className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Press
          </h1>
          <p style={{ ...B, opacity: 0.9 }} className="text-xl md:text-2xl leading-relaxed">
            News and announcements from Helios Interplanetary Systems.
          </p>
        </motion.div>
      </section>

      <section style={{ ...B, padding: "5rem 1.5rem", color: PALETTE.fg }}>
        <motion.div
          className="max-w-3xl mx-auto space-y-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={stagger}
        >
          {releases.map((item) => (
            <motion.article
              key={item.title}
              variants={fadeUp}
              style={{
                padding: "2rem",
                backgroundColor: PALETTE.surface,
                border: `1px solid ${PALETTE.border}`,
                borderRadius: "8px",
              }}
            >
              <p
                className="text-xs uppercase tracking-widest mb-2"
                style={{ ...B, color: PALETTE.accent2 }}
              >
                {item.date}
              </p>
              <h2 style={{ ...H, color: PALETTE.accent }} className="text-2xl font-bold mb-3">
                {item.title}
              </h2>
              <p style={{ ...B, color: PALETTE.muted }} className="text-sm leading-relaxed">
                {item.summary}
              </p>
            </motion.article>
          ))}

          <motion.p
            variants={fadeUp}
            style={{ ...B, color: PALETTE.muted }}
            className="text-sm text-center pt-4"
          >
            Media inquiries:{" "}
            <a href="mailto:press@helios.space" style={{ color: PALETTE.accent }}>
              press@helios.space
            </a>
          </motion.p>
        </motion.div>
      </section>
    </main>
  );
}
