# Aset Visual Final — Prototipe Pertemuan 1–2 (Gaya A)

- **Sasaran:** Siswa SD Fase A kelas 1–2 (layar TV kelas 1920×1080 dan kartu cetak); pengguna file: pemilik/guru PJOK, pengembang aplikasi, penyunting animasi.
- **Tahap:** 4. Visual (ADDIE)
- **Versi:** v1 · 28 November 2026
- **Status:** disetujui 28 November 2026 untuk kartu langkah, ikon, denah, peta pos, dan kartu pos. Aset tokoh Movira (wujud baru B1) masih menunggu approval.
- **Catatan:** Nama tokoh diganti dari Lumo menjadi Movira (panggilan Movir), 28-11-2026. File/folder `lumo*` dipindah ke `movira*` (git mv); id lapisan akar rig kini `movira`. Dalam kutipan ucapan dipakai "Movir".
- **Catatan desain (28-11-2026):** wujud Movira **diganti** dari robot kaleng biskuit ke **konsep B1 "Movir Ramping", warna "Oranye Semangat"** (keputusan pemilik; referensi `04-visual/konsep-movir/konsep-movir.html`). Semua file `movira/` digambar ulang; ditambah `movira-samping.svg` dan `movira-turnaround.svg`. Halaman `gaya-movira/` tetap memuat desain lama sebagai arsip dengan pita catatan. Nama aplikasi tetap sementara "PJOK Gerak Ceria".
- **Disusun oleh:** agent `desainer-visual`. Semua gambar ditulis tangan sebagai kode SVG. Tidak memakai Canva, ElevenLabs, generator gambar AI, stok gambar, atau tool berkredit apa pun.
- **Dasar:** keputusan pemilik (02-desain bagian 13), teks layar dan kartu langkah, kartu pos lapangan (03-materi), lembar karakter Movira (05-video-audio), storyboard P1–P2 dan contoh gaya A (04-visual).

---

## 1. Daftar file (78 file aset + PDF + pratinjau + sumber)

```
aset-final/
├── README.md
├── movira/                         13 SVG (konsep B1, rig berlapis)
│   ├── movira-rig.svg              tampak depan, pose netral
│   ├── movira-samping.svg          tampak samping berlapis (menghadap kanan, untuk jalan/lari kiri→kanan)
│   ├── movira-turnaround.svg       depan · samping · belakang
│   ├── movira-ekspresi-senang.svg  · -penasaran · -bingung-ramah · -kaget-oleng
│   ├── movira-ekspresi-bangga.svg  · -sedih-kecil · -semangat · -berpikir
│   ├── movira-pose-ups-lengan-kaku.svg
│   └── movira-pose-ups-mendarat-oleng.svg
├── kartu-langkah/                14 SVG 800×600 (4:3)
│   ├── KL-JLN-1..3.svg  KL-LRI-1..3.svg  KL-LMP-1..3.svg  KL-LNC-1..3.svg
│   └── JJK-12.svg (bingkai bulat)  JJK-22.svg (bingkai persegi)
├── ikon/                         43 SVG 160×160 (tombol 360×160, bintang level lebih lebar)
│   ├── keselamatan/  IK-ANTRE, IK-JARAK, IK-MATA, IK-PELUIT, IK-LUTUT, IK-ALAT        (6)
│   ├── tim/          tim-1-matahari, tim-2-daun, tim-3-ombak, tim-4-bunga, tim-5-batu (5)
│   ├── aturan/       aturan-lihat, aturan-dengar, aturan-tenang, aturan-antre        (4)
│   ├── jempol/       jempol-atas (hijau), jempol-samping (kuning), jempol-bawah (oranye) — 3D (3)
│   ├── tombol/       tombol-benar, tombol-ups                                         (2)
│   ├── bintang/      bintang-penuh, bintang-kosong, bintang-level-1/2/3                (5)
│   ├── kepingan/     kepingan-{jalan,lari,lompat,loncat,variasi,kombinasi}-{menyala,mati} (12)
│   └── pos/          ikon-pos-guru, nomor-pos-1..5 (tambahan dari rekap kartu pos)    (6)
├── denah/                        7 SVG tampak atas (gaya A)
│   ├── denah-p1-pos1.svg (Jembatan Sempit)  denah-p1-pos2.svg (Jalan Ular)  denah-p1-pos4.svg (Tangga Kapur)
│   ├── denah-p2-pos1.svg (Lompat Sungai)    denah-p2-pos3.svg (Loncat Katak)          — 600×600
│   └── peta-pos-p1.svg  peta-pos-p2.svg     denah K-POS 5 pos & rotasi                 — 800×450 (16:9)
├── pratinjau-denah.png           lembar kontak 7 denah (hasil render Chromium)
├── kartu-pos/
│   ├── kartu-pos-p1-p2.html      10 kartu A5 dua sisi (20 halaman cetak), SVG inline
│   └── kartu-pos-p1-p2.pdf       hasil cetak PDF dari halaman HTML (20 halaman A5)
└── sumber/                       kode pembuat aset (Node.js, tanpa dependensi)
    ├── lib.js  movira.js  kartu.js  ikon.js  denah.js  pos.js  build.js
```

