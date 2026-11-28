/* Rig Movira gaya A (tampak depan), berlapis untuk animasi.
   kiri/kanan pada nama lapisan = sisi tubuh Movira sendiri (bukan sisi penonton).
   Sisi KIRI Movira tampak di KANAN penonton dan memakai pita (gelang lakban merah bergaris putih). */
"use strict";
const L = require("./lib");
const { OUT, f, pts, add, V, deg, lerp, band } = L;

const C = { body: "#6a4c9c", lid: "#8466b8", dark: "#4f3678", face: "#f3e6c8", cap: "#f4f6fa", metal: "#c3cede", glove: "#f08a5d", kardus: "#c99b62", sandal: "#9ccf3b", pen: "#e5533d", tape: "#d8ceb6", grilleLine: "#ffd24d" };
const LAMP = { kuning: "#ffd24d", biru: "#9fd6f2", merahmuda: "#f6a6c8", putih: "#ffffff", redup: "#d9d3e3" };
const SW = 3;

function zig(a, b, n, amp) {
  const dx = b[0] - a[0], dy = b[1] - a[1], Ln = Math.hypot(dx, dy) || 1, nx = -dy / Ln, ny = dx / Ln, p = [a];
  for (let i = 1; i < n * 2; i++) { const t = i / (n * 2), s = (i % 2 ? 1 : -1) * amp; p.push([a[0] + dx * t + nx * s, a[1] + dy * t + ny * s]); }
  p.push(b);
  return pts(p);
}
const st = (w) => ` stroke="${OUT}" stroke-width="${f(w || SW)}" stroke-linejoin="round" stroke-linecap="round"`;

/* titik sendi saat istirahat (pose netral) */
const ARM = {
  kanan: { sh: [60, 102], u: -30, fo: -5, Lu: 27.8, Lf: 22.1 },
  kiri: { sh: [140, 102], u: 30, fo: 5, Lu: 27.8, Lf: 22.1 },
};
const LEG = {
  kanan: { hip: [88, 165], t: -6.8, s: -2.4, Lt: 25.2, Ls: 24 },
  kiri: { hip: [112, 165], t: 6.8, s: 2.4, Lt: 25.2, Ls: 24 },
};
for (const k in ARM) { const a = ARM[k]; a.el = add(a.sh, V(a.u, a.Lu)); a.hand = add(a.el, V(a.fo, a.Lf)); }
for (const k in LEG) { const l = LEG[k]; l.knee = add(l.hip, V(l.t, l.Lt)); l.ank = add(l.knee, V(l.s, l.Ls)); }

const PIVOTS = [];
function pv(id, p, note) { PIVOTS.push([id, p, note]); return ` data-pivot="${f(p[0])} ${f(p[1])}"`; }
function rot(theta, p) { return Math.abs(theta) < 0.01 ? "" : ` transform="rotate(${f(theta)} ${f(p[0])} ${f(p[1])})"`; }

