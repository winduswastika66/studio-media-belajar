# Rencana Pascaproduksi Video & Audio — Pertemuan 1–2 (PWA Offline)

- **Sasaran:** Video untuk siswa SD Fase A (kelas 1–2) di TV kelas lewat aplikasi PWA yang harus bisa **offline**; dokumen ini untuk pemilik, penyunting, dan pengembang aplikasi
- **Tahap:** 3. Pengembangan (ADDIE) — bagian video & audio
- **Versi:** v1
- **Status:** disetujui (27 November 2026)
- **Catatan:** Nama tokoh diganti dari Lumo menjadi Movira (panggilan Movir), 28-11-2026.
- **Tanggal:** 27 November 2026
- **Dasar:** desain instruksional (disetujui) bagian 4 (prinsip ≤ 60 dtk, tombol Ulang/Lambat/Sudut), 7.2 (K-VID, K-KRT, K-TIR, K-LVL), 7.4 (aksesibilitas, offline), 11 (aset); analisis bagian 4.2 (720p, ukuran video dikendalikan)
- **Disusun oleh:** agent `produser-video` (dibuat dengan bantuan AI)

---

## 1. Alur kerja edit (urutan)

```
Rekaman guru (Drive 01-mentah) ─┐
Animasi Movira (04-animasi)  ─────┼─► 1 Pilih take ─► 2 Potong ─► 3 Rapikan gambar ─► 4 Susun per struktur
Audio ElevenLabs (03-audio) ────┘                                                         │
                                  9 Unggah & catat ◄─ 8 QC ◄─ 7 Ekspor ◄─ 6 Subtitle ◄─ 5 Gerak lambat + penanda + suara
```

| No | Langkah | Yang dilakukan | Catatan |
|---|---|---|---|
| 1 | **Pilih take** | Pakai lembar centang dari lokasi; salin take terbaik ke `02-klip-terpilih/` dengan nama baku | Hemat waktu menonton |
| 2 | **Potong** | Buang papan kode dan jeda awal/akhir; sisakan ±0,5 dtk sebelum gerak | |
| 3 | **Rapikan gambar** | Luruskan bila miring; terang/kontras sedikit dinaikkan; stabilisasi hanya bila goyang | Jangan memakai filter warna |
| 4 | **Susun** | Ikuti struktur video di bagian 2 | Satu video = satu gerak |
| 5a | **Gerak lambat** | Klip gerak lambat (120 fps) diputar 25–50%; klip 60 fps diputar 50% | Jangan memperlambat klip 30 fps lebih dari 50% (patah-patah) |
| 5b | **Penanda visual** | **Panah** (menunjuk lengan/tumit), **lingkaran** (sorot "kaki terbang", kaki menolak), **jeda beku** (*freeze*) 1 dtk pada momen penting. Satu penanda dalam satu waktu, muncul 1–2 dtk | Warna kuning terang + garis luar gelap tebal (terlihat di TV, tidak bergantung warna saja). Mengikuti prinsip *signaling* (Mayer, 2021) |
| 5c | **Kata kunci di layar** | 1 kata besar (≥ 48 px pada 1080p) sesuai kartu langkah: mis. **Tegak · Ayun · Tapak** | Siswa belum lancar membaca → sedikit teks |
| 5d | **Gabung suara** | Letakkan file narasi Narator (`P1-S08-N01` dst.) sesuai ID dan catatan panah di naskah; suara asli rekaman **dimatikan** | Video demonstrasi **tanpa musik** (fokus); musik hanya di jeda gerak dan transisi |
| 6 | **Subtitle (wajib)** | Buat file **WebVTT (.vtt)** dari teks naskah yang sama dengan audio, waktu disesuaikan dengan suara | Lihat bagian 3 |
| 7 | **Ekspor** | Simpan **master** 1080p kualitas tinggi + **versi aplikasi** 720p | Spesifikasi bagian 4 |
| 8 | **QC** | Checklist bagian 6; teknik gerak **dicek pemilik sebagai guru PJOK** | |
| 9 | **Unggah & catat** | `07-ekspor-final-720p/` + catat ukuran file di daftar aset | |

## 2. Struktur video demonstrasi (V-01 s.d. V-04, target 30–45 dtk)

| Detik (perkiraan) | Isi | Klip sumber (contoh V-01) | Narasi |
|---|---|---|---|
| 0–2 | Judul satu kata **"Berjalan"** + ikon gerak | grafis | P1-S08-N01 |
| 2–10 | Gerak normal, **samping**, 2 kali lewat | V-01-1 | P1-S08-N02 (panah ke badan) |
| 10–15 | **Depan** | V-01-3 | — (gerak tanpa narasi) |
| 15–27 | **Gerak lambat samping** + panah lengan → panah tumit; kata kunci muncul bergantian | V-01-2 | P1-S08-N03 (panah ke lengan) |
| 27–33 | **Dekat kaki**, gerak lambat: tumit → ujung kaki | V-01-4 | P1-S08-N04 (panah ke tumit/kaki) |
| 33–38 | Normal samping sekali lagi (penutup) | V-01-1 | — |
| 38–40 | Kartu akhir kecil "Narasi: suara AI" (lihat rencana voice-over) | grafis | — |

