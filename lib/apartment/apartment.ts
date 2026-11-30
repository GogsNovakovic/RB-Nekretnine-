import * as THREE from "three";
import { Ctx, Detail, glassBalustrade, glazedOpening } from "../building/components";
import { Bins, Frame, Rect as UVRect, box, mulberry32, tube, wallWithHoles } from "../building/geom";
import { Materials, noShadowKeys } from "../building/materials";
import { furnish } from "./furniture";
import { ALONG_X, ALONG_Z, V, planBox } from "./kit";
import { APARTMENT_PALETTE } from "./palette";
import { CAP_T, DECK_DROP, DOOR_H, DOOR_OPEN, FINISH_T, FLOOR_Y, Finish, GLAZED_DOOR_H, Layout, Opening, RAIL_TOP, Rect, SLAB_TOP, TOP, WINDOW, WallSpec } from "./spec";

const LINING = 0.02;
const LINING_PROUD = 0.008;
/** Scene sections that hang below the ground (stairwells): left out of the framing and the shadow fit. */
const BELOW_GROUND = ["Stairwell"];

const alongX = (r: Rect) => r.x1 - r.x0 >= r.z1 - r.z0;

/** Local frame of a wall, its u and w ranges, and the map from a plan coordinate along the wall to u. */
function wallFrame(w: WallSpec) {
  if (alongX(w)) return { f: ALONG_X, u0: w.x0, u1: w.x1, w0: w.z0, w1: w.z1, u: (a: number) => a };
  return { f: ALONG_Z, u0: -w.z1, u1: -w.z0, w0: w.x0, w1: w.x1, u: (a: number) => -a };
}

/** The opening's cut through the wall, in the wall's (u, v). */
function holeOf(o: Opening): { a0: number; a1: number; v0: number; v1: number } {
  switch (o.kind) {
    case "door":
      return { a0: o.a0, a1: o.a1, v0: 0, v1: DOOR_H };
    case "window":
      return { a0: o.a0, a1: o.a1, v0: o.sill ?? WINDOW.sill, v1: o.head ?? WINDOW.head };
    case "glazedDoor":
      return { a0: o.a0, a1: o.a1, v0: 0, v1: o.head ?? GLAZED_DOOR_H };
    case "hole":
      return { a0: o.a0, a1: o.a1, v0: o.v0, v1: o.v1 };
  }
}

/** A wall from the slab to the cut height, its openings cut through, with a dark cap on top. */
function wall(bins: Bins, w: WallSpec, occluders: THREE.Box3[]): void {
  const wf = wallFrame(w);
  const holes: UVRect[] = (w.openings ?? []).map((o) => {
    const h = holeOf(o);
    const ua = wf.u(h.a0);
    const ub = wf.u(h.a1);
    return { u0: Math.min(ua, ub), u1: Math.max(ua, ub), v0: h.v0 === 0 ? SLAB_TOP - 0.001 : FLOOR_Y + h.v0, v1: FLOOR_Y + h.v1 };
  });
  wallWithHoles(bins, "wall", wf.f, { u0: wf.u0, u1: wf.u1, v0: SLAB_TOP, v1: TOP }, wf.w0, wf.w1, holes);
  box(bins, "wallCap", wf.f, wf.u0, wf.u1, TOP, TOP + CAP_T, wf.w0, wf.w1);
  occluders.push(new THREE.Box3(V(w.x0, SLAB_TOP, w.z0), V(w.x1, TOP + CAP_T, w.z1)));
}

