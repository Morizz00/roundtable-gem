"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { scrollStore } from "@/lib/scroll";
import { warp } from "@/lib/interact";
import { STATIONS, stationPose } from "./stations";

const smoother = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

const BASE_FOV = 35;


/**
 * Flies the camera between stations. Holds still near each station (so the
 * copy can be read), then jumps straight ahead: the faster you scroll, the
 * wider the lens and the longer the star streaks, like dropping to lightspeed.
 */
export default function CameraRig({ reduced }: { reduced: boolean }) {
  const { camera, size } = useThree();
  const light = useRef<THREE.DirectionalLight>(null);
  const tmp = useMemo(
    () => ({
      c0: new THREE.Vector3(),
      l0: new THREE.Vector3(),
      c1: new THREE.Vector3(),
      l1: new THREE.Vector3(),
      cam: new THREE.Vector3(),
      look: new THREE.Vector3(),
      curLook: new THREE.Vector3(0, 0, -20),
      sun: new THREE.Vector3(),
      s1: new THREE.Vector3(),
    }),
    []
  );
  const first = useRef(true);
  const speed = useRef({ p: 0, v: 0 });

  useFrame((state, dt) => {
    const portrait = size.width / size.height < 0.9;
    const last = STATIONS.length - 1;
    let p = THREE.MathUtils.clamp(scrollStore.progress, 0, last);
    if (reduced) p = Math.round(p);

    const i0 = Math.floor(p);
    const i1 = Math.min(i0 + 1, last);
    const f = p - i0;
    const e = smoother(THREE.MathUtils.clamp((f - 0.1) / 0.8, 0, 1));

    stationPose(i0, portrait, tmp.c0, tmp.l0);
    stationPose(i1, portrait, tmp.c1, tmp.l1);
    tmp.cam.lerpVectors(tmp.c0, tmp.c1, e);

    // scroll speed in sections/second, smoothed; warp = speed while in transit
    const step = Math.min(dt, 0.1);
    const v = step > 0 ? Math.abs(scrollStore.progress - speed.current.p) / step : 0;
    speed.current.p = scrollStore.progress;
    speed.current.v = THREE.MathUtils.damp(speed.current.v, v, v > speed.current.v ? 8 : 3, step);
    const transit = Math.pow(Math.sin(Math.PI * e), 0.6);
    const target = reduced ? 0 : THREE.MathUtils.clamp(speed.current.v * 0.9, 0, 1) * transit;
    warp.value = THREE.MathUtils.damp(warp.value, target, target > warp.value ? 6 : 2.5, step);

    // aim = blended viewing direction of both stations (so the camera never
    // twists sideways mid-flight), so the camera never twists mid-jump
    tmp.l0.sub(tmp.c0);
    tmp.l1.sub(tmp.c1);
    tmp.look.lerpVectors(tmp.l0, tmp.l1, e).add(tmp.cam);

    // gentle pointer parallax
    if (!reduced) {
      tmp.cam.x += state.pointer.x * 0.35;
      tmp.cam.y += state.pointer.y * 0.22;
    }

    const lambda = reduced ? 50 : 3.2;
    if (first.current) {
      camera.position.copy(tmp.cam);
      tmp.curLook.copy(tmp.look);
      first.current = false;
    } else {
      camera.position.x = THREE.MathUtils.damp(camera.position.x, tmp.cam.x, lambda, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, tmp.cam.y, lambda, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, tmp.cam.z, lambda, dt);
      tmp.curLook.x = THREE.MathUtils.damp(tmp.curLook.x, tmp.look.x, lambda, dt);
      tmp.curLook.y = THREE.MathUtils.damp(tmp.curLook.y, tmp.look.y, lambda, dt);
      tmp.curLook.z = THREE.MathUtils.damp(tmp.curLook.z, tmp.look.z, lambda, dt);
    }
    camera.lookAt(tmp.curLook);

    // lens kick: the frame stretches as we accelerate
    const cam = camera as THREE.PerspectiveCamera;
    const fov = BASE_FOV + warp.value * 14;
    if (Math.abs(cam.fov - fov) > 0.01) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }

    // key light for the standard-material rocks follows the station mood
    if (light.current) {
      tmp.sun.set(...STATIONS[i0].sun).normalize();
      tmp.s1.set(...STATIONS[i1].sun).normalize();
      tmp.sun.lerp(tmp.s1, e).normalize().multiplyScalar(50);
      light.current.position.copy(camera.position).add(tmp.sun);
      light.current.target.position.copy(camera.position);
      light.current.target.updateMatrixWorld();
    }
  });

  return (
    <>
      <ambientLight intensity={0.035} color="#d8d2c8" />
      <directionalLight ref={light} intensity={2.3} color="#fff1dc" />
    </>
  );
}
