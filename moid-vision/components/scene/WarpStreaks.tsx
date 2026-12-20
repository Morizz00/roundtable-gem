"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { rng } from "./rock";
import { warp } from "@/lib/interact";

const FAR = 150;

/**
 * Lightspeed streaks: a tube of thin lines around the flight axis that only
 * exists while the camera is jumping between stations. Lines stream toward
 * the viewer and lengthen with warp; heads are bright, tails fade to nothing.
 */
export default function WarpStreaks({ count = 700 }: { count?: number }) {
  const ref = useRef<THREE.LineSegments>(null);
  const r = useMemo(() => rng(77), []);

  const lanes = useMemo(
    () =>
      Array.from({ length: count }, () => {
        const a = r() * Math.PI * 2;
        const rad = 1.6 + Math.pow(r(), 0.7) * 16;
        return { x: Math.cos(a) * rad, y: Math.sin(a) * rad * 0.75, z: -r() * FAR, k: 0.5 + r() * 0.9 };
      }),
    [count, r]
  );

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 6), 3));
    const col = new Float32Array(count * 6);
    for (let i = 0; i < count; i++) {
      const b = 0.55 + ((i * 7919) % 100) / 220;
      col.set([b, b * 0.97, b * 0.9, 0, 0, 0], i * 6); // head lit, tail black (additive → invisible)
    }
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  }, [count]);

  const mat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: false,
      }),
    []
  );

  useFrame((state, dt) => {
    const w = warp.value;
    const line = ref.current;
    if (!line) return;
    line.visible = w > 0.01;
    if (!line.visible) return;
    line.position.copy(state.camera.position);
    mat.opacity = Math.min(1, w * 1.3) * 0.75;

    const step = Math.min(dt, 0.05) * (40 + w * 260);
    const len = 0.4 + w * w * 26;
    const pos = geo.attributes.position as THREE.BufferAttribute;
    lanes.forEach((l, i) => {
      l.z += step * l.k;
      if (l.z > -0.5) {
        l.z -= FAR;
        const a = r() * Math.PI * 2;
        const rad = 1.6 + Math.pow(r(), 0.7) * 16;
        l.x = Math.cos(a) * rad;
        l.y = Math.sin(a) * rad * 0.75;
      }
      pos.setXYZ(i * 2, l.x, l.y, l.z);
      pos.setXYZ(i * 2 + 1, l.x, l.y, l.z - len * l.k);
    });
    pos.needsUpdate = true;
  });

  return <lineSegments ref={ref} geometry={geo} material={mat} frustumCulled={false} renderOrder={-1} />;
}
