/**
 * Furniture, sanitaryware, appliances, rugs and plants for the apartment floor plans.
 *
 * Every piece is built in its own local frame and placed in plan metres:
 *   u   across the piece, −w/2 … +w/2 (+u is on your right as you face its front)
 *   v   up from the finished floor (plus the placement's `y`)
 *   w   front to back, −d/2 (back, usually against a wall) … +d/2 (front)
 * A placement gives the centre in plan, the width and depth, and the direction the
 * front faces as a rotation from +Z towards +X. `fit()` places a piece in a plan
 * rectangle with its front to one of the four plan directions.
 *
 * Material keys are those in palette.ts. Shapes are simple (rounded boxes, turned
 * profiles, low-poly foliage) so the furnished model stays at a modest triangle count
 * and reads as an architectural model rather than a catalogue of products.
 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { Ctx, Detail } from "../building/components";
import { Bins, Frame, V3, box, tube } from "../building/geom";
import { FLOOR_Y, Finish, WALL_H } from "./spec";

export type Facing = "+x" | "-x" | "+z" | "-z";
const ROT: Record<Facing, number> = { "+z": 0, "+x": 90, "-z": 180, "-x": -90 };

export interface Placement {
  /** Centre of the footprint in plan [x, z]. */
  at: [number, number];
  /** Width (along u) and depth (along w). */
  w: number;
  d: number;
  /** Degrees from +Z towards +X that the front faces. */
  rot: number;
  /** Base height above the finished floor (balcony deck −0.012, a wall-hung piece +1.2 …). */
  y?: number;
}

/** A piece filling the plan rectangle x0..x1 × z0..z1, its front facing `face`. */
export function fit(x0: number, x1: number, z0: number, z1: number, face: Facing, y?: number): Placement {
  const acrossX = face === "+z" || face === "-z";
  return { at: [(x0 + x1) / 2, (z0 + z1) / 2], w: acrossX ? x1 - x0 : z1 - z0, d: acrossX ? z1 - z0 : x1 - x0, rot: ROT[face], y };
}

/** A piece centred on (x, z), `w` wide and `d` deep, its front turned `rot` degrees from +Z towards +X. */
export function place(x: number, z: number, w: number, d: number, rot = 0, y?: number): Placement {
  return { at: [x, z], w, d, rot, y };
}

type K = string;

export type Spec =
  | { kind: "bed"; frame: K; headboard: K; duvet: K; throw?: K; cushions?: K }
  | { kind: "nightstand"; wood: K; lamp?: K; books?: K[] }
  | { kind: "wardrobe"; front: K; doors?: number; h?: number }
  /** Open hanging rail with a shelf above (walk-in wardrobes, inside closets). */
  | { kind: "rail"; clothes: K[]; shelf?: K }
  /** `chaise` −1 / +1: chaise longue at the −u / +u end, `chaiseW` wide, reaching the full depth. */
  | { kind: "sofa"; fabric: K; cushions?: K[]; chaise?: -1 | 1; chaiseW?: number; seatD?: number }
  | { kind: "armchair"; frame: K; cushion: K; lounge?: boolean }
  /** Dining, coffee (h < 0.5), side and bistro tables. */
  | { kind: "table"; top: K; legs: K; round?: boolean; h?: number; decor?: "lemons" | "vase" | "books" | "flowers"; bloom?: K }
  | { kind: "chair"; seat: K; frame: K; back?: K; stool?: boolean }
  | { kind: "rug"; key: K; border?: K }
  | { kind: "floorLamp"; shade: K }
  | { kind: "lamp"; shade: K }
  /** Kitchen base run; `sink` and `hob` are plan coordinates along the run (x for a run along x, z for one along z). */
  | { kind: "counter"; front: K; top: K; sink?: number; hob?: number; oven?: boolean; overhang?: number }
  | { kind: "tall"; front: K; fridge?: boolean; oven?: boolean; h?: number }
  | { kind: "shelves"; wood: K; levels: number[]; decor?: boolean }
  | { kind: "hood"; key: K }
  | { kind: "toilet" }
  | { kind: "vanity"; front: K; top: K; mirror?: "round" | "rect" }
  /** Glass on the front (from the `from` end, 70 % of the width) and/or the left (−u) and right (+u) sides. */
  | { kind: "shower"; glass: ("front" | "left" | "right")[]; from?: -1 | 1; head?: number }
  | { kind: "bathtub"; tap?: -1 | 1 }
  | { kind: "towelRail"; towel: K }
  | { kind: "washer"; stack?: boolean }
  | { kind: "heater" }
  | { kind: "storage"; wood: K; levels: number; boxes: K[] }
  | { kind: "sideboard"; wood: K; front: K; lamp?: K }
  | { kind: "tv" }
  | { kind: "desk"; wood: K; lamp?: K }
  /** Framed picture on a wall: horizontal colour bands top to bottom, optionally a sun disc. */
  | { kind: "art"; frame: K; h: number; bands: K[]; sun?: K }
  /** "flowers": a trough of flowering plants (bougainvillea pink and white), as the balcony boxes in the pictures. */
  | { kind: "plant"; type: "olive" | "lemon" | "topiary" | "leafy" | "lavender" | "bougainvillea" | "flowers"; pot: K; h: number; potH?: number; square?: boolean }
  | { kind: "logs" }
  | { kind: "bowl" };

export type Item = Placement & Spec;

/* ------------------------------------------------------------- finish helpers */

/** Painted feature wall, floor to the cut height. */
export const paint = (wall: string, side: 1 | -1, a0: number, a1: number, key: string): Finish => ({ wall, side, key, a0, a1 });
/** Wall tiles from the floor to `v1` (1.2 m wainscot by default, 2.1 m around a shower or bath). */
export const tiles = (wall: string, side: 1 | -1, a0: number, a1: number, key: string, v1 = 1.2): Finish => ({ wall, side, key, a0, a1, v1 });
/** Kitchen splashback between the worktop and the shelves. */
export const splash = (wall: string, side: 1 | -1, a0: number, a1: number, key: string): Finish => ({ wall, side, key, a0, a1, v0: 0.9, v1: 1.45 });

/* ------------------------------------------------------------------ primitives */

class Piece {
  readonly fine: boolean;
  readonly hw: number;
  readonly hd: number;

  constructor(
    private readonly bins: Bins,
    readonly f: Frame,
    readonly w: number,
    readonly d: number,
    readonly rand: () => number,
    private readonly detail: Detail = {},
  ) {
    this.fine = !!detail.fine;
    this.hw = w / 2;
    this.hd = d / 2;
  }

  add(key: K, g: THREE.BufferGeometry): void {
    this.bins.add(key, g, this.f);
  }

  box(key: K, u0: number, u1: number, v0: number, v1: number, w0: number, w1: number): void {
    if (this.detail.bevel) return this.soft(key, u0, u1, v0, v1, w0, w1, this.detail.bevel, 1);
    box(this.bins, key, this.f, u0, u1, v0, v1, w0, w1);
  }

