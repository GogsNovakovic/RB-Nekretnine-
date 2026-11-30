// Photographic eye-level views inside the apartments, path traced on the GPU
// (three-gpu-pathtracer): daylight from the sun and the sky comes in through the
// windows and bounces round the rooms, and ceiling downlights light rooms without a window.
// A guided denoiser (denoise.ts) cleans up the remaining grain.
// Bundled to dist/interiors.js by serve.mjs; driven from rooms.html with the cameras in rooms.js.
//
// The website's models are open-topped cutaways. Here each one gets a ceiling, the
// glass becomes real thin glass that lets the sun through, and furniture edges are rounded.
import * as THREE from "three";
import { ShapedAreaLight, WebGLPathTracer } from "three-gpu-pathtracer";
import { buildApartment } from "../../lib/apartment/apartment";
import { ONE_BED } from "../../lib/apartment/layouts/oneBed";
import { THREE_BED } from "../../lib/apartment/layouts/threeBed";
import { TWO_BED } from "../../lib/apartment/layouts/twoBed";
import { APARTMENT_PALETTE } from "../../lib/apartment/palette";
import { FLOOR_Y, Layout, TOP } from "../../lib/apartment/spec";
import { createMaterials } from "../../lib/building/materials";
import { Denoiser } from "./denoise";

const LAYOUTS: Record<string, Layout> = { A: ONE_BED, B: TWO_BED, C: THREE_BED };

/** Doors shut for the photos (wall name @ opening start): utility, storage and closet doors, and Type C's outside laundry door. */
const CLOSED: Record<string, string[]> = {
  B: ["Utility+Bathroom|Hall@4.942"],
  C: ["Master+EnSuite+Storage+Kitchen|Hall@6.453", "CoatClosetFront@3.414", "Hall|Bedrooms@0", "Left@6.42"],
};

type P2 = [number, number];
export interface RoomShot {
  /** Apartment type: A (one bedroom), B (two), C (three). */
  type: string;
  w: number;
  h: number;
  /** Where the photographer stands, in plan metres (x, z). */
  at: P2;
  /** Plan point the camera faces; the camera is level, so vertical lines stay vertical. */
  look: P2;
  /** Eye height above the finished floor (m). */
  eye?: number;
  /** Vertical field of view (degrees). 60 is about a 20 mm lens on full frame at 3:2. */
  fov?: number;
  /** Vertical lens shift, as a fraction of the frame height; positive shows more floor. */
  shift?: number;
  /** Doors also shut for this view (wall name @ opening start): the door the photographer has closed behind them. */
  closed?: string[];
  /** Ceiling downlights switched on, in plan metres (x, z). */
  lights?: P2[];
  /** Luminance of each downlight's diffuser (default 60). */
  lightLevel?: number;
  /** Direction towards the sun (as config.ts: azimuth 0 = towards +z, 90 = towards +x). */
  sun?: { azimuth: number; elevation: number; intensity?: number };
  exposure?: number;
  /** White balance multipliers (linear RGB): daylight from a blue sky reads cold without it. */
  wb?: [number, number, number];
  samples: number;
  /** Denoiser steps (0 = off; 5 reaches 16 px). */
  denoise?: number;
}

const SUN = { azimuth: 38, elevation: 34, intensity: 4.2 };
const deg = THREE.MathUtils.degToRad;

/** Direction towards the sun, in world axes. */
function sunVector(s: { azimuth: number; elevation: number }): THREE.Vector3 {
  const a = deg(s.azimuth);
  const e = deg(s.elevation);
  return new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e));
}

/**
 * A clear Mediterranean sky over the sea, as an HDR equirectangular map: deep blue at the
 * zenith, a bright haze at the horizon and a glow round the sun; below the horizon the
 * sea, darker straight down and brighter towards the horizon where it reflects the sky.
 * It lights the rooms through the windows and is what the windows show.
 */
