/* Kartu Langkah (12) + Kartu Jejak (2), SVG 4:3 (800 × 600) */
"use strict";
const L = require("./lib");
const { OUT, MARK, f, pts, text, human, humanGeom, arrow, angleArc, badge, glow, lerp, add, sub, line2, band, feet, circ, bottle } = L;

const GERAK = {
  JLN: { warna: "#2e7d32", nama: "Berjalan" },
  LRI: { warna: "#b34700", nama: "Berlari" },
  LMP: { warna: "#ad1457", nama: "Melompat" },
  LNC: { warna: "#6a1b9a", nama: "Meloncat" },
};
const BG = "#fffdf7", GROUND = "#e6f0d8";
const GY = 452; // garis tanah

const KARTU = [
  { kode: "KL-JLN-1", no: 1, kata: "Tegak", alt: "Langkah 1, Tegak: badan lurus dan mata melihat ke depan." },
  { kode: "KL-JLN-2", no: 2, kata: "Ayun", alt: "Langkah 2, Ayun: kaki berpita maju, tangan tanpa pita ikut maju." },
  { kode: "KL-JLN-3", no: 3, kata: "Tapak", alt: "Langkah 3, Tapak: tumit menapak dulu, lalu ujung kaki." },
  { kode: "KL-LRI-1", no: 1, kata: "Tekuk", alt: "Langkah 1, Tekuk: kedua lengan ditekuk." },
  { kode: "KL-LRI-2", no: 2, kata: "Ayun", alt: "Langkah 2, Ayun: lengan yang ditekuk berayun maju dan mundur." },
  { kode: "KL-LRI-3", no: 3, kata: "Terbang", alt: "Langkah 3, Terbang: sesaat kedua kaki tidak menyentuh tanah." },
  { kode: "KL-LMP-1", no: 1, kata: "Satu Kaki", alt: "Langkah 1, Satu Kaki: satu kaki mendorong tanah." },
  { kode: "KL-LMP-2", no: 2, kata: "Ayun", alt: "Langkah 2, Ayun: lengan diayun ke depan dan ke atas." },
  { kode: "KL-LMP-3", no: 3, kata: "Mendarat", alt: "Langkah 3, Mendarat: mendarat dengan dua kaki dan lutut menekuk." },
  { kode: "KL-LNC-1", no: 1, kata: "Tekuk", alt: "Langkah 1, Tekuk: lutut menekuk dan lengan ke belakang." },
  { kode: "KL-LNC-2", no: 2, kata: "Dua Kaki", alt: "Langkah 2, Dua Kaki: lengan diayun, dua kaki mendorong tanah bersama." },
  { kode: "KL-LNC-3", no: 3, kata: "Mendarat", alt: "Langkah 3, Mendarat: mendarat dengan dua kaki di dalam lingkaran, lutut menekuk." },
];
const DESKRIPSI = {
  "KL-JLN-1": "Gambar: orang dewasa tampak samping berdiri tegak, satu kaki mulai melangkah; garis putus-putus biru tegak lurus dari kepala ke kaki. Pita merah bergaris putih di pergelangan tangan dan kaki sisi yang menghadap penonton.",
  "KL-JLN-2": "Gambar: orang dewasa tampak samping melangkah; kaki berpita di depan, tangan tanpa pita di depan; panah lengkung biru pada tangan tanpa pita yang maju.",
  "KL-JLN-3": "Gambar dekat kaki tampak samping: tumit menyentuh tanah lebih dulu (tanda 1), ujung kaki menyusul (tanda 2, panah ke bawah); gambar kecil di lingkaran: telapak menapak rata.",
  "KL-LRI-1": "Gambar: orang dewasa siap berlari tampak samping, kedua siku menekuk kira-kira siku-siku; lengkung sudut biru di kedua siku.",
  "KL-LRI-2": "Gambar: orang dewasa berlari tampak samping, lengan menekuk berayun berlawanan dengan kaki; panah dua arah biru di lengan; kaki berpita maju bersama tangan tanpa pita.",
  "KL-LRI-3": "Gambar: orang dewasa berlari dengan kedua kaki melayang; garis tanah tebal, bayangan di tanah, dan garis-garis gerak di belakang.",
  "KL-LMP-1": "Gambar: orang dewasa tampak samping di depan sungai dua tali; kaki berpita menolak tanah dan disorot kuning dengan angka 1, kaki lain terangkat ke depan.",
  "KL-LMP-2": "Gambar: orang dewasa melayang di atas sungai dua tali, kedua lengan terayun ke depan-atas; panah lengkung biru dari belakang ke depan-atas.",
  "KL-LMP-3": "Gambar: orang dewasa mendarat di seberang sungai dengan dua kaki, lutut menekuk, lengan di depan; kedua kaki disorot kuning dengan angka 2 dan lengkung biru di lutut.",
  "KL-LNC-1": "Gambar: orang dewasa berdiri di depan simpai, lutut menekuk, badan condong, kedua lengan di belakang; lengkung biru di lutut dan panah kecil lengan ke belakang.",
  "KL-LNC-2": "Gambar: orang dewasa menolak dengan dua kaki bersamaan, lengan terayun ke depan-atas; kedua kaki disorot kuning dengan angka 2 dan panah lengan.",
  "KL-LNC-3": "Gambar: orang dewasa mendarat di dalam simpai dengan dua kaki bersamaan, lutut menekuk; kedua kaki disorot kuning dengan angka 2 dan lengkung biru di lutut.",
};