/** Paint or tiles on one face of a named wall, a few millimetres proud, with the wall's openings cut out. */
function finish(bins: Bins, walls: Map<string, WallSpec>, f: Finish): void {
  const w = walls.get(f.wall);
  if (!w) throw new Error(`Finish on unknown wall "${f.wall}"`);
  const wf = wallFrame(w);
  const ua = wf.u(f.a0);
  const ub = wf.u(f.a1);
  const v0 = FLOOR_Y + (f.v0 ?? 0);
  const v1 = Math.min(TOP, FLOOR_Y + (f.v1 ?? TOP - FLOOR_Y));
  const holes: UVRect[] = (w.openings ?? []).map((o) => {
    const h = holeOf(o);
    const a = wf.u(h.a0);
    const b = wf.u(h.a1);
    return { u0: Math.min(a, b), u1: Math.max(a, b), v0: h.v0 === 0 ? v0 - 0.001 : FLOOR_Y + h.v0, v1: FLOOR_Y + h.v1 };
  });
  const [w0, w1] = f.side > 0 ? [wf.w1, wf.w1 + FINISH_T] : [wf.w0 - FINISH_T, wf.w0];
  wallWithHoles(bins, f.key, wf.f, { u0: Math.min(ua, ub), u1: Math.max(ua, ub), v0, v1 }, w0, w1, holes);
}

/** Façade frame on the outer face of an exterior wall: u along the wall, w outwards (as glazedOpening expects), and the map to u. */
function outerFrame(w: WallSpec): { f: Frame; u: (a: number) => number } {
  if (alongX(w)) {
    return w.out === 1
      ? { f: Frame.facade(V(0, 0, w.z1), V(1, 0, 0), V(0, 0, 1)), u: (a) => a }
      : { f: Frame.facade(V(0, 0, w.z0), V(-1, 0, 0), V(0, 0, -1)), u: (a) => -a };
  }
  return w.out === 1
    ? { f: Frame.facade(V(w.x1, 0, 0), V(0, 0, -1), V(1, 0, 0)), u: (a) => -a }
    : { f: Frame.facade(V(w.x0, 0, 0), V(0, 0, 1), V(-1, 0, 0)), u: (a) => a };
}

/** Windows and glazed doors: frames, sashes, glass and sills, set into the wall from its outer face. */
function glazing(ctx: Ctx, w: WallSpec): void {
  const thick = alongX(w) ? w.z1 - w.z0 : w.x1 - w.x0;
  const inset = thick >= 0.2 ? 0.1 : 0.03;
  for (const o of w.openings ?? []) {
    if (o.kind !== "window" && o.kind !== "glazedDoor") continue;
    if (!w.out) throw new Error(`Wall "${w.name}" has glazing but no outside side`);
    const { f, u } = outerFrame(w);
    const ua = u(o.a0);
    const ub = u(o.a1);
    const h = holeOf(o);
    const r: UVRect = { u0: Math.min(ua, ub), u1: Math.max(ua, ub), v0: FLOOR_Y + h.v0, v1: FLOOR_Y + h.v1 };
    if (o.kind === "window") glazedOpening(ctx, f, r, { inset, sill: true, panels: o.panels ?? 1, wallT: thick });
    else glazedOpening(ctx, f, r, { inset: Math.min(inset, 0.05), panels: o.panels ?? 2, door: true, sliding: o.sliding ?? false, wallT: thick });
  }
}

interface DoorGeom {
  axis: "x" | "z";
  a0: number;
  a1: number;
  face0: number;
  face1: number;
  swing: 1 | -1;
  hinge: 0 | 1;
  entrance: boolean;
  /** Opening angle (degrees). */
  open: number;
}

/** Painted (or, at the entrance, timber) lining around a door opening, standing a few millimetres proud of both faces. */
function doorLining(bins: Bins, d: DoorGeom): void {
  const f = d.axis === "x" ? ALONG_X : ALONG_Z;
  const u = d.axis === "x" ? (a: number) => a : (a: number) => -a;
  const ua = Math.min(u(d.a0), u(d.a1));
  const ub = Math.max(u(d.a0), u(d.a1));
  const w0 = d.face0 - LINING_PROUD;
  const w1 = d.face1 + LINING_PROUD;
  const head = FLOOR_Y + DOOR_H;
  const key = d.entrance ? "frame" : "lining";
  box(bins, key, f, ua, ua + LINING, FLOOR_Y, head, w0, w1);
  box(bins, key, f, ub - LINING, ub, FLOOR_Y, head, w0, w1);
  box(bins, key, f, ua, ub, head - LINING, head, w0, w1);
}

