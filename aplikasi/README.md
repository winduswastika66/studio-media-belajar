# PJOK Gerak Ceria — Prototipe Aplikasi (Pertemuan 1–2)

- **Sasaran:** guru PJOK & siswa SD kelas 1–2 (Fase A); TV sentuh 1920×1080 (Mode Kelas) dan HP guru (Mode Lapangan)
- **Status:** draf prototipe — menunggu approval pemilik
- **Tanggal:** 28 November 2026 · versi `0.1.4-prototipe` (revisi terakhir: tiru di tempat dua sudut)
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
│   ├── media.js            narasi per ID baris, efek bunyi file (Sfx) + Web Audio cadangan, video/penanda video
│   ├── movira.js           Movira: ekspresi SVG, napas & kedip pelan
│   ├── kelas.js            Mode Kelas (kanvas 1920×1080, bilah guru, 22 tata letak layar)
│   ├── game.js             TB, GM1, GM2, Jejak Kakiku, GM4 (seret), GM3 (seret)
│   ├── lapangan.js         Mode Lapangan: timer rotasi, peta, pos, rubrik + predikat otomatis
│   ├── guru.js             Menu Guru
│   └── app.js              rute halaman, Beranda, Tentang, pendaftaran service worker
├── data/                   ISI (boleh direvisi tanpa menyentuh kode)
│   ├── naskah.js           243 baris naskah v2 + GM-UMUM-L01: ID, pembicara, teks/subtitle, emosi, durasi
│   ├── p1.js, p2.js        24 layar per pertemuan (urutan storyboard) + baris yang diputar
│   ├── soal.js             bank soal game (kunci, umpan balik, butir per kelas, cadangan)
│   ├── rubrik.js           kriteria rubrik, aturan predikat, kolom CSV, data 5 pos per pertemuan
│   ├── panduan.js          panduan guru ringkas
│   └── media-tersedia.js   daftar file audio, efek bunyi, dan video yang sudah ada (juga dibaca sw.js)
├── aset/                   salinan aset final (aslinya di 04-visual/aset-final tidak diubah)
│   ├── movira/ kartu-langkah/ ikon/ denah/
│   ├── figur/              figur guru dari kartu langkah (untuk kotak video penanda)
│   └── app/                ikon PWA (dari Movira B1)
├── audio/                  <ID>.mp3 (65 suara Movira game) · sfx/sfx-*.mp3 (6 efek bunyi) · README.md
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
4. Naikkan `versi` di `config.js` agar file baru ikut tersimpan offline (service worker menyimpan semua audio
   yang terdaftar saat pemasangan, termasuk efek bunyi, dan bisa memutarnya saat offline).

Selama file belum ada: muncul **penanda** (ikon speaker + ID baris / kotak video lapangan lembut + figur + kode),
subtitle tetap tampil, dan lama tampil mengikuti kolom durasi naskah, sehingga pelajaran tetap bisa berjalan.

Bila naskah direvisi: edit `data/naskah.js` langsung, atau jalankan `python3 aplikasi/alat/impor-naskah.py` dari folder proyek
(membaca naskah terbaru di `03-materi/`).

## 4a. Audio yang sudah terpasang & efek bunyi

**Suara Movira (65 file, ElevenLabs + efek robot R2)** — semua baris game: `P1-S16-L01…L09` (Tubuhku Bekerja),
`P1-S17-L01…L13` (Tebak Gerak), `P1-S18-L01…L15` (Benar atau Ups!), `P2-S16-L01…L09` (Jejak Kakiku),
`P2-S17-L01…L08` (Pasangkan Jejak), `P2-S18-L01…L10` (Susun Langkah), dan **`GM-UMUM-L01`**. Detail & kredit:
`05-video-audio/audio-final/README.md`. Baris lain (layar non-game, narator) masih penanda.

**Baris baru `GM-UMUM-L01`** (Movira, ekspresi senang/ramah): *"Ayo kita lihat jawabannya bersama! Lain kali pasti bisa!"*
Diputar di **semua game** (TB, GM1, GM2, JJ, GM4, GM3) ketika tim sudah **2 kali belum tepat** lalu jawaban ditunjukkan
tanpa bintang — menggantikan baris "tepat" pada kasus itu. Ada di `data/naskah.js` (dan di daftar `TAMBAHAN`
`alat/impor-naskah.py` agar tidak hilang saat naskah diimpor ulang).

