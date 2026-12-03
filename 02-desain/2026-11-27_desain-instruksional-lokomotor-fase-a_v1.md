# Desain Instruksional: Modul Pola Gerak Dasar Lokomotor (Berjalan, Berlari, Melompat, Meloncat) — Aplikasi PWA PJOK SD

- **Sasaran:** Siswa SD Fase A (kelas 1 dan kelas 2), 24–30 siswa per kelas. Pengguna aplikasi: guru PJOK (Mode Kelas di TV layar sentuh, Mode Lapangan di HP guru).
- **Tahap:** 2. Desain (ADDIE)
- **Versi:** v1
- **Status:** disetujui (27 November 2026)
- **Catatan:** Nama tokoh diganti dari Lumo menjadi Movira (panggilan Movir), 28-11-2026.
- **Tanggal:** 27 November 2026
- **Dasar:** `00-ide/2026-11-27_brief-proyek-pjok-sd_v2.md`, `01-analisis/2026-11-27_analisis-kebutuhan-pjok-sd_v2.md` (disetujui pemilik)
- **Disusun oleh:** agent `perancang-instruksional` (dibuat dengan bantuan AI; perlu ditinjau pemilik dan dosen pembimbing)

> **Catatan sumber.** Teks resmi Capaian Pembelajaran (CP) PJOK belum dicek ke dokumen aslinya (lihat analisis bagian 2.1). Semua kaitan dengan CP di dokumen ini ditandai **[perlu verifikasi]** dan harus dicocokkan dengan teks CP/ATP yang dipakai sekolah sebelum masuk tesis.

---

## Ringkasan Desain (untuk dibaca cepat)

| Hal | Keputusan desain |
|---|---|
| Lingkup | Modul **Pola Gerak Dasar Lokomotor**: berjalan, berlari, melompat, meloncat. Alur **pengenalan → variasi → kombinasi**. |
| Lama modul | **6 pertemuan (6 minggu)**, tiap pertemuan = 1 JP materi di ruangan (±35 menit) + 2 JP praktik di lapangan (±70 menit). Bisa diringkas jadi 4–5 pertemuan untuk kelas 2. |
| Kelas 1 dan kelas 2 | Satu modul yang sama, beda **target level**: kelas 1 fokus menirukan (level mudah–sedang), kelas 2 fokus melakukan tanpa contoh dan kombinasi (level sedang–tantangan). |
| Model sesi materi | **Sembilan Peristiwa Pembelajaran Gagné** + fitur fokus (sinyal perhatian, tokoh & misi, video pendek, jeda gerak, maju menyentuh layar, poin tim, timer, aturan bergambar). |
| Model sesi praktik | **Demonstrasi – latihan terbimbing** dengan **pos & rotasi** (gaya stasiun/tugas) dan **3 level pilihan** di setiap pos (gaya inklusi). |
| Asesmen | Rubrik keterampilan gerak 3 kriteria per gerak (gaya TGMD disederhanakan) → 4 predikat; sikap dicatat "hanya yang menonjol"; kognitif lewat game sentuh dan kuis gambar. Semua dicatat di HP guru, bisa offline. |
| Struktur aplikasi | **Satu template modul** (data, bukan kode) yang dipakai ulang untuk materi lain dan kelas 3–6. |
| Keputusan pemilik | Tokoh pemandu (3 opsi), jumlah pertemuan, nama level, cara sumber video, dan lainnya — lihat bagian 12. |

---

## 1. Tujuan Pembelajaran (Format ABCD)

### 1.1 Cara membaca format ABCD

| Huruf | Arti | Contoh di modul ini |
|---|---|---|
| **A** – *Audience* | Siapa yang belajar | Siswa kelas 1–2 |
| **B** – *Behavior* | Perilaku yang dapat diamati (kata kerja operasional) | menirukan, melakukan, menunjuk, membedakan |
| **C** – *Condition* | Dalam kondisi/dengan bantuan apa | setelah melihat video demonstrasi; di pos dengan alat modifikasi |
| **D** – *Degree* | Seberapa baik (kriteria ketercapaian) | minimal 2 dari 3 kriteria rubrik tampak |

Format ABCD dipakai, antara lain, dalam model ASSURE (Smaldino et al., 2019).

### 1.2 Taksonomi yang dipakai

| Ranah | Taksonomi | Level yang dipakai di modul ini |
|---|---|---|
| Kognitif | Bloom revisi (Anderson & Krathwohl, 2001) | **C1 Mengingat**, **C2 Memahami** (membedakan, mengurutkan), **C3 Menerapkan** (memilih gerak untuk situasi) |
| Psikomotor | Dave (1970) **[perlu verifikasi detail rujukan]**; padanan Simpson (1972) **[perlu verifikasi detail rujukan]** | **P1 Imitasi** (menirukan dari contoh) ≈ Simpson "respons terbimbing"; **P2 Manipulasi** (melakukan dengan instruksi/kartu tanpa contoh langsung) ≈ "mekanisme"; **P3 Presisi** (melakukan dengan tepat dan lancar, termasuk rangkaian) ≈ "respons kompleks" |
| Afektif | Krathwohl, Bloom, & Masia (1964) | **A1 Menerima** (menyimak arahan), **A2 Menanggapi** (mengikuti aturan, menunggu giliran, bekerja sama), **A3 Menghargai** (memberi semangat teman, awal) |

Alasan memakai Dave untuk psikomotor: kata kerja CP Fase A adalah **"menirukan"** (cuplikan CP 2022, **[perlu verifikasi]** versi 2025), yang persis sama dengan level pertama Dave (*imitation*). Ini membuat jalur kenaikan level mudah dijelaskan: **meniru (kelas 1) → melakukan sendiri (kelas 1 akhir/kelas 2) → melakukan dengan tepat dan berangkai (kelas 2, tantangan)**.

### 1.3 Kaitan dengan CP Fase A [perlu verifikasi]

| Elemen CP PJOK (versi 2022, **[perlu verifikasi]** untuk 046/H/KR/2025) | Ringkasan CP Fase A (bukan kutipan resmi) | Kode tujuan yang mendukung |
|---|---|---|
| Keterampilan gerak | Menirukan aktivitas pola gerak dasar | P1, P2, P3, P4 |
| Pengetahuan gerak | Memahami prosedur pola gerak dasar | K1, K2, K3, K4 |
| Pemanfaatan gerak | Mengenali nama dan fungsi anggota tubuh; hidup sehat | K5 |
| Pengembangan karakter & internalisasi nilai gerak | Menyimak arahan dan umpan balik guru, menghormati orang lain, menerima keriangan aktivitas jasmani | A1, A2, A3 |

### 1.4 Definisi operasional gerak (sementara)

Buku PJOK di Indonesia kadang memakai istilah "melompat" dan "meloncat" secara berbeda. Untuk modul ini dipakai definisi kerja berikut, **[perlu verifikasi: cocokkan dengan buku teks/ATP yang dipakai sekolah]**:

| Gerak | Definisi kerja | Ciri yang dilihat anak |
|---|---|---|
| Berjalan | Berpindah dengan selalu ada satu kaki menapak tanah | "Satu kaki selalu di tanah" |
| Berlari | Berpindah lebih cepat, ada saat kedua kaki melayang | "Ada saat kaki terbang" |
| Melompat | Menolak dengan **satu kaki**, mendarat dengan dua kaki (atau satu kaki) | Jejak: **1 → 2** |
| Meloncat | Menolak dengan **dua kaki**, mendarat dengan dua kaki | Jejak: **2 → 2** |

### 1.5 Rumusan tujuan modul

Target dibedakan untuk kelas 1 dan kelas 2 di kolom D. Tujuan ini bersifat **tujuan akhir modul** (terminal); tujuan per pertemuan diturunkan di bagian 3.

| Kode | A | B | C | D (kelas 1) | D (kelas 2) | Ranah / level |
|---|---|---|---|---|---|---|
| **K1** | Siswa | menunjuk/menyebutkan nama gerak berjalan, berlari, melompat, meloncat | setelah melihat gambar atau video pendek gerak di TV | minimal 3 dari 4 gerak benar | 4 dari 4 gerak benar | Kognitif C1 |
| **K2** | Siswa | membedakan melompat dan meloncat berdasarkan tolakan kaki | diberikan gambar jejak kaki/animasi (game "Pasangkan Jejak") | minimal 2 dari 3 butir benar | minimal 3 dari 4 butir benar | Kognitif C2 |
| **K3** | Siswa (berkelompok) | mengurutkan langkah gerak (siap – gerak – mendarat) | diberikan 3 kartu langkah bergambar acak di layar sentuh | urutan benar dengan paling banyak 1 kali bantuan | urutan benar tanpa bantuan | Kognitif C2 |
| **K4** | Siswa | memilih gerak lokomotor yang tepat untuk situasi sehari-hari (mis. melewati genangan → melompat) | diberikan gambar situasi | minimal 2 dari 3 situasi benar | minimal 3 dari 4 situasi benar | Kognitif C3 |
| **K5** | Siswa | menunjuk anggota tubuh yang bekerja saat bergerak (kaki, lengan, lutut) dan menyebut satu manfaat bergerak | pada gambar tokoh pemandu di layar sentuh | minimal 2 anggota tubuh benar | minimal 3 anggota tubuh + 1 manfaat | Kognitif C1 (pemanfaatan gerak) |
| **P1** | Siswa | menirukan gerak berjalan dan berlari | setelah melihat video demonstrasi dan contoh guru, di lintasan lurus 10–15 m | minimal 2 dari 3 kriteria rubrik tampak | 3 dari 3 kriteria tampak | Psikomotor P1 Imitasi |
| **P2** | Siswa | menirukan gerak melompat dan meloncat, mendarat dengan dua kaki seimbang | setelah melihat video, di pos dengan alat modifikasi (tali "sungai", simpai, kardus rendah) | minimal 2 dari 3 kriteria tampak | 3 dari 3 kriteria tampak | Psikomotor P1 Imitasi |
| **P3** | Siswa | melakukan variasi berjalan, berlari, melompat, meloncat (arah, kecepatan, jarak/tinggi) | mengikuti kartu pos bergambar **tanpa contoh langsung**, pada level yang dipilih | predikat minimal **Cukup** pada level mudah/sedang | predikat minimal **Baik** pada level sedang/tantangan | Psikomotor P2 Manipulasi |
| **P4** | Siswa | melakukan rangkaian kombinasi berjalan – berlari – melompat – meloncat secara berurutan tanpa berhenti | pada lintasan sirkuit dengan alat modifikasi | minimal 2 dari 3 kriteria kombinasi | 3 dari 3 kriteria kombinasi | Psikomotor P3 Presisi (kelas 1: mulai P2) |
| **A1** | Siswa | merespons sinyal perhatian (diam, mata ke guru/layar) | saat sinyal "Satu, dua, tiga – mata ke layar!" dibunyikan | dalam hitungan ke-5, pada sebagian besar sinyal | dalam hitungan ke-3, pada sebagian besar sinyal | Afektif A1 Menerima |
| **A2** | Siswa | menunggu giliran dan mengikuti aturan keselamatan di pos | selama rotasi pos di lapangan | dengan paling banyak 1 kali pengingat per sesi | tanpa pengingat | Afektif A2 Menanggapi |
| **A3** | Siswa | bekerja sama dalam tim dan memberi semangat teman (tepuk, jempol, kata "ayo!") | selama permainan tim dan rotasi pos | tampak minimal 1 kali per sesi (diamati guru) | tampak beberapa kali dan atas inisiatif sendiri | Afektif A2–A3 |

**Catatan untuk tesis:** P1–P4 adalah tujuan utama yang diukur (pretest–posttest bila ada uji efektivitas). K dan A adalah tujuan pendukung yang dinilai formatif.

---

## 2. Strategi dan Model Pembelajaran

### 2.1 Model yang dipilih

