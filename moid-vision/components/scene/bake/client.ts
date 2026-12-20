"use client";

import * as THREE from "three";
import { bakeSurface, type BakeRequest } from "./surface";

const cache = new Map<string, Promise<THREE.DataTexture>>();
const pending = new Map<string, (t: THREE.DataTexture) => void>();
let worker: Worker | null = null;

function toTexture(data: Uint8Array, w: number, h: number) {
  const tex = new THREE.DataTexture(data as Uint8Array<ArrayBuffer>, w, h, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter; // no mips → no seam line at the u wrap
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

function getWorker() {
  if (worker) return worker;
  try {
    worker = new Worker(new URL("./bake.worker.ts", import.meta.url));
    worker.onmessage = (e: MessageEvent<{ key: string; data: Uint8Array; width: number; height: number }>) => {
      const { key, data, width, height } = e.data;
      pending.get(key)?.(toTexture(data, width, height));
      pending.delete(key);
    };
  } catch {
    worker = null;
  }
  return worker;
}

export function requestSurface(req: Omit<BakeRequest, "key">): Promise<THREE.DataTexture> {
  const key = JSON.stringify(req);
  const hit = cache.get(key);
  if (hit) return hit;
  const p = new Promise<THREE.DataTexture>((resolve) => {
    const w = getWorker();
    if (w) {
      pending.set(key, resolve);
      w.postMessage({ ...req, key });
    } else {
      // no worker support: bake on an idle tick
      setTimeout(() => resolve(toTexture(bakeSurface({ ...req, key }), req.width, req.height)), 0);
    }
  });
  cache.set(key, p);
  return p;
}
