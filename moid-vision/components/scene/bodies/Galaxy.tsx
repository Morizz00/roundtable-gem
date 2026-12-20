"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { rng } from "../rock";
import { glowTexture } from "../textures";

/** A slow spiral galaxy built from points: three arms, a warm core, a faint disc. */
export default function Galaxy({ count = 6000, radius = 5.5 }: { count?: number; radius?: number }) {
  const ref = useRef<THREE.Group>(null);

  const geo = useMemo(() => {
    const r = rng(2025);
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const warm = new THREE.Color("#ffe6bd"), cool = new THREE.Color("#b9c4d8");
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const arm = i % 3;
      const d = Math.pow(r(), 0.62);
      const rad = d * radius;
      const ang = (arm / 3) * Math.PI * 2 + d * 5.2 + (r() - 0.5) * (0.9 - d * 0.5);
      const spread = (r() + r() + r() - 1.5) * (0.35 + d * 0.55);
      pos[i * 3] = Math.cos(ang) * rad + spread * 0.3;
      pos[i * 3 + 1] = (r() - 0.5) * (0.5 - d * 0.35);
      pos[i * 3 + 2] = Math.sin(ang) * rad + spread * 0.3;
      c.copy(warm).lerp(cool, Math.min(1, d * 1.1)).multiplyScalar(0.35 + r() * 0.65);
      col.set([c.r, c.g, c.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  }, [count, radius]);

  const mat = useMemo(
    () =>
      new THREE.PointsMaterial({
        size: 0.05,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      }),
    []
  );
  const core = useMemo(
    () =>
      new THREE.SpriteMaterial({
        map: glowTexture(),
        color: new THREE.Color(1.0, 0.9, 0.72),
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.04;
  });

  return (
    <group rotation={[0.95, 0, 0.35]}>
      <group ref={ref}>
        <points geometry={geo} material={mat} />
      </group>
      <sprite material={core} scale={[2.4, 2.4, 1]} />
    </group>
  );
}
