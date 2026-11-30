# Building exterior: interactive 3D model

A browser viewer for the residential building in the five reference renders
(`Building/Image 1–5.png`). The whole exterior is generated in code with Three.js
(pinned to 0.181.2). There are no imported models, photos or pre-rendered frames, and
no external services, fonts or assets are needed to display it.

```bash
npm install
npm run dev:viewer               # http://localhost:3002
npm run build && npm run start:viewer   # production build
```

## Using the viewer

| Action | Mouse | Touch | Keyboard (canvas focused) |
| --- | --- | --- | --- |
| Rotate / tilt | drag | one-finger drag | arrow keys |
| Zoom | scroll | pinch | `+` / `-` |
| Pan | right-drag | two-finger drag | — |
| Reset view | double-click | double-tap | `R`, `Home` or `0` |

On first load, the camera frames the whole building from a rear-right three-quarter view.
The fit is computed from the model's own geometry, the field of view and the screen shape,
so it holds on any window size. Portrait screens get a wider lens. Rotation is unlimited.
Tilt runs from almost straight down to just above eye level, and the camera never goes
below the ground. Zoom and pan stop well before the building can be lost, and the camera
stays at least 3 m from the walls. Auto-rotation is off. The page has no buttons; a
one-line gesture hint fades after the first interaction.

URL options:

- `?view=front | rearRight | rearLeft | aerial` opens from another direction (`lib/viewer/views.ts`).
- `?match=img1 | img2 | img3 | img5` shows the model through the camera solved for that
  reference render, letterboxed to the reference's aspect ratio. Controls are off in this
  mode.
- `&overlay=0.5` lays the reference over it at that opacity, for checking.

## Modelling specification

**Coordinates.** Metres. Y is up and the ground is Y = 0. The front (entrance) façade faces
+Z. Left and right are as seen from in front of the entrance, so the right façade faces +X.
The references give no compass orientation, so none is used.

**Scale.** No dimension is given anywhere. One storey is *assumed* to be 3.0 m, and every
other length was measured relative to it from the solved reference cameras. `SCALE` in
`lib/building/spec.ts` rescales the finished model.

| | |
| --- | --- |
| Main volume | One block, 18.0 × 12.3 m in plan, walls 9.1 m to the soffit |
| Floor levels | 0.33 · 3.33 · 6.33 m (ground, first, top); render below the top-floor sill line (7.18 m), timber cladding above |
| Front | Central stair core: full-height glazing with ≈ 20 bronze fins, recessed entrance under a grey lintel, landing, steps and ramp. Two windows each side on every floor (12 in all) |
| Sides | Mirror images: a grey vertical strip with narrow windows near the front, recessed window + timber panel + window bands on the lower two floors, three top-floor windows |
| Rear, right to left | White two-storey portal frame wrapping the rear-right corner (loggia, roof terrace above, open to the right); central bay projecting 1.0 m with grey box balconies; side bay with open glass balconies; two timber privacy fins; stepped concrete terraces |
| Roof | Hip roof, 21.3° front/rear and ≈ 19° ends, short 4 m ridge, 1.5 m boxed timber eaves, maroon standing-seam metal, half-round gutters, six rendered stacks |
| Materials | White and grey render, horizontal timber, coursed stone plinth, timber window frames, zinc, stainless rails, clear and satin glass (`lib/building/palette.ts`) |

**Inferred, not observed:** the absolute scale, wall and slab thicknesses, the entrance
door split (modelled as sidelight · leaf · sidelight), the stairwell and simple rooms seen
through the glazing, the small loggia window behind the corner pier, and the stack height.
They are listed in `EVIDENCE` in `lib/building/spec.ts`, which also tags the matching scene
groups (`userData.evidence`). Inferred parts sit in groups of their own so they can be
replaced. `Building/REFERENCES.md` has the full reference inspection.

## Code layout

