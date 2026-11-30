// Pre-renders the procedural textures listed in BAKED (lib/building/bakedTextures.ts) to WebP files in
// website/assets/textures/, so the website downloads them instead of generating them in the
// page (lib/building/bakedTextures.ts). Run `npm run bake:textures` after changing a texture.
//
// The generators need a 2D canvas, so they run in headless Chrome (set CHROME to its path if it
// is not in the usual place). Files are stored upside down; the viewer uploads them unflipped.
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = resolve(root, "website/assets/textures");

const chrome = [
  process.env.CHROME,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].find((p) => p && existsSync(p));
if (!chrome) {
  console.error("Chrome not found. Set CHROME=/path/to/chrome and run again.");
  process.exit(1);
}

// Browser side: run every generator, flip each canvas vertically, hand the PNGs back in the DOM.
const entry = `
import { GENERATORS } from ${JSON.stringify(resolve(root, "lib/building/materials.ts"))};
import { BAKED } from ${JSON.stringify(resolve(root, "lib/building/bakedTextures.ts"))};
const flipped = (src) => {
  const c = document.createElement("canvas");
  c.width = src.width; c.height = src.height;
  const ctx = c.getContext("2d");
  ctx.translate(0, src.height); ctx.scale(1, -1);
  ctx.drawImage(src, 0, 0);
  return c.toDataURL("image/png");
};
const out = {};
for (const name of BAKED) {
  const pair = GENERATORS[name](1);
  out[name] = { map: flipped(pair.map.image), bump: pair.bump ? flipped(pair.bump.image) : null };
}
const pre = document.createElement("pre");
pre.id = "out";
pre.textContent = JSON.stringify(out);
document.body.appendChild(pre);
`;

const tmp = await mkdtemp(join(tmpdir(), "bake-textures-"));
try {
  await build({
    stdin: { contents: entry, resolveDir: root, loader: "js" },
    outfile: join(tmp, "bake.js"),
    bundle: true,
    format: "iife",
    platform: "browser",
    logLevel: "warning",
  });
  await writeFile(join(tmp, "bake.html"), '<!doctype html><meta charset="utf-8"><body><script src="bake.js"></script>');
  const dom = execFileSync(
    chrome,
    ["--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check", `--user-data-dir=${join(tmp, "profile")}`, "--virtual-time-budget=20000", "--dump-dom", pathToFileURL(join(tmp, "bake.html")).href],
    { maxBuffer: 256 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] },
  ).toString();
  const m = dom.match(/<pre id="out">([\s\S]*?)<\/pre>/);
  if (!m) throw new Error("Chrome did not produce the textures (no #out in the page).");
  const textures = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"));

  await mkdir(outDir, { recursive: true });
  const png = (dataUrl) => Buffer.from(dataUrl.slice(dataUrl.indexOf(",") + 1), "base64");
  let total = 0;
  for (const [name, { map, bump }] of Object.entries(textures)) {
    // colour: lossy at high quality; bump: lossless, since the shader differentiates it and amplifies artefacts
    const files = [[`${name}.webp`, sharp(png(map)).webp({ quality: 90, smartSubsample: true, effort: 6 })]];
    if (bump) files.push([`${name}-bump.webp`, sharp(png(bump)).webp({ lossless: true, effort: 6 })]);
    for (const [file, img] of files) {
      await img.toFile(join(outDir, file));
      const { size } = await stat(join(outDir, file));
      total += size;
      console.log(`  ${file.padEnd(20)} ${(size / 1024).toFixed(0).padStart(4)} KB`);
    }
  }
  console.log(`${Object.keys(textures).length} textures, ${(total / 1024).toFixed(0)} KB -> ${outDir}`);
} finally {
  await rm(tmp, { recursive: true, force: true });
}
