/* Ikon: keselamatan, tim, aturan, jempol 3D, tombol, bintang, kepingan energi, pos guru. Kotak dasar 160 × 160. */
"use strict";
const L = require("./lib");
const { OUT, MARK, f, pts, text, circ, human, arrow, angleArc, star, ANAK, ANAKP, GURU, PENGAMAT, pict, bottle, thumbDefs, thumb3d, lerp } = L;

const kid = (x, y, H, pose, col, extra) => human(Object.assign({ x, y, H, pose, prop: ANAKP, col: ANAK[col], pita: false, ow: 2.6 }, extra || {}));
const bgc = (fill) => `<circle cx="80" cy="80" r="74" fill="${fill}" stroke="${OUT}" stroke-width="4"/>`;
const ground = (y, x0, x1) => `<line x1="${x0 || 24}" y1="${y}" x2="${x1 || 136}" y2="${y}" stroke="${OUT}" stroke-width="3.5" stroke-linecap="round"/>`;
const SAFE_BG = "#fff3c4";

function whistle(cx, cy, s) {
  return `<g class="peluit" transform="translate(${cx} ${cy}) scale(${s})"><rect x="-2" y="-12" width="26" height="11" rx="3" fill="#c3cede" stroke="${OUT}" stroke-width="3"/>` +
    `<circle cx="-4" cy="2" r="13" fill="#c3cede" stroke="${OUT}" stroke-width="3"/><circle cx="-4" cy="2" r="4" fill="${OUT}"/>` +
    `<path d="M-16,-6 q-10,-10 -6,-22" fill="none" stroke="${OUT}" stroke-width="2.6" stroke-linecap="round"/></g>`;
}
function soundWaves(x, y, n, dir) {
  let s = "";
  for (let i = 0; i < n; i++) { const r = 8 + i * 8; s += `<path d="M${x + dir * r * 0.5},${y - r * 0.8} q${dir * r * 0.6},${r * 0.8} 0,${r * 1.6}" fill="none" stroke="${OUT}" stroke-width="3" stroke-linecap="round"/>`; }
  return s;
}

const SAFETY = {
  "IK-ANTRE": {
    alt: "Anak menunggu giliran di belakang garis.",
    draw() {
      return bgc(SAFE_BG) + ground(124) +
        `<polygon points="70,128 86,128 92,120 76,120" fill="#ffffff" stroke="${OUT}" stroke-width="2.6" stroke-linejoin="round"/>` +
        kid(50, 124, 82, "diri", 0).svg + kid(114, 124, 82, "jalan", 2).svg +
        arrow([92, 46], [110, 40], [130, 46], { w: 4, head: 11 });
    },
  },
  "IK-JARAK": {
    alt: "Dua anak berjarak, ada panah di antaranya.",
    draw() {
      return bgc(SAFE_BG) + ground(126) + kid(44, 126, 84, "diri", 1).svg + kid(116, 126, 84, "diri", 3, { flip: true }).svg +
        arrow([62, 78], [80, 78], [98, 78], { w: 4.5, head: 12, both: true });
    },
  },
  "IK-MATA": {
    alt: "Anak berlari sambil melihat ke depan.",
    draw() {
      const k = kid(62, 128, 88, "lari", 2);
      return bgc(SAFE_BG) + ground(128) + k.svg + arrow([k.g.eye[0] + 6, k.g.eye[1]], [k.g.eye[0] + 36, k.g.eye[1]], [140, k.g.eye[1]], { w: 4, head: 12, dash: "6 5" });
    },
  },
  "IK-PELUIT": {
    alt: "Peluit berbunyi dan anak berhenti diam.",
    draw() {
      return bgc(SAFE_BG) + ground(128, 60, 140) + whistle(42, 70, 1.15) + soundWaves(70, 64, 2, 1) +
        kid(108, 128, 92, "diri", 0).svg +
        `<path d="M84,74 v24 M134,74 v24" stroke="${OUT}" stroke-width="3" stroke-linecap="round"/>`;
    },
  },
  "IK-LUTUT": {
    alt: "Anak mendarat dengan dua kaki dan lutut menekuk.",
    draw() {
      const k = kid(78, 126, 96, "mendarat", 3);
      return bgc(SAFE_BG) + ground(126) + k.svg + angleArc(k.g.nl.knee, k.g.hip, k.g.nl.ank, 13, { w: 4 }) +
        `<path d="M40,118 l-10,-6 M42,108 l-12,-2 M118,118 l10,-6" stroke="${OUT}" stroke-width="3" stroke-linecap="round"/>`;
    },
  },
  "IK-ALAT": {
    alt: "Anak menegakkan kembali alat yang roboh sebelum giliran berikutnya.",
    draw() {
      const skin = ANAK[1].skin;
      return bgc(SAFE_BG) + ground(128) + bottle(70, 128, 70, { rot: -24 }) +
        // tangan dari kanan memegang badan botol
        `<path d="M146,96 L112,92 Q100,90 96,98 Q94,106 104,108 L118,110 Q108,114 110,120 Q114,126 124,122 L146,118 Z" fill="${skin}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>` +
        `<path d="M146,92 v30" stroke="${ANAK[1].shirt}" stroke-width="10"/>` +
        arrow([36, 100], [30, 56], [62, 40], { w: 4.5, head: 12 });
    },
  },
};