Narasi Narator di naskah hanya ±10–15 dtk per video; bagian lain sengaja **tanpa narasi** (anak mengamati gerak) dan hanya diberi kata kunci di layar. Penempatan baris N mengikuti kolom Catatan di naskah (mis. "Panah ke lengan").

**Untuk pengembang aplikasi:** satu file per video saja. Tombol **Sudut** cukup **melompat ke detik tertentu** (penanda bab: samping = 2 dtk, depan = 10 dtk, lambat = 15 dtk) dan tombol **Lambat** memakai `playbackRate = 0.5` — **tidak perlu file video tambahan**. Data penanda bab disimpan di data modul (field `aset`).

**Klip turunan dari video yang sama:**
- **Kartu langkah (K-KRT)**: 12 klip × 3 dtk (dipotong & diperbesar dari master 1080p), tanpa suara (narasi diputar aplikasi), tanpa subtitle tertanam.
- **Tiru di tempat (K-TIR)**: V-01-5, V-02-5, V-04-5 → loop 20 dtk yang menyambung mulus (awal & akhir pada posisi kaki yang sama).
- **Contoh level (V-10)**: 5 dtk, + ikon ★/★★/★★★ di pojok atas.
- **Siluet (V-11)**: model dipisahkan dari latar lalu diisi hitam pada latar putih/terang. Cara: fitur hapus latar otomatis di penyunting video (**[perlu cek apakah gratis di versi yang dipakai]**), atau bila gagal, ilustrator menjiplak 6–8 bingkai kunci menjadi animasi siluet sederhana.

## 3. Subtitle (wajib, aksesibilitas)

| Aturan | Isi |
|---|---|
| Sumber teks | **Persis** teks naskah audio di 03-materi (ID baris sama) — tidak diketik ulang dari pendengaran |
| Format untuk aplikasi | **WebVTT (.vtt) terpisah** (soft subtitle) → bisa dinyalakan/dimatikan di **G-08 Pengaturan**, file video tetap kecil, teks mudah diperbaiki tanpa ekspor ulang |
| Format cadangan | Subtitle **tertanam** (*burned-in*) hanya untuk versi media sosial |
| Tampilan | Maks. **2 baris**, ±32 karakter per baris; huruf sans-serif besar (≥ 40 px pada 720p); teks putih di kotak hitam semi-transparan (kontras ≥ 4,5:1); tampil minimal 1,5 dtk |
| Posisi | Pada video demonstrasi, **kaki model ada di bawah layar** → subtitle diletakkan **di atas** atau di **bilah di luar area video** (diatur aplikasi), agar tidak menutupi kaki |
| Penutur | Bila dua penutur dalam satu video, awali dengan nama: "Movir: …" |
| Bunyi penting | Tulis dalam kurung siku: [bunyi sinyal], [musik riang], [tet-tet] |
| Pembuatan waktu | Karena teks dan file audio per baris sudah ada, waktu subtitle dapat dibuat otomatis dari durasi tiap file audio (mis. skrip kecil atau fitur caption di Remotion), lalu dicek manual di Subtitle Edit. **Jangan** memakai layanan transkripsi berbayar/berkredit |

## 4. Spesifikasi ekspor untuk PWA offline

| Hal | Versi aplikasi (dipakai PWA) | Master (arsip, tidak dimuat ke aplikasi) |
|---|---|---|
| Wadah / kodek | **MP4, H.264** (profil Main/High), audio **AAC** | MP4 H.264 kualitas tinggi |
| Resolusi | **1280 × 720** (720p), horizontal | 1920 × 1080 |
| Frame rate | 30 fps (bagian gerak lambat sudah "dimasak" di 30 fps) | 30 fps |
| Bitrate video | **±1,2–1,8 Mbps** (HandBrake: Constant Quality RF ±24–26) | ±8–12 Mbps |
| Audio | AAC **mono 96 kbps**, 44,1/48 kHz | AAC stereo 192 kbps |
| Kenyaringan | Narasi ±-16 LUFS, puncak ≤ -1 dBTP; musik di bawah narasi ±-24 s.d. -28 LUFS | sama |
| Opsi web | **"Web Optimized/Fast Start"** dicentang (video langsung bisa diputar) | — |
| Gambar sampul | 1 JPG 1280×720 per video, ≤ 100 KB | — |
| Audio narasi terpisah (untuk layar aplikasi) | MP3 **mono 64 kbps** (±0,5 MB per menit) | file asli ElevenLabs |

