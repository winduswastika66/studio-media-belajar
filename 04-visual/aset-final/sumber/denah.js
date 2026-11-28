/* Denah tampak atas (gaya A) untuk 5 pos yang polanya penting + peta 5 pos & rotasi P1/P2 (K-POS).
   Legenda tetap: kun botol = titik oranye; garis kapur = putih bertepi gelap; tali = biru tua; simpai = cincin oranye-kuning;
   kardus = persegi cokelat; jalur gerak = garis putus-putus biru dengan panah; mulai = bendera hijau; akhir = bendera kotak-kotak. */
"use strict";
const L = require("./lib");
const I = require("./ikon");
const { OUT, MARK, f, pts, text, star, footprint } = L;

const GRASS = "#dcefc8", KUN = "#ef7d22", ROPE = "#16407a", RIVER = "#8fcbef", HOOP = "#f5a623", BOX = "#c99b62", PAD = "#52a447";
const HALO = ' stroke="#ffffff" stroke-width="7" stroke-linejoin="round" paint-order="stroke"';

const field = (w, h) => `<rect x="4" y="4" width="${w - 8}" height="${h - 8}" rx="26" fill="${GRASS}" stroke="${OUT}" stroke-width="5"/>`;
const kun = (x, y, r) => `<circle class="kun" cx="${f(x)}" cy="${f(y)}" r="${f(r || 12)}" fill="${KUN}" stroke="${OUT}" stroke-width="3.5"/>`;
function chalk(p, w) {
  w = w || 10;
  return `<polyline class="kapur" points="${pts(p)}" fill="none" stroke="${OUT}" stroke-width="${w + 5}" stroke-linecap="round" stroke-linejoin="round"/><polyline points="${pts(p)}" fill="none" stroke="#ffffff" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function rope(a, b) {
  return `<g class="tali"><line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${ROPE}" stroke-width="7" stroke-linecap="round"/>` +
    `<circle cx="${f(a[0])}" cy="${f(a[1])}" r="7" fill="#9aa0a8" stroke="${OUT}" stroke-width="2.5"/><circle cx="${f(b[0])}" cy="${f(b[1])}" r="7" fill="#9aa0a8" stroke="${OUT}" stroke-width="2.5"/></g>`;
}
/* jalur gerak putus-putus dengan panah di ujung; d = path SVG, tip & from = ujung dan titik sebelum ujung (arah panah) */
function route(d, tip, from, opt) {
  opt = opt || {};
  const w = opt.w || 6, hs = w * 2.8, a = Math.atan2(tip[1] - from[1], tip[0] - from[0]);
  const l = [tip[0] - hs * Math.cos(a - 0.5), tip[1] - hs * Math.sin(a - 0.5)], r = [tip[0] - hs * Math.cos(a + 0.5), tip[1] - hs * Math.sin(a + 0.5)];
  return `<g class="jalur"><path d="${d}" fill="none" stroke="#ffffff" stroke-width="${w + 5}" stroke-linecap="round" opacity=".8"/>` +
    `<path d="${d}" fill="none" stroke="${opt.color || MARK}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${opt.dash || "14 10"}"/>` +
    `<polygon points="${pts([tip, l, r])}" fill="${opt.color || MARK}" stroke="${opt.color || MARK}" stroke-width="3" stroke-linejoin="round"/></g>`;
}
/* garis ukur dengan ujung tegak dan label */
function dim(a, b, label, opt) {
  opt = opt || {};
  const dx = b[0] - a[0], dy = b[1] - a[1], Ln = Math.hypot(dx, dy), nx = -dy / Ln * 9, ny = dx / Ln * 9;
  const lp = opt.at || [(a[0] + b[0]) / 2 + (opt.ox || 0), (a[1] + b[1]) / 2 + (opt.oy == null ? -12 : opt.oy)];
  return `<g class="ukuran"><line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${OUT}" stroke-width="2.5"/>` +
    `<line x1="${f(a[0] - nx)}" y1="${f(a[1] - ny)}" x2="${f(a[0] + nx)}" y2="${f(a[1] + ny)}" stroke="${OUT}" stroke-width="2.5"/>` +
    `<line x1="${f(b[0] - nx)}" y1="${f(b[1] - ny)}" x2="${f(b[0] + nx)}" y2="${f(b[1] + ny)}" stroke="${OUT}" stroke-width="2.5"/>` +
    text(lp[0], lp[1], label, opt.size || 28, { weight: 800, anchor: opt.anchor, extra: HALO }) + `</g>`;
}
const lbl = (x, y, s, size, anchor) => text(x, y, s, size || 28, { weight: 800, anchor, extra: HALO });
function stars(x, y, n, r) { r = r || 15; let s = ""; for (let i = 0; i < n; i++) s += star(x + i * r * 2.1, y, r, true, 2.6); return `<g class="level">${s}</g>`; }
function flagStart(x, y) {
  return `<g class="mulai"><line x1="${x}" y1="${y + 22}" x2="${x}" y2="${y - 26}" stroke="${OUT}" stroke-width="4" stroke-linecap="round"/><polygon points="${x},${y - 26} ${x + 26},${y - 16} ${x},${y - 6}" fill="#2e7d32" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/></g>`;
}
function flagEnd(x, y) {
  let c = "";
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2 === 0) c += `<rect x="${x + i * 8}" y="${y - 26 + j * 9}" width="8" height="9" fill="${OUT}"/>`;
  return `<g class="akhir"><line x1="${x}" y1="${y + 22}" x2="${x}" y2="${y - 26}" stroke="${OUT}" stroke-width="4" stroke-linecap="round"/><rect x="${x}" y="${y - 26}" width="24" height="18" fill="#ffffff" stroke="${OUT}" stroke-width="3"/>${c}</g>`;
}
/* jejak tampak atas menghadap arah 'ang' (90 = ke kanan, 0 = ke atas) */
const fp = (x, y, s, side, ang) => `<g transform="rotate(${ang == null ? 90 : ang} ${f(x)} ${f(y)})">${footprint(x, y, s, side, OUT)}</g>`;
const pair = (x, y, s, ang) => {
  const a = ((ang == null ? 90 : ang) * Math.PI) / 180, ox = Math.cos(a) * 15 * s, oy = Math.sin(a) * 15 * s;
  return fp(x - ox, y - oy, s, -1, ang) + fp(x + ox, y + oy, s, 1, ang);
};
const child = (x, y, col) => `<circle cx="${x}" cy="${y}" r="13" fill="${col || "#f5c518"}" stroke="${OUT}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="6" fill="#3b2a20"/>`;
function beanbagTop(x, y) { return L.beanbag([x, y], 30, 3); }

