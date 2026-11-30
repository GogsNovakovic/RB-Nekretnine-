import * as THREE from "three";
import { mulberry32 } from "./geom";
import type { TextureName } from "./palette";

/**
 * Procedural, tileable canvas textures. UVs on the generated geometry are in
 * metres, so each texture declares the real-world size (m) of one tile and
 * `repeat` is set to 1 / size.
 */

export interface TexturePair {
  map: THREE.Texture;
  bump?: THREE.Texture;
  size: number;
}

/** Real-world size (m) of one tile of each texture, [along u, along v]. Shared by the generators and the pre-rendered files (bakedTextures.ts). */
export const TILE: Record<TextureName, readonly [number, number]> = {
  stucco: [2, 2],
  siding: [2.56, 2.56],
  plinth: [1.6, 0.66],
  paving: [1.6, 1.6],
  oak: [2.88, 1.44],
  tiles: [1.2, 1.2],
  majolica: [0.8, 0.8],
  zellige: [0.8, 0.8],
};

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  // the generators read their pixels back (getImageData): a CPU canvas avoids a slow GPU readback
  const ctx = c.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("2D canvas not available");
  return [c, ctx];
}

/** A colour + bump texture pair, tiling at the texture's real-world size. Sources are canvases or decoded images. */
export function texturePair(name: TextureName, map: TexImageSource, bump: TexImageSource | null, aniso: number, flipY = true): TexturePair {
  const [u, v] = TILE[name];
  const make = (img: TexImageSource, color: boolean) => {
    const t = new THREE.Texture(img as THREE.Texture["image"]);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(1 / u, 1 / v);
    t.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    t.anisotropy = aniso;
    t.flipY = flipY;
    t.needsUpdate = true;
    return t;
  };
  return { map: make(map, true), bump: bump ? make(bump, false) : undefined, size: u };
}

/** Tileable value noise in [0,1] with `cells` lattice cells across (and `cellsY` down) the tile. */
function valueNoise(size: number, cells: number, rand: () => number, cellsY = cells): Float32Array {
  return valueNoiseRect(size, size, cells, cellsY, rand);
}

/** As valueNoise, for a w × h tile. */
function valueNoiseRect(w: number, h: number, cells: number, cellsY: number, rand: () => number): Float32Array {
  const grid = Array.from({ length: cells * cellsY }, () => rand());
  const out = new Float32Array(w * h);
  const s = (t: number) => t * t * (3 - 2 * t);
  for (let y = 0; y < h; y++) {
    const gy = (y / h) * cellsY;
    const y0 = Math.floor(gy);
    const fy = s(gy - y0);
    for (let x = 0; x < w; x++) {
      const gx = (x / w) * cells;
      const x0 = Math.floor(gx);
      const fx = s(gx - x0);
      const g = (i: number, j: number) => grid[((j % cellsY) * cells + (i % cells)) | 0];
      const a = g(x0, y0) + (g(x0 + 1, y0) - g(x0, y0)) * fx;
      const b = g(x0, y0 + 1) + (g(x0 + 1, y0 + 1) - g(x0, y0 + 1)) * fx;
      out[y * w + x] = a + (b - a) * fy;
    }
  }
  return out;
}