  /** Box with rounded edges (radius r, `seg` segments per edge). */
  soft(key: K, u0: number, u1: number, v0: number, v1: number, w0: number, w1: number, r = 0.03, seg = 2): void {
    const sx = u1 - u0;
    const sy = v1 - v0;
    const sz = w1 - w0;
    if (sx < 1e-4 || sy < 1e-4 || sz < 1e-4) return;
    const rr = Math.min(r, sx / 2, sy / 2, sz / 2) * 0.98;
    if (rr < 0.003) return box(this.bins, key, this.f, u0, u1, v0, v1, w0, w1);
    const g = new RoundedBoxGeometry(sx, sy, sz, seg, rr);
    g.translate((u0 + u1) / 2, (v0 + v1) / 2, (w0 + w1) / 2);
    this.add(key, g);
  }

  /** Upright cylinder, optionally tapering to rTop. */
  cyl(key: K, u: number, w: number, r: number, v0: number, v1: number, segs = 20, rTop = r): void {
    const g = new THREE.CylinderGeometry(rTop, r, v1 - v0, segs);
    g.translate(u, (v0 + v1) / 2, w);
    this.add(key, g);
  }

  /** Upright elliptic cylinder, radii ru × rw, its bottom scaled by `bottom`. */
  oval(key: K, u: number, w: number, ru: number, rw: number, v0: number, v1: number, bottom = 1, segs = 28): void {
    const g = new THREE.CylinderGeometry(1, bottom, v1 - v0, segs);
    g.scale(ru, 1, rw);
    g.translate(u, (v0 + v1) / 2, w);
    this.add(key, g);
  }

  /** Disc facing the front (axis along w). */
  disc(key: K, u: number, v: number, w0: number, w1: number, r: number, segs = 32): void {
    const g = new THREE.CylinderGeometry(r, r, w1 - w0, segs);
    g.rotateX(Math.PI / 2);
    g.translate(u, v, (w0 + w1) / 2);
    this.add(key, g);
  }

  /** Cylinder lying along u. */
  log(key: K, u0: number, u1: number, v: number, w: number, r: number, segs = 10): void {
    const g = new THREE.CylinderGeometry(r, r, u1 - u0, segs);
    g.rotateZ(Math.PI / 2);
    g.translate((u0 + u1) / 2, v, w);
    this.add(key, g);
  }

  /** Low-poly ellipsoid (foliage, fruit, cushions of moss). */
  blob(key: K, u: number, v: number, w: number, ru: number, rv: number, rw: number, detail = 1): void {
    if (this.detail.fine && (key === "leaf" || key === "oliveLeaf")) return this.leaves(key, u, v, w, ru, rv, rw);
    const g = new THREE.IcosahedronGeometry(1, detail);
    g.scale(ru, rv, rw);
    g.translate(u, v, w);
    this.add(key, g);
  }

  /**
   * A crown of individual leaves on the shell of an ellipsoid, round a smaller dark core
   * so it does not look hollow. Olive leaves are long and narrow, others broader; leaf
   * size follows the crown size. Each leaf is a folded diamond (two triangles).
   */
  private leaves(key: K, u: number, v: number, w: number, ru: number, rv: number, rw: number): void {
    const rnd = this.rand;
    const rMean = (ru + rv + rw) / 3;
    const len = Math.min(0.09, Math.max(0.028, rMean * 0.2));
    const wid = len * (key === "oliveLeaf" ? 0.24 : 0.55);
    const pp = 1.6;
    const area = 4 * Math.PI * Math.pow((Math.pow(ru * rv, pp) + Math.pow(ru * rw, pp) + Math.pow(rv * rw, pp)) / 3, 1 / pp);
    const count = Math.min(5000, Math.ceil((1.7 * area) / (0.5 * len * wid)));
    const pos = new Float32Array(count * 18);
    const n = new THREE.Vector3();
    const axis = new THREE.Vector3();
    const side = new THREE.Vector3();
    const tilt = new THREE.Vector3();
    const c = new THREE.Vector3();
    const pts = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
    let k = 0;
    for (let i = 0; i < count; i++) {
      // a point on the shell, a little inside it
      const z = 2 * rnd() - 1;
      const phi = 2 * Math.PI * rnd();
      const rr = Math.sqrt(1 - z * z);
      const s = 0.8 + 0.2 * Math.sqrt(rnd());
      n.set(rr * Math.cos(phi), z, rr * Math.sin(phi));
      c.set(u + ru * n.x * s, v + rv * n.y * s, w + rw * n.z * s);
      n.set(n.x / ru, n.y / rv, n.z / rw).normalize();
      // the leaf points outwards and sideways, its face turned roughly outwards
      tilt.set(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5);
      axis.copy(tilt).cross(n).normalize().addScaledVector(n, 0.4 + 0.5 * rnd()).normalize();
      side.crossVectors(axis, n.clone().addScaledVector(tilt, 0.8).normalize()).normalize();
      const fold = n.clone().multiplyScalar(wid * 0.18);
      pts[0].copy(c).addScaledVector(axis, -len * 0.35); // stalk end
      pts[1].copy(c).addScaledVector(side, wid / 2).add(fold);
      pts[2].copy(c).addScaledVector(axis, len * 0.65); // tip
      pts[3].copy(c).addScaledVector(side, -wid / 2).add(fold);
      for (const idx of [0, 1, 2, 0, 2, 3]) {
        pos[k++] = pts[idx].x;
        pos[k++] = pts[idx].y;
        pos[k++] = pts[idx].z;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.computeVertexNormals();
    this.add(key, g);
    // dark core
    const core = new THREE.IcosahedronGeometry(1, 2);
    core.scale(ru * 0.72, rv * 0.72, rw * 0.72);
    core.translate(u, v, w);
    this.add(key, core);
  }

  ball(key: K, u: number, v: number, w: number, r: number, ws = 10, hs = 7): void {
    const g = new THREE.SphereGeometry(r, ws, hs);
    g.translate(u, v, w);
    this.add(key, g);
  }

  cone(key: K, u: number, w: number, r: number, v0: number, v1: number, segs = 5): void {
    const g = new THREE.ConeGeometry(r, v1 - v0, segs);
    g.translate(u, (v0 + v1) / 2, w);
    this.add(key, g);
  }

  /** Turned profile [radius, height] listed bottom to top (outside faces out); reverse it for an inside face. */
  lathe(key: K, u: number, w: number, pts: [number, number][], segs = 24, v = 0): void {
    const g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y + v)), segs);
    g.translate(u, 0, w);
    this.add(key, g);
  }

  tube(key: K, pts: V3[], r: number, segs = 8): void {
    tube(this.bins, key, this.f, pts, r, segs);
  }
}

/** Open bowl: outside and inside surfaces. */
function bowl(p: Piece, key: K, u: number, v: number, w: number, r: number, h: number): void {
  p.lathe(key, u, w, [[0, 0], [r * 0.5, 0], [r * 0.82, h * 0.35], [r, h]], 24, v);
  p.lathe(key, u, w, [[r * 0.93, h], [r * 0.76, h * 0.4], [r * 0.45, h * 0.14], [0, h * 0.14]], 24, v);
}

/** A bowl of Amalfi lemons. */
function lemons(p: Piece, u: number, v: number, w: number, r = 0.13): void {
  bowl(p, "ceramic", u, v, w, r, r * 0.48);
  const n = 5;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + p.rand() * 0.4;
    p.blob("lemon", u + Math.cos(a) * r * 0.45, v + r * 0.36, w + Math.sin(a) * r * 0.45, 0.04, 0.034, 0.034, 1);
  }
  p.blob("lemon", u, v + r * 0.62, w, 0.04, 0.034, 0.034, 1);
}