**Efek bunyi (`audio/sfx/`, 6 file):**

| File | Kapan |
|---|---|
| `sfx-tepat` | jawaban tepat (semua game) |
| `sfx-coba-lagi` | belum tepat (lembut, bukan buzzer), termasuk kartu Susun Langkah yang belum cocok |
| `sfx-klik` | kartu/pilihan/ikon disentuh (game, aturan, kepingan, kartu langkah, pos, level, jempol) dan saat kartu mulai diseret |
| `sfx-letak` | kartu diletakkan di slot (Pasangkan Jejak, Susun Langkah) |
| `sfx-bintang` | tim mendapat bintang: jawaban tepat di game (menyusul ±0,9 dtk setelah `sfx-tepat`), papan tim, tombol **Poin** guru |
| `sfx-sorak` | game selesai (tombol "Selesai ▶" setelah butir terakhir), diputar **setelah** baris penutup Movira selesai |

- **Volume** efek bunyi = volume narasi × "Volume efek bunyi" (Menu Guru, bawaan **55%**), jadi efek bunyi selalu lebih pelan
  dari suara Movira walau diputar bersamaan. Data lama dengan 70% otomatis diturunkan ke 55%.
- **Menu Guru → Pengaturan → "Efek bunyi: Nyala/Mati"**. Saat mati, efek bunyi file dan bunyi kecil Web Audio (ting/klik)
  diam; bunyi fungsi untuk guru (Sinyal 1·2·3, "tet-tet" pindah pos di Mode Lapangan) tetap berbunyi.
- Efek bunyi baru berbunyi setelah ada sentuhan/klik pertama (kebijakan autoplay). Galat pemutaran diabaikan diam-diam.
  Efek bunyi yang belum terdaftar diganti bunyi Web Audio sederhana.
- Mengganti variasi efek bunyi: timpa file di `audio/sfx/` dengan nama yang sama (variasi lain ada di
  `05-video-audio/audio-final/sfx-variasi/`), lalu naikkan `versi`.

