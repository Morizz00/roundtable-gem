import * as THREE from "three";

/** Deterministic PRNG so the scene is identical on every load. */
export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 100000) / 100000;
  };
}

function hash(x: number, y: number, z: number) {
  const h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return h - Math.floor(h);
}
const fade = (t: number) => t * t * (3 - 2 * t);

/** 3D value noise in [-1, 1] */
export function vnoise(x: number, y: number, z: number) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = fade(x - xi), yf = fade(y - yi), zf = fade(z - zi);
  const l = (a: number, b: number, t: number) => a + (b - a) * t;
  const c = (dx: number, dy: number, dz: number) => hash(xi + dx, yi + dy, zi + dz);
  const v = l(
    l(l(c(0, 0, 0), c(1, 0, 0), xf), l(c(0, 1, 0), c(1, 1, 0), xf), yf),
    l(l(c(0, 0, 1), c(1, 0, 1), xf), l(c(0, 1, 1), c(1, 1, 1), xf), yf),
    zf
  );
  return v * 2 - 1;
}

/**
 * Faceted, jagged rock geometry. Non-indexed icosahedron → each face keeps its
 * own normal after computeVertexNormals, which gives the hard crystalline
 * facets seen in the reference.
 */
export function rockGeometry({
  detail = 3,
  seed = 1,
  jag = 0.45,
  stretch = [1, 1, 1] as [number, number, number],
}: {
  detail?: number;
  seed?: number;
  jag?: number;
  stretch?: [number, number, number];
}) {
  const geo = new THREE.IcosahedronGeometry(1, detail);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize();
    const n1 = vnoise(v.x * 1.6 + seed, v.y * 1.6, v.z * 1.6);
    const n2 = vnoise(v.x * 4.2, v.y * 4.2 + seed * 2, v.z * 4.2);
    const ridged = 1 - Math.abs(vnoise(v.x * 2.4, v.y * 2.4, v.z * 2.4 + seed * 3));
    const r = 1 + jag * (0.55 * n1 + 0.25 * n2 + 0.35 * (ridged - 0.5));
    v.multiplyScalar(r);
    pos.setXYZ(i, v.x * stretch[0], v.y * stretch[1], v.z * stretch[2]);
  }
  geo.computeVertexNormals();
  return geo;
}