/* ---------- 5 denah pos (600 × 600) ---------- */
const DENAH = {
  "P1-POS1": {
    nama: "Jembatan Sempit",
    alt: "Denah Jembatan Sempit dari atas: level satu bintang berjalan di antara dua garis kapur berjarak sekitar 30 cm; level dua dan tiga bintang berjalan di atas satu garis, level tiga bintang sambil membawa kantong biji di kepala; panjang jembatan sekitar 4 sampai 5 meter.",
    draw() {
      return field(600, 600) +
        stars(52, 92, 1) + chalk([[110, 140], [500, 140]]) + chalk([[110, 210], [500, 210]]) +
        route("M96,175 L520,175", [540, 175], [520, 175]) + flagStart(90, 175) + flagEnd(548, 175) +
        dim([530, 140], [530, 210], "±30 cm", { at: [520, 254], anchor: "middle" }) +
        stars(52, 330, 2) + stars(52, 390, 3) + beanbagTop(152, 392) +
        chalk([[110, 360], [500, 360]]) + route("M96,360 L520,360", [540, 360], [520, 360]) + flagStart(90, 360) + flagEnd(548, 360) +
        dim([110, 470], [500, 470], "±4–5 m", { oy: 40 }) +
        child(40, 175, "#52a447") + child(40, 360, "#ee8fb5");
    },
  },
  "P1-POS2": {
    nama: "Jalan Ular",
    alt: "Denah Jalan Ular dari atas: level satu bintang berkelok di antara kun botol berjarak sekitar 1,5 meter; level dua bintang kun berjarak sekitar 1 meter; level tiga bintang jalan cepat berkelok lalu kembali jalan mundur pelan di jalur samping yang kosong.",
    draw() {
      const row1 = [130, 225, 320, 415, 510], row2 = [130, 196, 262, 328, 394, 460];
      const zig = (xs, y, amp) => { let d = `M70,${y}`; let prev = 70; xs.forEach((x, i) => { const s = i % 2 ? amp : -amp; d += ` C${(prev + x) / 2},${y} ${(prev + x) / 2},${y + s} ${x},${y + s}`; prev = x; }); return d; };
      const d1 = zig(row1, 150, 46) + " L560,150", d2 = zig(row2, 340, 36) + " L520,340";
      return field(600, 600) +
        stars(40, 70, 1) + route(d1, [570, 150], [555, 150]) + row1.map((x) => kun(x, 150)).join("") + flagStart(66, 150) +
        dim([130, 225], [225, 225], "±1,5 m", { oy: 34 }) +
        stars(40, 270, 2) + route(d2, [530, 340], [515, 340]) + row2.map((x) => kun(x, 340)).join("") + flagStart(66, 340) +
        dim([130, 405], [196, 405], "±1 m", { oy: 34 }) +
        stars(40, 470, 3) + route("M500,520 L110,520", [92, 520], [110, 520], { dash: "8 8" }) + lbl(310, 562, "mundur pelan", 26) +
        `<path d="M520,360 q40,60 -6,150" fill="none" stroke="${MARK}" stroke-width="5" stroke-dasharray="8 8"/>`;
    },
  },
  "P1-POS4": {
    nama: "Tangga Kapur",
    alt: "Denah Tangga Kapur dari atas: tangga tujuh kotak kapur berukuran sekitar 40 kali 40 cm, satu jejak kaki di setiap kotak, anak antre di garis mulai, dan ruang keluar di ujung tangga.",
    draw() {
      const x0 = 250, w = 100, top = 120, n = 7, bh = 54;
      let lad = chalk([[x0, top], [x0, top + n * bh]]) + chalk([[x0 + w, top], [x0 + w, top + n * bh]]);
      for (let i = 0; i <= n; i++) lad += chalk([[x0, top + i * bh], [x0 + w, top + i * bh]], 8);
      let feet = "";
      for (let i = 0; i < n; i++) { const y = top + n * bh - (i + 0.5) * bh, side = i % 2 ? 1 : -1; feet += fp(x0 + w / 2 + side * 16, y + 4, 0.62, side, 0); }
      return field(600, 600) +
        `<rect x="${x0 - 40}" y="22" width="${w + 80}" height="76" rx="14" fill="#ffffff" opacity=".7" stroke="${OUT}" stroke-width="3" stroke-dasharray="10 8"/>` + lbl(x0 + w / 2, 70, "keluar", 28) +
        lad + feet + route(`M${x0 + w + 46},${top + n * bh} L${x0 + w + 46},${top + 20}`, [x0 + w + 46, top], [x0 + w + 46, top + 20]) +
        flagStart(x0 - 26, top + n * bh + 10) +
        child(x0 + w / 2, top + n * bh + 40, "#f5c518") + child(x0 + w / 2 - 34, top + n * bh + 52, "#3d7fd1") + child(x0 + w / 2 + 34, top + n * bh + 52, "#ee8fb5") +
        lbl(x0 - 70, top + n * bh + 58, "antre", 26, "end") +
        dim([x0, top + n * bh - bh], [x0 + w, top + n * bh - bh], "", {}) +
        lbl(x0 - 58, top + n * bh - bh / 2 + 10, "±40 cm", 26, "end") +
        dim([212, top], [212, top + n * bh - bh - 20], "", {}) + lbl(470, 420, "6–8 kotak", 26) +
        lbl(470, 300, "1 kaki", 26) + lbl(470, 332, "1 kotak", 26);
    },
  },
  "P2-POS1": {
    nama: "Lompat Sungai",
    alt: "Denah Lompat Sungai dari atas: tiga sungai dua tali berdampingan berjarak sekitar 1,5 meter, lebar 30, 45, dan 60 cm untuk satu, dua, dan tiga bintang; 2 sampai 3 langkah awalan, menolak satu kaki sebelum tali, mendarat dua kaki di seberang.",
    draw() {
      const lanes = [[110, 30, 1], [270, 45, 2], [430, 60, 3]];
      let s = field(600, 600);
      lanes.forEach(([y, cm, n]) => {
        const w = cm * 1.6, xc = 370, xa = xc - w / 2, xb = xc + w / 2;
        s += stars(36, y - 62, n, 13) +
          `<rect x="${f(xa)}" y="${y - 60}" width="${f(w)}" height="120" fill="${RIVER}"/>` + rope([xa, y - 60], [xa, y + 60]) + rope([xb, y - 60], [xb, y + 60]) +
          fp(120, y + 16, 0.7, -1) + fp(200, y - 16, 0.7, 1) + fp(xa - 50, y + 14, 0.7, -1) +
          L.badge([xa - 50, y - 38], "1", 15) + pair(xb + 62, y, 0.7) + L.badge([xb + 62, y - 46], "2", 15) +
          lbl(xc, y + 86, `${cm} cm`, 26);
      });
      s += route("M70,560 L540,560", [560, 560], [540, 560], { w: 5 }) + lbl(110, 548, "awalan 2–3 langkah", 22, "start") +
        dim([566, 110], [566, 270], "", {}) + lbl(560, 200, "±1,5 m", 22, "end");
      return s;
    },
  },
  "P2-POS3": {
    nama: "Loncat Katak",
    alt: "Denah Loncat Katak dari atas: garis kapur lurus sekitar 5 meter dengan tanda daun teratai setiap sekitar 50 cm; meloncat dua kaki dari daun ke daun; level satu bintang 3 loncatan, dua bintang 5 loncatan, tiga bintang 7 loncatan.",
    draw() {
      const y = 300, xs = Array.from({ length: 10 }, (_, i) => 80 + i * 50);
      let s = field(600, 600) + chalk([[60, y], [560, y]], 8);
      xs.forEach((x) => { s += `<ellipse cx="${x}" cy="${y}" rx="20" ry="17" fill="${PAD}" stroke="${OUT}" stroke-width="3"/><path d="M${x},${y} L${x + 14},${y - 10}" stroke="${OUT}" stroke-width="2.5"/>`; });
      for (let i = 0; i < 7; i++) { const a = xs[i], b = xs[i + 1]; s += `<path d="M${a + 6},${y - 22} Q${(a + b) / 2},${y - 70} ${b - 6},${y - 24}" fill="none" stroke="${MARK}" stroke-width="5" stroke-dasharray="8 7" stroke-linecap="round"/>`; }
      s += `<polygon points="${pts([[xs[7] - 4, y - 22], [xs[7] - 20, y - 30], [xs[7] - 10, y - 42]])}" fill="${MARK}"/>`;
      [[3, 1], [5, 2], [7, 3]].forEach(([k, n]) => {
        const x = xs[k];
        s += `<line x1="${x}" y1="${y + 22}" x2="${x}" y2="${y + 92 + n * 34}" stroke="${OUT}" stroke-width="3" stroke-dasharray="6 5"/>` + stars(x - (n - 1) * 15, y + 108 + n * 34, n, 14) + lbl(x, y + 76 + n * 34, `${k} kali`, 22);
      });
      s += pair(xs[0], y - 2, 0.3) + flagStart(40, y) +
        dim([80, 222], [130, 222], "±50 cm", { oy: -16, anchor: "start", at: [140, 230] }) + dim([60, 160], [560, 160], "±5 m", { oy: -16 }) +
        child(40, 400, "#3d7fd1") + child(40, 440, "#f5c518") + lbl(70, 480, "antre", 22, "start");
      return s;
    },
  },
};

