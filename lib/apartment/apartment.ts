import * as THREE from "three";
import { Ctx, glassBalustrade, glazedOpening } from "../building/components";
import { Bins, Frame, Rect, box, mulberry32, tube, wallWithHoles } from "../building/geom";
import { Materials, noShadowKeys } from "../building/materials";
import { APARTMENT_PALETTE } from "./palette";
import {
  BALCONY,
  BOUNDS,
  CAP_T,
  DOOR_H,
  DOOR_OPEN,
  DOORS,
  DoorSpec,
  ENTRANCE,
  EVIDENCE,
  EXT,
  EXTERIOR_WALLS,
  FIREBOX_H,
  FIREPLACE,
  FLOOR_Y,
  FLOORS,
  IN,
  INTERIOR_WALLS,
  LOGGIA,
  OUT,
  REAR_WINDOWS,
  SLAB_TOP,
  SLABS,
  TOP,
  WINDOW,
  WallSpec,
} from "./spec";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** Plan frames. Along x: u = x, w = z. Along z: u = −z, w = x (kept right-handed). */
const ALONG_X = Frame.world();
const ALONG_Z = Frame.facade(V(0, 0, 0), V(0, 0, -1), V(1, 0, 0));

/** Façade frames for glazing: outer face at w = 0, w pointing outwards. */
const REAR_FACE = Frame.facade(V(0, 0, OUT.rear), V(-1, 0, 0), V(0, 0, -1)); // u = −x
const LOGGIA_FACE = Frame.facade(V(LOGGIA.glazingOut, 0, 0), V(0, 0, -1), V(1, 0, 0)); // u = −z

const LINING = 0.02;
const LINING_PROUD = 0.008;

const isAlongX = (w: { x0: number; x1: number; z0: number; z1: number }) => w.x1 - w.x0 >= w.z1 - w.z0;

/** Local frame, u-range, w-range and a function mapping a plan coordinate along the wall to u. */
function wallFrame(w: WallSpec) {
  if (isAlongX(w)) return { f: ALONG_X, u0: w.x0, u1: w.x1, w0: w.z0, w1: w.z1, u: (a: number) => a };
  return { f: ALONG_Z, u0: -w.z1, u1: -w.z0, w0: w.x0, w1: w.x1, u: (a: number) => -a };
}

const holeRect = (wf: ReturnType<typeof wallFrame>, h: { a0: number; a1: number; v0: number; v1: number }): Rect => {
  const ua = wf.u(h.a0);
  const ub = wf.u(h.a1);
  return { u0: Math.min(ua, ub), u1: Math.max(ua, ub), v0: h.v0 === 0 ? SLAB_TOP - 0.001 : FLOOR_Y + h.v0, v1: FLOOR_Y + h.v1 };
};

/** A wall from the slab to the cut height, its openings cut through, with a dark cap on top. */
function wall(bins: Bins, w: WallSpec, occluders: THREE.Box3[]): void {
  const wf = wallFrame(w);
  const holes = (w.holes ?? []).map((h) => holeRect(wf, h));
  wallWithHoles(bins, "wall", wf.f, { u0: wf.u0, u1: wf.u1, v0: SLAB_TOP, v1: TOP }, wf.w0, wf.w1, holes);
  box(bins, "wallCap", wf.f, wf.u0, wf.u1, TOP, TOP + CAP_T, wf.w0, wf.w1);
  occluders.push(new THREE.Box3(V(w.x0, SLAB_TOP, w.z0), V(w.x1, TOP + CAP_T, w.z1)));
}

/** Painted lining around an interior door opening, standing a few millimetres proud of both wall faces. */
function doorLining(bins: Bins, d: DoorSpec, key: string): void {
  const f = d.axis === "x" ? ALONG_X : ALONG_Z;
  const u = d.axis === "x" ? (a: number) => a : (a: number) => -a;
  const ua = Math.min(u(d.a0), u(d.a1));
  const ub = Math.max(u(d.a0), u(d.a1));
  const w0 = d.face0 - LINING_PROUD;
  const w1 = d.face1 + LINING_PROUD;
  const head = FLOOR_Y + DOOR_H;
  box(bins, key, f, ua, ua + LINING, FLOOR_Y, head, w0, w1);
  box(bins, key, f, ub - LINING, ub, FLOOR_Y, head, w0, w1);
  box(bins, key, f, ua, ub, head - LINING, head, w0, w1);
}

