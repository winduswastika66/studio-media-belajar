/* Rig Movira gaya A — konsep B1 "Movir Ramping", warna "Oranye Semangat" (keputusan pemilik 28-11-2026).
   Koordinat mengikuti lembar konsep 04-visual/konsep-movir (pusat x = 150, tanah y = 370).
   kiri/kanan pada nama lapisan = sisi tubuh Movira sendiri. Sisi KIRI Movira tampak di KANAN penonton (tampak depan)
   dan menghadap penonton saat Movira bergerak kiri→kanan (tampak samping); sisi kiri memakai pita merah bergaris putih. */
"use strict";
const L = require("./lib");
const { OUT, f, pts, add, V, deg, lerp, band } = L;

const C = { white: "#f7f8fb", whiteD: "#dcdfe8", acc: "#ff7a1a", accD: "#c9560a", band: "#ffc928", whistle: "#ffe680", visor: "#1d2433", eye: "#7df3ff" };
const st = (w) => ` stroke="${OUT}" stroke-width="${f(w || 3)}" stroke-linejoin="round" stroke-linecap="round"`;
const PIVOTS = [];
function pv(id, p, note) { PIVOTS.push([id, p, note]); return ` data-pivot="${f(p[0])} ${f(p[1])}"`; }
function rot(theta, p) { return Math.abs(theta) < 0.01 ? "" : ` transform="rotate(${f(theta)} ${f(p[0])} ${f(p[1])})"`; }
function limb(a, b, w, col) {
  return `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${OUT}" stroke-width="${f(w + 6)}" stroke-linecap="round"/>` +
    `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${col || C.white}" stroke-width="${f(w)}" stroke-linecap="round"/>`;
}
const joint = (p, r, col) => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${f(r)}" fill="${col || C.acc}"${st(2.5)}/>`;
function hand(p, a, col, thumbSide) {
  const d = V(a, 1), c = add(p, [d[0] * 7, d[1] * 7]), r = -a;
  const perp = [d[1] * thumbSide, -d[0] * thumbSide];
  const t = add(p, [d[0] * 2 + perp[0] * 9, d[1] * 2 + perp[1] * 9]);
  return `<ellipse cx="${f(t[0])}" cy="${f(t[1])}" rx="4.5" ry="6.5" transform="rotate(${f(r)} ${f(t[0])} ${f(t[1])})" fill="${col || C.white}"${st(2.2)}/>` +
    `<ellipse cx="${f(c[0])}" cy="${f(c[1])}" rx="10" ry="12" transform="rotate(${f(r)} ${f(c[0])} ${f(c[1])})" fill="${col || C.white}"${st(2.5)}/>`;
}
function boot(p, dir, col) {
  const x = p[0], y = p[1] + 3;
  return `<path d="M${f(x - 16 * dir)},${f(y + 12)} q0,-16 ${f(16 * dir)},-16 q${f((16 + 4) * dir)},0 ${f(18 * dir)},16 z" fill="${col || C.acc}"${st(2.5)}/>`;
}

/* ---------- tampak depan ---------- */
const ARM = {
  kanan: { sh: [100, 200], u: -20, fo: -10, Lu: 36, Lf: 30, thumb: 1 },
  kiri: { sh: [200, 200], u: 20, fo: 10, Lu: 36, Lf: 30, thumb: -1 },
};
const LEG = {
  kanan: { hip: [130, 290], t: -1.8, s: -1.7, Lt: 32, Ls: 33, dir: -1 },
  kiri: { hip: [170, 290], t: 1.8, s: 1.7, Lt: 32, Ls: 33, dir: 1 },
};
for (const k in ARM) { const a = ARM[k]; a.el = add(a.sh, V(a.u, a.Lu)); a.hand = add(a.el, V(a.fo, a.Lf)); }
for (const k in LEG) { const l = LEG[k]; l.knee = add(l.hip, V(l.t, l.Lt)); l.ank = add(l.knee, V(l.s, l.Ls)); }

