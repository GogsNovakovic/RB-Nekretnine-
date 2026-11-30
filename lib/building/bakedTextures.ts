import type { TextureName } from "./palette";
import { type TexturePair, texturePair } from "./textures";

/**
 * Pre-rendered copies of the procedural textures (scripts/bake-textures.mjs writes them to
 * website/assets/textures/). Downloading and decoding a small WebP happens off the main thread,
 * while generating the same texture in the page costs tens to hundreds of milliseconds of
 * main-thread time each. Pages call preloadTextures() before mounting a viewer; any texture that
 * was not preloaded is generated as before, so the viewer still works without the files.
 *
 * The files are stored upside down (row 0 = bottom), so they are uploaded with flipY = false:
 * ImageBitmap ignores UNPACK_FLIP_Y in some browsers, and this keeps every browser identical.
 */

type Decoded = ImageBitmap | HTMLImageElement;

/**
 * Textures that have pre-rendered files. Stucco is left out: it generates in about 10 ms, while its
 * bump map is random grain that no image format compresses (about 240 KB as lossless WebP).
 */
export const BAKED: readonly TextureName[] = ["siding", "plinth", "paving", "oak", "tiles", "majolica", "zellige"];

const store = new Map<TextureName, { map: Decoded; bump: Decoded }>();
const pending = new Map<TextureName, Promise<void>>();

/** File names written by the bake script and read here. */
export const bakedFile = (name: TextureName, bump: boolean) => `${name}${bump ? "-bump" : ""}.webp`;

async function decode(url: string): Promise<Decoded> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  const blob = await res.blob();
  if (typeof createImageBitmap === "function") {
    try {
      return await createImageBitmap(blob);
    } catch {
      /* fall through to an image element */
    }
  }
  const img = new Image();
  const src = URL.createObjectURL(blob);
  try {
    img.src = src;
    await img.decode();
    return img;
  } finally {
    URL.revokeObjectURL(src);
  }
}

/**
 * Download and decode the named textures from `base` (a URL ending in "/"). Never rejects:
 * a texture that fails to load is generated in the page instead.
 */
export function preloadTextures(names: Iterable<TextureName>, base: string): Promise<void> {
  // WebGL refuses images read from file:// pages (opened from disk); generate there instead.
  if (typeof location !== "undefined" && location.protocol === "file:") return Promise.resolve();
  const jobs = [...new Set(names)].filter((name) => BAKED.includes(name)).map((name) => {
    if (store.has(name)) return Promise.resolve();
    let job = pending.get(name);
    if (!job) {
      job = Promise.all([decode(base + bakedFile(name, false)), decode(base + bakedFile(name, true))])
        .then(([map, bump]) => {
          store.set(name, { map, bump });
        })
        .catch((err) => {
          console.warn(`Pre-rendered texture "${name}" unavailable; generating it instead.`, err);
        })
        .finally(() => pending.delete(name));
      pending.set(name, job);
    }
    return job;
  });
  return Promise.all(jobs).then(() => undefined);
}

/** The preloaded texture pair for `name`, or null if it was not preloaded. */
export function bakedTexturePair(name: TextureName, aniso: number): TexturePair | null {
  const images = store.get(name);
  return images ? texturePair(name, images.map, images.bump, aniso, false) : null;
}