Membuat ulang semua aset setelah mengubah kode: `node 04-visual/aset-final/sumber/build.js` (menimpa file di atas; versi lama dipindah dulu ke `99-arsip/` sesuai konvensi).

Setiap SVG punya `<title>` (teks alternatif) dan `<desc>` (deskripsi). Alt text kartu langkah dan kartu jejak disalin persis dari dokumen teks layar.

## 2. Kode aset ↔ layar storyboard

| Aset | Layar / scene | Catatan |
|---|---|---|
| `movira-rig.svg`, ekspresi | semua adegan APL (ANI-02 s.d. ANI-25) | satu rig untuk semua; emosi dari bentuk mata di visor + pose |
| `movira-ekspresi-senang` | P1/P2-S02 K-SAL, reaksi "Hebat!" ANI-12 | mata lengkung tersenyum, melambai |
| `movira-ekspresi-penasaran` | ANI-07/20 Ingat-ingat, ANI-24 Jejak Kakiku | satu mata besar, satu melirik ke atas |
| `movira-ekspresi-bingung-ramah` | reaksi "Hampir!" ANI-12, tombol Ups | mata garis miring + gelombang, garuk kepala |
| `movira-ekspresi-kaget-oleng` | ANI-21 (bagian salah), ANI-13c | mata O O, badan miring |
| `movira-ekspresi-bangga` | ANI-17 penutup K-TUP, ANI-09/22 kepingan masuk | mata ^ ^, tangan di pinggang, lambang dada bersinar |
| `movira-ekspresi-sedih-kecil` | cadangan (mis. sebelum kepingan terkumpul, S05 "rindu") | ringan, tidak sedih berat |
| `movira-ekspresi-semangat` | ANI-01 K-SIN, ANI-05/19 K-MIS, ANI-15 | mata bintang, lengan terangkat |
| `movira-ekspresi-berpikir` | ANI-07/20 Ingat-ingat | tangan di dagu |
| `movira-pose-ups-lengan-kaku` | P1-S10 ANI-08 (V-12); acuan ANI-13a P1-S18 | [UPS] |
| `movira-pose-ups-mendarat-oleng` | P2-S10 ANI-21 (V-12) | [UPS] |
| `movira-samping` | KLIP gerak kiri→kanan: ANI-13a–d, 14, 18, 26 | sisi kiri (berpita) menghadap penonton |
| `movira-turnaround` | acuan animator & cek orisinalitas | |
| `KL-JLN-1..3` | P1-S09 K-KRT | |
| `KL-LRI-1..3` | P1-S13 K-KRT | |
| `KL-LMP-1..3` | P2-S09 K-KRT, P2-S18 GM3 | |
| `KL-LNC-1..3` | P2-S13 K-KRT, P2-S18 GM3 | |
| `JJK-12`, `JJK-22` | P2-S16 K-JJK, P2-S17 GM4 | jejak grafis "1 → 2", "2 → 2" |
| `aturan-*` | P1/P2-S03 K-ATR | kata Lihat/Dengar/Tenang/Antre ditulis aplikasi di bawah ikon |
| `tim-1..5` | P1/P2-S04 K-TIM, papan poin, P1/P2-S20 K-POS | |
| `kepingan-*` | S05 K-MIS, S11/S19 K-MIS, S23 K-TUP (2/6, 4/6) | menyala/mati |
| `tombol-benar`, `tombol-ups` | P1-S18 K-GM2 (UI-02) | |
| `bintang-*` | S21 K-LVL, kartu pos (UI-03) | |
| `jempol-atas/samping/bawah` | P1/P2-S23 K-TUP | |
| `IK-*` | P1/P2-S22 K-AMN, kartu pos | P1-S22: IK-JARAK, IK-MATA, IK-PELUIT; P2-S22: IK-ANTRE, IK-LUTUT, IK-PELUIT |
| `nomor-pos-*`, `ikon-pos-guru` | S20 K-POS, kartu pos | |
| `peta-pos-p1`, `peta-pos-p2` | P1-S20 / P2-S20 K-POS | 5 pos bernomor bergambar alat, ikon tim di pos awal, panah searah jarum jam; nama pos tidak ditulis (dibacakan) |
| `denah-p1-pos1/2/4`, `denah-p2-pos1/3` | sisi depan kartu pos terkait; boleh dipakai di S21 K-LVL atau Menu Guru | jalur gerak dari atas |

