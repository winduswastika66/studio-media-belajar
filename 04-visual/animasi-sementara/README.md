# Animasi Sementara — pengganti kotak "video penanda"

- **Sasaran:** siswa SD Fase A kelas 1–2 (layar Mode Kelas, TV sentuh); pengguna: pemilik/guru PJOK, pengembang aplikasi
- **Status:** menunggu approval
- **Tanggal:** 28 November 2026
- **Label kejujuran:** **animasi sementara, akan diganti rekaman guru.** Setiap bingkai memuat tanda kecil "animasi sementara" di pojok kanan bawah. Bila rekaman guru siap, file asli cukup **menimpa** file `aplikasi/video/<kode>.mp4` dengan nama yang sama (lalu naikkan `versi` di `aplikasi/js/config.js`).
- **Dibuat dengan kode** (rig cutout SVG + Playwright + ffmpeg), tanpa generator gambar AI, tanpa Canva/ElevenLabs, tanpa kredit. Figur = guru gaya A dari kartu langkah (baju toska, celana gelap, pita merah bergaris putih di pergelangan tangan & kaki **kiri** = sisi yang menghadap penonton), bergerak kiri → kanan.

## Spesifikasi
H.264 (High), yuv420p, 1280×720, 30 fps, tanpa audio, `+faststart`. Latar tingkat 2 (lapangan lembut, sedikit buram, 4 garis tipis + tembok pucat, seperti `contoh-dimensi`), bayangan lembut di kaki, tanpa teks (judul & subtitle dari aplikasi), kamera diam. Figur utuh ±66% tinggi bingkai pada klip demonstrasi; ±45% pada klip level/pos (sudut "lebar" seperti shot list).

## Daftar klip (22 klip, total ±5.4 MB) — di `aplikasi/video/`

| Kode | Durasi | Ukuran | Isi gerak |
|---|---|---|---|
| `V-01` | 11 dtk | 416 KB | Berjalan lurus melintas, 2 lintasan × ±4 siklus langkah; lengan berayun berlawanan kaki, tumit menapak dulu |
| `V-02` | 9 dtk | 362 KB | Berlari melintas, 3 lintasan lari sedang; lengan menekuk ±90°, ada fase melayang, menapak telapak depan/tengah |
| `V-03` | 12 dtk | 409 KB | Melompat melewati sungai 2 tali (±45 cm), 2 kali: tolakan 1 kaki (berpita) → mendarat 2 kaki, lutut menekuk, tahan |
| `V-04` | 11 dtk | 401 KB | Meloncat ke dalam 3 simpai berderet: siap (lutut tekuk, lengan belakang) → ayun & tolakan 2 kaki → mendarat 2 kaki, lutut menekuk |
| `V-01-5` | 20 dtk | 557 KB | Jalan di tempat, loop 1 dtk × 20 (±2 langkah/dtk) |
| `V-02-5` | 20 dtk | 422 KB | Lari di tempat; diam "patung" detik 15–18; loop mulus |
| `V-04-5` | 20 dtk | 700 KB | Loncat kecil di tempat (±6 cm), loop 1 dtk × 20 |
| `V-03-1` | 5 dtk | 169 KB | Pasangkan Jejak: melompati sungai, tolakan 1 kaki → mendarat 2 kaki |
| `V-04-1` | 5 dtk | 144 KB | Pasangkan Jejak: meloncat ke dalam simpai, 2 kaki → 2 kaki |
| `V-03-4` | 5 dtk | 171 KB | Pasangkan Jejak: awalan lari 3 langkah, tolakan 1 kaki tanpa berhenti → mendarat 2 kaki |
| `V-10-P2-3` | 5.5 dtk | 148 KB | Pasangkan Jejak / Pos 3 P2 ★: loncat katak 3 kali di garis bertanda daun (±50 cm), tangan menyentuh lantai |
| `V-11-1` | 5 dtk | 116 KB | Siluet: berjalan biasa |
| `V-11-2` | 5 dtk | 108 KB | Siluet: berlari, berhenti 1,2 dtk saat kedua kaki melayang |
| `V-11-3` | 5 dtk | 152 KB | Siluet: berlari cepat, lengan menekuk |
| `V-11-4` | 5 dtk | 126 KB | Siluet: berjalan pelan & tegak |
| `V-11-5` | 5 dtk | 113 KB | Siluet: berjalan cepat tanpa fase melayang |
| `V-10-P1-3-1` | 6 dtk | 136 KB | Lari Kilat ★: lari 10 m (lintasan diagonal menjauh, kun start & finis) |
| `V-10-P1-3-2` | 7 dtk | 151 KB | Lari Kilat ★★: lari 15 m |
| `V-10-P1-3-3` | 13 dtk | 297 KB | Lari Kilat ★★★: lari 15 m, melambat & menekuk lutut ambil kantong biji, berbalik, lari kembali |
| `V-10-P2-1-1` | 5.5 dtk | 127 KB | Lompat Sungai ★: lebar 30 cm, awalan 3 langkah |
| `V-10-P2-1-2` | 5.5 dtk | 129 KB | Lompat Sungai ★★: lebar 45 cm |
| `V-10-P2-1-3` | 5.5 dtk | 130 KB | Lompat Sungai ★★★: lebar 60 cm |