function armSvg(side, pose) {
  const a = ARM[side], nu = pose ? pose[0] : a.u, nf = pose ? pose[1] : a.fo;
  const thU = a.u - nu, thF = (a.fo - nf) - thU;
  const pita = side === "kiri" ? `<g id="pita-tangan">${band(lerp(a.el, a.hand, 0.7), deg([a.hand[0] - a.el[0], a.hand[1] - a.el[1]]), 26, 9, 1.6)}</g>` : "";
  return `<g id="lengan-${side}">` +
    `<g id="lengan-atas-${side}"${pv("lengan-atas-" + side, a.sh, "bahu")}${rot(thU, a.sh)}>` + limb(a.sh, a.el, 18) +
    `<g id="lengan-bawah-${side}"${pv("lengan-bawah-" + side, a.el, "siku")}${rot(thF, a.el)}>` + limb(a.el, a.hand, 18) + pita +
    `<g id="tangan-${side}"${pv("tangan-" + side, a.hand, "pergelangan tangan")}>${hand(a.hand, a.fo, C.white, a.thumb)}</g></g>` +
    `<g id="sendi-siku-${side}">${joint(a.el, 8)}</g></g>` +
    `<g id="sendi-bahu-${side}">${joint(a.sh, 11)}</g></g>`;
}
function legSvg(side, pose) {
  const l = LEG[side], nt = pose ? pose[0] : l.t, ns = pose ? pose[1] : l.s;
  const thT = l.t - nt, thS = (l.s - ns) - thT, thF = pose && pose[2] ? pose[2] : 0, lift = pose && pose[3] ? pose[3] : 0;
  const pita = side === "kiri" ? `<g id="pita-kaki">${band(lerp(l.knee, l.ank, 0.7), deg([l.ank[0] - l.knee[0], l.ank[1] - l.knee[1]]), 30, 9, 1.6)}</g>` : "";
  return `<g id="kaki-${side}"${lift ? ` transform="translate(0 ${f(-lift)})"` : ""}>` +
    `<g id="paha-${side}"${pv("paha-" + side, l.hip, "pinggul")}${rot(thT, l.hip)}>` + limb(l.hip, l.knee, 22) +
    `<g id="betis-${side}"${pv("betis-" + side, l.knee, "lutut")}${rot(thS, l.knee)}>` + limb(l.knee, l.ank, 22) + pita +
    `<g id="sepatu-${side}"${pv("sepatu-" + side, l.ank, "pergelangan kaki")}${rot(thF, l.ank)}>${boot(l.ank, l.dir)}</g></g>` +
    `<g id="sendi-lutut-${side}">${joint(l.knee, 9)}</g></g></g>`;
}

/* bentuk mata di layar (ekspresi) */
function eyeShape(kind, c, side) {
  const [x, y] = c, E = C.eye, s = side === "kanan" ? 1 : -1; // s: arah ke tengah wajah
  const hl = `<circle cx="${f(x - 3)}" cy="${f(y - 5)}" r="2.6" fill="#ffffff" opacity=".85"/>`;
  const sk = (d, w) => `<path d="${d}" fill="none" stroke="${E}" stroke-width="${w || 5}" stroke-linecap="round" stroke-linejoin="round"/>`;
  switch (kind) {
    case "senyum": return `<path d="M${x - 10},${y + 4} C${x - 10},${y - 15} ${x + 10},${y - 15} ${x + 10},${y + 4} Q${x},${y - 3} ${x - 10},${y + 4} Z" fill="${E}"/>`;
    case "chevron": return sk(`M${x - 10},${y + 5} L${x},${y - 7} L${x + 10},${y + 5}`, 5.5);
    case "O": return `<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="${E}" stroke-width="4.5"/><circle cx="${x}" cy="${y}" r="3.2" fill="${E}"/>`;
    case "bintang": { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 5.2 : 13; p.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } return `<polygon points="${pts(p)}" fill="${E}" stroke="${E}" stroke-width="1.5" stroke-linejoin="round"/>`; }
    case "sedih": return `<path d="M${x - 9 * s},${y - 2} L${x + 9 * s},${y - 9} L${x + 9 * s},${y + 6} Q${x},${y + 15} ${x - 9 * s},${y + 6} Z" fill="${E}"/>`;
    case "miring": return sk(`M${x - 9},${y + 7} L${x + 9},${y - 7}`);
    case "gelombang": return sk(`M${x - 11},${y + 1} q3.7,-7 7.3,0 t7.3,0 t7.3,0`, 4.5);
    case "datar": return sk(`M${x - 9},${y + 2} L${x + 9},${y + 2}`);
    case "atas": return `<ellipse cx="${x + 2}" cy="${y - 4}" rx="8" ry="10" fill="${E}"/>` + `<circle cx="${x}" cy="${y - 9}" r="2.4" fill="#ffffff" opacity=".85"/>`;
    case "besar": return `<ellipse cx="${x}" cy="${y}" rx="11" ry="15" fill="${E}"/>` + hl;
    default: return `<ellipse cx="${x}" cy="${y}" rx="9" ry="13" fill="${E}"/>` + hl;
  }
}

