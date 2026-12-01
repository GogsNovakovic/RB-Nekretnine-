# Apartment renders

Pictures and room-tour videos of the three apartment types.

| Type | Residences |
| --- | --- |
| A, one bedroom ("Limone") | G.02, 1.02, 2.02 |
| B, two bedrooms ("Mare") | G.03, 1.03, 2.03 |
| C, three bedrooms ("Uliva") | G.01, 1.01, 2.01 |

The earlier computer-generated stills, room views and videos, and the path tracer that made them,
were removed on 2026-11-30. They are in git history if ever needed: the stills at commit
`db9d672`, the room views, videos and path tracer at `e24945f`.

## Room views

`Room views/` holds one picture per room, JPG or PNG, named by type, order and room:

```
Type A - 1 - Kitchen, dining and living room.jpg
Type A - 2 - Bedroom.png
Type B - 1 - Entrance hall.jpg
```

The number sets the order in the tour video and the text after it becomes the caption. Anything
after ", from " is left out of the caption, so `Living room, from the balcony.jpg` shows as
"Living room".

## Videos

`Videos/` holds a 20-second room tour of each type, made from the room views: `Type A - room
tour.mp4`, `Type B - room tour.mp4` and `Type C - room tour.mp4`. They are MP4 (H.264), 1920 × 1080
at 30 frames per second, ready for the website, WhatsApp, Instagram or email.

Each tour opens on its first room with the RB Residences title, the type, and its bedrooms and
bathrooms. Then every room follows in order, with a slow camera move, a cross-fade and the room
name in the lower left ("02 / 06 · Master bedroom"). It ends on a navy card with the residences of
that type, the RB Nekretnine logo and a note that the images are computer-generated. Living rooms
get the most time, halls, wardrobes and laundries the least.

**Making them** after adding or changing room views (about 20 seconds per video, no ffmpeg needed,
macOS only):

```bash
npm run render:videos        # all types; or: swift scripts/renders/videos.swift B
```

Then refresh the website copies, which the "3D Apartment Tour" button on each residence page shows
(about 5 seconds for all three):

```bash
npm run render:web-videos    # → website/assets/video/tour-a.mp4 and tour-a.jpg, …
```

Those copies have the same picture with a keyframe every 0.2 s instead of every 2 s. The website moves
the video with the visitor's scrolling, and frequent keyframes keep scrolling backwards smooth.

The residences, bedrooms and bathrooms come from `website/js/data.js`. Timing, camera moves and
text are at the top of `scripts/renders/videos.swift`.

Until new room views are added, the website still shows the earlier tour videos.

## Video prompts

`Video prompts/` holds one prompt per type for an AI video generator: a 20-second continuous
camera tour that starts with a drone approach onto the balcony or terrace and ends at the bedroom
window. Each file lists the seven images to attach (the six room views and the bird's-eye plan from
`Apartment floor plan/`), a full prompt and a short one for tools that limit prompt length. The plan
sets the layout and the room views set the look. Where they disagree, the prompt says which wins.