Lembar kontak (bingkai tengah semua klip): `lembar-kontak.png`.

## Tampak DEPAN untuk "Tiru di tempat dua sudut" (ditambahkan 29-11-2026)
Mengikuti keputusan pemilik di `02-desain/2026-11-27_desain-instruksional-lokomotor-fase-a_v1.md` bagian 13 ("Tiru di tempat dua sudut"): tampak depan besar + tampak samping kecil yang sinkron.

| Kode | Durasi | Bingkai | Ukuran | Isi gerak (sinkron dengan versi samping) |
|---|---|---|---|---|
| `V-01-5-depan` | 20 dtk | 600 | 472 KB | Jalan di tempat: lutut naik ringan bergantian, lengan berayun berlawanan kaki (lengan maju = lebih pendek & tangan sedikit naik), pinggul sedikit bergeser ke kaki tumpu |
| `V-02-5-depan` | 20 dtk | 600 | 577 KB | Lari di tempat: lutut lebih tinggi, lengan menekuk ±90°, sedikit pantulan badan; diam "patung" detik 15–18 identik |
| `V-04-5-depan` | 20 dtk | 600 | 577 KB | Loncat kecil di tempat: tekuk (lutut sedikit membuka, lipatan lutut) → ayun lengan → tolakan dua kaki → melayang rendah → mendarat dua kaki, lutut tekuk |

Format sama dengan versi samping (H.264 High, yuv420p, 1280×720, 30 fps, tanpa audio, `+faststart`, tanda "animasi sementara" kanan bawah), latar sama, figur ±67% tinggi bingkai, kamera diam. Belum didaftarkan di `data/media-tersedia.js` (diserahkan ke manajer/pengembang aplikasi).

**Cara sinkron dijamin.** Versi depan *tidak punya gerak sendiri*: `render-depan.js` memanggil fungsi pose yang **sama** dari `adegan.js` untuk bingkai i (detik i/30), menyelesaikan kerangka yang sama (`solve()` di `rig.js`), lalu `rig-depan.js` hanya memproyeksikannya ke kamera depan: tinggi tiap sendi = sama persis; maju/mundur di tampak samping = kedalaman (paha/lengan yang maju tampak memendek dan sedikit membesar karena perspektif ringan); lebar bahu/pinggul tetap. Jumlah bingkai, fps, durasi, dan fase gerak identik. Diperiksa dengan `lembar-kontak-depan-samping.png` (bingkai 0, 8, 45, 90, 450, 480; kiri = samping, kanan = depan) dan ffprobe (keduanya 600 bingkai, 30/1, 20,00 dtk). Hasil: fase cocok di semua bingkai uji, tidak perlu putaran perbaikan.

**Keputusan sisi pita (dicerminkan untuk ditiru).** Pita merah bergaris putih tetap di pergelangan tangan & kaki **kiri guru**, yaitu tungkai yang sama dengan sisi dekat kamera di tampak samping (jadi "kaki berpita naik" terjadi pada bingkai yang sama di kedua sudut). Karena guru menghadap penonton, sisi kiri guru tampil di sisi **KANAN layar**. Anak yang berdiri menghadap layar meniru seperti cermin: ia menggerakkan tangan/kaki di sisi yang sama dengan yang ia lihat (sisi kanan layar = tangan/kaki **kanan** anak). Dengan begitu tidak perlu membalik gambar (flip) yang bisa membuat pita "pindah tungkai" antara samping dan depan; cermin terjadi secara alami. Catatan untuk guru: bila guru menyebut "angkat kaki yang berpita", anak akan mengangkat kaki kanannya, sedangkan guru di video memakai kaki kiri. Ini disengaja (prinsip cermin), mohon dikonfirmasi pemilik.

