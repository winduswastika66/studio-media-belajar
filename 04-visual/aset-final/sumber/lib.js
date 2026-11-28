/* Studio Media Belajar — pustaka gambar aset visual final (Gaya A: kartun vektor datar).
   Semua gambar digambar dengan kode (SVG tulisan tangan), tanpa generator gambar AI, tanpa Canva, tanpa kredit.
   Konvensi sudut tubuh: 0 = lurus ke bawah, positif = ke depan (arah hadap figur). */
"use strict";

const OUT = "#2b2233";            // garis tepi gelap gaya A
const MARK = "#1f5fa8";           // penanda visual (panah, lengkung sudut, angka kecil)
const GLOW = "#ffd24d";           // sorot kuning di bawah kaki/bagian tubuh
const FONT = "Nunito, 'Nunito Sans', 'Segoe UI', Arial, sans-serif";
const RIBBON = "#d42a2a";

const f = (n) => (Math.round(n * 10) / 10).toString();
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pts = (a) => a.map((p) => f(p[0]) + "," + f(p[1])).join(" ");
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const deg = (v) => (Math.atan2(v[1], v[0]) * 180) / Math.PI;
function V(a, L) { const r = (a * Math.PI) / 180; return [Math.sin(r) * L, Math.cos(r) * L]; }

