/**
 * Apartment floor plan: every dimension the generator uses lives here.
 *
 * SOURCE
 * ------
 * `Apartment floor plan/Plan 3.png`, an orthographic plan with room dimensions.
 * Plans 1 (3D render) and 2 (coloured plan) show the same layout and were used for
 * the door swings, the balcony door and the window types. Wall faces were measured
 * on Plan 3 at 129.5 px per metre, a scale fitted to its nine labelled room
 * dimensions. Every one of them matches to within 2 cm:
 *
 *   Master bedroom 2.70 × 4.69   Bedroom 2.65 × 3.54   Kitchen 5.38 (width)
 *   Living room 5.37 (width)     Hall 1.81 × 4.89      En-suite 1.80 × 1.66
 *   Bathroom 2.74 × 1.78         Balcony 0.94 × 4.77
 *
 * COORDINATES
 * -----------
 * Plan metres. Origin at the inside corner of the master bedroom (top-left of the
 * plan). +X runs to the right (towards the balcony), +Z down the plan (towards the
 * entrance), Y is up and the ground is Y = 0. The entrance side faces +Z, as the
 * building's front does. The generator centres the finished model on the origin.
 *
 * Tags:
 *   measured  on Plan 3, ±2 cm
 *   estimate  not shown on any plan
 */

/** Plan 3 scale (px per metre), for re-measuring. */
export const PX_PER_M = 129.5;

/** Exterior wall thickness (estimate). The plan draws schematic 0.14 m walls; they are thickened outwards so room sizes stay as measured. */
export const EXT = 0.25;
/** Top of the structural slab, finished floor level and the cut height of the walls (estimates). */
export const SLAB_TOP = 0.17;
export const FLOOR_Y = 0.2;
export const WALL_H = 2.6;
export const TOP = FLOOR_Y + WALL_H;
/** Thin dark band on the cut top of every wall: the "poche" of a floor plan. */
export const CAP_T = 0.012;

/** Door and window heights above the finished floor (estimates). */
export const DOOR_H = 2.1;
export const WINDOW = { sill: 0.9, head: 2.25 };
export const BALCONY = { doorHead: 2.25, windowSill: 0.6, railTop: 1.06 };
export const FIREBOX_H = 0.72;

/** Inside faces of the shell (measured). */
export const IN = {
  left: 0,
  /** Left wall below the notch (bathrooms, hall). */
  leftLower: 1.205,
  right: 10.903,
  rear: 0,
  /** Inside face of the short wall closing the notch below the master bedroom. */
  notch: 3.019,
  front: 8.51,
};

/** Outside faces after thickening. */
export const OUT = {
  left: IN.left - EXT,
  leftLower: IN.leftLower - EXT,
  right: IN.right + EXT,
  rear: IN.rear - EXT,
  notch: IN.notch + EXT,
  front: IN.front + EXT,
};

/** Recessed balcony (loggia) on the right: glazing line, side piers, railing line (measured). */
export const LOGGIA = {
  /** Inside and outside faces of the glazed wall between the living room and the balcony. */
  glazingIn: 9.861,
  glazingOut: 10.0,
  /** Rear pier (z) and front pier (z), both running from the glazing line to the outer face. */
  rearPier: [2.347, 2.842] as const,
  frontPier: [7.598, 7.737] as const,
  /** Railing on the line of the plan's outer wall, so the clear depth stays 0.94 m. */
  rail: 10.95,
  /** Glazed sliding door (top) and fixed window (bottom), along z. */
  door: [2.896, 4.826] as const,
  window: [4.888, 7.467] as const,
};

/** Rear windows, along x (measured). */
export const REAR_WINDOWS = [
  { a0: 0.68, a1: 1.954, panels: 1 }, // master bedroom
  { a0: 3.923, a1: 4.765, panels: 1 }, // bedroom
  { a0: 7.382, a1: 10.116, panels: 2 }, // kitchen, two sashes
];

/** Entrance door in the front wall, along x (measured). */
export const ENTRANCE = { a0: 4.193, a1: 5.181 };

/** Chimney breast projecting from the front wall, with the firebox let into it (measured). */
export const FIREPLACE = {
  breast: { x0: 7.081, x1: 8.487, z1: 9.251 },
  firebox: { x0: 7.533, x1: 8.019, z1: 8.896 },
  /** Slate surround and hearth: the hatched masonry on Plan 3. */
  surround: { x0: 7.243, x1: 8.347, height: 1.0 },
  hearthDepth: 0.45,
};

