/* Kartu Pos Lapangan P1–P2: 10 kartu A5 dua sisi, satu halaman HTML (kontrak Artifact claude.ai) */
"use strict";
const L = require("./lib");
const I = require("./ikon");
const D = require("./denah");
const { OUT, MARK, f, text, human, arrow, angleArc, circ, bottle, beanbag, feet, pict, star, PENGAMAT, line2 } = L;

const G = 330; // garis tanah gambar utama (viewBox 600 × 380)
const SKY = "#eef6fb", GRASS = "#dcefc8";
function scene(inner) {
  return `<rect x="0" y="0" width="600" height="380" rx="18" fill="${SKY}"/><rect x="0" y="${G}" width="600" height="50" fill="${GRASS}"/>` +
    `<line x1="10" y1="${G}" x2="590" y2="${G}" stroke="${OUT}" stroke-width="4" stroke-linecap="round"/>` + inner +
    `<rect x="2" y="2" width="596" height="376" rx="18" fill="none" stroke="${OUT}" stroke-width="4"/>`;
}
const fig = (x, pose, H, extra) => human(Object.assign({ x, y: G, H: H || 250, pose }, extra || {}));
const chalk = (x0, x1, y) => `<polygon points="${x0},${y + 6} ${x1},${y + 6} ${x1 + 10},${y + 18} ${x0 - 10},${y + 18}" fill="#ffffff" stroke="${OUT}" stroke-width="2.5" stroke-linejoin="round"/>`;
function riverS(x1, x2) {
  return `<rect x="${x1}" y="${G - 2}" width="${x2 - x1}" height="20" fill="#8fcbef" stroke="${OUT}" stroke-width="3"/>` + circ([x1, G + 2], 8, MARK, 3) + circ([x2, G + 2], 8, MARK, 3);
}
const hoop = (cx, rx, part) => {
  const d = part === "back" ? `M${cx - rx},${G + 6} A${rx},14 0 0 1 ${cx + rx},${G + 6}` : `M${cx - rx},${G + 6} A${rx},14 0 0 0 ${cx + rx},${G + 6}`;
  return `<path d="${d}" fill="none" stroke="${OUT}" stroke-width="12"/><path d="${d}" fill="none" stroke="#f5a623" stroke-width="7"/>`;
};
function jejakMini(x, y, a) {
  return `<g class="jejak-mini"><rect x="${x - 70}" y="${y - 30}" width="140" height="60" rx="${a === 1 ? 30 : 6}" fill="#ffffff" stroke="${OUT}" stroke-width="3"/>` +
    feet(a === 1 ? x - 38 : x - 38, y + 4, a, 0.5) + arrow([x - 12, y], [x, y], [x + 12, y], { w: 3, head: 8, color: OUT, halo: false }) + feet(x + 38, y + 4, 2, 0.5) + `</g>`;
}
function observer(x) {
  const t = human({ x, y: G, H: 190, pose: "pegangPapan", col: PENGAMAT, pita: false, flip: true });
  const h = t.g.na.hand;
  return t.svg + `<rect x="${f(h[0] - 26)}" y="${f(h[1] - 34)}" width="30" height="40" rx="3" fill="#c99b62" stroke="${OUT}" stroke-width="3"/><rect x="${f(h[0] - 21)}" y="${f(h[1] - 28)}" width="20" height="28" fill="#ffffff" stroke="${OUT}" stroke-width="1.5"/>` + circ(h, 5, PENGAMAT.skin, 2.5);
}
function speed(x, y) { return `<path d="M${x},${y} h-50 M${x - 10},${y + 30} h-60 M${x},${y + 60} h-44" stroke="#7a7186" stroke-width="6" stroke-linecap="round"/>`; }
function prism(x, h) { return `<polygon points="${x - h * 0.9},${G} ${x},${G - h} ${x + h * 0.9},${G}" fill="#c99b62" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"/><line x1="${x}" y1="${G - h}" x2="${x + h * 0.25}" y2="${G}" stroke="#a37a46" stroke-width="3"/>`; }

