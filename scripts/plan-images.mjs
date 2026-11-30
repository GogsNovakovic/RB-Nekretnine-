// Website copies of the floor-plan pictures shown on the residence page (residence.html?id=…).
//
//   npm run plan:images     "Apartment floor plan/Type A.png", … → website/assets/img/plan-a-1448.webp and plan-a-960.webp, …
//
// Run it again after replacing a picture in "Apartment floor plan/". The page picks the size that fits
// the screen; the file names and the stage colour behind each picture are in website/js/data.js
// (floorPlans.types.X.image).
import { readdirSync, mkdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(root, "Apartment floor plan");
const outDir = join(root, "website/assets/img");
const WIDTHS = [1448, 960];

mkdirSync(outDir, { recursive: true });
const files = readdirSync(srcDir).filter((f) => /^Type [A-Z]\.(png|jpe?g|webp)$/i.test(f)).sort();
if (!files.length) {
  console.error(`No "Type A.png"-style pictures in ${srcDir}`);
  process.exit(1);
}

for (const f of files) {
  const type = f.match(/^Type ([A-Z])/i)[1].toLowerCase();
  const { width, height } = await sharp(join(srcDir, f)).metadata();
  const made = [];
  for (const w of WIDTHS) {
    const out = join(outDir, `plan-${type}-${w}.webp`);
    await sharp(join(srcDir, f))
      .resize({ width: Math.min(w, width), withoutEnlargement: true })
      .webp({ quality: 84, smartSubsample: true, effort: 6 })
      .toFile(out);
    made.push(`${w}w ${(statSync(out).size / 1024).toFixed(0)} KB`);
  }
  console.log(`Type ${type.toUpperCase()}: ${width}×${height} → plan-${type}-*.webp (${made.join(", ")})`);
}