| Path | Purpose |
| --- | --- |
| `lib/building/spec.ts` | Every dimension and layout, each marked measured or estimate; evidence register |
| `lib/building/palette.ts` | Material settings: colour, roughness, metalness, texture and tile size |
| `lib/building/building.ts` | Assembles the façades, stair core, rear bays and terraces into the scene graph |
| `lib/building/components.ts` | Glazed openings, balustrades, balconies, privacy fins, downpipes |
| `lib/building/roof.ts` | Soffit, fascia and gutters, roof planes, caps, stacks, instanced seams |
| `lib/building/geom.ts` | Façade frames, wall-with-openings builder, per-section mesh merging |
| `lib/building/textures.ts` / `materials.ts` | Procedural textures (plain-colour fallback) and the material factory |
| `lib/viewer/config.ts` | Lens, framing, control limits, render quality, lighting and ground (`VIEWER` for the building, `APARTMENT_VIEWER` for the floor plan) |
| `lib/viewer/models.ts` | The models (building and the three apartment layouts): config, palette, views, builder, footprint, camera keep-out |
| `lib/viewer/views.ts` | Opening directions and the solved reference cameras |
| `lib/viewer/framing.ts` | Fits the model into the viewport for any direction and aspect |
| `lib/viewer/controls.ts` | Orbit controls, limits, keyboard, double-tap reset |
| `lib/viewer/environment.ts` | Sun with fitted shadows, sky fill, reflection-only sky, fading ground shadow |
| `lib/viewer/createViewer.ts` | Renderer, render-on-demand loop, resize, visibility, room labels, preset views, disposal |
| `lib/apartment/` | Apartment floor plans: `spec.ts` (shared heights, layout format), `layouts/` (one per type, with its furniture), `apartment.ts` (generator), `furniture.ts` (furniture pieces), `kit.ts`, `palette.ts` |
| `app/components/BuildingViewer.tsx` | Mounts the viewer; loading and error states, gesture hint. `?model=apartment-one-bed` (or `-two-bed`, `-three-bed`) shows a floor plan |
| `public/validation/` | Downscaled reference renders for `?overlay=` |

Scene graph: `Building` › `Facades` (Front, Right, Left, Rear) · `StairCore` (Entrance,
EntranceDoor, StairGlazing, Stairwell, LandingAndRamp) · `RearBays` (CornerPortal,
CentralBay, SideBay) · `Terraces` · `Roof` (Soffit, Edge, Covering, Stacks) · `Interiors`.
Each leaf group holds one merged mesh per material.

## Validation

Each of `?match=img1`, `img2`, `img3` and `img5` was compared with its reference at 50 %
overlay in Chrome. Silhouette, eaves, floor lines, window rows and counts, the stair core,
ramp, side strips and bands, the portal, balconies, terraces and the six stacks register
in all four. The overlays also corrected one earlier error: the rear privacy screens
are fins perpendicular to the façade, not flat panels. A full orbit, overhead and
eye-level views were checked for missing faces, glass sorting and clipping.

Measured on an Apple M4 MacBook in Chrome 158 at device pixel ratio 2 (2824 × 1492
drawing buffer):

- 99 draw calls, ≈ 22.7k triangles, building generated in 60–75 ms;
- a steady 16.7 ms frame interval (the 60 Hz display limit) while the camera moves;
- no frames rendered while the view is idle.

Not tested: real phones or tablets (touch gestures and the touch quality settings were
only checked through the code path and a narrow desktop window), Safari and Firefox.

## Limitations

- Lighting is a neutral daylight setup, not the warm sunset grading of the renders. Colours
  in the palette are base colours, so the model looks cooler than the references.
- The ground is a shadow-only plane. By request, there is no grass, sky or other
  surroundings.
- Interiors are simple boxes, there only to keep the windows from looking flat.

## Apartment floor plans: interactive 3D models

Each residence page shows its apartment as an open-topped, furnished 3D floor plan,
generated in code like the building. There are three layouts, one per stack of residences;
`plan` on each residence in `website/js/data.js` picks one. All three use the building's
renderer, lens, tone mapping, materials, lighting style, controls and framing, with the limits in
`APARTMENT_VIEWER` (`lib/viewer/config.ts`).

| Type | Residences | Source drawing (removed from `Apartment floor plan/`; in git at `e793c82`) | Scale, check | Model id |
| --- | --- | --- | --- | --- |
| A, one bedroom | G.02, 1.02, 2.02 | Plan 4 | 136.8 × 135.7 px/m from its dimension lines; labelled areas (259 and 131 sq ft) agree | `apartment-one-bed` |
| B, two bedrooms | G.03, 1.03, 2.03 | Plan 3, with Plans 1 and 2 (same flat) | 129.5 px/m; all 9 labelled room sizes within 2 cm | `apartment-two-bed` |
| C, three bedrooms | G.01, 1.01, 2.01 | Plan 5 | 90.5 px/m; all 13 labelled room sizes within 4 cm | `apartment-three-bed` |