/* ---------- dasar ---------- */
function line2(points, w, color, ow, extra) {
  const p = pts(points);
  return `<polyline points="${p}" fill="none" stroke="${OUT}" stroke-width="${f(w + 2 * ow)}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<polyline points="${p}" fill="none" stroke="${color}" stroke-width="${f(w)}" stroke-linecap="round" stroke-linejoin="round"${extra || ""}/>`;
}
function circ(c, r, fill, ow, extra) {
  return `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${f(r)}" fill="${fill}"${ow ? `${/stroke=/.test(extra || "") ? "" : ` stroke="${OUT}"`} stroke-width="${f(ow)}"` : ""}${extra || ""}/>`;
}
function text(x, y, s, size, opt) {
  opt = opt || {};
  return `<text x="${f(x)}" y="${f(y)}" font-family="${FONT}" font-weight="${opt.weight || 800}" font-size="${f(size)}" text-anchor="${opt.anchor || "middle"}" fill="${opt.fill || OUT}"${opt.extra || ""}>${esc(s)}</text>`;
}
/* gelang/pita merah bergaris putih: p = pusat, ang = arah anggota tubuh (derajat SVG) */
function band(p, ang, across, along, ow) {
  const sw = Math.max(1.2, along * 0.17);
  return `<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(ang)})">` +
    `<rect x="${f(-along / 2)}" y="${f(-across / 2)}" width="${f(along)}" height="${f(across)}" rx="${f(along * 0.22)}" fill="${RIBBON}" stroke="${OUT}" stroke-width="${f(ow)}"/>` +
    `<line x1="${f(-along / 6)}" y1="${f(-across / 2 + ow)}" x2="${f(-along / 6)}" y2="${f(across / 2 - ow)}" stroke="#ffffff" stroke-width="${f(sw)}"/>` +
    `<line x1="${f(along / 6)}" y1="${f(-across / 2 + ow)}" x2="${f(along / 6)}" y2="${f(across / 2 - ow)}" stroke="#ffffff" stroke-width="${f(sw)}"/></g>`;
}
/* panah: lengkung kuadrat dari p0 ke p1 dengan titik kendali c; kepala panah di p1 (dan p0 bila dua arah) */
function arrow(p0, c, p1, opt) {
  opt = opt || {};
  const w = opt.w || 6, col = opt.color || MARK, hs = opt.head || w * 2.6;
  function head(tip, from) {
    const a = Math.atan2(tip[1] - from[1], tip[0] - from[0]);
    const l = [tip[0] - hs * Math.cos(a - 0.5), tip[1] - hs * Math.sin(a - 0.5)];
    const r = [tip[0] - hs * Math.cos(a + 0.5), tip[1] - hs * Math.sin(a + 0.5)];
    return `<polygon points="${pts([tip, l, r])}" fill="${col}" stroke="${col}" stroke-width="${f(w * 0.5)}" stroke-linejoin="round"/>`;
  }
  // garis berhenti sedikit sebelum ujung agar kepala tajam
  const a1 = Math.atan2(p1[1] - c[1], p1[0] - c[0]);
  const e1 = [p1[0] - Math.cos(a1) * hs * 0.6, p1[1] - Math.sin(a1) * hs * 0.6];
  let s0 = p0;
  if (opt.both) { const a0 = Math.atan2(p0[1] - c[1], p0[0] - c[0]); s0 = [p0[0] - Math.cos(a0) * hs * 0.6, p0[1] - Math.sin(a0) * hs * 0.6]; }
  const halo = opt.halo === false ? "" : `<path d="M${f(s0[0])},${f(s0[1])} Q${f(c[0])},${f(c[1])} ${f(e1[0])},${f(e1[1])}" fill="none" stroke="#ffffff" stroke-width="${f(w + 5)}" stroke-linecap="round" opacity=".9"/>`;
  return `<g class="penanda">${halo}<path d="M${f(s0[0])},${f(s0[1])} Q${f(c[0])},${f(c[1])} ${f(e1[0])},${f(e1[1])}" fill="none" stroke="${col}" stroke-width="${f(w)}" stroke-linecap="round"${opt.dash ? ` stroke-dasharray="${opt.dash}"` : ""}/>` +
    head(p1, c) + (opt.both ? head(p0, c) : "") + `</g>`;
}
/* lengkung sudut di sendi: pusat j, menuju titik a dan b */
function angleArc(j, a, b, r, opt) {
  opt = opt || {};
  const va = sub(a, j), vb = sub(b, j);
  const la = Math.hypot(va[0], va[1]), lb = Math.hypot(vb[0], vb[1]);
  const pa = [j[0] + (va[0] / la) * r, j[1] + (va[1] / la) * r], pb = [j[0] + (vb[0] / lb) * r, j[1] + (vb[1] / lb) * r];
  const cross = va[0] * vb[1] - va[1] * vb[0];
  const sweep = cross > 0 ? 1 : 0;
  const w = opt.w || 6;
  return `<g class="penanda"><path d="M${f(pa[0])},${f(pa[1])} A${f(r)},${f(r)} 0 0 ${sweep} ${f(pb[0])},${f(pb[1])}" fill="none" stroke="#ffffff" stroke-width="${f(w + 5)}" stroke-linecap="round"/>` +
    `<path d="M${f(pa[0])},${f(pa[1])} A${f(r)},${f(r)} 0 0 ${sweep} ${f(pb[0])},${f(pb[1])}" fill="none" stroke="${opt.color || MARK}" stroke-width="${f(w)}" stroke-linecap="round"/></g>`;
}
/* lencana angka kecil (1 / 2) */
function badge(c, n, r) {
  r = r || 22;
  return `<g class="penanda">${circ(c, r, MARK, 4, ' stroke="#ffffff"')}${circ(c, r + 2, "none", 2.5)}${text(c[0], c[1] + r * 0.42, n, r * 1.25, { fill: "#ffffff", weight: 900 })}</g>`;
}
function glow(c, rx, ry) {
  return `<ellipse class="sorot" cx="${f(c[0])}" cy="${f(c[1])}" rx="${f(rx)}" ry="${f(ry)}" fill="${GLOW}" stroke="${OUT}" stroke-width="3" stroke-dasharray="9 6"/>`;
}
function star(cx, cy, r, on, ow) {
  const p = [];
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.47 : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
  return on ? `<polygon points="${pts(p)}" fill="#f2b705" stroke="${OUT}" stroke-width="${f(ow || r * 0.11)}" stroke-linejoin="round"/>`
    : `<polygon points="${pts(p)}" fill="#ffffff" stroke="${OUT}" stroke-width="${f(ow || r * 0.09)}" stroke-linejoin="round" stroke-dasharray="${f(r * 0.22)} ${f(r * 0.14)}"/>`;
}