## 3. Rig Movira — lapisan dan titik pivot

- **kiri/kanan pada id = sisi tubuh Movira sendiri.** Sisi **kiri** Movira tampak di **kanan penonton** (tampak depan) dan menghadap penonton saat bergerak kiri→kanan (tampak samping); sisi ini memakai `pita-tangan` + `pita-kaki` (pita merah bergaris putih). Di `movira-samping.svg`: `-kiri` = sisi dekat penonton, `-kanan` = sisi jauh (warna lebih gelap, di belakang badan).
- Hierarki tampak depan: `movira` > `bayangan`, `tubuh` (> `kaki-kanan`, `kaki-kiri`, `leher`, `badan` > `lambang-dada` (> `lambang-dada-sinar`), `peluit`; `kepala` > `antena` > `antena-ujung`, `kepala-cangkang`, `ikat-kepala`, `penutup-telinga-kanan/-kiri`, `visor` > `mata-kanan`, `mata-kiri`; `lengan-kanan`, `lengan-kiri`), `efek`.
- Lengan: `lengan-atas-*` > (`lengan-bawah-*` > `pita-tangan`, `tangan-*`) + `sendi-siku-*`, lalu `sendi-bahu-*`. Kaki: `paha-*` > (`betis-*` > `pita-kaki`, `sepatu-*`) + `sendi-lutut-*`. Memutar paha/lengan atas otomatis membawa bagian di bawahnya.
- **Ekspresi = bentuk mata di layar visor** (isi grup `mata-kanan`/`mata-kiri` diganti) + pose tubuh: netral elips · senang lengkung tersenyum · penasaran satu besar + satu melirik ke atas · bingung-ramah garis miring + gelombang · kaget-oleng O O · bangga ^ ^ · sedih-kecil layu miring ke tengah · semangat bintang · berpikir garis datar + melirik ke atas. Mata selalu biru muda menyala; emosi tidak bergantung warna. Kedip: ganti isi mata dengan garis datar 1–2 frame.
- Setiap grup yang bisa diputar membawa `data-pivot="x y"` (viewBox depan `-10 20 320 370`; tanah y = 370; posisi istirahat):