function skyTexture(sunDir: THREE.Vector3): THREE.DataTexture {
  const W = 1024;
  const H = 512;
  const data = new Float32Array(W * H * 4);
  const zenith = new THREE.Color(0.16, 0.34, 0.78);
  const haze = new THREE.Color(0.86, 0.9, 0.96);
  const deep = new THREE.Color(0.035, 0.11, 0.19);
  const shore = new THREE.Color(0.42, 0.53, 0.62);
  const glow = new THREE.Color(1.0, 0.92, 0.8);
  const c = new THREE.Color();
  const d = new THREE.Vector3();
  for (let j = 0; j < H; j++) {
    // DataTexture rows run bottom-up: row 0 looks straight down
    const el = ((j + 0.5) / H - 0.5) * Math.PI;
    for (let i = 0; i < W; i++) {
      const phi = ((i + 0.5) / W - 0.5) * 2 * Math.PI;
      d.set(Math.cos(phi) * Math.cos(el), Math.sin(el), Math.sin(phi) * Math.cos(el));
      if (el >= 0) {
        const t = Math.pow(1 - Math.sin(el), 3.2);
        c.copy(zenith).lerp(haze, t).multiplyScalar(1.15);
        const g = Math.max(0, d.dot(sunDir));
        const k = 0.5 * Math.pow(g, 6) + 3 * Math.pow(g, 48);
        c.r += glow.r * k;
        c.g += glow.g * k;
        c.b += glow.b * k;
      } else {
        const t = Math.pow(1 - Math.sin(-el), 9);
        c.copy(deep).lerp(shore, t);
      }
      const o = (j * W + i) * 4;
      data[o] = c.r;
      data[o + 1] = c.g;
      data[o + 2] = c.b;
      data[o + 3] = 1;
    }
  }
  const tex = new THREE.DataTexture(data, W, H, THREE.RGBAFormat, THREE.FloatType);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

interface Stage {
  /** Apartment type and the doors shut, which fix the geometry. */
  key: string;
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  root: THREE.Group;
  camera: THREE.PerspectiveCamera;
  sun: THREE.DirectionalLight;
  lamps: THREE.Group;
  pt: WebGLPathTracer;
  denoiser: Denoiser;
  sunKey: string;
  traced: boolean;
}
let stage: Stage | null = null;

/** Materials for path tracing: the website's, with real thin glass that lets the sun through. */
function materials(): ReturnType<typeof createMaterials> {
  const m = createMaterials(8, APARTMENT_PALETTE);
  const glass = (tint: string, roughness: number) => {
    const g = new THREE.MeshPhysicalMaterial({ color: tint, metalness: 0, roughness, transmission: 1, ior: 1.52, thickness: 0, side: THREE.DoubleSide });
    // three-gpu-pathtracer: shadow rays pass through, so sunlight reaches the rooms
    (g as unknown as { castShadow: boolean }).castShadow = false;
    return g;
  };
  // leaves are single sheets, seen from both sides
  for (const k of ["leaf", "oliveLeaf", "lavender"]) m[k].side = THREE.DoubleSide;
  m.glass = glass("#f4f8f7", 0);
  m.railGlass = glass("#eef4f3", 0.02);
  for (const [k, v] of Object.entries(m)) v.name = k;
  return m;
}

/** A painted ceiling over the whole shell, 2.6 m above the finished floor. */
function ceiling(layout: Layout): THREE.Mesh {
  const r = layout.exterior.reduce((a, w) => ({ x0: Math.min(a.x0, w.x0), x1: Math.max(a.x1, w.x1), z0: Math.min(a.z0, w.z0), z1: Math.max(a.z1, w.z1) }), {
    x0: Infinity,
    x1: -Infinity,
    z0: Infinity,
    z1: -Infinity,
  });
  const t = 0.25;
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(r.x1 - r.x0, t, r.z1 - r.z0), new THREE.MeshStandardMaterial({ color: "#f6f5f1", roughness: 0.92 }));
  mesh.position.set((r.x0 + r.x1) / 2, TOP + t / 2, (r.z0 + r.z1) / 2);
  mesh.name = "ceiling";
  return mesh;
}

