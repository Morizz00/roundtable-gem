"use client";

import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";

/** Bloom only catches genuine highlights (star cores, the photon ring), not lit rock. */
export default function Effects() {
  return (
    <EffectComposer multisampling={4}>
      <Bloom mipmapBlur luminanceThreshold={0.85} luminanceSmoothing={0.2} intensity={0.38} radius={0.55} />
      <Vignette offset={0.28} darkness={0.8} />
    </EffectComposer>
  );
}