| Lapisan (tampak depan) | Pivot | Sendi |
|---|---|---|
| tubuh | 150, 370 | titik oleng (di antara sepatu) |
| kepala | 150, 178 | leher |
| antena | 150, 80 | pangkal antena |
| mata-kanan / mata-kiri | 132, 136 / 168, 136 | tengah mata |
| peluit | 150, 186 | tali peluit |
| lengan-atas-kanan / -kiri | 100, 200 / 200, 200 | bahu |
| lengan-bawah-kanan / -kiri | 87.7, 233.8 / 212.3, 233.8 | siku |
| tangan-kanan / -kiri | 82.5, 263.4 / 217.5, 263.4 | pergelangan tangan |
| paha-kanan / -kiri | 130, 290 / 170, 290 | pinggul |
| betis-kanan / -kiri | 129, 322 / 171, 322 | lutut |
| sepatu-kanan / -kiri | 128, 355 / 172, 355 | pergelangan kaki |

| Lapisan (tampak samping) | Pivot | Sendi |
|---|---|---|
| tubuh | 152, 370 | titik condong badan |
| kepala / antena | 150, 178 / 150, 80 | leher / pangkal antena |
| lengan-atas-kiri (dekat) / -kanan (jauh) | 150, 200 / 146, 200 | bahu |
| lengan-bawah-kiri / -kanan | 154, 240 / 148, 240 | siku |
| tangan-kiri / -kanan | 162, 272 / 154, 272 | pergelangan tangan |
| paha-kiri / -kanan | 156, 290 / 144, 290 | pinggul |
| betis-kiri / -kanan | 157, 322 / 143, 322 | lutut |
| sepatu-kiri / -kanan | 158, 355 / 142, 355 | pergelangan kaki |

- Pose di file ekspresi memakai `transform="rotate(θ px py)"` pada grup yang sama, sehingga semua file depan punya id identik dan bisa saling ditukar. Untuk animasi CSS: set `transform-box: view-box; transform-origin: <pivot>px` lalu ganti `transform`. Untuk Remotion/GSAP: putar terhadap `data-pivot`. Siklus jalan/lari kiri→kanan dibuat dari `movira-samping.svg` (putar paha/betis/lengan; pita di sisi dekat selalu terlihat).

## 4. Palet warna gaya A

| Peran | Hex |
|---|---|
| Garis tepi (semua) | `#2b2233` |
| Movira badan, kepala, lengan, kaki (putih) / sisi jauh tampak samping | `#f7f8fb` / `#dcdfe8` |
| Movira aksen oranye (sendi, lambang dada, penutup telinga, sepatu) / oranye gelap (leher) | `#ff7a1a` / `#c9560a` |
| Movira ikat kepala, tali peluit, bola antena / peluit | `#ffc928` / `#ffe680` |
| Movira layar visor / mata menyala | `#1d2433` / `#7df3ff` |
| Pita penanda (guru & Movira) | merah `#d42a2a` + garis putih `#ffffff` |
| Guru: kulit / rambut / kaus / celana / sepatu | `#e0a878` / `#3b2a20` / `#2a9d8f` / `#34495e` / `#f4f6fa` (sisi jauh lebih gelap) |
| Penanda visual (panah, lengkung sudut, lencana 1/2) | `#1f5fa8` (biru, sengaja beda dari merah pita) |
| Sorot kaki tumpu | `#ffd24d` + garis putus-putus |
| Angka langkah: Berjalan / Berlari / Melompat / Meloncat | `#2e7d32` / `#b34700` / `#ad1457` / `#6a1b9a` |
| Tim 1–5: Matahari / Daun / Ombak / Bunga / Batu | `#f5c518` / `#52a447` / `#3d7fd1` / `#ee8fb5` / `#9aa0a8` |
| Jempol lingkaran: atas / samping / bawah | `#43a047` / `#f2b705` / `#ef6c00` |
| Tombol Benar / Ups | latar `#dff2e3` tepi `#2c7a3d` teks `#1b4d27` / latar `#ffe8d2` tepi `#9a4300` teks `#6e2f00` |
| Bintang | `#f2b705` |
| Kepingan menyala / mati | `#ffc93c` / `#d4cfdd` |
| Latar kartu | `#fffdf7`, tanah `#e6f0d8` |