function setup(type: string, shut: string[] = []): Stage {
  const closed = [...(CLOSED[type] ?? []), ...shut];
  const key = `${type}|${closed.join(",")}`;
  if (stage && stage.key === key) return stage;
  if (stage) {
    stage.pt.dispose();
    stage.renderer.dispose();
    stage.renderer.forceContextLoss();
  }
  const layout = LAYOUTS[type];
  if (!layout) throw new Error("no apartment type " + type);
  const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;

  const scene = new THREE.Scene();
  const root = buildApartment(layout, materials(), {
    bevel: 0.006,
    fine: true,
    // as a photographer would: room doors right open, cupboards and outside doors shut
    doorAngle: (wall, a0) => (closed.includes(`${wall}@${a0}`) ? 0 : 90),
  }).group;
  root.add(ceiling(layout));
  scene.add(root);
  root.updateMatrixWorld(true);

  const sun = new THREE.DirectionalLight("#fff3e2", SUN.intensity);
  scene.add(sun, sun.target);
  const lamps = new THREE.Group();
  scene.add(lamps);

  const camera = new THREE.PerspectiveCamera(60, 1.5, 0.05, 200);
  const pt = new WebGLPathTracer(renderer);
  pt.bounces = 7;
  pt.filterGlossyFactor = 0.4;
  pt.tiles.set(3, 3);
  pt.renderDelay = 0;
  pt.minSamples = 0;
  pt.fadeDuration = 0;
  pt.rasterizeScene = false;
  pt.renderToCanvas = false;
  pt.textureSize.set(1024, 1024);

  stage = { key, renderer, scene, root, camera, sun, lamps, pt, denoiser: new Denoiser(renderer), sunKey: "", traced: false };
  return stage;
}

const tick = () => new Promise<void>((r) => setTimeout(r, 0));

/** Path trace one room view; resolves with the canvas holding the finished, tone-mapped image. */
async function render(s: RoomShot, progress?: (samples: number) => void): Promise<HTMLCanvasElement> {
  const st = setup(s.type, s.closed);
  const { renderer, scene, root, camera, sun, lamps, pt } = st;
  renderer.setSize(s.w, s.h, false);
  renderer.toneMappingExposure = s.exposure ?? 1;
  const o = root.position; // plan metres → world

  // sun and sky
  const sd = { ...SUN, ...s.sun };
  const dir = sunVector(sd);
  sun.intensity = sd.intensity;
  sun.position.copy(dir).multiplyScalar(60);
  sun.target.position.set(0, 0, 0);
  const sunKey = `${sd.azimuth}|${sd.elevation}`;
  const newSky = st.sunKey !== sunKey;
  if (newSky) {
    const old = scene.environment;
    scene.environment = scene.background = skyTexture(dir);
    scene.environmentIntensity = 1;
    scene.backgroundIntensity = 1;
    old?.dispose();
    st.sunKey = sunKey;
  }

  // downlights: warm-white circular diffusers just under the ceiling, facing down
  lamps.clear();
  for (const [x, z] of s.lights ?? []) {
    const l = new ShapedAreaLight("#ffeedd", s.lightLevel ?? 60, 0.13, 0.13); // about 3800 K
    l.isCircular = true;
    l.position.set(x + o.x, TOP - 0.004, z + o.z);
    lamps.add(l);
    l.lookAt(x + o.x, 0, z + o.z);
  }
  scene.updateMatrixWorld(true);

  // level camera at eye height, with a vertical lens shift instead of tilting
  const eye = FLOOR_Y + (s.eye ?? 1.6);
  camera.fov = s.fov ?? 60;
  camera.aspect = s.w / s.h;
  camera.position.set(s.at[0] + o.x, eye, s.at[1] + o.z);
  camera.lookAt(s.look[0] + o.x, eye, s.look[1] + o.z);
  camera.updateMatrixWorld();
  camera.updateProjectionMatrix();
  camera.projectionMatrix.elements[9] = -2 * (s.shift ?? 0.12);
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();

  if (!st.traced) {
    pt.setScene(scene, camera);
    st.traced = true;
  } else {
    pt.updateCamera();
    pt.updateLights();
    if (newSky) pt.updateEnvironment();
  }
  pt.reset();

  // accumulate; a one-pixel read each sample keeps the CPU in step with the GPU
  const px = new Float32Array(4);
  const half = Math.floor(s.samples / 2);
  let last = 0;
  let kept = false;
  while (pt.samples < s.samples) {
    pt.renderSample();
    const n = Math.floor(pt.samples);
    if (n !== last) {
      last = n;
      renderer.readRenderTargetPixels(pt.target, 0, 0, 1, 1, px);
      if (n >= half && !kept) {
        st.denoiser.keepHalf(pt.target.texture, s.w, s.h);
        kept = true;
      }
      progress?.(n);
    }
    await tick();
  }

  st.denoiser.finish(pt.target.texture, scene, camera, s.w, s.h, {
    iterations: s.denoise ?? 5,
    wb: s.wb ?? [1.08, 1.0, 0.86],
    hide: (m) => m.name === "glass" || m.name === "railGlass",
  });
  return renderer.domElement;
}

(window as unknown as { PT: unknown }).PT = { render };
