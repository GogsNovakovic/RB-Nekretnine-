import * as THREE from "three";
import { bakedTexturePair } from "./bakedTextures";
import { MaterialSpec, PALETTE, TextureName } from "./palette";
import { TexturePair, majolicaTexture, oakTexture, pavingTexture, plinthTexture, rescaled, sidingTexture, stuccoTexture, tileTexture, zelligeTexture } from "./textures";

export type Materials = Record<string, THREE.Material>;

/** Material keys whose meshes neither cast nor receive shadows. */
export function noShadowKeys(palette: Record<string, MaterialSpec>): ReadonlySet<string> {
  return new Set(Object.entries(palette).filter(([, s]) => s.shadows === false).map(([k]) => k));
}

/** Building materials that neither cast nor receive shadows. */
export const NO_SHADOW: ReadonlySet<string> = noShadowKeys(PALETTE);

/** The procedural texture generators, by name (also used by scripts/bake-textures.mjs). */
export const GENERATORS: Record<TextureName, (aniso: number) => TexturePair> = {
  stucco: stuccoTexture,
  siding: sidingTexture,
  plinth: plinthTexture,
  paving: pavingTexture,
  oak: oakTexture,
  tiles: tileTexture,
  majolica: majolicaTexture,
  zellige: zelligeTexture,
};

/** Names of the textures a palette uses. */
export function textureNames(palette: Record<string, MaterialSpec>): TextureName[] {
  return [...new Set(Object.values(palette).flatMap((s) => (s.texture ? [s.texture] : [])))];
}

/** Build every material in `palette` (default: the building's). Shared textures are made once per name and tile size. */
export function createMaterials(aniso: number, palette: Record<string, MaterialSpec> = PALETTE): Materials {
  const base = new Map<TextureName, TexturePair | null>();
  const scaled = new Map<string, { map: THREE.Texture; bump?: THREE.Texture }>();

  const textures = (name: TextureName, tile?: number) => {
    if (!base.has(name)) {
      try {
        // pre-rendered copy if the page preloaded one (bakedTextures.ts), else generate it now
        base.set(name, bakedTexturePair(name, aniso) ?? GENERATORS[name](aniso));
      } catch (err) {
        // Optional detail: keep the model working with plain colours.
        console.warn(`Texture "${name}" unavailable, using plain colour`, err);
        base.set(name, null);
      }
    }
    const pair = base.get(name);
    if (!pair) return null;
    if (tile === undefined || tile === pair.size) return { map: pair.map, bump: pair.bump };
    const key = `${name}@${tile}`;
    let t = scaled.get(key);
    if (!t) {
      // keep the tile's aspect ratio: natural size is (1 / repeat.x) × (1 / repeat.y) metres
      const tileV = (tile * pair.map.repeat.x) / pair.map.repeat.y;
      t = { map: rescaled(pair.map, tile, tileV), bump: pair.bump ? rescaled(pair.bump, tile, tileV) : undefined };
      scaled.set(key, t);
    }
    return t;
  };

  const make = (s: MaterialSpec): THREE.Material => {
    const common = {
      color: s.color,
      roughness: s.roughness,
      metalness: s.metalness ?? 0,
      side: s.doubleSide ? THREE.DoubleSide : THREE.FrontSide,
      vertexColors: s.vertexColors ?? false,
    };
    if (s.glass) {
      return new THREE.MeshPhysicalMaterial({
        ...common,
        transparent: true,
        opacity: s.glass.opacity,
        envMapIntensity: s.glass.envMapIntensity,
        depthWrite: false,
      });
    }
    const m = new THREE.MeshStandardMaterial(common);
    if (s.emissive) {
      m.emissive.set(s.emissive);
      m.emissiveIntensity = s.emissiveIntensity ?? 1;
    }
    const tex = s.texture ? textures(s.texture, s.tile) : null;
    if (tex) {
      // reliefOnly: the texture's relief (bump) on the plain colour, e.g. whitewashed stone from the grey plinth
      if (!s.reliefOnly) m.map = tex.map;
      if (tex.bump) {
        m.bumpMap = tex.bump;
        m.bumpScale = s.bumpScale ?? 1;
      }
    }
    return m;
  };

  const out: Materials = {};
  for (const [key, spec] of Object.entries(palette)) {
    out[key] = make(spec);
    out[key].name = key;
  }
  return out;
}
