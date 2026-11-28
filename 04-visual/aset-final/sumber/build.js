/* Jalankan: node 04-visual/aset-final/sumber/build.js  → menulis semua SVG ke 04-visual/aset-final/ */
"use strict";
const fs = require("fs");
const path = require("path");
const L = require("./lib");
const K = require("./kartu");
const I = require("./ikon");

const ROOT = path.resolve(__dirname, "..");
const written = [];
function write(rel, content) {
  const p = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
  written.push(rel);
}

/* ---------- Movira (konsep B1 "Movir Ramping", Oranye Semangat) ---------- */
const MV = require("./movira");
const MOVIRA_VB = "-10 20 320 370";
const RIG_NOTE = "Rig Movira gaya A, konsep B1 Movir Ramping (Oranye Semangat). kiri/kanan = sisi tubuh Movira sendiri; sisi KIRI Movira tampak di kanan penonton (tampak depan), menghadap penonton saat bergerak kiri→kanan, dan memakai pita merah bergaris putih. " +
  "Putar setiap lapisan pada data-pivot (koordinat viewBox, posisi istirahat). Hierarki: lengan-atas > lengan-bawah > tangan; paha > betis > sepatu; kepala > antena, visor > mata. Titik pivot: ";
function pivText(pivots) { return pivots.map((p) => `${p[0]} = (${L.f(p[1][0])}, ${L.f(p[1][1])}) ${p[2]}`).join("; "); }
function moviraFile(name, file, title, desc) {
  const { body, pivots } = MV.movira(name);
  write("movira/" + file, L.svgFile({ id: file.replace(".svg", ""), vb: MOVIRA_VB, w: 480, h: 555, title, desc, comment: RIG_NOTE + pivText(pivots), body }));
}
const BASE = "robot ramping putih dengan kepala bulat, ikat kepala kuning, layar visor biru tua dengan mata biru muda menyala, penutup telinga dan sendi oranye, lambang petir oranye di dada, peluit kuning pucat berkalung tali kuning, sepatu oranye, dan pita merah bergaris putih di pergelangan tangan dan kaki kiri";
moviraFile("netral", "movira-rig.svg", "Movira, robot ramping putih-oranye berikat kepala kuning, berdiri tegak dengan pose netral.",
  `Rig berlapis Movira gaya A (kartun vektor datar), tampak depan: ${BASE}.`);
const EXPRS = [
  ["senang", "Movira senang: mata melengkung tersenyum di layar, satu tangan melambai."],
  ["penasaran", "Movira penasaran: satu mata membesar, mata lain melirik ke atas, kepala sedikit miring, tangan menunjuk."],
  ["bingung-ramah", "Movira bingung tapi ramah: satu mata garis miring, satu mata bergelombang, kepala miring, menggaruk kepala."],
  ["kaget-oleng", "Movira kaget dan oleng: kedua mata berbentuk huruf O, badan miring, kedua lengan terangkat."],
  ["bangga", "Movira bangga: mata berbentuk tanda caping ke atas, tangan di pinggang, lambang petir di dada bersinar."],
  ["sedih-kecil", "Movira sedikit sedih: mata layu miring ke tengah, antena menunduk, lengan lurus ke bawah."],
  ["semangat", "Movira bersemangat: mata berbentuk bintang, kedua lengan terangkat, lambang dada bersinar, kilau di sekitarnya."],
  ["berpikir", "Movira berpikir: satu mata garis datar, satu mata melirik ke atas, tangan di dagu, tiga gelembung pikiran."],
];
for (const [n, alt] of EXPRS) moviraFile(n, `movira-ekspresi-${n}.svg`, alt, `Ekspresi Movira "${n}" dari rig yang sama (lapisan dan id identik dengan movira-rig.svg). Ekspresi dibaca dari BENTUK MATA di layar visor dan pose tubuh, bukan dari warna.`);
moviraFile("ups-lengan-kaku", "movira-pose-ups-lengan-kaku.svg", "Movira jalan di tempat dengan kedua lengan lurus kaku di samping badan (contoh gerak keliru).",
  "Pose kunci UPS untuk ANI-08 (jalan di tempat, lengan kaku) dan acuan ANI-13a (berlari lengan lurus kaku). Kaki berpita terangkat, lengan lurus tanpa tekukan siku, garis tanda kaku di samping lengan. Selalu diikuti versi benar.");
