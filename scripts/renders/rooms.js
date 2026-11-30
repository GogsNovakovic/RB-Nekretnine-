/*
 * Room views in "Apartment renders/Room views/": one per room, at eye level (1.6 m),
 * from the door as you walk in. Path traced by interiors.ts.
 *
 *   at / look   plan metres (x, z) of the camera and the point it faces; the camera is
 *               level and its lens shifted, so walls stay vertical as in architectural photos
 *   fov         vertical field of view (60 ≈ a 20 mm lens; small bathrooms go wider)
 *   lights      ceiling downlights switched on (x, z), for rooms with little or no daylight
 *   exposure    the camera's exposure; windows burn out a little, as in a real photo
 *
 * The photographer stands in the doorway on the side away from the hinge, so the open
 * door leaf stays at the edge of the frame. Where a short lobby leads into the room, the
 * camera is at the end of the lobby, where the room opens up.
 * Plan axes: x to the right of the drawing, z down it (see lib/apartment/spec.ts).
 */
window.ROOMS = (() => {
  const S = 512; // samples per pixel for the finished images (the denoiser does the rest)
  const room = (type, name, shot) => ({ type, name: `Type ${type} - ${name}.jpg`, shot: Object.assign({ type, samples: S, fov: 60, exposure: 3.2 }, shot) });
  // rooms lit by their downlights: a wider lens for the small ones, neutral white balance
  const lit = (shot) => Object.assign({ fov: 72, exposure: 2.6, wb: [1.0, 0.99, 0.96] }, shot);
  return [
    /* Type A, one bedroom (Plan 4) */
    room("A", "1 - Living room and kitchen, from the entrance", { at: [5.86, 6.82], look: [0.0, 6.0] }),
    room("A", "2 - Bedroom", { at: [3.22, 2.68], look: [7.0, 0.55] }),
    room("A", "3 - Bathroom", lit({ at: [5.33, 3.55], look: [5.15, 5.8], lights: [[4.75, 3.85], [5.2, 4.6], [5.45, 5.42]] })),
    room("A", "4 - Walk-in wardrobe", lit({ at: [3.9, 3.55], look: [3.62, 5.0], lights: [[3.75, 4.0], [3.75, 4.6]] })),

    /* Type B, two bedrooms (Plans 1-3) */
    room("B", "1 - Entrance hall", lit({ at: [4.42, 8.44], look: [4.6, 3.6], fov: 60, exposure: 2.8, lights: [[4.75, 7.6], [4.75, 6.2], [4.75, 4.8]] })),
    room("B", "2 - Living room, dining and kitchen", { at: [5.6, 3.95], look: [9.8, 3.2] }),
    room("B", "3 - Master bedroom", { at: [2.95, 4.25], look: [0.4, 1.6] }),
    room("B", "4 - Bedroom 2", { at: [4.75, 3.5], look: [3.6, 0.4] }),
    room("B", "5 - En-suite", lit({ at: [1.82, 4.83], look: [1.95, 6.4], lights: [[1.7, 5.05], [2.35, 5.3], [2.55, 6.0]] })),
    room("B", "6 - Bathroom", lit({ at: [3.93, 7.2], look: [1.2, 6.85], lights: [[3.3, 7.6], [2.4, 7.6], [1.6, 7.6]] })),

    /* Type C, three bedrooms (Plan 5) */
    room("C", "1 - Kitchen, dining and living room, from the front door", { at: [5.22, 12.56], look: [5.0, 8.0] }),
    room("C", "2 - Hall", lit({ at: [3.87, 8.7], look: [3.87, 0.5], fov: 60, exposure: 2.8, lights: [[3.87, 7.0], [3.87, 5.0], [3.87, 3.0]] })),
    room("C", "3 - Master bedroom", { at: [3.15, 2.8], look: [0.3, 1.0] }),
    room("C", "4 - En-suite", lit({ at: [2.25, 3.56], look: [2.4, 6.2], lights: [[2.4, 4.15], [2.4, 4.95], [2.4, 5.8]] })),
    room("C", "5 - Walk-in wardrobe", lit({ at: [1.0, 3.56], look: [0.75, 5.1], lights: [[0.78, 4.0], [0.78, 4.7]] })),
    room("C", "6 - Bedroom 2", { at: [4.61, 2.4], look: [7.9, 1.0] }),
    room("C", "7 - Bathroom", lit({ at: [4.62, 3.95], look: [7.9, 4.05], fov: 70, exposure: 2.8, wb: [1.04, 1.0, 0.92], lights: [[5.3, 4.05], [6.4, 4.05], [7.5, 4.05]] })),
    room("C", "8 - Bedroom 3", { at: [5.15, 5.45], look: [7.7, 7.2] }),
    room("C", "9 - Laundry", lit({ at: [1.1, 7.62], look: [0.7, 5.35], exposure: 2.8, wb: [1.04, 1.0, 0.92], lights: [[0.78, 6.0], [0.78, 6.9]] })),
  ];
})();