`Apartment floor plan/` now holds the furnished plan pictures `Type A.png` (approx. 68 m²),
`Type B.png` (approx. 88 m²) and `Type C.png` (approx. 115 m²).

| | |
| --- | --- |
| A | Open kitchen and living room with bi-fold doors to a full-length balcony, bedroom, walk-in wardrobe, L-shaped bathroom, laundry and pantry cupboards, private staircase down from the entrance landing |
| B | L-shaped master bedroom with en-suite, bedroom, bathroom, utility, hall, open kitchen, dining and living room with a fireplace, recessed balcony with a sliding door |
| C | Central hall; master bedroom with walk-in wardrobe and en-suite, bedroom 2 with closet, bedroom 3 with wardrobe, bathroom, laundry with its own outside door, storage, coat closet, open kitchen, dining and living room, covered porch |
| All | Walls cut at 2.6 m with a dark top (the poche of a floor plan), doors standing open with their drawn swings, timber windows and glass as on the building, oak floors, tiled bathrooms, furniture in every room |

**Furnishing and colours (a suggested scheme, not part of the drawings).** The palette comes from
the finished building (travertine, warm timber, terracotta roof tiles, bougainvillea) and its
setting (sea, olive and lemon trees, lavender, Vietri majolica). Walls stay white; colour comes
from one painted wall behind each bed, the kitchen fronts and splashbacks, the bathroom tiles and
the textiles. Kitchens, sanitaryware, laundry machines and the furniture the drawings show are
where the drawings put them; the rest is laid out to keep 0.8–1 m walkways and the door swings clear.

| Type | Scheme |
| --- | --- |
| A "Limone" | Sage kitchen, travertine tops; terracotta and clay textiles; Positano-blue wall behind the bed; blue zellige shower and majolica floor; lemon and olive trees, lavender and a blue bistro set on the balcony |
| B "Mare" | Cream kitchen, sea-blue zellige splashback; corner sofa facing the fireplace, TV over the mantel; sage wall and olive bed in the master bedroom, clay-pink wall in the second; sage zellige en-suite, blue zellige and majolica bathroom; lounge chairs and stone planters on the balcony |
| C "Uliva" | Sea-blue kitchen with marble tops and a bar end; sand, blue and sage walls in the three bedrooms; terracotta zellige and majolica en-suite, blue zellige bathroom; lounge chairs, bougainvillea and a topiary on the porch |

`Apartment renders/` has the room views and room-tour videos below. The stills of every type (3D
view, plan, two close-ups and the balcony or porch view) were removed on 2026-11-30;
`npm run render:stills` renders them again.

**Room views.** `Apartment renders/Room views/` has one photographic view of each room, at eye
level (1.6 m) from the doorway, path traced on the GPU with `three-gpu-pathtracer`: sun and sky
light through the windows with bounced light, ceiling downlights in rooms with little daylight,
and a guided denoiser (`scripts/renders/denoise.ts`). For these renders the models get a ceiling,
real glass, rounded furniture edges, leaf-built foliage, garments on hangers, panelled cupboard
doors and photographer's door positions (the `detail` option of `buildApartment`); the website is
unchanged. Cameras are in `scripts/renders/rooms.js`; `npm run render:rooms` re-renders them all
in headless Chrome (about 9 minutes per image on an Apple M4).

**Inferred, not drawn:** exterior wall thickness (0.25 m, thickened outwards so room sizes stay
as drawn), all heights (slab, 2.6 m cut, doors 2.1 m, sills), finishes (Plan 5's bedroom carpet is
shown as oak), the fireplace surround and mantel (B), the direction of Type A's staircase (taken to
go down from the entrance landing to the floor below). Each layout lists them in its `evidence`.