/* ---------- figur manusia tampak samping (model guru / anak) ---------- */
const GURU = { skin: "#e0a878", skinD: "#c48a5c", hair: "#3b2a20", shirt: "#2a9d8f", shirtD: "#1d7268", pants: "#34495e", pantsD: "#232f3d", shoe: "#f4f6fa", shoeD: "#cfd4de" };
const PENGAMAT = { skin: "#b97a4f", skinD: "#9c6640", hair: "#2b2233", shirt: "#f2b705", shirtD: "#c99503", pants: "#5b6b7a", pantsD: "#46535f", shoe: "#f4f6fa", shoeD: "#cfd4de" };
const ANAK = [
  { skin: "#e0a878", skinD: "#c48a5c", hair: "#3b2a20", shirt: "#f5c518", shirtD: "#c99f0c", pants: "#3d5a80", pantsD: "#2c4260", shoe: "#f4f6fa", shoeD: "#cfd4de" },
  { skin: "#b97a4f", skinD: "#9c6640", hair: "#2b2233", shirt: "#52a447", shirtD: "#3d7d34", pants: "#7a4e2d", pantsD: "#5c3a21", shoe: "#f4f6fa", shoeD: "#cfd4de" },
  { skin: "#d39a6a", skinD: "#b47e52", hair: "#4a3020", shirt: "#3d7fd1", shirtD: "#2c62a6", pants: "#5b6b7a", pantsD: "#46535f", shoe: "#f4f6fa", shoeD: "#cfd4de" },
  { skin: "#c68a5a", skinD: "#a87045", hair: "#2b2233", shirt: "#ee8fb5", shirtD: "#c96f93", pants: "#3d5a80", pantsD: "#2c4260", shoe: "#f4f6fa", shoeD: "#cfd4de" },
];
const DEWASA = { torso: 0.29, neck: 0.035, head: 0.068, ua: 0.165, fa: 0.15, th: 0.245, sh: 0.235, foot: 0.125, heel: 0.03, armW: 0.05, legW: 0.066, torsoW: 0.13, shoeW: 0.046 };
const ANAKP = { torso: 0.25, neck: 0.03, head: 0.105, ua: 0.14, fa: 0.13, th: 0.2, sh: 0.2, foot: 0.11, heel: 0.026, armW: 0.065, legW: 0.08, torsoW: 0.17, shoeW: 0.056 };

/* pose: lean, na/fa = lengan dekat/jauh [lengan atas, lengan bawah], nl/fl = kaki dekat/jauh [paha, betis, sudut telapak (+ ujung naik)], lift = melayang (× tinggi) */
const POSE = {
  diri: { lean: 0, na: [-4, -2], fa: [5, 3], nl: [3, 1, 0], fl: [-3, -1, 0] },
  tegak: { lean: 0, na: [-12, -8], fa: [12, 10], nl: [14, 5, 10], fl: [-6, -8, -4] },
  jalan: { lean: 3, na: [-28, -14], fa: [28, 55], nl: [24, 10, 16], fl: [-18, -34, -22] },
  siapLari: { lean: 10, na: [-28, 64], fa: [24, 112], nl: [20, -6, 0], fl: [-12, -24, -14] },
  lari: { lean: 13, na: [-45, 32], fa: [42, 128], nl: [62, 2, 6], fl: [-22, -38, -26] },
  terbang: { lean: 13, lift: 0.09, na: [-45, 32], fa: [42, 128], nl: [58, 8, 4], fl: [-32, -88, -10] },
  tolakSatu: { lean: 8, na: [55, 98], fa: [-28, -8], nl: [-16, -22, -36], fl: [72, 2, 6] },
  layangLompat: { lean: 10, lift: 0.14, na: [128, 148], fa: [138, 156], nl: [-24, -62, -18], fl: [58, 14, 8] },
  mendarat: { lean: 24, na: [80, 92], fa: [86, 98], nl: [62, -18, 0], fl: [58, -20, 0] },
  tekukLoncat: { lean: 28, na: [-56, -40], fa: [-50, -34], nl: [50, -22, 0], fl: [46, -24, 0] },
  tolakDua: { lean: 14, lift: 0.05, na: [140, 160], fa: [134, 154], nl: [-6, -16, -44], fl: [-2, -12, -44] },
  layangLoncat: { lean: 12, lift: 0.15, na: [120, 140], fa: [126, 146], nl: [38, -30, -10], fl: [34, -32, -10] },
  katak: { lean: 38, na: [22, 12], fa: [16, 8], nl: [84, -32, 0], fl: [80, -34, 0] },
  jinjit: { lean: 0, na: [-60, -80], fa: [60, 80], nl: [3, 1, -38], fl: [-3, -1, -38] },
  pegangPapan: { lean: 0, na: [-6, -4], fa: [30, 100], nl: [3, 1, 0], fl: [-3, -1, 0] },
};

