import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/animations";
import { technologies } from "../data/technologies";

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

export default function PageTechnologies() {
  return (
    <main style={{ backgroundColor: PALETTE.bg }}>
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
            Technologies
          </motion.h1>
          <motion.p
            style={B}
            className="text-xl md:text-2xl leading-relaxed opacity-90"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.6, 1], delay: 0.2 }}
          >
            The platforms enabling multi-planetary civilization.
          </motion.p>
        </motion.div>
      </section>

      <section
        style={{
          backgroundColor: PALETTE.bg,
          color: PALETTE.fg,
          ...B,
          padding: "6rem 1.5rem",
        }}
      >
        <motion.div
          className="max-w-6xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <div className="grid md:grid-cols-2 gap-12">
            {technologies.map((tech) => (
              <motion.div
                key={tech.id}
                variants={fadeUp}
                style={{
                  padding: "2rem",
                  backgroundColor: PALETTE.surface,
                  border: `1px solid ${PALETTE.border}`,
                  borderRadius: "8px",
                  overflow: "hidden",
                }}
              >
                {tech.img && (
                  <img
                    src={tech.img}
                    alt={tech.title}
                    className="w-full h-48 object-cover rounded mb-4"
                    loading="lazy"
                  />
                )}
                <p
                  className="text-xs uppercase tracking-widest mb-2"
                  style={{ ...B, color: PALETTE.accent2 }}
                >
                  {tech.category}
                </p>
                <h3
                  className="text-2xl font-bold mb-3"
                  style={{ ...H, color: PALETTE.accent }}
                >
                  {tech.title}
                </h3>
                <p
                  className="text-sm leading-relaxed mb-4"
                  style={{ ...B, color: PALETTE.muted }}
                >
                  {tech.description}
                </p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {tech.specs.map((spec) => (
                    <div key={spec.label}>
                      <p
                        className="text-xs uppercase tracking-widest mb-1"
                        style={{ ...B, color: PALETTE.muted }}
                      >
                        {spec.label}
                      </p>
                      <p
                        className="text-lg font-bold"
                        style={{ ...H, color: PALETTE.fg }}
                      >
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>
                <Link
                  to={`/technology/${tech.slug}`}
                  className="inline-block px-4 py-2 rounded text-sm font-semibold"
                  style={{
                    backgroundColor: PALETTE.accent,
                    color: PALETTE.bg,
                    transition: "opacity 0.3s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  Learn More
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </main>
  );
}
