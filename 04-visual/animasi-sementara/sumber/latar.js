/* Latar lapangan lembut berperspektif (tingkat 2, panduan kenyamanan layar) + benda di lantai.
   Mengikuti 04-visual/contoh-dimensi/sumber/gen_dimensi.py (scene_field): langit & lantai gradien,
   4 garis tipis + 1 garis lintang beropasitas rendah, tembok pucat, sedikit buram. */
"use strict";
const path = require("path");
const L = require(path.join(__dirname, "../../aset-final/sumber/lib.js"));
const { f } = require("./rig");

const W = 1280, HF = 720, HOR = Math.round(HF * 0.52); // garis cakrawala (374)

function latarSVG(opt) {
  opt = opt || {};
  const terang = !!opt.terang; // versi lebih terang untuk siluet
  const x = 0, y = 0, w = W, h = HF, hor = HOR, vx = w / 2, k = HF / 520;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${HF}" viewBox="0 0 ${W} ${HF}"><defs>` +
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3f2ff"/><stop offset="1" stop-color="#f7fbff"/></linearGradient>` +
    `<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4e3ad"/><stop offset="1" stop-color="#9fcd88"/></linearGradient>` +
    `<radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".05"/></radialGradient>` +
    `<filter id="soft" x="-2%" y="-2%" width="104%" height="104%"><feGaussianBlur stdDeviation="${f(2.6)}"/></filter></defs>`;
  s += `<rect width="${W}" height="${HF}" fill="#f7fbff"/><g filter="url(#soft)"><rect x="-20" y="-20" width="${w + 40}" height="${h + 40}" fill="url(#sky)"/>`;
  s += `<path d="M-20 ${hor}H${w + 20}V${h + 20}H-20Z" fill="url(#floor)"/>`;
  for (const t of [-1.2, -0.4, 0.4, 1.2]) s += `<line x1="${f(vx + t * w * 0.08)}" y1="${hor}" x2="${f(vx + t * w * 0.6)}" y2="${h + 10}" stroke="#ffffff" stroke-opacity=".22" stroke-width="${f(3 * k)}"/>`;
  const yy = hor + (h - hor) * 0.45;
  s += `<line x1="-20" y1="${f(yy)}" x2="${w + 20}" y2="${f(yy)}" stroke="#ffffff" stroke-opacity=".18" stroke-width="${f(2 * k)}"/>`;
  s += `<rect x="-20" y="${f(hor - 46 * k)}" width="${w + 40}" height="${f(46 * k)}" fill="#efe9dc"/><rect x="-20" y="${f(hor - 46 * k)}" width="${w + 40}" height="${f(6 * k)}" fill="#e2d8c4"/></g>`;
  s += `<rect width="${W}" height="${HF}" fill="url(#vig)"/>`;
  if (terang) s += `<rect width="${W}" height="${HF}" fill="#ffffff" opacity=".5"/>`;
  return s + `</svg>`;
}