const TEAM = [
  { nama: "Matahari", warna: "#f5c518" },
  { nama: "Daun", warna: "#52a447" },
  { nama: "Ombak", warna: "#3d7fd1" },
  { nama: "Bunga", warna: "#ee8fb5" },
  { nama: "Batu", warna: "#9aa0a8" },
];
function teamSymbol(i, cx, cy, r) {
  const c = TEAM[i].warna, o = ` stroke="${OUT}" stroke-width="${f(r * 0.09)}" stroke-linejoin="round"`;
  if (i === 0) {
    let s = "";
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4, a1 = a - 0.2, a2 = a + 0.2;
      s += `<polygon points="${pts([[cx + Math.cos(a1) * r * 0.62, cy + Math.sin(a1) * r * 0.62], [cx + Math.cos(a) * r, cy + Math.sin(a) * r], [cx + Math.cos(a2) * r * 0.62, cy + Math.sin(a2) * r * 0.62]])}" fill="${c}"${o}/>`;
    }
    return s + `<circle cx="${cx}" cy="${cy}" r="${f(r * 0.52)}" fill="${c}"${o}/>`;
  }
  if (i === 1) return `<path d="M${f(cx - r * 0.7)},${f(cy + r * 0.7)} C${f(cx - r * 0.9)},${f(cy - r * 0.3)} ${f(cx - r * 0.1)},${f(cy - r)} ${f(cx + r * 0.8)},${f(cy - r * 0.8)} C${f(cx + r)},${f(cy + 0.1 * r)} ${f(cx + r * 0.2)},${f(cy + r * 0.85)} ${f(cx - r * 0.7)},${f(cy + r * 0.7)} Z" fill="${c}"${o}/>` +
    `<path d="M${f(cx - r * 0.85)},${f(cy + r * 0.85)} L${f(cx + r * 0.45)},${f(cy - r * 0.45)} M${f(cx - r * 0.1)},${f(cy + r * 0.1)} l${f(r * 0.35)},${f(r * 0.05)} M${f(cx + r * 0.15)},${f(cy - r * 0.15)} l${f(-r * 0.05)},${f(-r * 0.3)}" stroke="${OUT}" stroke-width="${f(r * 0.08)}" stroke-linecap="round"/>`;
  if (i === 2) return `<path d="M${f(cx - r)},${f(cy + r * 0.55)} C${f(cx - r * 0.9)},${f(cy - r * 0.5)} ${f(cx - r * 0.1)},${f(cy - r * 0.9)} ${f(cx + r * 0.3)},${f(cy - r * 0.45)} C${f(cx + r * 0.5)},${f(cy - r * 0.2)} ${f(cx + r * 0.25)},${f(cy + r * 0.1)} ${f(cx)},${f(cy - r * 0.05)} C${f(cx - r * 0.1)},${f(cy + r * 0.25)} ${f(cx + r * 0.5)},${f(cy + r * 0.3)} ${f(cx + r)},${f(cy + r * 0.1)} L${f(cx + r)},${f(cy + r * 0.55)} Z" fill="${c}"${o}/>` +
    `<path d="M${f(cx - r * 0.95)},${f(cy + r * 0.8)} q${f(r * 0.32)},${f(-r * 0.2)} ${f(r * 0.64)},0 t${f(r * 0.64)},0 t${f(r * 0.64)},0" fill="none" stroke="${c}" stroke-width="${f(r * 0.12)}" stroke-linecap="round"/>`;
  if (i === 3) {
    let s = "";
    for (let q = 0; q < 5; q++) { const b = (q * 2 * Math.PI) / 5 - Math.PI / 2; s += `<circle cx="${f(cx + Math.cos(b) * r * 0.55)}" cy="${f(cy + Math.sin(b) * r * 0.55)}" r="${f(r * 0.42)}" fill="${c}"${o}/>`; }
    return s + `<circle cx="${cx}" cy="${cy}" r="${f(r * 0.3)}" fill="#f5c518"${o}/>`;
  }
  return `<polygon points="${pts([[cx - r, cy + r * 0.6], [cx - r * 0.7, cy - r * 0.35], [cx - r * 0.1, cy - r * 0.75], [cx + r * 0.65, cy - r * 0.45], [cx + r, cy + r * 0.6]])}" fill="${c}"${o}/>` +
    `<path d="M${f(cx - r * 0.2)},${f(cy - r * 0.4)} l${f(r * 0.15)},${f(r * 0.35)} l${f(-r * 0.12)},${f(r * 0.25)} M${f(cx + r * 0.35)},${f(cy + r * 0.05)} l${f(r * 0.25)},${f(r * 0.1)}" fill="none" stroke="${OUT}" stroke-width="${f(r * 0.07)}" stroke-linecap="round"/>`;
}
function teamIcon(i) {
  return `<circle cx="80" cy="80" r="74" fill="#ffffff" stroke="${OUT}" stroke-width="4"/>` + teamSymbol(i, 74, 74, 48) +
    `<g class="nomor-tim"><circle cx="124" cy="124" r="26" fill="${OUT}" stroke="#ffffff" stroke-width="3"/>${text(124, 135, String(i + 1), 32, { fill: "#ffffff", weight: 900 })}</g>`;
}

