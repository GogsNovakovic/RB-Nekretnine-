import * as THREE from "three";
import { apartmentFootprint, apartmentKeepOut, buildApartment } from "../apartment/apartment";
import { ONE_BED } from "../apartment/layouts/oneBed";
import { THREE_BED } from "../apartment/layouts/threeBed";
import { TWO_BED } from "../apartment/layouts/twoBed";
import { APARTMENT_PALETTE } from "../apartment/palette";
import { Layout } from "../apartment/spec";
import { buildBuilding, cameraKeepOut, footprint } from "../building/building";
import { Materials } from "../building/materials";
import { MaterialSpec, PALETTE } from "../building/palette";
import { APARTMENT_VIEWER, VIEWER, ViewerConfig } from "./config";
import { KeepOut } from "./controls";
import { MATCH, MatchCamera, VIEWS } from "./views";

export interface ViewPreset {
  azimuth: number;
  elevation: number;
  label: string;
}

/**
 * Everything the viewer needs to know about one model. Both models share the
 * renderer, lens, lighting style, controls and framing code in createViewer.ts.
 */
export interface ModelDef {
  id: string;
  /** Accessible name of the canvas. */
  ariaLabel: string;
  config: ViewerConfig;
  palette: Record<string, MaterialSpec>;
  /** Opening directions; "start" is the default and the reset target. */
  views: Record<string, ViewPreset>;
  build(materials: Materials): { group: THREE.Group; occluders?: THREE.Box3[] };
  /** Plan footprint in world units (contact shadow). */
  footprint(): THREE.Box3;
  /** Space the camera must stay out of. */
  keepOut(clearance: number): KeepOut;
  /** Reference-matching validation cameras (?match=). */
  match?: Record<string, MatchCamera>;
  /** Grid (m) for de-duplicating framing points (default 0.4). Smaller keeps a small model's corners exact. */
  fitCell?: number;
}

const building: ModelDef = {
  id: "building",
  ariaLabel: "3D model of the building exterior",
  config: VIEWER,
  palette: PALETTE,
  views: VIEWS,
  build: (m) => ({ group: buildBuilding(m) }),
  footprint,
  keepOut: cameraKeepOut,
  match: MATCH,
};

/** One apartment layout as an open-topped floor plan; all layouts share the apartment viewer settings. */
const apartment = (layout: Layout, name: string): ModelDef => ({
  id: `apartment-${layout.id}`,
  ariaLabel: `3D floor plan of the ${name} residence`,
  config: APARTMENT_VIEWER,
  palette: APARTMENT_PALETTE,
  views: {
    start: { ...APARTMENT_VIEWER.start, label: "From above the front, turned a little" },
    plan: { azimuth: 0, elevation: 86, label: "Plan view, from straight above" },
    left: { azimuth: -70, elevation: 40, label: "From the left" },
    right: { azimuth: 70, elevation: 40, label: "From the right" },
    rear: { azimuth: 200, elevation: 48, label: "From the rear" },
  },
  build: (m) => buildApartment(layout, m),
  fitCell: 0.05,
  footprint: () => apartmentFootprint(layout),
  keepOut: (c) => apartmentKeepOut(layout, c),
});

const oneBed = apartment(ONE_BED, "one-bedroom");
const twoBed = apartment(TWO_BED, "two-bedroom");
const threeBed = apartment(THREE_BED, "three-bedroom");

/** Model ids for mountViewer({ model }). "apartment" is the two-bedroom layout, kept for older links. */
export const MODELS: Record<string, ModelDef> = {
  building,
  [oneBed.id]: oneBed,
  [twoBed.id]: twoBed,
  [threeBed.id]: threeBed,
  apartment: twoBed,
};
