/**
 * Three-bedroom layout: `Apartment floor plan/Plan 5.png`.
 *
 * Measured at 90.5 px/m, a scale fitted to the drawing's thirteen labelled room sizes;
 * all agree to within 4 cm (master 10′6″ × 11′6″ = 3.20 × 3.51 m, bedroom 2
 * 11′3″ × 10′6″, bath 2 11′3″ × 5′0″, bedroom 3 10′0″ × 9′0″, master bath 5′0″ × 8′8″,
 * walk-in wardrobe 5′2″ × 5′2″, laundry 5′2″ × 6′8″, storage 5′0″ × 3′6″, closet
 * 3′10″ × 6′10″, covered porch 15′0″ × 4′0″).
 *
 * Origin: inside corner of the master bedroom (top-left of the shell). +X towards the
 * bedrooms on the right, +Z towards the living room and the front door. A central
 * hall leads from the open kitchen, dining and living room to the three bedrooms.
 */
import { Item, fit, paint, place, splash, tiles } from "../furniture";
import { EXT, FLOOR_Y, Layout, Opening } from "../spec";

const IN = { left: 0, right: 7.978, rear: 0, front: 12.674 };
const OUT = { left: IN.left - EXT, right: IN.right + EXT, rear: IN.rear - EXT, front: IN.front + EXT };

const door = (a0: number, a1: number, swing: 1 | -1, hinge: 0 | 1): Opening => ({ kind: "door", a0, a1, swing, hinge });

/** The porch and the laundry door step are 0.1 m slabs on the ground. */
const PAD = 0.1 - FLOOR_Y;

/**
 * Furnishing, "Uliva": sea-blue kitchen with marble tops and a bar end on the
 * peninsula, linen sofa and olive-green rug in the living room, a warm sand wall in
 * the master bedroom, Positano blue in bedroom 2 and sage in bedroom 3, terracotta
 * zellige round the bath and Vietri majolica in the en-suite, blue zellige in the
 * bathroom; rattan lounge chairs, bougainvillea and a stone-potted topiary on the
 * porch.
 *
 * Sinks, hob, washer and dryer, WCs, basins, baths, the linen cupboard and the
 * wardrobes are where Plan 5 draws them; beds and loose furniture are a suggested
 * layout that keeps the walkways and door swings clear.
 */