/* proyeksi titik lantai: X = posisi layar pada bidang figur, d = kedalaman (px, + menjauh) */
function kamera(G, F) {
  return (X, d) => { const s = F / (F + d); return [W / 2 + (X - W / 2) * s, HOR + (G - HOR) * s, s]; };
}
const OUT = L.OUT;
/* sungai: dua tali di lantai + air muda di antaranya */
function sungai(P, x1, x2, sc) {
  const d0 = -190 * sc, d1 = 420 * sc;
  const a = P(x1, d0), b = P(x1, d1), c = P(x2, d1), e = P(x2, d0);
  const rope = (p, q) => `<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(q[0])}" y2="${f(q[1])}" stroke="${OUT}" stroke-width="${f(11 * sc)}" stroke-linecap="round"/>` +
    `<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(q[0])}" y2="${f(q[1])}" stroke="#1f4f9a" stroke-width="${f(6 * sc)}" stroke-linecap="round"/>`;
  return `<g class="sungai"><polygon points="${[a, b, c, e].map((p) => f(p[0]) + "," + f(p[1])).join(" ")}" fill="#8fcbef" opacity=".55"/>` + rope(a, b) + rope(e, c) + `</g>`;
}
/* simpai (lingkaran) di lantai; bagian belakang & depan dipisah agar kaki tampak di dalam simpai */
function simpai(P, cx, r, sc, bagian) {
  const pts = [];
  const a0 = bagian === "belakang" ? 0 : Math.PI, a1 = a0 + Math.PI;
  for (let i = 0; i <= 40; i++) { const a = a0 + ((a1 - a0) * i) / 40; const p = P(cx + r * Math.cos(a), r * Math.sin(a)); pts.push(f(p[0]) + "," + f(p[1])); }
  const p = pts.join(" ");
  return `<polyline points="${p}" fill="none" stroke="${OUT}" stroke-width="${f(13 * sc)}" stroke-linecap="round"/><polyline points="${p}" fill="none" stroke="#f5a623" stroke-width="${f(7 * sc)}" stroke-linecap="round"/>`;
}
/* garis kapur melintang (garis tolakan / garis start) */
function garisKapur(P, x, sc, d0, d1) {
  const a = P(x, d0 !== undefined ? d0 : -90 * sc), b = P(x, d1 !== undefined ? d1 : 160 * sc);
  return `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="#ffffff" stroke-opacity=".92" stroke-width="${f(8 * sc)}" stroke-linecap="round"/>`;
}
/* garis kapur memanjang (lintasan loncat katak) */
function garisPanjang(P, x0, x1, sc) {
  const a = P(x0, 0), b = P(x1, 0);
  return `<line x1="${f(a[0])}" y1="${f(a[1] + 1)}" x2="${f(b[0])}" y2="${f(b[1] + 1)}" stroke="#ffffff" stroke-opacity=".85" stroke-width="${f(7 * sc)}" stroke-linecap="round"/>`;
}
/* daun teratai (tanda loncatan) */
function daun(P, x, sc) {
  const c = P(x, 0), rx = 46 * sc, ry = 11 * sc;
  return `<g class="daun"><ellipse cx="${f(c[0])}" cy="${f(c[1])}" rx="${f(rx)}" ry="${f(ry)}" fill="#3f9b4a" stroke="${OUT}" stroke-width="${f(2.5 * sc)}"/>` +
    `<path d="M${f(c[0])},${f(c[1])} L${f(c[0] + rx * 0.9)},${f(c[1] - ry * 0.35)} L${f(c[0] + rx * 0.9)},${f(c[1] + ry * 0.35)} Z" fill="#9fcd88"/></g>`;
}
function kun(P, x, d, h) { const p = P(x, d); return L.bottle(p[0], p[1], h * p[2]); }
function kantong(c, s) { return L.beanbag(c, s, Math.max(1.5, s * 0.1)); }
function bayangan(cx, gy, rx, op) {
  return `<ellipse cx="${f(cx)}" cy="${f(gy + 2)}" rx="${f(rx)}" ry="${f(rx * 0.14)}" fill="#1b3a12" opacity="${f(op * 100) / 100}" filter="url(#bblur)"/>`;
}
/* tanda kejujuran kecil di pojok kanan bawah */
function tandaSementara() {
  return `<text x="${W - 18}" y="${HF - 16}" text-anchor="end" font-family="'DejaVu Sans', 'Liberation Sans', Arial, sans-serif" font-size="19" font-weight="700" fill="#ffffff" fill-opacity=".8" stroke="#1d2433" stroke-opacity=".35" stroke-width="3" paint-order="stroke" letter-spacing=".5">animasi sementara</text>`;
}

module.exports = { W, HF, HOR, latarSVG, kamera, sungai, simpai, garisKapur, garisPanjang, daun, kun, kantong, bayangan, tandaSementara };
