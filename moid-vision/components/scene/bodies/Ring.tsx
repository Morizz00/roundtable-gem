"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { fogGLSL } from "../shaders/noise";
import { FOG } from "../stations";

const vert = /* glsl */ `
varying vec2 vP;
varying vec3 vWorld;
void main(){
  vP = position.xy;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

const frag = /* glsl */ `
uniform float uInner;
uniform float uOuter;
uniform float uStrength;
varying vec2 vP;
varying vec3 vWorld;
${fogGLSL}
float h(float x){ return fract(sin(x * 91.7) * 43758.5); }
void main(){
  float r = length(vP);
  float t = (r - uInner) / (uOuter - uInner);
  if (t < 0.0 || t > 1.0) discard;
  // fine banding with a couple of gaps, soft at both edges
  float bands = 0.55 + 0.45 * sin(t * 90.0 + sin(t * 23.0) * 2.0);
  float grain = mix(0.7, 1.0, h(floor(t * 160.0)));
  float gap = smoothstep(0.0, 0.02, abs(t - 0.62)) * smoothstep(0.0, 0.012, abs(t - 0.28));
  float edge = smoothstep(0.0, 0.08, t) * (1.0 - smoothstep(0.82, 1.0, t));
  float a = bands * grain * gap * edge * uStrength;
  vec3 col = vec3(0.93, 0.88, 0.8) * a * fogFactor(vWorld);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

/** Thin planetary ring; the planet's depth hides the far half. */
export default function Ring({
  inner,
  outer,
  rotation = [0, 0, 0],
  strength = 0.32,
}: {
  inner: number;
  outer: number;
  rotation?: [number, number, number];
  strength?: number;
}) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vert,
        fragmentShader: frag,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        uniforms: {
          uInner: { value: inner },
          uOuter: { value: outer },
          uStrength: { value: strength },
          uFogNear: { value: FOG.near },
          uFogFar: { value: FOG.far },
        },
      }),
    [inner, outer, strength]
  );
  return (
    <mesh material={mat} rotation={rotation}>
      <ringGeometry args={[inner, outer, 160, 1]} />
    </mesh>
  );
}
