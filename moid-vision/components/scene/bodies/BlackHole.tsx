"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard } from "@react-three/drei";
import * as THREE from "three";
import { fogGLSL } from "../shaders/noise";
import { FOG } from "../stations";
import { rng, rockGeometry } from "../rock";
import Orbit from "./Orbit";

const diskVert = /* glsl */ `
varying vec2 vP;
varying vec3 vWorld;
void main(){
  vP = position.xy;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

const diskFrag = /* glsl */ `
uniform float uTime;
uniform float uInner;
uniform float uOuter;
varying vec2 vP;
varying vec3 vWorld;
${fogGLSL}
void main(){
  float r = length(vP);
  float t = clamp((r - uInner) / (uOuter - uInner), 0.0, 1.0);
  float a = atan(vP.y, vP.x);
  float swirl = a + uTime * 0.35 / max(r, 0.4) + log(r) * 2.2;
  float streak = sin(swirl * 3.0 + r * 8.0) * 0.5 + sin(swirl * 7.0 - r * 13.0 + 1.3) * 0.3 + sin(swirl * 13.0 + r * 21.0) * 0.2;
  float bands = 1.0;
  float inten = pow(1.0 - t, 2.4) * smoothstep(0.0, 0.04, t) * (0.55 + 0.45 * (streak * 0.5 + 0.5)) * bands * 0.5;
  vec3 col = mix(vec3(1.0, 0.86, 0.66), vec3(1.0, 0.97, 0.92), pow(1.0 - t, 6.0)) * inten * 1.05;
  col *= fogFactor(vWorld);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const ringVert = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorld;
void main(){
  vUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

const ringFrag = /* glsl */ `
uniform float uR;      // photon ring radius in uv units (0..0.5)
uniform float uTime;
varying vec2 vUv;
varying vec3 vWorld;
${fogGLSL}
void main(){
  vec2 p = vUv - 0.5;
  float d = length(p);
  float e1 = (d - uR) / 0.006;
  float e2 = (d - uR) / 0.02;
  float e3 = (d - uR * 1.22) / 0.018;
  float ring = exp(-e1 * e1) * 0.95;
  float inner = exp(-e2 * e2) * 0.4;
  float halo = smoothstep(uR, uR + 0.004, d) * exp(-(d - uR) * 16.0) * 0.3;
  // lensed arc: the far side of the disk bent over the top
  float ang = atan(p.y, p.x);
  float arc = exp(-e3 * e3) * smoothstep(-0.2, 0.9, sin(ang)) * 0.45;
  float flicker = 0.92 + 0.08 * sin(uTime * 1.3 + ang * 3.0);
  float a = (ring + inner + halo + arc) * flicker * (1.0 - smoothstep(0.2, 0.42, d));
  vec3 col = vec3(1.0, 0.93, 0.82) * a * fogFactor(vWorld);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const coreVert = /* glsl */ `
varying vec3 vObj;
void main(){
  vObj = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

/* the platform glimpsed through the event horizon: lensed, dim, black at the rim */
const coreFrag = /* glsl */ `
uniform sampler2D uShot;
uniform float uOn;
uniform float uAspect;
uniform float uTime;
varying vec3 vObj;
void main(){
  vec3 p = normalize(vObj);
  float r = length(p.xy);
  vec3 col = vec3(0.0);
  if (uOn > 0.5 && p.z > 0.0) {
    // pinch toward the centre and swirl slowly, like light bent around the hole
    float a = uTime * 0.05 + r * r * 1.4;
    mat2 rot = mat2(cos(a), -sin(a), sin(a), cos(a));
    vec2 q = rot * (p.xy * (0.55 + 0.6 * r * r));
    vec2 uv = vec2(q.x, q.y * uAspect) * 0.5 + 0.5;
    vec3 s = texture2D(uShot, clamp(uv, 0.0, 1.0)).rgb;
    float lum = dot(s, vec3(0.3, 0.59, 0.11));
    s = mix(vec3(lum) * vec3(1.0, 0.95, 0.88), s, 0.6);
    col = s * 0.75 * (1.0 - smoothstep(0.45, 0.97, r));
  }
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export default function BlackHole({
  position,
  rocks = 70,
  shot,
}: {
  position: [number, number, number];
  rocks?: number;
  /** screenshot seen inside the event horizon */
  shot?: string;
}) {
  const R = 1.15;
  const diskRef = useRef<THREE.Mesh>(null);
  const rocksRef = useRef<THREE.InstancedMesh>(null);

  const diskMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: diskVert,
        fragmentShader: diskFrag,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uInner: { value: R * 1.25 },
          uOuter: { value: R * 3.2 },
          uFogNear: { value: FOG.near },
          uFogFar: { value: FOG.far },
        },
      }),
    []
  );

  const ringMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: ringVert,
        fragmentShader: ringFrag,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uR: { value: (R * 1.04) / (R * 8) },
          uTime: { value: 0 },
          uFogNear: { value: FOG.near },
          uFogFar: { value: FOG.far },
        },
      }),
    []
  );

  const coreMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: coreVert,
        fragmentShader: coreFrag,
        uniforms: { uShot: { value: null }, uOn: { value: 0 }, uAspect: { value: 1.6 }, uTime: { value: 0 } },
      }),
    []
  );
  useEffect(() => {
    if (!shot) return;
    let alive = true;
    new THREE.TextureLoader().load(shot, (tex) => {
      if (!alive) return tex.dispose();
      tex.colorSpace = THREE.SRGBColorSpace;
      const img = tex.image as { width: number; height: number };
      coreMat.uniforms.uShot.value = tex;
      coreMat.uniforms.uAspect.value = img.width / img.height;
      coreMat.uniforms.uOn.value = 1;
    });
    return () => {
      alive = false;
    };
  }, [coreMat, shot]);

  const rockGeo = useMemo(() => rockGeometry({ detail: 1, seed: 5.5, jag: 0.75 }), []);
  const rockMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#5e5a54", roughness: 0.95, metalness: 0.05, flatShading: true }),
    []
  );

  // rocks travel on a few tilted elliptical lanes
  // kept compact so the system stays on its half of the frame
  const lanes = useMemo(
    () => [
      { rx: 3.9, ry: 1.3, rot: new THREE.Euler(0.15, 0, 0.18) },
      { rx: 5.0, ry: 2.0, rot: new THREE.Euler(-0.1, 0, -0.12) },
      { rx: 3.0, ry: 2.8, rot: new THREE.Euler(0.9, 0.3, 0.6) },
    ],
    []
  );
  const bodies = useMemo(() => {
    const r = rng(99);
    return Array.from({ length: rocks }, () => ({
      lane: Math.floor(r() * lanes.length),
      phase: r() * Math.PI * 2,
      speed: (0.03 + r() * 0.05) * (r() > 0.5 ? 1 : 0.8),
      jitter: new THREE.Vector3((r() - 0.5) * 0.7, (r() - 0.5) * 0.7, (r() - 0.5) * 0.7),
      scale: 0.035 + Math.pow(r(), 3) * 0.32,
      rot: new THREE.Euler(r() * 6, r() * 6, r() * 6),
    }));
  }, [rocks, lanes]);

  const m = useMemo(() => new THREE.Matrix4(), []);
  const q = useMemo(() => new THREE.Quaternion(), []);
  const s = useMemo(() => new THREE.Vector3(), []);
  const p = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    diskMat.uniforms.uTime.value = t;
    ringMat.uniforms.uTime.value = t;
    coreMat.uniforms.uTime.value = t;
    const mesh = rocksRef.current;
    if (!mesh) return;
    bodies.forEach((b, i) => {
      const L = lanes[b.lane];
      const a = b.phase + t * b.speed;
      p.set(Math.cos(a) * L.rx, Math.sin(a) * L.ry, 0).applyEuler(L.rot).add(b.jitter);
      b.rot.x += dt * 0.2;
      b.rot.y += dt * 0.15;
      q.setFromEuler(b.rot);
      s.setScalar(b.scale);
      m.compose(p, q, s);
      mesh.setMatrixAt(i, m);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group position={position}>
      {/* event horizon: pure black, occludes stars behind it */}
      <mesh material={coreMat}>
        <sphereGeometry args={[R, 64, 32]} />
      </mesh>

      <mesh ref={diskRef} material={diskMat} rotation={[-1.32, 0.0, 0.12]}>
        <ringGeometry args={[R * 1.25, R * 3.2, 160, 1]} />
      </mesh>

      <Billboard>
        <mesh material={ringMat}>
          <planeGeometry args={[R * 8, R * 8]} />
        </mesh>
      </Billboard>

      {lanes.map((l, i) => (
        <Orbit
          key={i}
          rx={l.rx}
          ry={l.ry}
          rotation={[l.rot.x, l.rot.y, l.rot.z]}
          opacity={i % 2 ? 0.1 : 0.16}
          dashed={i === 1}
        />
      ))}

      <instancedMesh ref={rocksRef} args={[rockGeo, rockMat, rocks]} />
    </group>
  );
}
