"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { fogGLSL } from "../shaders/noise";
import { FOG } from "../stations";
import { requestSurface } from "../bake/client";

const vert = /* glsl */ `
varying vec3 vObj;
varying vec3 vWorld;
varying vec3 vN;
varying vec3 vEast;
varying vec3 vNorth;
void main(){
  vObj = position;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  mat3 m = mat3(modelMatrix);
  vec3 p = normalize(position);
  vec3 east = normalize(vec3(-p.z, 0.0, p.x) + vec3(1e-5, 0.0, 0.0));
  vN = normalize(m * normal);
  vEast = normalize(m * east);
  vNorth = normalize(m * cross(east, p));
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

/* Small on purpose: everything noisy is baked into uMap (R albedo, G height). */
const frag = /* glsl */ `
uniform sampler2D uMap;
uniform float uReady;
uniform vec3 uSun;
uniform vec3 uRim;
uniform float uRimStrength;
uniform float uRimPower;
uniform float uBackGate;
uniform float uAlbedo;
uniform float uBump;
uniform float uTexW;
uniform sampler2D uShot;
uniform float uShotOn;
uniform float uShotAspect;
uniform float uShotGain;
uniform sampler2D uLogo;
uniform float uLogoOn;
uniform float uShotWrap;
varying vec3 vObj;
varying vec3 vWorld;
varying vec3 vN;
varying vec3 vEast;
varying vec3 vNorth;
${fogGLSL}

// 16-bit height packed in G (high) + B (low)
float heightAt(vec2 uv){
  vec4 s = texture2D(uMap, uv);
  return (s.g * 255.0 * 256.0 + s.b * 255.0) / 65535.0;
}