| Bagian | Model/strategi | Penjelasan sederhana untuk guru | Alasan |
|---|---|---|---|
| **Kerangka satu minggu** | **Sembilan Peristiwa Pembelajaran Gagné** (Gagné et al., 2005), dibagi ke dua sesi | Peristiwa 1–6 sebagian besar terjadi di sesi materi (ruangan), peristiwa 6–9 (latihan, umpan balik, penilaian, penerapan) terjadi di sesi praktik (lapangan). Satu minggu = satu siklus utuh. | Urutan jelas dan mudah diikuti guru; cocok untuk keterampilan yang butuh model lalu latihan; sudah lazim di teknologi pendidikan sehingga mudah dipertanggungjawabkan di tesis. |
| **Sesi materi 1 JP** | Gagné + **pemodelan** (Bandura, 1977) + prinsip multimedia (Mayer, 2021) | "Lihat – tiru di tempat – cek pemahaman lewat game." Satu tayangan = satu gerak, video 30–60 detik, langsung ditirukan di tempat. | CP Fase A "menirukan" butuh model gerak yang jelas; konsentrasi anak ±3–5 menit per tayangan (analisis 1). |
| **Sesi praktik 2 JP** | **Demonstrasi – latihan terbimbing** + **pos & rotasi** (gaya latihan/stasiun) + **gaya inklusi** (siswa memilih level) (Mosston & Ashworth, 2008) | Kelas dibagi 5 tim, tiap tim di satu pos, pindah tiap ±6 menit. Di setiap pos ada 3 pilihan level (1, 2, 3 bintang). Guru berdiri di "Pos Amatan" untuk menilai dan memberi umpan balik. | Alat terbatas dan siswa banyak → pos menambah waktu aktif dan mengurangi antre (Logan et al., 2012 menunjukkan intervensi gerak terstruktur efektif). Gaya inklusi = diferensiasi tanpa memberi label "lemah". |
| **Diferensiasi** | 3 level per tugas (mudah – sedang – tantangan) (Tomlinson, 2014) | Level diubah dengan **jarak, tinggi, ukuran sasaran, kecepatan, jumlah ulangan, arah** — bukan dengan memisahkan anak "pintar" dan "kurang". Siswa boleh naik/turun level kapan saja. | Variasi kemampuan motorik besar di Fase A (Goodway et al., 2019); zona perkembangan proksimal (Vygotsky, 1978). |
| **Lapisan motivasi** | **Gamifikasi ringan** + model **ARCS** (Keller, 2010) | Tokoh pemandu dan cerita misi, kepingan misi tiap pertemuan, poin tim untuk fokus dan kerja sama. | Masalah utama perilaku: kurang memperhatikan, bercanda, mengobrol (analisis 9.5). |

### 2.2 Model yang dipertimbangkan tetapi tidak dijadikan model utama

| Model | Alasan tidak dipakai sebagai model utama |
|---|---|
| Merrill, *First Principles of Instruction* (Merrill, 2002) | Prinsipnya (masalah nyata, aktivasi, demonstrasi, aplikasi, integrasi) tetap dipakai sebagai **pemeriksa mutu**, tetapi Gagné lebih rinci untuk mengatur menit per menit sesi materi anak kelas 1–2. |
| *Problem-Based Learning* (PBL) | Terlalu abstrak untuk anak 6–8 tahun pada keterampilan gerak dasar; anak perlu model gerak dulu, bukan memecahkan masalah terbuka. Unsur "masalah" cukup diwakili cerita misi. |
| Gamifikasi penuh (level individu, lencana per siswa, peringkat) | Peringkat individu berisiko membuat siswa yang kurang terampil malu; hadiah berlebihan dapat melemahkan motivasi intrinsik (Deci et al., 1999). Karena itu poin hanya **untuk tim** dan untuk **usaha, fokus, kerja sama**. |

### 2.3 Peta fitur fokus ke ARCS dan Gagné

| Fitur fokus (analisis 9.5) | ARCS | Peristiwa Gagné | Kapan dipakai |
|---|---|---|---|
| Sinyal perhatian (bunyi khas + aba-aba panggil-jawab) | Attention | 1. Menarik perhatian | Awal sesi, setiap pergantian bagian, kapan saja kelas ramai |
| Tokoh pemandu & cerita misi | Attention, Relevance | 1, 2. Menyampaikan tujuan | Awal dan akhir sesi |
| Aturan kelas bergambar (4 ikon) | Confidence (harapan jelas) | 1 | Awal sesi, diulang bila perlu |
| Video 30–60 detik + kartu langkah | Attention | 4. Menyajikan materi, 5. Bimbingan | Inti |
| Jeda gerak 1–2 menit | Attention | 3. Mengingat kembali / jeda | Awal dan tengah sesi (Mahar et al., 2006 melaporkan jeda aktivitas fisik di kelas meningkatkan perilaku fokus pada tugas) |
| Tiru di tempat | Confidence | 6. Memancing kinerja | Setelah setiap video |
| Maju menyentuh layar (game) | Attention, Satisfaction | 6, 7. Umpan balik | Bagian game |
| Poin tim | Satisfaction | 7 | Sepanjang sesi |
| Timer visual | Confidence (transisi jelas) | — | Jeda gerak, game, transisi |

### 2.4 Aturan main poin tim

- 5 tim berwarna **dengan ikon dan nomor** (bukan warna saja, agar ramah buta warna): Tim 1 Matahari (kuning), Tim 2 Daun (hijau), Tim 3 Ombak (biru), Tim 4 Bunga (merah muda), Tim 5 Batu (abu-abu/coklat). Tim yang sama dipakai di lapangan sebagai kelompok pos.
- Poin diberikan guru (sentuh ikon tim) untuk: **fokus** (tim paling cepat merespons sinyal), **kerja sama**, **sikap baik**, **mencoba level baru**. Jawaban game benar memberi poin juga, tetapi bukan satu-satunya sumber.
- Poin **tidak pernah dikurangi** di layar (hindari mempermalukan). Pengingat perilaku dilakukan guru secara lisan.
- Setiap akhir sesi, semua tim yang mencapai batas tertentu "membuka" kepingan misi bersama — misi adalah **milik seluruh kelas**, bukan kompetisi menang-kalah.

---

## 3. Peta Modul dan Pertemuan

### 3.1 Struktur modul → sub-bab → aktivitas

```
MODUL: Pola Gerak Dasar Lokomotor (Fase A)
├── Sub-bab 1: PENGENALAN
│   ├── Pertemuan 1 — Berjalan & Berlari
│   └── Pertemuan 2 — Melompat & Meloncat
├── Sub-bab 2: VARIASI
│   ├── Pertemuan 3 — Variasi Berjalan & Berlari (arah, kecepatan, lintasan)
│   └── Pertemuan 4 — Variasi Melompat & Meloncat (arah, jarak, tinggi, sasaran)
└── Sub-bab 3: KOMBINASI
    ├── Pertemuan 5 — Kombinasi Gerak Lokomotor (sirkuit)
    └── Pertemuan 6 — Permainan Lokomotor "Misi Terakhir" + Asesmen Akhir

Setiap pertemuan = [Sesi Materi 1 JP di ruangan] + [Sesi Praktik 2 JP di lapangan]
Setiap pos praktik = 3 level (1 bintang / 2 bintang / 3 bintang)
```

### 3.2 Rincian pertemuan

| Pert. | Sub-bab | Tujuan per pertemuan | Sesi materi 1 JP (ruangan, TV) | Sesi praktik 2 JP (lapangan, kartu pos + HP guru) | Asesmen |
|---|---|---|---|---|---|
| **1** | Pengenalan | K1 (jalan, lari), K5, P1, A1 | Misi 1: kumpulkan Kepingan Jalan & Lari. Video berjalan, berlari; kartu langkah; tiru di tempat; game Tebak Gerak, Benar atau Ups; briefing pos | Pemanasan "Lampu Lalu Lintas"; 5 pos jalan/lari; Pos Amatan: lari 10–15 m | Rubrik berlari (Pos Amatan) — **dapat dipakai sebagai data awal/pretest**; sikap A1 |
| **2** | Pengenalan | K1, K2, K3, P2, A2 | Misi 2: Kepingan Lompat & Loncat. Video melompat, meloncat; jejak kaki 1→2 vs 2→2; game Pasangkan Jejak, Susun Langkah | 5 pos lompat/loncat (tali "sungai", simpai, kardus rendah, garis kapur); Pos Amatan: meloncat | Rubrik meloncat (+ melompat bila waktu cukup); sikap A2 |
| **3** | Variasi | P3 (jalan, lari), K4, A2 | Misi 3: "Jalan Berliku". Video variasi arah (maju, mundur, samping), kecepatan (lambat, cepat), lintasan (lurus, zig-zag, lengkung) | Pos variasi: zig-zag botol, jalan jinjit di garis, lari bolak-balik, lari berbelok; Pos Amatan: berjalan + berlari variasi | Rubrik berjalan; rubrik berlari (ulangan) |
| **4** | Variasi | P3 (lompat, loncat), K4, A3 | Misi 4: "Sungai dan Batu". Video lompat/loncat ke depan, samping, ke dalam simpai, melewati rintangan rendah | Pos: loncat simpai berpola, lompat rintangan kardus (3 tinggi), lompat "sungai" (3 lebar), loncat katak; Pos Amatan: melompat | Rubrik melompat; sikap A3 |
| **5** | Kombinasi | P4, K3, A3 | Misi 5: "Jalur Rahasia". Video rangkaian jalan → lari → lompat → loncat; game Susun Langkah (urutan rangkaian) | Sirkuit kombinasi dibagi 5 segmen (tiap pos 1 rangkaian pendek) + sirkuit penuh per tim | Rubrik kombinasi (latihan, formatif) |
| **6** | Kombinasi | P1–P4 (sumatif), K1–K5, A1–A3 | Misi Terakhir: ulasan 4 gerak; kuis gambar akhir (K1–K5, dibacakan); briefing permainan | Permainan lokomotor beregu + sirkuit penilaian; Pos Amatan untuk semua gerak yang belum dinilai | **Asesmen sumatif**: rubrik 4 gerak + kombinasi (posttest), kuis gambar, rekap sikap |

### 3.3 Jalur pemakaian untuk kelas 1 dan kelas 2

Disesuaikan dengan sebaran materi sekolah (analisis 9.2). Guru memilih "Jalur" di menu aplikasi; aplikasi lalu menyalakan level bawaan yang sesuai.

| Jalur | Pertemuan yang dipakai | Level bawaan di pos | Catatan |
|---|---|---|---|
| **Kelas 1 – Ganjil** ("pengenalan gerak lokomotor") | P1, P2, P3, P4 (P3–P4 ringan) | 1 bintang, sebagian 2 bintang | Fokus menirukan (P1 Imitasi). Video diputar lambat lebih sering. |
| **Kelas 1 – Genap** ("kombinasi gerak lokomotor") | P1+P2 diringkas jadi 1 pertemuan ulasan → P3/P4 → P5 → P6 | 2 bintang | Calon kelas uji coba tesis (analisis 9.4). |
| **Kelas 2 – Ganjil** ("variasi lokomotor") | Ulasan singkat P1–P2 (1 pertemuan) → P3 → P4 → P5 | 2 bintang, sebagian 3 bintang | Fokus melakukan tanpa contoh (P2 Manipulasi). |
| **Kelas 2 – Genap** ("kombinasi lokomotor & nonlokomotor") | P5 → P6, lalu modul nonlokomotor (template sama) | 2–3 bintang | Kombinasi lokomotor + nonlokomotor dikerjakan sebagai modul lanjutan dengan template yang sama. |

**Catatan untuk tesis:** jika kelas uji coba sudah diputuskan bersama dosen, pakai **6 pertemuan penuh** agar perlakuan sama untuk semua siswa dan pretest (P1/P2) serta posttest (P6) terpisah cukup jauh.

---

## 4. Alur Sesi Materi 1 JP (±35 menit) — Pola Umum

Pola ini sama untuk semua pertemuan; isi gerak saja yang berubah. Kolom "Fitur fokus" menunjukkan di mana kebutuhan analisis 9.5 dijawab.