/** Door leaf standing open, hinged on the face it opens towards, with lever handles on both sides. */
function doorLeaf(bins: Bins, d: DoorGeom): void {
  const thick = d.entrance ? 0.06 : 0.04;
  const width = d.a1 - d.a0 - 2 * LINING - 0.006;
  const along = d.axis === "x" ? V(1, 0, 0) : V(0, 0, 1);
  const across = d.axis === "x" ? V(0, 0, 1) : V(1, 0, 0);
  const hingeA = d.hinge ? d.a1 - LINING - 0.003 : d.a0 + LINING + 0.003;
  const face = d.swing > 0 ? d.face1 : d.face0;
  const th = THREE.MathUtils.degToRad(d.open);
  const dir = along.clone().multiplyScalar((d.hinge ? -1 : 1) * Math.cos(th)).addScaledVector(across, d.swing * Math.sin(th));
  const origin = (d.axis === "x" ? V(hingeA, 0, face) : V(face, 0, hingeA)).addScaledVector(across, d.swing * (thick / 2 + 0.004));
  const f = Frame.facade(origin, dir, V(-dir.z, 0, dir.x));
  box(bins, d.entrance ? "entranceDoor" : "doorLeaf", f, 0, width, FLOOR_Y + 0.008, FLOOR_Y + DOOR_H - LINING - 0.004, -thick / 2, thick / 2);
  const hu = width - 0.065;
  const hv = FLOOR_Y + 1.0;
  for (const s of [-1, 1]) {
    const w = s * (thick / 2);
    tube(bins, "steel", f, [[hu, hv, w], [hu, hv, w + s * 0.05], [hu - 0.12, hv, w + s * 0.05]], 0.009, 8);
    const rose = [w, w + s * 0.006];
    box(bins, "steel", f, hu - 0.025, hu + 0.025, hv - 0.025, hv + 0.025, Math.min(...rose), Math.max(...rose));
  }
}

/** Doors in a wall: lining, leaf, and a threshold so the floor runs through the opening. */
function doors(bins: Bins, w: WallSpec, exterior: boolean, detail?: Detail): void {
  const ax = alongX(w);
  const face0 = ax ? w.z0 : w.x0;
  const face1 = ax ? w.z1 : w.x1;
  for (const o of w.openings ?? []) {
    if (o.kind !== "door" && o.kind !== "glazedDoor") continue;
    // threshold: slate at outside doors, oak inside
    const out = exterior && w.out ? w.out * 0.02 : 0;
    const t0 = Math.min(face0, face0 + out);
    const t1 = Math.max(face1, face1 + out);
    const key = exterior ? "threshold" : "oak";
    const top = exterior && o.kind === "door" ? FLOOR_Y + 0.006 : FLOOR_Y;
    if (ax) planBox(bins, key, o.a0, o.a1, SLAB_TOP, top, t0, t1);
    else planBox(bins, key, t0, t1, SLAB_TOP, top, o.a0, o.a1);
    if (o.kind !== "door") continue;
    const open = detail?.doorAngle?.(w.name, o.a0) ?? DOOR_OPEN;
    const d: DoorGeom = { axis: ax ? "x" : "z", a0: o.a0, a1: o.a1, face0, face1, swing: o.swing, hinge: o.hinge, entrance: !!o.entrance || exterior, open };
    doorLining(bins, d);
    doorLeaf(bins, d);
  }
}

/**
 * Closed cupboard front as separate doors (finer models): leaves about 0.55 m wide with
 * 4 mm shadow gaps, and a slim brass pull on each face beside the meeting edge of each pair.
 */
