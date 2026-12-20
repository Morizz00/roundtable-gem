import * as THREE from "three";

/**
 * World layout. Each section owns a "station" spaced GAP units down -Z. The gap
 * is short enough that the next body is already visible, small and dim, while
 * you are still reading the current one, so the journey is one continuous
 * flight instead of cuts between scenes. Fog fades the bodies you leave.
 *
 * Copy alternates sides (content/site.ts `side`), so bodies alternate too:
 * positive x = right of frame, negative x = left.
 */
export const GAP = 62;
export const FOG = { near: 20, far: 84 };

type V3 = [number, number, number];

export type Station = {
  /** world-space key light direction (towards the light) used by standard materials */
  sun: V3;
  look: V3;
  portrait?: { cam?: V3; look?: V3 };
};

/** where each station's main body sits (station-local); copy takes the other side */
export const BODY = {
  roundtableci: [4.1, -0.5, -16] as V3,
  prephelp: [-4.3, 0.2, -16] as V3,
  contextiq: [3.9, 0.1, -16] as V3,
  athena: [-4.3, 0.2, -16] as V3,
  gradealpha: [4.2, 0, -16] as V3,
  forklore: [-4.0, 0.1, -16] as V3,
  research: [4.0, 0, -16] as V3,
  freelance: [-4.2, 0, -16] as V3,
};

const portraitOn = ([x, y, z]: V3, lift = 5.4, back = 7): { cam: V3; look: V3 } => ({
  cam: [x * 0.8, y, back],
  look: [x * 0.8, y + lift, z],
});

export const STATIONS: Station[] = [
  /* 0 hero (drawn in the DOM) */ { sun: [0.5, 0.25, -1], look: [0, 0, -20] },
  /* 1 map / constellation */ { sun: [0.4, 0.6, -0.7], look: [0, 0, -20] },
  /* 2 roundtableci */ { sun: [0.55, 0.6, -0.55], look: [0, 0, -16], portrait: portraitOn(BODY.roundtableci, 5.6, 8) },
  /* 3 prephelp */ { sun: [0.6, 0.5, -0.6], look: [0, 0, -16], portrait: portraitOn(BODY.prephelp, 5.4, 8) },
  /* 4 contextiq */ { sun: [0.3, 0.5, -0.8], look: [0, 0, -16], portrait: portraitOn(BODY.contextiq, 5.4, 7) },
  /* 5 athena */ { sun: [0.6, 0.5, -0.6], look: [0, 0, -16], portrait: portraitOn(BODY.athena, 5.4, 7) },
  /* 6 gradealpha */ { sun: [0.4, 0.6, -0.7], look: [0, 0, -16], portrait: portraitOn(BODY.gradealpha, 5.4, 7) },
  /* 7 forklore */ { sun: [0.7, 0.45, -0.75], look: [0, 0, -15], portrait: portraitOn(BODY.forklore, 5.4, 8) },
  /* 8 research */ { sun: [0.4, 0.6, -0.7], look: [0, 0, -16], portrait: portraitOn(BODY.research, 5.4, 7) },
  /* 9 freelance */ { sun: [0.5, 0.5, -0.7], look: [0, 0, -16], portrait: portraitOn(BODY.freelance, 5.4, 7) },
  /* 10 about: social-link constellation (laid out against this exact pose) */ { sun: [0.4, 0.6, -0.7], look: [0, 0, -20] },
  /* 11 contact */ {
    sun: [0.25, 0.9, -1],
    look: [0, 0, -16],
    portrait: { cam: [3, -1, 4], look: [3, 5, -16] },
  },
  /* 12 end: dusk over a lake */ { sun: [0.3, 0.1, -1], look: [0, 0, -30], portrait: { look: [3.4, 0, -30] } },
];

export const stationOrigin = (i: number) => new THREE.Vector3(0, 0, -i * GAP);

const tmpA = new THREE.Vector3();
const tmpB = new THREE.Vector3();

export function stationPose(i: number, portrait: boolean, outCam: THREE.Vector3, outLook: THREE.Vector3) {
  const s = STATIONS[i];
  const o = stationOrigin(i);
  const cam = (portrait && s.portrait?.cam) || [0, 0, 0];
  const look = (portrait && s.portrait?.look) || s.look;
  outCam.copy(o).add(tmpA.set(cam[0], cam[1], cam[2]));
  outLook.copy(o).add(tmpB.set(look[0], look[1], look[2]));
}
