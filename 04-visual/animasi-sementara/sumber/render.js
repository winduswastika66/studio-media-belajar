/* Render klip animasi sementara → MP4 (H.264, yuv420p, 1280×720, 30 fps, tanpa audio, +faststart).
   Pemakaian (dari folder ini):
     node render.js                 # semua klip
     node render.js V-01 V-03       # klip tertentu
     node render.js --pratinjau V-03 0.5,1.2,2   # simpan PNG bingkai pada detik tertentu (cek pose)
   Bingkai digambar sebagai SVG di Chromium (Playwright) lalu dialirkan ke ffmpeg. Tanpa layanan berkredit. */
"use strict";
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");
const { chromium } = require("playwright");
const { solve, draw, f, clamp } = require("./rig");
const B = require("./latar");
const { S } = require("./adegan");

const FPS = 30;
const OUT = path.resolve(__dirname, "../../../aplikasi/video");
const PRA = process.env.PRATINJAU_DIR || path.resolve(__dirname, "../pratinjau");

function frameSVG(sc, t) {
  const { p, D, G } = sc.pose(t);
  const J = solve(p, D, G);
  const H = D.H;
  const feetLow = Math.max(J.legs.L.heel[1], J.legs.L.toe[1], J.legs.R.heel[1], J.legs.R.toe[1]) + D.sh;
  const h = Math.max(0, G - feetLow);
  const cx = 0.5 * J.hip[0] + 0.25 * (J.legs.L.ank[0] + J.legs.R.ank[0]);
  const op = (sc.sil ? 0.22 : 0.34) * clamp(1 - h / (0.4 * H), 0.3, 1);
  const rx = 0.19 * H * (1 - Math.min(h / H, 0.3));
  let g = B.bayangan(cx, G, rx, op) + draw(J, D, { silhouette: sc.sil });
  if (p.bag === "tangan") { const hd = J.arms.L.hand; g += B.kantong([hd[0], hd[1] + 0.02 * H], 0.075 * H); }
  if (p.sx !== undefined && Math.abs(p.sx - 1) > 1e-3) g = `<g transform="translate(${f(J.hip[0])} 0) scale(${p.sx.toFixed(3)} 1) translate(${f(-J.hip[0])} 0)">${g}</g>`;
  if (sc.diag) {
    const c = sc.diag.jalur(p.hipX);
    g = `<g transform="translate(${f(c[0])} ${f(c[1])}) scale(${c[2].toFixed(4)}) translate(${f(-p.hipX)} ${f(-sc.diag.G)})">${g}</g>`;
  }
  const pose = { p, J };
  const back = sc.back ? sc.back(t, pose) : "", front = sc.front ? sc.front(t, pose) : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720"><defs><filter id="bblur" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="${f(H * 0.014)}"/></filter></defs>` +
    back + g + front + B.tandaSementara() + `</svg>`;
}

async function main() {
  const args = process.argv.slice(2);
  let pratinjau = null;
  if (args[0] === "--pratinjau") { pratinjau = { kode: args[1], ts: args[2].split(",").map(Number) }; }
  const pilih = pratinjau ? [pratinjau.kode] : args.length ? args : S.map((s) => s.kode);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  // latar (sekali)
  const bg = {};
  for (const [k, terang] of [["normal", false], ["terang", true]]) {
    await page.setContent(`<html><body style="margin:0">${B.latarSVG({ terang })}</body></html>`);
    bg[k] = "data:image/png;base64," + (await page.screenshot({ type: "png" })).toString("base64");
  }
  await page.setContent(`<html><body style="margin:0;overflow:hidden;background:#fff"><img id="bg" style="position:absolute;left:0;top:0;width:1280px;height:720px"><div id="fg" style="position:absolute;left:0;top:0;width:1280px;height:720px"></div></body></html>`);
  const setBg = (src) => page.evaluate((s) => { document.getElementById("bg").src = s; return new Promise((r) => { const i = document.getElementById("bg"); if (i.complete) r(); else i.onload = r; }); }, src);
  const setFg = (svg) => page.evaluate((s) => { document.getElementById("fg").innerHTML = s; }, svg);
  const hasil = [];
  for (const kode of pilih) {
    const sc = S.find((s) => s.kode === kode);
    if (!sc) { console.error("tidak dikenal:", kode); continue; }
    await setBg(sc.sil ? bg.terang : bg.normal);
    if (pratinjau) {
      fs.mkdirSync(PRA, { recursive: true });
      for (const t of pratinjau.ts) {
        await setFg(frameSVG(sc, t));
        const fn = path.join(PRA, `${kode}_${t.toFixed(2)}.png`);
        await page.screenshot({ path: fn });
        console.log(fn);
      }
      continue;
    }
    const n = Math.round(sc.dur * FPS);
    const out = path.join(OUT, kode + ".mp4");
    const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
      "-c:v", "libx264", "-preset", "slow", "-tune", "animation", "-crf", process.env.CRF || "24", "-pix_fmt", "yuv420p",
      "-r", String(FPS), "-movflags", "+faststart", "-an", out], { stdio: ["pipe", "inherit", "inherit"] });
    const t0 = Date.now();
    for (let i = 0; i < n; i++) {
      await setFg(frameSVG(sc, i / FPS));
      const buf = await page.screenshot({ type: "jpeg", quality: 93 });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
    }
    ff.stdin.end();
    await new Promise((r, j) => ff.on("close", (c) => (c === 0 ? r() : j(new Error("ffmpeg " + c)))));
    const kb = fs.statSync(out).size / 1024;
    hasil.push({ kode, dur: sc.dur, kb: Math.round(kb) });
    console.log(`${kode}: ${sc.dur} dtk, ${n} bingkai, ${Math.round(kb)} KB, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  }
  await browser.close();
  if (hasil.length) {
    const fj = path.join(__dirname, "hasil-render.json");
    let lama = []; try { lama = JSON.parse(fs.readFileSync(fj, "utf8")); } catch (e) { /* baru */ }
    for (const h of hasil) { const i = lama.findIndex((x) => x.kode === h.kode); if (i >= 0) lama[i] = h; else lama.push(h); }
    lama.sort((a, b) => S.findIndex((s) => s.kode === a.kode) - S.findIndex((s) => s.kode === b.kode));
    fs.writeFileSync(fj, JSON.stringify(lama, null, 1));
  }
}
main().catch((e) => { console.error(e); process.exit(1); });