function humanGeom(o) {
  const H = o.H, P = o.prop || DEWASA, ps = typeof o.pose === "string" ? POSE[o.pose] : o.pose;
  const dir = o.flip ? -1 : 1;
  const hip = [0, 0];
  function leg(l) {
    const knee = add(hip, V(l[0], P.th * H)), ank = add(knee, V(l[1], P.sh * H));
    const fa = ((l[2] || 0) * Math.PI) / 180;
    const rot = (v) => [v[0] * Math.cos(fa) + v[1] * Math.sin(fa), -v[0] * Math.sin(fa) + v[1] * Math.cos(fa)];
    const heel = add(ank, rot([-P.heel * H, 0.026 * H])), toe = add(ank, rot([(P.foot - P.heel) * H, 0.026 * H]));
    return { knee, ank, heel, toe };
  }
  const NL = leg(ps.nl), FL = leg(ps.fl);
  const lean = (ps.lean * Math.PI) / 180;
  const up = [Math.sin(lean), -Math.cos(lean)];
  const sh = add(hip, [up[0] * P.torso * H, up[1] * P.torso * H]);
  const neckTop = add(sh, [up[0] * P.neck * H, up[1] * P.neck * H]);
  const hc = add(neckTop, [up[0] * P.head * H * 0.82, up[1] * P.head * H * 0.82]);
  function arm(a) { const el = add(sh, V(a[0], P.ua * H)); return { el, hand: add(el, V(a[1], P.fa * H)) }; }
  const NA = arm(ps.na), FA = arm(ps.fa);
  const ow = o.ow || Math.max(2, H * 0.011);
  const lowest = Math.max(NL.heel[1], NL.toe[1], FL.heel[1], FL.toe[1]) + (P.shoeW * H) / 2 + ow;
  const ty = o.y - (ps.lift || 0) * H - lowest;
  const m = (p) => [o.x + dir * p[0], p[1] + ty];
  const g = { H, P, ow, dir, ps, hip: m(hip), sh: m(sh), neckTop: m(neckTop), hc: m(hc) };
  g.nl = { knee: m(NL.knee), ank: m(NL.ank), heel: m(NL.heel), toe: m(NL.toe) };
  g.fl = { knee: m(FL.knee), ank: m(FL.ank), heel: m(FL.heel), toe: m(FL.toe) };
  g.na = { el: m(NA.el), hand: m(NA.hand) };
  g.fa = { el: m(FA.el), hand: m(FA.hand) };
  const r = P.head * H;
  g.eye = [g.hc[0] + dir * 0.55 * r, g.hc[1] - 0.05 * r];
  g.feetY = o.y - (ps.lift || 0) * H;
  return g;
}