/** Ceramic table lamp with a drum shade. */
function tableLamp(p: Piece, u: number, v: number, w: number, shade: K, s = 1): void {
  p.lathe("ceramic", u, w, [[0, 0], [0.055 * s, 0], [0.085 * s, 0.07 * s], [0.08 * s, 0.15 * s], [0.035 * s, 0.25 * s], [0.012 * s, 0.27 * s], [0, 0.27 * s]], 20, v);
  p.cyl("brass", u, w, 0.007, v + 0.26 * s, v + 0.36 * s, 8);
  p.cyl(shade, u, w, 0.15 * s, v + 0.3 * s, v + 0.5 * s, 24, 0.11 * s);
}

function books(p: Piece, u: number, v: number, w: number, keys: K[]): void {
  let top = v;
  keys.forEach((k, i) => {
    const bw = 0.2 - i * 0.015;
    const bd = 0.14 - i * 0.01;
    p.box(k, u - bw / 2, u + bw / 2, top, top + 0.03, w - bd / 2, w + bd / 2);
    top += 0.03;
  });
}

/** Plan coordinate along a run → local u. */
function alongU(it: Placement, a: number): number {
  const t = THREE.MathUtils.degToRad(it.rot);
  return Math.abs(Math.cos(t)) > 0.5 ? (a - it.at[0]) * Math.cos(t) : -(a - it.at[1]) * Math.sin(t);
}

/* --------------------------------------------------------------------- bedroom */

function bed(p: Piece, o: Extract<Spec, { kind: "bed" }>): void {
  const { hw, hd } = p;
  const head = -hd + 0.07;
  p.soft(o.headboard, -hw, hw, 0, 1.08, -hd, head, 0.03, 2);
  p.soft(o.frame, -hw + 0.02, hw - 0.02, 0.05, 0.33, head, hd, 0.02, 1);
  p.soft("linenWhite", -hw + 0.06, hw - 0.06, 0.33, 0.54, head + 0.02, hd - 0.04, 0.05);
  // duvet from below the pillows to the foot, a little over the sides, with a turned-down edge
  const dz = head + 0.52;
  p.soft(o.duvet, -hw + 0.035, hw - 0.035, 0.42, 0.59, dz, hd - 0.02, 0.05);
  p.soft(o.duvet, -hw + 0.035, hw - 0.035, 0.5, 0.63, dz, dz + 0.26, 0.05);
  const n = 2 * hw > 1.2 ? 2 : 1;
  const pw = Math.min(0.72, (2 * hw - 0.2 - (n - 1) * 0.06) / n);
  for (let i = 0; i < n; i++) {
    const uc = n === 1 ? 0 : (i - 0.5) * (pw + 0.06);
    p.soft("linenWhite", uc - pw / 2, uc + pw / 2, 0.52, 0.67, head + 0.05, head + 0.46, 0.06);
    if (o.cushions) p.soft(o.cushions, uc - 0.21, uc + 0.21, 0.55, 0.88, head + 0.34, head + 0.47, 0.05);
  }
  if (o.throw) {
    p.soft(o.throw, -hw + 0.02, hw - 0.02, 0.59, 0.615, hd - 0.62, hd - 0.2, 0.008, 1);
    p.box(o.throw, -hw + 0.012, -hw + 0.028, 0.36, 0.6, hd - 0.62, hd - 0.2);
    p.box(o.throw, hw - 0.028, hw - 0.012, 0.36, 0.6, hd - 0.62, hd - 0.2);
  }
}

function nightstand(p: Piece, o: Extract<Spec, { kind: "nightstand" }>): void {
  const { hw, hd } = p;
  p.soft(o.wood, -hw, hw, 0.09, 0.52, -hd, hd, 0.015, 1);
  for (const su of [-1, 1]) for (const sw of [-1, 1]) p.box(o.wood, su * (hw - 0.04) - 0.014, su * (hw - 0.04) + 0.014, 0, 0.1, sw * (hd - 0.04) - 0.014, sw * (hd - 0.04) + 0.014);
  p.box(o.wood, -hw + 0.02, hw - 0.02, 0.33, 0.5, hd, hd + 0.012);
  p.ball("brass", 0, 0.415, hd + 0.02, 0.013, 8, 6);
  if (o.lamp) tableLamp(p, -hw * 0.3, 0.52, -hd * 0.15, o.lamp, 0.85);
  if (o.books) books(p, hw * 0.42, 0.52, hd * 0.3, o.books);
}

function wardrobe(p: Piece, o: Extract<Spec, { kind: "wardrobe" }>): void {
  const { hw, hd } = p;
  const H = o.h ?? 2.2;
  p.box(o.front, -hw, hw, 0, H, -hd, hd - 0.022);
  const n = o.doors ?? Math.max(1, Math.round((2 * hw) / 0.5));
  const dw = (2 * hw) / n;
  for (let i = 0; i < n; i++) {
    const u0 = -hw + i * dw;
    const u1 = u0 + dw;
    p.box(o.front, u0 + 0.002, u1 - 0.002, 0.012, H - 0.004, hd - 0.022, hd);
    const hu = n === 1 || i % 2 === 0 ? u1 - 0.05 : u0 + 0.05;
    p.box("brass", hu - 0.008, hu + 0.008, 0.85, 1.35, hd, hd + 0.022);
  }
}

function rail(p: Piece, o: Extract<Spec, { kind: "rail" }>): void {
  const { hw, hd } = p;
  p.box(o.shelf ?? "oakFurniture", -hw, hw, 1.74, 1.77, -hd, hd);
  p.tube("brass", [[-hw + 0.01, 1.64, 0], [hw - 0.01, 1.64, 0]], 0.011);
  let u = -hw + 0.07;
  let k = 0;
  while (u < hw - 0.07) {
    const t = 0.025 + p.rand() * 0.025;
    const long = p.rand() < 0.3;
    const len = long ? 1.05 + p.rand() * 0.2 : 0.62 + p.rand() * 0.25;
    const dd = 0.4 + p.rand() * 0.08;
    if (p.fine) garment(p, o.clothes[k % o.clothes.length], u, t, len, Math.min(dd, p.d));
    else p.soft(o.clothes[k % o.clothes.length], u - t / 2, u + t / 2, 1.62 - len, 1.62, -Math.min(dd, p.d) / 2, Math.min(dd, p.d) / 2, 0.01, 1);
    u += t + 0.03 + p.rand() * 0.03;
    k += 1 + Math.floor(p.rand() * 2);
  }
  for (let b = -hw + 0.08; b + 0.32 < hw - 0.05; b += 0.42) p.soft("rattan", b, b + 0.32, 1.77, 1.95, -hd + 0.05, hd - 0.05, 0.02, 1);
}

/**
 * A garment on a hanger (finer models): shoulders sloping from the hook, a body that
 * flares a little to the hem, soft bevelled edges, turned slightly on the rail.
 */
