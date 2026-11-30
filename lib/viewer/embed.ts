/**
 * Embeddable entry point. Bundled by scripts/build-viewer.mjs into dist/viewer.js
 * (IIFE, global `BuildingViewer`, Three.js included) for pages without a bundler:
 *
 *   const v = BuildingViewer.mountViewer(element, { view: { azimuth: 150, elevation: 4, fov: 30 }, interactive: false });
 *   v.setInteractive(true); v.orbitBy(-24, 2200, 1.24); v.reset(); v.dispose();
 *
 *   // the apartment floor plan, with room labels in plan metres
 *   const a = BuildingViewer.mountViewer(element, { model: "apartment", labels: [{ text: "Kitchen", detail: "5.38 × 2.34 m", position: [8.2, 0.35, 1.2] }] });
 *   a.setView("plan"); a.zoomBy(0.8); a.setLabels(false);
 *
 *   // optional, before mounting: fetch the pre-rendered textures instead of generating them in the page
 *   BuildingViewer.preload("building", { textureBase: "assets/textures/" }).then(() => BuildingViewer.mountViewer(element));
 *
 * The viewer fills `container` (give it a size and a position) and renders only when something changes.
 */
import { preloadTextures } from "../building/bakedTextures";
import { textureNames } from "../building/materials";
import { createViewer, type ViewAngles, type ViewerLabel } from "./createViewer";
import { MODELS } from "./models";

export interface MountOptions {
  /** "building" (default) or "apartment". */
  model?: string;
  /** A preset name from the model's views or explicit angles in degrees. */
  view?: string | ViewAngles;
  /** Start unlocked (default true). */
  interactive?: boolean;
  /** false: the wheel scrolls the page; Ctrl / Cmd + wheel and trackpad pinch still zoom. */
  wheelZoom?: boolean;
  /** CSS touch-action for the canvas, e.g. "pan-y" so a vertical swipe scrolls the page. */
  touchAction?: string;
  /** Fraction of the frame the fitted model fills. */
  fitMargin?: number;
  /** [x, y] picture shift as fractions of the stage size; positive is right and down. */
  viewShift?: [number, number];
  /** HTML labels pinned to points of the model (class "viewer-label"). */
  labels?: ViewerLabel[];
  onReady?: () => void;
  onError?: (reason: "webgl" | "build" | "context-lost") => void;
  onInteract?: () => void;
}

export interface MountedViewer {
  canvas: HTMLCanvasElement;
  setInteractive(on: boolean): void;
  /** Animate back to `options.view`. */
  reset(): void;
  /** Animate to a preset ("start", "plan", …) or explicit angles. */
  setView(view: string | ViewAngles): void;
  orbitBy(degrees: number, durationMs: number, distanceFactor?: number): void;
  /** < 1 zooms in, > 1 zooms out. */
  zoomBy(factor: number): void;
  setLabels(on: boolean): void;
  dispose(): void;
}

export interface PreloadOptions {
  /** URL of the pre-rendered textures (scripts/bake-textures.mjs), ending in "/", e.g. "assets/textures/". */
  textureBase?: string;
}

/**
 * Download and decode a model's pre-rendered textures before mountViewer, so mounting does not
 * generate them on the main thread. Never rejects: anything missing is generated at mount.
 */
export function preload(model = "building", options: PreloadOptions = {}): Promise<void> {
  const def = MODELS[model] ?? MODELS.building;
  if (!options.textureBase) return Promise.resolve();
  return preloadTextures(textureNames(def.palette), options.textureBase);
}

/** Throws if WebGL or the model cannot be created, so callers can fall back to a static picture. */
export function mountViewer(container: HTMLElement, options: MountOptions = {}): MountedViewer {
  let failure: string | null = null;
  const viewer = createViewer(container, {
    ...options,
    // production: do not wait for the GPU to confirm each shader (the shaders are fixed and tested)
    checkShaderErrors: false,
    onError: (reason) => {
      failure = reason;
      options.onError?.(reason);
    },
  });
  if (!viewer) throw new Error(`3D viewer could not start (${failure ?? "unknown"})`);
  return {
    canvas: viewer.canvas,
    setInteractive: viewer.setInteractive,
    reset: () => viewer.reset(true),
    setView: (v) => viewer.setView(v, true),
    orbitBy: viewer.orbitBy,
    zoomBy: viewer.zoomBy,
    setLabels: viewer.setLabels,
    dispose: viewer.dispose,
  };
}

/** True if the browser can create a WebGL2 context. */
export function supportsWebGL2(): boolean {
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2");
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}