/* ---------- simbol mini untuk peta pos (kotak 120 × 120, pusat 0,0) ---------- */
const MINI = {
  "P1-1": () => chalk([[-48, -18], [48, -18]], 7) + chalk([[-48, 18], [48, 18]], 7) + route("M-50,0 L40,0", [52, 0], [40, 0], { w: 4 }),
  "P1-2": () => route("M-54,0 C-40,-28 -26,-28 -16,0 S8,28 16,0 S40,-28 46,-4", [52, 6], [46, -4], { w: 4 }) + [-36, 0, 36].map((x) => kun(x, 0, 9)).join(""),
  "P1-3": () => kun(-44, 0, 9) + kun(44, 0, 9) + route("M-30,0 L28,0", [38, 0], [28, 0], { w: 4 }),
  "P1-4": () => { let s = chalk([[-50, -18], [50, -18]], 6) + chalk([[-50, 18], [50, 18]], 6); for (let x = -50; x <= 50; x += 20) s += chalk([[x, -18], [x, 18]], 5); return s; },
  "P1-5": () => kun(-46, 14, 8) + kun(46, 14, 8) + route("M-34,14 L30,14", [38, 14], [30, 14], { w: 4 }) + `<circle cx="0" cy="-30" r="12" fill="#f2b705" stroke="${OUT}" stroke-width="3"/><rect x="10" y="-40" width="14" height="18" rx="2" fill="#c99b62" stroke="${OUT}" stroke-width="2.5"/>`,
  "P2-1": () => `<rect x="-16" y="-44" width="32" height="88" fill="${RIVER}"/>` + rope([-16, -44], [-16, 44]) + rope([16, -44], [16, 44]),
  "P2-2": () => [-30, 0, 30].map((x) => `<circle cx="${x}" cy="0" r="14" fill="none" stroke="${OUT}" stroke-width="8"/><circle cx="${x}" cy="0" r="14" fill="none" stroke="${HOOP}" stroke-width="4"/>`).join(""),
  "P2-3": () => chalk([[-52, 0], [52, 0]], 5) + [-40, -20, 0, 20, 40].map((x) => `<ellipse cx="${x}" cy="0" rx="9" ry="8" fill="${PAD}" stroke="${OUT}" stroke-width="2.5"/>`).join(""),
  "P2-4": () => [[-34, 8], [0, 12], [34, 16]].map(([x, h]) => `<rect x="${x - h}" y="-26" width="${h * 2}" height="52" rx="3" fill="${BOX}" stroke="${OUT}" stroke-width="3"/><line x1="${x}" y1="-26" x2="${x}" y2="26" stroke="${OUT}" stroke-width="2"/>`).join(""),
  "P2-5": () => chalk([[-46, -30], [-46, 30]], 6) + [-12, 14, 40].map((x) => `<ellipse cx="${x}" cy="10" rx="11" ry="8" fill="none" stroke="${OUT}" stroke-width="3" stroke-dasharray="5 3"/>`).join("") + `<circle cx="10" cy="-32" r="11" fill="#f2b705" stroke="${OUT}" stroke-width="3"/><rect x="20" y="-42" width="13" height="16" rx="2" fill="#c99b62" stroke="${OUT}" stroke-width="2.5"/>`,
};

