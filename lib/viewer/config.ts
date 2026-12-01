/**
 * Viewer settings: camera lens, framing, control limits, render quality, lighting
 * and ground. Angles are in degrees.
 *
 * Directions use the model's own axes (see lib/building/spec.ts): azimuth 0 looks
 * at the front (+Z), 90 at the right (+X), 180 at the rear, 270 at the left.
 * Elevation is the camera's angle above the horizontal through the orbit target.
 *
 * `VIEWER` is tuned for the building exterior. `APARTMENT_VIEWER` uses the same lens,
 * render settings, lighting style and control feel, scaled to a single floor plan.
 */
export interface ViewerConfig {
  lens: {
    /** Vertical field of view on landscape screens. */
    fov: number;
    /** On narrow (portrait) screens the vertical FOV widens so the horizontal FOV stays at least this. */
    minHorizontalFov: number;
    near: number;
    far: number;
  };
  /** First-load framing: the whole model is fitted into the viewport from this direction. */
  start: { azimuth: number; elevation: number };
  /** Fraction of the half-frame left clear on every side when fitting. */
  margin: number;
  controls: {
    damping: number;
    rotateSpeed: number;
    zoomSpeed: number;
    panSpeed: number;
    /** Closest the camera may get to the orbit target (m). */
    minDistance: number;
    /** Closest the camera may get to any wall (m) and to the roof surface (m). */
    wallClearance: number;
    roofClearance: number;
    /** Farthest zoom-out, as a multiple of the fitted first-load distance. */
    maxDistanceFactor: number;
    /** Smallest angle from straight down (keeps the up-vector stable over the roof). */
    minPolar: number;
    /** Largest angle from straight down (90 = level). The eye-height limit below can make it smaller. */
    maxPolar: number;
    /** The camera may tilt below the target's height but never lower than this above the ground (m). */
    minEyeHeight: number;
    /** How far the orbit target may be panned beyond the model's bounding box (m). */
    panSlack: number;
    /** Lowest height of the orbit target (m). */
    minTargetY: number;
    autoRotate: boolean;
    /** Keyboard steps. */
    keyRotate: number;
    keyZoom: number;
    resetMs: number;
  };
  render: {
    maxPixelRatio: number;
    /** Lower cap on touch devices (usually phones and tablets). */
    maxPixelRatioTouch: number;
    shadowMapSize: number;
    shadowMapSizeTouch: number;
    /** "neutral" (Khronos PBR Neutral), "agx" or "aces". */
    toneMapping: "neutral" | "agx" | "aces";
    exposure: number;
    /** Lower the pixel ratio in 0.25 steps (down to 1) if interaction falls below ~35 fps. */
    adaptive: boolean;
  };
  lighting: {
    /** Direction towards the sun. */
    sunAzimuth: number;
    sunElevation: number;
    sunColor: string;
    sunIntensity: number;
    /** Softness of the sun shadow (PCF radius). */
    shadowRadius: number;
    /** Sky and ground fill (hemisphere light). */
    skyColor: string;
    groundColor: string;
    fillIntensity: number;
    /** Image-based light from the procedural sky (also the source of glass reflections). */
    environmentIntensity: number;
    /** Weak light from below: sunlit ground bouncing onto soffits and slab undersides. */
    bounceIntensity: number;
  };
  ground: {
    /** Darkness of the sun shadow on the ground. */
    shadowOpacity: number;
    /** Faint ground tint so the model has something to stand on when seen from above. */
    tint: number;
    /** The ground fades out between these radii (m) from the model centre. */
    fadeInner: number;
    fadeOuter: number;
    /** Soft contact shadow under the footprint (ambient occlusion stand-in). */
    contactOpacity: number;
    contactSpread: number;
  };
}

export const VIEWER: ViewerConfig = {
  lens: { fov: 30, minHorizontalFov: 36, near: 0.3, far: 600 },

  start: { azimuth: 144.5, elevation: 3 },
  margin: 0.07,

  controls: {
    damping: 0.08,
    rotateSpeed: 0.6,
    zoomSpeed: 0.9,
    panSpeed: 0.7,
    minDistance: 10,
    wallClearance: 3,
    roofClearance: 1.5,
    maxDistanceFactor: 2.0,
    minPolar: 4,
    maxPolar: 180,
    minEyeHeight: 1.2,
    panSlack: 2,
    minTargetY: 1,
    autoRotate: false,
    keyRotate: 6,
    keyZoom: 1.12,
    resetMs: 900,
  },

  render: {
    // 1.5 instead of the full 2 of Retina screens: about half the pixels per frame, with antialiasing
    // on the edges hardly any sharpness is lost
    maxPixelRatio: 1.5,
    maxPixelRatioTouch: 1.5,
    shadowMapSize: 1536,
    shadowMapSizeTouch: 1024,
    toneMapping: "neutral",
    exposure: 1.0,
    adaptive: true,
  },

  lighting: {
    /** Azimuth 125 = from the rear-right; lights the rear and right façades. */
    sunAzimuth: 125,
    sunElevation: 50,
    sunColor: "#fff1df",
    sunIntensity: 2.4,
    shadowRadius: 2,
    skyColor: "#dfe9f5",
    groundColor: "#8f8a7e",
    fillIntensity: 1.1,
    environmentIntensity: 0.75,
    bounceIntensity: 0.55,
  },

  ground: {
    shadowOpacity: 0.22,
    tint: 0.05,
    fadeInner: 10,
    fadeOuter: 22,
    contactOpacity: 0.32,
    contactSpread: 2.2,
  },
};

/**
 * Single-apartment floor plan (lib/apartment). Same lens, render settings, materials
 * and control feel as the building; distances, limits and ground scaled to an
 * 11 × 9 m plan, and a higher sun so the 2.6 m walls do not shade whole rooms.
 */
export const APARTMENT_VIEWER: ViewerConfig = {
  ...VIEWER,
  /** From above the entrance side, turned a little to show the balcony. */
  start: { azimuth: 16, elevation: 54 },
  margin: 0.06,
  controls: {
    ...VIEWER.controls,
    minDistance: 3.5,
    wallClearance: 0.35,
    roofClearance: 0.6,
    maxDistanceFactor: 2.2,
    /** At least 12° above the horizon: lower, the walls hide the plan. */
    maxPolar: 78,
    panSlack: 1.2,
    minTargetY: 0,
  },
  /** A touch brighter than the building, as the sunlit interiors of the floor-plan pictures. */
  render: { ...VIEWER.render, exposure: 1.1 },
  lighting: {
    ...VIEWER.lighting,
    /** From the front-right, behind the default camera: lit wall faces toward the viewer, shadows fall away from it. */
    sunAzimuth: 38,
    sunElevation: 56,
    /** Late-afternoon warmth, as the floor-plan pictures in "Apartment floor plan/": a golden sun, a warm
        sky fill instead of the building's blue one, and less of the (blue) sky environment. */
    sunColor: "#ffd6a0",
    sunIntensity: 2.25,
    shadowRadius: 3,
    skyColor: "#f6e6cf",
    groundColor: "#9a8268",
    fillIntensity: 1.55,
    environmentIntensity: 0.5,
    bounceIntensity: 0.4,
  },
  ground: {
    ...VIEWER.ground,
    shadowOpacity: 0.2,
    fadeInner: 7,
    fadeOuter: 15,
    contactOpacity: 0.34,
    contactSpread: 0.9,
  },
};