function human(o) {
  const g = humanGeom(o), H = g.H, P = g.P, C = o.col || GURU, ow = g.ow, dir = g.dir;
  const out = [];
  function armSvg(A, near) {
    const s = near ? C.skin : C.skinD, sh = near ? C.shirt : C.shirtD;
    out.push(line2([g.sh, A.el, A.hand], P.armW * H, s, ow));
    out.push(line2([g.sh, lerp(g.sh, A.el, 0.55)], P.armW * H * 1.35, sh, ow));
    out.push(circ(A.hand, P.armW * H * 0.62, s, ow));
    if (near && o.pita !== false) { const ang = deg(sub(A.hand, A.el)); out.push(band(lerp(A.el, A.hand, 0.8), ang, P.armW * H + ow * 2.4, Math.max(5, H * 0.04), ow * 0.8)); }
  }
  function legSvg(L, near) {
    const pc = near ? C.pants : C.pantsD, sc = near ? C.shoe : C.shoeD;
    out.push(line2([g.hip, L.knee, L.ank], P.legW * H, pc, ow));
    out.push(line2([L.heel, L.toe], P.shoeW * H, sc, ow));
    if (near && o.pita !== false) { const ang = deg(sub(L.ank, L.knee)); out.push(band(lerp(L.knee, L.ank, 0.84), ang, P.legW * H + ow * 2.4, Math.max(5, H * 0.04), ow * 0.8)); }
  }
  armSvg(g.fa, false);
  legSvg(g.fl, false);
  legSvg(g.nl, true);
  // leher, badan
  out.push(line2([g.sh, g.neckTop], P.armW * H * 0.9, C.skin, ow));
  out.push(line2([lerp(g.hip, g.sh, 0.06), lerp(g.hip, g.sh, 0.9)], P.torsoW * H, C.shirt, ow));
  // kepala
  const r = P.head * H, hc = g.hc;
  const tilt = ((g.ps.lean || 0) * 0.6 * Math.PI) / 180;
  const pc = (deg0, rr) => { const t = (deg0 * Math.PI) / 180 - dir * tilt; return [hc[0] + dir * (rr || r) * Math.cos(t), hc[1] - (rr || r) * Math.sin(t)]; };
  out.push(circ(pc(-8, r * 0.98), r * 0.16, C.skin, ow * 0.8));
  out.push(circ(hc, r, C.skin, ow));
  const hr = r * 1.06, a0 = pc(48, hr), a1 = pc(218, hr), ctrl = pc(150, r * 0.15);
  out.push(`<path d="M${f(a0[0])},${f(a0[1])} A${f(hr)},${f(hr)} 0 0 ${dir > 0 ? 0 : 1} ${f(a1[0])},${f(a1[1])} Q${f(ctrl[0])},${f(ctrl[1])} ${f(a0[0])},${f(a0[1])} Z" fill="${C.hair}" stroke="${OUT}" stroke-width="${f(ow)}" stroke-linejoin="round"/>`);
  out.push(circ(pc(185, r * 0.12), r * 0.2, C.skinD, ow * 0.7));
  const eye = pc(18, r * 0.58);
  g.eye = eye;
  out.push(circ(eye, Math.max(1.2, r * 0.11), OUT));
  const m0 = pc(-38, r * 0.62), m1 = pc(-20, r * 0.78), mc = pc(-34, r * 0.82);
  out.push(`<path d="M${f(m0[0])},${f(m0[1])} Q${f(mc[0])},${f(mc[1])} ${f(m1[0])},${f(m1[1])}" fill="none" stroke="${OUT}" stroke-width="${f(Math.max(1, ow * 0.6))}" stroke-linecap="round"/>`);
  armSvg(g.na, true);
  return { svg: `<g class="figur">${out.join("")}</g>`, g };
}

/* figur garis (piktogram) untuk kepingan energi dan gambar mini */
function pict(o) {
  const g = humanGeom(Object.assign({ prop: DEWASA }, o));
  const H = g.H, w = o.w || H * 0.085, c = o.color || OUT;
  const s = (a) => `<polyline points="${pts(a)}" fill="none" stroke="${c}" stroke-width="${f(w)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<g class="piktogram">${s([g.fa.hand, g.fa.el, g.sh])}${s([g.fl.toe, g.fl.ank, g.fl.knee, g.hip])}${s([g.nl.toe, g.nl.ank, g.nl.knee, g.hip])}${s([g.hip, g.sh])}${s([g.sh, g.na.el, g.na.hand])}${circ(g.hc, H * 0.085, c)}</g>`;
}