function cupboardFront(bins: Bins, r: Rect): void {
  const ax = alongX(r);
  const a0 = ax ? r.x0 : r.z0;
  const a1 = ax ? r.x1 : r.z1;
  const t0 = ax ? r.z0 : r.x0;
  const t1 = ax ? r.z1 : r.x1;
  const gap = 0.004;
  const n = Math.max(1, Math.round((a1 - a0) / 0.55));
  const leaf = (a1 - a0 - (n - 1) * gap) / n;
  const box3 = (key: string, b0: number, b1: number, v0: number, v1: number, c0: number, c1: number) =>
    ax ? planBox(bins, key, b0, b1, v0, v1, c0, c1) : planBox(bins, key, c0, c1, v0, v1, b0, b1);
  for (let i = 0; i < n; i++) {
    const b0 = a0 + i * (leaf + gap);
    const b1 = b0 + leaf;
    box3("doorLeaf", b0, b1, FLOOR_Y + 0.003, FLOOR_Y + DOOR_H, t0, t1);
    // pull beside the meeting edge (a single leaf: at its far edge)
    const edge = i % 2 === 0 && i < n - 1 ? b1 - 0.05 : b0 + 0.05;
    // bar 18–30 mm proud of each face, on two standoffs
    for (const [face, out] of [[t1, 1], [t0, -1]]) {
      const near = face + out * 0.018;
      const far = face + out * 0.03;
      box3("brass", edge - 0.006, edge + 0.006, FLOOR_Y + 0.85, FLOOR_Y + 1.15, Math.min(near, far), Math.max(near, far));
      for (const v of [0.88, 1.12]) box3("brass", edge - 0.004, edge + 0.004, FLOOR_Y + v - 0.004, FLOOR_Y + v + 0.004, Math.min(face, near), Math.max(face, near));
    }
  }
}

/** Union of the slabs, balcony decks and outdoor pads. */
export function layoutExtent(layout: Layout): Rect {
  const rects: Rect[] = [...layout.slabs, ...(layout.balconies ?? []).map((b) => b.deck), ...(layout.pads ?? [])];
  return rects.reduce((a, r) => ({ x0: Math.min(a.x0, r.x0), x1: Math.max(a.x1, r.x1), z0: Math.min(a.z0, r.z0), z1: Math.max(a.z1, r.z1) }), {
    x0: Infinity,
    x1: -Infinity,
    z0: Infinity,
    z1: -Infinity,
  });
}

const centreOf = (layout: Layout) => {
  const e = layoutExtent(layout);
  return V((e.x0 + e.x1) / 2, 0, (e.z0 + e.z1) / 2);
};

export interface ApartmentModel {
  group: THREE.Group;
  /** Wall volumes in model space, for label occlusion. */
  occluders: THREE.Box3[];
}

/**
 * Generate one layout as an open-topped, furnished floor plan (no ceiling).
 *
 * Scene graph (each leaf group holds one merged mesh per material):
 *   Apartment
 *   ├─ Slab
 *   ├─ Floors      oak, tiles, majolica; oak and slate thresholds through the door openings
 *   ├─ Walls       Exterior · Interior (white walls, dark cut tops)
 *   ├─ Finishes    painted feature walls, wall tiles, kitchen splashbacks
 *   ├─ Windows     windows and glazed doors
 *   ├─ Doors       linings, open leaves, handles
 *   ├─ Fronts      closed cupboard and wardrobe fronts
 *   ├─ Balcony     pavers and glass railing
 *   ├─ Outside     porch and door-step slabs on the ground
 *   ├─ Furniture   furniture, kitchen, sanitaryware, appliances, rugs, plants (one mesh per material)
 *   └─ …           layout extras (Fireplace, Stairwell)
 * The group's local coordinates are the layout's plan metres.
 */