**Kontras teks (WCAG):** angka putih di lingkaran langkah 5,1–9,4:1; kata kunci 15,0:1; kode aset 6,8:1; Benar 8,4:1; Ups 8,6:1; nomor tim/pos 15,2:1; teks guru 8,3–9,0:1; halaman kartu pos terang 14,6:1, gelap 15,8:1. Semua ≥ 4,5:1. Panah penanda 6,3:1 terhadap latar.

**Satu-satunya unsur 3D:** jempol (gradasi kulit, kilap, kuku, manset biru, bayangan lembut), dipusatkan pada kotak jempol dan diskalakan agar seluruhnya berada di dalam lingkaran latar (diperiksa juga untuk rotasi samping/bawah).

## 5. Font

- **Nunito** (Google Fonts, lisensi SIL Open Font License), berat 800–900 untuk kata kunci dan angka. Di SVG: `font-family="Nunito, 'Nunito Sans', 'Segoe UI', Arial, sans-serif"`.
- SVG mandiri **tidak membawa font**: di aplikasi muat Nunito (web font atau bundel offline). Untuk ekspor PNG/cetak dari SVG, pasang Nunito di komputer atau ubah teks menjadi path (Inkscape: Path > Object to Path) agar bentuk huruf sama.
- Kata kunci memakai huruf besar-kecil biasa (mis. "Satu Kaki"), sesuai aturan A.3 teks layar, bukan semua kapital.

## 6. Panduan pemakaian di aplikasi (TV 1920×1080, ditonton dari 5–8 m)

| Aset | Ukuran tampil minimum di TV | Catatan |
|---|---|---|
| Kartu langkah (4:3) | lebar 480 px (tiga kartu berdampingan di K-KRT ±560 px) | kata kunci tetap ≥ 48 px pada lebar 480 px |
| Kartu jejak | lebar 480 px | |
| Movira (badan penuh) | tinggi 360 px; Movira pojok (K-TIR) tinggi ≥ 240 px | ekspresi masih terbaca di 240 px |
| Ikon keselamatan, aturan, tim, jempol, kepingan | 160 px (diuji); disarankan 200–240 px | di bawah 160 px detail anak hilang |
| Tombol Benar/Ups | 360×160 px (target sentuh jauh di atas minimum) | |
| Bintang level | tinggi 96 px | |

- Pakai SVG langsung (tajam di semua ukuran, ringan untuk mode offline: total ±500 KB). Bila perlu PNG, ekspor 2× ukuran tampil.
- Jangan mengganti warna tim tanpa ikon dan nomor; jangan menampilkan pita tanpa garis putih (ramah buta warna).
- Kartu langkah juga dipakai untuk versi cetak A4 mendatar (3 kartu per lembar) — tata letak cetak A4 belum dibuat di paket ini.

## 6a. Denah tampak atas (`denah/`)

Legenda tetap (juga tertulis di `<desc>` setiap file): **titik oranye** = kun botol; **garis putih bertepi gelap** = garis kapur; **garis biru tua dengan pemberat abu-abu** = tali rafia; **cincin oranye-kuning** = simpai; **persegi cokelat** = kardus; **garis putus-putus biru berpanah** = jalur gerak; **bendera hijau** = mulai; **bendera kotak-kotak** = akhir; **bintang** = level; **lingkaran kecil berkepala gelap** = anak antre; **lencana 1/2** = jumlah kaki (tolakan/pendaratan).