**Perbaikan layar video (K-VID):** judul (mis. "Berjalan") kini label putih membulat yang tetap jelas (putih 92%, teks #1d2433)
di kiri atas, di atas kepala figur — tidak lagi memudar setelah 3 dtk (menyimpang dari catatan storyboard "judul hilang
setelah 3 dtk"; menunggu persetujuan). Penanda "audio belum ada" dipindah ke dalam pita subtitle sisi kiri sehingga tidak
menimpa tombol Ulang. Tombol sudut menampilkan **"Sudut: samping"** sejak awal (samping = acuan utama).

## 4b. Tiru di tempat dua sudut (0.1.4)

Layar **P1-S10 (V-01-5), P1-S14 (V-02-5), P2-S14 (V-04-5)** — desain bagian 13 "Tiru di tempat dua sudut".
(P2-S10 tidak: guru memperagakan langsung.)

- Tampak **DEPAN besar** (kiri, 1280×720 = ±70% layar) untuk ditiru + tampak **SAMPING kecil** (gambar-dalam-gambar
  384×216) di **pojok kanan atas** kotak video (bawah jendela 352 px, di luar 2/3 bawah jangkauan anak). Label kecil
  "Depan"/"Samping" dengan ikon mata; jendela kecil berbingkai putih + cincin oranye, bayangan lembut, chip "⇄ Tukar".
- **Alur awal otomatis:** samping besar dulu, lalu bertukar ke depan besar saat baris narasi pertama layar itu selesai
  (P1-S10-L01 / P1-S14-L01 / P2-S14-L01, masing-masing 5 dtk) atau paling lambat 5 dtk. Tidak ada baris naskah/audio baru.
  Bila guru sudah menukar sendiri, alur otomatis tidak menukar lagi.
- **Tukar:** sentuh/klik jendela kecil, tombol **T** (keyboard/remote), atau **Enter** saat jendela kecil fokus. Transisi
  ±0,4 dtk (tanpa animasi bila perangkat meminta *reduced motion*); video tetap berjalan, tidak mulai ulang; `sfx-klik`
  bila efek bunyi nyala.
- **Sinkron:** video samping = master; video depan mengikuti `currentTime` (koreksi bila selisih > 0,08 dtk), laju (Lambat 0,5×),
  jeda/putar, Ulang, dan loop. Kedua video tanpa suara (animasi tidak punya trek audio; narasi dari aplikasi).
  Kendali tersedia di kode (`ulang/lambat/jeda/putar`); layar tiru sendiri tetap hanya punya Timer sesuai desain K-TIR.
- **Menu Guru → Pengaturan → "Tampilan tiru di tempat":** Depan + samping (bawaan) / Depan saja / Samping saja (tersimpan).
- **File:** `video/<kode>-depan.mp4` (mis. `V-02-5-depan.mp4`), lalu `python3 alat/daftar-media.py`. Bila file depan belum
  terdaftar atau gagal dimuat → satu video samping seperti sebelumnya, tanpa error. Service worker ikut menyimpan file `-depan`
  yang terdaftar.
- **Cermin:** `cerminDepan` di `js/config.js` (bawaan `false`) sesuai keputusan desainer di `04-visual/animasi-sementara/README.md`:
  file `-depan` tidak dibalik; guru menghadap penonton sehingga cermin terjadi alami (pita di kiri guru tampil di kanan layar).
  Ubah ke `true` hanya bila pemilik memutuskan aplikasi harus membalik video depan (**menunggu konfirmasi pemilik**).

## 5. Memasang di TV/HP sebagai aplikasi (PWA)

1. Buka alamat aplikasi (HTTPS atau `localhost`) di Chrome/Edge sekali saat **online** — file inti tersimpan otomatis.
   Di Beranda muncul lencana "siap offline ✓".
2. **HP Android / TV Android / Chromebook / laptop:** menu ⋮ → "Instal aplikasi" atau "Tambahkan ke layar utama".
3. **iPhone/iPad:** Safari → tombol Bagikan → "Tambahkan ke Layar Utama".
4. Setelah itu aplikasi bisa dibuka tanpa internet. Audio/video tersimpan offline setelah pernah diputar sekali.

## 6. Yang sudah jadi

- Beranda: pilih Pertemuan 1/2, kelas 1/2, Mode Kelas, Mode Lapangan, Menu Guru, Tentang; status online/offline.
- **Tombol Beranda** (ikon rumah + teks "Beranda", putih di bilah gelap, fokus keyboard bergaris kuning) di **pojok kiri atas**
  Mode Kelas, Mode Lapangan, Menu Guru, dan Tentang. Di Mode Kelas (76 px tinggi di kanvas 1920) muncul dialog dalam halaman
  "Keluar ke Beranda?" dengan tombol besar **Tidak** (fokus awal) dan **Ya, ke Beranda**; Escape atau klik di luar = Tidak.
  Di Mode Lapangan/Menu Guru/Tentang langsung ke Beranda (data sudah tersimpan otomatis, jadi tanpa dialog).
- **Mode Kelas** 24 layar × 2 pertemuan sesuai storyboard; bilah guru kecil di kanan atas (Kembali, Lanjut, Sinyal, Poin,
  Timer, Baris, Info layar); target sentuh siswa ≥160 px di dua pertiga bawah; subtitle selalu tampil.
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

- **Audio narasi di luar game (layar non-game dan narator) dan video (V-01 … V-12, klip V-10/V-11) belum ada** → masih penanda.
  Suara game (65 file) dan 6 efek bunyi sudah terpasang.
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
serta memeriksa 0 error konsol. Sejak 0.1.1 uji juga mencatat setiap pemutaran audio (`play()`) dan efek bunyi: tiap game diuji
dengan skenario **2× belum tepat** (tanpa bintang, `GM-UMUM-L01` + `sfx-coba-lagi` diputar), sfx tepat/bintang/klik/letak/sorak,
tombol Poin, sakelar Efek bunyi, judul & penanda audio di layar video, dan 65 audio + 6 sfx tersimpan di cache service worker.
Sejak 0.1.3: S08 memeriksa `<video>` V-01 memutar (bukan kotak penanda), serta tombol Beranda di semua halaman dan dialognya
(Tidak / Escape / klik di luar → tetap; Ya → Beranda; panah tidak memindah layar selama dialog terbuka).
`node uji/uji-video.js` menguji video animasi S08 P1/P2, siluet GM1, dan cache video.
`node uji/uji-dua-sudut.js` menguji tiru di tempat dua sudut (tata letak, sinkron < 0,1 dtk, urutan samping → depan, tukar klik/T/Enter,
Menu Guru, fallback tanpa/rusak `-depan`, reduced motion, cache `-depan`); tangkapan layar `19-` (sebelum tukar) dan `20-` (sesudah tukar).
Tangkapan layar ada di `uji/`.