/** A rectangular opening along a wall: [a0, a1] along its long axis, v0..v1 above the finished floor (v0 = 0: cut to the slab). */
export interface Hole {
  a0: number;
  a1: number;
  v0: number;
  v1: number;
}

/** An axis-aligned wall in plan; it runs along whichever of x and z is longer. */
export interface WallSpec {
  name: string;
  x0: number;
  x1: number;
  z0: number;
  z1: number;
  holes?: Hole[];
}

const door = (a0: number, a1: number): Hole => ({ a0, a1, v0: 0, v1: DOOR_H });

/** Shell walls. Corners are owned by one wall each, so nothing overlaps. */
export const EXTERIOR_WALLS: WallSpec[] = [
  {
    name: "Rear",
    x0: OUT.left,
    x1: OUT.right,
    z0: OUT.rear,
    z1: IN.rear,
    holes: REAR_WINDOWS.map((w) => ({ a0: w.a0, a1: w.a1, v0: WINDOW.sill, v1: WINDOW.head })),
  },
  { name: "LeftUpper", x0: OUT.left, x1: IN.left, z0: IN.rear, z1: IN.notch },
  { name: "Notch", x0: OUT.left, x1: OUT.leftLower, z0: IN.notch, z1: OUT.notch },
  { name: "LeftLower", x0: OUT.leftLower, x1: IN.leftLower, z0: IN.notch, z1: OUT.front },
  {
    name: "Front",
    x0: IN.leftLower,
    x1: OUT.right,
    z0: IN.front,
    z1: OUT.front,
    holes: [door(ENTRANCE.a0, ENTRANCE.a1), { a0: FIREPLACE.firebox.x0, a1: FIREPLACE.firebox.x1, v0: 0, v1: FIREBOX_H }],
  },
  { name: "RightUpper", x0: IN.right, x1: OUT.right, z0: IN.rear, z1: LOGGIA.rearPier[0] },
  { name: "LoggiaRearPier", x0: LOGGIA.glazingIn, x1: OUT.right, z0: LOGGIA.rearPier[0], z1: LOGGIA.rearPier[1] },
  {
    name: "LoggiaGlazing",
    x0: LOGGIA.glazingIn,
    x1: LOGGIA.glazingOut,
    z0: LOGGIA.rearPier[1],
    z1: LOGGIA.frontPier[0],
    holes: [
      { a0: LOGGIA.door[0], a1: LOGGIA.door[1], v0: 0, v1: BALCONY.doorHead },
      { a0: LOGGIA.window[0], a1: LOGGIA.window[1], v0: BALCONY.windowSill, v1: WINDOW.head },
    ],
  },
  { name: "LoggiaFrontPier", x0: LOGGIA.glazingIn, x1: OUT.right, z0: LOGGIA.frontPier[0], z1: LOGGIA.frontPier[1] },
  { name: "RightLower", x0: IN.right, x1: OUT.right, z0: LOGGIA.frontPier[1], z1: IN.front },
];

/** Partitions, as drawn (measured). */
export const INTERIOR_WALLS: WallSpec[] = [
  { name: "MasterBedroom|Bedroom", x0: 2.718, x1: 2.795, z0: 0, z1: 3.552 },
  { name: "Bedroom|Hall", x0: 2.718, x1: 5.452, z0: 3.552, z1: 3.629, holes: [door(4.556, 5.382)] },
  { name: "Bedroom+Hall|Living", x0: 5.452, x1: 5.537, z0: 0, z1: IN.front, holes: [door(3.791, 4.68)] },
  { name: "MasterBedroom|Hall", x0: 3.521, x1: 3.653, z0: 3.629, z1: 4.68, holes: [door(3.722, 4.587)] },
  { name: "MasterBedroom|EnSuite+Utility", x0: IN.leftLower, x1: 4.046, z0: 4.68, z1: 4.772, holes: [door(1.405, 2.224)] },
  { name: "EnSuite|Utility", x0: 3.027, x1: 3.112, z0: 4.772, z1: 6.429 },
  { name: "Utility+Bathroom|Hall", x0: 3.961, x1: 4.046, z0: 4.772, z1: IN.front, holes: [door(4.942, 5.761), door(6.919, 7.737)] },
  { name: "EnSuite|Bathroom", x0: IN.leftLower, x1: 3.112, z0: 6.429, z1: 6.726 },
  { name: "Utility|Bathroom", x0: 3.112, x1: 3.961, z0: 6.641, z1: 6.726 },
  { name: "HallDuct", x0: 5.189, x1: 5.452, z0: 4.819, z1: 5.297 },
];