| Denah | Isi | Perbedaan level |
|---|---|---|
| P1-POS1 Jembatan Sempit | 2 garis sejajar ±30 cm, 1 garis tunggal, panjang ±4–5 m, kantong biji | ★ di antara 2 garis · ★★ di atas 1 garis · ★★★ di atas 1 garis + kantong |
| P1-POS2 Jalan Ular | deret kun ±1,5 m dan ±1 m, jalur zig-zag | ★ kun jauh · ★★ kun dekat · ★★★ jalur kembali "mundur pelan" di sisi yang kosong |
| P1-POS4 Tangga Kapur | 7 kotak ±40 cm (6–8 kotak), 1 jejak per kotak, antre di mulai, ruang keluar | level beda kecepatan (lihat baris level kartu) |
| P2-POS1 Lompat Sungai | 3 sungai dua tali berjarak ±1,5 m, awalan 2–3 langkah, jejak 1 → 2 | ★ 30 cm · ★★ 45 cm · ★★★ 60 cm |
| P2-POS3 Loncat Katak | garis kapur ±5 m, daun teratai tiap ±50 cm, lengkung loncatan | ★ 3 kali · ★★ 5 kali · ★★★ 7 kali |

Denah tidak berskala; ukuran ditulis sebagai label (diambil dari dokumen kartu pos). Di kartu pos, denah berukuran ±55 mm sehingga label ukuran tercetak ±6–7 pt (dibaca guru dari dekat); di layar/TV pakai minimal 480 px.

## 7. Kartu pos (`kartu-pos/kartu-pos-p1-p2.html`)

- Lima kartu (P1-POS1, P1-POS2, P1-POS4, P2-POS1, P2-POS3) kini menampilkan **dua gambar berdampingan**: "dari samping" (teknik gerak, guru berpita) dan "dari atas" (jalur & alat). Kartu lain tetap satu gambar. Tetap muat A5 (diuji: 20 halaman PDF tanpa isi terpotong).

- 10 kartu × 2 sisi = 20 halaman A5. Depan: nomor pos, nama pos, ikon tim yang mulai di pos itu (Tim N di Pos N), ikon Pos Guru di pos 5, gambar gerak utama (guru berpita), 3 baris level (bintang + gambar mini + kata), 3 ikon keselamatan. Belakang: gerak, level rinci, alat & cara membuat, aturan keamanan, ceklis guru — teks disalin dari dokumen kartu pos.
- Mengikuti kontrak Artifact (tanpa doctype/html/head/body, token warna terang/gelap, responsif 400 px tanpa scroll horizontal, `@page A5`, satu sisi kartu per halaman, tanpa tombol cetak). Kartu berlatar putih tetap karena untuk dicetak.
- Diuji: Chromium 1100 px (terang) dan 400 px (gelap) tanpa luapan/scroll horizontal; PDF cetak 20 halaman A5 tanpa isi terpotong.

## 8. Uji yang sudah dilakukan

- Semua 75 SVG (termasuk 7 denah) lolos validasi XML (`xmllint`) dan dirender di Chromium headless (Playwright) tanpa error; lembar kontak diperiksa, lalu diperbaiki sekali: atribut ganda yang merusak 5 kartu, piktogram kepingan Loncat/Kombinasi yang tidak terbaca, gambar IK-ALAT, posisi teks tombol Benar, ukuran figur kartu langkah, label kode JJK-22, pose bangga dan lengan kaku Movira.
- Ikon diuji pada tinggi 160 px: semua bentuk terbaca.
- Tidak ada kata kanan/kiri di sisi anak (hanya di id lapisan rig dan README untuk tim produksi).

- Desain ulang Movira B1 (28-11-2026): 13 SVG `movira/` lolos `xmllint`, dirender di Chromium tanpa error; storyboard (P1, P2, lebar 400 px) 0 error tanpa scroll horizontal; satu putaran perbaikan setelah lembar kontak (tangan terpotong di pose mendarat oleng). Hasil di `pratinjau-movira.png`.

## 9. Cek orisinalitas

