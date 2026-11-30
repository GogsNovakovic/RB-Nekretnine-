# Apartment renders

Stills of the three furnished apartment types, 2400 × 1600 px. They are rendered from the
same 3D models, materials and lighting as the residence pages on the website.

| Type | Residences | Images |
| --- | --- | --- |
| A, one bedroom ("Limone") | G.02, 1.02, 2.02 | 3D floor plan · plan view · living room and kitchen · bedroom and bathroom · view from the balcony |
| B, two bedrooms ("Mare") | G.03, 1.03, 2.03 | 3D floor plan · plan view · living, dining and kitchen · bedrooms and bathrooms · view to the balcony and the sea |
| C, three bedrooms ("Uliva") | G.01, 1.01, 2.01 | 3D floor plan · plan view · kitchen, dining and living · bedrooms and bathrooms · view from the covered porch |

**What is real and what is suggested.**

- **From the floor plans:** the walls, doors, windows and room sizes. Kitchens, bathroom fittings, laundry machines and the furniture the plans draw are where the plans put it.
- **Suggested, not part of the plans:** all other furniture and every colour and finish. The colour scheme takes its palette from the finished building (travertine, warm timber, terracotta roof tiles, bougainvillea) and from the coast (sea blue, olive, lemon, lavender, Vietri majolica tiles).
- **Painted illustrations, not photographs:** the sea, the coastline and the gardens in the balcony and porch views. The direction each balcony faces follows the building pictures: the sea lies to the right of the building. These views show the kind of outlook a residence has, not the exact view from it.

**Re-rendering** (for example after a change to the furniture or a new floor plan):

```bash
npm run render:stills        # then open http://localhost:3123/?run=all in Chrome
```

The images are overwritten in place. Use `?run=A`, `?run=B` or `?run=C` for one type. The camera
for each image is in `scripts/renders/shots.js`.

## Room views

`Room views/` has one photographic view of every room, 2400 × 1600 px: what you see standing in
the doorway at eye level (1.6 m) as you walk in.

| Type | Rooms |
| --- | --- |
| A | kitchen, dining and living room (from the balcony doors) · bedroom · bathroom · walk-in wardrobe |
| B | entrance hall · living room, dining and kitchen · master bedroom · bedroom 2 · en-suite · bathroom |
| C | kitchen, dining and living room (from the front door) · hall · master bedroom · en-suite · walk-in wardrobe · bedroom 2 · bathroom · bedroom 3 · laundry |

**How they are made.** The same models are path traced, so light behaves as in a photograph:
sunlight and sky light come in through the windows and bounce round the room. Rooms without
daylight have their ceiling downlights on, and the bedrooms have them turned low. Each room is
shown at the time of day when the sun comes in through its own windows, because the plans give no
orientation. For these images the models also get a ceiling, clear glass, rounded furniture edges,
foliage made of individual leaves and garments on hangers.

**Taken like a property photographer would:** the camera is level, so walls stay vertical; the
lens is a wide 20 mm equivalent (16 mm in bathrooms and other small rooms); room doors are fully
open and cupboard doors are shut. Where the open door leaf would fill the picture, the
photographer has shut the door behind them: the Type B second bedroom and bathroom, and the
Type C front door. Where a short lobby leads into the room (the Type B master bedroom, Type C
bedroom 3), the camera stands at the end of the lobby, where the room opens up. The Type A
living room is shown from its balcony doors, because its entrance opens onto a 1 m corridor.

**Still illustrative:** furniture, colours and finishes are the suggested scheme described above,
and the sky and sea through the windows are a generic clear day, not the view from the site.

**Re-rendering:**

```bash
npm run render:rooms         # all rooms in headless Chrome, about 9 minutes each on an Apple M4
```

To render some rooms only, or quick small previews, run `npm run render:stills` and open
`http://localhost:3123/rooms.html?run=Type%20B` (or parts of file names, comma-separated), adding
`&scale=0.4&spp=64` for a fast preview. The cameras are in `scripts/renders/rooms.js`.

## Videos

`Videos/` has a 20-second room tour of each type, made from the room views above: `Type A - room
tour.mp4`, `Type B - room tour.mp4` and `Type C - room tour.mp4`. They are MP4 (H.264), 1920 × 1080
at 30 frames per second and about 16 MB each, ready for the website, WhatsApp, Instagram or email.

Each tour opens on its first room with the RB Residences title, the type, and its bedrooms and
bathrooms. Then every room view follows in order, with a slow camera move, a cross-fade and the room
name in the lower left ("02 / 06 · Master bedroom"). It ends on a navy card with the residences of
that type, the RB Nekretnine logo and a note that the images are computer-generated. Living rooms
get the most time, halls, wardrobes and laundries the least. With nine rooms in 20 seconds, the
Type C tour moves fastest.

**Re-making them** after a room view changes, or after a room is added (about 20 seconds per video,
no ffmpeg needed, macOS only):

```bash
npm run render:videos        # all types; or: swift scripts/renders/videos.swift B
```

The rooms come from the file names in `Room views/`. The residences, bedrooms and bathrooms come from
`website/js/data.js`. Timing, camera moves and text are at the top of `scripts/renders/videos.swift`.