| Menit | Kegiatan | Peristiwa Gagné | Fitur fokus | Yang dilakukan guru | Yang dilakukan siswa |
|---|---|---|---|---|---|
| 00:00–00:30 | Sinyal perhatian pembuka | 1 | **Sinyal perhatian** (bunyi khas + "Satu, dua, tiga – mata ke layar!" / siswa menjawab "Satu, dua – siap!") | Sentuh tombol sinyal | Menjawab, diam, melihat layar |
| 00:30–01:30 | Salam tokoh pemandu | 1 | **Tokoh pemandu** | Mendampingi | Membalas salam tokoh |
| 01:30–03:00 | Aturan bergambar | 1 | **Aturan bergambar** (4 ikon, dibacakan tokoh) | Menunjuk ikon | Memperagakan isyarat tiap aturan |
| 03:00–04:00 | Papan tim & poin | — | **Poin tim** | Memastikan siswa duduk per tim | Mencari ikon timnya |
| 04:00–05:30 | Misi hari ini | 2 | **Cerita misi** | Membaca ulang misi dengan bahasa sendiri | Mendengar "apa yang akan kita kumpulkan hari ini" |
| 05:30–07:00 | Jeda gerak 1 | 3 | **Jeda gerak** + **timer** | Memimpin bersama video | Bergerak di tempat mengikuti tokoh |
| 07:00–08:00 | Ingat-ingat | 3 | Pertanyaan bergambar | Bertanya, menunjuk 2–3 siswa | Menjawab dari pengalaman |
| 08:00–12:30 | Gerak 1: video → kartu langkah → video lambat → tiru di tempat | 4, 5, 6 | **Video 30–60 detik**, tiru langsung | Mengendalikan ulang/lambat; umpan balik lisan | Menonton, menirukan di tempat |
| 12:30–17:00 | Gerak 2: pola yang sama | 4, 5, 6 | Sama | Sama | Sama |
| 17:00–17:30 | Sinyal perhatian (reset) | 1 | **Sinyal perhatian** | Sentuh tombol sinyal | Duduk kembali |
| 17:30–19:30 | Tubuhku bekerja / pemahaman tambahan | 4, 6 | **Maju menyentuh layar** | Memanggil 1 siswa per tim | Maju menyentuh gambar |
| 19:30–27:30 | 2 game sentuh (4 butir per game) | 6, 7, 8 | **Maju menyentuh layar**, **poin tim**, **timer** | Memanggil perwakilan tim bergiliran | Tim berdiskusi singkat, perwakilan maju |
| 27:30–33:00 | Briefing pos & pilih level | 5, 9 | Peta pos bergambar | Menjelaskan pos & level, contoh 1 level | Melihat pos timnya, menirukan isyarat level |
| 33:00–35:00 | Penutup: kepingan misi, poin tim, refleksi jempol, baris ke lapangan | 7, 9 | **Poin tim**, **timer** transisi | Menutup, mengatur barisan | Menunjukkan jempol (paham/belum), berbaris |

**Prinsip penting sesi materi:**
1. Tidak ada tayangan lebih dari **60 detik** tanpa siswa bergerak atau menjawab.
2. Berlari dan meloncat di ruangan hanya **di tempat** (lari di tempat, loncat kecil di tempat) — keselamatan.
3. Guru memegang kendali tempo: semua layar punya tombol **Ulang**, **Lambat**, **Lanjut** (prinsip *segmenting*, Mayer, 2021).
4. Tokoh pemandu bicara **paling lama 15 detik** per kemunculan, agar cerita tidak memakan waktu.

---

## 5. Alur Sesi Praktik 2 JP (±70 menit) — Pola Umum + Contoh Pertemuan 1

### 5.1 Pola umum

| Menit | Kegiatan | Rincian | Alat bantu |
|---|---|---|---|
| 00–05 | Berkumpul & aturan lapangan | Baris per tim, presensi cepat, sinyal perhatian versi lapangan (peluit 2 kali + "Satu, dua, tiga – mata ke guru!"), ulang 4 aturan | Poster aturan cetak (opsional), HP guru |
| 05–15 | Pemanasan bermain | Permainan lokomotor sederhana yang menyiapkan gerak inti | Kun botol, lakban/kapur |
| 15–20 | Demonstrasi ulang & menuju pos | Guru memperagakan gerak inti 1 kali (atau siswa contoh), lalu setiap tim menuju pos awalnya | Kartu pos cetak sudah terpasang |
| 20–52 | **Rotasi pos** | 5 pos × 6 menit (±5 menit aktif + ±1 menit pindah searah jarum jam). Di tiap pos: lihat kartu → pilih level → lakukan berulang → naik level bila berhasil 3 kali | Timer rotasi di HP guru (bunyi keras), kartu pos 3 level |
| 52–60 | Permainan penutup | Permainan seluruh kelas yang memakai gerak hari ini | Alat dari pos |
| 60–66 | Pendinginan | Jalan pelan, tarik napas, peregangan ringan sambil tokoh "beristirahat" (dibacakan guru dari HP atau dihafal) | — |
| 66–70 | Refleksi & poin tim | 3 pertanyaan bergambar dengan isyarat tangan; guru menambah poin tim di HP; beri tahu misi minggu depan | HP guru |

**Pos Amatan Guru:** salah satu dari 5 pos dijaga guru. Karena setiap tim pasti melewati semua pos, **semua siswa melewati Pos Amatan dalam satu sesi** → guru dapat menilai satu gerak untuk seluruh kelas (±5–6 siswa per 6 menit). Di pos lain siswa berlatih mandiri dengan kartu.

**Peran siswa di pos (Fase A, sederhana):** "Kapten Pos" bergilir per tim memegang kartu dan mengingatkan giliran; teman memberi jempol bila temannya mendarat dua kaki (umpan balik teman yang sangat sederhana).

### 5.2 Daftar alat modifikasi yang dipakai modul (dari analisis 4.4)

| Alat modifikasi | Dipakai di | Keamanan (wajib dicentang guru sebelum sesi) |
|---|---|---|
| Kun dari botol plastik bekas (isi sedikit air/pasir) | Zig-zag, batas lintasan, penanda pos | Tutup rapat; bukan kaca; isi secukupnya |
| Garis lakban warna / kapur | Garis start, "jembatan", tangga kapur, "sungai" | Kapur lebih aman di lapangan; rekatkan ujung lakban |
| Tali rafia | "Sungai" (2 tali sejajar), batas area | Diletakkan di tanah, ujung diberi pemberat ringan; **tidak** direntang setinggi kaki |
| Simpai dari selang (atau lingkaran kapur) | Loncat masuk-keluar, pola loncat | Sambungan dilakban rapat; Fase A lebih aman lingkaran kapur |
| Rintangan rendah dari kardus/stik di atas botol | Lompat rintangan | **Mudah roboh**; tinggi 10 / 15 / 20 cm; tanpa paku/sudut tajam |
| Tangga ketangkasan kapur | Lari & loncat berpola | Digambar di lantai (bukan tali) untuk Fase A |
| Kantong biji (*beanbag*) | Bawa di kepala (tantangan jalan), benda dipindah saat lari | Jahit rapat; tidak dipakai di area basah |
| Papan/titian keseimbangan (garis lakban atau balok sangat rendah) | Jalan di "jembatan" | Permukaan rata dan tidak licin |

### 5.3 Contoh lengkap: Praktik Pertemuan 1 (Berjalan & Berlari)

**Pemanasan (10 menit): "Lampu Lalu Lintas"** — guru mengangkat kartu warna/menyebut warna: **hijau = berlari**, **kuning = berjalan**, **merah = berhenti seperti patung**. Area dibatasi kun botol. Variasi: "biru = jalan mundur pelan" (untuk kelas 2).

**Pos (5 pos × 6 menit):**

| Pos | Nama di kartu | Gerak | Alat | Level 1 bintang (mudah) | Level 2 bintang (sedang) | Level 3 bintang (tantangan) |
|---|---|---|---|---|---|---|
| 1 | Jembatan Sempit | Berjalan | Garis lakban/kapur dua garis sejajar | Berjalan di antara 2 garis selebar ±30 cm | Berjalan di atas 1 garis | Berjalan jinjit di atas 1 garis sambil membawa kantong biji di kepala |
| 2 | Jalan Ular | Berjalan | 5–6 kun botol | Jalan zig-zag, kun berjarak ±1,5 m | Kun berjarak ±1 m | Jalan cepat zig-zag lalu kembali jalan mundur pelan (kelas 2) |
| 3 | Lari Kilat | Berlari | Kun start–finish, kantong biji | Lari 10 m | Lari 15 m | Lari 15 m, ambil 1 kantong biji, lari kembali ke start |
| 4 | Tangga Kapur | Berjalan → berlari | Tangga kapur 6–8 kotak | Jalan, satu kaki per kotak | Lari kecil, satu kaki per kotak | Lari cepat, satu kaki per kotak tanpa menginjak garis |
| 5 | **Pos Amatan Guru** | Berlari | Lintasan 15 m, 2 kun | Lari 10 m (2 kali percobaan) | Lari 15 m (2 kali) | Lari 15 m bolak-balik (2 kali) |

Guru menilai **rubrik berlari** di Pos 5 untuk semua siswa (data awal).

**Permainan penutup (8 menit): "Kepingan di Seberang"** — kantong biji ("kepingan") disebar di ujung lapangan; tiap tim bergiliran berlari mengambil satu kepingan, berjalan cepat kembali, tos tangan teman berikutnya. Semua kepingan terkumpul = misi kelas berhasil (tidak ada tim kalah; dihitung waktu bersama seluruh kelas).

**Pendinginan (6 menit):** jalan pelan keliling, "tarik napas seperti meniup balon" 3 kali, peregangan kaki dan lengan.

**Refleksi (4 menit), dengan isyarat tangan:**
1. "Siapa yang tadi lengannya mengayun saat berlari?" (angkat tangan)
2. "Tunjukkan dengan jempol: hari ini senang / biasa / belum senang."
3. "Siapa yang membantu atau menyemangati teman?" (sebut nama teman — guru menambah poin tim)

### 5.4 Bank pos untuk pertemuan 2–6 (ringkas)

| Pert. | Pos 1 | Pos 2 | Pos 3 | Pos 4 | Pos 5 (Amatan) |
|---|---|---|---|---|---|
| 2 | Lompat Sungai (2 tali sejajar; lebar 30/45/60 cm) | Loncat Simpai (1 / 2 / 3 simpai berderet) | Loncat Katak di garis (3 / 5 / 7 kali berturut) | Lompat Kardus (tinggi 10/15/20 cm) | Meloncat ke depan dari garis (2 percobaan) |
| 3 | Jalan Arah (maju / mundur / samping) | Zig-zag lari (jarak kun 1,5 / 1 / 0,75 m) | Lari Bolak-balik antar garis (2 / 3 / 4 kali) | Lari Berbelok mengikuti lingkaran kapur (besar / sedang / kecil) | Berjalan + berlari variasi (rubrik berjalan) |
| 4 | Loncat Pola Simpai (lurus / kiri-kanan / maju-mundur) | Lompat Samping melewati tali (1 / 3 / 5 kali) | Lompat ke Sasaran (mendarat di lingkaran kapur besar / sedang / kecil) | Rintangan Berderet (2 / 3 / 4 kardus) | Melompat dengan awalan (rubrik melompat) |
| 5 | Jalan → Lari (garis tanda ganti) | Lari → Lompat Sungai | Lompat → Loncat Simpai | Jalan Jembatan → Loncat ke Lingkaran | Rangkaian penuh (rubrik kombinasi, formatif) |
| 6 | Permainan beregu "Misi Terakhir" (estafet sirkuit) | — | — | — | Sirkuit penilaian semua gerak (posttest) |

---

## 6. Konsep Tokoh Pemandu dan Cerita Misi (pilih salah satu)