function armSvg(side, pose) {
  const a = ARM[side];
  const nu = pose ? pose[0] : a.u, nf = pose ? pose[1] : a.fo;
  const thU = a.u - nu, thF = (a.fo - nf) - thU;
  const fingerDir = V(a.fo, 1);
  const fingers = [-4.5, 0, 4.5].map((d) => {
    const perp = [fingerDir[1], -fingerDir[0]];
    const c = add(a.hand, [fingerDir[0] * 8 + perp[0] * d, fingerDir[1] * 8 + perp[1] * d]);
    return `<ellipse cx="${f(c[0])}" cy="${f(c[1])}" rx="2.4" ry="4" transform="rotate(${f(-a.fo)} ${f(c[0])} ${f(c[1])})" fill="${C.glove}"${st(1.8)}/>`;
  }).join("");
  const pita = side === "kiri"
    ? `<g id="pita-tangan">${band(lerp(a.el, a.hand, 0.68), deg([a.hand[0] - a.el[0], a.hand[1] - a.el[1]]), 13, 7, 1.5)}</g>` : "";
  return `<g id="lengan-${side}">` +
    `<g id="lengan-atas-${side}"${pv("lengan-atas-" + side, a.sh, "bahu")}${rot(thU, a.sh)}>` +
    `<polyline points="${zig(a.sh, a.el, 3, 3.4)}" fill="none" stroke="${OUT}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<g id="lengan-bawah-${side}"${pv("lengan-bawah-" + side, a.el, "siku")}${rot(thF, a.el)}>` +
    `<polyline points="${zig(a.el, a.hand, 3, 3.4)}" fill="none" stroke="${OUT}" stroke-width="2.6" stroke-linejoin="round"/>` + pita +
    `<g id="tangan-${side}"${pv("tangan-" + side, a.hand, "pergelangan tangan")}><circle cx="${f(a.hand[0])}" cy="${f(a.hand[1])}" r="8" fill="${C.glove}"${st()}/>${fingers}</g>` +
    `</g>` +
    `<g id="siku-${side}"><circle cx="${f(a.el[0])}" cy="${f(a.el[1])}" r="6" fill="${C.metal}"${st()}/></g>` +
    `</g></g>`;
}

function legSvg(side, pose) {
  const l = LEG[side];
  const nt = pose ? pose[0] : l.t, ns = pose ? pose[1] : l.s;
  const thT = l.t - nt, thS = (l.s - ns) - thT;
  const thF = pose && pose[2] ? pose[2] : 0;
  const lift = pose && pose[3] ? pose[3] : 0;
  const dx = side === "kanan" ? -3 : 3;
  const sandal = `<g id="sandal-${side}"${pv("sandal-" + side, l.ank, "pergelangan kaki")}${rot(thF, l.ank)}>` +
    `<ellipse cx="${f(l.ank[0] + dx)}" cy="${f(l.ank[1] + 6)}" rx="15" ry="5.5" fill="${C.sandal}"${st()}/>` +
    `<path d="M${f(l.ank[0] - 4)},${f(l.ank[1] + 6)} L${f(l.ank[0])},${f(l.ank[1] + 1)} L${f(l.ank[0] + 4)},${f(l.ank[1] + 6)}" fill="none" stroke="${OUT}" stroke-width="1.8" stroke-linecap="round"/></g>`;
  const seg = (a, b) => `<polyline points="${pts([a, b])}" fill="none" stroke="${OUT}" stroke-width="${13 + SW * 2}" stroke-linecap="round"/><polyline points="${pts([a, b])}" fill="none" stroke="${C.kardus}" stroke-width="13" stroke-linecap="round"/>`;
  const pita = side === "kiri" ? `<g id="pita-kaki">${band(lerp(l.knee, l.ank, 0.7), deg([l.ank[0] - l.knee[0], l.ank[1] - l.knee[1]]), 20, 7, 1.5)}</g>` : "";
  return `<g id="kaki-${side}"${lift ? ` transform="translate(0 ${f(-lift)})"` : ""}>` +
    `<g id="kaki-atas-${side}"${pv("kaki-atas-" + side, l.hip, "pinggul")}${rot(thT, l.hip)}>` + seg(l.hip, l.knee) +
    `<g id="kaki-bawah-${side}"${pv("kaki-bawah-" + side, l.knee, "lutut")}${rot(thS, l.knee)}>` + seg(l.knee, l.ank) + pita + sandal + `</g>` +
    `<g id="lutut-${side}"><circle cx="${f(l.knee[0])}" cy="${f(l.knee[1])}" r="7" fill="${C.metal}"${st()}/></g>` +
    `</g></g>`;
}