const FURNITURE: Item[] = [
  /* kitchen: sink run under the side window, peninsula with the hob against the hall wall and a bar end */
  { kind: "tall", fridge: true, front: "cabBlue", ...fit(0, 0.65, 7.514, 8.15, "+x") },
  { kind: "counter", front: "cabBlue", top: "marble", sink: 8.56, ...fit(0, 0.62, 8.15, 10.0, "+x") },
  { kind: "counter", front: "cabBlue", top: "marble", hob: 8.75, oven: true, ...fit(2.57, 3.193, 7.514, 9.271, "-x") },
  { kind: "counter", front: "cabBlue", top: "marble", overhang: 0.28, ...fit(2.57, 3.47, 9.271, 10.37, "-x") },
  { kind: "hood", key: "wall", ...fit(2.693, 3.193, 8.45, 9.05, "-x") },
  { kind: "shelves", wood: "oakFurniture", levels: [1.45, 1.85], ...fit(1.6, 2.55, 7.503, 7.763, "+z") },
  { kind: "bowl", ...place(0.31, 9.6, 0.3, 0.3, 90, 0.9) },
  { kind: "chair", stool: true, seat: "rattan", frame: "walnut", ...place(3.72, 9.6, 0.38, 0.38, -90) },
  { kind: "chair", stool: true, seat: "rattan", frame: "walnut", ...place(3.72, 10.1, 0.38, 0.38, -90) },

  /* dining: six seats under the front windows */
  { kind: "rug", key: "linen", border: "terracotta", ...fit(0.25, 2.95, 10.5, 12.4, "+z") },
  { kind: "table", top: "oakFurniture", legs: "oakFurniture", decor: "lemons", ...fit(0.75, 2.45, 10.95, 11.85, "+z") },
  { kind: "chair", seat: "rattan", frame: "walnut", ...place(1.2, 10.7, 0.46, 0.48, 0) },
  { kind: "chair", seat: "rattan", frame: "walnut", ...place(2.0, 10.7, 0.46, 0.48, 0) },
  { kind: "chair", seat: "rattan", frame: "walnut", ...place(1.2, 12.1, 0.46, 0.48, 180) },
  { kind: "chair", seat: "rattan", frame: "walnut", ...place(2.0, 12.1, 0.46, 0.48, 180) },
  { kind: "chair", seat: "rattan", frame: "walnut", ...place(0.5, 11.4, 0.46, 0.48, 90) },
  { kind: "chair", seat: "rattan", frame: "walnut", ...place(2.7, 11.4, 0.46, 0.48, -90) },
  { kind: "art", frame: "walnut", h: 0.7, bands: ["azure", "seaBlue", "oatmeal"], sun: "lemon", ...fit(0, 0.034, 10.9, 11.9, "+x", 1.3) },

  /* living: media unit on the bedroom wall, sofa under the front windows, armchair by the side window */
  { kind: "sideboard", wood: "oakFurniture", front: "rattan", ...fit(5.25, 7.25, 8.066, 8.5, "+z") },
  { kind: "tv", ...fit(5.65, 6.85, 8.066, 8.1, "+z", 1.05) },
  { kind: "rug", key: "oatmeal", border: "olive", ...fit(5.35, 7.75, 9.55, 11.6, "+z") },
  { kind: "sofa", fabric: "linen", cushions: ["seaBlue", "terracotta", "ochre"], ...fit(5.55, 7.85, 11.25, 12.2, "-z") },
  { kind: "table", h: 0.4, top: "travertine", legs: "walnut", decor: "books", ...fit(6.1, 7.3, 10.15, 10.75, "+z") },
  { kind: "armchair", frame: "rattan", cushion: "terracotta", ...place(7.4, 9.5, 0.75, 0.78, -40) },
  { kind: "floorLamp", shade: "linen", ...place(7.75, 10.95, 0.42, 0.42) },
  { kind: "table", round: true, h: 0.55, top: "travertine", legs: "walnut", ...fit(5.1, 5.5, 11.55, 11.95, "-z") },
  { kind: "lamp", shade: "linen", ...place(5.3, 11.75, 0.3, 0.3, 0, 0.55) },
  { kind: "plant", type: "olive", pot: "potTerracotta", h: 1.75, ...place(7.68, 8.4, 0.5, 0.5) },
  { kind: "rug", key: "oatmeal", ...fit(4.62, 5.4, 12.15, 12.6, "+z") }, // door mat

  /* hall */
  { kind: "rug", key: "seaBlue", border: "oatmeal", ...fit(3.5, 4.25, 3.6, 8.6, "+z") },

  /* master bedroom: bed on the sand wall, chest of drawers under the side wall */
  { kind: "rug", key: "oatmeal", border: "seaBlue", ...fit(0.75, 2.95, 0.3, 2.3, "-x") },
  { kind: "bed", frame: "oatmeal", headboard: "oatmeal", duvet: "linenWhite", throw: "terracotta", cushions: "seaBlue", ...fit(1.137, 3.187, 0.5, 2.1, "-x") },
  { kind: "nightstand", wood: "walnut", lamp: "linen", books: ["seaBlue", "oatmeal"], ...fit(2.75, 3.187, 0.03, 0.47, "-x") },
  { kind: "nightstand", wood: "walnut", lamp: "linen", ...fit(2.75, 3.187, 2.13, 2.57, "-x") },
  { kind: "sideboard", wood: "walnut", front: "rattan", lamp: "linen", ...fit(0, 0.5, 0.5, 1.9, "+x") },
  { kind: "art", frame: "oakFurniture", h: 0.55, bands: ["azure", "seaBlue", "oatmeal"], sun: "ochre", ...fit(0, 0.034, 0.85, 1.55, "+x", 1.25) },

  /* walk-in wardrobe: rails along the side and the end (drawn) */
  { kind: "rail", clothes: ["linenWhite", "seaBlue", "oatmeal", "terracotta", "azure", "olive", "linen"], ...fit(0, 0.55, 3.65, 5.12, "+x") },
  { kind: "rail", clothes: ["linen", "clay", "linenWhite", "seaBlue", "ochre"], ...fit(0.6, 1.55, 4.62, 5.171, "-z") },

  /* en-suite: basin and WC on the hall wall, bath across the end, as drawn */
  { kind: "vanity", front: "walnut", top: "marble", mirror: "round", ...fit(2.69, 3.193, 3.75, 4.55, "-x") },
  { kind: "toilet", ...fit(2.57, 3.193, 4.85, 5.25, "-x") },
  { kind: "bathtub", tap: 1, ...fit(1.669, 3.193, 5.5, 6.243, "-z") },
  { kind: "towelRail", towel: "terracotta", ...fit(1.669, 1.749, 4.6, 5.1, "+x") },

  /* storage and laundry (machines as drawn) */
  { kind: "storage", wood: "oakFurniture", levels: 5, boxes: ["rattan", "linen", "oatmeal"], ...fit(1.669, 2.09, 6.354, 7.392, "+x") },
  { kind: "washer", ...fit(0.05, 0.65, 5.34, 5.94, "+z") },
  { kind: "washer", ...fit(0.72, 1.32, 5.34, 5.94, "+z") },
  { kind: "shelves", wood: "oakFurniture", levels: [1.5], ...fit(0, 1.55, 5.337, 5.637, "+z") },

  /* bedroom 2: bed on the blue wall, desk by the door, closet rail */
  { kind: "rug", key: "azure", border: "oatmeal", ...fit(5.6, 7.55, 0.4, 2.7, "-x") },
  { kind: "bed", frame: "linen", headboard: "linen", duvet: "linenWhite", throw: "azure", cushions: "ochre", ...fit(5.972, 7.972, 0.75, 2.35, "-x") },
  { kind: "nightstand", wood: "oakFurniture", lamp: "linen", ...fit(7.53, 7.972, 0.28, 0.72, "-x") },
  { kind: "nightstand", wood: "oakFurniture", lamp: "linen", books: ["ochre", "oatmeal"], ...fit(7.53, 7.972, 2.38, 2.82, "-x") },
  { kind: "art", frame: "oakFurniture", h: 0.5, bands: ["linen", "ochre"], sun: "terracotta", ...fit(7.938, 7.972, 1.1, 2.0, "-x", 1.35) },
  { kind: "desk", wood: "oakFurniture", lamp: "linen", ...fit(4.564, 5.1, 0.9, 2.0, "+x") },
  { kind: "chair", seat: "rattan", frame: "walnut", ...place(5.32, 1.45, 0.44, 0.46, -90) },
  { kind: "plant", type: "leafy", pot: "potTerracotta", h: 1.35, ...place(4.86, 0.32, 0.38, 0.38) },
  { kind: "rail", clothes: ["oatmeal", "seaBlue", "linenWhite", "azure", "linen"], ...fit(3.3, 4.45, 1.5, 2.06, "-z") },

  /* bathroom: basin, linen cupboard, WC and bath as drawn */
  { kind: "vanity", front: "walnut", top: "marble", mirror: "rect", ...fit(4.62, 5.45, 4.32, 4.818, "-z") },
  { kind: "wardrobe", front: "cabCream", doors: 2, ...fit(5.602, 6.32, 4.221, 4.818, "-z") },
  { kind: "toilet", ...fit(6.6, 7.0, 4.19, 4.818, "-z") },
  { kind: "bathtub", ...fit(7.24, 7.978, 3.304, 4.818, "-x") },
  { kind: "towelRail", towel: "seaBlue", ...fit(5.6, 6.05, 3.304, 3.384, "+z") },

  /* bedroom 3: bed on the sage wall, desk under the window, clothes behind the sliding doors */
  { kind: "rug", key: "sage", border: "linenWhite", ...fit(5.65, 7.75, 5.35, 7.3, "-z") },
  { kind: "bed", frame: "rattan", headboard: "rattan", duvet: "linenWhite", throw: "olive", cushions: "clay", ...fit(6.0, 7.4, 5.95, 7.95, "-z") },
  { kind: "nightstand", wood: "oakFurniture", lamp: "linen", ...fit(7.45, 7.9, 7.5, 7.95, "-z") },
  { kind: "nightstand", wood: "oakFurniture", lamp: "linen", ...fit(5.5, 5.95, 7.5, 7.95, "-z") },
  { kind: "desk", wood: "walnut", lamp: "linen", ...fit(7.42, 7.978, 5.0, 5.9, "-x") },
  { kind: "chair", seat: "rattan", frame: "walnut", ...place(7.18, 5.45, 0.44, 0.46, 90) },
  { kind: "rail", clothes: ["linenWhite", "olive", "clay", "oatmeal", "azure"], ...fit(4.6, 5.15, 6.1, 7.95, "+x") },

  /* coat closet by the front door */
  { kind: "rail", clothes: ["olive", "oatmeal", "seaBlue", "terracotta"], ...fit(3.3, 4.31, 12.08, 12.67, "-z") },

  /* covered porch: lounge chairs facing the garden, bougainvillea, topiary by the door, lavender */
  { kind: "armchair", lounge: true, frame: "rattan", cushion: "linenWhite", ...place(6.35, 13.45, 0.7, 0.72, 0, PAD) },
  { kind: "table", round: true, h: 0.5, top: "travertine", legs: "blackMetal", decor: "lemons", ...fit(6.82, 7.18, 13.27, 13.63, "+z", PAD) },
  { kind: "armchair", lounge: true, frame: "rattan", cushion: "linenWhite", ...place(7.65, 13.45, 0.7, 0.72, 0, PAD) },
  { kind: "plant", type: "bougainvillea", pot: "potTerracotta", h: 1.6, ...place(3.85, 13.75, 0.5, 0.5, 0, PAD) },
  { kind: "plant", type: "topiary", pot: "stonePlanter", square: true, h: 1.2, potH: 0.45, ...place(4.22, 13.17, 0.44, 0.44, 0, PAD) },
  { kind: "plant", type: "olive", pot: "potTerracotta", h: 1.2, ...place(-0.66, 6.32, 0.4, 0.4, 0, PAD) },
];

