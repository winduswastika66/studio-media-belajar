/* Rig TAMPAK DEPAN figur guru gaya A (baju toska, celana gelap, wajah sederhana ramah), menghadap penonton.
   Sinkron bingkai-per-bingkai dengan tampak samping: TIDAK punya gerak sendiri. Setiap bingkai mengambil
   pose samping yang sama (adegan.js → solve() di rig.js) lalu memproyeksikan kerangka yang sama ke kamera depan:
     - tinggi (y) sendi        = sama persis dengan tampak samping,
     - maju/mundur (x samping) = kedalaman z (mendekat ke kamera), tampil sebagai pemendekan paha/lengan
                                 + perspektif ringan (bagian yang maju sedikit membesar & bergeser dari pusat),
     - kiri/kanan tubuh        = lebar bahu/pinggul tetap.
   Sisi tubuh: pita merah = sisi KIRI guru (sama dengan sisi dekat kamera di tampak samping). Karena guru
   menghadap penonton, sisi kiri guru tampil di sisi KANAN layar = sisi yang dilihat anak sebagai cermin dirinya. */
"use strict";
const path = require("path");
const L = require(path.join(__dirname, "../../aset-final/sumber/lib.js"));
const { GURU, RIBBON } = L;
const { f, mix, clamp } = require("./rig");

const LAT = { L: +1, R: -1 }; // kiri guru → kanan layar (+x)

/* proyeksi: P3 = [lateral, y, z]; kamera di (cx, cy) berjarak F; z positif = mendekat ke kamera */
function kameraDepan(cx, cy, F) {
  return (p) => { const s = F / (F - p[2]); return [cx + p[0] * s, cy + (p[1] - cy) * s, s]; };
}

/* J = hasil solve() tampak samping; xRef = posisi badan di tampak samping; cx = pusat figur di layar */
function solveFront(J, D, G, xRef, cx, opt) {
  opt = opt || {};
  const H = D.H;
  const P = kameraDepan(cx, opt.camY || 374, opt.F || 1440);
  const z = (x) => (x - xRef) * (opt.zGain || 1);
  // goyang pinggul kecil ke arah kaki tumpu (kaki yang lebih rendah)
  const sway = clamp((J.legs.L.ank[1] - J.legs.R.ank[1]) * 0.1, -0.014 * H, 0.014 * H);
  const hipHalf = 0.047 * H, shHalf = 0.112 * H;
  const out = { H, legs: {}, arms: {}, sway };
  const hipZ = z(J.hip[0]);
  out.pelvis = P([sway, J.hip[1], hipZ]);
  for (const s of ["L", "R"]) {
    const g = J.legs[s], k = LAT[s];
    const lh = sway + k * hipHalf;
    const kz = z(g.knee[0]);
    // lutut sedikit keluar saat diangkat (alami), pergelangan kembali di bawah pinggul
    const kneeLat = lh + k * 0.026 * H * clamp(kz / (0.2 * H), 0, 1);
    const ankLat = k * hipHalf * 0.96 + sway * 0.3;
    out.legs[s] = {
      hip: P([lh, J.hip[1] + 0.008 * H, hipZ]),
      knee: P([kneeLat, g.knee[1], kz]),
      ank: P([ankLat, g.ank[1], z(g.ank[0])]),
      heel: P([ankLat, g.heel[1], z(g.heel[0])]),
      toe: P([ankLat, g.toe[1], z(g.toe[0])]),
      zKnee: kz,
    };
  }
  const shZ = z(J.sh[0]);
  out.sh = {};
  for (const s of ["L", "R"]) {
    const k = LAT[s], a = J.arms[s];
    const sl = sway * 0.4 + k * shHalf;
    const ez = z(a.el[0]), hz = z(a.hand[0]);
    // lengan tergantung sedikit menjauh dari badan; saat lengan bawah menunjuk ke depan, tangan agak ke dalam
    const fwd = clamp((a.hand[0] - a.el[0]) / D.fa, 0, 1);
    const elLat = sl + k * 0.018 * H;
    const hdLat = sl + k * (0.03 * H - 0.045 * H * fwd);
    out.sh[s] = P([sl, J.sh[1] + 0.012 * H, shZ]);
    out.arms[s] = { el: P([elLat, a.el[1], ez]), hand: P([hdLat, a.hand[1], hz]), zHand: hz };
  }
  out.neckTop = P([sway * 0.4, J.neckTop[1], z(J.neckTop[0])]);
  out.hc = P([sway * 0.4, J.hc[1], z(J.hc[0])]);
  out.waist = P([sway * 0.6, J.hip[1] - 0.02 * H, hipZ]);
  out.chest = P([sway * 0.4, J.sh[1], shZ]);
  // titik lantai untuk bayangan
  out.cx = cx + sway * 0.5;
  return out;
}

