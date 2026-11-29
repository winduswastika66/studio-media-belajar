/* Render versi TAMPAK DEPAN klip tiru di tempat → aplikasi/video/<kode>-depan.mp4
   Sinkron bingkai-per-bingkai dengan versi samping: memakai fungsi pose yang SAMA dari adegan.js
   (bingkai i = detik i/30, jumlah bingkai = durasi × 30), hanya kameranya yang berbeda (rig-depan.js).
   Format sama: H.264 (High), yuv420p, 1280×720, 30 fps, tanpa audio, +faststart, tanda "animasi sementara".
   Pemakaian (dari folder ini):
     node render-depan.js                         # V-01-5, V-02-5, V-04-5
     node render-depan.js V-02-5                  # klip tertentu
     node render-depan.js --pratinjau V-02-5 0.25,16   # PNG bingkai (detik) ke ../pratinjau/ */
"use strict";
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");
const { chromium } = require("playwright");
const { solve, clamp } = require("./rig");
const { solveFront, drawFront } = require("./rig-depan");
const B = require("./latar");
const { S, FB } = require("./adegan");

const FPS = 30;
const KLIP = ["V-01-5", "V-02-5", "V-04-5"];
const XT = 600;            // posisi badan pada tampak samping (adegan.js) = titik nol kedalaman
const CX = 640;            // figur depan di tengah layar
const OUT = path.resolve(__dirname, "../../../aplikasi/video");
const PRA = process.env.PRATINJAU_DIR || path.resolve(__dirname, "../pratinjau");

function frameSVG(sc, t) {
  const { p, D, G } = sc.pose(t);
  const J = solve(p, D, G);
  const F = solveFront(J, D, G, XT, CX, { camY: B.HOR, F: FB * 0.8 });
  const H = D.H;
  const feetLow = Math.max(J.legs.L.heel[1], J.legs.L.toe[1], J.legs.R.heel[1], J.legs.R.toe[1]) + D.sh;
  const h = Math.max(0, G - feetLow);
  const op = 0.34 * clamp(1 - h / (0.4 * H), 0.3, 1);
  const rx = 0.17 * H * (1 - Math.min(h / H, 0.3));
  const g = B.bayangan(F.cx, G, rx, op) + drawFront(F, D);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720"><defs><filter id="bblur" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="${(H * 0.014).toFixed(1)}"/></filter></defs>` +
    g + B.tandaSementara() + `</svg>`;
}

async function main() {
  const args = process.argv.slice(2);
  let pratinjau = null;
  if (args[0] === "--pratinjau") pratinjau = { kode: args[1], ts: args[2].split(",").map(Number) };
  const pilih = pratinjau ? [pratinjau.kode] : args.length ? args : KLIP;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  await page.setContent(`<html><body style="margin:0">${B.latarSVG({})}</body></html>`);
  const bg = "data:image/png;base64," + (await page.screenshot({ type: "png" })).toString("base64");
  await page.setContent(`<html><body style="margin:0;overflow:hidden;background:#fff"><img id="bg" style="position:absolute;left:0;top:0;width:1280px;height:720px"><div id="fg" style="position:absolute;left:0;top:0;width:1280px;height:720px"></div></body></html>`);
  await page.evaluate((s) => new Promise((r) => { const i = document.getElementById("bg"); i.onload = r; i.src = s; }), bg);
  const setFg = (svg) => page.evaluate((s) => { document.getElementById("fg").innerHTML = s; }, svg);
  for (const kode of pilih) {
    const sc = S.find((s) => s.kode === kode);
    if (!sc || !KLIP.includes(kode)) { console.error("bukan klip tiru di tempat:", kode); continue; }
    if (pratinjau) {
      fs.mkdirSync(PRA, { recursive: true });
      for (const t of pratinjau.ts) {
        await setFg(frameSVG(sc, t));
        const fn = path.join(PRA, `${kode}-depan_${t.toFixed(2)}.png`);
        await page.screenshot({ path: fn });
        console.log(fn);
      }
      continue;
    }
    const n = Math.round(sc.dur * FPS); // sama dengan render.js → jumlah bingkai identik
    const out = path.join(OUT, kode + "-depan.mp4");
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
    console.log(`${kode}-depan: ${sc.dur} dtk, ${n} bingkai, ${Math.round(kb)} KB, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  }
  await browser.close();
}
main().catch((e) => { console.error(e); process.exit(1); });