/** Fine render/stucco: near-white albedo variation + grain bump. Tint via material colour. */
export function stuccoTexture(aniso: number): TexturePair {
  const N = 512;
  const rand = mulberry32(11);
  const big = valueNoise(N, 6, rand);
  const mid = valueNoise(N, 24, rand);
  const [c, ctx] = makeCanvas(N, N);
  const [cb, ctxb] = makeCanvas(N, N);
  const img = ctx.createImageData(N, N);
  const bimg = ctxb.createImageData(N, N);
  for (let i = 0; i < N * N; i++) {
    const grain = rand();
    const v = 236 + (big[i] - 0.5) * 10 + (mid[i] - 0.5) * 8 + (grain - 0.5) * 10;
    img.data[i * 4] = v;
    img.data[i * 4 + 1] = v;
    img.data[i * 4 + 2] = v - 1;
    img.data[i * 4 + 3] = 255;
    const b = 128 + (grain - 0.5) * 150 + (mid[i] - 0.5) * 60;
    bimg.data[i * 4] = bimg.data[i * 4 + 1] = bimg.data[i * 4 + 2] = b;
    bimg.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  ctxb.putImageData(bimg, 0, 0);
  return texturePair("stucco", c, cb, aniso);
}

/**
 * Horizontal timber cladding: 0.16 m boards with per-board tone, grain streaks,
 * butt joints and shadowed grooves. One tile = 2.56 m × 2.56 m (16 boards).
 */
export function sidingTexture(aniso: number): TexturePair {
  const N = 512;
  const boards = 16;
  const bh = N / boards;
  const rand = mulberry32(23);
  // Grain runs along the boards: noise stretched ~20:1 horizontally.
  const fine = valueNoise(N, 6, rand, 128);
  const coarse = valueNoise(N, 3, rand, 24);
  const [c, ctx] = makeCanvas(N, N);
  const [cb, ctxb] = makeCanvas(N, N);
  const img = ctx.createImageData(N, N);
  const bimg = ctxb.createImageData(N, N);
  // Boards are long (one butt joint every few metres), with gentle board-to-board tone.
  const rows = Array.from({ length: boards }, () => ({
    tone: (rand() - 0.5) * 8,
    warm: (rand() - 0.5) * 6,
    phase: Math.floor(rand() * N),
    joints: rand() < 0.2 ? [Math.floor(rand() * N)] : [],
  }));
  for (let y = 0; y < N; y++) {
    const row = rows[Math.floor(y / bh)];
    const inBoard = (y % bh) / bh; // 0 = top of board, 1 = bottom edge
    for (let x = 0; x < N; x++) {
      const i = y * N + x;
      const gx = (x + row.phase) % N;
      const g = fine[y * N + gx] * 0.6 + coarse[y * N + gx] * 0.4;
      const streak = coarse[((y + 7) % N) * N + gx];
      let r = 142 + row.tone + (g - 0.5) * 18 + streak * 6 + row.warm;
      let gg = 119 + row.tone * 0.85 + (g - 0.5) * 15 + streak * 5;
      let b = 105 + row.tone * 0.8 + (g - 0.5) * 12 + streak * 4 - row.warm * 0.5;
      let h = 150 - inBoard * 40 + (g - 0.5) * 20;
      // groove: dark shadow line at the bottom of each board, highlight at the top
      if (inBoard > 0.92) {
        r *= 0.58;
        gg *= 0.58;
        b *= 0.58;
        h = 20;
      } else if (inBoard < 0.06) {
        r *= 1.08;
        gg *= 1.08;
        b *= 1.08;
        h = 200;
      }
      if (row.joints.some((j) => Math.abs(x - j) < 1)) {
        r *= 0.72;
        gg *= 0.72;
        b *= 0.72;
        h = 60;
      }
      img.data[i * 4] = r;
      img.data[i * 4 + 1] = gg;
      img.data[i * 4 + 2] = b;
      img.data[i * 4 + 3] = 255;
      bimg.data[i * 4] = bimg.data[i * 4 + 1] = bimg.data[i * 4 + 2] = h;
      bimg.data[i * 4 + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  ctxb.putImageData(bimg, 0, 0);
  return texturePair("siding", c, cb, aniso);
}

/** Grey split-stone plinth: courses 0.11 m high, units 0.3–0.5 m long. Tile 1.6 × 0.66 m. */
export function plinthTexture(aniso: number): TexturePair {
  const Wp = 512;
  const Hp = 212;
  const rand = mulberry32(5);
  const [c, ctx] = makeCanvas(Wp, Hp);
  const [cb, ctxb] = makeCanvas(Wp, Hp);
  ctx.fillStyle = "#5d5f60";
  ctx.fillRect(0, 0, Wp, Hp);
  ctxb.fillStyle = "#202020";
  ctxb.fillRect(0, 0, Wp, Hp);
  const courses = 6;
  const ch = Hp / courses;
  for (let k = 0; k < courses; k++) {
    let x = -rand() * 120;
    while (x < Wp) {
      const len = 90 + rand() * 70;
      const t = 118 + rand() * 34;
      ctx.fillStyle = `rgb(${t},${t + 1},${t + 2})`;
      const y = k * ch + 2;
      for (const dx of [0, -Wp, Wp]) {
        ctx.fillRect(x + dx + 2, y, len - 4, ch - 4);
        ctxb.fillStyle = `rgb(${150 + rand() * 60},${150},${150})`;
        ctxb.fillRect(x + dx + 2, y, len - 4, ch - 4);
      }
      x += len;
    }
  }
  // speckle
  const img = ctx.getImageData(0, 0, Wp, Hp);
  for (let i = 0; i < Wp * Hp; i++) {
    const n = (rand() - 0.5) * 18;
    img.data[i * 4] += n;
    img.data[i * 4 + 1] += n;
    img.data[i * 4 + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
  return texturePair("plinth", c, cb, aniso);
}

/** Light grey concrete pavers 0.2 × 0.1 m in a herringbone-like stretcher bond. Tile 1.6 m. */
export function pavingTexture(aniso: number): TexturePair {
  const N = 512;
  const rand = mulberry32(9);
  const [c, ctx] = makeCanvas(N, N);
  const [cb, ctxb] = makeCanvas(N, N);
  ctx.fillStyle = "#6f6d6a";
  ctx.fillRect(0, 0, N, N);
  ctxb.fillStyle = "#303030";
  ctxb.fillRect(0, 0, N, N);
  const u = N / 8; // 0.2 m
  for (let by = 0; by < 8; by++) {
    for (let bx = 0; bx < 8; bx++) {
      const vertical = (bx + by) % 2 === 0;
      for (let k = 0; k < 2; k++) {
        const t = 150 + rand() * 28;
        ctx.fillStyle = `rgb(${t + 2},${t + 1},${t})`;
        ctxb.fillStyle = `rgb(${170 + rand() * 50},0,0)`;
        const [x, y, w, h] = vertical ? [bx * u + (k * u) / 2, by * u, u / 2, u] : [bx * u, by * u + (k * u) / 2, u, u / 2];
        ctx.fillRect(x + 1.5, y + 1.5, w - 3, h - 3);
        ctxb.fillRect(x + 1.5, y + 1.5, w - 3, h - 3);
      }
    }
  }
  const img = ctx.getImageData(0, 0, N, N);
  for (let i = 0; i < N * N; i++) {
    const n = (rand() - 0.5) * 14;
    img.data[i * 4] += n;
    img.data[i * 4 + 1] += n;
    img.data[i * 4 + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
  return texturePair("paving", c, cb, aniso);
}

/**
 * Light oak floorboards for the apartment: 0.18 m boards running along u, random
 * lengths with staggered butt joints, per-board tone, long grain streaks and fine
 * dark seams. One tile = 2.88 m along the boards × 1.44 m across (8 boards).
 */
export function oakTexture(aniso: number): TexturePair {
  const Wp = 1024;
  const Hp = 512;
  const boards = 8;
  const bh = Hp / boards;
  const rand = mulberry32(31);
  const fine = valueNoiseRect(Wp, Hp, 12, 160, rand);
  const coarse = valueNoiseRect(Wp, Hp, 5, 32, rand);
  const [c, ctx] = makeCanvas(Wp, Hp);
  const [cb, ctxb] = makeCanvas(Wp, Hp);
  const img = ctx.createImageData(Wp, Hp);
  const bimg = ctxb.createImageData(Wp, Hp);
  // Boards 0.9–2.2 m long; joints wrap so the tile repeats seamlessly.
  // Joints are cyclic: pixels before the first joint belong to the board that starts at the last one.
  const rows = Array.from({ length: boards }, () => {
    const start = rand() * Wp;
    const raw = [start];
    for (let x = start + Wp * (0.31 + rand() * 0.45); x < start + Wp * 0.69; x += Wp * (0.31 + rand() * 0.45)) raw.push(x);
    const joints = raw.map((x) => Math.floor(x) % Wp).sort((a, b) => a - b);
    return { joints, tones: joints.map(() => (rand() - 0.5) * 14), warm: joints.map(() => (rand() - 0.5) * 6), phase: Math.floor(rand() * Wp) };
  });
  for (let y = 0; y < Hp; y++) {
    const row = rows[Math.floor(y / bh)];
    const inBoard = (y % bh) / bh;
    for (let x = 0; x < Wp; x++) {
      const i = y * Wp + x;
      // which board along the row (between joints) this pixel belongs to
      let k = row.joints.length - 1;
      for (let j = 0; j < row.joints.length; j++) if (x >= row.joints[j]) k = j;
      const gx = (x + row.phase) % Wp;
      const g = fine[y * Wp + gx] * 0.65 + coarse[y * Wp + gx] * 0.35;
      const tone = row.tones[k];
      const warm = row.warm[k];
      let r = 190 + tone + (g - 0.5) * 22 + warm;
      let gg = 166 + tone * 0.92 + (g - 0.5) * 19;
      let b = 136 + tone * 0.85 + (g - 0.5) * 15 - warm * 0.5;
      let h = 150 + (g - 0.5) * 30;
      const seam = inBoard < 0.03 || row.joints.some((j) => Math.abs(x - j) < 1);
      if (seam) {
        r *= 0.7;
        gg *= 0.68;
        b *= 0.66;
        h = 40;
      }
      img.data[i * 4] = r;
      img.data[i * 4 + 1] = gg;
      img.data[i * 4 + 2] = b;
      img.data[i * 4 + 3] = 255;
      bimg.data[i * 4] = bimg.data[i * 4 + 1] = bimg.data[i * 4 + 2] = h;
      bimg.data[i * 4 + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  ctxb.putImageData(bimg, 0, 0);
  return texturePair("oak", c, cb, aniso);
}

/** Large-format porcelain floor tiles, 0.6 × 0.6 m, warm light grey with soft clouding and 3 mm grout. Tile 1.2 m. */
export function tileTexture(aniso: number): TexturePair {
  const N = 512;
  const rand = mulberry32(47);
  const cloud = valueNoise(N, 10, rand);
  const [c, ctx] = makeCanvas(N, N);
  const [cb, ctxb] = makeCanvas(N, N);
  const img = ctx.createImageData(N, N);
  const bimg = ctxb.createImageData(N, N);
  const per = N / 2;
  const tones = Array.from({ length: 4 }, () => (rand() - 0.5) * 8);
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const i = y * N + x;
      const tx = x % per;
      const ty = y % per;
      const grout = tx < 1.5 || ty < 1.5 || tx > per - 1.5 || ty > per - 1.5;
      const t = tones[(Math.floor(y / per) * 2 + Math.floor(x / per)) % 4];
      const v = grout ? 168 : 222 + t + (cloud[i] - 0.5) * 12 + (rand() - 0.5) * 3;
      img.data[i * 4] = v;
      img.data[i * 4 + 1] = v - 2;
      img.data[i * 4 + 2] = v - 6;
      img.data[i * 4 + 3] = 255;
      bimg.data[i * 4] = bimg.data[i * 4 + 1] = bimg.data[i * 4 + 2] = grout ? 30 : 170;
      bimg.data[i * 4 + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  ctxb.putImageData(bimg, 0, 0);
  return texturePair("tiles", c, cb, aniso);
}

/**
 * Hand-painted majolica floor tiles in the Vietri manner of the Amalfi coast: 0.2 m
 * tiles on a warm white glaze, cobalt rings with yellow centres where four tiles meet,
 * a cobalt four-petal flower with green leaves in the middle of each tile, light grout.
 * Full colour (use a white material). Tile 0.8 m (4 × 4 tiles).
 */
export function majolicaTexture(aniso: number): TexturePair {
  const N = 512;
  const n = 4;
  const T = N / n;
  const rand = mulberry32(53);
  const [c, ctx] = makeCanvas(N, N);
  const [cb, ctxb] = makeCanvas(N, N);
  const cobalt = "#2c5592";
  const yellow = "#e3b13d";
  const green = "#4f8458";
  // glaze, a little uneven from tile to tile
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const t = 236 + (rand() - 0.5) * 8;
      ctx.fillStyle = `rgb(${t + 6},${t},${t - 14})`;
      ctx.fillRect(i * T, j * T, T, T);
    }
  }
  const circle = (x: number, y: number, r: number, fill: string) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  };
  const ellipse = (x: number, y: number, rx: number, ry: number, rot: number, fill: string) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  };
  // rings where four tiles meet (drawn on every lattice point, so the tile wraps)
  for (let j = 0; j <= n; j++) {
    for (let i = 0; i <= n; i++) {
      circle(i * T, j * T, T * 0.3, cobalt);
      circle(i * T, j * T, T * 0.21, yellow);
      circle(i * T, j * T, T * 0.07, cobalt);
    }
  }
  // flower in the middle of each tile: cobalt petals on the diagonals, green leaves on the axes
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const x = i * T + T / 2;
      const y = j * T + T / 2;
      for (let k = 0; k < 4; k++) {
        const a = Math.PI / 4 + (k * Math.PI) / 2;
        ellipse(x + Math.cos(a) * T * 0.15, y + Math.sin(a) * T * 0.15, T * 0.14, T * 0.065, a, cobalt);
        const b = (k * Math.PI) / 2;
        ellipse(x + Math.cos(b) * T * 0.2, y + Math.sin(b) * T * 0.2, T * 0.085, T * 0.035, b, green);
      }
      circle(x, y, T * 0.075, yellow);
      circle(x, y, T * 0.03, cobalt);
    }
  }
  // hand-painted look: speckle; grout lines
  const img = ctx.getImageData(0, 0, N, N);
  for (let i = 0; i < N * N; i++) {
    const v = (rand() - 0.5) * 10;
    img.data[i * 4] += v;
    img.data[i * 4 + 1] += v;
    img.data[i * 4 + 2] += v;
  }
  ctx.putImageData(img, 0, 0);
  ctx.fillStyle = "#cdc6b8";
  ctxb.fillStyle = "#b4b4b4";
  ctxb.fillRect(0, 0, N, N);
  for (let k = 0; k < n; k++) {
    ctx.fillRect(k * T - 1, 0, 2, N);
    ctx.fillRect(0, k * T - 1, N, 2);
  }
  ctx.fillRect(N - 1, 0, 1, N);
  ctx.fillRect(0, N - 1, N, 1);
  ctxb.fillStyle = "#1e1e1e";
  for (let k = 0; k <= n; k++) {
    ctxb.fillRect(k * T - 1.5, 0, 3, N);
    ctxb.fillRect(0, k * T - 1.5, N, 3);
  }
  return texturePair("majolica", c, cb, aniso);
}

/**
 * Hand-glazed zellige wall tiles, 0.1 × 0.1 m: every tile a slightly different tone
 * with glaze pooled towards one edge, narrow light grout. Near-white albedo, tinted by
 * the material colour (white, sea blue, sage, clay). Tile 0.8 m (8 × 8 tiles).
 */
export function zelligeTexture(aniso: number): TexturePair {
  const N = 512;
  const n = 8;
  const T = N / n;
  const rand = mulberry32(61);
  const [c, ctx] = makeCanvas(N, N);
  const [cb, ctxb] = makeCanvas(N, N);
  ctx.fillStyle = "#cfcac2";
  ctx.fillRect(0, 0, N, N);
  ctxb.fillStyle = "#202020";
  ctxb.fillRect(0, 0, N, N);
  const g = 1.5;
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const t = Math.min(255, 214 + rand() * 36);
      const lo = Math.max(0, t - 18 - rand() * 14);
      const a = rand() * Math.PI * 2;
      const x = i * T;
      const y = j * T;
      const gr = ctx.createLinearGradient(x + T / 2 - (Math.cos(a) * T) / 2, y + T / 2 - (Math.sin(a) * T) / 2, x + T / 2 + (Math.cos(a) * T) / 2, y + T / 2 + (Math.sin(a) * T) / 2);
      gr.addColorStop(0, `rgb(${t},${t},${t})`);
      gr.addColorStop(1, `rgb(${lo},${lo},${lo})`);
      ctx.fillStyle = gr;
      ctx.fillRect(x + g, y + g, T - 2 * g, T - 2 * g);
      const b = 150 + rand() * 60;
      ctxb.fillStyle = `rgb(${b},${b},${b})`;
      ctxb.fillRect(x + g, y + g, T - 2 * g, T - 2 * g);
    }
  }
  const img = ctx.getImageData(0, 0, N, N);
  for (let i = 0; i < N * N; i++) {
    const v = (rand() - 0.5) * 6;
    img.data[i * 4] += v;
    img.data[i * 4 + 1] += v;
    img.data[i * 4 + 2] += v;
  }
  ctx.putImageData(img, 0, 0);
  return texturePair("zellige", c, cb, aniso);
}

/** Return a clone of a tiling texture with a different real-world tile size. */
export function rescaled(t: THREE.Texture, size: number, sizeV = size): THREE.Texture {
  const c = t.clone();
  c.repeat.set(1 / size, 1 / sizeV);
  c.needsUpdate = true;
  return c;
}