function garment(p: Piece, key: K, u: number, t: number, len: number, depth: number): void {
  const W = depth / 2;
  const top = 1.6;
  const hem = top - len;
  const s = new THREE.Shape();
  s.moveTo(-0.035, top);
  s.lineTo(0.035, top);
  s.quadraticCurveTo(W * 0.7, top - 0.015, W, top - 0.085);
  s.lineTo(W * 0.95, top - 0.24);
  s.lineTo(W * (len > 0.9 ? 1.08 : 1.0), hem);
  s.lineTo(-W * (len > 0.9 ? 1.08 : 1.0), hem);
  s.lineTo(-W * 0.95, top - 0.24);
  s.lineTo(-W, top - 0.085);
  s.quadraticCurveTo(-W * 0.7, top - 0.015, -0.035, top);
  const bev = Math.min(0.009, t * 0.3);
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.004, t - 2 * bev), bevelEnabled: true, bevelThickness: bev, bevelSize: bev * 0.8, bevelSegments: 2, curveSegments: 6 });
  g.translate(0, 0, -(t - 2 * bev) / 2);
  g.rotateY(Math.PI / 2 + (p.rand() - 0.5) * 0.25);
  g.translate(u, 0, 0);
  p.add(key, g);
  // hanger hook over the rail
  p.tube("steel", [[u, top - 0.005, 0], [u, 1.655, 0], [u, 1.668, 0.014], [u, 1.655, 0.026]], 0.0025, 6);
}

/* ---------------------------------------------------------------------- living */

function sofa(p: Piece, o: Extract<Spec, { kind: "sofa" }>): void {
  const { hw, hd } = p;
  const seatD = o.seatD ?? Math.min(p.d, 0.95);
  const L = 0.08;
  const arm = 0.17;
  const back = 0.2;
  const z0 = -hd;
  const z1 = -hd + seatD;
  const s = o.chaise ?? 0;
  const cw = o.chaiseW ?? 0.9;
  const fab = o.fabric;
  // legs
  const legAt: [number, number][] = [
    [-hw + 0.06, z0 + 0.06],
    [hw - 0.06, z0 + 0.06],
    [-hw + 0.06, (s < 0 ? hd : z1) - 0.06],
    [hw - 0.06, (s > 0 ? hd : z1) - 0.06],
  ];
  if (s) legAt.push([s * (hw - cw + 0.06), hd - 0.06]);
  for (const [u, w] of legAt) p.box("walnut", u - 0.025, u + 0.025, 0, L + 0.01, w - 0.025, w + 0.025);
  // frame
  p.soft(fab, -hw, hw, L, 0.4, z0, z1, 0.03, 1);
  const cu0 = s < 0 ? -hw : hw - cw;
  const cu1 = s < 0 ? -hw + cw : hw;
  if (s) p.soft(fab, cu0, cu1, L, 0.4, z1 - 0.05, hd, 0.03, 1);
  p.soft(fab, -hw, hw, L, 0.78, z0, z0 + back, 0.04, 2);
  p.soft(fab, -hw, -hw + arm, L, 0.62, z0, s < 0 ? hd : z1, 0.05, 2);
  p.soft(fab, hw - arm, hw, L, 0.62, z0, s > 0 ? hd : z1, 0.05, 2);
  // cushions
  const iu0 = -hw + arm;
  const iu1 = hw - arm;
  const n = iu1 - iu0 > 1.9 ? 3 : 2;
  const c = (iu1 - iu0) / n;
  for (let i = 0; i < n; i++) {
    p.soft(fab, iu0 + i * c + 0.005, iu0 + (i + 1) * c - 0.005, 0.4, 0.54, z0 + back, z1 - 0.01, 0.05, 2);
    p.soft(fab, iu0 + i * c + 0.01, iu0 + (i + 1) * c - 0.01, 0.42, 0.86, z0 + back - 0.03, z0 + back + 0.15, 0.06, 2);
  }
  if (s) p.soft(fab, s < 0 ? iu0 + 0.005 : cu0 + 0.005, s < 0 ? cu1 - 0.005 : iu1 - 0.005, 0.4, 0.54, z1 - 0.005, hd - 0.01, 0.05, 2);
  const spots = [iu0 + 0.05, iu1 - 0.49, iu0 + 0.5, iu1 - 0.94];
  (o.cushions ?? []).slice(0, 4).forEach((k, i) => p.soft(k, spots[i], spots[i] + 0.44, 0.5, 0.92, z0 + back + 0.11, z0 + back + 0.26, 0.06, 2));
}

function armchair(p: Piece, o: Extract<Spec, { kind: "armchair" }>): void {
  const { hw, hd } = p;
  const lounge = !!o.lounge;
  const seat = lounge ? 0.32 : 0.4;
  const top = lounge ? 0.74 : 0.86;
  const armH = lounge ? 0.52 : 0.63;
  for (const su of [-1, 1]) for (const sw of [-1, 1]) p.cyl(o.frame, su * (hw - 0.05), sw * (hd - 0.05), 0.018, 0, 0.17, 8);
  p.soft(o.frame, -hw, hw, 0.15, seat, -hd, hd, 0.04, 1);
  p.soft(o.frame, -hw, hw, 0.15, top, -hd, -hd + 0.08, 0.04, 1);
  p.soft(o.frame, -hw, -hw + 0.07, 0.15, armH, -hd, hd - 0.03, 0.03, 1);
  p.soft(o.frame, hw - 0.07, hw, 0.15, armH, -hd, hd - 0.03, 0.03, 1);
  p.soft(o.cushion, -hw + 0.07, hw - 0.07, seat, seat + 0.1, -hd + 0.08, hd - 0.02, 0.04, 2);
  p.soft(o.cushion, -hw + 0.08, hw - 0.08, seat + 0.05, top - 0.03, -hd + 0.07, -hd + 0.2, 0.05, 2);
}

function table(p: Piece, o: Extract<Spec, { kind: "table" }>): void {
  const { hw, hd } = p;
  const h = o.h ?? 0.75;
  const low = h < 0.5;
  const tt = low ? 0.05 : 0.035;
  if (o.round) {
    const r = Math.min(hw, hd);
    p.cyl(o.top, 0, 0, r, h - tt, h, 40);
    if (low) p.cyl(o.legs, 0, 0, r * 0.62, 0, h - tt, 32);
    else {
      p.cyl(o.legs, 0, 0, 0.035, 0, h - tt, 12);
      p.cyl(o.legs, 0, 0, Math.min(0.26, r * 0.6), 0, 0.03, 28, Math.min(0.2, r * 0.5));
    }
  } else {
    p.soft(o.top, -hw, hw, h - tt, h, -hd, hd, 0.012, 1);
    if (low) {
      for (const s of [-1, 1]) p.box(o.legs, s * (hw - 0.12) - 0.025, s * (hw - 0.12) + 0.025, 0, h - tt, -hd + 0.06, hd - 0.06);
    } else {
      for (const su of [-1, 1]) for (const sw of [-1, 1]) p.box(o.legs, su * (hw - 0.07) - 0.025, su * (hw - 0.07) + 0.025, 0, h - tt, sw * (hd - 0.07) - 0.025, sw * (hd - 0.07) + 0.025);
    }
  }
  if (o.decor === "lemons") lemons(p, 0, h, 0);
  else if (o.decor === "vase") {
    p.lathe("ceramic", 0, 0, [[0, 0], [0.05, 0], [0.08, 0.08], [0.06, 0.2], [0.035, 0.26], [0.04, 0.28], [0, 0.28]], 20, h);
    for (let i = 0; i < 7; i++) {
      const a = i * 0.9;
      p.blob("oliveLeaf", Math.cos(a) * 0.08, h + 0.34 + p.rand() * 0.12, Math.sin(a) * 0.08, 0.07, 0.05, 0.07, 0);
    }
  } else if (o.decor === "flowers") {
    // a glass-clear vase reads as ceramic at this scale; a loose head of blooms over a few leaves
    p.lathe("ceramic", 0, 0, [[0, 0], [0.06, 0], [0.075, 0.1], [0.05, 0.18], [0.055, 0.2], [0, 0.2]], 20, h);
    for (let i = 0; i < 5; i++) {
      const a = i * 1.3;
      p.blob("leaf", Math.cos(a) * 0.09, h + 0.24, Math.sin(a) * 0.09, 0.06, 0.04, 0.06, 0);
    }
    for (let i = 0; i < 9; i++) {
      const a = i * 0.7 + p.rand();
      const rr = 0.04 + p.rand() * 0.08;
      p.blob(o.bloom ?? "bougainvillea", Math.cos(a) * rr, h + 0.28 + p.rand() * 0.1, Math.sin(a) * rr, 0.055, 0.045, 0.055, 0);
    }
  } else if (o.decor === "books") {
    books(p, -hw * 0.35, h, 0, ["seaBlue", "oatmeal", "terracotta"]);
    bowl(p, "ceramic", hw * 0.35, h, 0, 0.11, 0.05);
  }
}

