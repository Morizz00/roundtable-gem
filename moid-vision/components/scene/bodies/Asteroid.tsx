"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { rng, rockGeometry } from "../rock";

/**
 * ForkLore: a tall, shattered monolith shedding fragments (the forks). Lit
 * from behind/right by the global key light so only facet edges catch light.
 */
export default function Asteroid({
  position,
  debris = 110,
  lowDetail = false,
  monolith = true,
  inner = 1.7,
}: {
  position: [number, number, number];
  debris?: number;
  lowDetail?: boolean;
  /** false = debris halo only (e.g. around a globe) */
  monolith?: boolean;
  /** inner radius of the debris halo */
  inner?: number;
}) {
  const body = useRef<THREE.Group>(null);
  const cloud = useRef<THREE.InstancedMesh>(null);

  const mainGeo = useMemo(
    () => rockGeometry({ detail: lowDetail ? 3 : 4, seed: 7.3, jag: 0.62, stretch: [1.05, 2.7, 0.95] }),
    [lowDetail]
  );
  const chipGeo = useMemo(() => rockGeometry({ detail: 1, seed: 2.1, jag: 0.7 }), []);

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#7a746b",
        roughness: 0.94,
        metalness: 0.05,
        flatShading: true,
      }),
    []
  );

  const instances = useMemo(() => {
    const r = rng(41);
    return Array.from({ length: debris }, () => {
      const a = r() * Math.PI * 2;
      // a loose, flattened halo that stays inside the frame
      const rad = inner + Math.pow(r(), 0.9) * 2.6;
      const y = (r() - 0.5) * (monolith ? 4.4 : 0.6);
      return {
        pos: new THREE.Vector3(Math.cos(a) * rad, y, Math.sin(a) * rad * 0.6),
        rot: new THREE.Euler(r() * 6, r() * 6, r() * 6),
        spin: (r() - 0.5) * 0.4,
        scale: 0.025 + Math.pow(r(), 3.4) * 0.3,
      };
    });
  }, [debris, inner, monolith]);

  const m = useMemo(() => new THREE.Matrix4(), []);
  const q = useMemo(() => new THREE.Quaternion(), []);
  const s = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (body.current) {
      body.current.rotation.y += dt * 0.035;
      body.current.rotation.z = -0.32 + Math.sin(t * 0.2) * 0.02;
    }
    const mesh = cloud.current;
    if (!mesh) return;
    instances.forEach((it, i) => {
      it.rot.x += it.spin * dt;
      it.rot.y += it.spin * dt * 0.7;
      q.setFromEuler(it.rot);
      s.setScalar(it.scale);
      m.compose(it.pos, q, s);
      mesh.setMatrixAt(i, m);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.rotation.y += dt * 0.02;
  });

  return (
    <group position={position}>
      {monolith && (
        <group ref={body} rotation={[0.15, 0.4, -0.32]}>
          <mesh geometry={mainGeo} material={material} />
        </group>
      )}
      <instancedMesh ref={cloud} args={[chipGeo, material, debris]} />
    </group>
  );
}
