// Still renders of the apartment models with the website's models, materials and lighting,
// at any size and from any camera. Bundled to dist/renders.js by serve.mjs; driven from page.html.
import * as THREE from "three";
import { createMaterials } from "../../lib/building/materials";
import { MODELS } from "../../lib/viewer/models";
import { createEnvironment, createGround, createLights, direction, sunDirection } from "../../lib/viewer/environment";
import { collectFitPoints, fitToView, modelBounds } from "../../lib/viewer/framing";

type V3 = [number, number, number];
export interface Shot {
  model: string;
  w: number;
  h: number;
  /** Orbit view fitted to the model, as on the website. */
  azimuth?: number;
  elevation?: number;
  fov?: number;
  margin?: number;
  /** Free camera in plan metres (y = height above the ground). */
  eye?: V3;
  look?: V3;
  exposure?: number;
  sunAzimuth?: number;
  sunElevation?: number;
  shadowMap?: number;
  /** Hide the ground shadow catcher. */
  noGround?: boolean;
  /** Hide meshes with these material keys (e.g. "glass": doors and windows shown open). */
  hide?: string[];
}

interface Built {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  root: THREE.Group;
  points: Float32Array;
  ground: THREE.Object3D;
  key: string;
}
let cur: Built | null = null;

function build(s: Shot): Built {
  const key = [s.model, s.sunAzimuth, s.sunElevation, s.shadowMap].join("|");
  if (cur && cur.key === key) return cur;
  if (cur) {
    cur.renderer.dispose();
    cur.renderer.forceContextLoss();
  }
  const model = MODELS[s.model];
  if (!model) throw new Error("no model " + s.model);
  const L = { ...model.config.lighting };
  if (s.sunAzimuth !== undefined) L.sunAzimuth = s.sunAzimuth;
  if (s.sunElevation !== undefined) L.sunElevation = s.sunElevation;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = model.config.render.exposure;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  scene.environment = createEnvironment(renderer, sunDirection(L));
  scene.environmentIntensity = L.environmentIntensity;
  const aniso = Math.min(16, renderer.capabilities.getMaxAnisotropy());
  const root = model.build(createMaterials(aniso, model.palette)).group;
  scene.add(root);
  root.updateMatrixWorld(true);
  const bounds = modelBounds(root);
  const ground = createGround(model.footprint(), model.config.ground);
  scene.add(ground);
  const { sun, hemi, bounce } = createLights(bounds, s.shadowMap ?? 4096, L);
  scene.add(sun, sun.target, hemi, bounce, bounce.target);
  cur = { renderer, scene, root, points: collectFitPoints(root, model.fitCell), ground, key };
  return cur;
}

/** Render one shot; returns the WebGL canvas (transparent background). */
function shot(s: Shot): HTMLCanvasElement {
  const b = build(s);
  const { renderer, scene, root } = b;
  renderer.setSize(s.w, s.h, false);
  renderer.toneMappingExposure = s.exposure ?? MODELS[s.model].config.render.exposure;
  b.ground.visible = !s.noGround;
  const hide = new Set(s.hide ?? []);
  root.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) o.visible = !hide.has(o.name);
  });
  const cfg = MODELS[s.model].config;
  const camera = new THREE.PerspectiveCamera(s.fov ?? cfg.lens.fov, s.w / s.h, 0.05, 400);
  if (s.eye && s.look) {
    // plan metres → world: the model group is shifted by root.position
    const o = root.position;
    camera.position.set(s.eye[0] + o.x, s.eye[1], s.eye[2] + o.z);
    camera.lookAt(s.look[0] + o.x, s.look[1], s.look[2] + o.z);
  } else {
    const dir = direction(s.azimuth ?? cfg.start.azimuth, s.elevation ?? cfg.start.elevation);
    const fit = fitToView(b.points, dir, camera.fov, camera.aspect, s.margin ?? 0.06);
    camera.position.copy(fit.target).addScaledVector(dir, fit.distance);
    camera.lookAt(fit.target);
  }
  camera.updateProjectionMatrix();
  renderer.shadowMap.needsUpdate = true;
  renderer.render(scene, camera);
  return renderer.domElement;
}

function stats(model: string) {
  const t0 = performance.now();
  const m = MODELS[model];
  const g = m.build(createMaterials(1, m.palette)).group;
  const ms = performance.now() - t0;
  let meshes = 0;
  let tris = 0;
  let furnTris = 0;
  g.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    meshes++;
    const n = (mesh.geometry.index ? mesh.geometry.index.count : mesh.geometry.attributes.position.count) / 3;
    tris += n;
    let p: THREE.Object3D | null = mesh.parent;
    while (p) { if (p.name === "Furniture") { furnTris += n; break; } p = p.parent; }
  });
  return { meshes, tris, furnTris, buildMs: Math.round(ms) };
}

(window as unknown as { R: unknown }).R = { shot, stats, THREE };