function chair(p: Piece, o: Extract<Spec, { kind: "chair" }>): void {
  const { hw, hd } = p;
  const sh = o.stool ? 0.66 : 0.46;
  const l = 0.017;
  for (const su of [-1, 1]) for (const sw of [-1, 1]) p.box(o.frame, su * (hw - 0.03) - l, su * (hw - 0.03) + l, 0, sh - 0.04, sw * (hd - 0.03) - l, sw * (hd - 0.03) + l);
  p.soft(o.seat, -hw, hw, sh - 0.045, sh, -hd, hd, 0.02, 1);
  if (o.stool) {
    for (const sw of [-1, 1]) p.box(o.frame, -hw + 0.03, hw - 0.03, 0.24, 0.26, sw * (hd - 0.03) - l, sw * (hd - 0.03) + l);
    return;
  }
  for (const su of [-1, 1]) p.box(o.frame, su * (hw - 0.03) - l, su * (hw - 0.03) + l, sh - 0.05, sh + 0.42, -hd + 0.013, -hd + 0.047);
  p.soft(o.back ?? o.seat, -hw + 0.02, hw - 0.02, sh + 0.15, sh + 0.4, -hd + 0.008, -hd + 0.05, 0.015, 1);
}

function rug(p: Piece, o: Extract<Spec, { kind: "rug" }>): void {
  const { hw, hd } = p;
  p.box(o.border ?? o.key, -hw, hw, 0, 0.008, -hd, hd);
  if (o.border) p.box(o.key, -hw + 0.1, hw - 0.1, 0, 0.0095, -hd + 0.1, hd - 0.1);
}

function floorLamp(p: Piece, o: Extract<Spec, { kind: "floorLamp" }>): void {
  p.cyl("brass", 0, 0, 0.14, 0, 0.022, 28);
  p.cyl("brass", 0, 0, 0.011, 0.02, 1.36, 8);
  p.cyl(o.shade, 0, 0, 0.21, 1.3, 1.62, 28, 0.16);
}

function sideboard(p: Piece, o: Extract<Spec, { kind: "sideboard" }>): void {
  const { hw, hd } = p;
  for (const su of [-1, 1]) for (const sw of [-1, 1]) p.cyl(o.wood, su * (hw - 0.06), sw * (hd - 0.06), 0.02, 0, 0.13, 8);
  p.soft(o.wood, -hw, hw, 0.12, 0.62, -hd, hd - 0.02, 0.012, 1);
  const n = Math.max(2, Math.round((2 * hw) / 0.45));
  const dw = (2 * hw) / n;
  for (let i = 0; i < n; i++) {
    const u0 = -hw + i * dw;
    p.box(o.front, u0 + 0.03, u0 + dw - 0.03, 0.17, 0.57, hd - 0.02, hd - 0.004);
    p.ball("brass", u0 + (i % 2 === 0 ? dw - 0.06 : 0.06), 0.37, hd + 0.004, 0.012, 8, 6);
  }
  if (o.lamp) tableLamp(p, -hw + 0.22, 0.62, 0, o.lamp);
  bowl(p, "potTerracotta", hw - 0.28, 0.62, 0, 0.13, 0.08);
  books(p, 0.05, 0.62, 0, ["oatmeal", "seaBlue"]);
}

function tv(p: Piece): void {
  const { hw, hd } = p;
  const h = p.w * 0.5625;
  p.box("blackMetal", -hw, hw, 0, h, -hd, hd);
  p.box("screen", -hw + 0.008, hw - 0.008, 0.008, h - 0.008, hd, hd + 0.002);
}

function desk(p: Piece, o: Extract<Spec, { kind: "desk" }>): void {
  const { hw, hd } = p;
  p.soft(o.wood, -hw, hw, 0.72, 0.755, -hd, hd, 0.01, 1);
  for (const su of [-1, 1]) for (const sw of [-1, 1]) p.box(o.wood, su * (hw - 0.04) - 0.02, su * (hw - 0.04) + 0.02, 0, 0.72, sw * (hd - 0.04) - 0.02, sw * (hd - 0.04) + 0.02);
  p.box(o.wood, -hw + 0.08, hw * 0.25, 0.63, 0.72, -hd + 0.06, hd - 0.03);
  if (o.lamp) tableLamp(p, hw - 0.17, 0.755, -hd + 0.15, o.lamp, 0.8);
  books(p, -hw + 0.2, 0.755, -hd + 0.14, ["terracotta", "oatmeal", "olive"]);
}

function art(p: Piece, o: Extract<Spec, { kind: "art" }>): void {
  const { hw, hd } = p;
  const h = o.h;
  const m = 0.035;
  p.box(o.frame, -hw, hw, 0, h, -hd, hd);
  const bh = (h - 2 * m) / o.bands.length;
  o.bands.forEach((k, i) => p.box(k, -hw + m, hw - m, h - m - (i + 1) * bh, h - m - i * bh, hd, hd + 0.003));
  if (o.sun) p.disc(o.sun, hw * 0.3, h * 0.66, hd + 0.003, hd + 0.005, Math.min(hw, h / 2) * 0.22, 28);
}

/* --------------------------------------------------------------------- kitchen */

