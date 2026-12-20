"use client";

import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { vnoise } from "../rock";

/**
 * The finale: dusk over a mountain range and a still lake. Restored from the
 * first deployed version. Three ridge layers come from a baked height texture;
 * the water mirrors the scene with ripples and carries the sun's streak.
 */
const SUN = new THREE.Vector2(6.4, -1.95);
const WATER = -4.1;
const W = 96;
const RANGE = 7;

const frag = /* glsl */ `
uniform float uTime;
uniform float uFade;
uniform vec2 uSun;
uniform float uWater;
uniform sampler2D uRidge;
uniform float uW;
uniform float uRange;
varying vec2 vP;

float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vnoise2(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = hash12(i), b = hash12(i + vec2(1.0, 0.0)), c = hash12(i + vec2(0.0, 1.0)), d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

vec3 sky(vec2 p){
  float above = p.y - uWater;
  vec3 col = vec3(0.012, 0.012, 0.014);
  col += vec3(0.36, 0.27, 0.18) * exp(-above * 0.42) * 0.55;
  float d = length(p - uSun);
  col += vec3(1.0, 0.82, 0.58) * exp(-d * 0.55) * 0.45;
  col += vec3(1.0, 0.92, 0.78) * exp(-d * 2.6) * 1.2;
  col += vec3(1.0) * smoothstep(0.42, 0.12, d) * 3.0;
  vec2 q = abs(p - uSun);
  col += vec3(1.0, 0.92, 0.8) * (exp(-q.y * 26.0) * exp(-q.x * 0.22) + exp(-q.x * 26.0) * exp(-q.y * 1.3)) * 0.8;
  vec2 g = floor(p * 5.0);
  float h = hash12(g);
  vec2 f = fract(p * 5.0) - 0.5;
  float star = step(0.985, h) * smoothstep(0.08, 0.0, length(f)) * smoothstep(1.0, 6.0, above);
  col += vec3(star) * (0.5 + 0.5 * sin(uTime * 1.7 + h * 40.0));
  return col;
}

vec3 scene(vec2 p){
  vec3 r = texture2D(uRidge, vec2(p.x / uW + 0.5, 0.5)).rgb * uRange + uWater;
  float sunDist = abs(p.x - uSun.x);
  float tex = vnoise2(p * vec2(1.4, 4.0)) * 0.6 + vnoise2(p * vec2(4.0, 11.0)) * 0.4;
  // nearest layer first
  if (p.y < r.b) {
    float depth = r.b - p.y;
    vec3 c = vec3(0.92, 0.84, 0.74) * 0.006 * (0.7 + 0.6 * tex) * exp(-depth * 0.4);
    return c + vec3(1.0, 0.86, 0.66) * exp(-depth * 26.0) * exp(-sunDist * 0.22) * 0.35;
  }
  if (p.y < r.g) {
    float depth = r.g - p.y;
    vec3 c = vec3(0.92, 0.84, 0.74) * 0.016 * (0.7 + 0.6 * tex) * exp(-depth * 0.4);
    return c + vec3(1.0, 0.86, 0.66) * exp(-depth * 24.0) * exp(-sunDist * 0.2) * 0.5;
  }
  if (p.y < r.r) {
    float depth = r.r - p.y;
    vec3 c = vec3(0.92, 0.84, 0.74) * 0.034 * (0.7 + 0.6 * tex) * exp(-depth * 0.35);
    return c + vec3(1.0, 0.86, 0.66) * exp(-depth * 22.0) * exp(-sunDist * 0.18) * 0.65;
  }
  return sky(p);
}

void main(){
  vec2 p = vP;
  vec3 col;
  if (p.y >= uWater){
    col = scene(p);
  } else {
    float depth = uWater - p.y;
    float ripple = sin(p.y * 9.0 - uTime * 0.6 + sin(p.x * 0.7) * 2.0) * 0.6 + sin(p.y * 23.0 + p.x * 0.4 + uTime) * 0.4;
    vec2 rp = vec2(p.x + ripple * 0.06 * depth, 2.0 * uWater - p.y);
    col = scene(rp) * 0.38 * exp(-depth * 0.18);
    float w = abs(p.x - uSun.x);
    float bands = smoothstep(0.1, 0.9, sin(p.y * 46.0 + ripple * 5.0 + uTime * 1.2) * 0.5 + 0.5);
    col += vec3(1.0, 0.86, 0.64) * exp(-w * (1.3 + depth * 0.35)) * exp(-depth * 0.12) * bands * 1.15;
    col += vec3(1.0, 0.9, 0.75) * exp(-w * 9.0) * exp(-depth * 0.9) * 0.9;
    col += vec3(1.0, 0.88, 0.7) * exp(-depth * 40.0) * exp(-w * 0.25) * 0.6;
  }
  float edge = smoothstep(uW * 0.5, uW * 0.32, abs(p.x)) * smoothstep(22.0, 15.0, abs(p.y));
  gl_FragColor = vec4(col * edge, uFade);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const vert = /* glsl */ `
varying vec2 vP;
void main(){
  vP = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

/** ridge heights for three layers (far → near), baked into R, G, B of a 2048×1 texture */
function ridgeTexture() {
  const N = 2048;
  const data = new Uint8Array(N * 4);
  const ridged = (x: number, y: number, f: number) => {
    let s = 0, a = 1, fr = f;
    for (let k = 0; k < 6; k++) {
      const v = 1 - Math.abs(vnoise(x * fr, y + 3.1 * k, 0.5));
      s += v * v * a;
      a *= 0.48;
      fr *= 2.1;
    }
    return s;
  };
  // keep the sun gap open
  const gap = (x: number) => 1 - 0.88 * Math.exp(-Math.pow((x - SUN.x) / 6.5, 2));
  for (let i = 0; i < N; i++) {
    const x = (i / (N - 1) - 0.5) * W;
    for (let o = 0; o < 3; o++) {
      const t = o / 2;
      const base = 1.9 - 1.75 * t;
      const scale = 2.6 + (2.2 - 2.6) * t;
      const v = base + ridged(x, 11 + 7 * o, 0.07 + (0.12 - 0.07) * t) * scale * gap(x) * (1 - 0.25 * t);
      data[i * 4 + o] = Math.max(0, Math.min(255, (v / 7) * 255));
    }
    data[i * 4 + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, N, 1, THREE.RGBAFormat);
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

export default function Horizon({
  position,
  fade,
}: {
  position: [number, number, number];
  fade: { current: number };
}) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vert,
        fragmentShader: frag,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uFade: { value: 0 },
          uSun: { value: SUN.clone() },
          uWater: { value: WATER },
          uRidge: { value: ridgeTexture() },
          uW: { value: W },
          uRange: { value: RANGE },
        },
      }),
    []
  );

  useFrame((s) => {
    mat.uniforms.uTime.value = s.clock.elapsedTime;
    mat.uniforms.uFade.value = fade.current;
  });

  return (
    <mesh position={position} material={mat}>
      <planeGeometry args={[96, 46, 1, 1]} />
    </mesh>
  );
}