const RULE_BG = "#efe8f8";
const RULES = {
  lihat: { alt: "Aturan Lihat: gambar mata.", draw() {
    return bgc(RULE_BG) + `<path d="M22,80 Q80,22 138,80 Q80,138 22,80 Z" fill="#ffffff" stroke="${OUT}" stroke-width="5" stroke-linejoin="round"/>` +
      `<circle cx="80" cy="80" r="24" fill="#5a7d3a" stroke="${OUT}" stroke-width="4"/><circle cx="80" cy="80" r="11" fill="${OUT}"/><circle cx="73" cy="73" r="5" fill="#ffffff"/>` +
      `<path d="M40,52 l-8,-10 M60,40 l-4,-12 M80,36 v-13 M100,40 l4,-12 M120,52 l8,-10" stroke="${OUT}" stroke-width="4" stroke-linecap="round"/>`;
  } },
  dengar: { alt: "Aturan Dengar: gambar telinga dan gelombang suara.", draw() {
    return bgc(RULE_BG) + `<path d="M58,118 C40,112 44,94 50,86 C36,70 40,34 74,30 C106,26 120,56 106,78 C98,90 88,92 86,104 C84,120 72,124 58,118 Z" fill="${ANAK[0].skin}" stroke="${OUT}" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M62,70 C60,52 92,48 92,66 C92,78 76,78 76,90" fill="none" stroke="${OUT}" stroke-width="4.5" stroke-linecap="round"/>` + soundWaves(118, 70, 2, 1);
  } },
  tenang: { alt: "Aturan Tenang: wajah dengan jari di bibir.", draw() {
    const sk = ANAK[3].skin;
    return bgc(RULE_BG) + `<circle cx="80" cy="76" r="48" fill="${sk}" stroke="${OUT}" stroke-width="5"/>` +
      `<path d="M34,64 Q40,24 80,26 Q122,26 126,64 Q104,46 80,48 Q56,46 34,64 Z" fill="${OUT}"/>` +
      `<circle cx="62" cy="72" r="5" fill="${OUT}"/><circle cx="98" cy="72" r="5" fill="${OUT}"/>` +
      `<path d="M66,98 h28" stroke="${OUT}" stroke-width="4.5" stroke-linecap="round"/>` +
      `<rect x="72" y="80" width="16" height="58" rx="8" fill="${sk}" stroke="${OUT}" stroke-width="4.5"/>` +
      `<rect x="62" y="122" width="36" height="26" rx="11" fill="${sk}" stroke="${OUT}" stroke-width="4.5"/>`;
  } },
  antre: { alt: "Aturan Antre: anak-anak berbaris satu per satu.", draw() {
    return bgc(RULE_BG) + ground(128) + kid(46, 128, 74, "diri", 3).svg + kid(80, 128, 78, "diri", 1).svg + kid(114, 128, 82, "diri", 0).svg;
  } },
};