/* ---------- benda ---------- */
function bottle(x, gy, h, opt) {
  opt = opt || {};
  const w = h * 0.42, ow = Math.max(2, h * 0.04);
  const bodyTop = gy - h * 0.72;
  return `<g class="kun-botol"${opt.rot ? ` transform="rotate(${opt.rot} ${f(x)} ${f(gy)})"` : ""}>` +
    `<path d="M${f(x - w / 2)},${f(gy)} L${f(x - w / 2)},${f(bodyTop + h * 0.08)} Q${f(x - w / 2)},${f(bodyTop)} ${f(x - w * 0.16)},${f(bodyTop - h * 0.1)} L${f(x - w * 0.16)},${f(gy - h * 0.9)} L${f(x + w * 0.16)},${f(gy - h * 0.9)} L${f(x + w * 0.16)},${f(bodyTop - h * 0.1)} Q${f(x + w / 2)},${f(bodyTop)} ${f(x + w / 2)},${f(bodyTop + h * 0.08)} L${f(x + w / 2)},${f(gy)} Z" fill="#d7eef8" stroke="${OUT}" stroke-width="${f(ow)}" stroke-linejoin="round"/>` +
    `<rect x="${f(x - w / 2 + ow / 2)}" y="${f(gy - h * 0.24)}" width="${f(w - ow)}" height="${f(h * 0.24 - ow / 2)}" fill="#7fc4e8"/>` +
    `<rect x="${f(x - w * 0.22)}" y="${f(gy - h)}" width="${f(w * 0.44)}" height="${f(h * 0.12)}" rx="${f(h * 0.03)}" fill="#f2b705" stroke="${OUT}" stroke-width="${f(ow)}"/>` +
    `<line x1="${f(x - w * 0.3)}" y1="${f(bodyTop + h * 0.12)}" x2="${f(x - w * 0.3)}" y2="${f(gy - h * 0.32)}" stroke="#ffffff" stroke-width="${f(ow * 1.2)}" stroke-linecap="round"/></g>`;
}
function beanbag(c, s, ow) {
  return `<g class="kantong-biji"><rect x="${f(c[0] - s / 2)}" y="${f(c[1] - s * 0.36)}" width="${f(s)}" height="${f(s * 0.72)}" rx="${f(s * 0.22)}" fill="#c99b62" stroke="${OUT}" stroke-width="${f(ow || 3)}"/>` +
    `<rect x="${f(c[0] - s * 0.36)}" y="${f(c[1] - s * 0.22)}" width="${f(s * 0.72)}" height="${f(s * 0.44)}" rx="${f(s * 0.14)}" fill="none" stroke="#7a5530" stroke-width="${f(Math.max(1, s * 0.04))}" stroke-dasharray="${f(s * 0.08)} ${f(s * 0.06)}"/></g>`;
}
/* jejak telapak kaki tampak atas; side: 1 = kanan, -1 = kiri */
function footprint(x, y, s, side, color) {
  const c = color || OUT, k = side || 1;
  const X = (v) => f(x + k * v * s), Y = (v) => f(y + v * s);
  const sole = `M${X(0)},${Y(-28)} C${X(13)},${Y(-29)} ${X(15)},${Y(-8)} ${X(11)},${Y(8)} C${X(8)},${Y(22)} ${X(9)},${Y(34)} ${X(-1)},${Y(35)} C${X(-11)},${Y(35)} ${X(-12)},${Y(21)} ${X(-11)},${Y(5)} C${X(-10)},${Y(-10)} ${X(-13)},${Y(-27)} ${X(0)},${Y(-28)} Z`;
  const toes = [[-7, -39, 6.4], [2, -42, 4.8], [8.6, -39.5, 4.2], [13, -34.5, 3.6], [15.6, -28.5, 3.1]];
  return `<g class="jejak"><path d="${sole}" fill="${c}"/>` + toes.map((t) => `<circle cx="${X(t[0])}" cy="${Y(t[1])}" r="${f(t[2] * s)}" fill="${c}"/>`).join("") + `</g>`;
}
function feet(x, y, n, s, color) {
  return n === 1 ? footprint(x, y, s, 1, color) : footprint(x - 15 * s, y, s, -1, color) + footprint(x + 15 * s, y, s, 1, color);
}

