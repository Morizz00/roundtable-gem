"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollStore } from "@/lib/scroll";
import { stationOrigin } from "./stations";

/**
 * Places children at a station origin and culls them when the camera is far
 * away. `fade` (0..1) is exposed for materials that must fade rather than pop.
 */
export default function Station({
  index,
  children,
  fade,
  range = 1,
}: {
  index: number;
  children: React.ReactNode;
  fade?: { current: number };
  range?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const o = stationOrigin(index);

  useFrame(() => {
    const d = Math.abs(scrollStore.progress - index);
    if (ref.current) ref.current.visible = d < range;
    if (fade) fade.current = 1 - THREE.MathUtils.smoothstep(d, 0.35, 0.95);
  });

  return (
    <group ref={ref} position={[o.x, o.y, o.z]} userData={{ station: index }}>
      {children}
    </group>
  );
}