function counter(p: Piece, it: Placement, o: Extract<Spec, { kind: "counter" }>): void {
  const { hw, hd } = p;
  const H = 0.9;
  const tt = 0.035;
  const ph = 0.1;
  const oh = o.overhang ?? 0;
  const bw0 = -hd + oh;
  const fw0 = hd - 0.042;
  const fw1 = hd - 0.02;
  const wc = (bw0 + hd) / 2;
  p.box("blackMetal", -hw, hw, 0, ph, bw0, hd - 0.08);
  p.box(o.front, -hw, hw, ph, H - tt, bw0, fw0);
  const su = o.sink !== undefined ? alongU(it, o.sink) : null;
  const hu = o.hob !== undefined ? alongU(it, o.hob) : null;
  // fronts in modules of about 0.6 m, with the oven (if any) centred under the hob
  const mods: [number, number, boolean][] = [];
  const fill = (a: number, b: number) => {
    if (b - a < 0.05) return;
    const n = Math.max(1, Math.round((b - a) / 0.6));
    for (let i = 0; i < n; i++) mods.push([a + ((b - a) * i) / n, a + ((b - a) * (i + 1)) / n, false]);
  };
  if (o.oven && hu !== null) {
    const a = Math.max(-hw, hu - 0.3);
    const b = Math.min(hw, hu + 0.3);
    fill(-hw, a);
    mods.push([a, b, true]);
    fill(b, hw);
  } else fill(-hw, hw);
  for (const [u0, u1, oven] of mods) {
    const uc = (u0 + u1) / 2;
    if (oven) {
      p.box(o.front, u0 + 0.002, u1 - 0.002, H - tt - 0.17, H - tt - 0.003, fw0, fw1);
      p.box("screen", u0 + 0.01, u1 - 0.01, ph + 0.1, H - tt - 0.18, fw0, fw1);
      p.box("steel", uc - 0.22, uc + 0.22, H - tt - 0.24, H - tt - 0.222, fw1, fw1 + 0.03);
    } else {
      p.box(o.front, u0 + 0.002, u1 - 0.002, ph + 0.003, H - tt - 0.003, fw0, fw1);
      p.box("brass", uc - 0.1, uc + 0.1, H - tt - 0.07, H - tt - 0.056, fw1, fw1 + 0.02);
    }
  }
  if (su === null) p.box(o.top, -hw, hw, H - tt, H, -hd, hd);
  else {
    // worktop around the sink, a steel basin let into it, a brass tap behind
    const a = su - 0.3;
    const b = su + 0.3;
    const c0 = wc - 0.2;
    const c1 = wc + 0.2;
    p.box(o.top, -hw, a, H - tt, H, -hd, hd);
    p.box(o.top, b, hw, H - tt, H, -hd, hd);
    p.box(o.top, a, b, H - tt, H, -hd, c0);
    p.box(o.top, a, b, H - tt, H, c1, hd);
    const t = 0.008;
    p.box("steel", a, b, H - 0.2, H - 0.19, c0, c1);
    p.box("steel", a, a + t, H - 0.2, H - 0.002, c0, c1);
    p.box("steel", b - t, b, H - 0.2, H - 0.002, c0, c1);
    p.box("steel", a, b, H - 0.2, H - 0.002, c0, c0 + t);
    p.box("steel", a, b, H - 0.2, H - 0.002, c1 - t, c1);
    p.tube("brass", [[su, H, c0 - 0.06], [su, H + 0.32, c0 - 0.06], [su, H + 0.32, c0 + 0.1], [su, H + 0.25, c0 + 0.1]], 0.012);
  }
  if (hu !== null) {
    p.box("screen", hu - 0.29, hu + 0.29, H, H + 0.006, wc - 0.25, wc + 0.25);
    const burners: [number, number, number][] = [[-0.15, -0.12, 0.05], [0.15, -0.12, 0.04], [-0.15, 0.12, 0.04], [0.15, 0.12, 0.055]];
    for (const [du, dw, r] of burners) {
      p.cyl("steel", hu + du, wc + dw, r, H + 0.006, H + 0.016, 16);
      p.cyl("blackMetal", hu + du, wc + dw, r * 0.55, H + 0.016, H + 0.024, 12);
    }
  }
}

function tall(p: Piece, o: Extract<Spec, { kind: "tall" }>): void {
  const { hw, hd } = p;
  const H = o.h ?? 2.2;
  const fw0 = hd - 0.022;
  p.box(o.front, -hw, hw, 0, H, -hd, fw0);
  const cols = 2 * hw > 0.75 ? 2 : 1;
  const cw = (2 * hw) / cols;
  const rows: [number, number][] = o.oven ? [[0.012, 0.75], [1.41, H - 0.004]] : o.fridge ? [[0.012, 0.86], [0.89, H - 0.004]] : [[0.012, H - 0.004]];
  for (let i = 0; i < cols; i++) {
    const u0 = -hw + i * cw;
    const u1 = u0 + cw;
    const hu = cols === 1 || i === 0 ? u1 - 0.05 : u0 + 0.05;
    for (const [v0, v1] of rows) {
      p.box(o.front, u0 + 0.002, u1 - 0.002, v0, v1, fw0, hd);
      const hv = v1 - v0 > 1 ? (v0 < 0.5 ? [v1 - 0.55, v1 - 0.15] : [v0 + 0.1, v0 + 0.5]) : [v1 - 0.25, v1 - 0.08];
      p.box("brass", hu - 0.008, hu + 0.008, hv[0], hv[1], hd, hd + 0.022);
    }
  }
  if (o.oven) {
    p.box("screen", -hw + 0.01, hw - 0.01, 0.78, 1.38, fw0, hd);
    p.box("steel", -0.22, 0.22, 1.31, 1.322, hd, hd + 0.03);
  }
}

function shelves(p: Piece, o: Extract<Spec, { kind: "shelves" }>): void {
  const { hw, hd } = p;
  const spines = ["seaBlue", "oatmeal", "terracotta", "olive", "linen"];
  for (const v of o.levels) {
    p.box(o.wood, -hw, hw, v, v + 0.035, -hd, hd);
    if (o.decor === false) continue;
    const s = v + 0.035;
    let u = -hw + 0.06;
    for (;;) {
      const r = p.rand();
      if (r < 0.3) {
        if (u + 0.22 > hw) break;
        p.cyl("ceramic", u + 0.11, 0, 0.1, s, s + 0.06, 20);
        u += 0.26;
      } else if (r < 0.55) {
        if (u + 0.1 > hw) break;
        p.cyl(p.rand() < 0.5 ? "ceramic" : "potTerracotta", u + 0.045, 0, 0.042, s, s + 0.12 + p.rand() * 0.08, 14);
        u += 0.13;
      } else if (r < 0.75) {
        if (u + 0.13 > hw) break;
        p.cyl("potTerracotta", u + 0.06, 0, 0.05, s, s + 0.1, 14, 0.062);
        p.blob("leaf", u + 0.06, s + 0.16, 0, 0.075, 0.07, 0.075);
        u += 0.17;
      } else {
        if (u + 0.15 > hw) break;
        for (let k = 0; k < 3; k++) p.box(spines[Math.floor(p.rand() * spines.length)], u + k * 0.037, u + k * 0.037 + 0.033, s, s + 0.19 + p.rand() * 0.05, -hd + 0.02, hd - 0.03);
        u += 0.17;
      }
      u += 0.04;
    }
  }
}

function hood(p: Piece, o: Extract<Spec, { kind: "hood" }>): void {
  const { hw, hd } = p;
  p.box(o.key, -hw, hw, 1.62, 1.84, -hd, hd);
  p.box("brass", -hw - 0.003, hw + 0.003, 1.62, 1.645, hd - 0.004, hd + 0.003);
  p.box(o.key, -hw * 0.6, hw * 0.6, 1.84, WALL_H - 0.002, -hd, -hd + p.d * 0.62);
}

/* -------------------------------------------------------------------- bathroom */

