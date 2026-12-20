"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { getTier, hasWebGL, prefersReducedMotion, type Tier } from "@/lib/device";
import { scrollStore } from "@/lib/scroll";
import { BODY, FOG, STATIONS } from "./stations";
import { aboutFigure, mapFigure } from "@/content/site";
import CameraRig from "./CameraRig";
import Station from "./Station";
import Starfield from "./Starfield";
import Nebula from "./Nebula";
import Constellation from "./Constellation";
import Planet from "./bodies/Planet";
import Orbit from "./bodies/Orbit";
import Asteroid from "./bodies/Asteroid";
import BlackHole from "./bodies/BlackHole";
import Ring from "./bodies/Ring";
import Slab from "./bodies/Slab";
import Galaxy from "./bodies/Galaxy";
import Horizon from "./bodies/Horizon";
import Grab from "./Grab";
import WarpStreaks from "./WarpStreaks";
import Effects from "./Effects";

const FOV = 35;

/** debug: ?fx=off renders without bloom/vignette */
const noFx = () => typeof window !== "undefined" && new URLSearchParams(window.location.search).get("fx") === "off";

/**
 * While the opaque hero backdrop covers the canvas there is nothing to see, so
 * stop rendering until the visitor starts scrolling into the journey.
 */
function PauseUnderHero() {
  const setFrameloop = useThree((s) => s.setFrameloop);
  useEffect(() => {
    let mode: "always" | "demand" | null = null;
    return scrollStore.subscribe((p) => {
      const next = p < 0.04 ? "demand" : "always";
      if (next !== mode) {
        mode = next;
        setFrameloop(next);
      }
    });
  }, [setFrameloop]);
  return null;
}

/** Compile every station's shaders up front so crossing stations never hitches. */
function Precompile() {
  const { gl, scene, camera } = useThree();
  useEffect(() => {
    const hidden: { visible: boolean }[] = [];
    scene.traverse((o) => {
      if (!o.visible) {
        hidden.push(o);
        o.visible = true;
      }
    });
    gl.compile(scene, camera);
    hidden.forEach((o) => (o.visible = false));
  }, [gl, scene, camera]);
  return null;
}

/** RoundtableCI's moons: Sage, Reflections, Athena, on one tilted plane */
function Moons({ sun, seg }: { sun: [number, number, number]; seg: number }) {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (g.current) g.current.rotation.y += dt * 0.07;
  });
  return (
    <group rotation={[0.32, 0, 0.26]}>
      <Orbit rx={3.7} ry={3.7} rotation={[Math.PI / 2, 0, 0]} opacity={0.2} />
      <Orbit rx={4.7} ry={4.7} rotation={[Math.PI / 2, 0, 0]} opacity={0.1} dashed />
      <group ref={g}>
        <Planet position={[3.7, 0, 0]} radius={0.3} sun={sun} seed={2.2} atmosphere={0} segments={seg} />
        <Planet position={[-2.1, 0, 3.05]} radius={0.22} sun={sun} seed={6.6} atmosphere={0} segments={seg} />
        <Planet position={[-1.6, 0, -4.4]} radius={0.38} sun={sun} seed={3.7} atmosphere={0} segments={seg} />
      </group>
    </group>
  );
}