function frame(kode, no, kata, warna, inner) {
  return `<g id="kartu"><rect x="6" y="6" width="788" height="588" rx="40" fill="${BG}" stroke="${OUT}" stroke-width="6"/>` +
    `<rect x="9" y="${GY}" width="782" height="34" fill="${GROUND}"/>` +
    `<line x1="40" y1="${GY}" x2="760" y2="${GY}" stroke="${OUT}" stroke-width="5" stroke-linecap="round"/>` +
    `<g id="gambar">${inner}</g>` +
    `<g id="angka-langkah"><circle cx="92" cy="92" r="58" fill="${warna}" stroke="${OUT}" stroke-width="6"/>${text(92, 121, String(no), 84, { fill: "#ffffff", weight: 900 })}</g>` +
    `<g id="kata-kunci">${text(400, 560, kata, 78, { weight: 800 })}</g>` +
    `<g id="kode-aset">${text(766, 46, kode, 20, { anchor: "end", weight: 700, fill: "#5f566b" })}</g></g>`;
}
function motionLines(x, y, n, len, gap) {
  let s = "";
  for (let i = 0; i < n; i++) s += `<line x1="${f(x - len - i * 8)}" y1="${f(y + i * gap)}" x2="${f(x - i * 8)}" y2="${f(y + i * gap)}" stroke="#7a7186" stroke-width="7" stroke-linecap="round"/>`;
  return `<g class="garis-gerak">${s}</g>`;
}
function river(x1, x2) {
  return `<g class="sungai-tali"><rect x="${x1}" y="${GY - 3}" width="${x2 - x1}" height="22" fill="#8fcbef" stroke="${OUT}" stroke-width="3"/>` +
    `<path d="M${x1 + 12},${GY + 8} q10,-6 20,0 t20,0 t20,0 t20,0" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>` +
    circ([x1, GY + 2], 9, MARK, 3) + circ([x2, GY + 2], 9, MARK, 3) + `</g>`;
}
function hoopBack(cx) { return `<path d="M${cx - 95},${GY + 4} A95,16 0 0 1 ${cx + 95},${GY + 4}" fill="none" stroke="${OUT}" stroke-width="14"/><path d="M${cx - 95},${GY + 4} A95,16 0 0 1 ${cx + 95},${GY + 4}" fill="none" stroke="#f5a623" stroke-width="8"/>`; }
function hoopFront(cx) { return `<path d="M${cx - 95},${GY + 4} A95,16 0 0 0 ${cx + 95},${GY + 4}" fill="none" stroke="${OUT}" stroke-width="14"/><path d="M${cx - 95},${GY + 4} A95,16 0 0 0 ${cx + 95},${GY + 4}" fill="none" stroke="#f5a623" stroke-width="8"/>`; }
function feetGlow(g, both) {
  const ps = [lerp(g.nl.heel, g.nl.toe, 0.5)];
  if (both) ps.push(lerp(g.fl.heel, g.fl.toe, 0.5));
  const c = [ps.reduce((s, p) => s + p[0], 0) / ps.length, Math.max(...ps.map((p) => p[1]))];
  return glow([c[0], c[1] + 2], both ? 78 : 56, 22);
}