/** Door leaf standing open, hinged on the face it opens towards, with lever handles on both sides. */
function doorLeaf(bins: Bins, d: DoorSpec): void {
  const thick = d.entrance ? 0.06 : 0.04;
  const width = d.a1 - d.a0 - 2 * LINING - 0.006;
  const along = d.axis === "x" ? V(1, 0, 0) : V(0, 0, 1);
  const across = d.axis === "x" ? V(0, 0, 1) : V(1, 0, 0);
  const hingeA = d.hinge ? d.a1 - LINING - 0.003 : d.a0 + LINING + 0.003;
  const face = d.swing > 0 ? d.face1 : d.face0;
  const th = THREE.MathUtils.degToRad(DOOR_OPEN);
  const dir = along.clone().multiplyScalar((d.hinge ? -1 : 1) * Math.cos(th)).addScaledVector(across, d.swing * Math.sin(th));
  const origin = (d.axis === "x" ? V(hingeA, 0, face) : V(face, 0, hingeA)).addScaledVector(across, d.swing * (thick / 2 + 0.004));
  const f = Frame.facade(origin, dir, V(-dir.z, 0, dir.x));
  const v0 = FLOOR_Y + 0.008;
  const v1 = FLOOR_Y + DOOR_H - LINING - 0.004;
  box(bins, d.entrance ? "entranceDoor" : "doorLeaf", f, 0, width, v0, v1, -thick / 2, thick / 2);
  const hu = width - 0.065;
  const hv = FLOOR_Y + 1.0;
  for (const s of [-1, 1]) {
    const w = s * (thick / 2);
    tube(bins, "steel", f, [[hu, hv, w], [hu, hv, w + s * 0.05], [hu - 0.12, hv, w + s * 0.05]], 0.009, 8);
    const rose = [w, w + s * 0.006];
    box(bins, "steel", f, hu - 0.025, hu + 0.025, hv - 0.025, hv + 0.025, Math.min(...rose), Math.max(...rose));
  }
}