| Cek | Status |
|---|---|
| Movira (konsep B1) digambar dari lembar konsep proyek sendiri (`04-visual/konsep-movir/`), bukan dari karakter siap pakai | sudah |
| Ciri khas pembeda dari robot putih-biru generik/komersial: ikat kepala kuning, peluit berkalung, lambang petir di dada, aksen oranye (bukan biru), penutup telinga oranye | sudah (diperiksa visual oleh agent; tetap perlu cek terbalik) |
| Kombinasi yang dilarang di lembar karakter (badan kotak + mata teropong + roda rantai; robot bola menggelinding; robot balon putih; robot/kucing biru bulat dengan kantong/lonceng; silinder berkubah biru-putih) tidak dipakai | sudah (diperiksa visual oleh agent) |
| Figur guru, anak, ikon tim, ikon aturan, kepingan: bentuk geometris sederhana buatan sendiri, tanpa logo/merek | sudah |
| Jempol 3D: digambar ulang dari komponen storyboard proyek sendiri, tidak memakai set emoji pihak lain | sudah |
| Font Nunito: lisensi OFL, boleh dipakai dan dibundel | sudah |
| **Pencarian gambar terbalik Movira** (Google Lens/TinEye) | **belum** — agent tidak punya akses; perlu dilakukan pemilik |
| **Pencarian nama "Movira"/"Movir"** (merek dagang PDKI/DJKI, karakter, aplikasi anak di Play Store) | **belum** — perlu dilakukan pemilik sebelum publikasi |

- Denah dirender sekali dan diperbaiki sekali (jejak kaki diperbesar, label ±30 cm terpotong, label tangga bertumpuk, sasaran putih tak terlihat di peta P2 pos 5); hasil di `pratinjau-denah.png`. PDF kartu pos dibuat ulang ke `kartu-pos/kartu-pos-p1-p2.pdf`.

## 10. Hal yang perlu diputuskan pemilik

1. **Pencarian gambar terbalik dan nama "Movira"** (bagian 9) sebelum desain dikunci/dipublikasikan.
2. **Movira tampak samping** sudah dibuat (`movira-samping.svg`, pose netral berlapis). Pose kunci jalan/lari tampak samping dibuat sekarang atau saat klip uji ANI-13a?
3. **Ikon tim di kartu pos** diisi Tim N = Pos N (tim mulai). Setuju, atau dikosongkan untuk stiker?
4. **Ukuran kartu pos** A5 (sesuai dokumen) atau sisi depan diperbesar ke A4 untuk dilihat dari 2–3 m.
5. **Lembar karakter 05-video-audio** dan alt text di dokumen teks layar 03-materi masih menyebut "lampu dada" (desain lama); di desain B1 menjadi "lambang petir di dada". Perlu disamakan oleh agent terkait (di luar 04-visual).
6. **Huruf kata kunci**: memakai huruf besar-kecil biasa sesuai aturan A.3; bila guru kelas 1 lebih suka huruf kecil semua, ubah di `sumber/kartu.js`.
7. **Versi cetak kartu langkah A4** (C-KL-JLN dst.) dan denah K-POS belum termasuk paket ini — dibuat sebagai langkah berikutnya?
8. **Denah di kartu pos**: label ukuran kecil (±6–7 pt). Cukup untuk guru, atau denah dipindah ke sisi belakang (sisi guru) dalam ukuran lebih besar?
9. **Denah pos lain** (P1-POS3, P1-POS5, P2-POS2, P2-POS4, P2-POS5) belum dibuat karena polanya sederhana; perlu juga?
10. **Publikasi**: halaman kartu pos siap dipublikasikan sebagai Artifact privat; mohon izin sebelum link dibagikan.

> ✅ **Butuh approval:** Aset visual final P1–P2 gaya A — 11 SVG Movira berlapis (rig + 8 ekspresi + 2 pose UPS, pivot tercatat), 14 kartu langkah/jejak 4:3 dengan guru berpita merah dan penanda biru, 43 ikon (keselamatan, tim, aturan, jempol 3D di dalam lingkaran, tombol, bintang, 12 kepingan, pos), dan halaman cetak 10 kartu pos A5 dua sisi; semua teks kontras ≥ 4,5:1, diuji di Chromium. Ditambah 7 denah tampak atas (5 pos + peta K-POS P1/P2) yang ditempel berdampingan dengan gambar samping di 5 kartu pos. Ada 10 keputusan di bagian 10 (terutama cek orisinalitas Movira dan Movira tampak samping) — balas "lanjut", "revisi: ...", atau "stop".