export function buildApartment(layout: Layout, materials: Materials, detail?: Detail): ApartmentModel {
  const bins = new Bins();
  const ctx: Ctx = { bins, rand: mulberry32(2025), detail };
  const occluders: THREE.Box3[] = [];

  bins.section("Slab", () => {
    for (const s of layout.slabs) planBox(bins, "slab", s.x0, s.x1, 0, SLAB_TOP, s.z0, s.z1);
  });
  bins.section("Floors", () => {
    for (const f of layout.floors) planBox(bins, f.key, f.x0, f.x1, SLAB_TOP, FLOOR_Y, f.z0, f.z1);
  });
  bins.section("Walls/Exterior", () => layout.exterior.forEach((w) => wall(bins, w, occluders)));
  bins.section("Walls/Interior", () => layout.interior.forEach((w) => wall(bins, w, occluders)));
  if (layout.finishes?.length) {
    const byName = new Map([...layout.exterior, ...layout.interior].map((w) => [w.name, w]));
    bins.section("Finishes", () => layout.finishes!.forEach((f) => finish(bins, byName, f)));
  }
  bins.section("Windows", () => layout.exterior.forEach((w) => glazing(ctx, w)));
  bins.section("Doors", () => {
    layout.exterior.forEach((w) => doors(bins, w, true, detail));
    layout.interior.forEach((w) => doors(bins, w, false, detail));
  });
  if (layout.fronts?.length) {
    bins.section("Fronts", () => {
      for (const r of layout.fronts!) {
        if (detail?.fine) cupboardFront(bins, r);
        else planBox(bins, "doorLeaf", r.x0, r.x1, FLOOR_Y, FLOOR_Y + DOOR_H, r.z0, r.z1);
      }
    });
  }
  if (layout.balconies?.length) {
    bins.section("Balcony", () => {
      const deck = FLOOR_Y - DECK_DROP;
      for (const b of layout.balconies!) {
        planBox(bins, "paving", b.deck.x0, b.deck.x1, SLAB_TOP, deck, b.deck.z0, b.deck.z1);
        // railing: walking along it, the outside is on the right; stanchions stay on the inside
        const segs = b.rail.slice(1).map((p, i) => ({ a: b.rail[i], b: p, vBot: deck + 0.03 }));
        glassBalustrade(ctx, ALONG_X, segs, deck + RAIL_TOP);
      }
    });
  }
  if (layout.pads?.length) {
    bins.section("Outside", () => {
      for (const p of layout.pads!) planBox(bins, "terrace", p.x0, p.x1, 0, p.top, p.z0, p.z1);
    });
  }
  layout.extras?.(ctx, occluders);
  if (layout.furniture?.length) bins.section("Furniture", () => furnish(ctx, layout.furniture!));

  const group = bins.build("Apartment", materials, noShadowKeys(APARTMENT_PALETTE));
  group.traverse((o) => {
    const ev = layout.evidence[o.name];
    if (ev) o.userData.evidence = ev.status;
    if (BELOW_GROUND.includes(o.name)) o.userData.noFit = true;
  });
  group.position.copy(centreOf(layout)).negate();
  group.updateMatrixWorld(true);
  return { group, occluders };
}

/** Footprint in world units (contact shadow): the slabs, balconies and outdoor pads. */
export function apartmentFootprint(layout: Layout): THREE.Box3 {
  const e = layoutExtent(layout);
  return new THREE.Box3(V(e.x0, 0, e.z0), V(e.x1, 0, e.z1)).translate(centreOf(layout).negate());
}

/** The camera stays out of the walls' volume; above the cut height it is free, since there is no roof. */
export function apartmentKeepOut(layout: Layout, clearance: number): { walls: THREE.Box3; roofTop: () => null; topExit: true } {
  const c = clearance;
  const e = layoutExtent(layout);
  const walls = new THREE.Box3(V(e.x0 - c, -1, e.z0 - c), V(e.x1 + c, TOP + c, e.z1 + c)).translate(centreOf(layout).negate());
  return { walls, roofTop: () => null, topExit: true };
}