/** Box helper in plan coordinates. */
const planBox = (bins: Bins, key: string, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => box(bins, key, ALONG_X, x0, x1, y0, y1, z0, z1);

function buildShell(ctx: Ctx, occluders: THREE.Box3[]): void {
  const { bins } = ctx;
  bins.section("Slab", () => {
    for (const s of SLABS) planBox(bins, "slab", s.x0, s.x1, 0, SLAB_TOP, s.z0, s.z1);
  });
  bins.section("Floors", () => {
    for (const f of FLOORS) planBox(bins, f.key, f.x0, f.x1, SLAB_TOP, FLOOR_Y, f.z0, f.z1);
    // slate thresholds under the outside doors, the full depth of the wall
    planBox(bins, "threshold", ENTRANCE.a0, ENTRANCE.a1, SLAB_TOP, FLOOR_Y + 0.006, IN.front, OUT.front + 0.02);
    planBox(bins, "threshold", LOGGIA.glazingIn - 0.01, LOGGIA.glazingOut + 0.03, SLAB_TOP, FLOOR_Y, LOGGIA.door[0], LOGGIA.door[1]);
  });
  bins.section("Walls/Exterior", () => EXTERIOR_WALLS.forEach((w) => wall(bins, w, occluders)));
  bins.section("Walls/Interior", () => INTERIOR_WALLS.forEach((w) => wall(bins, w, occluders)));
}

function buildOpenings(ctx: Ctx): void {
  const { bins } = ctx;
  bins.section("Windows", () => {
    for (const w of REAR_WINDOWS) {
      glazedOpening(ctx, REAR_FACE, { u0: -w.a1, u1: -w.a0, v0: FLOOR_Y + WINDOW.sill, v1: FLOOR_Y + WINDOW.head }, { inset: 0.1, sill: true, panels: w.panels, wallT: EXT });
    }
    const wallT = LOGGIA.glazingOut - LOGGIA.glazingIn;
    glazedOpening(ctx, LOGGIA_FACE, { u0: -LOGGIA.window[1], u1: -LOGGIA.window[0], v0: FLOOR_Y + BALCONY.windowSill, v1: FLOOR_Y + WINDOW.head }, { inset: 0.03, sill: true, panels: 2, wallT });
    glazedOpening(ctx, LOGGIA_FACE, { u0: -LOGGIA.door[1], u1: -LOGGIA.door[0], v0: FLOOR_Y, v1: FLOOR_Y + BALCONY.doorHead }, { inset: 0.03, panels: 2, door: true, sliding: true, wallT });
  });
  bins.section("Doors", () => {
    for (const d of DOORS) {
      doorLining(bins, d, d.entrance ? "frame" : "lining");
      doorLeaf(bins, d);
    }
  });
}

function buildBalcony(ctx: Ctx): void {
  const { bins } = ctx;
  bins.section("Balcony", () => {
    const z0 = LOGGIA.rearPier[1];
    const z1 = LOGGIA.frontPier[0];
    planBox(bins, "paving", LOGGIA.glazingOut, LOGGIA.rail + 0.02, SLAB_TOP, FLOOR_Y - 0.012, z0, z1);
    const deck = FLOOR_Y - 0.012;
    // railing along the outer edge, stanchions on the inside (as on the building's balconies)
    glassBalustrade(ctx, ALONG_Z, [{ a: [-z1 + 0.03, LOGGIA.rail], b: [-z0 - 0.03, LOGGIA.rail], vBot: deck + 0.03 }], deck + BALCONY.railTop);
  });
}

function buildFireplace(ctx: Ctx, occluders: THREE.Box3[]): void {
  const { bins } = ctx;
  const B = FIREPLACE.breast;
  const F = FIREPLACE.firebox;
  const S = FIREPLACE.surround;
  bins.section("Fireplace", () => {
    // chimney breast outside the front wall; the firebox is let into its first 14 cm
    wallWithHoles(bins, "wall", ALONG_X, { u0: B.x0, u1: B.x1, v0: SLAB_TOP, v1: TOP }, OUT.front, F.z1, [{ u0: F.x0, u1: F.x1, v0: SLAB_TOP - 0.001, v1: FLOOR_Y + FIREBOX_H }]);
    planBox(bins, "wall", B.x0, B.x1, SLAB_TOP, TOP, F.z1, B.z1);
    planBox(bins, "wallCap", B.x0, B.x1, TOP, TOP + CAP_T, OUT.front, B.z1);
    occluders.push(new THREE.Box3(V(B.x0, SLAB_TOP, OUT.front), V(B.x1, TOP + CAP_T, B.z1)));
    // soot-black firebox lining
    const t = 0.01;
    const fv1 = FLOOR_Y + FIREBOX_H;
    planBox(bins, "soot", F.x0, F.x1, FLOOR_Y, fv1, F.z1 - t, F.z1);
    planBox(bins, "soot", F.x0, F.x0 + t, FLOOR_Y, fv1, IN.front, F.z1);
    planBox(bins, "soot", F.x1 - t, F.x1, FLOOR_Y, fv1, IN.front, F.z1);
    planBox(bins, "soot", F.x0, F.x1, fv1 - t, fv1, IN.front, F.z1);
    // slate hearth, firebox floor and surround with a timber mantel shelf
    const hearthTop = FLOOR_Y + 0.035;
    planBox(bins, "hearth", S.x0, S.x1, SLAB_TOP, hearthTop, IN.front - FIREPLACE.hearthDepth, IN.front);
    planBox(bins, "hearth", F.x0, F.x1, SLAB_TOP, hearthTop, IN.front, F.z1);
    wallWithHoles(bins, "hearth", ALONG_X, { u0: S.x0, u1: S.x1, v0: hearthTop, v1: FLOOR_Y + S.height }, IN.front - 0.025, IN.front, [{ u0: F.x0, u1: F.x1, v0: hearthTop - 0.001, v1: fv1 }]);
    planBox(bins, "doorLeaf", S.x0 - 0.06, S.x1 + 0.06, FLOOR_Y + S.height, FLOOR_Y + S.height + 0.05, IN.front - 0.17, IN.front);
  });
}

/** Model-space centre of the footprint; the finished group is shifted so that it sits on the world origin. */
const CENTRE = V((BOUNDS.x0 + BOUNDS.x1) / 2, 0, (BOUNDS.z0 + BOUNDS.z1) / 2);

export interface ApartmentModel {
  group: THREE.Group;
  /** Wall volumes in model space, for label occlusion. */
  occluders: THREE.Box3[];
}

/**
 * Generate the apartment as an open-topped floor plan: no furniture, no ceiling.
 *
 * Scene graph (each leaf group holds one merged mesh per material):
 *   Apartment
 *   ├─ Slab
 *   ├─ Floors      oak, bathroom tiles, slate thresholds
 *   ├─ Walls       Exterior · Interior (white walls, dark cut tops)
 *   ├─ Windows     rear windows, balcony window and sliding door
 *   ├─ Doors       linings, open leaves, handles
 *   ├─ Balcony     pavers and glass railing
 *   └─ Fireplace   chimney breast, firebox, hearth, surround, mantel
 * The group's local coordinates are the plan metres of lib/apartment/spec.ts.
 */
export function buildApartment(materials: Materials): ApartmentModel {
  const bins = new Bins();
  const ctx: Ctx = { bins, rand: mulberry32(2025) };
  const occluders: THREE.Box3[] = [];
  buildShell(ctx, occluders);
  buildOpenings(ctx);
  buildBalcony(ctx);
  buildFireplace(ctx, occluders);
  const group = bins.build("Apartment", materials, noShadowKeys(APARTMENT_PALETTE));
  group.traverse((o) => {
    const ev = EVIDENCE[o.name];
    if (ev) o.userData.evidence = ev.status;
  });
  group.position.copy(CENTRE).negate();
  group.updateMatrixWorld(true);
  return { group, occluders };
}

/** Footprint in world units (contact shadow), including the chimney breast. */
export function apartmentFootprint(): THREE.Box3 {
  return new THREE.Box3(V(BOUNDS.x0, 0, BOUNDS.z0), V(BOUNDS.x1, 0, FIREPLACE.breast.z1)).translate(CENTRE.clone().negate());
}

/** The camera stays out of the walls' volume; above the cut height it is free, since there is no roof. */
export function apartmentKeepOut(clearance: number): { walls: THREE.Box3; roofTop: () => null; topExit: true } {
  const c = clearance;
  const walls = new THREE.Box3(V(BOUNDS.x0 - c, -1, BOUNDS.z0 - c), V(BOUNDS.x1 + c, TOP + c, FIREPLACE.breast.z1 + c)).translate(CENTRE.clone().negate());
  return { walls, roofTop: () => null, topExit: true };
}
