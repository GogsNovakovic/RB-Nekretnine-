/**
 * Two-bedroom layout: `Apartment floor plan/Plan 3.png` (dimensioned plan). Plans 1
 * (3D render) and 2 (coloured plan) show the same flat and supplied the door swings,
 * the balcony door and the window types.
 *
 * Measured on Plan 3 at 129.5 px/m, a scale fitted to its nine labelled room sizes;
 * every one matches to within 2 cm (master bedroom 2.70 × 4.69, bedroom 2.65 × 3.54,
 * kitchen 5.38 wide, living room 5.37 wide, hall 1.81 × 4.89, en-suite 1.80 × 1.66,
 * bathroom 2.74 × 1.78, balcony 0.94 × 4.77 m).
 *
 * Origin: inside corner of the master bedroom (top-left of the plan). +X towards the
 * balcony, +Z towards the entrance.
 */
import * as THREE from "three";
import type { Ctx } from "../../building/components";
import { wallWithHoles } from "../../building/geom";
import { ALONG_X, V, planBox } from "../kit";
import { CAP_T, EXT, FLOOR_Y, Layout, Opening, SLAB_TOP, TOP } from "../spec";

/** Inside faces of the shell. */
const IN = { left: 0, leftLower: 1.205, right: 10.903, rear: 0, notch: 3.019, front: 8.51 };
/** Outside faces after thickening. */
const OUT = { left: IN.left - EXT, leftLower: IN.leftLower - EXT, right: IN.right + EXT, rear: IN.rear - EXT, notch: IN.notch + EXT, front: IN.front + EXT };

/** Recessed balcony (loggia) on the right: glazing line, side piers, railing on the plan's outer wall line (clear depth 0.94 m). */
const LOGGIA = { glazingIn: 9.861, glazingOut: 10.0, rearPier: [2.347, 2.842], frontPier: [7.598, 7.737], rail: 10.95 };

/** Chimney breast projecting from the front wall, with the firebox let into it. */
const FIREPLACE = {
  breast: { x0: 7.081, x1: 8.487, z1: 9.251 },
  firebox: { x0: 7.533, x1: 8.019, z1: 8.896, height: 0.72 },
  /** Slate surround and hearth: the hatched masonry on Plan 3 (surround and mantel are inferred). */
  surround: { x0: 7.243, x1: 8.347, height: 1.0 },
  hearthDepth: 0.45,
};

const door = (a0: number, a1: number, swing: 1 | -1, hinge: 0 | 1, entrance = false): Opening => ({ kind: "door", a0, a1, swing, hinge, entrance });