Semua opsi adalah **rancangan orisinal**. Pada tahap Visual, desainer wajib memastikan bentuk, warna, dan nama tidak menyerupai karakter yang sudah ada (cek pencarian gambar dan merek dagang sebelum final).

### Opsi A — Movira (panggilan "Movir"; semula bernama Lumo), robot kecil yang belajar bergerak

| Aspek | Rancangan |
|---|---|
| Sosok | Robot kecil bulat dari bahan daur ulang (badan kaleng, lengan per, kaki bantalan karet), lampu dada berubah warna sesuai perasaan |
| Sifat | Polos, penasaran, mudah bersemangat, kadang **salah gerak dengan lucu** (lengan kaku saat lari, mendarat satu kaki saat meloncat) |
| Gaya bicara | Kalimat pendek, ramah, ada bunyi khas "Bip-bip!". Contoh: "Bip-bip! Movir mau belajar berlari. Teman-teman bisa ajari Movir?" |
| Cerita misi | Movira terdampar dari **Pulau Gerak**. Mesinnya butuh **Kepingan Energi Gerak** (Jalan, Lari, Lompat, Loncat, Variasi, Kombinasi). Setiap pertemuan, kelas "mengajari" Movira dan mengumpulkan satu/dua kepingan. Pertemuan 6: Movira pulang. |
| Kelebihan | Peran terbalik: **siswa menjadi "guru" bagi Movira** — memancing perhatian dan keinginan menjelaskan (efek protégé pada agen yang diajari; Chase et al., 2009). Kesalahan gerak diperankan Movira, **bukan anak sungguhan** — aman untuk game "Benar atau Ups". Bentuk sederhana, murah dianimasikan, tokoh laki-laki (keputusan pemilik 28-11-2026). Tema daur ulang selaras dengan alat modifikasi. |
| Risiko | Robot banyak dipakai di media anak → perlu desain yang benar-benar khas. |

### Opsi B — "Gesit", anak belalang dari Kebun Sekolah

| Aspek | Rancangan |
|---|---|
| Sosok | Belalang hijau kecil bertopi daun, kaki belakang panjang |
| Sifat | Ceria, suka tantangan, sedikit terburu-buru (sering diingatkan "pelan-pelan dulu, baru cepat") |
| Gaya bicara | Berirama, punya slogan: "Siap? Gesit!" — siswa menjawab "Gesit!" (bisa dijadikan sinyal perhatian). Contoh: "Hop! Kebun kita penuh genangan. Ayo kita lompati!" |
| Cerita misi | Kebun Sekolah akan mengadakan **Pesta Panen**. Gesit dan teman-teman (siswa) harus melewati jalur kebun: jalan setapak, sawah, sungai kecil, batu-batu. Tiap pertemuan membuka satu bagian jalur. |
| Kelebihan | Lompat dan loncat langsung terkait sifat belalang; latar kebun/sawah dekat dengan pengalaman anak Indonesia; bisa dipakai ulang di materi "meniru gerak binatang" (kelas 1 genap). |
| Risiko | Hewan pelompat membuat berjalan dan berlari kurang "khas" tokoh; perlu tokoh pendamping untuk modul lain. |

### Opsi C — "Tim Jelajah: Nara dan Bayu", dua anak sebaya

| Aspek | Rancangan |
|---|---|
| Sosok | Anak perempuan (Nara) dan anak laki-laki (Bayu), usia ±7 tahun, berseragam olahraga SD, membawa ransel penjelajah |
| Sifat | Nara teliti dan suka memberi aba-aba; Bayu lucu dan pemberani tetapi kadang lupa aturan (bisa memerankan kesalahan) |
| Gaya bicara | Bahasa Indonesia sehari-hari yang santun; saling bertanya-jawab, contoh: Nara: "Bayu, kakimu satu atau dua waktu meloncat?" Bayu: "Eh... dua!" |
| Cerita misi | Nara dan Bayu menjelajah **Peta Nusantara Mini** (pantai, hutan, sawah, gunung). Setiap tempat punya tantangan gerak. Kepingan peta dikumpulkan tiap pertemuan. |
| Kelebihan | Model sebaya mudah ditiru (sesuai prinsip pemodelan); keseimbangan gender; konteks budaya lokal; mudah diperluas ke kelas 3–6 (tokoh ikut "tumbuh"). |
| Risiko | Gambar manusia lebih sulit dan mahal dianimasikan konsisten; bila Bayu memerankan kesalahan, perlu hati-hati agar tidak memberi kesan "anak laki-laki selalu salah" (bergantian). |

**Rekomendasi perancang:** **Opsi A (Movira)** untuk Fase A — paling kuat untuk masalah fokus (siswa diajak "mengajari"), aman untuk menampilkan contoh gerak salah, dan paling murah diproduksi. Opsi C cocok bila pemilik ingin satu tokoh untuk seluruh kelas 1–6. **Keputusan ada pada pemilik.**

Contoh di bagian 8 memakai Opsi A; bila pemilik memilih opsi lain, cukup ganti nama, bunyi khas, dan latar.

---

## 7. Arsitektur Aplikasi (Sitemap)

### 7.1 Peta besar

```
PWA "PJOK Gerak Ceria" (nama kerja)
│
├── B-01 Beranda
│   ├── Pilih Kelas/Fase (1–6) → Pilih Modul → Pilih Pertemuan
│   ├── Tombol besar: [MODE KELAS]  [MODE LAPANGAN]  [MENU GURU]
│   └── Indikator: Online/Offline, "Modul siap offline" (centang hijau + teks)
│
├── MODE KELAS (TV layar sentuh / laptop + proyektor) — layar penuh, horizontal
│   ├── K-Pembuka: Sinyal Perhatian, Salam Tokoh, Aturan Bergambar, Papan Tim
│   ├── K-Misi: Peta Misi + kepingan
│   ├── K-Jeda: Jeda Gerak (video + timer)
│   ├── K-Gerak (diulang per gerak): Video Demo → Kartu Langkah → Tiru di Tempat
│   ├── K-Game: 5 jenis game sentuh (bagian 9)
│   ├── K-Briefing: Peta Pos, Pilih Level, Aturan Keselamatan
│   ├── K-Penutup: Kepingan Didapat, Papan Poin, Refleksi Jempol, Timer Transisi
│   └── Bilah guru (selalu ada, di pojok atas, kecil): Sinyal | Ulang | Lambat | Lanjut | Poin Tim | Timer | Keluar
│
├── MODE LAPANGAN (HP guru) — vertikal, satu tangan
│   ├── L-01 Ringkasan Sesi (urutan kegiatan + menit)
│   ├── L-02 Peta Pos (gambar tata letak + tim di pos mana)
│   ├── L-03 Timer Rotasi (hitung mundur besar, bunyi keras + getar, otomatis pindah ke putaran berikut)
│   ├── L-04 Kartu Pos Digital (cadangan bila kartu cetak hilang)
│   ├── L-05 Penilaian Cepat (rubrik, bagian 10)
│   ├── L-06 Catatan Sikap (hanya yang menonjol)
│   ├── L-07 Poin Tim (sinkron dengan Mode Kelas di perangkat yang sama/berikutnya)
│   └── L-08 Naskah Pemanasan, Permainan, Pendinginan, Refleksi (teks pendek untuk dibaca guru)
│
├── MENU GURU
│   ├── G-01 Kelas & Daftar Siswa (ketik/tempel nama, atur 5 tim)
│   ├── G-02 Pilih Jalur (Kelas 1 Ganjil / Genap, Kelas 2 Ganjil / Genap) → level bawaan
│   ├── G-03 Rekap Nilai (per siswa, per gerak, pretest–posttest) + Ekspor CSV/PDF
│   ├── G-04 Unduh Modul untuk Offline (ukuran ditampilkan) + status penyimpanan
│   ├── G-05 Cetak: Kartu Pos, Poster Aturan, Rubrik Kosong, Peta Pos, Panduan Alat (PDF)
│   ├── G-06 Panduan Alat Modifikasi (bahan, langkah bergambar, ceklis keamanan)
│   ├── G-07 Rencana Pertemuan (ringkasan bagian 3–5 untuk guru, bisa dicetak)
│   ├── G-08 Pengaturan (volume, pilih tokoh, durasi rotasi, tampilkan subtitle, ukuran huruf)
│   └── G-09 Bantuan Pemakaian (cara memasang PWA, cara menyiapkan offline)
│
└── (Fase lanjut, opsional) Latihan di Rumah — tautan video & kartu untuk HP orang tua
```

### 7.2 Daftar layar Mode Kelas (komponen yang dipakai ulang)

| Kode | Nama layar | Isi | Interaksi | Dipakai ulang? |
|---|---|---|---|---|
| K-SIN | Sinyal Perhatian | Animasi tokoh + teks "1, 2, 3 — mata ke layar!" | Tombol sinyal dari bilah guru (bisa dipanggil kapan saja) | Semua modul |
| K-SAL | Salam Tokoh | Tokoh melambai, nama misi | Siswa menjawab salam (lisan) | Semua modul |
| K-ATR | Aturan Bergambar | 4 ikon besar | Sentuh ikon → tokoh membacakan | Semua modul |
| K-TIM | Papan Tim | 5 ikon tim + bintang | Guru sentuh ikon = +1 poin | Semua modul |
| K-MIS | Peta Misi | Peta dengan kepingan terkunci/terbuka | Sentuh kepingan aktif → narasi misi | Semua modul (isi berbeda) |
| K-JDA | Jeda Gerak | Video gerak ikut-tokoh + timer | Mulai/berhenti | Semua modul |
| K-VID | Video Demo | Video 30–60 dtk, subtitle | Ulang, Lambat (0,5×), Sudut (depan/samping) | Semua modul |
| K-KRT | Kartu Langkah | 3 gambar langkah + 1 kata kunci tiap langkah | Sentuh tiap kartu → narasi + klip 3 dtk | Semua modul |
| K-TIR | Tiru di Tempat | Video berulang + timer 20 dtk | Mulai, ulang | Semua modul |
| K-GM1…5 | Game sentuh | Lihat bagian 9 | Sentuh/seret | Semua modul (isi diganti) |
| K-POS | Peta Pos | Denah lapangan + 5 pos bergambar + tim awal | Sentuh pos → kartu pos besar | Semua modul praktik |
| K-LVL | Pilih Level | 1/2/3 bintang dengan contoh klip | Sentuh level → klip 5 dtk | Semua modul |
| K-AMN | Aturan Keselamatan | 3 ikon keselamatan lapangan | Sentuh → narasi | Semua modul |
| K-TUP | Penutup | Kepingan didapat, poin tim, jempol refleksi | Sentuh "jempol" untuk hitung cepat (opsional) | Semua modul |

### 7.3 Template modul (satu struktur untuk semua materi dan kelas)

Konten setiap modul disimpan sebagai **data**, sehingga modul baru (nonlokomotor, manipulatif, kelas 3–6) cukup mengisi data tanpa membuat layar baru. Sketsa struktur (untuk tim pengembang):

```
modul:
  id, judul, fase (A/B/C), kelas [1,2], elemen_cp [...], status_cp: "perlu verifikasi"
  tokoh: id_tokoh, cerita_misi, kepingan [...]
  tujuan: [ {kode, abcd, ranah, level, target_per_kelas} ]
  jalur: [ {nama: "Kelas 1 Ganjil", pertemuan: [...], level_bawaan} ]
  pertemuan: [
    { no, subbab (pengenalan/variasi/kombinasi), tujuan [kode],
      sesi_materi: [ urutan scene → {tipe: SIN/SAL/ATR/MIS/JDA/VID/KRT/TIR/GM1..5/POS/LVL/AMN/TUP,
                                      aset, narasi, teks_layar, durasi} ],
      sesi_praktik: { pemanasan, pos: [ {nama, gerak, alat [...], level1, level2, level3, kartu_cetak} ],
                      pos_amatan: {gerak, rubrik_id}, permainan_penutup, pendinginan, refleksi } } ]
  rubrik: [ {id, gerak, kriteria [3], konversi_predikat} ]
  sikap: [ {kode, indikator} ]
  aset: daftar video/gambar/audio/kartu (untuk unduh offline)
```