function mouth(shape) {
  const lines = (ys, x0, x1) => ys.map((y, i) => `<line id="mulut-garis-${i + 1}" x1="${f(x0[i])}" y1="${f(y)}" x2="${f(x1[i])}" y2="${f(y)}" stroke="${C.grilleLine}" stroke-width="1.6" stroke-linecap="round"/>`).join("");
  switch (shape) {
    case "senyum": return `<path d="M88,123 H112 V125 Q112,135 100,135 Q88,135 88,125 Z" fill="${OUT}"/>` + lines([126, 129.5, 132.5], [91, 92, 95], [109, 108, 105]);
    case "lebar": return `<path d="M84,121 H116 V124 Q116,140 100,140 Q84,140 84,124 Z" fill="${OUT}"/>` + lines([125, 129, 133, 136.5], [87, 88, 90, 95], [113, 112, 110, 105]);
    case "o": return `<ellipse cx="100" cy="128.5" rx="7" ry="8.5" fill="${OUT}"/>` + lines([125, 128.5, 132], [96, 94.5, 96], [104, 105.5, 104]);
    case "kecil": return `<rect x="97" y="125" width="13" height="6" rx="2" fill="${OUT}"/>` + lines([128], [99.5], [107.5]);
    case "sedih": return `<path d="M92,132 H108 V131 Q108,124.5 100,124.5 Q92,124.5 92,131 Z" fill="${OUT}"/>` + lines([129.5], [95], [105]);
    case "miring": return `<g transform="rotate(-10 100 127.5)"><rect x="88" y="123" width="24" height="9" rx="3" fill="${OUT}"/>${lines([126, 129.5], [91, 91], [109, 109])}</g>`;
    default: return `<rect x="88" y="123" width="24" height="9" rx="3" fill="${OUT}"/>` + lines([126, 129.5], [91, 91], [109, 109]);
  }
}

function eye(id, c, R, pr, e) {
  // e: {dx,dy,scale,lid}
  const dx = e.dx || 0, dy = e.dy || 0, s = e.scale || 1, closed = e.lid === "senang";
  const pc = [c[0] + dx, c[1] + dy];
  return `<g id="mata-${id}"><circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="${C.cap}"${st()} stroke-dasharray="3 1.6"/>` +
    `<g id="pupil-${id}"${closed ? ' style="display:none"' : ""}><circle cx="${f(pc[0])}" cy="${f(pc[1])}" r="${f(pr * s)}" fill="${OUT}"/>` +
    `<circle cx="${f(pc[0] - pr * s * 0.4)}" cy="${f(pc[1] - pr * s * 0.4)}" r="${f(pr * s * 0.35)}" fill="#ffffff"/></g>` +
    `<g id="kelopak-${id}"${closed ? "" : ' style="display:none"'}><path d="M${f(c[0] - R * 0.62)},${f(c[1] + 2)} Q${c[0]},${f(c[1] - R * 0.75)} ${f(c[0] + R * 0.62)},${f(c[1] + 2)}" fill="none" stroke="${OUT}" stroke-width="2.8" stroke-linecap="round"/></g></g>`;
}