moviraFile("ups-mendarat-oleng", "movira-pose-ups-mendarat-oleng.svg", "Movira mendarat dengan satu kaki lalu oleng, lengan terangkat, mata kaget berbentuk O (contoh gerak keliru).",
  "Pose kunci UPS untuk ANI-21 (melompat kecil, mendarat satu kaki lalu oleng). Badan miring, kaki berpita terangkat ke samping, garis oleng di dekat kaki tumpu. Selalu diikuti versi benar (mendarat dua kaki, lutut menekuk).");
{
  const { body, pivots } = MV.moviraSamping();
  write("movira/movira-samping.svg", L.svgFile({ id: "movira-samping", vb: "60 20 200 370", w: 300, h: 555,
    title: "Movira tampak samping menghadap kanan, sisi kiri berpita menghadap penonton.",
    desc: `Rig berlapis tampak samping untuk animasi berjalan/berlari dari kiri ke kanan layar: ${BASE}. Lengan dan kaki kanan (jauh) diberi warna lebih gelap dan digambar di belakang badan.`,
    comment: RIG_NOTE + "Tampak samping: -kiri = sisi dekat penonton, -kanan = sisi jauh. " + pivText(pivots), body }));
}
write("movira/movira-turnaround.svg", L.svgFile({ id: "movira-turnaround", w: 900, h: 430,
  title: "Lembar putar Movira: tampak depan, samping, dan belakang.",
  desc: `Turnaround Movira konsep B1 Oranye Semangat: ${BASE}. Dari belakang terlihat panel baterai oranye berlambang petir dan simpul ikat kepala; pita tampak di sisi kiri penonton karena itu sisi kiri Movira.`,
  body: MV.turnaround() }));

/* ---------- Kartu langkah & jejak ---------- */
for (const k of K.KARTU) write(`kartu-langkah/${k.kode}.svg`, K.kartuLangkah(k));
for (const j of K.JEJAK) write(`kartu-langkah/${j.kode}.svg`, K.kartuJejak(j));