const EXPR = {
  netral: { eyes: ["normal", "normal"] },
  senang: { eyes: ["senyum", "senyum"], arms: { kiri: [140, 165] } },
  penasaran: { eyes: ["atas", "besar"], arms: { kiri: [80, 95] }, head: -7 },
  "bingung-ramah": { eyes: ["miring", "gelombang"], arms: { kiri: [150, -156] }, head: 7 },
  "kaget-oleng": { eyes: ["O", "O"], arms: { kanan: [-125, -155], kiri: [125, 155] }, tilt: 9, efek: "oleng" },
  bangga: { eyes: ["chevron", "chevron"], arms: { kanan: [-55, 50], kiri: [55, -50] }, sinar: true },
  "sedih-kecil": { eyes: ["sedih", "sedih"], arms: { kanan: [-8, -2], kiri: [8, 2] }, antena: 28, head: 4 },
  semangat: { eyes: ["bintang", "bintang"], arms: { kanan: [-160, -175], kiri: [160, 175] }, sinar: true, efek: "kilau" },
  berpikir: { eyes: ["datar", "atas"], arms: { kanan: [60, 146] }, head: -5, efek: "pikir" },
};
const POSES = {
  "ups-lengan-kaku": { eyes: ["senyum", "senyum"], arms: { kanan: [-8, -8], kiri: [8, 8] }, legs: { kiri: [18, -14, 0, 16] }, efek: "kaku" },
  "ups-mendarat-oleng": { eyes: ["O", "O"], arms: { kanan: [-115, -150], kiri: [78, 108] }, legs: { kiri: [50, 12, 18, 18] }, tilt: 12, efek: "oleng-kaki" },
};

function efek(kind) {
  const mk = (d) => `<path d="${d}" fill="none" stroke="${OUT}" stroke-width="3.5" stroke-linecap="round"/>`;
  switch (kind) {
    case "oleng": return mk("M30,110 q-10,14 0,28") + mk("M16,102 q-14,22 0,44") + mk("M232,352 q10,10 0,20");
    case "oleng-kaki": return mk("M96,366 q-10,-8 -20,0") + mk("M100,378 q-16,-10 -32,0") + mk("M262,120 q10,14 0,28") + mk("M276,110 q14,22 0,44");
    case "kaku": return mk("M66,206 v48") + mk("M54,214 v32") + mk("M234,206 v48") + mk("M246,214 v32");
    case "kilau": return [[40, 96], [262, 84], [272, 214]].map((p) => `<path d="M${p[0]},${p[1] - 12} L${p[0] + 4},${p[1] - 4} L${p[0] + 12},${p[1]} L${p[0] + 4},${p[1] + 4} L${p[0]},${p[1] + 12} L${p[0] - 4},${p[1] + 4} L${p[0] - 12},${p[1]} L${p[0] - 4},${p[1] - 4} Z" fill="${C.band}"${st(2.4)}/>`).join("");
    case "pikir": return `<circle cx="214" cy="70" r="5" fill="#ffffff"${st(2.6)}/><circle cx="230" cy="52" r="8" fill="#ffffff"${st(2.6)}/><circle cx="254" cy="32" r="12" fill="#ffffff"${st(2.6)}/>`;
    default: return "";
  }
}
function chestRays(on) {
  let r = "";
  for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4 + Math.PI / 8; r += `<line x1="${f(150 + Math.cos(a) * 34)}" y1="${f(236 + Math.sin(a) * 40)}" x2="${f(150 + Math.cos(a) * 42)}" y2="${f(236 + Math.sin(a) * 48)}" stroke="${OUT}" stroke-width="3" stroke-linecap="round"/>`; }
  return `<g id="lambang-dada-sinar"${on ? "" : ' style="display:none"'}>${r}</g>`;
}
const BOLT = (x, y, s, col) => `<path d="M${f(x - 6 * s)},${f(y - 14 * s)} l${f(12 * s)},0 ${f(-8 * s)},${f(14 * s)} h${f(10 * s)} l${f(-16 * s)},${f(18 * s)} ${f(4 * s)},${f(-14 * s)} h${f(-8 * s)} z" fill="${col || "#ffffff"}" stroke="${OUT}" stroke-width="1.2" stroke-linejoin="round"/>`;