function peta(p) {
  const W = 800, H = 450, POS = [[150, 140], [400, 96], [650, 140], [585, 345], [215, 345]], C = [400, 230];
  let s = field(W, H);
  // panah rotasi searah jarum jam
  for (let i = 0; i < 5; i++) {
    const a = POS[i], b = POS[(i + 1) % 5];
    const dx = b[0] - a[0], dy = b[1] - a[1], Ln = Math.hypot(dx, dy), ux = dx / Ln, uy = dy / Ln;
    const s0 = [a[0] + ux * 80, a[1] + uy * 80], e = [b[0] - ux * 84, b[1] - uy * 84];
    const m = [(s0[0] + e[0]) / 2, (s0[1] + e[1]) / 2], ox = m[0] - C[0], oy = m[1] - C[1], ol = Math.hypot(ox, oy);
    const c = [m[0] + (ox / ol) * 34, m[1] + (oy / ol) * 34];
    const t = [e[0] - c[0], e[1] - c[1]], tl = Math.hypot(t[0], t[1]);
    const pre = [e[0] - (t[0] / tl) * 14, e[1] - (t[1] / tl) * 14];
    s += route(`M${f(s0[0])},${f(s0[1])} Q${f(c[0])},${f(c[1])} ${f(pre[0])},${f(pre[1])}`, e, pre, { w: 6 });
  }
  // simbol putar di tengah
  s += `<g class="putar"><circle cx="${C[0]}" cy="${C[1]}" r="46" fill="#ffffff" stroke="${OUT}" stroke-width="4"/>` +
    `<path d="M${C[0] - 24},${C[1] + 14} A28,28 0 1 1 ${C[0] + 22},${C[1] + 18}" fill="none" stroke="${MARK}" stroke-width="7" stroke-linecap="round"/>` +
    `<polygon points="${pts([[C[0] + 32, C[1] + 6], [C[0] + 12, C[1] + 28], [C[0] + 34, C[1] + 30]])}" fill="${MARK}" stroke="${MARK}" stroke-width="3" stroke-linejoin="round"/></g>`;
  POS.forEach(([x, y], i) => {
    s += `<g class="pos" id="pos-${i + 1}"><rect x="${x - 62}" y="${y - 62}" width="124" height="124" rx="18" fill="#ffffff" stroke="${OUT}" stroke-width="4"/>` +
      `<g transform="translate(${x} ${y + 6})">${MINI[`P${p}-${i + 1}`]()}</g>` +
      `<circle cx="${x - 58}" cy="${y - 58}" r="24" fill="${OUT}" stroke="#ffffff" stroke-width="3"/>` + text(x - 58, y - 47, String(i + 1), 30, { fill: "#ffffff", weight: 900 }) +
      `<g transform="translate(${x + 30} ${y - 90}) scale(0.38)">${I.teamIcon(i)}</g></g>`;
  });
  return s;
}
const PETA_ALT = {
  1: "Peta lapangan Pertemuan 1 dengan lima pos bernomor bergambar: dua garis jembatan, kun berkelok, lintasan lari antara dua kun, tangga kapur, dan lintasan lari dengan guru mengamati; ikon tim di pos awal masing-masing dan panah searah jarum jam.",
  2: "Peta lapangan Pertemuan 2 dengan lima pos bernomor bergambar: sungai dua tali, lingkaran simpai, garis katak, kardus rendah, dan pos guru dengan garis tolakan; ikon tim di pos awal masing-masing dan panah searah jarum jam.",
};

module.exports = { DENAH, peta, PETA_ALT };
