/* Rig cutout 2D figur guru (gaya A, sama dengan kartu langkah).
   Bagian tubuh: kepala, leher, badan, lengan atas/bawah, tangan, paha, betis, kaki (sepatu);
   pivot di bahu, siku, pinggul, lutut, pergelangan kaki. Kaki memakai IK dua tulang
   (lutut selalu menekuk ke depan), lengan memakai sudut (FK) atau IK (tangan ke lantai).
   Proporsi & warna diambil dari pustaka kartu langkah (04-visual/aset-final/sumber/lib.js).
   Konvensi sudut lengan: 0 = lurus ke bawah, positif = ke depan (arah hadap). */
"use strict";
const path = require("path");
const L = require(path.join(__dirname, "../../aset-final/sumber/lib.js"));
const { GURU, DEWASA, RIBBON } = L;

const f = (n) => (Math.round(n * 10) / 10).toString();
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const R = (d) => (d * Math.PI) / 180;

/* ---------- trek keyframe: interpolasi kubik monoton (Fritsch–Carlson) ----------
   Monoton = tidak "kebablasan"; dua key bernilai sama → benar-benar diam (kaki menapak tidak bergeser). */
class Track {
  constructor(step) { this.k = []; this.step = !!step; this.m = null; }
  add(t, v) {
    const k = this.k;
    while (k.length && k[k.length - 1][0] >= t - 1e-6) k.pop(); // key baru menimpa key yang lebih akhir
    k.push([t, v]); this.m = null; return this;
  }
  last() { return this.k.length ? this.k[this.k.length - 1] : null; }
  _prep() {
    const k = this.k, n = k.length, d = [], m = new Array(n).fill(0);
    for (let i = 0; i < n - 1; i++) d.push((k[i + 1][1] - k[i][1]) / (k[i + 1][0] - k[i][0]));
    for (let i = 1; i < n - 1; i++) {
      if (d[i - 1] * d[i] <= 0) m[i] = 0;
      else {
        const h0 = k[i][0] - k[i - 1][0], h1 = k[i + 1][0] - k[i][0];
        const w1 = 2 * h1 + h0, w2 = h1 + 2 * h0;
        m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
      }
    }
    if (n > 1) { m[0] = 0; m[n - 1] = 0; }
    this.m = m;
  }
  at(t) {
    const k = this.k;
    if (!k.length) return undefined;
    if (t <= k[0][0]) return k[0][1];
    if (t >= k[k.length - 1][0]) return k[k.length - 1][1];
    let i = 0, j = k.length - 1;
    while (j - i > 1) { const c = (i + j) >> 1; if (k[c][0] <= t) i = c; else j = c; }
    if (this.step) return k[i][1];
    if (!this.m) this._prep();
    const h = k[j][0] - k[i][0], s = (t - k[i][0]) / h;
    const h00 = 2 * s * s * s - 3 * s * s + 1, h10 = s * s * s - 2 * s * s + s, h01 = -2 * s * s * s + 3 * s * s, h11 = s * s * s - s * s;
    return h00 * k[i][1] + h10 * h * this.m[i] + h01 * k[j][1] + h11 * h * this.m[j];
  }
}

/* ---------- ukuran tubuh dari tinggi H ---------- */
function dims(H) {
  const P = DEWASA;
  const ow = Math.max(2, H * 0.011);
  return {
    H, P, ow,
    L1: P.th * H, L2: P.sh * H,
    hb: P.heel * H, tf: (P.foot - P.heel) * H, hd: 0.026 * H,
    sh: (P.shoeW * H) / 2 + ow,              // setengah tebal sepatu + garis tepi
    ua: P.ua * H, fa: P.fa * H,
  };
}
/* vektor lokal kaki (arah hadap +x) diputar sudut pitch (positif = ujung kaki naik), lalu dicerminkan dir */
function footVec(D, vx, vy, pitch, dir) {
  const a = R(pitch);
  const x = vx * Math.cos(a) + vy * Math.sin(a), y = -vx * Math.sin(a) + vy * Math.cos(a);
  return [dir * x, y];
}
/* posisi pergelangan kaki untuk kontak tanah */
function ankFlat(D, G, x) { return [x, G - D.sh - D.hd, 0]; }
function ankHeel(D, G, heelX, pitch, dir) { const v = footVec(D, -D.hb, D.hd, pitch, dir); return [heelX - v[0], G - D.sh - v[1], pitch]; }
function ankToe(D, G, toeX, pitch, dir) { const v = footVec(D, D.tf, D.hd, pitch, dir); return [toeX - v[0], G - D.sh - v[1], pitch]; }
function standY(D, G) { return G - D.sh - D.hd - (D.L1 + D.L2) * 0.985; }

