/* =========================================================
   KONFIGURASI APLIKASI — satu-satunya tempat mengganti nama aplikasi.
   Ganti `namaAplikasi` (dan `namaPendek` untuk ikon di HP), simpan,
   lalu muat ulang halaman. Judul tab, bilah atas, Beranda, Tentang,
   dan manifest PWA (lewat service worker) ikut berubah.
   File ini juga dibaca oleh sw.js (importScripts), jadi jangan pakai
   `window` atau `document` di sini.
   ========================================================= */
var KONFIG = {
  namaAplikasi: 'PJOK Gerak Ceria',      // nama SEMENTARA (keputusan pemilik no. 8)
  namaPendek: 'Gerak Ceria',             // dipakai di bawah ikon HP/TV (maks. ±12 huruf)
  versi: '0.1.4-prototipe',              // naikkan bila isi berubah agar cache offline diperbarui
  deskripsi: 'Media pembelajaran PJOK SD kelas 1–2: pola gerak dasar lokomotor bersama Movira.',
  warnaTema: '#1d2433',
  warnaLatar: '#fff6ea',

  tokoh: { nama: 'Movira', panggilan: 'Movir' },

  // Kalimat kejujuran AI (teks layar UI-05). Wajib tampil di Tentang & Menu Guru.
  kredit: 'Suara Movira dan narator dibuat dengan AI (ElevenLabs). Efek bunyi juga dibuat dengan AI (ElevenLabs). Tokoh Movira (panggilan Movir) adalah rancangan orisinal.',

  // 5 tim bawaan (warna selalu disertai ikon dan nomor). Nama bisa diubah di Menu Guru.
  tim: [
    { no: 1, nama: 'Matahari', warna: '#f5c518', ikon: 'aset/ikon/tim/tim-1-matahari.svg' },
    { no: 2, nama: 'Daun',     warna: '#52a447', ikon: 'aset/ikon/tim/tim-2-daun.svg' },
    { no: 3, nama: 'Ombak',    warna: '#3d7fd1', ikon: 'aset/ikon/tim/tim-3-ombak.svg' },
    { no: 4, nama: 'Bunga',    warna: '#ee8fb5', ikon: 'aset/ikon/tim/tim-4-bunga.svg' },
    { no: 5, nama: 'Batu',     warna: '#9aa0a8', ikon: 'aset/ikon/tim/tim-5-batu.svg' }
  ],

  jumlahSiswaBawaan: 30,          // kode siswa S01–S30
  durasiRotasiMenitBawaan: 6,     // rotasi pos di lapangan (panduan guru: 5 pos × 6 menit)
  folderAudio: 'audio/',          // audio/<ID-baris>.mp3, mis. audio/P1-S02-L01.mp3
  folderVideo: 'video/',          // video/<kode>.mp4, mis. video/V-01.mp4 · sudut depan: video/<kode>-depan.mp4
  // Tiru di tempat dua sudut: true = video depan dibalik kiri-kanan oleh aplikasi (efek cermin).
  // false = sesuai keputusan desainer (cermin alami, file -depan tidak dibalik); menunggu konfirmasi pemilik (README 4b).
  cerminDepan: false,
  kunciPenyimpanan: 'pjok-gerak-ceria'  // awalan data di perangkat (jangan diubah setelah dipakai)
};
if (typeof self !== 'undefined') { self.KONFIG = KONFIG; }