function stepImage(kode) {
  const UP = ["KL-LMP-2", "KL-LNC-2", "KL-LMP-1"].includes(kode), H = UP ? 320 : 368, X = 400;
  const o = (pose, extra) => Object.assign({ x: X, y: GY, H, pose }, extra || {});
  let s = "";
  switch (kode) {
    case "KL-JLN-1": {
      const { svg, g } = human(o("tegak"));
      const x = g.hc[0] - 6;
      s = `<line x1="${f(x)}" y1="${f(g.hc[1] - 44)}" x2="${f(x)}" y2="${GY - 4}" stroke="#ffffff" stroke-width="12" stroke-linecap="round"/>` + svg +
        `<line class="penanda" x1="${f(x)}" y1="${f(g.hc[1] - 44)}" x2="${f(x)}" y2="${GY - 4}" stroke="${MARK}" stroke-width="6" stroke-dasharray="16 12" stroke-linecap="round"/>` +
        arrow([g.eye[0] + 14, g.eye[1]], [g.eye[0] + 70, g.eye[1]], [g.eye[0] + 120, g.eye[1]], { w: 6, dash: "10 8" });
      break;
    }
    case "KL-JLN-2": {
      const { svg, g } = human(o("jalan"));
      const h = g.fa.hand;
      s = svg + arrow([h[0] - 74, h[1] + 6], [h[0] - 26, h[1] + 52], [h[0] + 18, h[1] + 34], { w: 7 });
      break;
    }
    case "KL-JLN-3": {
      // gambar dekat: betis + sepatu tampak samping, tumit menyentuh tanah dulu
      const A = [360, 330], fa = (20 * Math.PI) / 180;
      const rot = (v) => [v[0] * Math.cos(fa) + v[1] * Math.sin(fa), -v[0] * Math.sin(fa) + v[1] * Math.cos(fa)];
      let heel = add(A, rot([-46, 40])), toe = add(A, rot([190, 40]));
      const dy = GY - 30 - 4 - heel[1];
      const m = (p) => [p[0], p[1] + dy];
      const A2 = m(A); heel = m(heel); toe = m(toe);
      const knee = [A2[0] - 40, 150];
      s = line2([knee, A2], 92, L.GURU.pants, 5) + line2([heel, toe], 60, L.GURU.shoe, 5) +
        `<path d="M${f(heel[0] + 20)},${f(heel[1] + 22)} L${f(toe[0] - 10)},${f(toe[1] + 22)}" stroke="#cfd4de" stroke-width="6" stroke-linecap="round"/>` +
        band(lerp(knee, A2, 0.84), L.deg(sub(A2, knee)), 106, 26, 4) +
        badge([heel[0] - 52, GY - 40], "1", 26) + badge([toe[0] + 22, toe[1] - 60], "2", 26) +
        arrow([toe[0] + 22, toe[1] - 22], [toe[0] + 34, GY - 40], [toe[0] + 20, GY - 8], { w: 7 }) +
        // inset: telapak rata
        `<g class="inset"><circle cx="650" cy="196" r="94" fill="#ffffff" stroke="${OUT}" stroke-width="5"/>` +
        `<line x1="574" y1="248" x2="726" y2="248" stroke="${OUT}" stroke-width="4" stroke-linecap="round"/>` +
        line2([[628, 130], [632, 214]], 34, L.GURU.pants, 3) + line2([[602, 232], [700, 232]], 24, L.GURU.shoe, 3) +
        band([631, 200], 87, 40, 10, 2) +
        circ([600, 248], 8, MARK, 2.5, ' stroke="#ffffff"') + circ([702, 248], 8, MARK, 2.5, ' stroke="#ffffff"') + `</g>`;
      break;
    }
    case "KL-LRI-1": {
      const { svg, g } = human(o("siapLari"));
      s = svg + angleArc(g.na.el, g.sh, g.na.hand, 30) + angleArc(g.fa.el, g.sh, g.fa.hand, 30);
      break;
    }
    case "KL-LRI-2": {
      const { svg, g } = human(o("lari", { x: 380 }));
      const e = g.na.el;
      s = svg + arrow([e[0] - 40, e[1] + 60], [e[0] - 10, e[1] + 120], [e[0] + 70, e[1] + 92], { both: true, w: 7 }) +
        arrow([g.fa.hand[0] - 10, g.fa.hand[1] - 40], [g.fa.hand[0] + 40, g.fa.hand[1] - 30], [g.fa.hand[0] + 56, g.fa.hand[1] + 26], { both: true, w: 7 });
      break;
    }
    case "KL-LRI-3": {
      const { svg, g } = human(o("terbang", { x: 420 }));
      s = `<ellipse cx="${f(g.hip[0])}" cy="${GY + 6}" rx="74" ry="11" fill="${OUT}" opacity=".35"/>` +
        `<line x1="200" y1="${GY}" x2="640" y2="${GY}" stroke="${OUT}" stroke-width="12" stroke-linecap="round"/>` +
        motionLines(g.hip[0] - 120, g.sh[1] + 20, 3, 70, 46) + svg +
        arrow([g.hip[0] + 110, GY - 4], [g.hip[0] + 120, GY - 30], [g.hip[0] + 112, GY - 62], { both: true, w: 6 });
      break;
    }
    case "KL-LMP-1": {
      const geo = humanGeom(o("tolakSatu", { x: 300 }));
      const { svg, g } = human(o("tolakSatu", { x: 300 }));
      s = river(500, 640) + feetGlow(geo, false) + svg + badge([g.nl.toe[0] + 40, GY - 46], "1", 24);
      break;
    }
    case "KL-LMP-2": {
      const { svg, g } = human(o("layangLompat", { x: 420, }));
      const h = g.na.hand;
      s = river(340, 500) + svg + arrow([g.hip[0] - 90, g.hip[1] + 10], [g.hip[0] - 120, g.sh[1] - 130], [h[0] - 10, h[1] - 50], { w: 7 });
      break;
    }
    case "KL-LMP-3": {
      const geo = humanGeom(o("mendarat", { x: 500 }));
      const { svg, g } = human(o("mendarat", { x: 500 }));
      s = river(170, 310) + feetGlow(geo, true) + svg + angleArc(g.nl.knee, g.hip, g.nl.ank, 34) + badge([g.nl.toe[0] + 50, GY - 46], "2", 24);
      break;
    }
    case "KL-LNC-1": {
      const { svg, g } = human(o("tekukLoncat", { x: 300 }));
      s = hoopBack(560) + hoopFront(560) + svg + angleArc(g.nl.knee, g.hip, g.nl.ank, 34) +
        arrow([g.na.hand[0] + 30, g.na.hand[1] - 40], [g.na.hand[0] - 10, g.na.hand[1] - 46], [g.na.hand[0] - 34, g.na.hand[1] - 16], { w: 6 });
      break;
    }
    case "KL-LNC-2": {
      const geo = humanGeom(o("tolakDua", { x: 330 }));
      const { svg, g } = human(o("tolakDua", { x: 330 }));
      s = hoopBack(590) + hoopFront(590) + feetGlow(geo, true) + svg + badge([g.fl.heel[0] - 52, GY - 40], "2", 24) +
        arrow([g.hip[0] - 80, g.hip[1] + 40], [g.hip[0] - 120, g.sh[1] - 120], [g.na.hand[0] - 30, g.na.hand[1] - 30], { w: 7 });
      break;
    }
    case "KL-LNC-3": {
      const geo = humanGeom(o("mendarat", { x: 430 }));
      const { svg, g } = human(o("mendarat", { x: 430 }));
      s = hoopBack(450) + feetGlow(geo, true) + svg + hoopFront(450) + angleArc(g.nl.knee, g.hip, g.nl.ank, 34) + badge([600, GY - 60], "2", 24);
      break;
    }
  }
  return s;
}

