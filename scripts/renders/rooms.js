/*
 * Room views in "Apartment renders/Room views/": one per room, at eye level (1.6 m),
 * from the door as you walk in. Path traced by interiors.ts.
 *
 *   at / look   plan metres (x, z) of the camera and the point it faces; the camera is
 *               level and its lens shifted, so walls stay vertical as in architectural photos
 *   fov         vertical field of view (60 ≈ a 20 mm lens; small bathrooms go wider)
 *   lights      ceiling downlights switched on (x, z): in rooms without daylight, and turned
 *               low in the bedrooms, as a photographer would have them
 *   sun         direction towards the sun; each room is shown when the sun comes in through
 *               its windows (the plans give no orientation)
 *   exposure    the camera's exposure; windows burn out a little, as in a real photo
 *
 * The photographer stands in the doorway on the side away from the hinge, so the open
 * door leaf stays at the edge of the frame; where the leaf would still fill the frame,
 * they shut the door behind them (closed: wall name @ opening start, as in interiors.ts).
 * Where a short lobby leads into the room, the camera is at the end of the lobby, where
 * the room opens up.
 * Plan axes: x to the right of the drawing, z down it (see lib/apartment/spec.ts).
 */
window.ROOMS = (() => {
  const S = 256; // samples per pixel for the finished images (the denoiser does the rest)
  const room = (type, name, shot) => ({ type, name: `Type ${type} - ${name}.jpg`, shot: Object.assign({ type, samples: S, fov: 60, exposure: 3.2 }, shot) });
  // rooms lit by their downlights: a wider lens for the small ones, neutral white balance
  const lit = (shot) => Object.assign({ fov: 72, exposure: 2.6, wb: [1.0, 0.99, 0.96] }, shot);
  // daylight rooms with low downlights and the sun through their own windows
  const day = (shot) => Object.assign({ exposure: 3.6, lightLevel: 35 }, shot);
  return [
    /* Type A, one bedroom (Plan 4) */
    // the entrance opens onto a 1 m corridor, so the room is shown from its other door, the balcony doors
    room("A", "1 - Kitchen, dining and living room, from the balcony doors", { at: [0.15, 4.25], look: [3.0, 3.75], fov: 66, sun: { azimuth: 250, elevation: 32 } }),
    room("A", "2 - Bedroom", day({ at: [3.22, 2.7], look: [6.0, 0.0], sun: { azimuth: 105, elevation: 28 }, lights: [[4.5, 1.2], [5.6, 1.9]] })),
    room("A", "3 - Bathroom", lit({ at: [5.33, 3.55], look: [5.15, 5.8], lights: [[4.75, 3.85], [5.2, 4.6], [5.45, 5.42]] })),
    room("A", "4 - Walk-in wardrobe", lit({ at: [3.9, 3.55], look: [3.62, 5.0], lights: [[3.75, 4.0], [3.75, 4.6]] })),

    /* Type B, two bedrooms (Plans 1-3) */
    room("B", "1 - Entrance hall", lit({ at: [4.42, 8.44], look: [4.6, 3.6], fov: 60, exposure: 2.8, lights: [[4.75, 7.6], [4.75, 6.2], [4.75, 4.8]] })),
    room("B", "2 - Living room, dining and kitchen", { at: [5.6, 3.95], look: [9.8, 3.2] }),
    room("B", "3 - Master bedroom", day({ at: [2.55, 3.45], look: [1.0, 0.0], sun: { azimuth: 200, elevation: 30 }, lights: [[1.3, 1.4], [1.9, 3.8]] })),
    room("B", "4 - Bedroom 2", day({ at: [5.25, 3.45], look: [4.3, 0.0], fov: 66, closed: ["Bedroom|Hall@4.556"], sun: { azimuth: 200, elevation: 30 }, lights: [[4.1, 1.2], [4.1, 2.6]] })),
    room("B", "5 - En-suite", lit({ at: [1.82, 4.83], look: [2.9, 6.3], lights: [[1.7, 5.05], [2.35, 5.3], [2.55, 6.0]] })),
    room("B", "6 - Bathroom", lit({ at: [3.9, 7.25], look: [1.2, 7.6], closed: ["Utility+Bathroom|Hall@6.919"], lights: [[3.3, 7.6], [2.4, 7.6], [1.6, 7.6]] })),

    /* Type C, three bedrooms (Plan 5) */
    // front door shut behind the photographer; afternoon sun through the side window
    room("C", "1 - Kitchen, dining and living room, from the front door", day({ at: [4.9, 12.4], look: [5.3, 8.0], fov: 70, shift: 0.07, exposure: 4.6, closed: ["Front@4.552"], sun: { azimuth: 90, elevation: 28 }, lights: [[6.4, 9.6], [6.4, 11.2], [1.6, 9.0], [1.6, 11.4]] })),
    room("C", "2 - Hall", lit({ at: [3.87, 8.7], look: [3.87, 0.5], fov: 60, exposure: 2.8, lights: [[3.87, 7.0], [3.87, 5.0], [3.87, 3.0]] })),
    room("C", "3 - Master bedroom", day({ at: [3.15, 2.8], look: [0.3, 1.0], sun: { azimuth: 225, elevation: 30 }, lights: [[1.6, 1.0], [1.6, 2.6]] })),
    room("C", "4 - En-suite", lit({ at: [2.25, 3.56], look: [2.4, 6.2], lights: [[2.4, 4.15], [2.4, 4.95], [2.4, 5.8]] })),
    room("C", "5 - Walk-in wardrobe", lit({ at: [1.0, 3.56], look: [0.75, 5.1], lights: [[0.78, 4.0], [0.78, 4.7]] })),
    room("C", "6 - Bedroom 2", day({ at: [4.61, 2.4], look: [7.9, 1.0], sun: { azimuth: 160, elevation: 30 }, lights: [[6.2, 1.0], [6.2, 2.4]] })),
    room("C", "7 - Bathroom", lit({ at: [4.62, 3.95], look: [7.9, 4.05], fov: 70, exposure: 2.8, wb: [1.04, 1.0, 0.92], sun: { azimuth: 100, elevation: 35 }, lights: [[5.3, 4.05], [6.4, 4.05], [7.5, 4.05]] })),
    room("C", "8 - Bedroom 3", day({ at: [5.15, 5.45], look: [7.7, 7.2], sun: { azimuth: 100, elevation: 28 }, lights: [[6.6, 5.8], [6.6, 7.2]] })),
    room("C", "9 - Laundry", lit({ at: [1.1, 7.62], look: [0.7, 5.35], lights: [[0.78, 6.0], [0.78, 6.9]] })),
  ];
})();
