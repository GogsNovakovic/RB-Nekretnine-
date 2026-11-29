// Still renders of the apartment floor plans, saved to "Apartment renders/".
//
//   npm run render:stills          builds dist/renders.js and serves http://localhost:3123
//   open http://localhost:3123/?run=all in Chrome (or ?run=A, ?run=B, ?run=C)
//
// The page renders every shot in shots.js at full size with the website's models,
// materials and lighting, and POSTs each image back here to be written to disk.
import { build } from "esbuild";
import http from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
const outDir = resolve(root, "Apartment renders");
const bundle = resolve(root, "dist/renders.js");
const port = Number(process.env.PORT) || 3123;

await build({ entryPoints: [join(here, "render.ts")], outfile: bundle, bundle: true, format: "iife", platform: "browser", target: "es2020", logLevel: "warning" });

const FILES = {
  "/": [join(here, "page.html"), "text/html"],
  "/backdrop.js": [join(here, "backdrop.js"), "text/javascript"],
  "/shots.js": [join(here, "shots.js"), "text/javascript"],
  "/renders.js": [bundle, "text/javascript"],
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  try {
    if (req.method === "POST" && url.pathname === "/save") {
      const name = url.searchParams.get("name") ?? "";
      if (!/^[\w .()-]+\.(jpg|png)$/.test(name)) throw new Error(`Bad file name "${name}"`);
      const chunks = [];
      for await (const c of req) chunks.push(c);
      const body = Buffer.concat(chunks).toString();
      await mkdir(outDir, { recursive: true });
      await writeFile(join(outDir, name), Buffer.from(body.slice(body.indexOf(",") + 1), "base64"));
      console.log(`  saved ${name}`);
      res.writeHead(200, { "content-type": "text/plain" }).end(`saved ${name}`);
      return;
    }
    const file = FILES[url.pathname];
    if (!file) throw new Error("Not found");
    res.writeHead(200, { "content-type": file[1], "cache-control": "no-cache" }).end(await readFile(file[0]));
  } catch (err) {
    res.writeHead(404, { "content-type": "text/plain" }).end(String(err.message));
  }
});
server.on("error", (err) => {
  console.error(err.code === "EADDRINUSE" ? `Port ${port} is in use; set PORT=… to use another.` : err);
  process.exit(1);
});
server.listen(port, () => console.log(`\n  Apartment stills: open http://localhost:${port}/?run=all in Chrome\n  Images go to ${outDir}\n`));
