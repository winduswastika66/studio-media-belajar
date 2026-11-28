/* =========================================================
   Service worker: menyimpan file inti agar aplikasi jalan offline.
   - Nama cache memakai KONFIG.versi (js/config.js): naikkan versi setelah
     mengubah isi agar perangkat mengunduh ulang.
   - manifest.webmanifest dibuat dari KONFIG (nama aplikasi di satu tempat).
   - Audio/video/huruf disimpan saat pertama kali diputar/dimuat (runtime).
   Aplikasi tetap berjalan tanpa service worker (file:// atau di dalam iframe).
   ========================================================= */
importScripts('js/config.js');
// daftar audio & video yang sudah ada → ikut disimpan saat pemasangan (narasi, efek bunyi, video)
try { importScripts('data/media-tersedia.js'); } catch (e) { self.MEDIA_TERSEDIA = { audio: [], sfx: [], video: [] }; }
var CACHE = 'pjok-' + KONFIG.versi;
var INTI = [
  "./",
  "index.html",
  "css/app.css",
  "js/app.js",
  "js/config.js",
  "js/game.js",
  "js/guru.js",
  "js/kelas.js",
  "js/lapangan.js",
  "js/media.js",
  "js/movira.js",
  "js/store.js",
  "data/media-tersedia.js",
  "data/naskah.js",
  "data/p1.js",
  "data/p2.js",
  "data/panduan.js",
  "data/rubrik.js",
  "data/soal.js",
  "aset/figur/fig-KL-JLN-1.svg",
  "aset/figur/fig-KL-JLN-2.svg",
  "aset/figur/fig-KL-JLN-3.svg",
  "aset/figur/fig-KL-LMP-1.svg",
  "aset/figur/fig-KL-LMP-2.svg",
  "aset/figur/fig-KL-LMP-3.svg",
  "aset/figur/fig-KL-LNC-1.svg",
  "aset/figur/fig-KL-LNC-2.svg",
  "aset/figur/fig-KL-LNC-3.svg",
  "aset/figur/fig-KL-LRI-1.svg",
  "aset/figur/fig-KL-LRI-2.svg",
  "aset/figur/fig-KL-LRI-3.svg",
  "aset/app/ikon-180.png",
  "aset/app/ikon-192.png",
  "aset/app/ikon-512.png",
  "aset/app/ikon-maskable-512.png",
  "aset/denah/denah-p1-pos1.svg",
  "aset/denah/denah-p1-pos2.svg",
  "aset/denah/denah-p1-pos4.svg",
  "aset/denah/denah-p2-pos1.svg",
  "aset/denah/denah-p2-pos3.svg",
  "aset/denah/peta-pos-p1.svg",
  "aset/denah/peta-pos-p2.svg",
  "aset/kartu-langkah/JJK-12.svg",
  "aset/kartu-langkah/JJK-22.svg",
  "aset/kartu-langkah/KL-JLN-1.svg",
  "aset/kartu-langkah/KL-JLN-2.svg",
  "aset/kartu-langkah/KL-JLN-3.svg",
  "aset/kartu-langkah/KL-LMP-1.svg",
  "aset/kartu-langkah/KL-LMP-2.svg",
  "aset/kartu-langkah/KL-LMP-3.svg",
  "aset/kartu-langkah/KL-LNC-1.svg",
  "aset/kartu-langkah/KL-LNC-2.svg",
  "aset/kartu-langkah/KL-LNC-3.svg",
  "aset/kartu-langkah/KL-LRI-1.svg",
  "aset/kartu-langkah/KL-LRI-2.svg",
  "aset/kartu-langkah/KL-LRI-3.svg",
  "aset/movira/movira-ekspresi-bangga.svg",
  "aset/movira/movira-ekspresi-berpikir.svg",
  "aset/movira/movira-ekspresi-bingung-ramah.svg",
  "aset/movira/movira-ekspresi-kaget-oleng.svg",
  "aset/movira/movira-ekspresi-penasaran.svg",
  "aset/movira/movira-ekspresi-sedih-kecil.svg",
  "aset/movira/movira-ekspresi-semangat.svg",
  "aset/movira/movira-ekspresi-senang.svg",
  "aset/movira/movira-pose-ups-lengan-kaku.svg",
  "aset/movira/movira-pose-ups-mendarat-oleng.svg",
  "aset/movira/movira-rig.svg",
  "aset/movira/movira-samping.svg",
  "aset/ikon/kepingan/kepingan-jalan-mati.svg",
  "aset/ikon/kepingan/kepingan-jalan-menyala.svg",
  "aset/ikon/kepingan/kepingan-kombinasi-mati.svg",
  "aset/ikon/kepingan/kepingan-kombinasi-menyala.svg",
  "aset/ikon/kepingan/kepingan-lari-mati.svg",
  "aset/ikon/kepingan/kepingan-lari-menyala.svg",
  "aset/ikon/kepingan/kepingan-lompat-mati.svg",
  "aset/ikon/kepingan/kepingan-lompat-menyala.svg",
  "aset/ikon/kepingan/kepingan-loncat-mati.svg",
  "aset/ikon/kepingan/kepingan-loncat-menyala.svg",
  "aset/ikon/kepingan/kepingan-variasi-mati.svg",
  "aset/ikon/kepingan/kepingan-variasi-menyala.svg",
  "aset/ikon/aturan/aturan-antre.svg",
  "aset/ikon/aturan/aturan-dengar.svg",
  "aset/ikon/aturan/aturan-lihat.svg",
  "aset/ikon/aturan/aturan-tenang.svg",
  "aset/ikon/tim/tim-1-matahari.svg",
  "aset/ikon/tim/tim-2-daun.svg",
  "aset/ikon/tim/tim-3-ombak.svg",
  "aset/ikon/tim/tim-4-bunga.svg",
  "aset/ikon/tim/tim-5-batu.svg",
  "aset/ikon/bintang/bintang-kosong.svg",
  "aset/ikon/bintang/bintang-level-1.svg",
  "aset/ikon/bintang/bintang-level-2.svg",
  "aset/ikon/bintang/bintang-level-3.svg",
  "aset/ikon/bintang/bintang-penuh.svg",
  "aset/ikon/keselamatan/IK-ALAT.svg",
  "aset/ikon/keselamatan/IK-ANTRE.svg",
  "aset/ikon/keselamatan/IK-JARAK.svg",
  "aset/ikon/keselamatan/IK-LUTUT.svg",
  "aset/ikon/keselamatan/IK-MATA.svg",
  "aset/ikon/keselamatan/IK-PELUIT.svg",
  "aset/ikon/tombol/tombol-benar.svg",
  "aset/ikon/tombol/tombol-ups.svg",
  "aset/ikon/jempol/jempol-atas.svg",
  "aset/ikon/jempol/jempol-bawah.svg",
  "aset/ikon/jempol/jempol-samping.svg",
  "aset/ikon/pos/ikon-pos-guru.svg",
  "aset/ikon/pos/nomor-pos-1.svg",
  "aset/ikon/pos/nomor-pos-2.svg",
  "aset/ikon/pos/nomor-pos-3.svg",
  "aset/ikon/pos/nomor-pos-4.svg",
  "aset/ikon/pos/nomor-pos-5.svg"
];