/* IK dua tulang; bend = arah tekuk (+1 = ke depan arah hadap) */
function ik2(A, B, l1, l2, dir, bend) {
  let dx = B[0] - A[0], dy = B[1] - A[1];
  let d = Math.hypot(dx, dy) || 1e-6;
  const ux = dx / d, uy = dy / d;
  const dc = clamp(d, Math.abs(l1 - l2) + 0.5, (l1 + l2) * 0.9995);
  const ca = clamp((l1 * l1 + dc * dc - l2 * l2) / (2 * l1 * dc), -1, 1), sa = Math.sqrt(1 - ca * ca);
  const nx = uy, ny = -ux; // tegak lurus; untuk u ke bawah → (1,0) = depan
  const s = dir * bend;
  const mid = [A[0] + ux * l1 * ca + nx * s * l1 * sa, A[1] + uy * l1 * ca + ny * s * l1 * sa];
  const end = [A[0] + ux * dc, A[1] + uy * dc];
  return { mid, end };
}

/* ---------- gambar (gaya A: garis tepi gelap, isi datar) ---------- */
function mk(OUT) {
  const pts = (a) => a.map((p) => f(p[0]) + "," + f(p[1])).join(" ");
  const line2 = (p, w, col, ow) =>
    `<polyline points="${pts(p)}" fill="none" stroke="${OUT}" stroke-width="${f(w + 2 * ow)}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<polyline points="${pts(p)}" fill="none" stroke="${col}" stroke-width="${f(w)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const circ = (c, r, fill, ow) => `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${f(r)}" fill="${fill}"${ow ? ` stroke="${OUT}" stroke-width="${f(ow)}"` : ""}/>`;
  const band = (p, ang, across, along, ow) => {
    const sw = Math.max(1.2, along * 0.17);
    return `<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(ang)})">` +
      `<rect x="${f(-along / 2)}" y="${f(-across / 2)}" width="${f(along)}" height="${f(across)}" rx="${f(along * 0.22)}" fill="${RIBBON}" stroke="${OUT}" stroke-width="${f(ow)}"/>` +
      `<line x1="${f(-along / 6)}" y1="${f(-across / 2 + ow)}" x2="${f(-along / 6)}" y2="${f(across / 2 - ow)}" stroke="#ffffff" stroke-width="${f(sw)}"/>` +
      `<line x1="${f(along / 6)}" y1="${f(-across / 2 + ow)}" x2="${f(along / 6)}" y2="${f(across / 2 - ow)}" stroke="#ffffff" stroke-width="${f(sw)}"/></g>`;
  };
  return { line2, circ, band };
}
const ang = (a, b) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

/* pose → geometri sendi.
   pose: {hipX, hipY, lean, dir, legs:{L:{ax,ay,pitch},R:{..}}, arms:{L:{ua,fa,w,hx,hy},R:{..}}} */
function solve(pose, D, G) {
  const dir = pose.dir || 1;
  const legs = {};
  // 1) kaki tidak menembus tanah
  for (const s of ["L", "R"]) {
    const g = pose.legs[s];
    let a = [g.ax, g.ay];
    const hv = footVec(D, -D.hb, D.hd, g.pitch, dir), tv = footVec(D, D.tf, D.hd, g.pitch, dir);
    const low = Math.max(a[1] + hv[1], a[1] + tv[1]) + D.sh;
    if (low > G) a[1] -= low - G;
    legs[s] = { a, pitch: g.pitch };
  }
  // 2) pinggul diturunkan bila kaki tidak terjangkau (lutut tidak pernah lurus terkunci)
  let hipY = pose.hipY;
  const reach = (D.L1 + D.L2) * 0.993;
  for (const s of ["L", "R"]) {
    const dx = legs[s].a[0] - pose.hipX;
    if (Math.abs(dx) < reach) hipY = Math.max(hipY, legs[s].a[1] - Math.sqrt(reach * reach - dx * dx));
  }
  const hip = [pose.hipX, hipY];
  const out = { hip, dir, lean: pose.lean || 0, legs: {}, arms: {} };
  for (const s of ["L", "R"]) {
    const k = ik2(hip, legs[s].a, D.L1, D.L2, dir, 1);
    const ank = k.end, p = legs[s].pitch;
    const hv = footVec(D, -D.hb, D.hd, p, dir), tv = footVec(D, D.tf, D.hd, p, dir);
    out.legs[s] = { knee: k.mid, ank, heel: [ank[0] + hv[0], ank[1] + hv[1]], toe: [ank[0] + tv[0], ank[1] + tv[1]] };
  }
  const ln = R(out.lean), up = [dir * Math.sin(ln), -Math.cos(ln)];
  const P = D.P, H = D.H;
  out.sh = [hip[0] + up[0] * P.torso * H, hip[1] + up[1] * P.torso * H];
  out.neckTop = [out.sh[0] + up[0] * P.neck * H, out.sh[1] + up[1] * P.neck * H];
  out.hc = [out.neckTop[0] + up[0] * P.head * H * 0.82, out.neckTop[1] + up[1] * P.head * H * 0.82];
  for (const s of ["L", "R"]) {
    const a = pose.arms[s];
    const V = (deg, len) => [dir * Math.sin(R(deg)) * len, Math.cos(R(deg)) * len];
    const e1 = [out.sh[0] + V(a.ua, D.ua)[0], out.sh[1] + V(a.ua, D.ua)[1]];
    const h1 = [e1[0] + V(a.fa, D.fa)[0], e1[1] + V(a.fa, D.fa)[1]];
    let el = e1, hand = h1;
    if (a.w > 0.001) {
      const k = ik2(out.sh, [a.hx, a.hy], D.ua, D.fa, dir, -1); // siku menekuk ke belakang
      el = mix(e1, k.mid, a.w); hand = mix(h1, k.end, a.w);
    }
    out.arms[s] = { el, hand };
  }
  return out;
}