**Aturan template:** batas durasi scene (video ≤ 60 dtk, narasi tokoh ≤ 15 dtk), maksimal 3 langkah per kartu untuk Fase A (5 untuk Fase B–C), selalu 3 level per pos, selalu ada sinyal perhatian dan aturan bergambar. Untuk Fase B–C, template sama tetapi teks layar boleh lebih panjang dan rubrik boleh dipakai untuk penilaian teman.

### 7.4 Ketentuan antarmuka (responsif dan ramah anak)

| Perangkat | Ketentuan |
|---|---|
| TV sentuh (1920×1080, horizontal) | Target sentuh anak **minimal ±160×160 px** (±10 cm pada TV 55 inci); jarak antar target minimal ±40 px. Area sentuh siswa diletakkan di **dua pertiga bagian bawah layar** agar terjangkau anak bertinggi ±115–125 cm **[perlu cek tinggi pemasangan TV di kelas]**. Huruf minimal ±48 px untuk kata kunci. Kontras tinggi (rasio minimal 4,5:1). |
| Bilah guru di TV | Kecil, di pojok kanan atas (di luar jangkauan anak), agar tidak tersentuh siswa. |
| HP guru (vertikal) | Tombol minimal 48 dp, bisa dipakai satu ibu jari; layar tetap menyala selama timer berjalan; bunyi timer keras + getar. |
| Laptop + proyektor | Sama dengan TV; interaksi lewat mouse/sentuh guru. |
| Offline | Semua aset modul diunduh lewat G-04; data nilai disimpan di perangkat dan bisa diekspor; tidak perlu akun daring. |
| Aksesibilitas | Subtitle pada semua video dan narasi; teks alternatif pada gambar; warna tim selalu disertai ikon dan nomor. |

---

## 8. Storyboard Mode Kelas — Pertemuan 1 (Berjalan & Berlari)

Tokoh contoh: **Movira** (Opsi A). Teks layar sengaja **sangat sedikit** (siswa belum lancar membaca); narasi yang menjelaskan. Total durasi: **35:00**.

| No | Layar/Scene | Teks di layar | Visual | Audio/narasi | Interaksi | Durasi |
|---|---|---|---|---|---|---|
| 1 | K-SIN Sinyal Perhatian | **1 · 2 · 3** | Movira muncul dari bawah layar, lambang petir di dada berkedip; angka besar muncul satu per satu | Bunyi khas (3 nada naik). Movira: "Satu, dua, tiga — mata ke layar!" (siswa: "Satu, dua — siap!") | Guru sentuh tombol Sinyal | 0:30 |
| 2 | K-SAL Salam Movira | **Halo!** | Movira melambai, latar pantai Pulau Gerak di kejauhan | Movira: "Bip-bip! Halo teman-teman! Namaku Movira. Panggil aku Movir! Aku robot kecil dari Pulau Gerak. Aku belum pandai bergerak. Maukah kalian mengajariku?" | Siswa menjawab "Mau!"; guru sentuh Lanjut | 1:00 |
| 3 | K-ATR Aturan Bergambar | (tanpa teks; tiap ikon diberi 1 kata kecil di bawahnya: **Lihat**, **Dengar**, **Tenang**, **Antre**) | 4 ikon besar: mata, telinga, jari di bibir, anak berbaris | Movira membacakan tiap ikon: "Mata melihat. Telinga mendengar. Mulut tenang saat teman bicara. Tunggu giliran." | Guru/siswa sentuh tiap ikon → ikon membesar + narasi; siswa memperagakan isyarat (tunjuk mata, telinga, jari di bibir, tangan di pangkuan) | 1:30 |
| 4 | K-TIM Papan Tim | **1 2 3 4 5** (di bawah ikon tim) | 5 ikon tim (Matahari, Daun, Ombak, Bunga, Batu), masing-masing 0 bintang | Movira: "Ini tim kalian. Tim yang fokus dan saling membantu dapat bintang!" | Guru menyentuh ikon tim yang duduk paling rapi (+1 bintang, bunyi "ting") | 1:00 |
| 5 | K-MIS Misi 1 | **Misi 1** | Peta Pulau Gerak; 6 kepingan berbentuk roda gigi, 2 berkedip: ikon kaki berjalan dan kaki berlari | Movira: "Mesinku butuh Kepingan Energi. Hari ini kita cari dua: Kepingan Jalan dan Kepingan Lari!" | Siswa maju menyentuh 2 kepingan berkedip → kepingan bergoyang + narasi nama | 1:30 |
| 6 | K-JDA Jeda Gerak 1 | Timer besar **1:30** | Movira bergerak sederhana: tepuk tangan, angkat lutut di tempat, putar lengan, jinjit | Musik riang bertempo sedang; Movira: "Ikuti aku! Tepuk… angkat lutut… putar lengan… jinjit!" | Siswa berdiri di tempat dan meniru; guru mengatur timer | 1:30 |
| 7 | K-TIR Ingat-ingat | **?** | Dua foto/gambar: anak berjalan ke sekolah; anak berlari bermain kejar-kejaran | Movira: "Kapan kalian berjalan? Kapan kalian berlari?" | Guru menunjuk 2–3 siswa menjawab; guru sentuh gambar sesuai jawaban → gambar membesar | 1:00 |
| 8 | K-VID Video Berjalan | **Berjalan** | Video anak/pemodel berjalan lurus, sudut samping lalu depan; panah kecil menunjuk lengan dan tumit | Narasi: "Ini berjalan. Badan tegak. Lengan berayun. Satu kaki selalu di tanah." Subtitle tampil | Tombol Ulang, Lambat, Sudut (guru) | 1:00 |
| 9 | K-KRT Kartu Langkah Berjalan | **1 Tegak · 2 Ayun · 3 Tapak** | 3 kartu besar berdampingan: (1) badan tegak, mata ke depan; (2) lengan berayun berlawanan dengan kaki; (3) tumit lalu ujung kaki menapak | Movira membacakan kartu yang disentuh, tiap kartu memutar klip 3 dtk | Siswa per tim maju menyentuh kartu 1, 2, 3 bergantian | 1:30 |
| 10 | K-TIR Tiru di Tempat: Berjalan | Timer **0:20** | Video berjalan diulang; Movira di pojok ikut mencoba, awalnya lengan kaku lalu benar | Movira: "Ayo jalan di tempat! Lengan ikut berayun… Bip! Movir juga bisa!" | Seluruh kelas berjalan di tempat 2 × 20 dtk; guru memberi umpan balik lisan | 1:30 |
| 11 | K-MIS Kepingan Jalan | **Jalan ✓** (centang grafis) | Kepingan Jalan terbang masuk ke dada Movira, lampu menyala | Bunyi "klik" + Movira: "Kepingan Jalan terkumpul! Terima kasih!" | Guru beri bintang ke tim paling fokus | 0:30 |
| 12 | K-VID Video Berlari | **Berlari** | Video berlari, sudut samping; lalu gerak lambat 0,5× dengan lingkaran menyorot saat kedua kaki melayang | Narasi: "Ini berlari. Lebih cepat dari berjalan. Lihat — ada saat kaki terbang! Lengan menekuk dan berayun." | Ulang, Lambat, Sudut | 1:00 |
| 13 | K-KRT Kartu Langkah Berlari | **1 Tekuk · 2 Ayun · 3 Terbang** | 3 kartu: (1) lengan menekuk; (2) lengan berayun berlawanan kaki; (3) kedua kaki melayang sebentar | Movira membacakan kartu yang disentuh + klip 3 dtk | Siswa maju menyentuh kartu | 1:30 |
| 14 | K-TIR Tiru di Tempat: Berlari | Timer **0:20** | Video lari di tempat; Movira ikut | Movira: "Lari di tempat! Lengan tekuk, ayun, ayun! … Berhenti! Patung!" | Kelas lari di tempat 2 × 20 dtk, jeda "patung" | 1:30 |
| 15 | K-SIN Sinyal (reset) | **1 · 2 · 3** | Sama dengan No 1 | Bunyi khas + "Mata ke layar!" | Siswa duduk kembali; guru memberi bintang tim yang paling cepat tenang | 0:30 |
| 16 | K-GM Tubuhku Bekerja | (tanpa teks) | Movira berdiri besar dengan bagian tubuh menyala satu per satu: kaki, lengan, lutut | Movira: "Waktu berlari, bagian tubuh mana yang bekerja? Sentuh!" Lalu: "Bergerak membuat tubuh kuat dan sehat!" | Perwakilan 3 tim maju menyentuh bagian tubuh yang disebut; benar → bagian menyala + "ting" | 2:00 |
| 17 | K-GM1 Tebak Gerak (4 butir) | **?** | Klip siluet 5 dtk → 2 gambar pilihan besar (berjalan / berlari), lalu 3 pilihan | Movira: "Gerak apa ini? Tim Matahari, maju!" Benar: "Hebat!" Belum tepat: "Hampir! Lihat lagi, ya." (klip diputar ulang) | Perwakilan tim bergiliran maju menyentuh gambar; diskusi tim 10 dtk (timer) | 4:00 |
| 18 | K-GM2 Benar atau Ups! (4 butir) | **Benar** / **Ups** (pada 2 tombol: jempol hijau, wajah bingung oranye) | Movira memperagakan lari: (a) lengan diam kaku, (b) lengan berayun benar, (c) jalan sambil kedua kaki melompat-lompat, (d) berjalan tegak benar | Movira: "Movir sudah benar atau ups?" | Seluruh kelas menjawab dengan tubuh (berdiri tangan ke atas = Benar, jongkok = Ups); lalu 1 perwakilan tim menyentuh tombol | 4:00 |
| 19 | K-MIS Kepingan Lari | **Lari ✓** | Kepingan Lari masuk ke dada Movira; Movira berlari kecil keliling layar dengan benar | Movira: "Aku bisa berlari! Kepingan Lari terkumpul!" | — | 0:30 |
| 20 | K-POS Peta Pos | **1 2 3 4 5** | Denah lapangan: 5 pos bergambar (Jembatan, Ular, Lari Kilat, Tangga, Pos Guru); ikon tim di pos awalnya; panah rotasi searah jarum jam | Movira: "Di lapangan ada 5 pos. Tim kalian mulai di sini. Kalau bunyi 'tet-tet', pindah ke pos berikutnya, ikuti panah!" | Guru sentuh tiap pos → kartu pos besar muncul 10 dtk (gambar gerak) | 3:00 |
| 21 | K-LVL Pilih Level | **★ · ★★ · ★★★** | Tiga contoh klip Pos 3 Lari Kilat: 10 m, 15 m, 15 m + ambil kantong biji | Movira: "Setiap pos punya 3 bintang. Mulai dari yang kamu bisa. Berhasil 3 kali? Naik bintang!" | Siswa menunjukkan jumlah jari 1/2/3 untuk pilihannya | 1:30 |
| 22 | K-AMN Aman di Lapangan | **Aman** | 3 ikon: jaga jarak (dua anak berjarak), lihat ke depan saat berlari, berhenti saat peluit | Movira: "Jaga jarak. Mata ke depan. Peluit berbunyi? Berhenti!" | Siswa memperagakan "berhenti seperti patung" | 1:00 |
| 23 | K-TUP Penutup | **2/6** (kepingan) | Peta misi: 2 kepingan menyala; papan poin semua tim; 3 gambar jempol (atas/datar/bawah) | Movira: "Hari ini kita belajar berjalan dan berlari. Di lapangan, ajari aku lagi, ya! Tunjukkan jempolmu: sudah paham?" | Siswa mengangkat jempol; guru dapat menyentuh hitungan cepat (opsional) | 1:30 |
| 24 | K-TUP Transisi | Timer **0:30** | Ikon barisan per tim, hitung mundur | Musik pendek berbaris; Movira: "Baris per tim… siap ke lapangan!" | Siswa berbaris per tim | 0:30 |
| | | | | | **Total** | **35:00** |