function drawFront(F, D, o) {
  o = o || {};
  const OUT = L.OUT, C = GURU, H = D.H, PP = D.P, ow = D.ow;
  const pts = (a) => a.map((p) => f(p[0]) + "," + f(p[1])).join(" ");
  const line2 = (p, w, col) =>
    `<polyline points="${pts(p)}" fill="none" stroke="${OUT}" stroke-width="${f(w + 2 * ow)}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<polyline points="${pts(p)}" fill="none" stroke="${col}" stroke-width="${f(w)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const circ = (c, r, fill, sw) => `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${f(r)}" fill="${fill}"${sw ? ` stroke="${OUT}" stroke-width="${f(sw)}"` : ""}/>`;
  const ang = (a, b) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  // pita: arah "along" mengikuti ruas tungkai; bila ruas sangat pendek (menunjuk ke kamera) pita dibuat melingkar mendatar
  const band = (p, a, across, along, sw) => {
    const w2 = Math.max(1.2, along * 0.17);
    return `<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(a)})">` +
      `<rect x="${f(-along / 2)}" y="${f(-across / 2)}" width="${f(along)}" height="${f(across)}" rx="${f(along * 0.22)}" fill="${RIBBON}" stroke="${OUT}" stroke-width="${f(sw)}"/>` +
      `<line x1="${f(-along / 6)}" y1="${f(-across / 2 + sw)}" x2="${f(-along / 6)}" y2="${f(across / 2 - sw)}" stroke="#ffffff" stroke-width="${f(w2)}"/>` +
      `<line x1="${f(along / 6)}" y1="${f(-across / 2 + sw)}" x2="${f(along / 6)}" y2="${f(across / 2 - sw)}" stroke="#ffffff" stroke-width="${f(w2)}"/></g>`;
  };
  const pita = (a, b, t, w) => {
    const p = mix(a, b, t), len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const along = Math.max(5, H * 0.04);
    if (len < w * 0.9) return band(p, 90, w * 1.05 + ow * 2.4, along * 0.9, ow * 0.8); // ruas mengarah ke kamera
    return band(p, ang(a, b), w + ow * 2.4, along, ow * 0.8);
  };
  const legW = PP.legW * H * 1.08, armW = PP.armW * H;

  function leg(s) {
    const g = F.legs[s], sc = g.knee[2];
    const out = [];
    out.push(line2([g.hip, g.knee, g.ank], legW * sc, C.pants));
    // lipatan lutut saat paha memendek (lutut maju ke arah kamera) → tekukan lutut terbaca dari depan
    const thigh = Math.hypot(g.knee[0] - g.hip[0], g.knee[1] - g.hip[1]);
    const bend = clamp(1 - thigh / (D.L1 * 0.97), 0, 1);
    if (bend > 0.04) {
      const kw = legW * sc * 0.42, ky = g.knee[1] + legW * 0.1;
      out.push(`<path d="M${f(g.knee[0] - kw)},${f(ky)} Q${f(g.knee[0])},${f(ky + legW * 0.32)} ${f(g.knee[0] + kw)},${f(ky)}" fill="none" stroke="${OUT}" stroke-width="${f(Math.max(1.2, ow * 0.7))}" stroke-linecap="round" opacity="${f(clamp(bend * 4, 0, 0.8))}"/>`);
    }
    // sepatu tampak depan: dari punggung kaki sampai sol; ujung turun (jinjit) → punggung kaki lebih terlihat
    const sw = 0.082 * H * g.toe[2];
    const top = Math.min(g.ank[1] + 0.006 * H, g.toe[1] - 0.012 * H);
    const bot = Math.max(g.heel[1], g.toe[1]) + D.sh - ow * 0.5;
    const x = (g.ank[0] + g.toe[0]) / 2, hh = Math.max(bot - top, 0.035 * H);
    out.push(`<rect x="${f(x - sw / 2)}" y="${f(bot - hh)}" width="${f(sw)}" height="${f(hh)}" rx="${f(Math.min(sw, hh) * 0.45)}" fill="${C.shoe}" stroke="${OUT}" stroke-width="${f(ow)}"/>`);
    out.push(`<line x1="${f(x - sw / 2 + ow)}" y1="${f(bot - 0.012 * H)}" x2="${f(x + sw / 2 - ow)}" y2="${f(bot - 0.012 * H)}" stroke="${C.shoeD}" stroke-width="${f(0.01 * H)}"/>`);
    if (s === "L" && !o.tanpaPita) out.push(pita(g.knee, g.ank, 0.8, legW * sc));
    return out.join("");
  }
  function arm(s) {
    const A = F.arms[s], S0 = F.sh[s], sc = (S0[2] + A.hand[2]) / 2;
    const out = [];
    out.push(line2([S0, A.el, A.hand], armW * sc, C.skin));
    out.push(line2([S0, mix(S0, A.el, 0.42)], armW * 1.3 * S0[2], C.shirt));
    out.push(circ(A.hand, armW * 0.64 * A.hand[2], C.skin, ow));
    if (s === "L" && !o.tanpaPita) out.push(pita(A.el, A.hand, 0.8, armW * sc));
    return out.join("");
  }
  function torso() {
    const sL = F.sh.L, sR = F.sh.R, w = F.waist, ch = F.chest;
    const hw = 0.092 * H * w[2], top = Math.min(sL[1], sR[1]) - 0.01 * H;
    const yb = w[1] + 0.05 * H;
    const out = [];
    // celana bagian pinggul (di bawah baju)
    const pl = F.legs.R.hip, pr = F.legs.L.hip;
    out.push(`<path d="M${f(w[0] - hw * 0.98)},${f(w[1])} L${f(w[0] + hw * 0.98)},${f(w[1])} L${f(pr[0] + legW * 0.5)},${f(pr[1] + 0.03 * H)} L${f(w[0])},${f(pr[1] + 0.045 * H)} L${f(pl[0] - legW * 0.5)},${f(pl[1] + 0.03 * H)} Z" fill="${C.pants}" stroke="${OUT}" stroke-width="${f(ow)}" stroke-linejoin="round"/>`);
    // baju: bahu membulat, sedikit menyempit ke pinggang
    const xl = sR[0] - 0.02 * H, xr = sL[0] + 0.02 * H;
    out.push(`<path d="M${f(xl)},${f(sR[1] + 0.03 * H)} Q${f(xl)},${f(top)} ${f(sR[0] + 0.03 * H)},${f(top)} L${f(sL[0] - 0.03 * H)},${f(top)} Q${f(xr)},${f(top)} ${f(xr)},${f(sL[1] + 0.03 * H)} ` +
      `L${f(w[0] + hw)},${f(yb)} Q${f(w[0])},${f(yb + 0.008 * H)} ${f(w[0] - hw)},${f(yb)} Z" fill="${C.shirt}" stroke="${OUT}" stroke-width="${f(ow)}" stroke-linejoin="round"/>`);
    // kerah V kecil & lipatan bawah baju
    const nk = F.neckTop, cw = 0.03 * H;
    out.push(`<path d="M${f(ch[0] - cw)},${f(top + 0.002 * H)} L${f(ch[0])},${f(top + 0.04 * H)} L${f(ch[0] + cw)},${f(top + 0.002 * H)} Z" fill="${C.skin}" stroke="${OUT}" stroke-width="${f(ow * 0.8)}" stroke-linejoin="round"/>`);
    out.push(`<line x1="${f(w[0] - hw * 0.8)}" y1="${f(yb - 0.018 * H)}" x2="${f(w[0] + hw * 0.8)}" y2="${f(yb - 0.018 * H)}" stroke="${C.shirtD}" stroke-width="${f(0.008 * H)}" stroke-linecap="round" opacity=".7"/>`);
    void nk;
    return out.join("");
  }
  function head() {
    const r = PP.head * H * F.hc[2], c = F.hc, out = [];
    const nb = mix(F.neckTop, F.chest, 0.6);
    out.push(line2([nb, [c[0], c[1] + r * 0.6]], armW * 1.05, C.skin));
    // telinga
    for (const k of [-1, 1]) out.push(circ([c[0] + k * r * 0.97, c[1] + r * 0.08], r * 0.2, C.skin, ow * 0.8));
    out.push(circ(c, r, C.skin, ow));
    // rambut: tudung atas dengan poni miring (sama warna & gaya pendek dengan kartu langkah)
    const hr = r * 1.05;
    out.push(`<path d="M${f(c[0] - hr)},${f(c[1] + r * 0.05)} A${f(hr)},${f(hr)} 0 0 1 ${f(c[0] + hr)},${f(c[1] + r * 0.05)} ` +
      `Q${f(c[0] + r * 0.82)},${f(c[1] - r * 0.42)} ${f(c[0] + r * 0.25)},${f(c[1] - r * 0.48)} Q${f(c[0] - r * 0.35)},${f(c[1] - r * 0.52)} ${f(c[0] - r * 0.78)},${f(c[1] - r * 0.18)} Z" ` +
      `fill="${C.hair}" stroke="${OUT}" stroke-width="${f(ow)}" stroke-linejoin="round"/>`);
    // wajah: mata titik, pipi merona tipis, senyum
    for (const k of [-1, 1]) {
      out.push(circ([c[0] + k * r * 0.34, c[1] + r * 0.02], Math.max(1.4, r * 0.11), OUT));
      out.push(`<ellipse cx="${f(c[0] + k * r * 0.56)}" cy="${f(c[1] + r * 0.3)}" rx="${f(r * 0.14)}" ry="${f(r * 0.08)}" fill="#e88a7a" opacity=".45"/>`);
    }
    out.push(`<path d="M${f(c[0] - r * 0.3)},${f(c[1] + r * 0.36)} Q${f(c[0])},${f(c[1] + r * 0.66)} ${f(c[0] + r * 0.3)},${f(c[1] + r * 0.36)}" fill="none" stroke="${OUT}" stroke-width="${f(Math.max(1.2, ow * 0.7))}" stroke-linecap="round"/>`);
    return out.join("");
  }

  const parts = [];
  // kaki: yang lututnya lebih maju digambar belakangan
  const legOrder = F.legs.L.zKnee >= F.legs.R.zKnee ? ["R", "L"] : ["L", "R"];
  // lengan yang tangannya di belakang badan digambar sebelum badan
  const armsBack = ["L", "R"].filter((s) => F.arms[s].zHand < -0.02 * H);
  const armsFront = ["L", "R"].filter((s) => !armsBack.includes(s)).sort((a, b) => F.arms[a].zHand - F.arms[b].zHand);
  const maju = (s) => F.legs[s].zKnee > 0.07 * H; // paha terangkat ke depan menutupi ujung baju
  for (const s of armsBack) parts.push(arm(s));
  for (const s of legOrder) if (!maju(s)) parts.push(leg(s));
  parts.push(torso());
  for (const s of legOrder) if (maju(s)) parts.push(leg(s));
  parts.push(head());
  for (const s of armsFront) parts.push(arm(s));
  return parts.join("");
}

module.exports = { solveFront, drawFront, kameraDepan };