function movira(name) {
  PIVOTS.length = 0;
  const e = EXPR[name] || POSES[name];
  const arms = e.arms || {}, legs = e.legs || {}, tiltP = [150, 370], neck = [150, 178];
  const body =
    `<g id="movira">` +
    `<g id="bayangan"><ellipse cx="150" cy="373" rx="60" ry="7" fill="${OUT}" opacity=".12"/></g>` +
    `<g id="tubuh"${pv("tubuh", tiltP, "titik oleng/miring (di antara sepatu)")}${e.tilt ? ` transform="rotate(${e.tilt} ${tiltP[0]} ${tiltP[1]})"` : ""}>` +
    legSvg("kanan", legs.kanan) + legSvg("kiri", legs.kiri) +
    `<g id="leher"><rect x="140" y="168" width="20" height="14" fill="${C.accD}"${st(2.5)}/></g>` +
    `<g id="badan"><path d="M104,190 q0,-12 46,-12 t46,12 l-6,92 q-40,16 -80,0 z" fill="${C.white}"${st()}/>` +
    `<g id="lambang-dada">${chestRays(e.sinar)}<ellipse cx="150" cy="236" rx="24" ry="30" fill="${C.acc}"${st(2.5)}/>${BOLT(150, 236, 1)}</g>` +
    `<g id="peluit"${pv("peluit", [150, 186], "tali peluit")}><path d="M124,186 q26,18 52,0" fill="none" stroke="${C.band}" stroke-width="3.5"/><rect x="166" y="190" width="20" height="10" rx="4.5" fill="${C.whistle}"${st(2)}/><circle cx="182" cy="195" r="1.8" fill="${OUT}"/></g></g>` +
    `<g id="kepala"${pv("kepala", neck, "leher")}${e.head ? ` transform="rotate(${e.head} ${neck[0]} ${neck[1]})"` : ""}>` +
    `<g id="antena"${pv("antena", [150, 80], "pangkal antena")}${e.antena ? ` transform="rotate(${e.antena} 150 80)"` : ""}><line x1="150" y1="80" x2="150" y2="62" stroke="${OUT}" stroke-width="3.5" stroke-linecap="round"/><g id="antena-ujung"><circle cx="150" cy="58" r="7.5" fill="${C.band}"${st(2.5)}/></g></g>` +
    `<g id="kepala-cangkang"><rect x="88" y="80" width="124" height="96" rx="44" fill="${C.white}"${st()}/></g>` +
    `<g id="ikat-kepala"><rect x="88" y="86" width="124" height="16" rx="6" fill="${C.band}"${st(2.5)}/></g>` +
    `<g id="penutup-telinga-kanan"><rect x="78" y="112" width="14" height="34" rx="6" fill="${C.acc}"${st(2.5)}/></g><g id="penutup-telinga-kiri"><rect x="208" y="112" width="14" height="34" rx="6" fill="${C.acc}"${st(2.5)}/></g>` +
    `<g id="visor"><rect x="104" y="108" width="92" height="58" rx="24" fill="${C.visor}"${st(2.5)}/>` +
    `<g id="mata-kanan"${pv("mata-kanan", [132, 136], "tengah mata")}>${eyeShape(e.eyes[0], [132, 136], "kanan")}</g>` +
    `<g id="mata-kiri"${pv("mata-kiri", [168, 136], "tengah mata")}>${eyeShape(e.eyes[1], [168, 136], "kiri")}</g></g></g>` +
    armSvg("kanan", arms.kanan) + armSvg("kiri", arms.kiri) +
    `</g><g id="efek">${efek(e.efek)}</g></g>`;
  return { body, pivots: PIVOTS.slice() };
}