**Code.** `lib/apartment/spec.ts` holds the shared heights and the `Layout` format: walls with
their openings (doors with swing and hinge side, windows, glazed doors, plain holes), slabs, floor
finishes, balconies, outdoor pads, cupboard fronts, wall finishes (paint and tiles on a named
wall face, its openings cut out), furniture and layout-specific extras.
`lib/apartment/layouts/` has one file per type, each with its `FURNITURE` list;
`lib/apartment/furniture.ts` builds the pieces (beds, sofas, kitchens, sanitaryware, appliances,
rugs, plants …) from rounded boxes and turned profiles, placed with `fit(x0, x1, z0, z1, face)` in
plan metres; `apartment.ts` turns a layout into the model. The majolica and zellige textures are
in `lib/building/textures.ts`, the furnishing materials in `lib/apartment/palette.ts`.
Type A's stairwell goes below the ground, so it is drawn with depth-faded surfaces and an invisible
ground mask that shows it only through its opening; framing and shadows leave it out.

**Controls.** As the building, except that the camera stays at least 12° above the horizon
(lower, the walls hide the plan), keeps 0.35 m clear of the walls and may pass over them, since
there is no roof. Presets: `start`, `plan` (from straight above), `left`, `right`, `rear`; a type
can open from its own view (`view` in `data.js`). Labels are HTML elements pinned to model points
and hidden while a wall is in front of them. When the plan is small on screen they show names only
and rooms marked `minor` hide until you zoom in.

**Measured** (Apple M4 MacBook, Chrome): furnished, the models have about 60 meshes (one per
material and section) and 38k (A), 41k (B) and 65k (C) triangles, of which furniture is about
85 %, generated in 55–90 ms. Before furnishing, type B had 28 draw calls and ≈ 5.8k triangles and
all types held a steady 16.7 ms frame while the camera moved; frame times have not been re-measured.

## Website (`website/`)

A static, framework-free homepage for **RB Residences** that uses the viewer above. Open
`website/index.html` directly, or serve the folder with range requests (Safari needs them
for video):

```bash
npm run dev                  # homepage on http://localhost:3000 (npm start does the same)
npm run build:viewer         # rebuilds dist/viewer.js and copies it to website/js/viewer.js
```

| Path | Purpose |
| --- | --- |
| `website/js/data.js` | Everything that changes: brand, contact details, form endpoint, residences and their outlines, 3D camera settings, the floor plan's rooms |
| `website/js/common.js` | Shared by both pages (`window.RB`): helpers, data binding, header, residence cards, enquiry form |
| `website/js/main.js` | Homepage: splash, hero video, building reveal, residence picker |
| `website/residence.html`, `website/js/residence.js` | Residence page (`residence.html?id=1.01`): details and call to action, 3D floor plan, rooms, position in the building, more residences, enquiry form |
| `website/js/viewer.js` | Bundled viewer (IIFE, global `BuildingViewer`, Three.js included, both models); one file, so it is cached across pages |
| `website/css/styles.css` | Design tokens at the top, then the sections in page order; residence page last |
| `lib/viewer/embed.ts` | `mountViewer(container, options)` → `{ canvas, setInteractive, reset, setView, orbitBy, zoomBy, setLabels, dispose }` |

**Residence page.** Every balcony on the homepage picker and every card links to
`residence.html?id=<id>`. The page shows that residence's data from `data.js` beside the 3D floor
plan of its type, lists the type's rooms and names the residences that share it. Plans are marked
indicative. An id that is missing or unknown shows "Choose a residence" with the available homes. A
plain mouse wheel over the plan scrolls the page and shows "Hold ⌘ / Ctrl and scroll to zoom";
pinch, Ctrl/⌘ + wheel, the + / − buttons and the keyboard zoom.

**Hosting.** The page needs the `?id=` query string. `npm run dev` therefore serves the site with
`cleanUrls` off: serve-handler's clean-URL redirect (`/residence.html?id=1.01` → `/residence`)
drops the query. Whatever host is used must not redirect away the query string either. The dev
server also sends `Cache-Control: no-cache`, so a rebuilt `viewer.js` or an edited stylesheet
shows on a normal reload.

The residence outlines and `viewer.view / fitMargin / viewShift` are measured against
`assets/img/building-*.webp` (from `Building/Construction phases/09 - Finished villa 16x9 (crop).png`).
Replace the picture and both must be measured again.

Media were made with ffmpeg from `reference/hero-video compressed.mp4` (193 frames): a
forward-then-backward loop (frames 0–192, then 191–1; 384 frames, 15.95 s), 1600×900 for
landscape and a 1080² crop at x = 57 scaled to 720² for portrait (it keeps the whole building),
plus WebP posters from the last frame.