function fireplace(ctx: Ctx, occluders: THREE.Box3[]): void {
  const { bins } = ctx;
  const B = FIREPLACE.breast;
  const F = FIREPLACE.firebox;
  const S = FIREPLACE.surround;
  bins.section("Fireplace", () => {
    // chimney breast outside the front wall; the firebox is let into its first 14 cm
    wallWithHoles(bins, "wall", ALONG_X, { u0: B.x0, u1: B.x1, v0: SLAB_TOP, v1: TOP }, OUT.front, F.z1, [{ u0: F.x0, u1: F.x1, v0: SLAB_TOP - 0.001, v1: FLOOR_Y + F.height }]);
    planBox(bins, "wall", B.x0, B.x1, SLAB_TOP, TOP, F.z1, B.z1);
    planBox(bins, "wallCap", B.x0, B.x1, TOP, TOP + CAP_T, OUT.front, B.z1);
    occluders.push(new THREE.Box3(V(B.x0, SLAB_TOP, OUT.front), V(B.x1, TOP + CAP_T, B.z1)));
    // soot-black firebox lining
    const t = 0.01;
    const fv1 = FLOOR_Y + F.height;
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

export const TWO_BED: Layout = {
  id: "two-bed",
  source: "Apartment floor plan/Plan 3.png (with Plans 1 and 2)",

  exterior: [
    {
      name: "Rear",
      x0: OUT.left,
      x1: OUT.right,
      z0: OUT.rear,
      z1: IN.rear,
      out: -1,
      openings: [
        { kind: "window", a0: 0.68, a1: 1.954 }, // master bedroom
        { kind: "window", a0: 3.923, a1: 4.765 }, // bedroom
        { kind: "window", a0: 7.382, a1: 10.116, panels: 2 }, // kitchen
      ],
    },
    { name: "LeftUpper", x0: OUT.left, x1: IN.left, z0: IN.rear, z1: IN.notch, out: -1 },
    { name: "Notch", x0: OUT.left, x1: OUT.leftLower, z0: IN.notch, z1: OUT.notch, out: 1 },
    { name: "LeftLower", x0: OUT.leftLower, x1: IN.leftLower, z0: IN.notch, z1: OUT.front, out: -1 },
    {
      name: "Front",
      x0: IN.leftLower,
      x1: OUT.right,
      z0: IN.front,
      z1: OUT.front,
      out: 1,
      openings: [door(4.193, 5.181, -1, 1, true), { kind: "hole", a0: FIREPLACE.firebox.x0, a1: FIREPLACE.firebox.x1, v0: 0, v1: FIREPLACE.firebox.height }],
    },
    { name: "RightUpper", x0: IN.right, x1: OUT.right, z0: IN.rear, z1: LOGGIA.rearPier[0], out: 1 },
    { name: "LoggiaRearPier", x0: LOGGIA.glazingIn, x1: OUT.right, z0: LOGGIA.rearPier[0], z1: LOGGIA.rearPier[1], out: 1 },
    {
      name: "LoggiaGlazing",
      x0: LOGGIA.glazingIn,
      x1: LOGGIA.glazingOut,
      z0: LOGGIA.rearPier[1],
      z1: LOGGIA.frontPier[0],
      out: 1,
      openings: [
        { kind: "glazedDoor", a0: 2.896, a1: 4.826, panels: 2, sliding: true },
        { kind: "window", a0: 4.888, a1: 7.467, sill: 0.6, panels: 2 },
      ],
    },
    { name: "LoggiaFrontPier", x0: LOGGIA.glazingIn, x1: OUT.right, z0: LOGGIA.frontPier[0], z1: LOGGIA.frontPier[1], out: 1 },
    { name: "RightLower", x0: IN.right, x1: OUT.right, z0: LOGGIA.frontPier[1], z1: IN.front, out: 1 },
  ],

  // doors: swings from Plan 2
  interior: [
    { name: "MasterBedroom|Bedroom", x0: 2.718, x1: 2.795, z0: 0, z1: 3.552 },
    { name: "Bedroom|Hall", x0: 2.718, x1: 5.452, z0: 3.552, z1: 3.629, openings: [door(4.556, 5.382, -1, 1)] },
    { name: "Bedroom+Hall|Living", x0: 5.452, x1: 5.537, z0: 0, z1: IN.front, openings: [door(3.791, 4.68, 1, 1)] },
    { name: "MasterBedroom|Hall", x0: 3.521, x1: 3.653, z0: 3.629, z1: 4.68, openings: [door(3.722, 4.587, -1, 1)] },
    { name: "MasterBedroom|EnSuite+Utility", x0: IN.leftLower, x1: 4.046, z0: 4.68, z1: 4.772, openings: [door(1.405, 2.224, -1, 1)] },
    { name: "EnSuite|Utility", x0: 3.027, x1: 3.112, z0: 4.772, z1: 6.429 },
    { name: "Utility+Bathroom|Hall", x0: 3.961, x1: 4.046, z0: 4.772, z1: IN.front, openings: [door(4.942, 5.761, 1, 1), door(6.919, 7.737, -1, 1)] },
    { name: "EnSuite|Bathroom", x0: IN.leftLower, x1: 3.112, z0: 6.429, z1: 6.726 },
    { name: "Utility|Bathroom", x0: 3.112, x1: 3.961, z0: 6.641, z1: 6.726 },
    { name: "HallDuct", x0: 5.189, x1: 5.452, z0: 4.819, z1: 5.297 },
  ],

  slabs: [
    { x0: OUT.left, x1: OUT.right, z0: OUT.rear, z1: OUT.notch },
    { x0: OUT.leftLower, x1: OUT.right, z0: OUT.notch, z1: OUT.front },
    { x0: FIREPLACE.breast.x0, x1: FIREPLACE.breast.x1, z0: OUT.front, z1: FIREPLACE.breast.z1 },
  ],

  floors: [
    { key: "oak", x0: IN.left, x1: IN.right, z0: IN.rear, z1: LOGGIA.rearPier[0] },
    { key: "oak", x0: IN.left, x1: LOGGIA.glazingIn, z0: LOGGIA.rearPier[0], z1: IN.notch },
    { key: "oak", x0: IN.leftLower, x1: LOGGIA.glazingIn, z0: IN.notch, z1: 4.772 },
    { key: "oak", x0: 3.027, x1: LOGGIA.glazingIn, z0: 4.772, z1: 6.726 },
    { key: "oak", x0: 3.961, x1: LOGGIA.glazingIn, z0: 6.726, z1: IN.front },
    { key: "oak", x0: LOGGIA.glazingIn, x1: IN.right, z0: LOGGIA.frontPier[1], z1: IN.front },
    { key: "tiles", x0: IN.leftLower, x1: 3.027, z0: 4.772, z1: 6.429 }, // en-suite
    { key: "tiles", x0: IN.leftLower, x1: 3.961, z0: 6.726, z1: IN.front }, // bathroom
  ],

  balconies: [
    {
      deck: { x0: LOGGIA.glazingOut, x1: LOGGIA.rail + 0.02, z0: LOGGIA.rearPier[1], z1: LOGGIA.frontPier[0] },
      rail: [
        [LOGGIA.rail, LOGGIA.frontPier[0] - 0.03],
        [LOGGIA.rail, LOGGIA.rearPier[1] + 0.03],
      ],
    },
  ],

  extras: fireplace,

  evidence: {
    Walls: { status: "observed", note: "Plan 3 wall faces; exterior walls thickened outwards to 0.25 m (estimate)" },
    Windows: { status: "observed", note: "Positions from Plan 3; sill and head heights are estimates" },
    Doors: { status: "observed", note: "Openings from Plan 3, swings from Plan 2; leaf height and open angle are estimates" },
    Balcony: { status: "observed", note: "Recessed balcony and its sliding door from Plans 1–3; railing type follows the building" },
    Fireplace: { status: "observed", note: "Chimney breast and firebox from Plan 3; slate surround and mantel are inferred" },
    Floors: { status: "inferred", note: "Oak, tiles in the bathrooms, as rendered in Plan 1" },
  },
};
