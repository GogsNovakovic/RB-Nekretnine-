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
