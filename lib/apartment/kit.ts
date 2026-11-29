import * as THREE from "three";
import { Bins, Frame, box, boxGeo } from "../building/geom";

export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** Plan frames. Along x: u = x, w = z. Along z: u = −z, w = x (kept right-handed). */
export const ALONG_X = Frame.world();
export const ALONG_Z = Frame.facade(V(0, 0, 0), V(0, 0, -1), V(1, 0, 0));

/** Axis-aligned box in plan coordinates. */
export function planBox(bins: Bins, key: string, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): void {
  box(bins, key, ALONG_X, x0, x1, y0, y1, z0, z1);
}

/**
 * Box whose vertex colour darkens with depth below `yRef`, from 1 at yRef to `min`
 * at `depth` below it: stairs and walls going down into a stairwell fade into shadow
 * without needing the shadow map to reach below the ground.
 */
export function fadedBox(bins: Bins, key: string, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, yRef: number, depth: number, min = 0.12): void {
  if (x1 - x0 < 1e-5 || y1 - y0 < 1e-5 || z1 - z0 < 1e-5) return;
  const g = boxGeo(x0, x1, y0, y1, z0, z1);
  const pos = g.attributes.position;
  const col = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const t = THREE.MathUtils.clamp((yRef - pos.getY(i)) / depth, 0, 1);
    const k = 1 - (1 - min) * Math.pow(t, 0.8);
    col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = k;
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  bins.add(key, g, ALONG_X, true);
}

/**
 * Invisible ground mask: writes depth at just below Y = 0 everywhere except `hole`, so
 * anything modelled below the ground (a stairwell) is seen only through its opening,
 * never through the transparent shadow-catching ground around the model. Drawn first.
 */
export function groundMask(hole: { x0: number; x1: number; z0: number; z1: number }, reach = 80): THREE.Mesh {
  const y = -0.003;
  const rects: [number, number, number, number][] = [
    [-reach, reach, -reach, hole.z0],
    [-reach, reach, hole.z1, reach],
    [-reach, hole.x0, hole.z0, hole.z1],
    [hole.x1, reach, hole.z0, hole.z1],
  ];
  const pos: number[] = [];
  for (const [x0, x1, z0, z1] of rects) pos.push(x0, y, z0, x0, y, z1, x1, y, z1, x0, y, z0, x1, y, z1, x1, y, z0);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide }));
  mesh.name = "groundMask";
  mesh.renderOrder = -10;
  mesh.frustumCulled = false;
  mesh.userData.noFit = true;
  return mesh;
}
