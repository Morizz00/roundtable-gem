/**
 * Shader helpers kept deliberately tiny: no long unrolled noise loops in any
 * fragment shader (heavy noise is baked on the CPU instead). Big loops stall
 * shader compilation on Windows/ANGLE for many seconds.
 */

/** cheap 2D value noise, ~20 ALU */
export const hashNoiseGLSL = /* glsl */ `
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vnoise2(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = hash12(i), b = hash12(i + vec2(1.0, 0.0)), c = hash12(i + vec2(0.0, 1.0)), d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
`;

/** fades to black with distance from camera, matching scene fog */
export const fogGLSL = /* glsl */ `
uniform float uFogNear;
uniform float uFogFar;
float fogFactor(vec3 worldPos){
  float d = length(worldPos - cameraPosition);
  return 1.0 - smoothstep(uFogNear, uFogFar, d);
}
`;
