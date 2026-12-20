import React from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/animations";
import { Link } from "react-router-dom";
import { mediaByRole } from "../data/media";
import { ArrowRight } from "lucide-react";

const InvestorCTA: React.FC = () => {
  const bg = mediaByRole.hero?.src;

  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: "#0d1b2a" }}
    >
      <div className="absolute inset-0 overflow-hidden">
        {bg && (
          <img
            src={bg}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,27,42,0.72) 0%, rgba(13,27,42,0.88) 60%, rgba(13,27,42,0.95) 100%)",
          }}
        />
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="relative z-10 max-w-7xl mx-auto px-6 py-28 md:py-40"
      >
        <div className="grid md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8">
            <motion.div variants={fadeUp} className="mb-8">
              <span
                className="inline-flex items-center gap-2 px-3 py-1.5 text-xs tracking-[0.28em] uppercase"
                style={{
                  border: "1px solid rgba(184,145,47,0.4)",
                  color: "#b8912f",
                  fontFamily: "'Source Sans 3', sans-serif",
                }}
              >
                <span
                  className="w-1.5 h-1.5"
                  style={{ backgroundColor: "#b8912f" }}
                />
                Investor Relations
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="text-4xl md:text-6xl lg:text-7xl leading-[1.02] mb-8"
              style={{
                fontFamily: "'Libre Baskerville', serif",
                color: "#f8f9fb",
              }}
            >
              Underwrite the infrastructure of the next civilization.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl max-w-2xl mb-12 leading-relaxed"
              style={{
                color: "rgba(248,249,251,0.75)",
                fontFamily: "'Source Sans 3', sans-serif",
              }}
            >
              Helios Interplanetary Systems is closing its Series D. The proceeds fund a projected multi-trillion dollar market in orbital, lunar, and Martian infrastructure — with first-mover positions across every layer of the stack.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                to="/investors"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm tracking-[0.14em] uppercase transition-opacity hover:opacity-80"
                style={{
                  backgroundColor: "#b8912f",
                  color: "#0d1b2a",
                  borderRadius: "4px",
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontWeight: 600,
                }}
              >
                Download Investor Deck
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="mailto:investors@helios-interplanetary.com"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm tracking-[0.14em] uppercase transition-colors"
                style={{
                  border: "1px solid rgba(248,249,251,0.3)",
                  color: "#f8f9fb",
                  borderRadius: "4px",
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontWeight: 600,
                }}
              >
                Contact Investor Relations
              </a>
            </motion.div>
          </div>

          <motion.div
            variants={fadeUp}
            className="md:col-span-4 md:pl-8"
            style={{ borderLeft: "1px solid rgba(184,145,47,0.25)" }}
          >
            <div className="space-y-8 pl-6 md:pl-0">
              <div>
                <div
                  className="text-5xl md:text-6xl mb-2"
                  style={{
                    fontFamily: "'Libre Baskerville', serif",
                    color: "#b8912f",
                  }}
                >
                  $2.4T
                </div>
                <div
                  className="text-xs uppercase tracking-[0.24em]"
                  style={{
                    color: "rgba(248,249,251,0.55)",
                    fontFamily: "'Source Sans 3', sans-serif",
                  }}
                >
                  Projected 2045 TAM
                </div>
              </div>
              <div>
                <div
                  className="text-5xl md:text-6xl mb-2"
                  style={{
                    fontFamily: "'Libre Baskerville', serif",
                    color: "#f8f9fb",
                  }}
                >
                  47
                </div>
                <div
                  className="text-xs uppercase tracking-[0.24em]"
                  style={{
                    color: "rgba(248,249,251,0.55)",
                    fontFamily: "'Source Sans 3', sans-serif",
                  }}
                >
                  Patents Granted
                </div>
              </div>
              <div>
                <div
                  className="text-5xl md:text-6xl mb-2"
                  style={{
                    fontFamily: "'Libre Baskerville', serif",
                    color: "#f8f9fb",
                  }}
                >
                  12
                </div>
                <div
                  className="text-xs uppercase tracking-[0.24em]"
                  style={{
                    color: "rgba(248,249,251,0.55)",
                    fontFamily: "'Source Sans 3', sans-serif",
                  }}
                >
                  Agency Partners
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default InvestorCTA;