function kartuLangkah(k) {
  const jenis = k.kode.split("-")[1];
  const G = GERAK[jenis];
  const body = frame(k.kode, k.no, k.kata, G.warna, stepImage(k.kode));
  return L.svgFile({ id: k.kode.toLowerCase(), w: 800, h: 600, title: k.alt, desc: `${k.kode} — kartu langkah ${G.nama}. ${DESKRIPSI[k.kode]} Model: guru dewasa (bukan Movira).`, body });
}

const JEJAK = [
  { kode: "JJK-12", teks: "1 → 2", a: 1, alt: "Jejak melompat: satu jejak kaki, lalu dua jejak kaki.", bingkai: "bulat", warna: GERAK.LMP.warna },
  { kode: "JJK-22", teks: "2 → 2", a: 2, alt: "Jejak meloncat: dua jejak kaki, lalu dua jejak kaki.", bingkai: "persegi", warna: GERAK.LNC.warna },
];
function kartuJejak(j) {
  const rx = j.bingkai === "bulat" ? 260 : 10;
  const body = `<g id="kartu"><rect x="8" y="8" width="784" height="584" rx="${rx}" fill="${BG}" stroke="${OUT}" stroke-width="8"/>` +
    `<rect x="26" y="26" width="748" height="548" rx="${j.bingkai === "bulat" ? 244 : 4}" fill="none" stroke="${j.warna}" stroke-width="10"/>` +
    `<g id="jejak-awal">${feet(j.a === 1 ? 210 : 200, 250, j.a, 2.6)}</g>` +
    arrow([310, 250], [400, 250], [480, 250], { w: 12, head: 32, color: OUT, halo: false }) +
    `<g id="jejak-akhir">${feet(600, 250, 2, 2.6)}</g>` +
    `<g id="teks-jejak">${text(400, 500, j.teks, 110, { weight: 900 })}</g>` +
    `<g id="kode-aset">${text(400, 548, j.kode, 20, { weight: 700, fill: "#5f566b" })}</g></g>`;
  return L.svgFile({ id: j.kode.toLowerCase(), w: 800, h: 600, title: j.alt, desc: `${j.kode} — kartu jejak (${j.bingkai === "bulat" ? "bingkai bulat" : "bingkai persegi"}). Dibedakan dengan jumlah jejak dan bentuk bingkai, bukan hanya warna. Teks grafis: ${j.teks}.`, body });
}

module.exports = { KARTU, JEJAK, GERAK, kartuLangkah, kartuJejak, stepImage, river, hoopBack, hoopFront, motionLines, GY };
