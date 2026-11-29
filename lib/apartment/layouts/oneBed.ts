/**
 * One-bedroom layout: `Apartment floor plan/Plan 4.png`.
 *
 * Measured at 136.8 px/m across and 135.7 px/m down, from the drawing's dimension
 * lines (3′3″ + 10′2″ + 13′6″ = 26′11″ wide, 24′1″ deep). The labelled areas check
 * out: kitchen/living 259 sq ft (24.1 m²) and bedroom 131 sq ft (12.2 m²).
 *
 * Origin: inside corner of the kitchen (top-left of the shell). +X towards the
 * bedroom, +Z towards the living-room windows. The balcony runs the full length of the
 * left side; a private staircase along the right wall goes down from the entrance
 * landing to the floor below.
 */
import type { Ctx } from "../../building/components";
import { tube } from "../../building/geom";
import { ALONG_X, fadedBox, groundMask } from "../kit";
import { EXT, FLOOR_Y, Layout, Opening, STOREY } from "../spec";

const IN = { left: 0, right: 7.061, rear: 0, front: 7.074 };
const OUT = { left: IN.left - EXT, right: IN.right + EXT, rear: IN.rear - EXT, front: IN.front + EXT };

/** Balcony along the left side; the railing stays on the drawn line, 1.05 m out from the inside wall face. */
const BALCONY = { rail: -1.045, deckOut: -1.065 };

/** Staircase: 1.0 m wide well, 12 treads of 0.243 m from the landing edge down towards the rear. */
const STAIR = { x0: 6.06, x1: 7.061, zTop: 5.527, zEnd: 2.616, treads: 12 };

const door = (a0: number, a1: number, swing: 1 | -1, hinge: 0 | 1, entrance = false): Opening => ({ kind: "door", a0, a1, swing, hinge, entrance });

function staircase(ctx: Ctx): void {
  const { bins } = ctx;
  const S = STAIR;
  const t = (S.zTop - S.zEnd) / S.treads;
  const r = STOREY / (S.treads + 1);
  const bottom = FLOOR_Y - STOREY - 0.1;
  const fade = STOREY;
  bins.section("Stairwell", () => {
    // well lining below the slab, fading into darkness
    const k = 0.012;
    fadedBox(bins, "wellWall", S.x0, S.x0 + k, bottom, 0.005, S.zEnd, S.zTop, FLOOR_Y, fade);
    fadedBox(bins, "wellWall", S.x1 - k, S.x1, bottom, 0.005, S.zEnd, S.zTop, FLOOR_Y, fade);
    fadedBox(bins, "wellWall", S.x0, S.x1, bottom, 0.005, S.zEnd, S.zEnd + k, FLOOR_Y, fade);
    fadedBox(bins, "wellWall", S.x0, S.x1, bottom, 0.005, S.zTop - k, S.zTop, FLOOR_Y, fade);
    // solid timber steps going down from the landing
    for (let i = 1; i <= S.treads; i++) {
      const top = FLOOR_Y - i * r;
      fadedBox(bins, "wellStep", S.x0 + k, S.x1 - k, top - 0.32, top, S.zTop - i * t, S.zTop - (i - 1) * t, FLOOR_Y, fade);
    }
    // handrail on the inner wall
    const x = S.x0 + 0.06;
    tube(bins, "steel", ALONG_X, [[x, FLOOR_Y + 0.9, S.zTop - 0.05], [x, FLOOR_Y + 0.9 - (S.treads - 0.5) * r, S.zEnd + 0.25]], 0.02, 8);
    // keep everything below the ground out of sight except through the stair opening
    bins.addObject(groundMask({ x0: S.x0, x1: S.x1, z0: S.zEnd, z1: S.zTop }));
  });
}

