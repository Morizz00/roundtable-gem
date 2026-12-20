"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { flareTexture, glowTexture } from "../textures";

/** Sun / star flare: soft glow + thin cross rays, additive sprites. */
export default function Flare({
  position,
  size = 3,
  rays = true,
  intensity = 1,
}: {
  position: [number, number, number];
  size?: number;
  rays?: boolean;
  intensity?: number;
}) {
  const [glowMat, rayMat] = useMemo(
    () => [
      new THREE.SpriteMaterial({
        map: glowTexture(),
        color: new THREE.Color(1.6, 1.45, 1.2).multiplyScalar(intensity),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: true,
        depthTest: false,
      }),
      new THREE.SpriteMaterial({
        map: flareTexture(),
        color: new THREE.Color(1.4, 1.3, 1.1).multiplyScalar(intensity),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: true,
        depthTest: false,
      }),
    ],
    [intensity]
  );

  return (
    <group position={position}>
      <sprite material={glowMat} scale={[size, size, 1]} />
      {rays && <sprite material={rayMat} scale={[size * 1.7, size * 1.7, 1]} />}
    </group>
  );
}