export const THREE_BED: Layout = {
  id: "three-bed",
  source: "Apartment floor plan/Plan 5.png",

  exterior: [
    {
      name: "Rear",
      x0: OUT.left,
      x1: OUT.right,
      z0: OUT.rear,
      z1: IN.rear,
      out: -1,
      openings: [
        { kind: "window", a0: 0.641, a1: 1.481 }, // master
        { kind: "window", a0: 1.713, a1: 2.552 },
        { kind: "window", a0: 4.796, a1: 5.635 }, // bedroom 2
        { kind: "window", a0: 6.917, a1: 7.757 },
      ],
    },
    {
      name: "Left",
      x0: OUT.left,
      x1: IN.left,
      z0: IN.rear,
      z1: IN.front,
      out: -1,
      openings: [
        { kind: "window", a0: 2.785, a1: 3.315 }, // master
        door(6.42, 7.249, 1, 0), // laundry, outside door
        { kind: "window", a0: 8.221, a1: 8.906 }, // kitchen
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
        { kind: "window", a0: 3.713, a1: 4.409 }, // bath 2
        { kind: "window", a0: 5.116, a1: 5.956 }, // bedroom 3
        { kind: "window", a0: 8.343, a1: 9.182 }, // living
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
        { kind: "window", a0: 0.641, a1: 1.481 }, // dining
        { kind: "window", a0: 1.713, a1: 2.552 },
        door(4.552, 5.459, -1, 0), // front door from the porch
        { kind: "window", a0: 6.022, a1: 6.552 }, // living
        { kind: "window", a0: 6.785, a1: 7.315 },
      ],
    },
  ],

  // door swings as drawn
  interior: [
    // west side of the hall: master, en-suite, storage, then the wall behind the kitchen counter
    { name: "Master+EnSuite+Storage+Kitchen|Hall", x0: 3.193, x1: 3.293, z0: 0, z1: 9.271, openings: [door(2.619, 3.381, -1, 1), door(6.453, 7.16, 1, 0)] },
    { name: "Closet|Hall", x0: 3.293, x1: 4.453, z0: 2.066, z1: 2.177 },
    // east side of the hall: closet (bedroom 2), bedroom 2, bath 2, bedroom 3
    {
      name: "Hall|Bedrooms",
      x0: 4.453,
      x1: 4.564,
      z0: 0,
      z1: 8.066,
      openings: [door(0, 0.707, -1, 0), door(2.188, 3.072, 1, 1), door(3.403, 4.099, 1, 0), door(5.017, 5.779, 1, 0)],
    },
    { name: "Bedroom2|Bath2", x0: 4.564, x1: IN.right, z0: 3.193, z1: 3.304 },
    { name: "Bath2|Bedroom3", x0: 4.564, x1: IN.right, z0: 4.818, z1: 4.928 },
    { name: "Bedroom3|Living", x0: 4.564, x1: IN.right, z0: 7.956, z1: 8.066 },
    { name: "LinenLeft", x0: 5.492, x1: 5.602, z0: 4.221, z1: 4.818 },
    { name: "LinenRight", x0: 6.32, x1: 6.431, z0: 4.221, z1: 4.818 },
    { name: "WardrobeTop", x0: 4.564, x1: 5.26, z0: 5.978, z1: 6.088 },
    { name: "WardrobeFrontTop", x0: 5.16, x1: 5.26, z0: 6.088, z1: 6.309 },
    { name: "WardrobeFrontEnd", x0: 5.16, x1: 5.26, z0: 7.856, z1: 7.956 },
    // master suite and service rooms
    { name: "Master|Wardrobe+EnSuite", x0: IN.left, x1: 3.193, z0: 3.503, z1: 3.613, openings: [door(0.751, 1.47, 1, 1), door(1.768, 2.475, 1, 0)] },
    { name: "Wardrobe+Laundry|EnSuite+Storage", x0: 1.558, x1: 1.669, z0: 3.613, z1: 7.392 },
    { name: "Wardrobe|Laundry", x0: IN.left, x1: 1.558, z0: 5.171, z1: 5.337 },
    { name: "EnSuite|Storage", x0: 1.669, x1: 3.193, z0: 6.243, z1: 6.354 },
    { name: "Storage|Kitchen", x0: 1.558, x1: 3.193, z0: 7.392, z1: 7.503 },
    { name: "Laundry|Kitchen", x0: IN.left, x1: 0.608, z0: 7.348, z1: 7.514 },
    // coat closet by the front door
    { name: "CoatClosetLeft", x0: 3.193, x1: 3.293, z0: 11.978, z1: IN.front },
    { name: "CoatClosetRight", x0: 4.32, x1: 4.442, z0: 11.978, z1: IN.front },
    { name: "CoatClosetFront", x0: 3.293, x1: 4.32, z0: 11.978, z1: 12.077, openings: [door(3.414, 4.166, -1, 0)] },
  ],

  slabs: [{ x0: OUT.left, x1: OUT.right, z0: OUT.rear, z1: OUT.front }],

  // oak throughout (the drawing has carpet in the bedrooms), tiles in the bathrooms and laundry
  floors: [
    { key: "oak", x0: IN.left, x1: IN.right, z0: IN.rear, z1: 3.304 },
    { key: "oak", x0: IN.left, x1: 1.669, z0: 3.304, z1: 5.337 },
    { key: "oak", x0: 1.669, x1: 4.564, z0: 3.304, z1: 3.613 },
    { key: "oak", x0: 3.193, x1: 4.564, z0: 3.613, z1: IN.front },
    { key: "oak", x0: 4.564, x1: IN.right, z0: 4.818, z1: IN.front },
    { key: "oak", x0: 1.558, x1: 3.193, z0: 6.243, z1: IN.front },
    { key: "oak", x0: IN.left, x1: 1.558, z0: 7.348, z1: IN.front },
    { key: "majolica", x0: 1.669, x1: 3.193, z0: 3.613, z1: 6.243 }, // en-suite
    { key: "tiles", x0: 4.564, x1: IN.right, z0: 3.304, z1: 4.818 }, // bath 2
    { key: "tiles", x0: IN.left, x1: 1.558, z0: 5.337, z1: 7.348 }, // laundry
  ],

  pads: [
    { x0: 3.525, x1: OUT.right, z0: OUT.front, z1: 14.055, top: 0.1 }, // covered porch
    { x0: -1.072, x1: OUT.left, z0: 6.088, z1: 7.47, top: 0.1 }, // step outside the laundry door
  ],

  fronts: [{ x0: 5.18, x1: 5.24, z0: 6.309, z1: 7.856 }], // bedroom 3 wardrobe, sliding doors closed

  finishes: [
    paint("Master+EnSuite+Storage+Kitchen|Hall", -1, IN.rear, 3.503, "paintSand"), // master, behind the bed
    paint("Right", -1, IN.rear, 3.193, "paintBlue"), // bedroom 2, behind the bed
    paint("Bedroom3|Living", -1, 5.26, IN.right, "paintSage"), // bedroom 3, behind the bed
    splash("Left", 1, 8.15, 10.0, "zelligeWhite"),
    splash("Master+EnSuite+Storage+Kitchen|Hall", -1, 7.514, 9.271, "zelligeWhite"),
    // en-suite: terracotta zellige round the bath, white wainscot elsewhere
    tiles("EnSuite|Storage", -1, 1.669, 3.193, "zelligeClay", 2.1),
    tiles("Wardrobe+Laundry|EnSuite+Storage", 1, 5.5, 6.243, "zelligeClay", 2.1),
    tiles("Master+EnSuite+Storage+Kitchen|Hall", -1, 5.5, 6.243, "zelligeClay", 2.1),
    tiles("Wardrobe+Laundry|EnSuite+Storage", 1, 3.613, 5.5, "zelligeWhite"),
    tiles("Master+EnSuite+Storage+Kitchen|Hall", -1, 3.613, 5.5, "zelligeWhite"),
    tiles("Master|Wardrobe+EnSuite", 1, 1.669, 3.193, "zelligeWhite"),
    // bathroom: blue zellige round the bath, white wainscot elsewhere
    tiles("Right", -1, 3.304, 4.818, "zelligeBlue", 2.1),
    tiles("Bedroom2|Bath2", 1, 7.24, IN.right, "zelligeBlue", 2.1),
    tiles("Bath2|Bedroom3", -1, 7.24, IN.right, "zelligeBlue", 2.1),
    tiles("Bedroom2|Bath2", 1, 4.564, 7.24, "zelligeWhite"),
    tiles("Bath2|Bedroom3", -1, 4.564, 7.24, "zelligeWhite"),
    tiles("Hall|Bedrooms", 1, 3.304, 4.818, "zelligeWhite"),
  ],

  furniture: FURNITURE,

  evidence: {
    Walls: { status: "observed", note: "Plan 5 wall faces; exterior walls thickened outwards to 0.25 m (estimate)" },
    Windows: { status: "observed", note: "Positions from Plan 5; heights are estimates" },
    Doors: { status: "observed", note: "Openings and swings from Plan 5" },
    Fronts: { status: "observed", note: "Bedroom 3 wardrobe with sliding doors, from Plan 5" },
    Outside: { status: "observed", note: "Covered porch (15′0″ × 4′0″) and the laundry door step from Plan 5; the porch roof is not modelled" },
    Floors: { status: "inferred", note: "Oak throughout (Plan 5 has carpet in the bedrooms); Vietri majolica in the en-suite, porcelain tiles in the bathroom and laundry" },
    Finishes: { status: "inferred", note: "Suggested scheme: painted walls behind the beds, zellige splashback and bathroom tiles" },
    Furniture: { status: "inferred", note: "Sinks, hob, laundry machines, sanitaryware, linen cupboard and wardrobes where Plan 5 draws them; beds and loose furniture are a suggested layout" },
  },
};
