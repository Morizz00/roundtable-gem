import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { mediaByRole } from "../data/media";
import { fadeUp, stagger, PARALLAX } from "../lib/animations";

const Hero: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", `${PARALLAX.bgRate * 100}%`]);
  const midY = useTransform(scrollYProgress, [0, 1], ["0%", `${PARALLAX.midRate * 100}%`]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.3]);

  useEffect(() => {
    const id = "helios-fonts";
    if (!document.getElementById(id)) {
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;600;700&family=Source+Sans+3:wght@400;600;700&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  const heroSrc =
    mediaByRole.hero?.plate_src ||
    mediaByRole.hero?.src ||
    "https://images.pexels.com/photos/12491599/pexels-photo-12491599.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

  const cutoutSrc = mediaByRole.hero?.cutout_src;

  return (
    <section
      ref={ref}
      className="relative w-full"
      style={{
        minHeight: "100vh",
        backgroundColor: "#0d1b2a",
        fontFamily: "'Source Sans 3', sans-serif",
      }}
    >
      {/* Background media layer — overflow hidden lives HERE, not on the outer section */}
      <div
        className="absolute inset-0 z-0"
        style={{ overflow: "hidden" }}
        aria-hidden="true"
      >
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            height: "115%",
            y: bgY,
          }}
        >
          <img
            src={heroSrc}
            alt=""
            className="w-full h-full object-cover"
            style={{ filter: "brightness(0.55) contrast(1.05)" }}
            loading="eager"
          />
        </motion.div>

        {cutoutSrc && (
          <motion.div
            style={{
              position: "absolute",
              inset: 0,
              height: "110%",
              y: midY,
              mixBlendMode: "screen",
              opacity: 0.5,
            }}
          >
            <img
              src={cutoutSrc}
              alt=""
              className="w-full h-full object-cover"
              loading="eager"
            />
          </motion.div>
        )}
      </div>

      {/* Content overlay */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10,
          opacity: contentOpacity,
        }}
      >
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="text-center px-6 max-w-4xl"
        >
          <motion.h1
            variants={fadeUp}
            style={{
              fontFamily: "'Libre Baskerville', serif",
              fontSize: "clamp(2.5rem, 8vw, 5rem)",
              fontWeight: 700,
              color: "#f8f9fb",
              lineHeight: 1.2,
              marginBottom: "1.5rem",
            }}
          >
            Build the Future
          </motion.h1>
          <motion.p
            variants={fadeUp}
            style={{
              fontFamily: "'Source Sans 3', sans-serif",
              fontSize: "clamp(1rem, 3vw, 1.75rem)",
              color: "rgba(248, 249, 251, 0.85)",
              lineHeight: 1.5,
              marginBottom: "2rem",
            }}
          >
            Helios is building the infrastructure for multi-planetary civilization.
          </motion.p>
          <motion.div variants={fadeUp}>
            <Link
              to="/technologies"
              className="inline-block px-8 py-4 rounded text-lg font-semibold"
              style={{
                backgroundColor: "#b8912f",
                color: "#0d1b2a",
                transition: "opacity 0.3s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Explore Our Work
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 15,
        }}
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={32} color="#f8f9fb" strokeWidth={1.5} />
      </motion.div>
    </section>
  );
};