/* jempol 3D */
const THUMBS = [
  { nama: "atas", rot: 0, warna: "#43a047", alt: "Jempol ke atas di dalam lingkaran hijau: sudah paham." },
  { nama: "samping", rot: 90, warna: "#f2b705", alt: "Jempol ke samping di dalam lingkaran kuning: sedikit paham." },
  { nama: "bawah", rot: 180, warna: "#ef6c00", alt: "Jempol ke bawah di dalam lingkaran oranye: belum paham." },
];
function thumbIcon(t, p) {
  return `<circle cx="80" cy="80" r="74" fill="${t.warna}" stroke="${OUT}" stroke-width="4"/><circle cx="80" cy="80" r="62" fill="#ffffff" opacity=".22"/>` + thumb3d(p, 80, 80, t.rot, 2.85);
}

/* tombol */
function tombolBenar(p) {
  return `<rect x="4" y="4" width="352" height="152" rx="34" fill="#dff2e3" stroke="#2c7a3d" stroke-width="7"/>` +
    `<circle cx="84" cy="80" r="58" fill="#43a047" stroke="${OUT}" stroke-width="4"/>` + thumb3d(p, 84, 80, 0, 2.2) +
    text(250, 102, "Benar", 64, { fill: "#1b4d27", weight: 900 });
}
function tombolUps() {
  return `<rect x="4" y="4" width="352" height="152" rx="34" fill="#ffe8d2" stroke="#9a4300" stroke-width="7"/>` +
    `<circle cx="84" cy="80" r="58" fill="#ef6c00" stroke="${OUT}" stroke-width="4"/>` +
    `<circle cx="84" cy="80" r="40" fill="#ffd9b0" stroke="${OUT}" stroke-width="4"/>` +
    `<rect x="62" y="56" width="16" height="5" rx="2" transform="rotate(14 70 58)" fill="${OUT}"/><rect x="90" y="52" width="16" height="5" rx="2" transform="rotate(-8 98 54)" fill="${OUT}"/>` +
    `<circle cx="70" cy="74" r="5.5" fill="${OUT}"/><circle cx="98" cy="72" r="4.5" fill="${OUT}"/>` +
    `<path d="M64,98 q5,-6 10,0 t10,0 t10,0 t10,0" fill="none" stroke="${OUT}" stroke-width="4" stroke-linecap="round"/>` +
    text(250, 102, "Ups", 64, { fill: "#6e2f00", weight: 900 });
}