function toilet(p: Piece): void {
  const { hd } = p;
  p.soft("ceramic", -0.18, 0.18, 0.38, 0.78, -hd, -hd + 0.16, 0.03, 2);
  p.cyl("steel", 0, -hd + 0.08, 0.025, 0.78, 0.792, 12);
  p.oval("ceramic", 0, -hd + 0.37, 0.17, 0.25, 0, 0.38, 0.72);
  p.oval("ceramic", 0, -hd + 0.38, 0.185, 0.26, 0.38, 0.42);
}

function vanity(p: Piece, o: Extract<Spec, { kind: "vanity" }>): void {
  const { hw, hd } = p;
  p.box(o.front, -hw, hw, 0.36, 0.8, -hd, hd - 0.02);
  p.box(o.front, -hw + 0.003, hw - 0.003, 0.363, 0.577, hd - 0.02, hd);
  p.box(o.front, -hw + 0.003, hw - 0.003, 0.583, 0.797, hd - 0.02, hd);
  for (const v of [0.52, 0.74]) p.box("brass", -0.09, 0.09, v, v + 0.014, hd, hd + 0.02);
  p.box(o.top, -hw, hw, 0.8, 0.83, -hd, hd + 0.01);
  bowl(p, "ceramic", 0, 0.83, 0.02, 0.2, 0.13);
  p.tube("brass", [[0, 0.83, -hd + 0.05], [0, 1.09, -hd + 0.05], [0, 1.09, -hd + 0.17]], 0.011);
  if (o.mirror === "rect") {
    const mw = Math.min(hw - 0.04, 0.4);
    p.box("brass", -mw - 0.02, mw + 0.02, 1.12, 1.92, -hd, -hd + 0.012);
    p.box("mirror", -mw, mw, 1.14, 1.9, -hd + 0.004, -hd + 0.018);
  } else if (o.mirror !== undefined) {
    const r = Math.min(0.32, hw - 0.04);
    p.disc("brass", 0, 1.5, -hd, -hd + 0.012, r + 0.02, 40);
    p.disc("mirror", 0, 1.5, -hd + 0.004, -hd + 0.018, r, 40);
  }
}

function shower(p: Piece, o: Extract<Spec, { kind: "shower" }>): void {
  const { hw, hd } = p;
  p.box("ceramic", -hw, hw, 0, 0.03, -hd, hd);
  p.box("steel", -0.05, 0.05, 0.03, 0.033, -0.05, 0.05);
  const glass = (u0: number, u1: number, w0: number, w1: number) => p.box("railGlass", u0, u1, 0.03, 2.0, w0, w1);
  for (const s of o.glass) {
    if (s === "front") {
      const len = Math.min(2 * hw - 0.05, Math.max(0.8, 2 * hw * 0.7));
      const from = o.from ?? -1;
      const u0 = from < 0 ? -hw : hw - len;
      glass(u0, u0 + len, hd - 0.012, hd - 0.004);
      p.box("brass", u0, u0 + len, 1.985, 2.0, hd - 0.016, hd);
    } else if (s === "left") {
      glass(-hw + 0.004, -hw + 0.012, -hd, hd);
      p.box("brass", -hw, -hw + 0.016, 1.985, 2.0, -hd, hd);
    } else {
      glass(hw - 0.012, hw - 0.004, -hd, hd);
      p.box("brass", hw - 0.016, hw, 1.985, 2.0, -hd, hd);
    }
  }
  const su = (o.head ?? 0) * Math.max(0, hw - 0.25);
  p.tube("brass", [[su, 0.95, -hd + 0.03], [su, 2.05, -hd + 0.03], [su, 2.05, -hd + 0.28]], 0.012);
  p.cyl("brass", su, -hd + 0.28, 0.1, 2.0, 2.03, 24);
  p.box("brass", su - 0.035, su + 0.035, 1.05, 1.15, -hd, -hd + 0.045);
}

function bathtub(p: Piece, o: Extract<Spec, { kind: "bathtub" }>): void {
  const { hw, hd } = p;
  const H = 0.56;
  const t = 0.07;
  p.box("ceramic", -hw, hw, 0, 0.12, -hd, hd);
  p.soft("ceramic", -hw, hw, 0, H, -hd, -hd + t, 0.025, 1);
  p.soft("ceramic", -hw, hw, 0, H, hd - t, hd, 0.025, 1);
  p.soft("ceramic", -hw, -hw + t, 0, H, -hd, hd, 0.025, 1);
  p.soft("ceramic", hw - t, hw, 0, H, -hd, hd, 0.025, 1);
  const s = o.tap ?? -1;
  const tu = s * (hw - t / 2);
  p.tube("brass", [[tu, H, 0], [tu, H + 0.14, 0], [tu - s * 0.13, H + 0.14, 0]], 0.012);
}

function towelRail(p: Piece, o: Extract<Spec, { kind: "towelRail" }>): void {
  const { hw, hd } = p;
  const w = -hd + 0.04;
  for (const s of [-1, 1]) p.tube("brass", [[s * (hw - 0.02), 0.35, w], [s * (hw - 0.02), 1.45, w]], 0.012);
  for (const v of [0.45, 0.7, 0.95, 1.2, 1.42]) p.tube("brass", [[-hw + 0.02, v, w], [hw - 0.02, v, w]], 0.008);
  p.soft(o.towel, -hw + 0.06, hw - 0.06, 0.78, 1.23, w - 0.022, w + 0.022, 0.01, 1);
}

/* ---------------------------------------------------------------- service rooms */

function washer(p: Piece, o: Extract<Spec, { kind: "washer" }>): void {
  const { hw, hd } = p;
  for (let k = 0; k < (o.stack ? 2 : 1); k++) {
    const v0 = k * 0.86;
    p.soft("appliance", -hw, hw, v0, v0 + 0.85, -hd, hd, 0.015, 1);
    p.disc("steel", 0, v0 + 0.4, hd - 0.002, hd + 0.012, 0.19, 32);
    p.disc("screen", 0, v0 + 0.4, hd, hd + 0.016, 0.15, 32);
    p.box("screen", -hw + 0.05, hw - 0.05, v0 + 0.74, v0 + 0.8, hd, hd + 0.004);
  }
}

function heater(p: Piece): void {
  const r = Math.min(p.hw, p.hd);
  p.cyl("appliance", 0, 0, r, 0.35, 1.85, 28);
  p.cyl("steel", -r * 0.4, 0, 0.012, 0.05, 0.35, 8);
  p.cyl("steel", r * 0.4, 0, 0.012, 0.05, 0.35, 8);
}

function storage(p: Piece, o: Extract<Spec, { kind: "storage" }>): void {
  const { hw, hd } = p;
  p.box(o.wood, -hw, -hw + 0.02, 0, 2.0, -hd, hd);
  p.box(o.wood, hw - 0.02, hw, 0, 2.0, -hd, hd);
  for (let i = 0; i < o.levels; i++) {
    const v = 0.06 + (i * 1.9) / Math.max(1, o.levels - 1);
    p.box(o.wood, -hw, hw, v - 0.02, v, -hd, hd);
    if (i === o.levels - 1) break;
    let u = -hw + 0.04;
    for (;;) {
      const bw = 0.26 + p.rand() * 0.18;
      if (u + bw > hw - 0.03) break;
      p.soft(o.boxes[Math.floor(p.rand() * o.boxes.length)], u, u + bw, v, v + 0.2 + p.rand() * 0.12, -hd + 0.03, hd - 0.03, 0.015, 1);
      u += bw + 0.03;
    }
  }
}

