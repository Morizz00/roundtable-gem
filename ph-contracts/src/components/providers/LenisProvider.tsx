import React from "react";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

interface LenisProviderProps {
  children: React.ReactNode;
}

/** Wraps the whole app in a global (root-mode) Lenis smooth-scroll instance. */
const LenisProvider: React.FC<LenisProviderProps> = ({ children }) => {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.2, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
};

export default LenisProvider;