/* ---------- Ikon ---------- */
const ic = (rel, id, title, desc, body, defs, w, h) => write("ikon/" + rel, L.svgFile({ id, w: w || 160, h: h || 160, title, desc, body, defs }));
for (const k in I.SAFETY) ic(`keselamatan/${k}.svg`, k.toLowerCase(), I.SAFETY[k].alt, `${k} — ikon keselamatan tanpa teks (gaya A).`, I.SAFETY[k].draw());
I.TEAM.forEach((t, i) => ic(`tim/tim-${i + 1}-${t.nama.toLowerCase()}.svg`, `tim-${i + 1}`, `Tim ${i + 1}, ${t.nama}.`, `Ikon tim ${t.nama} bernomor ${i + 1}; warna tim selalu disertai bentuk dan nomor.`, I.teamIcon(i)));
for (const k in I.RULES) ic(`aturan/aturan-${k}.svg`, `aturan-${k}`, I.RULES[k].alt, `Ikon aturan kelas "${k}" untuk layar K-ATR; kata di bawah ikon ditampilkan aplikasi.`, I.RULES[k].draw());
I.THUMBS.forEach((t) => { const p = `jp-${t.nama}`; ic(`jempol/jempol-${t.nama}.svg`, p, t.alt, "Jempol bergaya 3D (gradasi kulit, kilap, kuku, manset biru, bayangan lembut) yang seluruhnya berada di dalam lingkaran latar datar.", I.thumbIcon(t, p), L.thumbDefs(p)); });
ic("tombol/tombol-benar.svg", "tombol-benar", "Tombol Benar: jempol ke atas di lingkaran hijau dengan tulisan Benar.", "Tombol game GM2 (UI-02). Dibedakan dari tombol Ups oleh ikon (jempol vs wajah bingung), bukan hanya warna.", I.tombolBenar("tb"), L.thumbDefs("tb"), 360, 160);
ic("tombol/tombol-ups.svg", "tombol-ups", "Tombol Ups: wajah bingung di lingkaran oranye dengan tulisan Ups.", "Tombol game GM2 (UI-02). Wajah bingung ramah, bukan wajah sedih atau marah.", I.tombolUps(), null, 360, 160);
ic("bintang/bintang-penuh.svg", "bintang-penuh", "Bintang penuh.", "Bintang kuning bergaris tepi gelap.", L.star(80, 84, 70, true, 6));
ic("bintang/bintang-kosong.svg", "bintang-kosong", "Bintang kosong.", "Bintang putih bergaris putus-putus (belum didapat).", L.star(80, 84, 70, false, 6));
[["1", "Satu bintang, mudah."], ["2", "Dua bintang, sedang."], ["3", "Tiga bintang, tantangan."]].forEach(([n, alt]) => {
  const k = +n, w = 40 + k * 120;
  let s = ""; for (let i = 0; i < k; i++) s += L.star(80 + i * 120, 84, 62, true, 6);
  ic(`bintang/bintang-level-${n}.svg`, `bintang-level-${n}`, alt, "Penanda level UI-03; terbaca hitam-putih karena jumlah bintang, bukan warna.", s, null, w, 160);
});
for (const g of I.GEARS) for (const on of [true, false]) {
  ic(`kepingan/kepingan-${g.nama}-${on ? "menyala" : "mati"}.svg`, `kp-${g.nama}-${on ? "on" : "off"}`,
    `Kepingan Energi ${g.label}, ${on ? "menyala" : "belum menyala"}.`,
    `Roda gigi Kepingan Energi Gerak "${g.label}". ${on ? "Menyala: kuning dengan sinar." : "Mati: abu-abu, lingkaran dalam putus-putus, tanpa sinar."} Perbedaan terbaca tanpa warna.`, I.gearIcon(g.nama, on));
}
ic("pos/ikon-pos-guru.svg", "pos-guru", "Pos Guru: guru berdiri memegang papan catatan.", "Ikon Pos Amatan Guru untuk kartu pos dan denah K-POS.", I.posGuruIcon());
for (let n = 1; n <= 5; n++) ic(`pos/nomor-pos-${n}.svg`, `nomor-pos-${n}`, `Pos ${n}.`, "Lingkaran nomor pos untuk kartu pos dan denah.",
  `<circle cx="80" cy="80" r="74" fill="${OUT_POS(n)}" stroke="${L.OUT}" stroke-width="5"/><circle cx="80" cy="80" r="64" fill="none" stroke="#ffffff" stroke-width="3"/>` + L.text(80, 112, String(n), 92, { fill: "#ffffff", weight: 900 }));
function OUT_POS() { return "#2b2233"; }

/* ---------- Denah tampak atas & peta pos ---------- */
const D = require("./denah");
for (const id in D.DENAH) {
  const d = D.DENAH[id];
  write(`denah/denah-${id.toLowerCase()}.svg`, L.svgFile({ id: "denah-" + id.toLowerCase(), w: 600, h: 600, title: d.alt,
    desc: `Denah tampak atas ${id} ${d.nama} (gaya A). Legenda: titik oranye = kun botol; garis putih bertepi gelap = garis kapur; garis biru tua = tali; garis putus-putus biru berpanah = jalur gerak; bendera hijau = mulai; bendera kotak-kotak = akhir; bintang = level. Ukuran mengikuti dokumen kartu pos (tidak berskala).`,
    body: d.draw() }));
}
for (const p of [1, 2]) write(`denah/peta-pos-p${p}.svg`, L.svgFile({ id: `peta-pos-p${p}`, w: 800, h: 450, title: D.PETA_ALT[p],
  desc: `Denah K-POS Pertemuan ${p} (16:9): lima pos bernomor 1–5 dengan gambar alat dari atas, ikon tim di pos awal (Tim N mulai di Pos N), panah rotasi searah jarum jam. Nama pos tidak ditulis (dibacakan narasi).`,
  body: D.peta(p) }));

module.exports = { written };
if (require.main === module) {
  // kartu pos dibangun oleh pos.js
  require("./pos").build(write);
  console.log(written.length + " file ditulis");
  const by = {};
  written.forEach((w) => { const d = w.split("/").slice(0, -1).join("/") || "."; by[d] = (by[d] || 0) + 1; });
  console.log(by);
}
