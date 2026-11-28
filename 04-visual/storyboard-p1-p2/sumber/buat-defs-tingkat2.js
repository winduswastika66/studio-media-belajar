/* Membuat blok <defs> gaya TINGKAT 2 (berdimensi) untuk storyboard-p1-p2.html:
   gradien & filter dipakai ulang lewat url(#id), figur guru berbaju (dari kartu langkah) dan figur anak sebagai <symbol>.
   Jalankan: node 04-visual/storyboard-p1-p2/sumber/buat-defs-tingkat2.js  (menyisipkan/mengganti blok di antara penanda). */
"use strict";
const fs = require("fs");
const path = require("path");
const L = require("../../aset-final/sumber/lib");

const HTML = path.resolve(__dirname, "../storyboard-p1-p2.html");
const H = 330, X = 200, Y = 400; // figur: tinggi 330, tanah y = 400, kotak simbol 400 × 420
const POSES = { jalan: "jalan", lari: "lari", terbang: "terbang", tolakSatu: "tolakSatu", layangLompat: "layangLompat", layangLoncat: "layangLoncat",
  mendarat: "mendarat", tekukLoncat: "tekukLoncat", siapLari: "siapLari", tegak: "tegak", tolakDua: "tolakDua" };
const KID = { diri: 0, jalan: 2, lari: 2, layangLompat: 3, mendarat: 3, tolakSatu: 1, layangLoncat: 1, tegak: 0 };

let sym = "";
const anchors = {};
for (const k in POSES) {
  const { svg, g } = L.human({ x: X, y: Y, H, pose: POSES[k] });
  sym += `<symbol id="fg-${k}" viewBox="0 0 400 420">${svg}</symbol>`;
  const r = (p) => [Math.round(p[0]), Math.round(p[1])];
  anchors[k] = { naHand: r(g.na.hand), faHand: r(g.fa.hand), nlHeel: r(g.nl.heel), nlToe: r(g.nl.toe), flToe: r(g.fl.toe), nlKnee: r(g.nl.knee), hip: r(g.hip), head: r(g.hc) };
}
for (const k in KID) {
  const { svg } = L.human({ x: X, y: Y, H, pose: k, prop: L.ANAKP, col: L.ANAK[KID[k]], pita: false });
  sym += `<symbol id="fk-${k}" viewBox="0 0 400 420">${svg}</symbol>`;
}
const defs =
  `<linearGradient id="sb-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3f2ff"/><stop offset="1" stop-color="#f7fbff"/></linearGradient>` +
  `<linearGradient id="sb-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4e3ad"/><stop offset="1" stop-color="#9fcd88"/></linearGradient>` +
  `<linearGradient id="sb-ani" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3eefb"/><stop offset="1" stop-color="#e4dcf2"/></linearGradient>` +
  `<linearGradient id="sb-scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sb-s1"/><stop offset="1" class="sb-s2"/></linearGradient>` +
  `<filter id="sb-sh" x="-20%" y="-20%" width="140%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="1.6"/><feOffset dy="1.8"/><feComponentTransfer><feFuncA type="linear" slope=".28"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>` +
  `<filter id="sb-soft"><feGaussianBlur stdDeviation=".45"/></filter>` +
  `<filter id="sb-blur" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="1.6"/></filter>`;

const block = `<!-- sb-tingkat2:start (dibuat oleh sumber/buat-defs-tingkat2.js; jangan diedit manual) -->\n` +
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>${defs}${sym}</defs></svg>\n` +
  `<script>window.FIG_ANCHORS=${JSON.stringify(anchors)};</script>\n<!-- sb-tingkat2:end -->`;

let html = fs.readFileSync(HTML, "utf8");
const a = html.indexOf("<!-- sb-tingkat2:start"), b = html.indexOf("<!-- sb-tingkat2:end -->");
if (a >= 0 && b > a) html = html.slice(0, a) + block + html.slice(b + "<!-- sb-tingkat2:end -->".length);
else { const i = html.indexOf('<div class="wrap">'); html = html.slice(0, i) + block + "\n" + html.slice(i); }
fs.writeFileSync(HTML, html);
console.log("defs", Math.round(block.length / 1024), "KB; simbol:", Object.keys(POSES).length + Object.keys(KID).length);
