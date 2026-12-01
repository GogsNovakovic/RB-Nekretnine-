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
import { Item, fit, paint, place, splash, tiles } from "../furniture";
import { ALONG_X, fadedBox, groundMask } from "../kit";
import { DECK_DROP, EXT, FLOOR_Y, Layout, Opening, STOREY } from "../spec";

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

/** Balcony furniture stands on the deck. */
const DECK = -DECK_DROP;

/**
 * Furnishing, "Limone": sage kitchen with travertine tops, terracotta and clay
 * textiles in the living room, a Positano-blue wall behind the bed, a blue zellige
 * shower and Vietri majolica floor in the bathroom; lemon and olive trees, lavender
 * and a blue bistro set on the balcony.
 *
 * Kitchen, island, dining table, sofa, bed, desk, bathroom fittings and laundry
 * machines are where Plan 4 draws them; the island is a peninsula against the pantry
 * (as drawn), so the kitchen is a U. Everything else is placed to keep 0.8–1 m
 * walkways and clear of the door swings.
 */
const FURNITURE: Item[] = [
  /* kitchen: U-shaped, as drawn */
  { kind: "tall", fridge: true, front: "cabSage", ...fit(0, 0.65, 0, 0.62, "+z") },
  { kind: "counter", front: "cabSage", top: "marble", hob: 1.735, oven: true, ...fit(0.65, 3.034, 0, 0.62, "+z") },
  { kind: "counter", front: "cabSage", top: "marble", ...fit(2.43, 3.034, 0.62, 1.533, "-x") },
  { kind: "counter", front: "marble", top: "marble", sink: 1.785, overhang: 0.25, ...fit(0.76, 2.303, 1.51, 2.36, "-z") },
  { kind: "hood", key: "wall", ...fit(1.405, 2.065, 0, 0.5, "+z") },
  { kind: "shelves", wood: "oakFurniture", levels: [1.45, 1.85], ...fit(0.7, 1.36, 0, 0.26, "+z") },
  { kind: "shelves", wood: "oakFurniture", levels: [1.45, 1.85], ...fit(2.11, 3.0, 0, 0.26, "+z") },
  { kind: "bowl", ...place(2.72, 1.0, 0.3, 0.3, -90, 0.9) },
  { kind: "chair", stool: true, seat: "rattan", frame: "walnut", ...place(1.2, 2.58, 0.38, 0.38, 180) },
  { kind: "chair", stool: true, seat: "rattan", frame: "walnut", ...place(1.85, 2.58, 0.38, 0.38, 180) },

  /* dining: the small table against the bedroom wall, as drawn */
  { kind: "table", top: "oakFurniture", legs: "oakFurniture", decor: "lemons", ...fit(2.32, 2.98, 3.78, 4.57, "-x") },
  { kind: "chair", seat: "rattan", frame: "walnut", ...place(2.65, 3.5, 0.44, 0.46, 0) },
  { kind: "chair", seat: "rattan", frame: "walnut", ...place(2.65, 4.85, 0.44, 0.46, 180) },
  { kind: "chair", seat: "rattan", frame: "walnut", ...place(2.08, 3.95, 0.42, 0.44, 90) },
  { kind: "chair", seat: "rattan", frame: "walnut", ...place(2.08, 4.4, 0.42, 0.44, 90) },

  /* living: sofa on the front wall (as drawn), armchair by the side window, the balcony doors kept clear */
  { kind: "rug", key: "jute", border: "navy", ...fit(0.35, 2.6, 4.72, 6.45, "+z") },
  { kind: "sofa", fabric: "cream", cushions: ["navy", "terracotta", "navy"], ...fit(0.55, 2.45, 6.14, 7.04, "-z") },
  { kind: "table", round: true, h: 0.4, top: "travertine", legs: "travertine", decor: "flowers", ...fit(1.14, 1.86, 4.96, 5.68, "+z") },
  { kind: "armchair", frame: "rattan", cushion: "seaBlue", ...fit(0.06, 0.8, 4.95, 5.7, "+x") },
  { kind: "floorLamp", shade: "linen", ...place(0.3, 6.62, 0.42, 0.42) },
  { kind: "plant", type: "olive", pot: "potTerracotta", h: 1.6, ...place(0.3, 4.62, 0.42, 0.42) },
  { kind: "art", frame: "walnut", h: 0.62, bands: ["azure", "seaBlue", "oatmeal"], sun: "ochre", ...fit(2.999, 3.034, 5.1, 5.9, "-x", 1.25) },
  { kind: "rug", key: "oatmeal", ...fit(5.2, 5.9, 6.15, 6.9, "+x") }, // door mat

  /* bedroom: king bed on the blue wall, desk against the stair wall, as drawn */
  { kind: "rug", key: "jute", border: "navy", ...fit(3.4, 5.62, 1.05, 2.8, "+z") },
  { kind: "bed", frame: "cream", headboard: "cream", duvet: "linenWhite", throw: "terracotta", cushions: "navy", ...fit(3.61, 5.41, 0.006, 2.1, "+z") },
  { kind: "nightstand", wood: "oakFurniture", lamp: "linen", books: ["seaBlue", "oatmeal"], ...fit(3.16, 3.58, 0.02, 0.44, "+z") },
  { kind: "nightstand", wood: "oakFurniture", lamp: "linen", ...fit(5.44, 5.86, 0.02, 0.44, "+z") },
  { kind: "desk", wood: "oakFurniture", lamp: "linen", ...fit(6.0, 7.04, 1.98, 2.47, "-z") },
  { kind: "chair", seat: "rattan", frame: "walnut", ...place(6.5, 1.75, 0.44, 0.46, 0) },
  { kind: "art", frame: "oakFurniture", h: 0.5, bands: ["clay", "oatmeal"], sun: "terracotta", ...fit(6.2, 6.9, 2.456, 2.491, "-z", 1.3) },
  { kind: "plant", type: "lemon", pot: "potTerracotta", h: 1.3, ...place(6.78, 0.26, 0.38, 0.38) },

  /* walk-in wardrobe: open rails (drawn) */
  { kind: "rail", clothes: ["linenWhite", "seaBlue", "oatmeal", "terracotta", "azure", "olive", "linen"], ...fit(3.16, 4.34, 4.45, 5.0, "-z") },
  { kind: "rail", clothes: ["linen", "clay", "linenWhite", "seaBlue", "oatmeal"], ...fit(3.16, 3.66, 3.49, 4.4, "+x") },

  /* laundry cupboard: washer and dryer behind the doors (drawn) */
  { kind: "washer", ...fit(3.3, 3.9, 5.18, 5.78, "+z") },
  { kind: "washer", ...fit(3.98, 4.58, 5.18, 5.78, "+z") },

  /* bathroom: shower, WC and basin as drawn */
  { kind: "shower", glass: ["left"], ...fit(4.466, 5.02, 3.478, 4.22, "+x") },
  { kind: "toilet", ...fit(4.466, 5.09, 4.36, 4.76, "+x") },
  { kind: "vanity", front: "walnut", top: "travertine", mirror: "round", ...fit(5.05, 5.9, 5.34, 5.836, "-z") },
  { kind: "towelRail", towel: "terracotta", ...fit(4.955, 5.035, 5.12, 5.55, "+x") },

  /* balcony */
  { kind: "plant", type: "olive", pot: "potTerracotta", h: 1.6, ...fit(-0.95, -0.35, -0.15, 0.45, "+x", DECK) },
  { kind: "plant", type: "flowers", pot: "stonePlanter", h: 0.5, potH: 0.28, ...fit(-1.01, -0.76, 0.75, 3.4, "+x", DECK) },
  { kind: "table", round: true, top: "bistroBlue", legs: "bistroBlue", decor: "lemons", ...fit(-0.95, -0.35, 5.25, 5.85, "+x", DECK) },
  { kind: "chair", seat: "rattan", frame: "bistroBlue", ...place(-0.65, 4.86, 0.44, 0.46, 0, DECK) },
  { kind: "chair", seat: "rattan", frame: "bistroBlue", ...place(-0.65, 6.24, 0.44, 0.46, 180, DECK) },
  { kind: "plant", type: "olive", pot: "potTerracotta", h: 1.75, ...fit(-0.95, -0.4, 6.72, 7.27, "+x", DECK) },
];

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
    { key: "majolica", x0: 4.466, x1: 5.936, z0: 3.478, z1: 5.011 }, // bathroom
    { key: "majolica", x0: 4.949, x1: 5.936, z0: 5.011, z1: 5.836 },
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

  finishes: [
    paint("Rear", 1, 3.151, IN.right, "travertine"), // behind the bed: warm stone, as the picture
    splash("Rear", 1, 0.65, 3.034, "zelligeWhite"),
    splash("Kitchen|Bedroom+Wardrobe", -1, 0, 1.533, "zelligeWhite"),
    // bathroom: white zellige, full height round the shower; the majolica floor brings the colour
    tiles("Bedroom|Wardrobe+Bathroom", 1, 4.466, 5.02, "zelligeWhite", 2.1),
    tiles("Wardrobe|Bathroom", 1, 3.478, 4.22, "zelligeWhite", 2.1),
    tiles("Bedroom|Wardrobe+Bathroom", 1, 5.02, 5.936, "zelligeWhite"),
    tiles("Wardrobe|Bathroom", 1, 4.22, 5.011, "zelligeWhite"),
    tiles("Wardrobe|Laundry", -1, 4.466, 4.949, "zelligeWhite"),
    tiles("Laundry|Bathroom", 1, 5.122, 5.836, "zelligeWhite"),
    tiles("Bathroom|Living", -1, 4.949, 5.936, "zelligeWhite"),
    tiles("Stair|Rooms", -1, 3.478, 5.836, "zelligeWhite"),
  ],

  furniture: FURNITURE,

  extras: staircase,

  evidence: {
    Walls: { status: "observed", note: "Plan 4 wall faces; exterior walls thickened outwards to 0.25 m (estimate)" },
    Windows: { status: "observed", note: "Positions and the bi-fold balcony doors from Plan 4; heights are estimates" },
    Doors: { status: "observed", note: "Openings and swings from Plan 4" },
    Balcony: { status: "observed", note: "Full-length balcony from Plan 4; glass railing follows the building" },
    Stairwell: { status: "inferred", note: "Plan 4 shows the stair but not its direction; it is taken to go down from the entrance landing to the floor below" },
    Fronts: { status: "observed", note: "Pantry and laundry cupboard doors drawn closed on Plan 4" },
    Floors: { status: "inferred", note: "Oak; Vietri majolica tiles in the bathroom" },
    Finishes: { status: "inferred", note: "Scheme of the floor-plan picture (Apartment floor plan/Type A.png): stone wall behind the bed, zellige splashback and bathroom tiles" },
    Furniture: { status: "inferred", note: "Kitchen, island, dining table, sofa, bed, desk, bathroom fittings and laundry machines where Plan 4 draws them; the rest is a suggested layout" },
  },
};

