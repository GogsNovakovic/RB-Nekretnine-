import { MaterialSpec, PALETTE } from "../building/palette";

/**
 * Apartment materials. Window frames, glass, the balcony railing and pavers are the
 * building's own (lib/building/palette.ts), so the two models read as one project.
 * Same conventions: base albedo, no baked light, UVs in metres.
 */
export const APARTMENT_PALETTE: Record<string, MaterialSpec> = {
  /* shell */
  wall: { color: "#f4f2ee", roughness: 0.95, texture: "stucco", bumpScale: 0.25 }, // plaster inside, render outside
  wallCap: { color: "#3b3f46", roughness: 0.85 }, // cut top of the walls: the dark poche of a floor plan
  slab: { color: "#dcd8d1", roughness: 0.92, texture: "stucco", bumpScale: 0.3 },

  /* floors */
  oak: { color: "#ffffff", roughness: 0.6, texture: "oak", bumpScale: 0.35 },
  tiles: { color: "#ffffff", roughness: 0.38, texture: "tiles", bumpScale: 0.25 },
  paving: PALETTE.paving,

  /* doors */
  lining: { color: "#f7f6f3", roughness: 0.5 }, // painted door linings
  doorLeaf: { color: "#c19468", roughness: 0.55 }, // light oak veneer
  entranceDoor: { color: "#5e3f2c", roughness: 0.5 },
  threshold: { color: "#55585c", roughness: 0.6 }, // slate thresholds at the outside doors

  /* fireplace */
  hearth: { color: "#3f4144", roughness: 0.65 }, // slate surround and hearth
  soot: { color: "#1d1c1b", roughness: 1 },

  /* stairwell going down below the floor: vertex colours fade it into shadow (no shadow map below ground) */
  wellWall: { color: "#ebe8e3", roughness: 0.95, vertexColors: true, shadows: false },
  wellStep: { color: "#c8a27a", roughness: 0.6, vertexColors: true, shadows: false },

  /* outside: porch and door-step slabs, as the building's terraces */
  terrace: PALETTE.terrace,

  /* shared with the building */
  frame: PALETTE.frame,
  sill: PALETTE.sill,
  steel: PALETTE.steel,
  glass: PALETTE.glass,
  railGlass: PALETTE.railGlass,
};
