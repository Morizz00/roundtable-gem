import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/animations";
import { getTechnologyBySlug } from "../data/technologies";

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

export default function PageTechnologyDetail() {
  const { slug } = useParams<{ slug: string }>();
  const tech = slug ? getTechnologyBySlug(slug) : undefined;

  if (!tech) {
    return <Navigate to="/technologies" replace />;
  }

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
          <p
            className="text-xs uppercase tracking-widest mb-4"
            style={{ ...B, color: PALETTE.accent2 }}
          >
            {tech.category}
          </p>
          <h1 style={H} className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            {tech.title}
          </h1>
          <p style={{ ...B, opacity: 0.9 }} className="text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            {tech.description}
          </p>
        </motion.div>
      </section>

      <section style={{ ...B, padding: "4rem 1.5rem", color: PALETTE.fg }}>
        <motion.div
          className="max-w-5xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={stagger}
        >
          {tech.img && (
            <motion.img
              variants={fadeUp}
              src={tech.img}
              alt={tech.title}
              className="w-full h-64 md:h-96 object-cover rounded-lg mb-10"
              loading="lazy"
            />
          )}
          <motion.p
            variants={fadeUp}
            style={{ ...B, color: PALETTE.muted }}
            className="text-base md:text-lg leading-relaxed mb-12 max-w-3xl"
          >
            {tech.longDescription}
          </motion.p>

          <motion.h2 variants={fadeUp} style={H} className="text-2xl font-bold mb-6">
            Key Specifications
          </motion.h2>
          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            {tech.specs.map((spec) => (
              <motion.div
                key={spec.label}
                variants={fadeUp}
                style={{
                  padding: "1.5rem",
                  backgroundColor: PALETTE.surface,
                  border: `1px solid ${PALETTE.border}`,
                  borderRadius: "8px",
                }}
              >
                <p
                  className="text-xs uppercase tracking-widest mb-1"
                  style={{ ...B, color: PALETTE.muted }}
                >
                  {spec.label}
                </p>
                <p style={{ ...H, color: PALETTE.fg }} className="text-xl font-bold">
                  {spec.value}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeUp}>
            <Link
              to="/technologies"
              className="inline-block px-5 py-2.5 rounded text-sm font-semibold"
              style={{ backgroundColor: PALETTE.accent, color: PALETTE.bg }}
            >
              ← All Technologies
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}
