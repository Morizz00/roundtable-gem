import React from "react";
import { motion } from "framer-motion";

interface AuroraProps {
  colors?: [string, string, string];
  /** 0-1, how visible the aurora glow is against the base layer. */
  intensity?: number;
  className?: string;
}

/** Ambient animated gradient-blur background. Pure CSS, no three.js/WebGL. */
const Aurora: React.FC<AuroraProps> = ({
  colors = ["#c9a96e", "#8b7355", "#0a0807"],
  intensity = 0.4,
  className,
}) => {
  const opacity = Math.max(0, Math.min(1, intensity));
  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className ?? ""}`}
      aria-hidden="true"
    >
      <motion.div
        className="absolute -inset-1/4 blur-3xl"
        style={{
          background: `radial-gradient(circle at 20% 30%, ${colors[0]}, transparent 60%), radial-gradient(circle at 80% 70%, ${colors[1]}, transparent 60%)`,
          opacity,
        }}
        animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        className="absolute inset-0"
        style={{ background: colors[2], opacity: 1 - opacity * 0.6, mixBlendMode: "multiply" }}
      />
    </div>
  );
};

export default Aurora;