const MAIN = {
  "P1-POS1": () => { const p = fig(300, "jalan"); return scene(`<polygon points="40,${G + 4} 560,${G + 4} 572,${G + 16} 28,${G + 16}" fill="#f5c518" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>` + p.svg + arrow([p.g.eye[0] + 10, p.g.eye[1]], [p.g.eye[0] + 50, p.g.eye[1]], [p.g.eye[0] + 90, p.g.eye[1]], { w: 5, dash: "9 7" })); },
  "P1-POS2": () => scene(bottle(160, G - 22, 60) + bottle(420, G - 22, 60) + `<path d="M40,${G - 6} C110,${G - 6} 120,${G + 14} 200,${G + 14} S290,${G - 18} 360,${G - 18} S460,${G + 14} 560,${G + 10}" fill="none" stroke="${MARK}" stroke-width="5" stroke-dasharray="12 9" stroke-linecap="round"/>` + fig(300, "jalan", 240).svg + bottle(80, G + 6, 66) + bottle(560, G + 6, 66)),
  "P1-POS3": () => scene(bottle(60, G, 70) + bottle(545, G, 70) + speed(200, 130) + fig(310, "lari").svg),
  "P1-POS4": () => { let rungs = ""; for (let x = 70; x <= 530; x += 66) rungs += `<line x1="${x}" y1="${G + 2}" x2="${x + 10}" y2="${G + 22}" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>`; return scene(`<polygon points="60,${G + 2} 540,${G + 2} 552,${G + 22} 48,${G + 22}" fill="#9aa0a8" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>` + rungs + fig(300, "lari", 240).svg); },
  "P1-POS5": () => scene(bottle(40, G, 60) + speed(140, 120) + fig(240, "lari", 240).svg + observer(500)),
  "P2-POS1": () => scene(riverS(240, 360) + fig(300, "layangLompat", 230).svg + jejakMini(510, 60, 1)),
  "P2-POS2": () => scene(hoop(440, 90, "back") + hoop(440, 90, "front") + fig(250, "layangLoncat", 230).svg + jejakMini(510, 60, 2)),
  "P2-POS3": () => { let pads = ""; [360, 440, 520].forEach((x) => { pads += `<ellipse cx="${x}" cy="${G + 10}" rx="30" ry="8" fill="#52a447" stroke="${OUT}" stroke-width="3"/>`; }); return scene(`<line x1="40" y1="${G + 10}" x2="570" y2="${G + 10}" stroke="#ffffff" stroke-width="6"/>` + pads + `<path d="M330,${G - 40} q40,-60 80,0 M410,${G - 40} q40,-60 80,0" fill="none" stroke="${MARK}" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round"/>` + fig(200, "katak", 260).svg); },
  "P2-POS4": () => scene(prism(300, 60) + fig(300, "layangLompat", 230).svg + jejakMini(510, 60, 1)),
  "P2-POS5": () => scene(chalk(150, 160, G - 8) + [300, 360, 420].map((x) => `<ellipse cx="${x}" cy="${G + 10}" rx="24" ry="7" fill="none" stroke="#ffffff" stroke-width="5"/>`).join("") + fig(220, "layangLoncat", 220).svg + observer(520)),
};

/* gambar mini level (150 × 90) */
const M = (inner) => `<rect x="2" y="2" width="146" height="86" rx="10" fill="#f6f9f2" stroke="${OUT}" stroke-width="2.5"/>` + inner;
const P = (pose, x, y, H) => pict({ x, y, H, pose, color: OUT, w: H * 0.09 });
const stripH = (y) => `<rect x="14" y="${y - 4}" width="122" height="8" rx="3" fill="#f5c518" stroke="${OUT}" stroke-width="2"/>`;
const minBottle = (x) => bottle(x, 76, 30);
const arrowR = (x0, x1, y) => arrow([x0, y], [(x0 + x1) / 2, y], [x1, y], { w: 4, head: 11, halo: false });
const MINI = {
  "P1-POS1": [M(stripH(30) + stripH(64) + feet(55, 50, 1, 0.24) + feet(95, 46, 1, 0.24)), M(stripH(50) + feet(55, 50, 1, 0.24) + feet(95, 48, 1, 0.24)), M(stripH(80) + P("jinjit", 75, 76, 58) + beanbag([78, 12], 18, 2))],
  "P1-POS2": [M(minBottle(30) + minBottle(75) + minBottle(120) + `<path d="M14,50 q16,-24 38,0 t46,0 t40,0" fill="none" stroke="${MARK}" stroke-width="3.5" stroke-dasharray="6 4"/>`),
    M([20, 42, 64, 86, 108, 130].map(minBottle).join("") + `<path d="M10,50 q11,-20 22,0 t22,0 t22,0 t22,0 t22,0 t22,0" fill="none" stroke="${MARK}" stroke-width="3.5" stroke-dasharray="6 4"/>`),
    M(arrowR(16, 120, 30) + arrow([130, 62], [75, 62], [20, 62], { w: 4, head: 11, halo: false, dash: "6 4" }))],
  "P1-POS3": [M(minBottle(20) + minBottle(78) + arrowR(32, 70, 40)), M(minBottle(20) + minBottle(130) + arrowR(32, 120, 40)), M(minBottle(20) + minBottle(130) + arrowR(32, 112, 30) + arrow([112, 56], [70, 56], [34, 56], { w: 4, head: 11, halo: false }) + beanbag([128, 30], 14, 2))],
  "P1-POS4": (() => { const lad = `<polygon points="10,74 140,74 144,84 6,84" fill="#9aa0a8" stroke="${OUT}" stroke-width="2"/>`; return [M(lad + P("jalan", 75, 74, 60)), M(lad + P("lari", 75, 74, 58)), M(lad + P("lari", 85, 74, 58) + `<path d="M40,30 h-18 M44,44 h-24" stroke="${OUT}" stroke-width="3.5" stroke-linecap="round"/>`)]; })(),
  "P1-POS5": [M(minBottle(20) + minBottle(78) + arrowR(32, 70, 40)), M(minBottle(20) + minBottle(130) + arrowR(32, 120, 40)), M(minBottle(20) + minBottle(130) + arrowR(32, 116, 30) + arrow([116, 56], [74, 56], [32, 56], { w: 4, head: 11, halo: false }))],
  "P2-POS1": [20, 36, 54].map((w) => M(`<rect x="${75 - w / 2}" y="10" width="${w}" height="70" fill="#8fcbef"/><line x1="${75 - w / 2}" y1="10" x2="${75 - w / 2}" y2="80" stroke="${MARK}" stroke-width="5"/><line x1="${75 + w / 2}" y1="10" x2="${75 + w / 2}" y2="80" stroke="${MARK}" stroke-width="5"/>`)),
  "P2-POS2": [1, 2, 3].map((n) => M(Array.from({ length: n }, (_, i) => `<circle cx="${75 + (i - (n - 1) / 2) * 42}" cy="45" r="19" fill="none" stroke="${OUT}" stroke-width="7"/><circle cx="${75 + (i - (n - 1) / 2) * 42}" cy="45" r="19" fill="none" stroke="#f5a623" stroke-width="3.5"/>`).join(""))),
  "P2-POS3": [3, 5, 7].map((n) => M(`<line x1="10" y1="45" x2="140" y2="45" stroke="#ffffff" stroke-width="4"/>` + Array.from({ length: n }, (_, i) => `<circle cx="${75 + (i - (n - 1) / 2) * 18}" cy="45" r="7" fill="#52a447" stroke="${OUT}" stroke-width="2.5"/>`).join(""))),
  "P2-POS4": [18, 30, 42].map((h) => M(`<line x1="10" y1="76" x2="140" y2="76" stroke="${OUT}" stroke-width="2.5"/><polygon points="${75 - h},76 75,${76 - h * 1.3} ${75 + h},76" fill="#c99b62" stroke="${OUT}" stroke-width="2.5" stroke-linejoin="round"/>`)),
  "P2-POS5": [44, 74, 104].map((d) => M(`<rect x="18" y="12" width="7" height="66" fill="#ffffff" stroke="${OUT}" stroke-width="2"/>` + arrow([32, 45], [28 + d / 2, 22], [22 + d, 40], { w: 3.5, head: 10, halo: false }) + `<ellipse cx="${28 + d}" cy="56" rx="14" ry="9" fill="none" stroke="${OUT}" stroke-width="3"/>`)),
};