Catatan produksi storyboard: tanda "✓" dan bintang di kolom teks adalah **elemen grafis**, bukan teks yang perlu dibaca. Semua narasi Movira ≤ 15 detik per kemunculan.

---

## 9. Desain Kuis/Game Sentuh

Semua game dimainkan **klasikal per tim**: tim berdiskusi singkat (timer 10 detik), lalu satu perwakilan bergiliran maju menyentuh layar. Siswa lain tetap aktif lewat **jawaban dengan tubuh** (berdiri/jongkok, tunjuk jari, gerak di tempat).

**Umpan balik (semua game):** benar → tokoh senang, bunyi "ting", +1 bintang tim, narasi singkat alasannya. Belum tepat → **tanpa bunyi keras/"salah"**; tokoh berkata "Hampir! Ayo lihat lagi", klip diputar ulang, tim boleh mencoba sekali lagi. Ini menjaga rasa percaya diri (ARCS: *Confidence*).

| Kode | Jenis game | Tujuan & level | Mekanik | Contoh butir |
|---|---|---|---|---|
| **GM1** | **Tebak Gerak** (pilih gambar) | K1 – C1 | Klip siluet 5 dtk → 2–3 gambar pilihan besar → sentuh | (1) Siluet berjalan → pilihan: berjalan / berlari. (2) Siluet berlari dengan kedua kaki melayang → berjalan / berlari / meloncat. (3) Siluet tolakan dua kaki ke simpai → melompat / meloncat / berlari. (4) Siluet tolakan satu kaki melewati tali → melompat / meloncat / berjalan. |
| **GM2** | **Benar atau Ups!** | K2 – C2 (membedakan gerak benar/kurang tepat), mendukung P1 | Tokoh memperagakan gerak (benar atau dengan 1 kesalahan) → kelas menjawab dengan tubuh → perwakilan sentuh tombol Benar/Ups | (1) Movira berlari dengan lengan lurus kaku → **Ups** ("lengan harus menekuk dan berayun"). (2) Movira meloncat dan mendarat dua kaki lutut menekuk → **Benar**. (3) Movira meloncat lalu mendarat satu kaki dan oleng → **Ups**. (4) Movira berjalan tegak, lengan berayun → **Benar**. |
| **GM3** | **Susun Langkah** (seret–lepas) | K3 – C2 (mengurutkan) | 3 kartu langkah acak di bawah, 3 kotak kosong bernomor di atas → seret ke urutan benar; kartu "nempel" bila benar | (1) Meloncat: [Lutut menekuk, lengan ke belakang] → [Lengan mengayun, kaki menolak] → [Mendarat dua kaki, lutut menekuk]. (2) Berlari (P1): [Siap] → [Lengan tekuk-ayun] → [Kaki melayang]. (3) Kombinasi (P5): [Berjalan] → [Berlari] → [Melompat]. |
| **GM4** | **Pasangkan Jejak** | K2 – C2 (membedakan melompat vs meloncat) | 2 kartu jejak kaki (1 → 2 dan 2 → 2) dan gambar/klip gerak → seret gerak ke jejak yang cocok | (1) Klip anak melompati "sungai" dengan tolakan satu kaki → jejak **1 → 2**. (2) Klip loncat katak → jejak **2 → 2**. (3) Klip loncat ke dalam simpai → **2 → 2**. (4) (kelas 2) Klip lompat ke depan dengan awalan lari → **1 → 2**. |
| **GM5** | **Gerak yang Cocok** | K4 – C3 (menerapkan) | Gambar situasi sehari-hari → 3 ikon gerak → sentuh; lalu kelas **memperagakan** gerak itu di tempat 5 dtk | (1) Genangan air kecil di jalan → **melompat**. (2) Lorong perpustakaan yang tenang → **berjalan**. (3) Lomba lari di halaman → **berlari**. (4) Bermain "katak meloncat dari daun ke daun" → **meloncat**. |
| (pendukung) | **Tubuhku Bekerja** | K5 – C1 | Gambar tokoh, bagian tubuh disebut → sentuh | "Sentuh bagian tubuh yang menolak saat meloncat" → **kaki/lutut**; "yang berayun saat berlari" → **lengan**. |

**Pembagian per pertemuan:** P1: GM1, GM2 · P2: GM4, GM3 · P3: GM5, GM2 · P4: GM4, GM5 · P5: GM3, GM2 · P6: kuis gambar akhir (versi cetak, individual) + GM1 cepat.

**Kuis gambar akhir (P6, individual, untuk data tesis — opsional):** 8 butir, setiap butir 3 gambar, guru membacakan soal, siswa **melingkari** gambar di lembar cetak. Sebaran: K1 (2 butir), K2 (2), K3 (1, menomori 3 gambar), K4 (2), K5 (1).

---

## 10. Rencana Asesmen

### 10.1 Prinsip

1. **Selaras** (*constructive alignment*; Biggs & Tang, 2011): yang dinilai = yang dilatih = yang ditulis di tujuan.
2. **Cepat diisi**: guru menilai sambil mengawasi pos → maksimal 2–3 sentuhan per siswa.
3. **Berbasis kriteria proses gerak** seperti pada TGMD-3 (Ulrich, 2019), tetapi **disederhanakan** menjadi 3 kriteria per gerak. Kriteria di bawah adalah **adaptasi, bukan kutipan TGMD-3** **[perlu verifikasi: cocokkan dengan manual TGMD-3 dan uji oleh validator ahli materi]**.
4. Format akhir tetap **rubrik 4 level** karena guru terbiasa memakai rubrik (analisis 9.1).

### 10.2 Rubrik keterampilan gerak lokomotor

**Cara menilai:** siswa melakukan gerak **2 kali percobaan** di Pos Amatan. Untuk setiap kriteria, guru mencentang **"tampak"** bila kriteria terlihat pada percobaan terbaik (dan konsisten bila di kedua percobaan). Jumlah kriteria tampak → predikat.

**Kriteria per gerak (3 kriteria):**

| Gerak | Kriteria 1 | Kriteria 2 | Kriteria 3 |
|---|---|---|---|
| **Berjalan** | Badan tegak, pandangan ke depan | Lengan berayun berlawanan dengan kaki | Tumit menapak lalu ujung kaki; langkah lurus dan stabil |
| **Berlari** | Lengan menekuk dan berayun berlawanan dengan kaki | Ada saat kedua kaki melayang | Menapak dengan bagian depan/tengah telapak; kaki belakang menekuk ke arah pantat |
| **Melompat** (tolakan 1 kaki) | Menolak dengan satu kaki (dengan atau tanpa awalan) | Lengan mengayun ke depan-atas saat menolak | Mendarat dengan dua kaki, lutut menekuk, tidak jatuh |
| **Meloncat** (tolakan 2 kaki) | Persiapan: lutut menekuk, lengan ke belakang | Lengan mengayun kuat ke depan-atas, kedua kaki menolak bersamaan | Mendarat dua kaki bersamaan, lutut menekuk, seimbang |
| **Kombinasi** (jalan–lari–lompat–loncat) | Urutan gerak benar sesuai kartu | Peralihan antargerak lancar tanpa berhenti lama | Tetap seimbang dan terkendali sampai akhir |

**Rubrik 4 level (berlaku untuk semua gerak):**

| Predikat | Skor | Deskripsi umum | Penanda cepat |
|---|---|---|---|
| **Sangat Baik** | 4 | Ketiga kriteria tampak **di kedua percobaan**; gerak lancar | 3 kriteria, konsisten |
| **Baik** | 3 | Ketiga kriteria tampak pada **salah satu** percobaan, atau 2 kriteria tampak konsisten | 3 kriteria sekali / 2 kriteria konsisten |
| **Cukup** | 2 | Satu atau dua kriteria tampak, belum konsisten | 1–2 kriteria |
| **Perlu Bimbingan** | 1 | Belum ada kriteria yang tampak, atau hanya bisa dengan dibantu/dicontohkan langsung | 0 kriteria / dibantu |