**Batasan.** Dari depan, tekukan lutut dan ayunan lengan hanya terbaca sebagai pemendekan tungkai, sehingga lebih halus daripada tampak samping. Untuk membantu: lutut sedikit membuka saat diangkat, ada garis lipatan lutut saat menekuk, dan bagian yang maju sedikit membesar. Pada loncat kecil, fase tekuk paling halus terlihat dari depan (karena itu tampak samping kecil tetap berguna).

Membuat ulang: `node render-depan.js` (atau `node render-depan.js V-02-5`, `node render-depan.js --pratinjau V-02-5 0.25,16`), lalu `python3 lembar-kontak-depan.py`.

## Belum dibuat
- **V-08** (jeda gerak "Ikuti Movira", butuh musik) dan **V-12** (animasi Movira), sesuai arahan.
- **Sudut depan** (`-depan`) untuk klip selain tiru di tempat: tidak diperlukan. Tombol Sudut tetap menampilkan penanda. (Tiru di tempat sudah punya versi depan, lihat bagian di atas.)
- **V-11** tanpa nomor: hanya disebut sebagai keterangan media di `data/p1.js`, tidak diputar sebagai file.
- **GM4-5** (kelas 1, kode klip belum ditetapkan [perlu verifikasi]) dan klip level pos lain (P1 pos 1/2/4/5, P2 pos 2/4/5): belum diminta.

## Catatan & batasan (mohon dicek pemilik sebagai guru PJOK)
1. **Tiru di tempat (V-01-5, V-02-5, V-04-5)** tersedia dalam tampak samping (file asli) dan tampak depan (`-depan`, sinkron). Rekaman guru nanti perlu dua sudut yang direkam serentak (dua kamera) agar tetap sinkron.
2. **V-01/V-02 berupa beberapa lintasan** (masuk dari kiri, keluar di kanan) karena kamera diam dan figur besar. Di antara lintasan ada jeda kosong ±0,3–0,5 dtk.
3. **Lari Kilat (V-10-P1-3-x)** memakai lintasan diagonal yang menjauh agar 10–15 m muat dalam satu bingkai, sehingga figur mengecil di ujung lintasan. ★★★ berdurasi 13 dtk (lebih dari 5 dtk) karena memuat lari pergi, mengambil kantong biji, dan lari kembali.
4. Pada gerak dua kaki, kaki jauh digeser sedikit ke depan agar "dua kaki" tampak dari samping.
5. Klip siluet sudah berupa siluet hitam di latar terang. Filter `brightness(0)` pada `<video>` di aplikasi diganti agar bingkai tidak menjadi hitam total (filter tetap dipakai untuk gambar penanda).

## Membuat ulang
```
cd 04-visual/animasi-sementara/sumber
node render.js                     # semua klip → aplikasi/video/
node render.js V-03 V-04           # klip tertentu
node render.js --pratinjau V-03 1.2,1.6   # PNG bingkai untuk cek pose (ke ../pratinjau/)
python3 lembar-kontak.py           # lembar kontak
cd ../../../aplikasi && python3 alat/daftar-media.py
```
File sumber: `rig-depan.js` (proyeksi tampak depan dari kerangka samping), `render-depan.js`, `lembar-kontak-depan.py`, `rig.js` (rig cutout + IK kaki + gambar figur, proporsi/warna dari `aset-final/sumber/lib.js`), `gerak.js` (teknik gerak: jalan, lari, melompat, meloncat, loncat katak, gerak di tempat), `latar.js` (lapangan & benda), `adegan.js` (daftar klip), `render.js` (Playwright → ffmpeg), `lembar-kontak.py`.

> ✅ **Butuh approval:** 22 klip animasi sementara + 3 klip tampak depan tiru di tempat (`-depan`, sinkron) sudah dibuat dan lulus uji — balas "lanjut", "revisi: ...", atau "stop".