/* ---------- tampak samping (bergerak kiri→kanan; sisi kiri menghadap penonton) ---------- */
function moviraSamping() {
  PIVOTS.length = 0;
  const shN = [150, 200], elN = [154, 240], hdN = [162, 272];
  const leg = (side, hip, knee, ank, near) => {
    const col = near ? C.white : C.whiteD, acc = near ? C.acc : C.accD;
    const pita = near ? `<g id="pita-kaki">${band(lerp(knee, ank, 0.7), deg([ank[0] - knee[0], ank[1] - knee[1]]), 30, 9, 1.6)}</g>` : "";
    return `<g id="kaki-${side}"><g id="paha-${side}"${pv("paha-" + side, hip, "pinggul")}>${limb(hip, knee, 22, col)}` +
      `<g id="betis-${side}"${pv("betis-" + side, knee, "lutut")}>${limb(knee, ank, 22, col)}${pita}<g id="sepatu-${side}"${pv("sepatu-" + side, ank, "pergelangan kaki")}>${boot(ank, 1, acc)}</g></g>` +
      `<g id="sendi-lutut-${side}">${joint(knee, 9, acc)}</g></g></g>`;
  };
  const arm = (side, sh, el, hd, near) => {
    const col = near ? C.white : C.whiteD, acc = near ? C.acc : C.accD;
    const pita = near ? `<g id="pita-tangan">${band(lerp(el, hd, 0.7), deg([hd[0] - el[0], hd[1] - el[1]]), 26, 9, 1.6)}</g>` : "";
    return `<g id="lengan-${side}"><g id="lengan-atas-${side}"${pv("lengan-atas-" + side, sh, "bahu")}>${limb(sh, el, 18, col)}` +
      `<g id="lengan-bawah-${side}"${pv("lengan-bawah-" + side, el, "siku")}>${limb(el, hd, 18, col)}${pita}<g id="tangan-${side}"${pv("tangan-" + side, hd, "pergelangan tangan")}>${hand(hd, 12, col, -1)}</g></g>` +
      `<g id="sendi-siku-${side}">${joint(el, 8, acc)}</g></g><g id="sendi-bahu-${side}">${joint(sh, 11, acc)}</g></g>`;
  };
  const body = `<g id="movira-samping"><g id="bayangan"><ellipse cx="152" cy="373" rx="48" ry="7" fill="${OUT}" opacity=".12"/></g><g id="tubuh"${pv("tubuh", [152, 370], "titik condong badan")}>` +
    arm("kanan", [146, 200], [148, 240], [154, 272], false) +
    leg("kanan", [144, 290], [143, 322], [142, 355], false) + leg("kiri", [156, 290], [157, 322], [158, 355], true) +
    `<g id="leher"><rect x="142" y="168" width="16" height="14" fill="${C.accD}"${st(2.5)}/></g>` +
    `<g id="badan"><path d="M120,192 q0,-14 30,-14 t30,14 l-4,90 q-26,14 -52,0 z" fill="${C.white}"${st()}/>` +
    `<g id="lambang-dada"><ellipse cx="174" cy="236" rx="8" ry="28" fill="${C.acc}"${st(2.5)}/></g>` +
    `<g id="peluit"><path d="M150,184 q14,10 26,6" fill="none" stroke="${C.band}" stroke-width="3.5"/><rect x="174" y="188" width="16" height="10" rx="4.5" fill="${C.whistle}"${st(2)}/></g></g>` +
    `<g id="kepala"${pv("kepala", [150, 178], "leher")}>` +
    `<g id="antena"${pv("antena", [150, 80], "pangkal antena")}><line x1="150" y1="80" x2="150" y2="62" stroke="${OUT}" stroke-width="3.5" stroke-linecap="round"/><g id="antena-ujung"><circle cx="150" cy="58" r="7.5" fill="${C.band}"${st(2.5)}/></g></g>` +
    `<g id="kepala-cangkang"><rect x="98" y="80" width="104" height="96" rx="44" fill="${C.white}"${st()}/></g>` +
    `<g id="ikat-kepala"><rect x="98" y="86" width="104" height="16" rx="6" fill="${C.band}"${st(2.5)}/><path d="M100,94 l-16,10 M100,94 l-12,18" stroke="${C.band}" stroke-width="5" stroke-linecap="round"/></g>` +
    `<g id="visor"><path d="M180,108 h14 q8,0 8,10 v38 q0,10 -8,10 h-14 z" fill="${C.visor}"${st(2.5)}/><g id="mata-kiri"${pv("mata-kiri", [196, 136], "mata (tampak samping)")}><ellipse cx="196" cy="136" rx="4" ry="12" fill="${C.eye}"/></g></g>` +
    `<g id="penutup-telinga-kiri"><circle cx="144" cy="128" r="20" fill="${C.acc}"${st(2.5)}/><circle cx="144" cy="128" r="9" fill="${C.white}"${st(2)}/></g></g>` +
    arm("kiri", shN, elN, hdN, true) + `</g></g>`;
  return { body, pivots: PIVOTS.slice() };
}