### Target ukuran file

| Jenis | Durasi | Target ukuran |
|---|---|---|
| Video demonstrasi V-01–V-04 | 30–45 dtk | **≤ 8 MB** per video (maks. 10 MB) |
| Loop tiru di tempat | 20 dtk | ≤ 3 MB |
| Klip kartu langkah | 3 dtk | ≤ 0,5 MB |
| Klip level V-10 | 5 dtk | ≤ 1 MB |
| Klip siluet V-11 | 5 dtk | ≤ 0,3 MB |
| Klip animasi Movira (warna datar) | 5–8 dtk | ≤ 0,8 MB |
| Jeda gerak V-08 | 90 dtk | ≤ 10 MB |
| Narasi MP3 per baris | ≤ 15 dtk | ≤ 0,15 MB |

**Perkiraan total per pertemuan:** P1 ±50–60 MB, P2 ±40–50 MB (V-08 hanya dihitung sekali) → **±100–110 MB untuk P1–P2**. **Batas yang diusulkan: ≤ 75 MB per pertemuan.** Kapasitas cache browser di TV/laptop sekolah perlu dicek sekali dengan tombol G-04 "Unduh Modul untuk Offline" **[perlu cek di perangkat sekolah]**.

## 5. Alat gratis yang bisa dipakai

| Keperluan | Alat (gratis) | Catatan |
|---|---|---|
| Menyunting video | **Kdenlive** atau **Shotcut** (sumber terbuka, Windows/Linux/Mac); **DaVinci Resolve** versi gratis (lebih berat, butuh laptop kuat); **CapCut** (mudah, tetapi sebagian fitur berbayar dan perlu cek ketentuan privasi/pemakaian) | Pilih **satu** dan konsisten |
| Kompres & ekspor 720p | **HandBrake** (sumber terbuka) | Preset "Fast 720p30" lalu atur RF & audio mono |
| Audio (rapikan, kenyaringan, efek ringan robot) | **Audacity** (sumber terbuka) | Fitur Loudness Normalization |
| Subtitle | **Subtitle Edit** (Windows, sumber terbuka) atau **Aegisub** | Bisa menyimpan .vtt |
| Penanda panah/lingkaran | Fitur teks/bentuk di penyunting video, atau gambar PNG dari 04-visual | Satu gaya untuk semua video |
| Animasi Movira | Remotion (lihat rencana animasi; lisensi **[perlu verifikasi]**), atau keyframe di Kdenlive/CapCut | |
| Cek ukuran & info file | **MediaInfo** (gratis) | Cek resolusi, bitrate, ukuran |
| Musik & efek bunyi | Musik buatan sendiri/orisinal, atau pustaka bebas royalti dengan lisensi jelas (catat sumber & lisensinya di log) | Hindari lagu populer |

Canva boleh dipakai untuk kartu judul/sampul; **fitur AI atau ekspor yang memakai kredit hanya dengan persetujuan pemilik**.

## 6. Checklist QC sebelum video diserahkan untuk approval

- [ ] Teknik gerak benar dan sesuai kriteria rubrik (dicek pemilik sebagai guru PJOK)
- [ ] Durasi video demonstrasi 30–60 dtk; animasi Movira bicara ≤ 15 dtk per kemunculan
- [ ] Gerak lambat halus; penanda muncul tepat di bagian tubuh yang dimaksud
- [ ] Narasi sesuai ID baris, tidak terpotong, jelas di speaker TV; tidak ada suara rekaman asli yang mengganggu
- [ ] Subtitle .vtt ada, sinkron, tidak menutupi kaki, kontras cukup
- [ ] **Tidak ada siswa atau orang lain** terekam; tidak ada nama sekolah/pelat kendaraan
- [ ] Label "Narasi: suara AI" ada
- [ ] Resolusi 720p, ukuran sesuai target, Fast Start aktif, bisa diputar offline di perangkat uji
- [ ] Nama file mengikuti kode aset (mis. `P1_V-01_berjalan_720p_v1.mp4`, `P1_V-01_berjalan_v1.vtt`)
- [ ] Musik/efek bunyi tercatat sumber & lisensinya

---

> ✅ **Butuh approval:** Rencana pascaproduksi — alur edit 9 langkah (pilih take, potong, gerak lambat, panah/lingkaran, kata kunci, gabung narasi, subtitle .vtt wajib, ekspor, QC), struktur video demonstrasi 30–45 dtk, spesifikasi ekspor 720p H.264 ±1,2–1,8 Mbps dengan target ≤ 8 MB per video demonstrasi dan ±100–110 MB untuk P1–P2, serta daftar alat gratis — balas "lanjut", "revisi: ...", atau "stop".