/* kepingan energi */
const GEARS = [
  { nama: "jalan", label: "Jalan" }, { nama: "lari", label: "Lari" }, { nama: "lompat", label: "Lompat" },
  { nama: "loncat", label: "Loncat" }, { nama: "variasi", label: "Variasi" }, { nama: "kombinasi", label: "Kombinasi" },
];
function gearIcon(name, on) {
  const ink = on ? OUT : "#6b6478", teeth = 12, R = 64, r = 52, pp = [];
  for (let i = 0; i < teeth * 4; i++) {
    const a = (i / (teeth * 4)) * Math.PI * 2 - Math.PI / 2 - Math.PI / (teeth * 4);
    const rr = i % 4 === 1 || i % 4 === 2 ? R : r;
    pp.push([80 + Math.cos(a) * rr, 80 + Math.sin(a) * rr]);
  }
  let rays = "";
  if (on) for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4 + Math.PI / 8; rays += `<line x1="${f(80 + Math.cos(a) * 68)}" y1="${f(80 + Math.sin(a) * 68)}" x2="${f(80 + Math.cos(a) * 77)}" y2="${f(80 + Math.sin(a) * 77)}" stroke="${OUT}" stroke-width="4" stroke-linecap="round"/>`; }
  let ic = "";
  const P = (pose, x, y, H) => pict({ x, y, H, pose, color: ink, w: H * 0.1 });
  switch (name) {
    case "jalan": ic = P("jalan", 78, 112, 66); break;
    case "lari": ic = P("lari", 80, 112, 64) + `<path d="M40,72 h14 M36,86 h16" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`; break;
    case "lompat": ic = P("tolakSatu", 76, 112, 62) + `<path d="M104,108 l6,0" stroke="${ink}" stroke-width="0"/>` + text(112, 72, "1", 22, { fill: ink, weight: 900 }); break;
    case "loncat": ic = P("tolakDua", 80, 112, 62) + text(114, 72, "2", 22, { fill: ink, weight: 900 }); break;
    case "variasi": ic = `<polyline points="44,104 62,66 80,104 98,66 112,92" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<polygon points="122,96 106,98 114,84" fill="${ink}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`; break;
    case "kombinasi": ic = P("jalan", 58, 108, 46) + text(82, 92, "+", 28, { fill: ink, weight: 900 }) + P("tolakDua", 106, 108, 46); break;
  }
  return rays + `<polygon points="${pts(pp)}" fill="${on ? "#ffc93c" : "#d4cfdd"}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>` +
    `<circle cx="80" cy="80" r="44" fill="${on ? "#fff7dc" : "#f1eef5"}" stroke="${ink}" stroke-width="3.5"${on ? "" : ' stroke-dasharray="7 5"'}/>` + ic;
}

function posGuruIcon() {
  const t = human({ x: 74, y: 132, H: 110, pose: "pegangPapan", col: PENGAMAT, pita: false, ow: 2.6 });
  const h = t.g.na.hand;
  return `<circle cx="80" cy="80" r="74" fill="#e3f1f3" stroke="${OUT}" stroke-width="4"/>` + ground(132) + t.svg +
    `<g class="papan"><rect x="${f(h[0] - 4)}" y="${f(h[1] - 30)}" width="30" height="38" rx="3" fill="#c99b62" stroke="${OUT}" stroke-width="3"/>` +
    `<rect x="${f(h[0] + 1)}" y="${f(h[1] - 24)}" width="20" height="26" fill="#ffffff" stroke="${OUT}" stroke-width="1.5"/>` +
    `<path d="M${f(h[0] + 4)},${f(h[1] - 16)} l3,3 l6,-7 M${f(h[0] + 4)},${f(h[1] - 5)} h12" stroke="${OUT}" stroke-width="2" fill="none" stroke-linecap="round"/></g>` +
    L.circ(h, 4.5, PENGAMAT.skin, 2.4);
}

module.exports = { SAFETY, TEAM, teamIcon, teamSymbol, RULES, THUMBS, thumbIcon, tombolBenar, tombolUps, GEARS, gearIcon, posGuruIcon, kid, whistle };
