import { MaterialSpec, PALETTE } from "../building/palette";

/**
 * Apartment materials. Window frames, glass, the balcony railing and pavers are the
 * building's own (lib/building/palette.ts), so the two models read as one project.
 * Same conventions: base albedo, no baked light, UVs in metres.
 */
export const APARTMENT_PALETTE: Record<string, MaterialSpec> = {
  /* shell */
  wall: { color: "#f1e7d8", roughness: 0.95, texture: "stucco", bumpScale: 0.25 }, // warm cream plaster inside, render outside (as the floor-plan pictures)
  wallCap: { color: "#323232", roughness: 0.85 }, // cut top of the walls: the warm charcoal poche of the floor-plan pictures
  slab: { color: "#d8cdbd", roughness: 0.92, texture: "stucco", bumpScale: 0.3 },

  /* floors */
  oak: { color: "#ffe7c9", roughness: 0.55, texture: "oak", bumpScale: 0.35 }, // tinted to the honey oak of the pictures
  tiles: { color: "#ffffff", roughness: 0.38, texture: "tiles", bumpScale: 0.25 },
  paving: PALETTE.paving,

  /* doors */
  lining: { color: "#f2eadf", roughness: 0.5 }, // painted door linings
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

  /*
   * FURNISHING (lib/apartment/furniture.ts). A Mediterranean scheme taken from the
   * finished building (travertine, warm timber, terracotta roof tiles, bougainvillea)
   * and its setting (sea, olive and lemon trees, lavender, Vietri majolica). Walls stay
   * white; colour comes from one painted wall per bedroom, tiles and textiles.
   */

  /* painted feature walls: limewash, the same stucco grain as the walls */
  paintBlue: { color: "#93afc3", roughness: 0.95, texture: "stucco", bumpScale: 0.25 }, // Positano blue
  paintSage: { color: "#b6bba1", roughness: 0.95, texture: "stucco", bumpScale: 0.25 }, // olive-leaf sage
  paintClay: { color: "#d8a58c", roughness: 0.95, texture: "stucco", bumpScale: 0.25 }, // terracotta pink
  paintSand: { color: "#e4cfa4", roughness: 0.95, texture: "stucco", bumpScale: 0.25 }, // warm ochre sand

  /* whitewashed split stone: kitchen wall (Type C) and shower walls, as in the floor-plan pictures */
  stoneWall: { color: "#eee3d2", roughness: 0.92, texture: "plinth", reliefOnly: true, tile: 1.2, bumpScale: 1.6 },

  /* wall and floor tiles */
  zelligeWhite: { color: "#f6f3ec", roughness: 0.2, texture: "zellige", tile: 0.8, bumpScale: 0.35 },
  zelligeBlue: { color: "#5a8ab0", roughness: 0.2, texture: "zellige", tile: 0.8, bumpScale: 0.35 },
  zelligeSage: { color: "#a9b8a0", roughness: 0.2, texture: "zellige", tile: 0.8, bumpScale: 0.35 },
  zelligeClay: { color: "#d29674", roughness: 0.22, texture: "zellige", tile: 0.8, bumpScale: 0.35 },
  majolica: { color: "#ffffff", roughness: 0.32, texture: "majolica", bumpScale: 0.3 }, // Vietri floor tiles

  /* textiles */
  linen: { color: "#e2d9c8", roughness: 0.96 }, // natural linen upholstery
  cream: { color: "#efe7da", roughness: 0.96 }, // the cream sofas and headboards of the pictures
  jute: { color: "#c8ab80", roughness: 1 }, // jute and sisal rugs
  navy: { color: "#263a5c", roughness: 0.92 }, // rug borders, cushions and throws
  linenWhite: { color: "#f3f0e9", roughness: 0.95 }, // bedding
  oatmeal: { color: "#cdbda2", roughness: 0.97 }, // headboards, throws, jute
  seaBlue: { color: "#31658a", roughness: 0.92 },
  azure: { color: "#9dbfd6", roughness: 0.92 },
  terracotta: { color: "#b9613d", roughness: 0.92 },
  clay: { color: "#d39a7c", roughness: 0.94 },
  olive: { color: "#7a8150", roughness: 0.92 },
  sage: { color: "#a7ae92", roughness: 0.94 },
  ochre: { color: "#cc9640", roughness: 0.92 },
  bougainvillea: { color: "#b52f7a", roughness: 0.9 },
  blossomWhite: { color: "#f6f2ea", roughness: 0.9 }, // hydrangeas and white geraniums

  /* timber, cane, stone and ceramics */
  oakFurniture: { color: "#b98c5c", roughness: 0.58 },
  walnut: { color: "#6e4931", roughness: 0.52 }, // as the building's timber cladding
  rattan: { color: "#c9a26a", roughness: 0.85 },
  bark: { color: "#5f4c3c", roughness: 1 },
  travertine: { color: "#dccdb3", roughness: 0.5, texture: "stucco", tile: 1.2, bumpScale: 0.2 }, // as the building's stone
  marble: { color: "#eeebe5", roughness: 0.22 },
  ceramic: { color: "#f7f6f2", roughness: 0.12 }, // sanitaryware, tableware
  potTerracotta: { color: "#b4623c", roughness: 0.9 },
  stonePlanter: { color: "#cbc3b3", roughness: 0.9, texture: "stucco", tile: 1, bumpScale: 0.4 }, // as the planters on the building's balconies
  soil: { color: "#3a2e25", roughness: 1 },

  /* kitchen fronts */
  cabSage: { color: "#a2ab8e", roughness: 0.6 },
  cabBlue: { color: "#41688a", roughness: 0.55 },
  cabCream: { color: "#ece6da", roughness: 0.55 },

  /* metal, glass, appliances */
  brass: { color: "#bf9a5f", roughness: 0.3, metalness: 0.85 }, // handles, taps, lamps: the brand's gold
  blackMetal: { color: "#2e2e30", roughness: 0.5, metalness: 0.45 },
  bistroBlue: { color: "#2f5f86", roughness: 0.42, metalness: 0.35 }, // painted metal outdoor furniture
  screen: { color: "#131416", roughness: 0.16, metalness: 0.3 }, // TV, oven door, hob
  mirror: { color: "#e3e9ec", roughness: 0.04, metalness: 1 },
  appliance: { color: "#f1f1ef", roughness: 0.38 },

  /* plants */
  leaf: { color: "#4e6c37", roughness: 0.85 },
  oliveLeaf: { color: "#7f8b66", roughness: 0.9 },
  lavender: { color: "#8b7cb6", roughness: 0.9 },
  lemon: { color: "#e8c33b", roughness: 0.55 },
};