var MT = self.MEDIA_TERSEDIA || {};
var AUDIO = (MT.audio || []).map(function (n) { return KONFIG.folderAudio + n + '.mp3'; })
  .concat((MT.sfx || []).map(function (n) { return KONFIG.folderAudio + 'sfx/' + n + '.mp3'; }));
// video yang sudah ada (mis. animasi sementara / rekaman guru) → ikut disimpan dengan pola yang sama
var VIDEO = (MT.video || []).map(function (n) { return KONFIG.folderVideo + n + '.mp4'; });
INTI = INTI.concat(AUDIO).concat(VIDEO);

/* Permintaan sebagian (Range) dari elemen <audio>/<video>: layani dari cache bila
   file utuh sudah tersimpan, agar audio tetap berbunyi saat offline. */
function jawabRange(req, res) {
  return res.arrayBuffer().then(function (buf) {
    var m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
    var total = buf.byteLength;
    var awal = m && m[1] ? parseInt(m[1], 10) : 0;
    var akhir = m && m[2] ? parseInt(m[2], 10) : total - 1;
    if (!m || isNaN(awal) || awal >= total) {
      return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } });
    }
    akhir = Math.min(akhir, total - 1);
    return new Response(buf.slice(awal, akhir + 1), {
      status: 206, statusText: 'Partial Content',
      headers: {
        'Content-Type': res.headers.get('Content-Type') || (/\.mp4$/i.test(new URL(req.url).pathname) ? 'video/mp4' : 'audio/mpeg'),
        'Content-Range': 'bytes ' + awal + '-' + akhir + '/' + total,
        'Content-Length': String(akhir - awal + 1), 'Accept-Ranges': 'bytes'
      }
    });
  });
}

function manifest() {
  return {
    name: KONFIG.namaAplikasi, short_name: KONFIG.namaPendek, description: KONFIG.deskripsi, lang: 'id',
    start_url: './index.html#beranda', scope: './', display: 'standalone', orientation: 'any',
    background_color: KONFIG.warnaLatar, theme_color: KONFIG.warnaTema,
    icons: [
      { src: 'aset/app/ikon-192.png', sizes: '192x192', type: 'image/png' },
      { src: 'aset/app/ikon-512.png', sizes: '512x512', type: 'image/png' },
      { src: 'aset/app/ikon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
    ]
  };
}

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    // tambahkan satu per satu agar satu file gagal tidak menggagalkan semuanya
    return Promise.all(INTI.map(function (u) { return c.add(u).catch(function () { }); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('pjok-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin === location.origin && /manifest\.webmanifest$/.test(url.pathname)) {
    e.respondWith(new Response(JSON.stringify(manifest()), { headers: { 'Content-Type': 'application/manifest+json' } }));
    return;
  }
  var bolehSimpan = url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!bolehSimpan) return;
  if (req.headers.get('range')) {
    // potongan audio/video: dari cache bila file utuh tersimpan; selain itu ke jaringan
    if (url.origin !== location.origin) return;
    e.respondWith(caches.open(CACHE).then(function (c) {
      return c.match(req.url, { ignoreSearch: true }).then(function (r) {
        return r ? jawabRange(req, r) : fetch(req);
      });
    }).catch(function () { return fetch(req); }));
    return;
  }
  // cache dulu, lalu perbarui di latar (stale-while-revalidate)
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(req, { ignoreSearch: url.origin === location.origin }).then(function (ada) {
      var jaringan = fetch(req).then(function (res) {
        if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone());
        return res;
      }).catch(function () { return ada || Response.error(); });
      return ada || jaringan;
    });
  }));
});