void main(){
  vec3 p = normalize(vObj);
  float cl = sqrt(max(1.0 - p.y * p.y, 0.0));
  vec2 uv = vec2(atan(p.z, p.x) / 6.2831853 + 0.5, asin(clamp(p.y, -1.0, 1.0)) / 3.1415927 + 0.5);
  float alb = mix(0.6, texture2D(uMap, uv).r * 1.275, uReady);

  // tangent-frame bump from texture finite differences (smooth, no pixel stairs)
  float du = 1.0 / uTexW;
  float dv = 2.0 / uTexW;
  float hC = heightAt(uv);
  float sE = (heightAt(uv + vec2(du, 0.0)) - heightAt(uv - vec2(du, 0.0))) / (2.0 * du * 6.2831853 * max(cl, 0.08));
  float sN = (heightAt(uv + vec2(0.0, dv)) - heightAt(uv - vec2(0.0, dv))) / (2.0 * dv * 3.1415927);
  vec3 Ng = normalize(vN);
  vec3 N = normalize(Ng - (sE * normalize(vEast) + sN * normalize(vNorth)) * uBump * uReady);

  vec3 V = normalize(cameraPosition - vWorld);
  vec3 L = normalize(uSun);

  float diffuse = pow(smoothstep(-0.03, 1.0, dot(N, L)), 1.4);

  float fres = pow(1.0 - max(dot(Ng, V), 0.0), uRimPower);
  float sunSide = smoothstep(-0.2, 0.6, dot(Ng, L));
  float back = pow(max(dot(-V, L), 0.0), 3.0) * smoothstep(uBackGate, 0.25, dot(Ng, L));

  vec3 col = vec3(1.0, 0.97, 0.92) * uAlbedo * alb * diffuse * 1.3;
  // optional logo tiled over the whole globe: latitude rows with fewer tiles
  // toward the poles, so each tile stays roughly square (no pinching)
  if (uLogoOn > 0.5) {
    const float ROWS = 4.0;
    const float COLS = 8.0;
    float row = floor(uv.y * ROWS);
    float latc = (row + 0.5) / ROWS * 3.1415927 - 1.5707963;
    float n = max(1.0, floor(COLS * cos(latc) + 0.5));
    vec2 luv = vec2(fract(uv.x * n + row * 0.37), 1.0 - fract(uv.y * ROWS));
    vec2 inner = (luv - 0.5) / 0.96 + 0.5;               // margin between tiles
    vec4 lg = texture2D(uLogo, clamp(inner, 0.0, 1.0));
    float inside = step(0.0, inner.x) * step(inner.x, 1.0) * step(0.0, inner.y) * step(inner.y, 1.0);
    float la = lg.a * inside;
    vec3 base = vec3(0.012, 0.011, 0.011) * (0.5 + 0.8 * diffuse);
    vec3 mark = lg.rgb * (0.35 + 1.7 * diffuse) * 1.5;
    col = mix(base, mark, la);
  }

  // optional screenshot, projected straight onto the front (+z) hemisphere so it
  // reads flat in the middle and wraps around the globe toward the limb
  if (uShotOn > 0.5 && uShotWrap > 0.5) {
    // the whole globe wears the picture (equirect), so rotating it shows every part
    vec3 sw = texture2D(uShot, vec2(uv.x, uv.y)).rgb;
    float lw = dot(sw, vec3(0.3, 0.59, 0.11));
    sw = mix(vec3(lw) * vec3(1.0, 0.95, 0.88), sw, 0.75);
    sw = sw / (1.0 + sw * 1.2);
    col = sw * uShotGain * (0.3 + 0.95 * diffuse);
  } else if (uShotOn > 0.5 && p.z > 0.0) {
    const float W = 0.8;
    vec2 suv = vec2(p.x / W, p.y / W * uShotAspect) * 0.5 + 0.5;
    vec2 e = smoothstep(vec2(0.0), vec2(0.025), suv) * smoothstep(vec2(1.0), vec2(0.975), suv);
    float mask = e.x * e.y * smoothstep(0.2, 0.65, p.z);
    vec3 s = texture2D(uShot, clamp(suv, 0.0, 1.0)).rgb;
    float lum = dot(s, vec3(0.3, 0.59, 0.11));
    s = mix(vec3(lum) * vec3(1.0, 0.95, 0.88), s, 0.7);          // muted, warm
    s = s / (1.0 + s * 1.6);                                      // tame white pages
    vec3 screen = s * uShotGain * (0.6 + 0.4 * smoothstep(-0.4, 0.8, dot(Ng, L)));
    col = mix(col, screen, mask);
  }
  col += uRim * fres * (sunSide + back * 1.4) * uRimStrength;
  col += vec3(0.006);
  col *= fogFactor(vWorld);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const atmoVert = /* glsl */ `
varying vec3 vWorld;
varying vec3 vNv;
varying vec3 vNw;
void main(){
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  vNv = normalize(normalMatrix * normal);
  vNw = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

const atmoFrag = /* glsl */ `
uniform vec3 uSun;
uniform vec3 uRim;
uniform float uStrength;
uniform float uFalloff;
varying vec3 vWorld;
varying vec3 vNv;
varying vec3 vNw;
${fogGLSL}
void main(){
  vec3 V = normalize(cameraPosition - vWorld);
  float edge = clamp(-vNv.z / uFalloff, 0.0, 1.0);
  float glow = pow(edge, 2.6);
  float sunSide = smoothstep(-0.3, 0.7, dot(vNw, normalize(uSun)));
  float back = pow(max(dot(-V, normalize(uSun)), 0.0), 2.0) * smoothstep(-0.6, 0.2, dot(vNw, normalize(uSun)));
  vec3 col = uRim * glow * (sunSide + back * 1.2) * uStrength * fogFactor(vWorld);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export type PlanetProps = {
  position: [number, number, number];
  radius: number;
  sun: [number, number, number];
  seed?: number;
  craters?: number;
  craterSize?: number;
  albedo?: number;
  bands?: number;
  bump?: number;
  rim?: string;
  rimStrength?: number;
  /** fresnel exponent: higher keeps the glow on the very edge (use for big limbs) */
  rimPower?: number;
  atmosphere?: number;
  atmosphereScale?: number;
  /** how far into the night side the back-lit glow reaches (lower = wider) */
  backGate?: number;
  spin?: number;
  tilt?: number;
  segments?: number;
  lowRes?: boolean;
  /** screenshot printed on the side facing +z (use with spin={0}, tilt={0}) */
  shot?: string;
  shotGain?: number;
  /** true = the screenshot covers the entire sphere (pair with spin) */
  shotWrap?: boolean;
  /** a transparent logo tiled across the whole sphere */
  logo?: string;
};

export default function Planet({
  position,
  radius,
  sun,
  seed = 1,
  // craters read as glossy droplets at this lighting; keep the mottled fbm surface
  craters = 0,
  craterSize = 0.07,
  albedo = 0.5,
  bands = 0,
  bump = 0.32,
  rim = "#f3dcb0",
  rimStrength = 1.1,
  rimPower = 3.5,
  atmosphere = 0.9,
  atmosphereScale = 1.07,
  backGate = -0.55,
  spin = 0.012,
  tilt = 0.25,
  segments = 128,
  lowRes = false,
  shot,
  shotGain = 1.25,
  shotWrap = false,
  logo,
}: PlanetProps) {
  const ref = useRef<THREE.Mesh>(null);

  const surface = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vert,
        fragmentShader: frag,
        uniforms: {
          uMap: { value: null },
          uReady: { value: 0 },
          uSun: { value: new THREE.Vector3(...sun).normalize() },
          uRim: { value: new THREE.Color(rim) },
          uRimStrength: { value: rimStrength },
          uRimPower: { value: rimPower },
          uBackGate: { value: backGate },
          uAlbedo: { value: albedo },
          uBump: { value: bump },
          uTexW: { value: 1024 },
          uShot: { value: null },
          uShotOn: { value: 0 },
          uShotAspect: { value: 1.6 },
          uShotGain: { value: shotGain },
          uLogo: { value: null },
          uLogoOn: { value: 0 },
          uShotWrap: { value: shotWrap ? 1 : 0 },
          uFogNear: { value: FOG.near },
          uFogFar: { value: FOG.far },
        },
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    let alive = true;
    const w = radius >= 8 ? (lowRes ? 1024 : 2048) : radius >= 2 ? (lowRes ? 512 : 1024) : 256;
    surface.uniforms.uTexW.value = w;
    requestSurface({ seed, width: w, height: w / 2, craters, craterSize, bands }).then((tex) => {
      if (!alive) return;
      surface.uniforms.uMap.value = tex;
      surface.uniforms.uReady.value = 1;
    });
    return () => {
      alive = false;
    };
  }, [surface, seed, radius, craters, craterSize, bands, lowRes]);

  useEffect(() => {
    if (!shot) return;
    let alive = true;
    new THREE.TextureLoader().load(shot, (tex) => {
      if (!alive) return tex.dispose();
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      const img = tex.image as { width: number; height: number };
      surface.uniforms.uShot.value = tex;
      surface.uniforms.uShotAspect.value = img.width / img.height;
      surface.uniforms.uShotOn.value = 1;
    });
    return () => {
      alive = false;
    };
  }, [surface, shot]);

  useEffect(() => {
    if (!logo) return;
    let alive = true;
    new THREE.TextureLoader().load(logo, (tex) => {
      if (!alive) return tex.dispose();
      tex.colorSpace = THREE.SRGBColorSpace;
      // no mipmaps: tiles are sampled with fract(), mip selection would seam them
      tex.generateMipmaps = false;
      tex.minFilter = THREE.LinearFilter;
      tex.anisotropy = 4;
      surface.uniforms.uLogo.value = tex;
      surface.uniforms.uLogoOn.value = 1;
    });
    return () => {
      alive = false;
    };
  }, [surface, logo]);

  const atmo = useMemo(() => {
    const s = atmosphereScale;
    return new THREE.ShaderMaterial({
      vertexShader: atmoVert,
      fragmentShader: atmoFrag,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uSun: { value: new THREE.Vector3(...sun).normalize() },
        uRim: { value: new THREE.Color(rim) },
        uStrength: { value: atmosphere },
        uFalloff: { value: Math.sqrt(1 - 1 / (s * s)) },
        uFogNear: { value: FOG.near },
        uFogFar: { value: FOG.far },
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * spin;
  });

  return (
    <group position={position} rotation={[0, 0, tilt]}>
      <mesh ref={ref} material={surface}>
        <sphereGeometry args={[radius, segments, segments / 2]} />
      </mesh>
      {atmosphere > 0 && (
        <mesh material={atmo} scale={atmosphereScale}>
          <sphereGeometry args={[radius, Math.max(64, segments), Math.max(32, segments / 2)]} />
        </mesh>
      )}
    </group>
  );
}
