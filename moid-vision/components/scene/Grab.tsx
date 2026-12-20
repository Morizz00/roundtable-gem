"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { scrollStore } from "@/lib/scroll";
import { hintStore, openExternal } from "@/lib/interact";

/** a body only reacts while its section is the one on screen */
export const isActive = (station: number) => Math.abs(scrollStore.progress - station) < 0.3;

/**
 * Makes a body draggable (mouse: spin it with inertia) and clickable (opens
 * the project). Hit-testing uses an invisible sphere so stray debris and
 * additive glows never steal the pointer.
 */
export default function Grab({
  station,
  position,
  radius,
  title,
  href,
  children,
}: {
  station: number;
  position: [number, number, number];
  radius: number;
  title: string;
  href?: string;
  children: React.ReactNode;
}) {
  const spin = useRef<THREE.Group>(null);
  const drag = useRef<{ x: number; y: number; moved: number } | null>(null);
  const vel = useRef({ y: 0, x: 0 });
  const hovering = useRef(false);

  const proxyMat = useMemo(
    () => new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }),
    []
  );

  // rest pose: local +z points at the station camera (the origin)
  const face = useMemo(() => {
    const d = new THREE.Vector3(...position).negate().normalize();
    return new THREE.Euler(-Math.asin(d.y), Math.atan2(d.x, d.z), 0, "YXZ");
  }, [position]);

  const hint = useMemo(
    () => ({ title, action: href ? "Drag to spin · click to open" : "Drag to spin" }),
    [title, href]
  );

  // window listeners so a drag keeps working when the pointer leaves the body
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const d = drag.current;
      if (!d) return;
      const dx = e.clientX - d.x;
      const dy = e.clientY - d.y;
      d.x = e.clientX;
      d.y = e.clientY;
      d.moved += Math.abs(dx) + Math.abs(dy);
      vel.current.y = dx * 0.006;
      vel.current.x = dy * 0.004;
    };
    const up = () => {
      if (!drag.current) return;
      drag.current = null;
      document.body.style.cursor = hovering.current ? "grab" : "";
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  useFrame((_, dt) => {
    const g = spin.current;
    if (!g) return;
    if (!isActive(station) && hovering.current) leave();
    g.rotation.y += vel.current.y;
    g.rotation.x = THREE.MathUtils.clamp(g.rotation.x + vel.current.x, -0.5, 0.5);
    // inertia, then ease the tilt back to rest
    const k = drag.current ? 0.55 : Math.exp(-dt * 2.4);
    vel.current.y *= k;
    vel.current.x *= k;
    if (!drag.current) {
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0, 1.5, dt);
      // once the throw has died down, turn the front (screenshot side) back to the viewer
      if (Math.abs(vel.current.y) < 0.002) {
        const home = Math.round(g.rotation.y / (Math.PI * 2)) * Math.PI * 2;
        g.rotation.y = THREE.MathUtils.damp(g.rotation.y, home, 0.9, dt);
      }
    }
  });

  function leave() {
    hovering.current = false;
    if (hintStore.get() === hint) hintStore.set(null);
    if (!drag.current) document.body.style.cursor = "";
  }

  const over = (e: ThreeEvent<PointerEvent>) => {
    if (!isActive(station) || e.pointerType !== "mouse") return;
    e.stopPropagation();
    hovering.current = true;
    hintStore.set(hint);
    if (!drag.current) document.body.style.cursor = "grab";
  };

  const down = (e: ThreeEvent<PointerEvent>) => {
    if (!isActive(station) || e.pointerType !== "mouse" || e.button !== 0) return;
    e.stopPropagation();
    drag.current = { x: e.nativeEvent.clientX, y: e.nativeEvent.clientY, moved: 0 };
    document.body.style.cursor = "grabbing";
  };

  const click = (e: ThreeEvent<MouseEvent>) => {
    if (!href || !isActive(station) || e.delta > 6) return;
    e.stopPropagation();
    openExternal(href);
  };

  return (
    <group position={position} rotation={face}>
      <group ref={spin}>{children}</group>
      <mesh
        material={proxyMat}
        onPointerOver={over}
        onPointerOut={leave}
        onPointerDown={down}
        onClick={click}
      >
        <sphereGeometry args={[radius, 24, 12]} />
      </mesh>
    </group>
  );
}
