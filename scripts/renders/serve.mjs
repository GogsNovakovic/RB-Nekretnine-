// Still renders of the apartment floor plans, saved to "Apartment renders/".
//
//   npm run render:stills          builds the bundles and serves http://localhost:3123
//   open http://localhost:3123/?run=all in Chrome (or ?run=A, ?run=B, ?run=C)
//
//   npm run render:rooms           path traces the eye-level room views (rooms.js) in
//                                  headless Chrome and exits when they are saved
//
// The pages render with the website's models and materials and POST each image back
// here to be written to disk.
//
// Options: --open <path>   open http://localhost:<port><path> in headless Chrome, exit when the page is done
//          --out <dir>     write images there instead of "Apartment renders/"
import { build } from "esbuild";
import { spawn } from "node:child_process";
import http from "node:http";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
const { values: args } = parseArgs({ options: { open: { type: "string" }, out: { type: "string" } } });
const outDir = resolve(root, args.out ?? "Apartment renders");
/** Subfolders a page may save into (?dir=). */
const DIRS = { "": "", rooms: "Room views" };
const port = Number(process.env.PORT) || 3123;

const bundles = { "renders.js": "render.ts", "interiors.js": "interiors.ts" };
await Promise.all(
  Object.entries(bundles).map(([out, src]) =>
    build({ entryPoints: [join(here, src)], outfile: resolve(root, "dist", out), bundle: true, format: "iife", platform: "browser", target: "es2020", logLevel: "warning" }),
  ),
);

const FILES = {
  "/": [join(here, "page.html"), "text/html"],
  "/rooms.html": [join(here, "rooms.html"), "text/html"],
  "/backdrop.js": [join(here, "backdrop.js"), "text/javascript"],
  "/shots.js": [join(here, "shots.js"), "text/javascript"],
  "/rooms.js": [join(here, "rooms.js"), "text/javascript"],
  "/renders.js": [resolve(root, "dist/renders.js"), "text/javascript"],
  "/interiors.js": [resolve(root, "dist/interiors.js"), "text/javascript"],
};

let chrome = null;
function finish(code = 0) {
  chrome?.kill();
  server.close();
  process.exit(code);
}

const body = async (req) => {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  return Buffer.concat(chunks).toString();
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  try {
    if (req.method === "POST" && url.pathname === "/save") {
      const name = url.searchParams.get("name") ?? "";
      const sub = DIRS[url.searchParams.get("dir") ?? ""];
      if (!/^[\w .,()-]+\.(jpg|png)$/.test(name)) throw new Error(`Bad file name "${name}"`);
      if (sub === undefined) throw new Error("Bad folder");
      const text = await body(req);
      const dir = join(outDir, sub);
      await mkdir(dir, { recursive: true });
      await writeFile(join(dir, name), Buffer.from(text.slice(text.indexOf(",") + 1), "base64"));
      console.log(`  saved ${join(sub, name)}`);
      res.writeHead(200, { "content-type": "text/plain" }).end(`saved ${name}`);
      return;
    }
    if (req.method === "POST" && url.pathname === "/log") {
      console.log(await body(req));
      res.writeHead(204).end();
      return;
    }
    if (req.method === "POST" && url.pathname === "/done") {
      res.writeHead(204).end();
      if (args.open) setTimeout(() => finish(0), 200);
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

/** Headless Chrome on the real GPU (Metal through ANGLE on macOS). */
function openHeadless(path) {
  const candidates = [
    process.env.CHROME,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].filter(Boolean);
  const bin = candidates.find((p) => existsSync(p));
  if (!bin) {
    console.error("Chrome not found; set CHROME=/path/to/chrome, or open the page yourself.");
    finish(1);
  }
  const flags = [
    "--headless=new",
    "--ignore-gpu-blocklist",
    "--disable-background-timer-throttling",
    "--disable-renderer-backgrounding",
    "--disable-gpu-watchdog",
    `--user-data-dir=${join(tmpdir(), "rb-renders-chrome")}`,
  ];
  if (process.platform === "darwin") flags.push("--use-angle=metal");
  chrome = spawn(bin, [...flags, `http://localhost:${port}${path}`], { stdio: "ignore" });
  chrome.on("exit", (code) => {
    if (chrome) console.log(`Chrome exited (${code}).`);
  });
}

server.listen(port, () => {
  if (args.open) {
    console.log(`\n  Rendering http://localhost:${port}${args.open} in headless Chrome\n  Images go to ${outDir}\n`);
    openHeadless(args.open);
  } else {
    console.log(`\n  Apartment stills: open http://localhost:${port}/?run=all in Chrome`);
    console.log(`  Room views:       open http://localhost:${port}/rooms.html?run=all\n  Images go to ${outDir}\n`);
  }
});
