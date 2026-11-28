# PJOK Gerak Ceria — Prototipe Aplikasi (Pertemuan 1–2)

- **Sasaran:** guru PJOK & siswa SD kelas 1–2 (Fase A); TV sentuh 1920×1080 (Mode Kelas) dan HP guru (Mode Lapangan)
- **Status:** draf prototipe — menunggu approval pemilik
- **Tanggal:** 28 November 2026 · versi `0.1.0-prototipe`
- **Dibangun oleh:** agent `pengembang-aplikasi` (kode dibuat dengan bantuan AI) dari bahan yang sudah disetujui
  (02-desain, 03-materi, 04-visual). Nama aplikasi masih **sementara**.

## 1. Cara membuka

| Cara | Langkah | Catatan |
|---|---|---|
| Server lokal (disarankan) | Di folder `aplikasi/`: `python3 -m http.server 8000`, lalu buka `http://localhost:8000` | Mode offline (service worker) aktif, Movira bisa berkedip |
| Langsung dari berkas | Klik dua kali `index.html` | Jalan tanpa service worker; Movira tampil tanpa kedip |
| Hosting statis (GitHub Pages, Netlify, server sekolah) | Unggah isi folder `aplikasi/` apa adanya | Perlu HTTPS agar bisa dipasang sebagai aplikasi |

Tidak ada langkah build dan tidak ada dependensi; semua file lokal. Hanya huruf Nunito yang diambil dari Google Fonts
(bila offline, memakai huruf sistem).

Pintasan Mode Kelas di laptop: panah kanan = Lanjut, panah kiri = Kembali.

## 2. Struktur folder

```
aplikasi/
├── index.html              satu halaman: Beranda, Mode Kelas, Mode Lapangan, Menu Guru, Tentang
├── manifest.webmanifest    manifest PWA cadangan (yang dipakai dibuat service worker dari config.js)
├── sw.js                   service worker (offline-first; aplikasi tetap jalan tanpanya)
├── css/app.css             tampilan (tingkat 3: bilah atas gelap, krem-oranye, tombol oranye besar)
├── js/
│   ├── config.js           ★ NAMA APLIKASI dan pengaturan dasar (satu-satunya tempat)
│   ├── store.js            penyimpanan di perangkat (localStorage + cadangan memori), unduh CSV
│   ├── media.js            narasi per ID baris, efek bunyi Web Audio, video/penanda video
│   ├── movira.js           Movira: ekspresi SVG, napas & kedip pelan
│   ├── kelas.js            Mode Kelas (kanvas 1920×1080, bilah guru, 22 tata letak layar)
│   ├── game.js             TB, GM1, GM2, Jejak Kakiku, GM4 (seret), GM3 (seret)
│   ├── lapangan.js         Mode Lapangan: timer rotasi, peta, pos, rubrik + predikat otomatis
│   ├── guru.js             Menu Guru
│   └── app.js              rute halaman, Beranda, Tentang, pendaftaran service worker
├── data/                   ISI (boleh direvisi tanpa menyentuh kode)
│   ├── naskah.js           243 baris naskah v2: ID, pembicara, teks/subtitle, emosi, durasi
│   ├── p1.js, p2.js        24 layar per pertemuan (urutan storyboard) + baris yang diputar
│   ├── soal.js             bank soal game (kunci, umpan balik, butir per kelas, cadangan)
│   ├── rubrik.js           kriteria rubrik, aturan predikat, kolom CSV, data 5 pos per pertemuan
│   ├── panduan.js          panduan guru ringkas
│   └── media-tersedia.js   daftar file audio/video yang sudah ada
├── aset/                   salinan aset final (aslinya di 04-visual/aset-final tidak diubah)
│   ├── movira/ kartu-langkah/ ikon/ denah/
│   ├── figur/              figur guru dari kartu langkah (untuk kotak video penanda)
│   └── app/                ikon PWA (dari Movira B1)
├── audio/README.md         aturan nama file narasi
├── video/README.md         aturan nama file video
├── alat/                   alat bantu opsional (Python): impor-naskah.py, daftar-media.py
└── uji/                    uji.js (Playwright), tangkapan layar PNG, contoh CSV
```

## 3. Mengganti nama aplikasi

Buka `js/config.js`, ubah `namaAplikasi` (dan `namaPendek` untuk ikon HP), simpan, muat ulang.
Judul tab, bilah atas, Beranda, Tentang dan manifest PWA ikut berubah. Naikkan juga `versi`
(mis. `0.1.1`) agar perangkat yang sudah memasang aplikasi mengunduh ulang file.
(File `manifest.webmanifest` statis hanya cadangan sebelum service worker aktif; boleh disamakan bila ingin.)

## 4. Memasukkan suara dan video

1. Taruh narasi di `audio/` dengan nama **ID baris**: `P1-S02-L01.mp3` (lihat `audio/README.md`).
   Baris "pakai ulang" otomatis memutar file sumbernya; baris siswa (`-R0x`) tidak direkam.
