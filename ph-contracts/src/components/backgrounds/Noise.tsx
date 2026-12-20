import React, { useId } from "react";

interface NoiseProps {
  opacity?: number;
  className?: string;
}

/** Low-opacity film-grain texture overlay via an SVG feTurbulence filter. No three.js/WebGL. */
const Noise: React.FC<NoiseProps> = ({ opacity = 0.05, className }) => {
  const filterId = useId().replace(/:/g, "");
  return (
    <div
      className={`absolute inset-0 pointer-events-none mix-blend-overlay ${className ?? ""}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <svg width="100%" height="100%">
        <filter id={filterId}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${filterId})`} />
      </svg>
    </div>
  );
};

export default Noise;