const CARDS = [
  { id: "P1-POS1", no: 1, nama: "Jembatan Sempit", p: 1, alt: "Berjalan tegak di atas garis lurus seperti di jembatan.", lv: ["2 garis", "1 garis", "jinjit + kantong"], aman: ["IK-ANTRE", "IK-JARAK", "IK-PELUIT"],
    gerak: "Berjalan (P1)", level: "★ berjalan di antara 2 garis berjarak ±30 cm · ★★ berjalan di atas 1 garis · ★★★ berjalan jinjit di atas 1 garis sambil membawa kantong biji di kepala. Panjang jembatan ±4–5 m [usulan penulis].",
    alat: "<b>Garis lakban warna/kapur</b>: buat 2 garis sejajar ±4–5 m berjarak ±30 cm, dan 1 garis tunggal di sebelahnya. Kapur lebih aman di lapangan; lakban: rekatkan ujungnya. <b>Kantong biji</b>: kantong kain ±10×10 cm diisi kacang hijau/beras, dijahit rapat.",
    aturan: "Satu anak di jembatan, anak berikutnya mulai saat teman sudah sampai setengah · kantong biji jatuh? berhenti, ambil, lanjut (tidak berlari mengejar) · tidak dipakai di area basah.",
    cek: ["garis rata dan tidak licin", "ujung lakban rekat", "kantong biji tidak bocor"] },
  { id: "P1-POS2", no: 2, nama: "Jalan Ular", p: 1, alt: "Berjalan berkelok-kelok melewati deretan botol seperti ular.", lv: ["jauh", "dekat", "cepat + mundur"], aman: ["IK-ANTRE", "IK-ALAT", "IK-PELUIT"],
    gerak: "Berjalan (P1)", level: "★ kun berjarak ±1,5 m · ★★ kun berjarak ±1 m · ★★★ jalan cepat zig-zag, lalu kembali jalan mundur pelan (disarankan untuk kelas 2).",
    alat: "<b>Kun botol</b> (5–6 buah): botol plastik bekas 600 ml–1,5 L, isi sedikit air atau pasir (±¼ botol) agar tidak mudah jatuh, tutup rapat. Buat 2 deret: jarak 1,5 m dan 1 m.",
    aturan: "Jalan mundur <b>pelan</b>, sesekali menoleh lewat bahu · jalur mundur kosong dari teman · botol tertendang? tegakkan dulu · bukan botol kaca.",
    cek: ["tutup botol rapat", "tidak ada botol kaca/retak", "jalur mundur bebas"] },
  { id: "P1-POS3", no: 3, nama: "Lari Kilat", p: 1, alt: "Berlari cepat dari garis mulai ke garis akhir dengan lengan menekuk.", lv: ["10 m", "15 m", "ambil + kembali"], aman: ["IK-MATA", "IK-JARAK", "IK-PELUIT"],
    gerak: "Berlari (P1)", level: "★ lari 10 m · ★★ lari 15 m · ★★★ lari 15 m, ambil 1 kantong biji di kun finis, lari kembali ke start.",
    alat: "<b>Kun botol</b> 3 buah (start, 10 m, 15 m) + garis kapur start. <b>Kantong biji</b> 5–6 buah di kun 15 m. Ukur jarak dengan langkah guru (±1 langkah besar dewasa ≈ 0,7–0,8 m [perlu verifikasi: ukur dengan meteran sekali, lalu tandai]).",
    aturan: "Paling banyak 2 anak berlari bersamaan, di jalur berbeda berjarak ±2 m · lari <b>melewati</b> kun finis lalu melambat (jangan berhenti mendadak) · anak yang kembali lewat sisi luar, bukan lewat jalur lari.",
    cek: ["lintasan bebas batu/genangan", "ada ruang melambat ±3 m setelah finis", "jalur kembali terpisah"] },
  { id: "P1-POS4", no: 4, nama: "Tangga Kapur", p: 1, alt: "Bergerak di tangga kapur, satu kaki di setiap kotak.", lv: ["jalan", "lari kecil", "cepat, tanpa garis"], aman: ["IK-ANTRE", "IK-MATA", "IK-PELUIT"],
    gerak: "Berjalan → berlari (P1)", level: "★ berjalan, satu kaki per kotak · ★★ lari kecil, satu kaki per kotak · ★★★ lari cepat, satu kaki per kotak tanpa menginjak garis.",
    alat: "<b>Tangga ketangkasan kapur</b>: gambar 6–8 kotak berderet, tiap kotak ±40 × 40 cm [usulan penulis; sesuaikan dengan panjang langkah anak]. Untuk Fase A <b>digambar di lantai, bukan dari tali</b>.",
    aturan: "Anak berikutnya mulai saat teman sudah keluar dari tangga · tidak saling mendorong · bila lantai berdebu/licin, pindahkan tangga ke permukaan lain.",
    cek: ["garis kapur jelas", "permukaan tidak licin", "ada ruang keluar di ujung tangga"] },
  { id: "P1-POS5", no: 5, nama: "Pos Guru", guru: true, p: 1, alt: "Berlari di lintasan lurus sementara guru mengamati.", lv: ["10 m", "15 m", "bolak-balik"], aman: ["IK-MATA", "IK-ANTRE", "IK-PELUIT"],
    gerak: "Berlari — <b>dinilai dengan rubrik berlari</b> (lihat file rubrik), 2 percobaan per siswa.", level: "★ lari 10 m (2 kali percobaan) · ★★ lari 15 m (2 kali) · ★★★ lari 15 m bolak-balik (2 kali). Level <b>tidak</b> memengaruhi skor rubrik; yang dinilai proses gerak.",
    alat: "Lintasan 15 m, <b>2 kun botol</b> (start dan 15 m) + kun tanda 10 m, garis kapur start. Guru berdiri <b>di samping lintasan, ±5–7 m dari start</b>, agar lengan dan fase melayang terlihat dari samping.",
    aturan: "Satu anak berlari, yang lain duduk/berdiri di belakang garis tunggu · ★★★: berbelok di kun dengan <b>melambat</b>, kun pembalik diberi jarak ±1 m dari batas lapangan.",
    cek: ["HP terisi daya, aplikasi L-05 terbuka", "lembar rubrik cetak cadangan", "lintasan bebas"] },
  { id: "P2-POS1", no: 1, nama: "Lompat Sungai", p: 2, alt: "Melompati sungai dari dua tali: satu kaki mendorong, mendarat dua kaki.", lv: ["kecil", "sedang", "lebar"], aman: ["IK-ANTRE", "IK-LUTUT", "IK-ALAT"],
    gerak: "Melompat (P2) — tolakan 1 kaki, mendarat 2 kaki.", level: "Lebar \"sungai\": ★ 30 cm · ★★ 45 cm · ★★★ 60 cm. Boleh dengan 2–3 langkah awalan. Buat 3 sungai berdampingan (satu untuk tiap level), berjarak ±1,5 m.",
    alat: "<b>Tali rafia</b> 2 utas per sungai, panjang ±1,5 m, <b>diletakkan di tanah</b> (bukan direntang), ujung diberi pemberat ringan (batu kecil dibungkus kain atau botol kecil berisi pasir). Alternatif lebih aman: <b>dua garis kapur</b>.",
    aturan: "Tali <b>tidak pernah</b> direntang setinggi kaki · satu anak per sungai · tunggu teman selesai mendarat dan keluar · tali bergeser? rapikan dulu.",
    cek: ["tali rata di tanah", "pemberat tidak tajam", "area pendaratan rata"] },
  { id: "P2-POS2", no: 2, nama: "Loncat Simpai", p: 2, alt: "Meloncat dengan dua kaki masuk ke dalam lingkaran.", lv: ["1 simpai", "2 simpai", "3 simpai"], aman: ["IK-ANTRE", "IK-LUTUT", "IK-PELUIT"],
    gerak: "Meloncat (P2) — tolakan 2 kaki, mendarat 2 kaki.", level: "★ loncat masuk 1 simpai · ★★ 2 simpai berderet, loncat berurutan · ★★★ 3 simpai berderet, loncat berurutan tanpa berhenti lama. Jarak antar-simpai: bersentuhan atau ±10 cm [usulan penulis].",
    alat: "<b>Simpai dari selang</b> plastik (panjang ±2 m untuk diameter ±60 cm), kedua ujung disambung potongan selang/kayu kecil lalu <b>dilakban rapat</b>. Untuk Fase A lebih aman <b>lingkaran kapur</b> diameter ±60 cm [perlu verifikasi ukuran sesuai anak].",
    aturan: "Bila memakai simpai selang: pastikan simpai rata di tanah dan tidak bergeser saat diinjak (bisa membuat tergelincir) — <b>disarankan lingkaran kapur</b> · satu anak di jalur simpai.",
    cek: ["sambungan selang rapat", "simpai tidak licin", "atau: lingkaran kapur sudah digambar"] },
  { id: "P2-POS3", no: 3, nama: "Loncat Katak", p: 2, alt: "Meloncat seperti katak dengan dua kaki di sepanjang garis.", lv: ["3 kali", "5 kali", "7 kali"], aman: ["IK-JARAK", "IK-LUTUT", "IK-PELUIT"],
    gerak: "Meloncat — variasi loncat katak (P2).", level: "Meloncat berturut-turut di sepanjang garis: ★ 3 kali · ★★ 5 kali · ★★★ 7 kali. Loncatan <b>kecil</b>; boleh berhenti sebentar di antara loncatan untuk kelas 1.",
    alat: "<b>Garis kapur</b> lurus ±5 m. Boleh diberi tanda daun teratai (lingkaran kapur kecil) setiap ±50 cm sebagai sasaran.",
    aturan: "Anak berikutnya mulai setelah teman di depan sudah 3 loncatan · loncatan kecil, tidak perlu jauh · bila lelah, berdiri dan berjalan ke ujung · hindari permukaan keras [perlu verifikasi: loncat katak berulang pada permukaan keras untuk anak 6–7 tahun — pertimbangkan membatasi di ★★★].",
    cek: ["permukaan rumput/tanah rata", "garis jelas", "jarak antar anak cukup"] },
  { id: "P2-POS4", no: 4, nama: "Lompat Kardus", p: 2, alt: "Melompati kardus yang rendah, satu kaki mendorong, mendarat dua kaki.", lv: ["rendah", "sedang", "tinggi"], aman: ["IK-ANTRE", "IK-ALAT", "IK-LUTUT"],
    gerak: "Melompat (P2) — tolakan 1 kaki, mendarat 2 kaki.", level: "Tinggi rintangan: ★ 10 cm · ★★ 15 cm · ★★★ 20 cm. Boleh dengan 2–3 langkah awalan. Tiga rintangan berdampingan berjarak ±1,5 m.",
    alat: "<b>Rintangan kardus</b>: lipat kardus bekas menjadi <b>prisma segitiga</b> (seperti tenda kecil) setinggi 10 / 15 / 20 cm, rekatkan dengan lakban; atau <b>stik/tongkat ringan diletakkan di atas 2 kun botol</b> (tidak diikat). Tanpa paku, staples terbuka, atau sudut tajam.",
    aturan: "Rintangan <b>harus mudah roboh</b> bila tersenggol — jangan diberi pemberat · rintangan roboh? tegakkan dulu, baru giliran berikutnya · satu anak per rintangan.",
    cek: ["tidak ada paku/staples", "rintangan roboh bila disentuh ringan", "area pendaratan rata"] },
  { id: "P2-POS5", no: 5, nama: "Pos Guru", guru: true, p: 2, alt: "Meloncat ke depan dari garis dengan dua kaki sementara guru mengamati.", lv: ["dekat", "sedang", "jauh"], aman: ["IK-ANTRE", "IK-LUTUT", "IK-PELUIT"],
    gerak: "Meloncat ke depan dari garis — <b>dinilai dengan rubrik meloncat</b>, 2 percobaan per siswa. Bila waktu cukup: rubrik melompat juga (lihat file rubrik).", level: "Garis kapur sasaran pendaratan [usulan penulis]: ★ ±30 cm · ★★ ±50 cm · ★★★ ±70 cm dari garis tolakan [perlu verifikasi jarak dengan guru]. Level <b>tidak</b> memengaruhi skor rubrik.",
    alat: "Garis kapur tolakan + 3 garis/lingkaran kapur sasaran. Guru berdiri <b>di samping</b> (±2–3 m) agar ayunan lengan, tolakan dua kaki, dan lutut saat mendarat terlihat.",
    aturan: "Satu anak meloncat, yang lain di belakang garis tunggu · tidak meloncat ke arah teman · mendarat di permukaan rata dan tidak keras.",
    cek: ["HP terisi daya, L-05 terbuka", "lembar rubrik cadangan", "area pendaratan rumput/tanah"] },
];