/**
 * Door leaves, from Plan 2's swings. `axis`: the direction the wall runs; `face`:
 * the wall face on the side the door opens to; `swing`: +1 / −1 along the other
 * axis; `hinge`: which end of the opening carries the hinges.
 */
export interface DoorSpec {
  name: string;
  axis: "x" | "z";
  a0: number;
  a1: number;
  /** Wall faces (the wall spans face0..face1 across its thickness). */
  face0: number;
  face1: number;
  swing: 1 | -1;
  hinge: 0 | 1;
  entrance?: boolean;
}

export const DOORS: DoorSpec[] = [
  { name: "EnSuite", axis: "x", a0: 1.405, a1: 2.224, face0: 4.68, face1: 4.772, swing: -1, hinge: 1 },
  { name: "MasterBedroom", axis: "z", a0: 3.722, a1: 4.587, face0: 3.521, face1: 3.653, swing: -1, hinge: 1 },
  { name: "Bedroom", axis: "x", a0: 4.556, a1: 5.382, face0: 3.552, face1: 3.629, swing: -1, hinge: 1 },
  { name: "Living", axis: "z", a0: 3.791, a1: 4.68, face0: 5.452, face1: 5.537, swing: 1, hinge: 1 },
  { name: "Utility", axis: "z", a0: 4.942, a1: 5.761, face0: 3.961, face1: 4.046, swing: 1, hinge: 1 },
  { name: "Bathroom", axis: "z", a0: 6.919, a1: 7.737, face0: 3.961, face1: 4.046, swing: -1, hinge: 1 },
  { name: "Entrance", axis: "x", a0: ENTRANCE.a0, a1: ENTRANCE.a1, face0: IN.front, face1: OUT.front, swing: -1, hinge: 1, entrance: true },
];
/** How far the leaves stand open (degrees). */
export const DOOR_OPEN = 78;

/** Floor finishes: oak everywhere except the bathrooms (tiles) and the balcony (pavers). Rectangles may run under walls. */
export const FLOORS: { key: string; x0: number; x1: number; z0: number; z1: number }[] = [
  { key: "oak", x0: IN.left, x1: IN.right, z0: IN.rear, z1: LOGGIA.rearPier[0] },
  { key: "oak", x0: IN.left, x1: LOGGIA.glazingIn, z0: LOGGIA.rearPier[0], z1: IN.notch },
  { key: "oak", x0: IN.leftLower, x1: LOGGIA.glazingIn, z0: IN.notch, z1: 4.772 },
  { key: "oak", x0: 3.027, x1: LOGGIA.glazingIn, z0: 4.772, z1: 6.726 },
  { key: "oak", x0: 3.961, x1: LOGGIA.glazingIn, z0: 6.726, z1: IN.front },
  { key: "oak", x0: LOGGIA.glazingIn, x1: IN.right, z0: LOGGIA.frontPier[1], z1: IN.front },
  { key: "tiles", x0: IN.leftLower, x1: 3.027, z0: 4.772, z1: 6.429 }, // en-suite
  { key: "tiles", x0: IN.leftLower, x1: 3.961, z0: 6.726, z1: IN.front }, // bathroom
];

/** Structural slab under the whole footprint (including the chimney breast). */
export const SLABS = [
  { x0: OUT.left, x1: OUT.right, z0: OUT.rear, z1: OUT.notch },
  { x0: OUT.leftLower, x1: OUT.right, z0: OUT.notch, z1: OUT.front },
  { x0: FIREPLACE.breast.x0, x1: FIREPLACE.breast.x1, z0: OUT.front, z1: FIREPLACE.breast.z1 },
];

/** Main rectangle of the footprint (without the chimney breast), used to centre the model. */
export const BOUNDS = { x0: OUT.left, x1: OUT.right, z0: OUT.rear, z1: OUT.front };

/** Evidence register, as for the building: what was drawn and what was assumed. */
export const EVIDENCE: Record<string, { status: "observed" | "inferred"; note: string }> = {
  Walls: { status: "observed", note: "Plan 3 wall faces; exterior walls thickened outwards to 0.25 m (estimate)" },
  Windows: { status: "observed", note: "Positions from Plan 3; sill and head heights are estimates" },
  Doors: { status: "observed", note: "Openings from Plan 3, swings from Plan 2; leaf height and open angle are estimates" },
  Balcony: { status: "observed", note: "Recessed balcony and its sliding door from Plans 1–3; railing type follows the building" },
  Fireplace: { status: "observed", note: "Chimney breast and firebox from Plan 3; slate surround and mantel are inferred" },
  Floors: { status: "inferred", note: "Oak, tiles in the bathrooms and pavers on the balcony, as rendered in Plan 1" },
};
