"use client";

import { useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { GAP, STATIONS } from "./stations";
import { rng } from "./rock";

const vert = /* glsl */ `
attribute float aSize;
attribute float aBright;
attribute float aPhase;
uniform float uTime;
uniform float uPR;
varying float vB;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float d = -mv.z;
  gl_PointSize = clamp(aSize * uPR * (140.0 / d), 0.6 * uPR, 5.5 * uPR);
  float tw = 0.72 + 0.28 * sin(uTime * (0.6 + aPhase * 1.4) + aPhase * 50.0);
  // stars that come very close fade instead of becoming blobs
  vB = aBright * tw * smoothstep(2.0, 12.0, d);
  gl_Position = projectionMatrix * mv;
}
`;

const frag = /* glsl */ `
varying float vB;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  float core = smoothstep(0.5, 0.0, r);
  float a = pow(core, 2.2) * vB;
  gl_FragColor = vec4(vec3(1.0, 0.97, 0.92) * a, 1.0);
}
`;

/**
 * Stars + a diagonal "milky" dust band, laid along the whole flight path so
 * travelling between stations gives real parallax.
 */
export default function Starfield({ count = 7000, dust = 6000 }: { count?: number; dust?: number }) {
  const { gl } = useThree();
  const zEnd = -(STATIONS.length - 1) * GAP - 80;

  const geo = useMemo(() => {
    const r = rng(1234);
    const total = count + dust;
    const pos = new Float32Array(total * 3);
    const size = new Float32Array(total);
    const bright = new Float32Array(total);
    const phase = new Float32Array(total);
    let i = 0;
    while (i < count) {
      const x = (r() - 0.5) * 320;
      const y = (r() - 0.5) * 220;
      if (Math.hypot(x, y * 1.3) < 14) continue; // keep the flight corridor clear
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = 60 + r() * (zEnd - 60);
      const mag = Math.pow(r(), 5);
      size[i] = 1.4 + mag * 9;
      bright[i] = 0.25 + mag * 1.6;
      phase[i] = r();
      i++;
    }
    // dust band: dense, faint, tilted
    for (let k = 0; k < dust; k++, i++) {
      const along = (r() - 0.5) * 260;
      const g = (r() + r() + r() - 1.5) * 16; // ~gaussian
      const z = -40 - Math.pow(r(), 1.2) * (-zEnd - 40);
      pos[i * 3] = along * 0.82 - g * 0.5;
      pos[i * 3 + 1] = along * 0.48 + g;
      pos[i * 3 + 2] = z;
      size[i] = 0.8 + Math.pow(r(), 6) * 6;
      bright[i] = 0.1 + Math.pow(r(), 3) * 0.9;
      phase[i] = r();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    g.setAttribute("aBright", new THREE.BufferAttribute(bright, 1));
    g.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
    return g;
  }, [count, dust, zEnd]);

  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vert,
        fragmentShader: frag,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uTime: { value: 0 }, uPR: { value: Math.min(gl.getPixelRatio(), 2) } },
      }),
    [gl]
  );

  useFrame((state) => {
    mat.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return <points geometry={geo} material={mat} frustumCulled={false} />;
}