/* ---------- jempol 3D (satu-satunya unsur bergaya 3D) ---------- */
function thumbDefs(p) {
  return `<radialGradient id="${p}-skin" cx="30%" cy="25%" r="85%"><stop offset="0" stop-color="#ffe2c4"/><stop offset=".55" stop-color="#f6b98a"/><stop offset="1" stop-color="#d98a5c"/></radialGradient>` +
    `<linearGradient id="${p}-finger" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd7b5"/><stop offset="1" stop-color="#e19567"/></linearGradient>` +
    `<linearGradient id="${p}-thumb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe4cb"/><stop offset=".6" stop-color="#f5b384"/><stop offset="1" stop-color="#d6865a"/></linearGradient>` +
    `<radialGradient id="${p}-nail" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fff6f0"/><stop offset="1" stop-color="#f3c9b4"/></radialGradient>` +
    `<linearGradient id="${p}-cuff" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8fc1ff"/><stop offset="1" stop-color="#3d78c6"/></linearGradient>` +
    `<filter id="${p}-shadow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur in="SourceAlpha" stdDeviation="1.2"/><feOffset dx="1" dy="1.6" result="o"/><feComponentTransfer><feFuncA type="linear" slope=".35"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
}
/* rot 0 = ke atas, 90 = ke samping, 180 = ke bawah; diputar pada pusat kotak jempol agar tetap di dalam lingkaran */
function thumb3d(p, cx, cy, rot, s) {
  const st = "#b46f45";
  const u = (id) => `url(#${p}-${id})`;
  const fingers = [[-2, 3.8], [1.7, 3.8], [5.4, 3.8], [9.1, 3.5]].map((q) =>
    `<rect x="-11.5" y="${f(q[0] - 1.9)}" width="11.5" height="${q[1]}" rx="1.9" fill="${u("finger")}" stroke="${st}" stroke-width=".45"/><ellipse cx="-8.5" cy="${f(q[0] - 0.9)}" rx="2" ry=".55" fill="#ffffff" opacity=".55"/>`).join("");
  return `<g class="jempol-3d" filter="url(#${p}-shadow)"><g transform="translate(${f(cx)} ${f(cy)}) rotate(${rot}) scale(${s}) translate(-1 1.05)">` +
    `<rect x="7" y="-1.5" width="6.5" height="16" rx="2" fill="${u("cuff")}" stroke="#2f5f9e" stroke-width=".45"/>` +
    `<path d="M-3,-2.5 L7.5,-2.5 Q9.5,-2.5 9.5,0 L9.5,13 Q9.5,15.5 7,15.5 L-3,15.5 Z" fill="${u("skin")}" stroke="${st}" stroke-width=".45" stroke-linejoin="round"/>` +
    fingers +
    `<path d="M-3,-1.5 C-4.2,-7.5 -3.6,-13.5 0,-16 C2.8,-17.6 5.6,-15.4 5.3,-11.6 C5,-8 4,-5 4.2,-1.5 Z" fill="${u("thumb")}" stroke="${st}" stroke-width=".45" stroke-linejoin="round"/>` +
    `<ellipse cx="1.5" cy="-13.4" rx="2.3" ry="1.7" transform="rotate(-15 1.5 -13.4)" fill="${u("nail")}" stroke="#d9a07a" stroke-width=".35"/>` +
    `<ellipse cx="-1.4" cy="-9" rx=".8" ry="3.2" transform="rotate(8 -1.4 -9)" fill="#ffffff" opacity=".55"/>` +
    `<ellipse cx="3" cy="2.5" rx="3.2" ry="1.2" fill="#ffffff" opacity=".55"/>` +
    `<path d="M-1,-4.5 q2.2,1.1 4.4,0" fill="none" stroke="${st}" stroke-width=".5" stroke-linecap="round" opacity=".8"/></g></g>`;
}

/* ---------- dokumen SVG ---------- */
function svgFile(o) {
  const id = o.id;
  return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="${o.vb || `0 0 ${o.w} ${o.h}`}" width="${o.w}" height="${o.h}" role="img" aria-labelledby="${id}-title ${id}-desc" lang="id">\n` +
    `<title id="${id}-title">${esc(o.title)}</title>\n<desc id="${id}-desc">${esc(o.desc)}</desc>\n` +
    (o.comment ? `<!-- ${o.comment.replace(/--/g, "—")} -->\n` : "") +
    (o.defs ? `<defs>${o.defs}</defs>\n` : "") + o.body + `\n</svg>\n`;
}

/* kontras WCAG */
function lum(hex) {
  const c = hex.replace("#", "").match(/../g).map((x) => parseInt(x, 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function contrast(a, b) { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }

module.exports = { OUT, MARK, GLOW, FONT, RIBBON, f, esc, pts, add, sub, lerp, deg, V, line2, circ, text, band, arrow, angleArc, badge, glow, star,
  GURU, PENGAMAT, ANAK, DEWASA, ANAKP, POSE, humanGeom, human, pict, bottle, beanbag, footprint, feet, thumbDefs, thumb3d, svgFile, contrast };
