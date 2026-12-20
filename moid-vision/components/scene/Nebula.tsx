"use client";

import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { vnoise } from "./rock";

/** Faint grey dust clouds behind the hero constellation, baked once to a texture. */
function bakeNebula() {
  const w = 320, h = 200;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  const img = g.createImageData(w, h);
  const fbm = (x: number, y: number, z: number, o: number) => {
    let a = 0.5, s = 0;
    for (let i = 0; i < o; i++) {
      s += a * vnoise(x, y, z);
      x *= 2.03; y *= 2.03; z += 1.7;
      a *= 0.5;
    }
    return s;
  };
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const px = (i / w - 0.5) * 3.2;
      const py = (0.5 - j / h) * 2.0;
      const band = Math.exp(-Math.pow((py - px * 0.58) / 0.42, 2));
      const n = fbm(px * 1.6, py * 1.6, 0.3, 5);
      const n2 = fbm(px * 4.5 + 7, py * 4.5, 1, 3);
      const cloud = Math.max(0, Math.min(1, (n + 0.15) / 0.85)) * (0.6 + 0.4 * n2);
      const dark = Math.max(0, Math.min(1, (fbm(px * 3 - 3, py * 3, 2, 4) - 0.05) / 0.3));
      const edge = Math.min(1, (0.5 - Math.abs(i / w - 0.5)) * 5) * Math.min(1, (0.5 - Math.abs(j / h - 0.5)) * 5);
      const a = band * cloud * (1 - 0.7 * dark) * edge;
      const k = (j * w + i) * 4;
      img.data[k] = 216 * a;
      img.data[k + 1] = 209 * a;
      img.data[k + 2] = 199 * a;
      img.data[k + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function Nebula({ fade }: { fade: { current: number } }) {
  const mat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: bakeNebula(),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: false,
        opacity: 0.4,
      }),
    []
  );
  useFrame(() => {
    mat.opacity = 0.4 * fade.current;
  });
  return (
    <mesh material={mat} position={[0, 0, -150]}>
      <planeGeometry args={[320, 200]} />
    </mesh>
  );
}