export const ONE_BED: Layout = {
  id: "one-bed",
  source: "Apartment floor plan/Plan 4.png",

  exterior: [
    { name: "Rear", x0: OUT.left, x1: OUT.right, z0: OUT.rear, z1: IN.rear, out: -1 },
    {
      name: "Left",
      x0: OUT.left,
      x1: IN.left,
      z0: IN.rear,
      z1: IN.front,
      out: -1,
      openings: [
        { kind: "window", a0: 0.803, a1: 1.71 },
        { kind: "glazedDoor", a0: 2.646, a1: 4.444, panels: 4 }, // bi-fold doors to the balcony
        { kind: "window", a0: 5.387, a1: 6.301 },
      ],
    },
    {
      name: "Front",
      x0: OUT.left,
      x1: OUT.right,
      z0: IN.front,
      z1: OUT.front,
      out: 1,
      openings: [
        { kind: "window", a0: 1.849, a1: 2.756 },
        { kind: "window", a0: 3.077, a1: 3.977 },
        { kind: "window", a0: 4.298, a1: 5.183 },
      ],
    },
    {
      name: "Right",
      x0: IN.right,
      x1: OUT.right,
      z0: IN.rear,
      z1: IN.front,
      out: 1,
      openings: [
        { kind: "window", a0: 0.398, a1: 1.29 }, // bedroom
        { kind: "window", a0: 3.095, a1: 3.987 }, // stair
        { kind: "window", a0: 4.326, a1: 5.203 }, // stair
        { kind: "window", a0: 5.542, a1: 6.441 }, // landing
      ],
    },
  ],

  // door swings as drawn
  interior: [
    { name: "Kitchen|Bedroom+Wardrobe", x0: 3.034, x1: 3.151, z0: 0, z1: 5.991, openings: [door(2.513, 3.287, 1, 1)] },
    { name: "PantryTop", x0: 2.303, x1: 3.034, z0: 1.533, z1: 1.621 },
    { name: "PantrySide", x0: 2.303, x1: 2.412, z0: 1.621, z1: 2.461 },
    { name: "Bedroom|Wardrobe+Bathroom", x0: 3.151, x1: 5.936, z0: 3.36, z1: 3.478, openings: [door(3.706, 4.298, 1, 1), door(5.27, 5.855, 1, 1)] },
    { name: "Wardrobe|Bathroom", x0: 4.349, x1: 4.466, z0: 3.478, z1: 5.011 },
    { name: "Wardrobe|Laundry", x0: 3.151, x1: 4.949, z0: 5.011, z1: 5.122 },
    { name: "Laundry|Bathroom", x0: 4.744, x1: 4.949, z0: 5.122, z1: 5.991 },
    { name: "Bathroom|Living", x0: 4.949, x1: 5.936, z0: 5.836, z1: 5.991 },
    { name: "LaundryEnd", x0: 3.151, x1: 3.231, z0: 5.836, z1: 5.991 },
    { name: "Stair|Rooms", x0: 5.936, x1: STAIR.x0, z0: 2.491, z1: IN.front, openings: [door(6.087, 6.979, -1, 0, true)] },
    { name: "Stair|Bedroom", x0: STAIR.x0, x1: IN.right, z0: 2.491, z1: STAIR.zEnd },
  ],

  slabs: [
    { x0: OUT.left, x1: OUT.right, z0: OUT.rear, z1: STAIR.zEnd },
    { x0: OUT.left, x1: STAIR.x0, z0: STAIR.zEnd, z1: OUT.front },
    { x0: STAIR.x0, x1: OUT.right, z0: STAIR.zTop, z1: OUT.front },
    { x0: STAIR.x1, x1: OUT.right, z0: STAIR.zEnd, z1: STAIR.zTop },
    { x0: BALCONY.deckOut, x1: OUT.left, z0: OUT.rear, z1: OUT.front }, // balcony
  ],

  floors: [
    { key: "oak", x0: IN.left, x1: 3.151, z0: IN.rear, z1: IN.front }, // kitchen and living
    { key: "oak", x0: 3.034, x1: IN.right, z0: IN.rear, z1: 2.491 }, // bedroom
    { key: "oak", x0: 3.034, x1: 5.936, z0: 2.491, z1: 3.478 },
    { key: "oak", x0: 3.151, x1: 4.466, z0: 3.478, z1: 5.122 }, // walk-in wardrobe
    { key: "oak", x0: 3.151, x1: 4.949, z0: 5.011, z1: 5.991 }, // laundry cupboard
    { key: "oak", x0: 3.034, x1: STAIR.x0, z0: 5.991, z1: IN.front }, // living, under the entrance door
    { key: "oak", x0: STAIR.x0, x1: IN.right, z0: STAIR.zTop, z1: IN.front }, // landing
    { key: "tiles", x0: 4.466, x1: 5.936, z0: 3.478, z1: 5.011 }, // bathroom
    { key: "tiles", x0: 4.949, x1: 5.936, z0: 5.011, z1: 5.836 },
  ],

  balconies: [
    {
      deck: { x0: BALCONY.deckOut, x1: OUT.left, z0: OUT.rear, z1: OUT.front },
      rail: [
        [OUT.left - 0.02, OUT.rear + 0.03],
        [BALCONY.rail, OUT.rear + 0.03],
        [BALCONY.rail, OUT.front - 0.03],
        [OUT.left - 0.02, OUT.front - 0.03],
      ],
    },
  ],

  fronts: [
    { x0: 2.412, x1: 3.034, z0: 2.431, z1: 2.461 }, // pantry doors
    { x0: 3.231, x1: 4.744, z0: 5.951, z1: 5.991 }, // laundry cupboard doors
  ],

  extras: staircase,

  evidence: {
    Walls: { status: "observed", note: "Plan 4 wall faces; exterior walls thickened outwards to 0.25 m (estimate)" },
    Windows: { status: "observed", note: "Positions and the bi-fold balcony doors from Plan 4; heights are estimates" },
    Doors: { status: "observed", note: "Openings and swings from Plan 4" },
    Balcony: { status: "observed", note: "Full-length balcony from Plan 4; glass railing follows the building" },
    Stairwell: { status: "inferred", note: "Plan 4 shows the stair but not its direction; it is taken to go down from the entrance landing to the floor below" },
    Fronts: { status: "observed", note: "Pantry and laundry cupboard doors drawn closed on Plan 4" },
    Floors: { status: "inferred", note: "Oak, tiles in the bathroom" },
  },
};