/* ekspresi: alis [dy, rot] untuk alis-kanan (kiri penonton) & alis-kiri; mata besar/kecil; mulut; lampu; lengan/kaki */
const EXPR = {
  netral: { bR: [0, -8], bL: [0, 8], eB: {}, eK: {}, mouth: "normal", lamp: "kuning" },
  senang: { bR: [-4, -3], bL: [-4, 3], eB: {}, eK: {}, mouth: "senyum", lamp: "kuning", arms: { kiri: [138, 160] } },
  penasaran: { bR: [-7, -12], bL: [0, -3], eB: { dx: 2, dy: -2 }, eK: { dx: 2, dy: -2 }, mouth: "o", lamp: "biru", arms: { kiri: [70, 95] }, tilt: -4 },
  "bingung-ramah": { bR: [-5, 12], bL: [1, -12], eB: { dx: -2 }, eK: { dy: -2 }, mouth: "miring", lamp: "biru", arms: { kiri: [150, -120] }, tilt: 3 },
  "kaget-oleng": { bR: [-8, -4], bL: [-8, 4], eB: { scale: 0.6 }, eK: { scale: 0.6 }, mouth: "o", lamp: "merahmuda", arms: { kanan: [-120, -150], kiri: [110, 140] }, tilt: 9, efek: "oleng" },
  bangga: { bR: [-4, -4], bL: [-4, 4], eB: { lid: "senang" }, eK: { lid: "senang" }, mouth: "senyum", lamp: "merahmuda", sinar: true, arms: { kanan: [-72, 38], kiri: [72, -38] } },
  "sedih-kecil": { bR: [-1, -16], bL: [-1, 16], eB: { dy: 2 }, eK: { dy: 2 }, mouth: "sedih", lamp: "redup", arms: { kanan: [-12, -2], kiri: [12, 2] }, antena: 24 },
  semangat: { bR: [-5, 10], bL: [-5, -10], eB: { scale: 1.12 }, eK: { scale: 1.12 }, mouth: "lebar", lamp: "kuning", sinar: true, arms: { kanan: [-150, -170], kiri: [150, 170] }, efek: "kilau" },
  berpikir: { bR: [-6, -10], bL: [2, 6], eB: { dx: -2, dy: -2.5 }, eK: { dx: -2, dy: -2.5 }, mouth: "kecil", lamp: "biru", arms: { kiri: [21, -75] }, efek: "pikir" },
};
const POSES = {
  "ups-lengan-kaku": Object.assign({}, EXPR.senang, { arms: { kanan: [-16, -16], kiri: [16, 16] }, legs: { kiri: [16, -14, 0, 14] }, efek: "kaku" }),
  "ups-mendarat-oleng": Object.assign({}, EXPR["kaget-oleng"], { arms: { kanan: [-115, -150], kiri: [105, 135] }, legs: { kiri: [52, 12, 18, 16] }, tilt: 14, efek: "oleng-kaki" }),
};

function efek(kind) {
  const mk = (d) => `<path d="${d}" fill="none" stroke="${OUT}" stroke-width="3" stroke-linecap="round"/>`;
  switch (kind) {
    case "oleng": return mk("M30,70 q-8,10 0,20") + mk("M20,64 q-10,16 0,32") + mk("M172,180 q8,10 0,20");
    case "oleng-kaki": return mk("M54,222 q-8,-6 -16,0") + mk("M58,232 q-12,-8 -24,0") + mk("M170,70 q8,10 0,20") + mk("M180,62 q10,16 0,32");
    case "kaku": return mk("M30,110 v36") + mk("M22,116 v24") + mk("M170,110 v36") + mk("M178,116 v24");
    case "kilau": return [[34, 40], [168, 34], [178, 120]].map((p) => `<path d="M${p[0]},${p[1] - 9} L${p[0] + 3},${p[1] - 3} L${p[0] + 9},${p[1]} L${p[0] + 3},${p[1] + 3} L${p[0]},${p[1] + 9} L${p[0] - 3},${p[1] + 3} L${p[0] - 9},${p[1]} L${p[0] - 3},${p[1] - 3} Z" fill="#ffd24d" stroke="${OUT}" stroke-width="2.2" stroke-linejoin="round"/>`).join("");
    case "pikir": return `<circle cx="150" cy="62" r="4" fill="#ffffff"${st(2.4)}/><circle cx="162" cy="48" r="6" fill="#ffffff"${st(2.4)}/><circle cx="178" cy="30" r="9" fill="#ffffff"${st(2.4)}/>`;
    default: return "";
  }
}

