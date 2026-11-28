import * as THREE from "three";
import { apartmentFootprint, apartmentKeepOut, buildApartment } from "../apartment/apartment";
import { APARTMENT_PALETTE } from "../apartment/palette";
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

const apartment: ModelDef = {
  id: "apartment",
  ariaLabel: "3D floor plan of the residence",
  config: APARTMENT_VIEWER,
  palette: APARTMENT_PALETTE,
  views: {
    start: { ...APARTMENT_VIEWER.start, label: "From above the entrance side" },
    plan: { azimuth: 0, elevation: 86, label: "Plan view, from straight above" },
    balcony: { azimuth: 70, elevation: 40, label: "From the balcony side" },
    bedrooms: { azimuth: 200, elevation: 48, label: "From the bedroom side" },
  },
  build: buildApartment,
  fitCell: 0.05,
  footprint: apartmentFootprint,
  keepOut: apartmentKeepOut,
};

export const MODELS: Record<string, ModelDef> = { building, apartment };