/* ---------------------------------------------------------------------- plants */

function plant(p: Piece, o: Extract<Spec, { kind: "plant" }>): void {
  const { hw, hd } = p;
  const R = Math.min(hw, hd);
  const potH = o.potH ?? Math.min(0.5, o.h * 0.3);
  if (o.type === "flowers") {
    // a long box of foliage studded with pink and white flowers
    p.soft(o.pot, -hw, hw, 0, potH, -hd, hd, 0.02, 1);
    p.box("soil", -hw + 0.03, hw - 0.03, potH - 0.03, potH - 0.005, -hd + 0.03, hd - 0.03);
    for (let u = -hw + 0.12; u < hw - 0.08; u += 0.17) {
      const r = Math.min(0.13, hd + 0.02);
      p.blob("leaf", u, potH + r * 0.55, 0, r, r * 0.75, r, 1);
      for (let k = 0; k < 5; k++) {
        const a = p.rand() * Math.PI * 2;
        const key = k === 4 ? "blossomWhite" : "bougainvillea";
        p.blob(key, u + Math.cos(a) * r * 0.75, potH + r * (0.75 + p.rand() * 0.5), Math.sin(a) * r * 0.75, 0.045, 0.035, 0.045, 0);
      }
    }
    return;
  }
  if (o.type === "lavender") {
    p.soft(o.pot, -hw, hw, 0, potH, -hd, hd, 0.02, 1);
    p.box("soil", -hw + 0.03, hw - 0.03, potH - 0.03, potH - 0.005, -hd + 0.03, hd - 0.03);
    for (let u = -hw + 0.13; u < hw - 0.1; u += 0.2) {
      p.blob("oliveLeaf", u, potH + 0.05, 0, 0.1, 0.07, Math.min(0.1, hd - 0.02));
      for (let k = 0; k < 7; k++) {
        const a = k * 0.9 + p.rand();
        const rr = 0.03 + p.rand() * 0.05;
        const top = potH + o.h * (0.75 + p.rand() * 0.25);
        p.cone("lavender", u + Math.cos(a) * rr, Math.sin(a) * rr * 0.8, 0.014, potH + 0.1, top, 4);
      }
    }
    return;
  }
  // pot (round terracotta or square stone), soil
  if (o.square) {
    p.soft(o.pot, -R, R, 0, potH, -R, R, 0.02, 1);
    p.box("soil", -R + 0.03, R - 0.03, potH - 0.03, potH + 0.002, -R + 0.03, R - 0.03);
  } else {
    p.lathe(o.pot, 0, 0, [[0, 0], [R * 0.72, 0], [R * 0.96, potH * 0.9], [R, potH], [R * 0.9, potH], [R * 0.88, potH - 0.04], [0, potH - 0.04]], 24);
    p.cyl("soil", 0, 0, R * 0.88, potH - 0.04, potH - 0.025, 20);
  }
  const top = o.h;
  const stem = (to: number) => p.tube("bark", [[0, potH - 0.03, 0], [0.025, potH + (to - potH) * 0.5, 0.01], [-0.01, to, 0.02]], Math.max(0.012, R * 0.08), 6);
  if (o.type === "topiary") {
    const r = Math.min(R * 1.15, (top - potH) * 0.36);
    stem(top - r * 1.6);
    p.blob("leaf", 0, top - r, 0, r, r * 0.95, r, 2);
    return;
  }
  const crown = o.type === "leafy" ? 0.55 : 0.68;
  const cv = potH + (top - potH) * crown;
  const spread = Math.max(R * 1.1, (top - potH) * (o.type === "leafy" ? 0.3 : 0.27));
  stem(cv);
  const key = o.type === "olive" ? "oliveLeaf" : "leaf";
  const n = o.type === "leafy" ? 14 : 10;
  for (let i = 0; i < n; i++) {
    const a = i * 2.4 + p.rand();
    const rr = spread * (0.25 + 0.65 * p.rand());
    const sz = spread * (o.type === "leafy" ? 0.32 : 0.42 + 0.25 * p.rand());
    const flat = o.type === "leafy" ? 0.45 : 0.8;
    p.blob(key, Math.cos(a) * rr, cv + (p.rand() - 0.3) * spread * 0.9, Math.sin(a) * rr, sz, sz * flat, sz, 1);
  }
  if (o.type === "lemon" || o.type === "bougainvillea") {
    const fruit = o.type === "lemon" ? 12 : 30;
    for (let i = 0; i < fruit; i++) {
      const a = p.rand() * Math.PI * 2;
      const e = (p.rand() - 0.3) * 1.2;
      const rr = spread * 0.95;
      const x = Math.cos(a) * Math.cos(e) * rr;
      const z = Math.sin(a) * Math.cos(e) * rr;
      const y = cv + Math.sin(e) * rr * 0.8;
      if (o.type === "lemon") p.blob("lemon", x, y, z, 0.036, 0.03, 0.03, 1);
      else p.blob("bougainvillea", x, y, z, 0.075, 0.055, 0.075, 1);
    }
  }
}

function logs(p: Piece): void {
  const { hw } = p;
  p.log("bark", -hw + 0.04, hw - 0.04, 0.05, -0.05, 0.045);
  p.log("walnut", -hw + 0.08, hw - 0.02, 0.05, 0.06, 0.04);
  p.log("bark", -hw + 0.02, hw - 0.1, 0.12, 0.0, 0.04);
}

/* ------------------------------------------------------------------------ build */

function frameOf(it: Placement): Frame {
  const m = new THREE.Matrix4().makeRotationY(THREE.MathUtils.degToRad(it.rot));
  m.setPosition(it.at[0], FLOOR_Y + (it.y ?? 0), it.at[1]);
  return new Frame(m);
}

/** Build every item into the bins' current section. */
export function furnish(ctx: Ctx, items: readonly Item[]): void {
  for (const it of items) {
    const p = new Piece(ctx.bins, frameOf(it), it.w, it.d, ctx.rand, ctx.detail);
    switch (it.kind) {
      case "bed": bed(p, it); break;
      case "nightstand": nightstand(p, it); break;
      case "wardrobe": wardrobe(p, it); break;
      case "rail": rail(p, it); break;
      case "sofa": sofa(p, it); break;
      case "armchair": armchair(p, it); break;
      case "table": table(p, it); break;
      case "chair": chair(p, it); break;
      case "rug": rug(p, it); break;
      case "floorLamp": floorLamp(p, it); break;
      case "lamp": tableLamp(p, 0, 0, 0, it.shade); break;
      case "counter": counter(p, it, it); break;
      case "tall": tall(p, it); break;
      case "shelves": shelves(p, it); break;
      case "hood": hood(p, it); break;
      case "toilet": toilet(p); break;
      case "vanity": vanity(p, it); break;
      case "shower": shower(p, it); break;
      case "bathtub": bathtub(p, it); break;
      case "towelRail": towelRail(p, it); break;
      case "washer": washer(p, it); break;
      case "heater": heater(p); break;
      case "storage": storage(p, it); break;
      case "sideboard": sideboard(p, it); break;
      case "tv": tv(p); break;
      case "desk": desk(p, it); break;
      case "art": art(p, it); break;
      case "plant": plant(p, it); break;
      case "logs": logs(p); break;
      case "bowl": lemons(p, 0, 0, 0); break;
    }
  }
}