/* gambar figur; o.silhouette = siluet hitam pekat; pita merah di sisi KIRI tubuh (menghadap kamera bila dir = 1) */
function draw(J, D, o) {
  o = o || {};
  const sil = !!o.silhouette;
  const OUT = sil ? "#0b0b0d" : L.OUT;
  const C = sil ? { skin: OUT, skinD: OUT, hair: OUT, shirt: OUT, shirtD: OUT, pants: OUT, pantsD: OUT, shoe: OUT, shoeD: OUT } : GURU;
  const { line2, circ, band } = mk(OUT);
  const H = D.H, P = D.P, ow = D.ow, dir = J.dir;
  const near = dir > 0 ? "L" : "R", far = dir > 0 ? "R" : "L";
  const out = [];
  const pitaOn = (s) => !sil && s === "L";
  function arm(s, isNear) {
    const A = J.arms[s];
    const sk = isNear ? C.skin : C.skinD, shc = isNear ? C.shirt : C.shirtD;
    out.push(line2([J.sh, A.el, A.hand], P.armW * H, sk, ow));
    out.push(line2([J.sh, mix(J.sh, A.el, 0.55)], P.armW * H * 1.35, shc, ow));
    out.push(circ(A.hand, P.armW * H * 0.62, sk, ow));
    if (pitaOn(s)) out.push(band(mix(A.el, A.hand, 0.8), ang(A.el, A.hand), P.armW * H + ow * 2.4, Math.max(5, H * 0.04), ow * 0.8));
  }
  function leg(s, isNear) {
    const G = J.legs[s];
    const pc = isNear ? C.pants : C.pantsD, sc = isNear ? C.shoe : C.shoeD;
    out.push(line2([J.hip, G.knee, G.ank], P.legW * H, pc, ow));
    out.push(line2([G.heel, G.toe], P.shoeW * H, sc, ow));
    if (pitaOn(s)) out.push(band(mix(G.knee, G.ank, 0.84), ang(G.knee, G.ank), P.legW * H + ow * 2.4, Math.max(5, H * 0.04), ow * 0.8));
  }
  arm(far, false);
  leg(far, false);
  leg(near, true);
  out.push(line2([J.sh, J.neckTop], P.armW * H * 0.9, C.skin, ow));
  out.push(line2([mix(J.hip, J.sh, 0.06), mix(J.hip, J.sh, 0.9)], P.torsoW * H, C.shirt, ow));
  // kepala (sama dengan kartu langkah)
  const r = P.head * H, hc = J.hc;
  const tilt = (J.lean * 0.6 * Math.PI) / 180;
  const pc = (d0, rr) => { const t = (d0 * Math.PI) / 180 - dir * tilt * dir; return [hc[0] + dir * (rr || r) * Math.cos(t), hc[1] - (rr || r) * Math.sin(t)]; };
  out.push(circ(pc(-8, r * 0.98), r * 0.16, C.skin, ow * 0.8));
  out.push(circ(hc, r, C.skin, ow));
  const hr = r * 1.06, a0 = pc(48, hr), a1 = pc(218, hr), ctrl = pc(150, r * 0.15);
  out.push(`<path d="M${f(a0[0])},${f(a0[1])} A${f(hr)},${f(hr)} 0 0 ${dir > 0 ? 0 : 1} ${f(a1[0])},${f(a1[1])} Q${f(ctrl[0])},${f(ctrl[1])} ${f(a0[0])},${f(a0[1])} Z" fill="${C.hair}" stroke="${OUT}" stroke-width="${f(ow)}" stroke-linejoin="round"/>`);
  if (!sil) {
    out.push(circ(pc(185, r * 0.12), r * 0.2, C.skinD, ow * 0.7));
    out.push(circ(pc(18, r * 0.58), Math.max(1.2, r * 0.11), OUT));
    const m0 = pc(-38, r * 0.62), m1 = pc(-20, r * 0.78), mc = pc(-34, r * 0.82);
    out.push(`<path d="M${f(m0[0])},${f(m0[1])} Q${f(mc[0])},${f(mc[1])} ${f(m1[0])},${f(m1[1])}" fill="none" stroke="${OUT}" stroke-width="${f(Math.max(1, ow * 0.6))}" stroke-linecap="round"/>`);
  }
  arm(near, true);
  return out.join("");
}

module.exports = { Track, dims, footVec, ankFlat, ankHeel, ankToe, standY, ik2, solve, draw, lerp, clamp, f, mix };