const svgI = (vb, inner, label, cls) => `<svg class="${cls || ""}" viewBox="${vb}" role="img" aria-label="${L.esc(label)}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

function front(c) {
  const team = I.teamIcon(c.no - 1);
  const stars = (n) => svgI(`0 0 ${n * 44 + 4} 46`, Array.from({ length: n }, (_, i) => star(24 + i * 44, 24, 19, true, 3)).join(""), ["Satu bintang", "Dua bintang", "Tiga bintang"][n - 1], "bintang");
  const rows = c.lv.map((w, i) => `<li class="lv"><span class="lv-star">${stars(i + 1)}</span>${svgI("0 0 150 90", MINI[c.id][i], `Gambar level ${i + 1}: ${w}`, "mini")}<span class="lv-word">${L.esc(w)}</span></li>`).join("");
  const safety = c.aman.map((k) => svgI("0 0 160 160", I.SAFETY[k].draw(), I.SAFETY[k].alt, "aman")).join("");
  return `<article class="side" aria-label="Sisi depan ${c.id}, untuk siswa"><div class="in depan">
  <span class="lubang" aria-hidden="true"></span>
  <header class="d-head">
    <span class="d-no" aria-label="Pos ${c.no}">${c.no}</span>
    <h3 class="d-nama">${L.esc(c.nama)}</h3>
    ${c.guru ? svgI("0 0 160 160", I.posGuruIcon(), "Ikon Pos Guru: guru memegang papan catatan", "d-guru") : ""}
    ${svgI("0 0 160 160", team, `Tim ${c.no}, ${I.TEAM[c.no - 1].nama}, mulai di pos ini`, "d-tim")}
  </header>
  ${D.DENAH[c.id] ? `<div class="d-main dua"><figure>${svgI("0 0 600 380", MAIN[c.id](), c.alt, "utama")}<figcaption>dari samping</figcaption></figure><figure>${svgI("0 0 600 600", D.DENAH[c.id].draw(), D.DENAH[c.id].alt, "denah")}<figcaption>dari atas</figcaption></figure></div>` : `<figure class="d-main">${svgI("0 0 600 380", MAIN[c.id](), c.alt, "utama")}</figure>`}
  <ol class="d-level" aria-label="Tiga level">${rows}</ol>
  <div class="d-aman" aria-label="Ikon keselamatan">${safety}</div>