function World({ tier, reduced }: { tier: Tier; reduced: boolean }) {
  const low = tier === "low";
  const seg = low ? 64 : 128;
  const mapFade = useMemo(() => ({ current: 0 }), []);
  const aboutFade = useMemo(() => ({ current: 0 }), []);
  const endFade = useMemo(() => ({ current: 0 }), []);
  const sun = (i: number) => STATIONS[i].sun;
  const S_CONTACT: [number, number, number] = [0.1, 0.16, -1];

  return (
    <>
      <color attach="background" args={["#050505"]} />
      <fog attach="fog" args={["#000000", FOG.near, FOG.far]} />
      <CameraRig reduced={reduced} />
      <Starfield count={low ? 3200 : 8000} dust={low ? 2600 : 7500} />
      {!reduced && <WarpStreaks count={low ? 350 : 700} />}

      {/* 01 hero: drawn in the DOM (HeroSky + images); station 0 stays empty */}

      {/* 02 constellation */}
      <Station index={1} fade={mapFade} range={1}>
        <Nebula fade={mapFade} />
        <Constellation fov={FOV} station={1} figure={mapFigure} />
      </Station>

      {/* 03 RoundtableCI: its own logo tiled over a whole world, moons in motion */}
      <Station index={2}>
        <Grab station={2} position={BODY.roundtableci} radius={2.7} title="RoundtableCI" href="https://roundtableci.com/">
          <Planet position={[0, 0, 0]} radius={2.5} sun={sun(2)} seed={4.1} albedo={0.42} spin={0.09} tilt={0.3} logo="/logo/roundtableci.png" bump={0} segments={seg} lowRes={low} />
        </Grab>
        <group position={BODY.roundtableci}>
          <Moons sun={sun(2)} seg={48} />
        </group>
      </Station>

      {/* 04 PrepHelp: a ringed world carrying the landing page */}
      <Station index={3}>
        <Grab station={3} position={BODY.prephelp} radius={2.5} title="PrepHelp" href="https://prephelp.in/">
          <Planet position={[0, 0, 0]} radius={2.2} sun={sun(3)} seed={1.3} albedo={0.5} spin={0.09} tilt={0.3} logo="/logo/prephelp.svg" bump={0} segments={seg} lowRes={low} />
          <Ring inner={2.9} outer={4.5} rotation={[-1.22, 0.12, 0.42]} />
        </Grab>
      </Station>

      {/* 05 ContextIQ: the galaxy-core graph, seen through the event horizon */}
      <Station index={4}>
        <Grab station={4} position={BODY.contextiq} radius={1.9} title="ContextIQ" href="https://contextiq-three.vercel.app/">
          <BlackHole position={[0, 0, 0]} rocks={low ? 24 : 50} shot="/shots/contextiq.webp" />
        </Grab>
      </Station>

      {/* 06 Athena: a gold-framed screen inside an armillary of rings */}
      <Station index={5}>
        <Grab station={5} position={BODY.athena} radius={2.9} title="Athena" href="https://athena-ci.vercel.app/">
          <Slab shot="/shots/athena.webp" width={4.8} />
          <Ring inner={3.9} outer={4.0} rotation={[1.25, 0.2, 0.3]} strength={0.7} />
          <Ring inner={4.6} outer={4.66} rotation={[0.5, 0.9, -0.2]} strength={0.45} />
        </Grab>
      </Station>

      {/* 07 Grade Alpha: pages drifting through a debris field */}
      <Station index={6}>
        <Grab station={6} position={BODY.gradealpha} radius={2.9} title="Grade Alpha" href="https://grade-alpha-teal.vercel.app/">
          <Slab shot="/shots/grade-alpha.webp" width={4.6} phase={1.7} />
          <group rotation={[0.18, 0, 0.1]}>
            <Asteroid position={[0, 0, 0]} monolith={false} inner={3.4} debris={low ? 40 : 80} />
          </group>
        </Grab>
      </Station>

      {/* 08 ForkLore: a story-world globe, its forks in a ring */}
      <Station index={7}>
        <Grab station={7} position={BODY.forklore} radius={2.4} title="ForkLore" href="https://forklore.world/">
          <Planet position={[0, 0, 0]} radius={2.2} sun={sun(7)} seed={6.2} albedo={0.4} spin={0.12} tilt={0.25} shot="/shots/forklore.webp" shotWrap shotGain={1.25} bump={0} segments={seg} lowRes={low} />
          <group rotation={[1.18, 0, -0.3]}>
            <Asteroid position={[0, 0, 0]} monolith={false} inner={2.9} debris={low ? 50 : 90} />
          </group>
        </Grab>
      </Station>

      {/* 09 Research: a spiral galaxy of measurements */}
      <Station index={8}>
        <group position={BODY.research}>
          <Galaxy count={low ? 3500 : 7000} radius={5.6} />
        </group>
      </Station>

      {/* 10 Client work: a restaurant site floating in its own frame */}
      <Station index={9}>
        <Grab station={9} position={BODY.freelance} radius={2.9} title="Deccan Elite" href="https://der-seven.vercel.app/">
          <Slab shot="/shots/deccan-elite.webp" width={4.8} phase={0.6} gain={0.85} />
        </Grab>
      </Station>

      {/* 11 About: socials as a constellation (copy on the left, stars on the right) */}
      <Station index={10} fade={aboutFade} range={1}>
        <Nebula fade={aboutFade} />
        <Constellation fov={FOV} station={10} figure={aboutFigure} brightness={0.9} />
      </Station>

      {/* 12 Contact: sunrise over a limb. It sits well off the flight axis so the
          camera can never fly into it on the way to the finale. */}
      <Station index={11}>
        <Planet
          position={[13, -15, -30]}
          radius={11}
          sun={S_CONTACT}
          seed={12.7}
          bump={0.16}
          lowRes={low}
          albedo={0.38}
          rimStrength={0.9}
          rimPower={9}
          atmosphere={0.6}
          atmosphereScale={1.03}
          spin={0.003}
          tilt={0.1}
          segments={seg}
        />
      </Station>

      {/* 13 finale: dusk over a mountain lake */}
      <Station index={12} fade={endFade} range={1.2}>
        <Horizon position={[0, 0, -30]} fade={endFade} />
      </Station>

      {!low && !reduced && !noFx() && <Effects />}
      <Precompile />
      <PauseUnderHero />
    </>
  );
}

function StaticSky() {
  return (
    <div
      className="fixed inset-0 z-0"
      aria-hidden
      style={{
        background:
          "radial-gradient(1px 1px at 20% 30%, #fff8, transparent), radial-gradient(1px 1px at 70% 20%, #fff6, transparent), radial-gradient(1.5px 1.5px at 45% 60%, #fffa, transparent), radial-gradient(1px 1px at 80% 75%, #fff5, transparent), radial-gradient(900px 500px at 70% 40%, #1a1714, #050505 70%)",
      }}
    />
  );
}

export default function Universe() {
  const [env, setEnv] = useState<{ tier: Tier; reduced: boolean; webgl: boolean } | null>(null);

  useEffect(() => {
    setEnv({ tier: getTier(), reduced: prefersReducedMotion(), webgl: hasWebGL() });
  }, []);

  if (!env) return null;
  if (!env.webgl) return <StaticSky />;

  const low = env.tier === "low";
  return (
    <div className="fixed inset-0 z-0" aria-hidden>
      <Canvas
        dpr={low ? [1, 1.25] : [1, 1.6]}
        camera={{ fov: FOV, near: 0.1, far: 400, position: [0, 0, 0] }}
        gl={{ antialias: low, alpha: false, powerPreference: "high-performance", stencil: false }}
        style={{ background: "#050505" }}
      >
        <Suspense fallback={null}>
          <World tier={env.tier} reduced={env.reduced} />
        </Suspense>
      </Canvas>
    </div>
  );
}
