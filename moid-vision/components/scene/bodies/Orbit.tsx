"use client";

import { useMemo } from "react";
import * as THREE from "three";

/** Thin elliptical orbit line. Honors scene fog (LineBasicMaterial). */
export default function Orbit({
  position = [0, 0, 0],
  rx,
  ry,
  rotation = [0, 0, 0],
  opacity = 0.2,
  dashed = false,
  arc = 1,
}: {
  position?: [number, number, number];
  rx: number;
  ry?: number;
  rotation?: [number, number, number];
  opacity?: number;
  dashed?: boolean;
  arc?: number;
}) {
  const line = useMemo(() => {
    const curve = new THREE.EllipseCurve(0, 0, rx, ry ?? rx, 0, Math.PI * 2 * arc, false, 0);
    const pts = curve.getPoints(256).map((p) => new THREE.Vector3(p.x, p.y, 0));
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = dashed
      ? new THREE.LineDashedMaterial({
          color: "#ece6da",
          transparent: true,
          opacity,
          dashSize: 0.12,
          gapSize: 0.22,
          depthWrite: false,
        })
      : new THREE.LineBasicMaterial({ color: "#ece6da", transparent: true, opacity, depthWrite: false });
    const l = new THREE.Line(geo, mat);
    if (dashed) l.computeLineDistances();
    return l;
  }, [rx, ry, opacity, dashed, arc]);

  return (
    <group position={position} rotation={rotation}>
      <primitive object={line} />
    </group>
  );
}