</div></article>`;
}
function back(c) {
  return `<article class="side" aria-label="Sisi belakang ${c.id}, untuk guru"><div class="in belakang">
  <span class="lubang kiri" aria-hidden="true"></span>
  <header class="b-head"><span class="b-no">${c.no}</span><div><p class="b-kode">${c.id} · Pertemuan ${c.p} · sisi guru</p><h3 class="b-nama">${L.esc(c.nama)}</h3></div></header>
  <dl class="b-isi">
    <dt>Gerak</dt><dd>${c.gerak}</dd>
    <dt>Level rinci</dt><dd>${c.level}</dd>
    <dt>Alat &amp; cara membuat</dt><dd>${c.alat}</dd>
    <dt>Aturan keamanan</dt><dd>${c.aturan}</dd>
    <dt>Ikon di sisi depan</dt><dd>${c.aman.join(" · ")}</dd>
    <dt>Ceklis guru</dt><dd><ul class="cek">${c.cek.map((x) => `<li>${L.esc(x)}</li>`).join("")}</ul></dd>
  </dl>
  <p class="b-foot">Definisi kerja: melompat = tolakan 1 kaki; meloncat = tolakan 2 kaki. Sisi depan tanpa kata kanan/kiri. Kartu dibuat dengan bantuan AI (gambar SVG buatan kode), ditinjau pemilik.</p>
