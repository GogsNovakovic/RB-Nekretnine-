/*
 * The stills in "Apartment renders/", five per type: the website's 3D view, the plan from
 * above, two close-ups and the view from the balcony or porch.
 *
 *   shot.azimuth / elevation   orbit view fitted to the whole plan, as on the website
 *   shot.orbit                 close-up: camera on a sphere round `look` (plan metres, y up)
 *   shot.eye / look            eye-level camera in plan metres (eye height = floor 0.2 + 1.6)
 *   shot.hide                  material keys to leave out ("glass": doors and windows open)
 *   opts                       background: the navy stage, or the painted sea (backdrop.js)
 */
window.SHOTS = (() => {
  const A = "apartment-one-bed";
  const B = "apartment-two-bed";
  const C = "apartment-three-bed";
  const close = (model, look, azimuth, elevation, distance) => ({ model, orbit: { look, azimuth, elevation, distance }, fov: 40 });
  const view = (model, eye, look, extra) => Object.assign({ model, eye, look, fov: 55, noGround: true }, extra);
  return [
    { type: "A", name: "Type A - 1 - 3D floor plan.jpg", shot: { model: A, azimuth: -24, elevation: 60, margin: 0.05 } },
    { type: "A", name: "Type A - 2 - plan view.jpg", shot: { model: A, azimuth: 0, elevation: 89.9, margin: 0.05 } },
    { type: "A", name: "Type A - 3 - living room and kitchen.jpg", shot: close(A, [1.4, 0.3, 3.7], -38, 58, 8.2) },
    { type: "A", name: "Type A - 4 - bedroom and bathroom.jpg", shot: close(A, [5.0, 0.3, 2.9], 28, 62, 8.0) },
    {
      type: "A", name: "Type A - 5 - view from the balcony.jpg",
      shot: view(A, [-0.4, 1.8, 0.55], [-1.75, 1.2, 7.0]),
      opts: { backdrop: "sea", sunX: 0.75, seed: 9, headlands: [{ from: 0.6, to: 1.02, high: "right", height: 0.3, town: true }], boats: [{ x: 0.82, d: 0.07, sail: true }, { x: 0.7, d: 0.16, dir: -1 }], garden: 0.14, roofs: true, flowers: true },
    },

    { type: "B", name: "Type B - 1 - 3D floor plan.jpg", shot: { model: B, azimuth: 16, elevation: 56, margin: 0.05 } },
    { type: "B", name: "Type B - 2 - plan view.jpg", shot: { model: B, azimuth: 0, elevation: 89.9, margin: 0.05 } },
    { type: "B", name: "Type B - 3 - living dining and kitchen.jpg", shot: close(B, [8.2, 0.3, 5.0], 160, 55, 10) },
    { type: "B", name: "Type B - 4 - bedrooms and bathrooms.jpg", shot: close(B, [2.7, 0.3, 4.2], -22, 62, 10) },
    {
      type: "B", name: "Type B - 5 - view to the balcony and the sea.jpg",
      shot: view(B, [7.35, 1.66, 4.95], [14, 1.15, 4.75], { hide: ["glass"] }),
      opts: { backdrop: "sea", sunX: 0.62, seed: 5, headlands: [{ from: 0.8, to: 1.02, high: "right", height: 0.2, town: 0.6 }], boats: [{ x: 0.3, d: 0.05, sail: true }, { x: 0.55, d: 0.1, dir: -1 }, { x: 0.2, d: 0.22 }], garden: 0.14, roofs: true, flowers: true },
    },

    { type: "C", name: "Type C - 1 - 3D floor plan.jpg", shot: { model: C, azimuth: 64, elevation: 50, margin: 0.05 } },
    { type: "C", name: "Type C - 2 - plan view.jpg", shot: { model: C, azimuth: 0, elevation: 89.9, margin: 0.05 } },
    { type: "C", name: "Type C - 3 - kitchen dining and living.jpg", shot: close(C, [3.9, 0.3, 10.3], 35, 60, 10.5) },
    { type: "C", name: "Type C - 4 - bedrooms and bathrooms.jpg", shot: close(C, [4.6, 0.3, 3.6], 200, 60, 10.5) },
    {
      type: "C", name: "Type C - 5 - view from the covered porch.jpg",
      shot: view(C, [4.8, 1.72, 13.0], [10, 1.15, 15.7]),
      opts: { backdrop: "sea", sunX: 0.55, seed: 3, headlands: [{ from: 0.74, to: 1.02, high: "right", height: 0.24, town: 0.8 }], boats: [{ x: 0.4, d: 0.08, sail: true }, { x: 0.6, d: 0.14 }], garden: 0.3, roofs: false, flowers: true },
    },
  ];
})();
