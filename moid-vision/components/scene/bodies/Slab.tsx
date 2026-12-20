"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { FOG } from "../stations";

const frameGeo = new THREE.PlaneGeometry(1, 1);

/**
 * A screenshot floating in space: a dim glass pane with a thin warm frame and
 * a soft backing glow, drifting slowly. Colours are muted so white pages never
 * blow out against the black.
 */
export default function Slab({
  shot,
  width = 4.6,
  gain = 0.72,
  drift = 1,
  phase = 0,
}: {
  shot: string;
  width?: number;
  gain?: number;
  drift?: number;
  phase?: number;
}) {
  const g = useRef<THREE.Group>(null);
  const [aspect, setAspect] = useState(1.6);
  const [tex, setTex] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let alive = true;
    new THREE.TextureLoader().load(shot, (t) => {
      if (!alive) return t.dispose();
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      const i = t.image as { width: number; height: number };
      setAspect(i.width / i.height);
      setTex(t);
    });
    return () => {
      alive = false;
    };
  }, [shot]);

  const mat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(gain, gain * 0.97, gain * 0.92),
        fog: true,
        transparent: true,
        opacity: 0,
      }),
    [gain]
  );
  const back = useMemo(
    () => new THREE.MeshBasicMaterial({ color: "#f3dcb0", transparent: true, opacity: 0, depthWrite: false, fog: true }),
    []
  );
  const edge = useMemo(
    () => new THREE.LineBasicMaterial({ color: "#d9c7a0", transparent: true, opacity: 0, fog: true }),
    []
  );
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(new THREE.PlaneGeometry(1, 1)), []);

  useEffect(() => {
    if (tex) {
      mat.map = tex;
      mat.needsUpdate = true;
    }
  }, [tex, mat]);

  useFrame((s) => {
    const t = s.clock.elapsedTime * 0.4 + phase;
    if (g.current && drift) {
      g.current.rotation.y = Math.sin(t) * 0.1 * drift;
      g.current.rotation.x = Math.cos(t * 0.8) * 0.05 * drift;
      g.current.position.y = Math.sin(t * 1.1) * 0.12 * drift;
    }
    // ease in once the picture is ready (no pop)
    const k = tex ? 1 : 0;
    mat.opacity += (k - mat.opacity) * 0.08;
    back.opacity = mat.opacity * 0.025;
    edge.opacity = mat.opacity * 0.55;
  });

  const w = width, h = width / aspect;
  void FOG;
  return (
    <group ref={g}>
      <mesh geometry={frameGeo} material={back} scale={[w * 1.12, h * 1.12, 1]} position={[0, 0, -0.04]} />
      <mesh geometry={frameGeo} material={mat} scale={[w, h, 1]} />
      <lineSegments geometry={edgeGeo} material={edge} scale={[w * 1.01, h * 1.01, 1]} />
    </group>
  );
}