</div></article>`;
}

const CSS = `
:root{--bg:#f3f0ea;--panel:#fffdf8;--ink:#221c2a;--muted:#5b5266;--line:#d9d2c7;--accent:#5b3d91;--accent-soft:#ece5f7;--note:#fff4d6;--note-line:#e2c46a;--shadow:0 1px 2px rgba(34,28,42,.08),0 6px 20px rgba(34,28,42,.08);--body:"Nunito",system-ui,-apple-system,"Segoe UI",Arial,sans-serif;}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--bg:#17131c;--panel:#221c2a;--ink:#f1ecf6;--muted:#bdb2c9;--line:#3b3347;--accent:#bba4f0;--accent-soft:#2e2540;--note:#3a3018;--note-line:#8a7430;--shadow:0 1px 2px rgba(0,0,0,.4),0 6px 20px rgba(0,0,0,.35);color-scheme:dark}}
:root[data-theme="dark"]{--bg:#17131c;--panel:#221c2a;--ink:#f1ecf6;--muted:#bdb2c9;--line:#3b3347;--accent:#bba4f0;--accent-soft:#2e2540;--note:#3a3018;--note-line:#8a7430;--shadow:0 1px 2px rgba(0,0,0,.4),0 6px 20px rgba(0,0,0,.35);color-scheme:dark}
*{box-sizing:border-box}
html,body{margin:0}
body{background:var(--bg);color:var(--ink);font-family:var(--body);line-height:1.5;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.wrap{max-width:1040px;margin:0 auto;padding-top:28px;padding-bottom:48px;padding-left:max(16px, env(safe-area-inset-left, 0px));padding-right:max(16px, env(safe-area-inset-right, 0px))}
.intro{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:20px 22px;box-shadow:var(--shadow);margin-bottom:28px}
.eyebrow{font-size:.8rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--accent);margin:0}
h1{font-size:clamp(1.6rem,4vw,2.2rem);line-height:1.15;margin:.2em 0 .3em}
.intro p{margin:.4em 0;max-width:70ch}
.pills{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 4px;padding:0;list-style:none}
.pills li{background:var(--accent-soft);border-radius:999px;padding:3px 12px;font-size:.85rem;font-weight:700}
.howto{background:var(--note);border:1px solid var(--note-line);border-radius:12px;padding:12px 16px;margin-top:14px}
.howto h2{font-size:1rem;margin:0 0 6px}
.howto ol{margin:0;padding-left:1.3em}
.kartu{margin:0 0 36px}
.kartu>h2{font-size:1.15rem;margin:0 0 10px;display:flex;gap:10px;align-items:baseline;flex-wrap:wrap}
.kartu>h2 small{font-weight:600;color:var(--muted);font-size:.9rem}
.pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:18px}
/* kartu A5: latar putih tetap karena untuk dicetak */
.side{position:relative;container-type:inline-size;aspect-ratio:148/210;background:#ffffff;color:#221c2a;border:2px solid #2b2233;border-radius:18px;overflow:hidden;box-shadow:var(--shadow)}
.in{position:absolute;inset:0;padding:4.5cqw}
.side svg{display:block;max-width:100%}
.lubang{position:absolute;top:2.6cqw;right:2.6cqw;width:4cqw;height:4cqw;border-radius:50%;border:.4cqw dashed #8a8196}
.lubang.kiri{right:auto;left:2.6cqw}
.depan{display:grid;height:100%;grid-template-rows:auto minmax(0,1fr) auto auto;gap:2.4cqw}
.d-head{display:flex;align-items:center;gap:3cqw;padding-right:5cqw}
.d-no{flex:none;width:17cqw;height:17cqw;border-radius:50%;background:#2b2233;color:#fff;display:grid;place-items:center;font-weight:900;font-size:11cqw;line-height:1;border:.8cqw solid #fff;outline:.5cqw solid #2b2233}
.d-nama{flex:1;margin:0;font-size:6.8cqw;font-weight:800;line-height:1.08;color:#221c2a}
.d-tim,.d-guru{flex:none;width:14cqw;height:14cqw}
.d-main{margin:0;min-height:0;display:flex;align-items:center;justify-content:center}
.d-main svg{width:100%;height:100%;max-height:100%}
.d-main.dua{display:grid;grid-template-columns:1.2fr 1fr;gap:2.4cqw;align-items:center}
.d-main.dua figure{margin:0;min-height:0;display:flex;flex-direction:column;align-items:center;gap:.8cqw;height:100%;justify-content:center}
.d-main.dua svg{height:auto;max-height:calc(100% - 4cqw)}
.d-main.dua figcaption{font-size:2.6cqw;font-weight:800;color:#4e4659;line-height:1}
.d-level{list-style:none;margin:0;padding:0;display:grid;gap:1.4cqw}
.lv{display:grid;grid-template-columns:22cqw 21cqw 1fr;align-items:center;gap:2.4cqw;border-top:.3cqw solid #e4dfd6;padding-top:1.2cqw}
.lv:first-child{border-top:0;padding-top:0}
.lv-star svg{height:6.4cqw;width:auto}
.mini{width:21cqw;height:auto}
.lv-word{font-size:5cqw;font-weight:800;line-height:1.1;color:#221c2a}
.d-aman{display:flex;justify-content:space-around;gap:2cqw;border-top:.5cqw solid #2b2233;padding-top:2cqw}
.aman{width:20cqw;height:20cqw}
.belakang{display:flex;height:100%;flex-direction:column;gap:1.6cqw;font-size:2.55cqw;line-height:1.38}
.b-head{display:flex;gap:2.6cqw;align-items:center;padding-left:5cqw;border-bottom:.5cqw solid #2b2233;padding-bottom:1.8cqw}
.b-no{flex:none;width:9cqw;height:9cqw;border-radius:50%;background:#2b2233;color:#fff;display:grid;place-items:center;font-weight:900;font-size:5.4cqw}
.b-kode{margin:0;font-size:2.4cqw;font-weight:700;color:#4e4659;text-transform:uppercase;letter-spacing:.04em}
.b-nama{margin:0;font-size:4.6cqw;line-height:1.1}
.b-isi{margin:0;display:grid;gap:.4cqw}
.b-isi dt{font-weight:800;font-size:2.8cqw;color:#5b3d91;margin-top:.9cqw}
.b-isi dd{margin:0}
.cek{list-style:none;margin:0;padding:0}
.cek li{position:relative;padding-left:4.2cqw;margin:.4cqw 0}
.cek li::before{content:"";position:absolute;left:0;top:.35cqw;width:2.6cqw;height:2.6cqw;border:.35cqw solid #2b2233;border-radius:.5cqw}
.b-foot{margin:auto 0 0;font-size:2.1cqw;color:#4e4659;border-top:.3cqw solid #e4dfd6;padding-top:1.2cqw}
.foot{color:var(--muted);font-size:.85rem;margin-top:8px}
@page{size:A5 portrait;margin:0}
@media print{
  body{background:#fff}
  .intro,.kartu>h2,.foot{display:none}
  .wrap{max-width:none;padding:0}
  .kartu{margin:0}
  .pair{display:block}
  .side{width:148mm;height:210mm;aspect-ratio:auto;border:0;border-radius:0;box-shadow:none;break-after:page;page-break-after:always;break-inside:avoid}
  .lubang{border-color:#b0a8ba}
}
`;

function html() {
  const sections = CARDS.map((c) => `<section class="kartu" id="${c.id.toLowerCase()}" aria-labelledby="h-${c.id.toLowerCase()}">
<h2 id="h-${c.id.toLowerCase()}">${c.id} · ${L.esc(c.nama)} <small>depan untuk siswa · belakang untuk guru</small></h2>
<div class="pair">
${front(c)}
${back(c)}
</div></section>`).join("\n");
  return `<title>Kartu Pos Lapangan</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&display=swap">
<style>${CSS}</style>
<div class="wrap">
<header class="intro">
  <p class="eyebrow">Tahap 4 · Visual · cetak A5 dua sisi</p>
  <h1>Kartu Pos Lapangan</h1>
  <p>Sepuluh kartu pos untuk sesi praktik PJOK SD Fase A kelas 1–2: lima pos Pertemuan 1 (berjalan &amp; berlari) dan lima pos Pertemuan 2 (melompat &amp; meloncat). Sisi depan untuk siswa (gambar, bintang level, ikon keselamatan, hampir tanpa teks); sisi belakang untuk guru (level rinci, alat, aturan keamanan, ceklis).</p>
  <ul class="pills"><li>Status: menunggu approval</li><li>v1 · 28 November 2026</li><li>Gaya A: kartun vektor datar</li><li>Model gerak: guru berpita merah</li></ul>
  <div class="howto"><h2>Cara mencetak</h2><ol>
    <li>Unduh file ini atau buka langsung di browser komputer (Chrome/Edge disarankan), lalu pilih <b>Cetak</b> dari menu browser (Ctrl+P atau Cmd+P). Halaman ini sengaja tanpa tombol cetak.</li>
    <li>Atur: kertas <b>A5</b>, tegak, skala <b>100%</b>, margin <b>tidak ada</b>, centang <b>grafik latar belakang</b>.</li>
    <li>Cetak <b>dua sisi, balik di sisi panjang</b>: setiap kartu tercetak depan lalu belakang (20 halaman). Kartu tetap terbaca bila dicetak hitam-putih.</li>
    <li>Laminasi atau masukkan plastik bening, bulatkan sudut, lubangi tanda lingkaran putus-putus di sudut atas untuk diikat ke kun botol.</li>
  </ol></div>
  <p class="foot">Ikon tim di kartu = tim yang memulai di pos tersebut (Tim 1 di Pos 1, dan seterusnya, sesuai denah K-POS). Bila kartu sulit terlihat dari 2–3 m, cetak sisi depan di A4 (keputusan pemilik).</p>
</header>
<main>
${sections}
</main>
<p class="foot">Gambar digambar dengan kode SVG oleh tim AI proyek (tanpa generator gambar AI, tanpa Canva). Tokoh dan ikon adalah rancangan orisinal.</p>
</div>
`;
}

function build(write) { write("kartu-pos/kartu-pos-p1-p2.html", html()); }
module.exports = { build, CARDS, MAIN, MINI };
