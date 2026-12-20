/**
 * CPU surface baker for planets (pure functions, runs inside a Web Worker).
 * Output: equirectangular RGBA8, R = albedo, G = height. Keeping this off the
 * GPU keeps fragment shaders tiny, which matters a lot on Windows/ANGLE where
 * big unrolled noise loops can stall shader compilation for many seconds.
 */
export type BakeRequest = {
  key: string;
  seed: number;
  width: number;
  height: number;
  craters: number; // count of craters
  craterSize: number; // typical angular radius (radians)
  bands: number; // 0..1 gas-giant banding
};

function mulberry(seed: number) {
  let a = Math.floor(seed * 1e6) >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeNoise(seed: number) {
  const r = mulberry(seed);
  const perm = new Uint8Array(512);
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const vals = new Float32Array(256).map(() => r() * 2 - 1);
  const f = (t: number) => t * t * (3 - 2 * t);
  return (x: number, y: number, z: number) => {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    const xf = f(x - xi), yf = f(y - yi), zf = f(z - zi);
    const X = xi & 255, Y = yi & 255, Z = zi & 255;
    const v = (dx: number, dy: number, dz: number) => vals[perm[perm[perm[X + dx] + Y + dy] + Z + dz]];
    const l = (a: number, b: number, t: number) => a + (b - a) * t;
    return l(
      l(l(v(0, 0, 0), v(1, 0, 0), xf), l(v(0, 1, 0), v(1, 1, 0), xf), yf),
      l(l(v(0, 0, 1), v(1, 0, 1), xf), l(v(0, 1, 1), v(1, 1, 1), xf), yf),
      zf
    );
  };
}

export function bakeSurface(req: BakeRequest): Uint8Array {
  const { width: W, height: H, seed } = req;
  const noise = makeNoise(seed);
  const fbm = (x: number, y: number, z: number, oct: number) => {
    let a = 0.5, s = 0;
    for (let i = 0; i < oct; i++) {
      s += a * noise(x, y, z);
      x = x * 2.03 + 1.7;
      y = y * 2.03 + 9.2;
      z = z * 2.03 + 3.1;
      a *= 0.5;
    }
    return s;
  };

  const albedo = new Float32Array(W * H);
  const height = new Float32Array(W * H);
  const dirs = new Float32Array(W * H * 3);

  for (let j = 0; j < H; j++) {
    const lat = (j / (H - 1) - 0.5) * Math.PI; // -pi/2 .. pi/2 (row 0 = south)
    const cl = Math.cos(lat), sl = Math.sin(lat);
    for (let i = 0; i < W; i++) {
      const lon = (i / W) * Math.PI * 2 - Math.PI;
      const x = cl * Math.cos(lon), y = sl, z = cl * Math.sin(lon);
      const k = j * W + i;
      dirs[k * 3] = x;
      dirs[k * 3 + 1] = y;
      dirs[k * 3 + 2] = z;
      const base = fbm(x * 1.8, y * 1.8, z * 1.8, 5);
      const fine = fbm(x * 7 + 4, y * 7, z * 7, 3);
      let a = 0.62 + 0.42 * base + 0.12 * fine;
      if (req.bands > 0) {
        const warp = fbm(x * 1.2, y * 5, z * 1.2, 3);
        a *= 1 + req.bands * 0.24 * Math.sin(y * 24 + warp * 5);
      }
      albedo[k] = a;
      height[k] = base * 0.5 + fine * 0.15;
    }
  }

  // stamp craters (correct on the sphere, not distorted at the poles)
  const r = mulberry(seed + 0.123);
  for (let c = 0; c < req.craters; c++) {
    const u = r() * 2 - 1;
    const th = r() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    const cx = s * Math.cos(th), cy = u, cz = s * Math.sin(th);
    const rad = req.craterSize * (0.25 + Math.pow(r(), 2.4) * 1.9);
    const depth = 0.6 + r() * 0.5;
    const clat = Math.asin(cy);
    const clon = Math.atan2(cz, cx);
    const reach = rad * 1.6;
    const j0 = Math.max(0, Math.floor(((clat - reach) / Math.PI + 0.5) * (H - 1)));
    const j1 = Math.min(H - 1, Math.ceil(((clat + reach) / Math.PI + 0.5) * (H - 1)));
    const cosl = Math.max(Math.cos(clat) - Math.sin(reach), 0.02);
    const dLon = Math.min(Math.PI, reach / cosl);
    const i0 = Math.floor(((clon - dLon + Math.PI) / (Math.PI * 2)) * W);
    const i1 = Math.ceil(((clon + dLon + Math.PI) / (Math.PI * 2)) * W);
    for (let j = j0; j <= j1; j++) {
      for (let ii = i0; ii <= i1; ii++) {
        const i = ((ii % W) + W) % W;
        const k = j * W + i;
        const dot = dirs[k * 3] * cx + dirs[k * 3 + 1] * cy + dirs[k * 3 + 2] * cz;
        const d = Math.acos(Math.min(1, Math.max(-1, dot))) / rad;
        if (d > 1.6) continue;
        const bowl = d < 1 ? (d * d - 1) * depth * 0.7 : 0;
        const lip = Math.exp(-Math.pow((d - 1) / 0.22, 2)) * 0.22 * depth;
        const ray = d > 1 ? Math.exp(-(d - 1) * 3) * 0.06 : 0;
        height[k] += bowl + lip;
        albedo[k] *= 1 + (d < 1 ? -0.08 * (1 - d) : 0) + lip * 0.2 + ray;
      }
    }
  }

  const out = new Uint8Array(W * H * 4);
  for (let k = 0; k < W * H; k++) {
    out[k * 4] = Math.max(0, Math.min(255, albedo[k] * 200));
    const h16 = Math.round(Math.max(0, Math.min(1, height[k] * 0.35 + 0.5)) * 65535);
    out[k * 4 + 1] = h16 >> 8; // high byte
    out[k * 4 + 2] = h16 & 255; // low byte
    out[k * 4 + 3] = 255;
  }
  return out;
}
