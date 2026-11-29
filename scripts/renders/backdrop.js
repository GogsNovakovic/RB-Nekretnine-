// Painted, illustrative Mediterranean backdrop for the balcony views: sky, headland with a pastel
// hillside town, the bay with sun glitter and boats, garden treetops below.
// The horizon is at o.horizon × h, so it lines up with a level camera (0.5).
(function () {
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const lerp = (a, b, t) => a + (b - a) * t;

  BACKDROPS.sea = async function (ctx, w, h, o) {
    const r = rng(o.seed || 7);
    const H = Math.round(h * (o.horizon ?? 0.5));
    const sunX = (o.sunX ?? 0.62) * w;

    // sky
    let g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#3c76b6");
    g.addColorStop(0.5, "#7eaed8");
    g.addColorStop(0.88, "#cfe0ec");
    g.addColorStop(1, "#eef0ec");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, H + 2);
    // soft clouds
    ctx.save();
    ctx.filter = `blur(${Math.round(w * 0.01)}px)`;
    for (let i = 0; i < 10; i++) {
      const cx = r() * w;
      const cy = lerp(0.12, 0.62, r()) * H;
      const rx = w * lerp(0.05, 0.15, r());
      ctx.fillStyle = `rgba(255,255,255,${lerp(0.25, 0.55, r())})`;
      for (let k = 0; k < 4; k++) {
        ctx.beginPath();
        ctx.ellipse(cx + (r() - 0.5) * rx, cy + (r() - 0.5) * rx * 0.12, rx * lerp(0.4, 0.8, r()), rx * 0.13, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // headlands: [from, to] in fractions of the width, which end is high, height (fraction of H)
    const ridge = (x0, x1, hi, height, rough, seed) => {
      const rr = rng(seed);
      const ph = [rr() * 6, rr() * 6, rr() * 6];
      return (x) => {
        let t = (x - x0) / (x1 - x0);
        if (t < 0 || t > 1) return H;
        const s = hi === "left" ? 1 - t : t;
        const base = Math.pow(Math.sin((Math.PI / 2) * Math.min(1, s * 1.25)), 1.4) * (0.55 + 0.45 * s);
        const n = Math.sin(t * 13 + ph[0]) * 0.05 + Math.sin(t * 37 + ph[1]) * 0.025 + Math.sin(t * 91 + ph[2]) * 0.01;
        return H - height * H * Math.max(0, base + n * rough) * Math.min(1, (1 - t) * 8, t * 8 + (hi === "left" ? 1 : 0));
      };
    };
    const fillRidge = (f, x0, x1, color) => {
      ctx.beginPath();
      ctx.moveTo(x0, H + 1);
      for (let x = x0; x <= x1; x += 3) ctx.lineTo(x, f(x));
      ctx.lineTo(x1, H + 1);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    };
    for (const hd of o.headlands || []) {
      const x0 = hd.from * w;
      const x1 = hd.to * w;
      // far layer, then near layer with the town
      const far = ridge(x0, x1, hd.high, hd.height * 1.05, 1, (o.seed || 7) + 11);
      fillRidge(far, x0, x1, hd.far || "#9fb2bb");
      const nx0 = hd.high === "left" ? x0 : lerp(x0, x1, 0.25);
      const nx1 = hd.high === "left" ? lerp(x0, x1, 0.75) : x1;
      const near = ridge(nx0, nx1, hd.high, hd.height * 0.78, 1.4, (o.seed || 7) + 23);
      fillRidge(near, nx0, nx1, hd.near || "#71876d");
      // vegetation speckle
      for (let i = 0; i < (nx1 - nx0) * 0.6; i++) {
        const x = lerp(nx0, nx1, r());
        const top = near(x);
        const y = lerp(top, H, Math.pow(r(), 0.7));
        ctx.fillStyle = r() < 0.5 ? "rgba(70,95,60,0.55)" : "rgba(120,140,100,0.45)";
        ctx.beginPath();
        ctx.arc(x, y, w * lerp(0.0015, 0.004, r()), 0, Math.PI * 2);
        ctx.fill();
      }
      if (hd.town) {
        const walls = ["#f1e4c8", "#ecd29f", "#f3d9c6", "#f7f2e8", "#e9bf93", "#ddcba6", "#f0e0b0"];
        const n = Math.round((nx1 - nx0) / w * 520 * (hd.town === true ? 1 : hd.town));
        const pts = [];
        for (let i = 0; i < n; i++) {
          const x = lerp(nx0, nx1, Math.pow(r(), hd.high === "left" ? 1.3 : 0.77));
          const top = near(x);
          const y = lerp(top + (H - top) * 0.12, H - H * 0.004, Math.pow(r(), 0.8));
          pts.push([x, y]);
        }
        pts.sort((a, b) => a[1] - b[1]);
        for (const [x, y] of pts) {
          const s = w * lerp(0.004, 0.009, r()) * (0.6 + 0.6 * ((y - H * 0.6) / (H * 0.4)));
          const bw = s * lerp(1, 2.2, r());
          const bh = s * lerp(0.8, 1.5, r());
          ctx.fillStyle = walls[Math.floor(r() * walls.length)];
          ctx.fillRect(x - bw / 2, y - bh, bw, bh);
          ctx.fillStyle = r() < 0.7 ? "#b8643f" : "#c98b5e";
          ctx.fillRect(x - bw / 2 - s * 0.08, y - bh - s * 0.18, bw + s * 0.16, s * 0.2);
          ctx.fillStyle = "rgba(60,50,45,0.55)";
          for (let k = 0; k < Math.floor(bw / (s * 0.5)); k++) ctx.fillRect(x - bw / 2 + s * 0.2 + k * s * 0.5, y - bh * 0.6, s * 0.14, s * 0.2);
        }
        // a bell tower
        const bx = lerp(nx0, nx1, hd.high === "left" ? 0.3 : 0.7);
        const by = lerp(near(bx), H, 0.45);
        const s = w * 0.008;
        ctx.fillStyle = "#efe3c4";
        ctx.fillRect(bx - s, by - s * 5, s * 2, s * 5);
        ctx.fillStyle = "#c28a4c";
        ctx.beginPath();
        ctx.ellipse(bx, by - s * 5, s * 1.1, s * 1.3, 0, Math.PI, 0);
        ctx.fill();
      }
      // haze over the land
      g = ctx.createLinearGradient(0, H - hd.height * H, 0, H);
      g.addColorStop(0, "rgba(214,226,234,0.28)");
      g.addColorStop(1, "rgba(226,234,238,0.5)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(x0, H + 1);
      for (let x = x0; x <= x1; x += 3) ctx.lineTo(x, Math.min(far(x), near(x)));
      ctx.lineTo(x1, H + 1);
      ctx.closePath();
      ctx.fill();
    }

    // sea
    g = ctx.createLinearGradient(0, H, 0, h);
    g.addColorStop(0, "#8fb4c9");
    g.addColorStop(0.035, "#5b93b9");
    g.addColorStop(0.3, "#2f70a0");
    g.addColorStop(1, "#1a4c77");
    ctx.fillStyle = g;
    ctx.fillRect(0, H, w, h - H);
    // ripples, larger towards the viewer
    for (let i = 0; i < 4200; i++) {
      const t = Math.pow(r(), 1.7);
      const y = H + 2 + (h - H) * t;
      const x = r() * w;
      const len = w * (0.003 + 0.035 * t) * lerp(0.4, 1, r());
      const th = 1 + 3.5 * t;
      const light = r() < 0.55;
      ctx.fillStyle = light ? `rgba(200,225,240,${lerp(0.07, 0.2, r())})` : `rgba(12,45,80,${lerp(0.08, 0.2, r())})`;
      ctx.fillRect(x, y, len, th);
    }
    // sun glitter
    for (let i = 0; i < 2600; i++) {
      const t = Math.pow(r(), 1.4);
      const y = H + 2 + (h - H) * t * 0.9;
      const spread = w * (0.03 + 0.22 * t);
      const x = sunX + (r() + r() + r() - 1.5) * spread;
      const len = w * (0.002 + 0.012 * t) * r();
      ctx.fillStyle = `rgba(255,250,232,${lerp(0.25, 0.85, r()) * (1 - t * 0.6)})`;
      ctx.fillRect(x, y, len, 1 + 1.5 * t);
    }
    // boats with wakes
    for (const b of o.boats || []) {
      const y = H + (h - H) * b.d;
      const s = w * (0.004 + 0.03 * b.d);
      const x = b.x * w;
      const dir = b.dir || 1;
      ctx.fillStyle = "rgba(255,255,255,0.55)";
      ctx.beginPath();
      ctx.moveTo(x - dir * s * 0.6, y + s * 0.05);
      ctx.lineTo(x - dir * s * 6, y + s * 0.5);
      ctx.lineTo(x - dir * s * 6, y - s * 0.05);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fbfbf8";
      ctx.beginPath();
      ctx.moveTo(x - s, y - s * 0.25);
      ctx.lineTo(x + s, y - s * 0.25);
      ctx.lineTo(x + dir * s * 0.75, y + s * 0.12);
      ctx.lineTo(x - dir * s * 0.9, y + s * 0.12);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#2b3a4a";
      ctx.fillRect(x - s * 0.9, y - s * 0.02, s * 1.75, s * 0.06);
      if (b.sail) {
        ctx.fillStyle = "#fffdf6";
        ctx.beginPath();
        ctx.moveTo(x, y - s * 0.3);
        ctx.lineTo(x, y - s * 2.6);
        ctx.lineTo(x + dir * s * 1.0, y - s * 0.35);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillStyle = "#e9edf0";
        ctx.fillRect(x - s * 0.4, y - s * 0.55, s * 0.7, s * 0.3);
      }
    }
    // horizon haze
    g = ctx.createLinearGradient(0, H - h * 0.03, 0, H + h * 0.03);
    g.addColorStop(0, "rgba(235,240,240,0)");
    g.addColorStop(0.5, "rgba(235,240,240,0.35)");
    g.addColorStop(1, "rgba(235,240,240,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, H - h * 0.03, w, h * 0.06);

    // garden and rooftops below the balcony
    if (o.garden) {
      const top = h * (1 - o.garden);
      const greens = ["#2f4a2b", "#3d5c35", "#4e6c40", "#5f7b4b", "#6f8a66", "#7f8b66"];
      for (let row = 0; row < 3; row++) {
        const yb = lerp(top, h, row / 3);
        for (let x = -w * 0.05; x < w * 1.05; x += w * lerp(0.025, 0.05, r())) {
          if (o.roofs && r() < 0.18 && row < 2) {
            const rw = w * lerp(0.05, 0.1, r());
            ctx.fillStyle = ["#f1e4c8", "#ecd29f", "#f3d9c6"][Math.floor(r() * 3)];
            ctx.fillRect(x, yb - h * 0.02, rw, h * 0.08);
            ctx.fillStyle = "#b8643f";
            ctx.beginPath();
            ctx.moveTo(x - rw * 0.05, yb - h * 0.02);
            ctx.lineTo(x + rw / 2, yb - h * 0.055);
            ctx.lineTo(x + rw * 1.05, yb - h * 0.02);
            ctx.closePath();
            ctx.fill();
            x += rw;
            continue;
          }
          const rad = w * lerp(0.02, 0.045, r()) * (1 + row * 0.35);
          for (let k = 0; k < 5; k++) {
            ctx.fillStyle = greens[Math.floor(r() * greens.length)];
            ctx.beginPath();
            ctx.ellipse(x + (r() - 0.5) * rad, yb + (r() - 0.3) * rad * 0.5, rad * lerp(0.6, 1, r()), rad * lerp(0.45, 0.75, r()), 0, 0, Math.PI * 2);
            ctx.fill();
          }
          if (o.flowers && r() < 0.3) {
            ctx.fillStyle = r() < 0.7 ? "#b2367a" : "#d75a96";
            for (let k = 0; k < 6; k++) {
              ctx.beginPath();
              ctx.arc(x + (r() - 0.5) * rad * 1.4, yb + (r() - 0.6) * rad * 0.6, rad * 0.16, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }
    }
    // warm late-afternoon grade
    ctx.fillStyle = "rgba(255,214,160,0.06)";
    ctx.fillRect(0, 0, w, h);
  };
})();