**Skor untuk tesis:** selain predikat, aplikasi menyimpan **skor mentah** (jumlah kriteria tampak per percobaan, 0–3 × 2 = 0–6 per gerak) agar bisa dianalisis pretest–posttest. Validitas isi rubrik dinilai validator ahli (mis. dengan indeks Aiken's V) dan reliabilitas antar-penilai dapat dicek dengan dua penilai pada sebagian siswa **[perlu verifikasi metode dengan dosen pembimbing]**.

**Target ketuntasan:** kelas 1 = minimal **Cukup** (skor 2) pada berjalan/berlari dan melompat/meloncat; kelas 2 = minimal **Baik** (skor 3). Sesuaikan dengan KKTP sekolah.

### 10.3 Asesmen sikap (sederhana)

Prinsip **"catat yang menonjol saja"**: semua siswa dianggap "Baik" secara bawaan; guru hanya menyentuh nama siswa bila ada perilaku yang **sangat menonjol** (positif atau perlu bimbingan). Ini realistis untuk 24–30 siswa.

| Kode | Indikator yang diamati | Sangat Baik (bintang) | Baik (bawaan) | Perlu Bimbingan |
|---|---|---|---|---|
| A1 | Merespons sinyal perhatian | Selalu cepat, mengajak teman ikut | Merespons dengan sedikit terlambat | Sering perlu diingatkan |
| A2 | Menunggu giliran & aturan keselamatan | Antre tertib, mengingatkan teman dengan sopan | Antre dengan 1 pengingat | Sering menyerobot/tidak aman |
| A3 | Kerja sama & menyemangati teman | Spontan menyemangati, membantu teman | Mau bekerja sama bila diminta | Menolak/mengganggu kerja tim |

Rekap sikap per siswa disusun otomatis di akhir modul: mayoritas catatan → predikat deskriptif untuk rapor (kalimat deskripsi otomatis yang bisa diedit guru).

### 10.4 Asesmen kognitif

| Bentuk | Kapan | Sifat | Pencatatan |
|---|---|---|---|
| Game sentuh GM1–GM5 | Setiap sesi materi | Formatif, per tim | Otomatis: % jawaban benar per tim per butir (untuk melihat butir/konsep yang sulit) |
| Jempol refleksi | Akhir setiap sesi | Formatif, kelas | Opsional: guru sentuh hitungan cepat |
| Kuis gambar akhir 8 butir | Pertemuan 6 | Sumatif, individual (dibacakan, siswa melingkari) | Guru memasukkan skor 0–8 per siswa di G-03 |

### 10.5 Pencatatan di HP guru (layar L-05 Penilaian Cepat)

Alur (sekali penilaian ±10–15 detik per siswa):

1. Buka **L-05** → aplikasi sudah memilih **gerak Pos Amatan** pertemuan ini (mis. Berlari).
2. Layar menampilkan **tim yang sedang di Pos Amatan** (sinkron dengan timer rotasi) → 5–6 kartu nama besar.
3. Sentuh nama siswa → muncul **3 tombol kriteria besar** (K1, K2, K3 dengan ikon) dan tombol **Percobaan 1 / 2**.
4. Sentuh kriteria yang tampak → predikat terhitung otomatis dan tampil berwarna + teks (Sangat Baik/Baik/Cukup/Perlu Bimbingan).
5. **Mode Super Cepat** (pilihan): langsung sentuh predikat 1–4 tanpa kriteria (untuk penilaian harian; untuk data tesis gunakan mode kriteria).
6. Tombol **"Tidak hadir"** dan **"Nilai nanti"** (siswa dinilai ulang di pertemuan berikutnya).
7. Data tersimpan di perangkat (bekerja offline), lalu di **G-03** bisa diekspor CSV/PDF.

**Privasi:** data siswa hanya tersimpan di perangkat guru; tidak dikirim ke server kecuali guru mengekspor sendiri. Untuk tesis, gunakan kode siswa (mis. S01–S30) bila data akan dibagikan.

### 10.6 Tabel constructive alignment

| Kode tujuan | Ranah / level | Aktivitas pembelajaran (sesi materi) | Aktivitas pembelajaran (sesi praktik) | Asesmen | Instrumen |
|---|---|---|---|---|---|
| K1 | C1 | Video demo, kartu langkah, GM1 Tebak Gerak | Kartu pos bergambar dengan nama gerak | GM1 (formatif); kuis gambar butir 1–2 (sumatif) | Data game; lembar kuis gambar |
| K2 | C2 | GM2 Benar atau Ups, GM4 Pasangkan Jejak | Teman memberi jempol untuk pendaratan dua kaki | GM2, GM4; kuis gambar butir 3–4 | Data game; lembar kuis gambar |
| K3 | C2 | GM3 Susun Langkah | Mengikuti urutan kartu pos | GM3; kuis gambar butir 5 | Data game; lembar kuis gambar |
| K4 | C3 | GM5 Gerak yang Cocok | Permainan penutup berbasis situasi ("sungai", "batu") | GM5; kuis gambar butir 6–7 | Data game; lembar kuis gambar |
| K5 | C1 | Tubuhku Bekerja | Pendinginan sambil menyebut bagian tubuh | Game Tubuhku Bekerja; kuis gambar butir 8 | Data game; lembar kuis gambar |
| P1 | Psikomotor P1 Imitasi | Tiru di tempat (jalan, lari) | Pos 1–5 P1, P3 | Rubrik berjalan & berlari | Rubrik L-05 |
| P2 | Psikomotor P1 Imitasi | Tiru di tempat (loncat kecil) | Pos P2, P4 | Rubrik melompat & meloncat | Rubrik L-05 |
| P3 | Psikomotor P2 Manipulasi | Video variasi, pilih level | Pos variasi P3–P4 (tanpa contoh langsung, dengan kartu) | Rubrik + catatan level yang dicapai | Rubrik L-05 |
| P4 | Psikomotor P3 Presisi | Video rangkaian, GM3 kombinasi | Sirkuit kombinasi P5–P6 | Rubrik kombinasi | Rubrik L-05 |
| A1 | Afektif A1 | Sinyal perhatian, aturan bergambar, poin tim | Sinyal lapangan | Catatan sikap menonjol | L-06 |
| A2 | Afektif A2 | Aturan bergambar, aman di lapangan | Rotasi pos, Kapten Pos | Catatan sikap menonjol | L-06 |
| A3 | Afektif A2–A3 | Diskusi tim dalam game | Permainan beregu, menyemangati teman | Catatan sikap menonjol; refleksi "siapa yang membantu teman" | L-06 |

### 10.7 Kisi-kisi asesmen

| Ranah | Kode | Indikator | Teknik | Bentuk instrumen | Butir / kriteria | Waktu |
|---|---|---|---|---|---|---|
| Kognitif | K1 | Menunjuk nama gerak dari gambar | Tes | Kuis gambar pilihan (dibacakan) | Butir 1–2 | P6 |
| Kognitif | K2 | Membedakan melompat vs meloncat; benar vs kurang tepat | Tes | Kuis gambar pilihan | Butir 3–4 | P6 |
| Kognitif | K3 | Mengurutkan 3 langkah gerak | Tes | Menomori gambar | Butir 5 | P6 |
| Kognitif | K4 | Memilih gerak untuk situasi | Tes | Kuis gambar pilihan | Butir 6–7 | P6 |
| Kognitif | K5 | Menunjuk anggota tubuh yang bekerja | Tes | Kuis gambar pilihan | Butir 8 | P6 |
| Psikomotor | P1 | Berjalan, berlari sesuai kriteria | Unjuk kerja | Rubrik 3 kriteria × 2 percobaan | Kriteria berjalan 1–3, berlari 1–3 | P1 (awal), P3, P6 (akhir) |
| Psikomotor | P2 | Melompat, meloncat sesuai kriteria | Unjuk kerja | Rubrik 3 kriteria × 2 percobaan | Kriteria melompat 1–3, meloncat 1–3 | P2 (awal), P4, P6 (akhir) |
| Psikomotor | P3 | Variasi gerak sesuai kartu pada level pilihan | Unjuk kerja | Rubrik + level tercapai | Kriteria gerak terkait + level 1/2/3 | P3–P4 |
| Psikomotor | P4 | Rangkaian kombinasi | Unjuk kerja | Rubrik kombinasi 3 kriteria | Kriteria kombinasi 1–3 | P5 (formatif), P6 (sumatif) |
| Afektif | A1–A3 | Merespons sinyal, antre & aman, kerja sama | Observasi | Catatan sikap menonjol (3 indikator × 3 level) | A1, A2, A3 | Setiap pertemuan |

---

## 11. Kebutuhan Aset Produksi (untuk tahap Development)

Kode aset dipakai di template modul. Prioritas: **W** = wajib untuk prototipe P1–P2 (uji awal), **L** = lengkap modul.

### 11.1 Video

| Kode | Isi | Durasi | Sudut/format | Prioritas | Catatan |
|---|---|---|---|---|---|
| V-01 | Berjalan (demonstrasi benar) | 30–45 dtk | Samping + depan, termasuk 0,5× | W | Subtitle; panah penyorot lengan/tumit |
| V-02 | Berlari | 30–45 dtk | Samping + depan, 0,5× dengan sorot "kaki terbang" | W | — |
| V-03 | Melompat (tolakan 1 kaki) | 30–45 dtk | Samping, 0,5× | W | Melewati tali "sungai" |
| V-04 | Meloncat (tolakan 2 kaki) | 30–45 dtk | Samping + depan, 0,5× | W | Ke dalam simpai |
| V-05 | Variasi berjalan & berlari (arah, kecepatan, lintasan) | 45–60 dtk | Atas/samping | L | Dapat dipecah per variasi |
| V-06 | Variasi melompat & meloncat (samping, rintangan, sasaran) | 45–60 dtk | Samping | L | — |
| V-07 | Rangkaian kombinasi sirkuit | 45–60 dtk | Samping lebar | L | — |
| V-08 | Jeda gerak "Ikuti Tokoh" (3 versi) | 60–90 dtk | Animasi tokoh | W (1 versi) | Musik orisinal/bebas royalti |
| V-09 | Pemanasan & pendinginan (untuk dipelajari guru, bukan diputar di lapangan) | 2–3 mnt | Video guru | L | — |
| V-10 | Contoh level ★/★★/★★★ per pos (klip pendek) | 5 dtk × ±25 | Klip | W untuk P1–P2 | Bisa diambil dari video rekaman yang sama |
| V-11 | Siluet gerak untuk GM1 | 5 dtk × 6 | Siluet hitam | W | Dapat dibuat dari V-01–V-04 |
| V-12 | Animasi tokoh: peragaan benar dan "ups" untuk GM2 | 5–8 dtk × 8–10 | Animasi | W | Kesalahan diperankan tokoh, **bukan anak** |
| V-13 | Panduan membuat alat modifikasi (kun botol, rintangan kardus, simpai selang, tangga kapur, kantong biji) | 60–90 dtk × 5 | Tangan + bahan | L | Termasuk poin keamanan |

**Catatan model video:** bila memakai anak sebagai model, perlu **izin tertulis orang tua dan sekolah** (analisis 7, etika). Alternatif: guru/orang dewasa sebagai model untuk prototipe, atau animasi. Keputusan pemilik (bagian 12).

### 11.2 Gambar/grafis

| Kode | Isi | Jumlah perkiraan | Prioritas |
|---|---|---|---|
| G-TK | Tokoh pemandu: pose (salam, menunjuk, senang, bingung, berjalan, berlari, melompat, meloncat, istirahat, berpikir) + lampu/ekspresi | 10–12 pose | W |
| G-KL | Kartu langkah: 4 gerak × 3 langkah (+ variasi & kombinasi) | 12 (W) + ±12 (L) | W |
| G-ATR | Ikon aturan kelas (4) + ikon keselamatan lapangan (3) | 7 | W |
| G-TIM | Ikon tim (5) + bintang poin | 6 | W |
| G-MIS | Peta misi + 6 kepingan (terkunci/terbuka) | 1 peta + 12 | W |
| G-POS | Denah lapangan + ikon pos + panah rotasi (template yang bisa diisi) | 1 template + 25 ikon pos | W |
| G-LVL | Ikon level ★/★★/★★★ | 3 | W |
| G-JJK | Jejak kaki 1→2 dan 2→2 | 2 | W |
| G-SIT | Gambar situasi untuk GM5 (genangan, perpustakaan, lomba lari, daun/katak, dll.) | 6–8 | L |
| G-TBH | Tokoh dengan bagian tubuh dapat disorot (kaki, lutut, lengan) | 1 set | W |
| G-UI | Tombol, bilah guru, ikon online/offline | 1 set | W |

Semua gambar perlu **teks alternatif** dan diuji kontras.

### 11.3 Audio

| Kode | Isi | Jumlah perkiraan | Prioritas | Catatan |
|---|---|---|---|---|
| A-SIN | Bunyi sinyal perhatian khas (3 nada) | 1 (+1 variasi) | W | Orisinal |
| A-NAR | Narasi tokoh dan narator (salam, aturan, misi, kartu langkah, game, briefing, penutup) | ±60–80 klip per modul (≤ 15 dtk) | W untuk P1–P2 | Rekam suara manusia atau TTS; **penggunaan ElevenLabs butuh persetujuan pemilik** (kredit) |
| A-SFX | "Ting" benar, "hampir" lembut, poin, kepingan masuk, timer habis, rotasi "tet-tet" | 8–10 | W | Bebas royalti/lisensi jelas |
| A-MUS | Musik jeda gerak, berbaris, latar ringan | 3 | W | Orisinal atau bebas royalti; hindari lagu populer berhak cipta |

### 11.4 Bahan cetak (PDF dari G-05)

| Kode | Isi | Ukuran | Jumlah per modul |
|---|---|---|---|
| C-POS | Kartu pos: gambar gerak + 3 level bergambar + 1 kata kunci + ikon keselamatan | A4 (dilaminasi/plastik) | ±25 (5 pos × 5 pertemuan, P6 permainan) |
| C-ATR | Poster aturan kelas & lapangan | A3 | 2 |
| C-MIS | Poster peta misi (untuk ditempel di kelas, diberi stiker kepingan tiap minggu) | A3 | 1 |
| C-RUB | Rubrik cetak cadangan (per kelas, daftar nama × kriteria) | A4 | 5 (per gerak + kombinasi) |
| C-KUI | Lembar kuis gambar akhir | A4 | 1 desain |
| C-ALT | Panduan alat modifikasi + ceklis keamanan | A4 | 5–8 |
| C-RPP | Ringkasan rencana pertemuan untuk guru (modul ajar ringkas) | A4 | 6 |

---

## 12. Keputusan yang Perlu Dipilih Pemilik

| No | Keputusan | Pilihan | Rekomendasi perancang |
|---|---|---|---|
| 1 | **Tokoh pemandu** | A. Movira (robot kecil yang diajari) · B. Gesit (belalang Kebun Sekolah) · C. Nara & Bayu (dua anak penjelajah) | **A (Movira)** untuk Fase A; C bila ingin satu tokoh untuk kelas 1–6 |
| 2 | Jumlah pertemuan modul | 6 pertemuan penuh · 4–5 pertemuan ringkas | **6** untuk kelas uji coba tesis; ringkas untuk pemakaian biasa kelas 2 |
| 3 | Nama level di kartu dan layar | ★/★★/★★★ (bintang) · nama binatang (Semut/Kelinci/Kanguru) · Level 1/2/3 | **Bintang** — netral, tanpa label "lemah", mudah dipahami |
| 4 | Model di video demonstrasi | Anak (perlu izin orang tua) · guru/orang dewasa · animasi | Prototipe: **guru/orang dewasa + animasi tokoh**; versi final: anak bila izin lengkap |
| 5 | Suara narasi | Rekam suara manusia (pemilik/rekan) · TTS/AI (mis. ElevenLabs, memakai kredit) | Rekam suara manusia untuk prototipe; AI hanya dengan persetujuan dan ditandai |
| 6 | Definisi melompat vs meloncat | Definisi kerja di bagian 1.4 · definisi buku teks sekolah | Cocokkan dengan **buku/ATP sekolah** lalu kunci |
| 7 | Nama 5 tim | Matahari, Daun, Ombak, Bunga, Batu · usulan lain | Bebas; wajib tetap ada ikon + nomor |
| 8 | Nama kerja aplikasi | "PJOK Gerak Ceria" (nama kerja) · usulan pemilik | Pemilik memilih; cek agar tidak sama dengan merek yang ada |
| 9 | Prioritas prototipe | P1–P2 lengkap dulu (uji awal) · seluruh modul sekaligus | **P1–P2 dulu** agar bisa diuji coba perorangan/kelompok kecil lebih cepat |
| 10 | Mode Super Cepat (nilai langsung predikat) | Aktif · tidak | Aktif untuk pemakaian harian, **tidak** untuk data tesis |

Hal yang masih **[perlu verifikasi]** sebelum tahap Development: teks resmi CP Fase A (046/H/KR/2025), definisi melompat/meloncat di buku sekolah, kesesuaian kriteria rubrik dengan TGMD-3, tinggi pemasangan TV sentuh, dan metode validasi/reliabilitas instrumen bersama dosen.

---

## Daftar Rujukan (APA 7)

Rujukan di bawah diketahui ada; detail yang ditandai perlu dicek oleh agent `peneliti-akademik` sebelum masuk tesis.

- Anderson, L. W., & Krathwohl, D. R. (Eds.). (2001). *A taxonomy for learning, teaching, and assessing: A revision of Bloom's taxonomy of educational objectives*. Longman.
- Bandura, A. (1977). *Social learning theory*. Prentice Hall.
- Biggs, J., & Tang, C. (2011). *Teaching for quality learning at university* (4th ed.). Open University Press/McGraw-Hill.
- Chase, C. C., Chin, D. B., Oppezzo, M. A., & Schwartz, D. L. (2009). Teachable agents and the protégé effect: Increasing the effort towards learning. *Journal of Science Education and Technology, 18*(4), 334–352.
- Dave, R. H. (1970). Psychomotor levels. In R. J. Armstrong (Ed.), *Developing and writing behavioral objectives* (pp. 20–21). Educational Innovators Press. **[perlu verifikasi detail]**
- Deci, E. L., Koestner, R., & Ryan, R. M. (1999). A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation. *Psychological Bulletin, 125*(6), 627–668.
- Gagné, R. M., Wager, W. W., Golas, K. C., & Keller, J. M. (2005). *Principles of instructional design* (5th ed.). Thomson/Wadsworth.
- Goodway, J. D., Ozmun, J. C., & Gallahue, D. L. (2019). *Understanding motor development: Infants, children, adolescents, adults* (8th ed.). Jones & Bartlett Learning.
- Keller, J. M. (2010). *Motivational design for learning and performance: The ARCS model approach*. Springer.
- Krathwohl, D. R., Bloom, B. S., & Masia, B. B. (1964). *Taxonomy of educational objectives: The classification of educational goals. Handbook II: Affective domain*. David McKay.
- Logan, S. W., Robinson, L. E., Wilson, A. E., & Lucas, W. A. (2012). Getting the fundamentals of movement: A meta-analysis of the effectiveness of motor skill interventions in children. *Child: Care, Health and Development, 38*(3), 305–315.
- Mahar, M. T., Murphy, S. K., Rowe, D. A., Golden, J., Shields, A. T., & Raedeke, T. D. (2006). Effects of a classroom-based program on physical activity and on-task behavior. *Medicine & Science in Sports & Exercise, 38*(12), 2086–2094.
- Mayer, R. E. (2021). *Multimedia learning* (3rd ed.). Cambridge University Press.
- Merrill, M. D. (2002). First principles of instruction. *Educational Technology Research and Development, 50*(3), 43–59.
- Mosston, M., & Ashworth, S. (2008). *Teaching physical education* (1st online ed.). Spectrum Institute for Teaching and Learning.
- Simpson, E. J. (1972). *The classification of educational objectives in the psychomotor domain* (The psychomotor domain, Vol. 3). Gryphon House. **[perlu verifikasi detail]**
- Smaldino, S. E., Lowther, D. L., Mims, C., & Russell, J. D. (2019). *Instructional technology and media for learning* (12th ed.). Pearson.
- Tomlinson, C. A. (2014). *The differentiated classroom: Responding to the needs of all learners* (2nd ed.). ASCD.
- Ulrich, D. A. (2019). *Test of gross motor development* (3rd ed.). Pro-Ed.
- Vygotsky, L. S. (1978). *Mind in society: The development of higher psychological processes*. Harvard University Press.

**Dokumen kebijakan [perlu verifikasi]:** Badan Standar, Kurikulum, dan Asesmen Pendidikan. (2025). *Keputusan Kepala BSKAP Nomor 046/H/KR/2025 tentang Capaian Pembelajaran pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah*. Kementerian Pendidikan Dasar dan Menengah.

---

## 13. Keputusan Pemilik (27 November 2026)
| No | Keputusan | Pilihan pemilik |
|---|---|---|
| 1 | Tokoh pemandu | **A. Movira** (semula Lumo; robot kecil dari barang bekas) |
| 4 | Model di video demonstrasi | **Gabungan:** guru/dewasa untuk video demonstrasi gerak (akurat, tanpa izin orang tua); **animasi Movira** untuk pembuka, cerita, dan contoh gerak "salah" |
| 5 | Suara narasi | **ElevenLabs (AI)** — setiap generate memakai kredit dan wajib minta izin pemilik dulu; tandai sebagai suara AI |
| 9 | Prioritas prototipe | **Pertemuan 1–2 dulu** |
| 2 | Jumlah pertemuan | Mengikuti rekomendasi: 6 pertemuan (belum dikonfirmasi eksplisit) |
| 6 | Definisi melompat vs meloncat | **Dikonfirmasi pemilik** sesuai buku/ATP sekolah: melompat = tolakan 1 kaki, meloncat = tolakan 2 kaki |
| — | Instruksi kanan/kiri (efek cermin) | Diserahkan ke tim: hindari kata kanan/kiri dalam instruksi siswa; pakai penanda visual (pita berwarna di satu kaki/tangan model) dan sudut samping sebagai acuan utama. Pemilik meminta **draf daftar hal yang harus ia siapkan/buat** |
| — | Gaya visual | **Gaya A: kartun vektor datar** untuk Movira dan aplikasi; **ikon jempol bergaya 3D** (tetap di dalam lingkaran latar) |
| — | Layar P2-S10 (tiru melompat di tempat) | **Tanpa klip video**: animasi Movira (ANI-21) lalu guru memperagakan langsung di kelas |
| — | Versi rekaman video | **Lengkap: 45 klip, ±4 jam dalam 2 sesi** (pemilik: tidak terburu-buru, utamakan kualitas) |
| — | Suara | **Movira**: ElevenLabs "Tio" (laki-laki) + **efek robot R2 (sedang)** diproses ffmpeg; **Narator**: ElevenLabs "Mawar" (perempuan). Suara siswa/siswi (teman sekelas virtual): belum diputuskan. Catatan: R2 dipilih (28-11-2026) menggantikan R3; cek kejelasan kata saat uji coba dengan siswa kelas 1 |
| — | **Nama tokoh (28-11-2026)** | Tokoh "Lumo" **diganti menjadi Movira** (nama lengkap; makna: MOVement + Intelligence + RAga), **panggilan "Movir"**; tokoh **laki-laki**. "Pulau Gerak" tetap. Teks yang diucapkan/dibaca siswa memakai "Movir"; deskripsi dan dokumen perencanaan memakai "Movira". ID baris dan kode ANI-xx tidak diubah. Nama aplikasi belum diputuskan (tetap nama sementara). Naskah: `03-materi/2026-11-28_naskah-narasi-movira-p1-p2_v2.md` |
| — | Wujud Movira (28-11-2026) | **Konsep B "Movir Ramping", warna B1 "Oranye Semangat"**: robot putih ramping, aksen oranye terang (#ff7a1a), ikat kepala kuning (#ffc928), kepala helm dengan layar biru tua dan mata biru muda menyala, peluit di dada, sendi bulat oranye, sepatu oranye; pita merah bergaris putih di pergelangan tangan & kaki kiri. Menggantikan desain kaleng biskuit. Referensi: 04-visual/konsep-movir/konsep-movir.html |
| — | Kalimat perkenalan & uji suara (28-11-2026) | P1-S02-L02 "Namaku Movira. Panggil aku Movir! Aku robot kecil dari Pulau Gerak." **disetujui**. Hasil uji 4 kalimat beranotasi (Tio + R2, Mawar) dinilai **sudah pas**. |
| 8 | Nama aplikasi | Tetap nama sementara **"PJOK Gerak Ceria"**; bisa diganti kapan saja (nama disimpan di satu tempat konfigurasi aplikasi). |
| — | Aplikasi prototipe (28-11-2026) | Kartu Susun Langkah: **tidak perlu** versi khusus tanpa angka (aplikasi sudah menyembunyikan angka). Ganti nama tim di Menu Guru: **dibiarkan seperti sekarang** (suara Movira tetap menyebut nama tim bawaan); ditinjau lagi setelah uji coba. |
| — | Tiru di tempat dua sudut (29-11-2026) | Layar tiru di tempat (P1-S10, P1-S14, P2-S14): **tampak DEPAN besar (±70%, dicerminkan, untuk ditiru) + tampak SAMPING kecil di pojok kanan atas**; awal otomatis samping besar ±5 dtk lalu bertukar ke depan besar; **jendela kecil bisa disentuh untuk menukar (⇄ Tukar)**, keduanya tetap sinkron; label Depan/Samping; pilihan Menu Guru: Depan + samping / Depan saja / Samping saja. Diuji saat uji coba perorangan/kelompok kecil. |
| — | Detail aplikasi (29-11-2026) | Disetujui: (a) video depan **tidak dibalik** (cermin alami, guru menghadap anak; pita di kaki kiri guru tampil di sisi kanan layar); (b) layar tiru di tempat **tanpa** tombol Ulang/Lambat (cukup timer); (c) kalimat dialog Beranda "Pelajaran akan berhenti. Poin tim tetap tersimpan." Pemilik akan mencoba aplikasi layar demi layar lalu mengajukan revisi. |
| 3, 7, 10 | Nama level, definisi melompat/meloncat, nama tim, nama aplikasi, Mode Super Cepat | Belum diputuskan — memakai usulan sementara, bisa diubah kapan saja |

---

> ✅ **Butuh approval:** Desain instruksional modul Pola Gerak Dasar Lokomotor Fase A selesai — 12 tujuan ABCD (kognitif C1–C3, psikomotor Dave P1–P3, afektif A1–A3) dengan target berbeda untuk kelas 1 dan kelas 2; strategi Gagné (sesi materi) + demonstrasi–latihan dengan pos & rotasi dan 3 level bintang (sesi praktik) + gamifikasi ringan berbasis tim; peta 6 pertemuan (pengenalan → variasi → kombinasi) dengan jalur kelas 1/kelas 2; alur menit per menit sesi materi 35 menit dan praktik 70 menit (dengan Pos Amatan Guru); 3 opsi tokoh orisinal (rekomendasi: Movira); sitemap Mode Kelas, Mode Lapangan, Menu Guru, dan template modul yang dapat dipakai ulang; storyboard 24 scene pertemuan 1; 5 jenis game sentuh; rubrik 3 kriteria × 4 predikat, asesmen sikap "catat yang menonjol", tabel constructive alignment dan kisi-kisi; daftar aset produksi; serta 10 keputusan untuk pemilik (bagian 12). Bagian bertanda [perlu verifikasi] (teks CP resmi, definisi melompat/meloncat, kesesuaian dengan TGMD-3) perlu dicek sebelum Development — balas "lanjut", "revisi: ...", atau "stop".