function movira(name) {
  PIVOTS.length = 0;
  const e = EXPR[name] || POSES[name];
  const arms = e.arms || {}, legs = e.legs || {};
  const tiltP = [100, 222];
  const brow = (id, x, y, w, base, cx, spec) => {
    const dy = spec[0], r = spec[1];
    return `<g id="alis-${id}"${pv("alis-" + id, [cx, 96], "tengah alis")}${dy ? ` transform="translate(0 ${dy})"` : ""}><rect x="${x}" y="${y}" width="${w}" height="4.5" rx="1.5" transform="rotate(${r} ${cx} 96)" fill="${C.tape}"${st(1.2)}/></g>`;
  };
  const lampFill = LAMP[e.lamp] || LAMP.kuning;
  const rays = [];
  for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4; rays.push(`<line x1="${f(100 + Math.cos(a) * 14)}" y1="${f(151 + Math.sin(a) * 14)}" x2="${f(100 + Math.cos(a) * 19)}" y2="${f(151 + Math.sin(a) * 19)}" stroke="${OUT}" stroke-width="2.4" stroke-linecap="round"/>`); }
  const body =
    `<g id="movira">` +
    `<g id="bayangan"><ellipse cx="100" cy="226" rx="46" ry="6" fill="${OUT}" opacity=".12"/></g>` +
    `<g id="tubuh"${pv("tubuh", tiltP, "titik oleng/miring (di antara telapak)")}${e.tilt ? ` transform="rotate(${e.tilt} ${tiltP[0]} ${tiltP[1]})"` : ""}>` +
    legSvg("kanan", legs.kanan) + legSvg("kiri", legs.kiri) +
    `<g id="badan"><rect x="58" y="80" width="84" height="88" rx="12" fill="${C.body}"${st()}/>` +
    `<ellipse cx="100" cy="167" rx="42" ry="6" fill="${C.dark}"${st(2.1)}/><line x1="58" y1="90" x2="142" y2="90" stroke="${OUT}" stroke-width="1.8"/>` +
    `<rect x="120" y="150" width="15" height="7" transform="rotate(18 127 153)" fill="${C.tape}"${st(1.5)}/>` +
    `<circle cx="66" cy="160" r="1.8" fill="${OUT}"/><circle cx="135" cy="98" r="1.8" fill="${OUT}"/></g>` +
    `<g id="tutup"><ellipse cx="100" cy="80" rx="46" ry="10" transform="rotate(-6 100 80)" fill="${C.lid}"${st()}/></g>` +
    `<g id="antena"${pv("antena", [112, 72], "pangkal antena")}${e.antena ? ` transform="rotate(${e.antena} 112 72)"` : ""}><polyline points="${zig([112, 72], [118, 48], 4, 3.4)}" fill="none" stroke="${OUT}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<g id="antena-ujung"><rect x="113" y="34" width="10" height="16" rx="4" fill="${C.pen}"${st()}/></g></g>` +
    `<g id="wajah"><g id="wajah-pelat"><rect x="70" y="93" width="60" height="42" rx="13" fill="${C.face}"${st()}/></g>` +
    brow("kanan", 76, 94, 18, -8, 85, e.bR) + brow("kiri", 105, 94, 16, 8, 113, e.bL) +
    eye("besar", [87, 111], 11, 5, e.eB) + eye("kecil", [114, 111], 8.5, 4, e.eK) +
    `<g id="mulut"${pv("mulut", [100, 127.5], "tengah mulut")}>${mouth(e.mouth)}</g></g>` +
    `<g id="lampu-dada"><g id="lampu-dada-sinar"${e.sinar ? "" : ' style="display:none"'}>${rays.join("")}</g>` +
    `<circle id="lampu-dada-cahaya" cx="100" cy="151" r="11" fill="${lampFill}"/>` +
    `<g id="lampu-dada-tutup"${pv("lampu-dada-tutup", [89, 151], "engsel tutup toples")}><circle cx="100" cy="151" r="11" fill="none"${st()}/><path d="M94,146 Q97,143 101,143" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/></g></g>` +
    armSvg("kanan", arms.kanan) + armSvg("kiri", arms.kiri) +
    `</g>` +
    `<g id="efek">${efek(e.efek)}</g>` +
    `</g>`;
  return { body, pivots: PIVOTS.slice() };
}

module.exports = { movira, EXPR, POSES, LAMP, C, ARM, LEG };