/* ---------- tampak belakang (hanya untuk turnaround) ---------- */
function moviraBelakang() {
  const mir = (p) => [300 - p[0], p[1]];
  let s = `<ellipse cx="150" cy="373" rx="60" ry="7" fill="${OUT}" opacity=".12"/>`;
  // dari belakang: sisi kiri Movira tampak di KIRI penonton
  for (const [side, x] of [["kanan", 170], ["kiri", 130]]) {
    const hip = [x, 290], knee = [x + (x > 150 ? 1 : -1), 322], ank = [x + (x > 150 ? 2 : -2), 355];
    s += limb(hip, knee, 22) + limb(knee, ank, 22) + joint(knee, 9) + (side === "kiri" ? band(lerp(knee, ank, 0.7), 90, 30, 9, 1.6) : "") + boot(ank, x > 150 ? 1 : -1);
  }
  s += `<rect x="140" y="168" width="20" height="14" fill="${C.accD}"${st(2.5)}/><path d="M104,190 q0,-12 46,-12 t46,12 l-6,92 q-40,16 -80,0 z" fill="${C.white}"${st()}/>` +
    `<rect x="126" y="210" width="48" height="52" rx="10" fill="${C.acc}"${st(2.5)}/>${BOLT(150, 236, 0.8)}` +
    `<rect x="88" y="80" width="124" height="96" rx="44" fill="${C.white}"${st()}/><rect x="88" y="86" width="124" height="16" rx="6" fill="${C.band}"${st(2.5)}/>` +
    `<path d="M144,100 l-8,24 M156,100 l8,24" stroke="${C.band}" stroke-width="6" stroke-linecap="round"/>` +
    `<rect x="78" y="112" width="14" height="34" rx="6" fill="${C.acc}"${st(2.5)}/><rect x="208" y="112" width="14" height="34" rx="6" fill="${C.acc}"${st(2.5)}/>` +
    `<line x1="150" y1="80" x2="150" y2="62" stroke="${OUT}" stroke-width="3.5"/><circle cx="150" cy="58" r="7.5" fill="${C.band}"${st(2.5)}/>`;
  for (const side of ["kanan", "kiri"]) {
    const a = ARM[side], sh = mir(a.sh), el = mir(a.el), hd = mir(a.hand);
    s += limb(sh, el, 18) + limb(el, hd, 18) + (side === "kiri" ? band(lerp(el, hd, 0.7), deg([hd[0] - el[0], hd[1] - el[1]]), 26, 9, 1.6) : "") +
      hand(hd, -a.fo, C.white, -a.thumb) + joint(el, 8) + joint(sh, 11);
  }
  return s;
}

const strip = (s) => s.replace(/ id="[^"]*"/g, "").replace(/ data-pivot="[^"]*"/g, "");
function turnaround() {
  const lab = (x, t) => L.text(x, 410, t, 17, { weight: 800, fill: "#5f566b" });
  return `<rect x="0" y="0" width="900" height="430" fill="#ffffff"/><line x1="20" y1="372" x2="880" y2="372" stroke="#8a8476" stroke-width="2"/>` +
    `<g>${strip(movira("netral").body)}</g><g transform="translate(300 0)">${strip(moviraSamping().body)}</g><g transform="translate(600 0)">${moviraBelakang()}</g>` +
    lab(150, "DEPAN") + lab(450, "SAMPING") + lab(750, "BELAKANG");
}

module.exports = { movira, moviraSamping, moviraBelakang, turnaround, EXPR, POSES, C };
