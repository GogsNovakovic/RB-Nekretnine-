/**
 * Apartment floor plans: shared heights and thicknesses, and the data format each
 * layout in lib/apartment/layouts/ is written in. The generator (apartment.ts) turns
 * a Layout into an open-topped, furnished 3D floor plan.
 *
 * COORDINATES
 * -----------
 * Plan metres. Each layout puts its origin at an inside corner of the shell (top-left
 * of its source drawing). +X runs to the right of the drawing, +Z down the drawing,
 * Y is up and the ground is Y = 0. The generator centres the finished model on the
 * origin.
 *
 * None of the drawings gives a height, a wall build-up or a finish, so everything in
 * this file is an ESTIMATE, the same for all layouts.
 *
 * Furniture and finishes (painted feature walls, wall tiles) are a suggested
 * scheme, not part of the drawings: see furniture.ts and each layout's `furniture`.
 */
import type * as THREE from "three";
import type { Ctx } from "../building/components";
import type { Item } from "./furniture";

/** Exterior wall thickness. The drawings show schematic 0.12–0.17 m walls; they are thickened outwards so room sizes stay as drawn. */
export const EXT = 0.25;
/** Top of the structural slab, finished floor level and the cut height of the walls. */
export const SLAB_TOP = 0.17;
export const FLOOR_Y = 0.2;
export const WALL_H = 2.6;
export const TOP = FLOOR_Y + WALL_H;
/** Thin dark band on the cut top of every wall: the "poche" of a floor plan. */
export const CAP_T = 0.012;

/** Door, glazed-door and window heights above the finished floor. */
export const DOOR_H = 2.1;
export const GLAZED_DOOR_H = 2.25;
export const WINDOW = { sill: 0.9, head: 2.25 };
/** The balcony deck sits this far below the finished floor (furniture on it: y = −DECK_DROP). */
export const DECK_DROP = 0.012;
/** Balcony railing height above the deck. */
export const RAIL_TOP = 1.06;
/** How far door leaves stand open (degrees). */
export const DOOR_OPEN = 78;
/** One storey, floor to floor (as the building's assumed storey). */
export const STOREY = 3.0;

export interface Rect {
  x0: number;
  x1: number;
  z0: number;
  z1: number;
}

/**
 * An opening in a wall, [a0, a1] along the wall's long axis.
 *  door        hinged leaf standing open; `swing` +1 / −1 along the other axis, `hinge` 0 = at a0, 1 = at a1
 *  window      glazed window, sill and head above the floor
 *  glazedDoor  full-height glazing (balcony, terrace or bi-fold doors)
 *  hole        plain opening, v0..v1 above the floor (v0 = 0: cut down to the slab)
 */
export type Opening =
  | { kind: "door"; a0: number; a1: number; swing: 1 | -1; hinge: 0 | 1; entrance?: boolean }
  | { kind: "window"; a0: number; a1: number; sill?: number; head?: number; panels?: number }
  | { kind: "glazedDoor"; a0: number; a1: number; panels?: number; sliding?: boolean; head?: number }
  | { kind: "hole"; a0: number; a1: number; v0: number; v1: number };

/**
 * An axis-aligned wall; it runs along whichever of x and z is longer. Exterior walls
 * say which side is outside (`out`: +1 / −1 along the across axis), so windows can be
 * glazed from the right face.
 */
export interface WallSpec extends Rect {
  name: string;
  out?: 1 | -1;
  openings?: Opening[];
}

export interface FloorRect extends Rect {
  key: string;
}

/**
 * Balcony: paved deck and a glass railing. `rail` is a polyline in plan; walking along
 * it, the outside is on the right (with +Z down the drawing).
 */
export interface BalconySpec {
  deck: Rect;
  rail: [number, number][];
}

/** Paved area on the ground outside the shell (porch, door step); `top` is its surface height. */
export interface PadSpec extends Rect {
  top: number;
}

/**
 * A finish on one face of a named wall: a painted feature wall or wall tiles, a few
 * millimetres proud of the face. `side` +1 is the face at the wall's larger across
 * coordinate (its +x face for a wall along z, its +z face for a wall along x). It runs
 * a0..a1 along the wall and v0..v1 above the finished floor (default: floor to the cut
 * height); the wall's openings are cut out of it.
 */
export interface Finish {
  wall: string;
  side: 1 | -1;
  key: string;
  a0: number;
  a1: number;
  v0?: number;
  v1?: number;
}

/** Thickness of a finish layer (paint and plaster, or tiles on adhesive). */
export const FINISH_T = 0.006;

export interface Evidence {
  status: "observed" | "inferred";
  note: string;
}

export interface Layout {
  id: string;
  /** Source drawing(s), for the record. */
  source: string;
  exterior: WallSpec[];
  interior: WallSpec[];
  /** Structural slab; leave out stair openings. */
  slabs: Rect[];
  /** Floor finishes (key = material). Rectangles may run under walls. */
  floors: FloorRect[];
  balconies?: BalconySpec[];
  pads?: PadSpec[];
  /** Closed cupboard and wardrobe fronts, floor to door height. */
  fronts?: Rect[];
  /** Painted feature walls and wall tiles. */
  finishes?: Finish[];
  /** Loose and fitted furniture, sanitaryware, appliances, rugs and plants (furniture.ts). */
  furniture?: Item[];
  /** Anything specific to one layout (fireplace, staircase), built in its own scene section. */
  extras?: (ctx: Ctx, occluders: THREE.Box3[]) => void;
  /** Evidence register, as for the building: what was drawn and what was assumed. Keys are scene section names. */
  evidence: Record<string, Evidence>;
}
