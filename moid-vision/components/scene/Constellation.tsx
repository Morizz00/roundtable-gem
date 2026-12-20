"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { sectionIndex, type Figure, type StarNode } from "@/content/site";
import { scrollStore, scrollToSection } from "@/lib/scroll";
import { hintStore, openExternal } from "@/lib/interact";
import { glowTexture, flareTexture } from "./textures";
import { prefersReducedMotion } from "@/lib/device";

const DIST = 20; // plane distance from the station camera

/**
 * A star figure that draws itself in when its station is reached. Labels are
 * clickable (mouse shortcut; the same destinations are real links in the DOM).
 */
export default function Constellation({
  fov,
  station,
  figure,
  brightness = 1,
}: {
  fov: number;
  station: number;
  figure: Figure;
  brightness?: number;
}) {
  const { size } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const labelsRef = useRef<(HTMLDivElement | null)[]>([]);
  const start = useRef<number | null>(null);
  const live = useRef(false);
  const hot = useRef(-1);
  const reduced = useMemo(() => prefersReducedMotion(), []);
  const { nodes, joints, edges } = figure;

  const points = useMemo(() => {
    const aspect = size.width / size.height;
    const halfH = Math.tan(THREE.MathUtils.degToRad(fov / 2)) * DIST;
    const halfW = halfH * aspect;
    const all = [...nodes.map((n) => n.at), ...joints];
    // tall screens: the copy sits on top, so fit the figure into the lower part
    let place = (p: [number, number]) => p;
    if (aspect < 1) {
      const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
      const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
      // labels hang ~110px right of their star, so keep the stars left of ~70%
      place = ([x, y]) => [0.08 + ((x - x0) / (x1 - x0 || 1)) * 0.6, 0.66 + ((y - y0) / (y1 - y0 || 1)) * 0.26];
    }
    return all.map((p) => {
      const [fx, fy] = place(p);
      return new THREE.Vector3((fx - 0.5) * 2 * halfW, (0.5 - fy) * 2 * halfH, -DIST);
    });
  }, [size.width, size.height, fov, nodes, joints]);

  const lineGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(edges.length * 6), 3));
    return g;
  }, [edges.length]);
  const lineMat = useMemo(
    () => new THREE.LineBasicMaterial({ color: "#ece6da", transparent: true, opacity: 0, depthWrite: false }),
    []
  );
  const glowMat = useMemo(
    () =>
      new THREE.SpriteMaterial({
        map: glowTexture(),
        color: new THREE.Color(1.2, 1.15, 1.08).multiplyScalar(brightness),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [brightness]
  );
  const rayMat = useMemo(
    () =>
      new THREE.SpriteMaterial({
        map: flareTexture(),
        color: new THREE.Color(1.1, 1.05, 0.98).multiplyScalar(brightness),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        opacity: 0,
      }),
    [brightness]
  );

  const a = useMemo(() => new THREE.Vector3(), []);
  const hitMat = useMemo(() => new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }), []);

  useFrame((state) => {
    const d = Math.abs(scrollStore.progress - station);
    // draw the figure in the first time we arrive, not on page load
    if (start.current === null && d < 0.4) start.current = state.clock.elapsedTime;
    const t = reduced ? 99 : start.current === null ? 0 : state.clock.elapsedTime - start.current;

    const attr = lineGeo.attributes.position as THREE.BufferAttribute;
    edges.forEach(([i, j], k) => {
      const e = THREE.MathUtils.clamp((t - 0.5 - k * 0.14) / 0.7, 0, 1);
      const ease = 1 - Math.pow(1 - e, 3);
      a.copy(points[i]).lerp(points[j], ease);
      attr.setXYZ(k * 2, points[i].x, points[i].y, points[i].z);
      attr.setXYZ(k * 2 + 1, a.x, a.y, a.z);
    });
    attr.needsUpdate = true;

    const leave = 1 - THREE.MathUtils.smoothstep(d, 0.08, 0.55);
    lineMat.opacity = 0.38 * leave;
    glowMat.opacity = leave;
    rayMat.opacity = 0.55 * leave;

    const labelIn = THREE.MathUtils.clamp((t - 1.6) / 1.2, 0, 1);
    labelsRef.current.forEach((el, i) => {
      if (!el) return;
      const o =
        labelIn *
        (1 - THREE.MathUtils.smoothstep(d, 0.02, 0.3)) *
        THREE.MathUtils.clamp((t - 1.6 - i * 0.12) / 0.8, 0, 1);
      el.style.opacity = String(o);
      el.style.pointerEvents = o > 0.3 ? "auto" : "none";
    });

    live.current = labelIn * (1 - THREE.MathUtils.smoothstep(d, 0.02, 0.3)) > 0.35;
    if (groupRef.current) groupRef.current.visible = leave > 0.001;
  });

  const pick = (n: StarNode) => {
    if (n.href) openExternal(n.href);
    else if (n.target) scrollToSection(sectionIndex(n.target));
  };

  return (
    <group ref={groupRef}>
      <lineSegments geometry={lineGeo} material={lineMat} />
      {points.map((pt, i) => {
        const labeled = i < nodes.length;
        const core = i === nodes.length; // first joint
        const s = labeled ? 0.46 : core ? 0.56 : 0.24;
        return (
          <group key={i} position={pt}>
            <sprite material={glowMat} scale={[s, s, 1]} />
            {(labeled || core) && <sprite material={rayMat} scale={[s * 2.3, s * 2.3, 1]} />}
            {labeled && (
              <mesh
                material={hitMat}
                onPointerOver={(e) => {
                  if (!live.current || e.pointerType !== "mouse") return;
                  e.stopPropagation();
                  hot.current = i;
                  document.body.style.cursor = "pointer";
                  hintStore.set({ title: nodes[i].label, action: nodes[i].href ? "Click to open" : "Click to go there" });
                }}
                onPointerOut={() => {
                  if (hot.current === i) hot.current = -1;
                  document.body.style.cursor = "";
                  hintStore.set(null);
                }}
                onClick={(e) => {
                  if (!live.current) return;
                  e.stopPropagation();
                  pick(nodes[i]);
                }}
              >
                <circleGeometry args={[0.62, 20]} />
              </mesh>
            )}
          </group>
        );
      })}
      {nodes.map((n, i) => (
        <Html key={n.label} position={points[i]} zIndexRange={[20, 10]} style={{ pointerEvents: "none" }}>
          <div
            ref={(el) => {
              labelsRef.current[i] = el;
            }}
            onClick={() => pick(n)}
            className="star-label"
            style={{ opacity: 0, transform: "translate(14px, -130%)" }}
          >
            {n.label}
            {n.href && <span className="star-label-out"> ↗</span>}
          </div>
        </Html>
      ))}
    </group>
  );
}