2. Taruh video di `video/` dengan nama **kode**: `V-01.mp4`, `V-01-depan.mp4` (sudut depan), `V-11-1.mp4`, dst.
3. Daftarkan nama file di `data/media-tersedia.js` — atau jalankan `python3 alat/daftar-media.py` dari folder `aplikasi/`,
   atau Menu Guru → Pengaturan → "Cari file audio/video otomatis".
4. Naikkan `versi` di `config.js` agar file baru ikut tersimpan offline.

Selama file belum ada: muncul **penanda** (ikon speaker + ID baris / kotak video lapangan lembut + figur + kode),
subtitle tetap tampil, dan lama tampil mengikuti kolom durasi naskah, sehingga pelajaran tetap bisa berjalan.

Bila naskah direvisi: edit `data/naskah.js` langsung, atau jalankan `python3 aplikasi/alat/impor-naskah.py` dari folder proyek
(membaca naskah terbaru di `03-materi/`).

## 5. Memasang di TV/HP sebagai aplikasi (PWA)

1. Buka alamat aplikasi (HTTPS atau `localhost`) di Chrome/Edge sekali saat **online** — file inti tersimpan otomatis.
   Di Beranda muncul lencana "siap offline ✓".
2. **HP Android / TV Android / Chromebook / laptop:** menu ⋮ → "Instal aplikasi" atau "Tambahkan ke layar utama".
3. **iPhone/iPad:** Safari → tombol Bagikan → "Tambahkan ke Layar Utama".
4. Setelah itu aplikasi bisa dibuka tanpa internet. Audio/video tersimpan offline setelah pernah diputar sekali.

## 6. Yang sudah jadi

- Beranda: pilih Pertemuan 1/2, kelas 1/2, Mode Kelas, Mode Lapangan, Menu Guru, Tentang; status online/offline.
- **Mode Kelas** 24 layar × 2 pertemuan sesuai storyboard; bilah guru kecil di kanan atas (Kembali, Lanjut, Sinyal, Poin,
  Timer, Baris, Info layar, Keluar); target sentuh siswa ≥160 px di dua pertiga bawah; subtitle selalu tampil.
- Movira B1 dengan ekspresi sesuai baris (dari kolom emosi naskah + pengaturan per baris), napas & kedip pelan,
  balon kata; gerak dimatikan bila perangkat meminta *reduced motion*.
- Game: Tubuhku Bekerja, Tebak Gerak, Benar atau Ups!, Jejak Kakiku, Pasangkan Jejak (seret), Susun Langkah (seret);
  giliran tim 1 → 5, diskusi 10 dtk, 2 percobaan, jawaban ditunjukkan tanpa bintang, tanpa bunyi/kata "salah";
  hasil formatif (tepat-1 / tepat-2 / dibantu) dicatat.
- Poin bintang hanya untuk tim, tidak pernah dikurangi di layar.
- **Mode Lapangan:** timer rotasi 5 pos (bunyi "tet-tet" + getar, pindah putaran otomatis, layar tetap menyala),
  peta pos, daftar pos dengan level ★/★★/★★★, rubrik S01–S30 (3 kriteria × 2 percobaan, D/TH/N, predikat otomatis),
  ekspor CSV sesuai kolom dokumen rubrik.
- **Menu Guru:** nama tim, jumlah siswa, poin & reset, ekspor CSV nilai / CSV game / cadangan JSON, hapus data,
  ukuran subtitle, volume, durasi rotasi, panduan guru ringkas, kredit AI.
- PWA: manifest, ikon dari Movira, service worker; tetap jalan dari `file://` dan di dalam iframe.

## 7. Keterbatasan prototipe & yang belum dibuat

- **Audio narasi (206 klip) dan video (V-01 … V-12, klip V-10/V-11) belum ada** → masih penanda.
- Animasi Movira (ANI-xx) masih berupa pergantian ekspresi + gerak ringan, belum animasi rig penuh.
- Gambar Ingat-ingat (ANI-07, ANI-20), peta Pulau Gerak, ikon pilihan GM1 khusus dan musik jeda/berbaris **belum ada asetnya**
  (dipakai figur kartu langkah / latar penanda sederhana).
- Di Susun Langkah, kartu memakai figur + kata **tanpa angka langkah** (angka di kartu asli akan membocorkan jawaban).
- Butir cadangan GM1-5 dan GM2-5 hanya teks (belum ada audio), muncul lewat tombol "+ Cadangan".
- Belum dibuat: L-06 catatan sikap, L-08 naskah pemanasan, G-02 jalur, G-05 cetak PDF, Mode Super Cepat, sinkron antarperangkat,
  rekap per siswa pretest–posttest, pertemuan 3–6, daftar nama siswa (sengaja hanya kode).
- Nama tim bisa diganti, tetapi suara Movira tetap menyebut nama bawaan.
- Data hanya tersimpan di peramban perangkat itu; menghapus data situs menghapus nilai → ekspor rutin.

## 8. Uji

`python3 -m http.server 8765` (di `aplikasi/`), lalu `node uji/uji.js`. Uji menjalani 24 layar P1 dan P2, mencoba setiap jenis
game (sentuh dan seret), Menu Guru, Mode Lapangan (2 siswa + ekspor CSV), service worker, `file://`, dan iframe sandbox,
serta memeriksa 0 error konsol. Tangkapan layar ada di `uji/`.
