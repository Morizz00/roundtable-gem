import * as THREE from "three";

let glow: THREE.Texture | null = null;
let flare: THREE.Texture | null = null;

/** soft round glow, white center → transparent */
export function glowTexture() {
  if (glow) return glow;
  const s = 128;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.12, "rgba(255,248,235,0.85)");
  grad.addColorStop(0.35, "rgba(255,236,205,0.22)");
  grad.addColorStop(1, "rgba(255,230,200,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, s, s);
  glow = new THREE.CanvasTexture(c);
  glow.colorSpace = THREE.SRGBColorSpace;
  return glow;
}

/** four-point diffraction star (thin cross) */
export function flareTexture() {
  if (flare) return flare;
  const s = 256;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d")!;
  const ray = (horizontal: boolean) => {
    const grad = horizontal
      ? g.createLinearGradient(0, 0, s, 0)
      : g.createLinearGradient(0, 0, 0, s);
    grad.addColorStop(0, "rgba(255,240,215,0)");
    grad.addColorStop(0.5, "rgba(255,248,235,0.9)");
    grad.addColorStop(1, "rgba(255,240,215,0)");
    g.fillStyle = grad;
    if (horizontal) g.fillRect(0, s / 2 - 1, s, 2);
    else g.fillRect(s / 2 - 1, 0, 2, s);
  };
  ray(true);
  ray(false);
  const core = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s * 0.14);
  core.addColorStop(0, "rgba(255,255,255,1)");
  core.addColorStop(1, "rgba(255,240,215,0)");
  g.fillStyle = core;
  g.fillRect(0, 0, s, s);
  flare = new THREE.CanvasTexture(c);
  flare.colorSpace = THREE.SRGBColorSpace;
  return flare;
}
