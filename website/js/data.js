/*
 * RB Residences: everything on the homepage that is expected to change.
 * main.js renders the page from this object. Edit values here, not in main.js.
 *
 * Residence outlines (`shape`) are polygons in the coordinate space of the building
 * picture (assets/img/building-*.webp) scaled to 1920 x 1080: "x,y x,y ...".
 * They were traced on that picture; if the picture changes, trace them again.
 */
window.SITE_DATA = {
  brand: {
    name: "RB",
    descriptor: "Residences",
    fullName: "RB Residences",
    tagline: "A boutique collection of nine residences above the Mediterranean.",
    developer: "RB Nekretnine",
  },

  contact: {
    gallery: {
      title: "Sales gallery",
      lines: ["Seafront Promenade 1", "Mediterranean coast"],
      hours: "Monday to Saturday, 10:00–18:00, by appointment",
    },
    phone: "+382 00 123 456",
    email: "sales@rbresidences.example",
    social: [
      { label: "Instagram", url: "https://instagram.example/rbresidences" },
      { label: "Facebook", url: "https://facebook.example/rbresidences" },
      { label: "LinkedIn", url: "https://linkedin.example/company/rb-nekretnine" },
    ],
  },

  /* Enquiries are POSTed here as JSON. Leave empty to skip sending (a console warning is logged). */
  formEndpoint: "",

  /* Floor labels shown on the residence card. */
  levels: { 0: "Garden level", 1: "First floor", 2: "Top floor" },

  /* Shown in the picker when the page opens. */
  defaultResidence: "1.01",

  /* The six cards in the availability section, in this order. */
  featured: ["2.01", "2.03", "1.01", "1.03", "2.02", "G.03"],

  /* status: "available" | "reserved" | "sold"; areas in m²; price in euro excluding VAT.
     plan: the floor plan type in floorPlans.types (each stack of residences shares one). */
  residences: [
    { id: "2.01", plan: "C", floor: 2, type: "Penthouse with roof terrace", status: "available", interior: 88, terrace: 46, bedrooms: 3, bathrooms: 2, orientation: "South-west", view: "Open sea, 270°", price: 1390000,
      shape: "570,416 1050,440 1050,456 570,436" },
    { id: "2.02", plan: "A", floor: 2, type: "One-bedroom residence", status: "available", interior: 62, terrace: 9, bedrooms: 1, bathrooms: 1, orientation: "South", view: "Sea and hills", price: 640000,
      shape: "1101,428 1412,441 1416,556 1101,548" },
    { id: "2.03", plan: "B", floor: 2, type: "Two-bedroom residence", status: "available", interior: 68, terrace: 10, bedrooms: 2, bathrooms: 2, orientation: "South-east", view: "Open sea", price: 760000,
      shape: "1420,446 1668,461 1672,566 1420,560" },
    { id: "1.01", plan: "C", floor: 1, type: "Three-bedroom residence", status: "available", interior: 86, terrace: 14, bedrooms: 3, bathrooms: 2, orientation: "South-west", view: "Sea and garden", price: 920000,
      shape: "652,655 1008,659 1012,752 652,750" },
    { id: "1.02", plan: "A", floor: 1, type: "One-bedroom residence", status: "reserved", interior: 62, terrace: 9, bedrooms: 1, bathrooms: 1, orientation: "South", view: "Sea and hills", price: 590000,
      shape: "1101,659 1408,665 1414,770 1101,778" },
    { id: "1.03", plan: "B", floor: 1, type: "Two-bedroom residence", status: "available", interior: 68, terrace: 10, bedrooms: 2, bathrooms: 2, orientation: "South-east", view: "Open sea", price: 710000,
      shape: "1416,666 1678,669 1686,752 1680,764 1416,773" },
    { id: "G.01", plan: "C", floor: 0, type: "Three-bedroom garden residence", status: "reserved", interior: 86, terrace: 52, bedrooms: 3, bathrooms: 2, orientation: "South-west", view: "Private garden", price: 860000,
      shape: "722,806 880,806 882,1038 722,1040" },
    { id: "G.02", plan: "A", floor: 0, type: "One-bedroom garden residence", status: "sold", interior: 62, terrace: 34, bedrooms: 1, bathrooms: 1, orientation: "South", view: "Garden and sea", price: 560000,
      shape: "1136,801 1318,801 1318,1028 1136,1030" },
    { id: "G.03", plan: "B", floor: 0, type: "Two-bedroom garden residence", status: "available", interior: 68, terrace: 38, bedrooms: 2, bathrooms: 2, orientation: "South-east", view: "Garden and sea", price: 680000,
      shape: "1460,796 1572,796 1572,1004 1460,1005" },
  ],

  /* Residence page (residence.html?id=…): the 3D floor plans (js/viewer.js), generated in
     lib/apartment/layouts from the original drawings (git e793c82, "Apartment floor plan/"). There are three layouts,
     one per stack of residences (see `plan` on each residence). Rooms are listed on the page and
     labelled in 3D; `at` is the label position in that layout's plan metres [x, z], measured from
     the inside top-left corner of the drawing: x to the right, z down the drawing. `minor` rooms are
     labelled in 3D only once you zoom in. */
  floorPlans: {
    /* image: the furnished floor-plan picture shown on the stage, from "Apartment floor plan/Type X.png"
       (npm run plan:images makes the web copies); background matches the picture's edges. A type
       without an image shows the interactive 3D model instead (model, view, and the viewer below). */
    /* Opening view ("start", "plan" or { azimuth, elevation }; a type's own `view` wins), share of
       the stage the plan fills and a small upward shift that keeps it clear of the toolbar. */
    viewer: { view: "start", fitMargin: 0.86, viewShift: [0, -0.04] },
    /* "3D Apartment Tour" button on the stage: a room-tour video in a pop-up that moves with the scroll
       wheel or a swipe instead of playing on its own. forward: "up" means scrolling up (wheel away from
       you) walks forward and scrolling down goes back; "down" swaps them. scrollLength: pixels of
       scrolling for the whole tour, so a larger number moves more slowly. The videos are the files in
       "Apartment renders/Videos/" with a keyframe every 0.2 s for smooth scrubbing (npm run render:web-videos).
       The button shows only for a type that has its own `tour` below. */
    tour: { label: "3D Apartment Tour", forward: "up", scrollLength: 3000 },
    note: "Indicative floor plan. The furniture and colours show one suggested way to furnish it, and room sizes and finishes can vary between residences of the same type; our sales team will send you the final plan of the residence you are interested in.",
    types: {
      A: {
        name: "Type A",
        summary: "One bedroom with walk-in wardrobe, open kitchen and living room, full-length balcony and a private staircase",
        model: "apartment-one-bed",
        source: "Plan 4",
        image: { src: "assets/img/plan-a-1448.webp", srcset: "assets/img/plan-a-960.webp 960w, assets/img/plan-a-1448.webp 1448w", width: 1448, height: 1086, background: "#222124" },
        tour: { video: "assets/video/tour-a.mp4", poster: "assets/video/tour-a.jpg" },
        view: { azimuth: -24, elevation: 54 }, // from the front-left, so the balcony shows
        rooms: [
          { name: "Kitchen and living room", size: "24.1 m²", at: [1.5, 4.2] },
          { name: "Bedroom", size: "12.2 m²", at: [5.0, 1.3] },
          { name: "Wardrobe", size: "1.20 × 1.53 m", at: [3.75, 4.25], minor: true },
          { name: "Bathroom", size: "1.47 × 2.36 m", at: [5.2, 4.25] },
          { name: "Laundry", size: "1.51 × 0.87 m", at: [3.99, 5.55], minor: true },
          { name: "Staircase", size: "1.00 m wide", at: [6.56, 4.0] },
          { name: "Balcony", size: "0.99 × 7.34 m", at: [-0.65, 3.55] },
        ],
      },
      B: {
        name: "Type B",
        summary: "Two bedrooms and two bathrooms, open kitchen, dining and living room with a fireplace, recessed balcony",
        model: "apartment-two-bed",
        source: "Plans 1–3",
        image: { src: "assets/img/plan-b-1448.webp", srcset: "assets/img/plan-b-960.webp 960w, assets/img/plan-b-1448.webp 1448w", width: 1448, height: 1086, background: "#2a2628" },
        tour: { video: "assets/video/tour-b.mp4", poster: "assets/video/tour-b.jpg" },
        rooms: [
          { name: "Living room", size: "5.37 × 4.57 m", at: [7.9, 6.5] },
          { name: "Dining area", size: "4.33 × 2.21 m", at: [7.7, 3.45] },
          { name: "Kitchen", size: "5.38 × 2.34 m", at: [8.2, 1.2] },
          { name: "Master bedroom", size: "2.70 × 4.69 m", at: [1.36, 1.5] },
          { name: "Bedroom", size: "2.65 × 3.54 m", at: [4.12, 1.78] },
          { name: "En-suite", size: "1.80 × 1.66 m", at: [2.12, 5.6] },
          { name: "Bathroom", size: "2.74 × 1.78 m", at: [2.58, 7.62] },
          { name: "Hall", size: "1.81 × 4.89 m", at: [4.75, 6.3] },
          { name: "Utility", size: "0.85 × 1.87 m", at: [3.54, 5.7], minor: true },
          { name: "Balcony", size: "0.94 × 4.77 m", at: [10.47, 5.2] },
        ],
      },
      C: {
        name: "Type C",
        summary: "Three bedrooms and two bathrooms, master suite with walk-in wardrobe, open kitchen, dining and living room, laundry and a covered porch",
        model: "apartment-three-bed",
        source: "Plan 5",
        image: { src: "assets/img/plan-c-1448.webp", srcset: "assets/img/plan-c-960.webp 960w, assets/img/plan-c-1448.webp 1448w", width: 1448, height: 1086, background: "#1b2231" },
        tour: { video: "assets/video/tour-c.mp4", poster: "assets/video/tour-c.jpg" },
        view: { azimuth: 64, elevation: 50 }, // from the right side: the long plan runs across the stage
        rooms: [
          { name: "Living room", size: "4.67 × 4.14 m", at: [6.2, 10.4] },
          { name: "Kitchen", size: "3.20 × 2.82 m", at: [1.6, 8.9] },
          { name: "Dining area", size: "3.20 × 2.26 m", at: [1.6, 11.4] },
          { name: "Master bedroom", size: "3.20 × 3.51 m", at: [1.6, 1.75] },
          { name: "Wardrobe", size: "1.57 × 1.57 m", at: [0.78, 4.39], minor: true },
          { name: "En-suite", size: "1.52 × 2.64 m", at: [2.43, 4.93] },
          { name: "Bedroom 2", size: "3.43 × 3.20 m", at: [6.27, 1.6] },
          { name: "Closet", size: "1.17 × 2.08 m", at: [3.87, 1.03], minor: true },
          { name: "Bedroom 3", size: "3.05 × 2.74 m", at: [6.62, 6.44] },
          { name: "Bathroom", size: "3.43 × 1.52 m", at: [6.27, 4.06] },
          { name: "Hall", size: "1.16 m wide", at: [3.87, 4.6], minor: true },
          { name: "Laundry", size: "1.57 × 2.03 m", at: [0.78, 6.34] },
          { name: "Storage", size: "1.52 × 1.07 m", at: [2.43, 6.87], minor: true },
          { name: "Covered porch", size: "4.57 × 1.22 m", at: [5.83, 13.5] },
        ],
      },
    },
  },

  /* Size of the coordinate space the shapes are traced in. */
  picture: { width: 1920, height: 1080 },

  /* 3D building viewer (js/viewer.js, loaded after the first scroll). The view, fit and
     shift were measured against the building picture so the model sits under the photo. */
  viewer: {
    script: "js/viewer.js",
    /* Pre-rendered textures for the 3D models (npm run bake:textures), shared with the residence page. */
    textures: "assets/textures/",
    view: { azimuth: 142, elevation: 3, fov: 30 },
    fitMargin: 1.0,
    viewShift: [-0.006, 0.012],
    /* First unlock: a slow turn, stepping back to clear room for the controls. */
    orbit: { degrees: -24, durationMs: 2200, distance: 1.45, distanceShortScreen: 1.7, distancePortrait: 1.12 },
  },
};
