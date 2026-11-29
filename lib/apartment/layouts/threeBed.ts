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
import { EXT, Layout, Opening } from "../spec";

const IN = { left: 0, right: 7.978, rear: 0, front: 12.674 };
const OUT = { left: IN.left - EXT, right: IN.right + EXT, rear: IN.rear - EXT, front: IN.front + EXT };

const door = (a0: number, a1: number, swing: 1 | -1, hinge: 0 | 1): Opening => ({ kind: "door", a0, a1, swing, hinge });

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
    { key: "tiles", x0: 1.669, x1: 3.193, z0: 3.613, z1: 6.243 }, // en-suite
    { key: "tiles", x0: 4.564, x1: IN.right, z0: 3.304, z1: 4.818 }, // bath 2
    { key: "tiles", x0: IN.left, x1: 1.558, z0: 5.337, z1: 7.348 }, // laundry
  ],

  pads: [
    { x0: 3.525, x1: OUT.right, z0: OUT.front, z1: 14.055, top: 0.1 }, // covered porch
    { x0: -1.072, x1: OUT.left, z0: 6.088, z1: 7.47, top: 0.1 }, // step outside the laundry door
  ],

  fronts: [{ x0: 5.18, x1: 5.24, z0: 6.309, z1: 7.856 }], // bedroom 3 wardrobe, sliding doors closed

  evidence: {
    Walls: { status: "observed", note: "Plan 5 wall faces; exterior walls thickened outwards to 0.25 m (estimate)" },
    Windows: { status: "observed", note: "Positions from Plan 5; heights are estimates" },
    Doors: { status: "observed", note: "Openings and swings from Plan 5" },
    Fronts: { status: "observed", note: "Bedroom 3 wardrobe with sliding doors, from Plan 5" },
    Outside: { status: "observed", note: "Covered porch (15′0″ × 4′0″) and the laundry door step from Plan 5; the porch roof is not modelled" },
    Floors: { status: "inferred", note: "Oak throughout (Plan 5 has carpet in the bedrooms), tiles in the bathrooms and laundry as drawn" },
  },
};
