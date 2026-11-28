# Naskah Narasi & Dialog Movira — Pertemuan 1 dan 2 (Prototipe)

- **Sasaran:** Siswa SD Fase A, kelas 1 dan kelas 2 (usia 6–8 tahun, belum lancar membaca), 24–30 siswa per kelas. Dipakai di Mode Kelas (TV layar sentuh), sesi materi 35 menit.
- **Tahap:** 3. Pengembangan materi (ADDIE)
- **Versi:** v2 (v1 disetujui 27-11-2026, diarsipkan di `99-arsip/2026-11-27_naskah-narasi-lumo-p1-p2_v1.md`)
- **Status:** disetujui (28 November 2026; baris [BARU] P1-S02-L02 disetujui pemilik) (hanya perubahan nama tokoh + 1 baris [BARU]; isi lain sama dengan v1 yang disetujui)
- **Tanggal:** 28 November 2026
- **Catatan:** Nama tokoh diganti dari Lumo menjadi Movira (panggilan Movir), 28-11-2026. Aturan: kalimat yang diucapkan/dibaca siswa memakai **"Movir"**; deskripsi, label pembicara, dan catatan memakai **"Movira"**. Movira adalah tokoh laki-laki. ID baris (mis. `-L02`) tidak diubah; huruf **L** kini berarti baris Movira.
- **Dasar:** `02-desain/2026-11-27_desain-instruksional-lokomotor-fase-a_v1.md` (disetujui; bagian 4, 8, 9, 13)
- **Disusun oleh:** agent `penulis-materi` (dibuat dengan bantuan AI; perlu ditinjau pemilik)

> **Penting — suara AI.** Semua baris MOVIRA dan NARATOR akan diubah menjadi suara dengan ElevenLabs. **Setiap generate memakai kredit dan wajib izin pemilik dulu.** Dokumen ini hanya naskah; belum ada audio yang dibuat. Di aplikasi dan setiap publikasi, tandai: *"Suara Movira dan narator dibuat dengan AI (ElevenLabs)."*

---

## A. Cara membaca naskah

| Kolom | Arti |
|---|---|
| **ID** | `P<pertemuan>-S<scene>-<jenis><nomor>`. Jenis: **L** = Movira, **N** = Narator, **R** = respons siswa/guru (tidak direkam). Satu ID = satu file audio. |
| **Pembicara** | MOVIRA, NARATOR, atau SISWA/GURU (hanya penanda jeda, **tidak** dibuat suaranya). |
| **Teks** | Persis yang diucapkan **dan** yang tampil sebagai subtitle. Angka ditulis dengan huruf agar dibaca benar oleh mesin suara. |
| **Emosi/nada** | Arah suara untuk produser audio. |
| **Durasi** | Perkiraan dalam detik (tempo anak ±2 kata/detik + jeda). Maksimal 15 detik per ucapan. |
| **Catatan** | **[UPS]** = baris yang dipakai saat Movira memperagakan gerak "salah". **[PAKAI ULANG]** = audio sama dengan ID yang disebut; tidak perlu generate lagi (hemat kredit). **[CABANG]** = diputar hanya bila kondisi tertentu (benar/belum tepat). |

### A.1 Profil suara (untuk produser audio)

| Pembicara | Karakter suara | Tempo | Catatan |
|---|---|---|---|
| **MOVIRA** | Suara kecil, ceria, hangat, sedikit "robotik" tipis (efek robot R2 setelah generate). Laki-laki (suara ElevenLabs "Tio"). Tidak cempreng. | Pelan–sedang; ada jeda jelas di antara kalimat | Bunyi "Bip-bip!" diucapkan ringan dan pendek, bukan efek suara. |
| **NARATOR** | Suara dewasa, tenang, jelas, ramah (seperti guru yang sabar). | Pelan; jeda 1 detik di antara kalimat agar sinkron dengan video | Hanya muncul di video demonstrasi (V-01 s.d. V-04). |

### A.2 Kamus cara baca (untuk *pronunciation dictionary* ElevenLabs) (dikonfirmasi pemilik 28-11-2026)

| Kata di naskah | Cara baca | Catatan |
|---|---|---|
| Movir | **MO-vir** (o seperti "toko", i seperti "ikan"; tekanan ringan di suku pertama) | Nama panggilan yang diucapkan di semua dialog. Jangan dibaca "mu-VIR" atau "mov-ER" (gaya Inggris). (dikonfirmasi pemilik 28-11-2026) |
| Movira | **mo-VI-ra** | Nama lengkap; hanya muncul di P1-S02-L02 [BARU]. (dikonfirmasi pemilik 28-11-2026) |
| Bip-bip | **bip, bip** (pendek, naik) | Bukan dibaca "bip strip bip" |
| Ups | **ups** (seperti "upss", satu suku kata) | Jangan dibaca "U-P-S" |
| Hop | **hop** (pendek) | — |
| Sst | **ssst** (desis pelan) | — |
| tet-tet | **tet, tet** | Meniru bunyi timer rotasi |
| Horeee | **ho-REEE** (naik di akhir) | — |
| simpai | **sim-pai** | — |
| kantong biji | **kan-tong bi-ji** | — |
| melompat / meloncat | **me-LOM-pat / me-LON-cat** | Dua kata ini harus terdengar **jelas berbeda**; beri tekanan pada suku kedua. Cek hasil dengar. |
| Bu Guru / Pak Guru | **bu gu-ru / pak gu-ru** | Bila perlu, ganti dengan nama guru di versi sekolah. |

> **Catatan istilah (dikonfirmasi pemilik 27-11-2026).** Naskah memakai definisi dari desain bagian 1.4 yang sudah dicocokkan pemilik dengan buku/ATP sekolah: **melompat** = menolak dengan **satu kaki**, mendarat dua kaki (jejak 1 → 2); **meloncat** = menolak dengan **dua kaki**, mendarat dua kaki (jejak 2 → 2). Penanda **[DEF]** di kolom catatan tetap dipakai sebagai penanda teknis (baris yang bergantung pada definisi ini), bukan tanda perlu dicek.
>
> **Kanan/kiri tidak dipakai (keputusan pemilik 27-11-2026).** Siswa meniru video tampak depan seperti cermin, sehingga kata "kanan/kiri" membingungkan. Model guru di video memakai **pita berwarna** di pergelangan kaki dan pergelangan tangan **sisi yang sama**; naskah menyebut "kaki berpita" dan "tangan tanpa pita". **Sudut samping** menjadi acuan utama video.

---

## B. PERTEMUAN 1 — Berjalan & Berlari (mengikuti storyboard desain bagian 8)

### P1-S01 · K-SIN Sinyal Perhatian (0:30)
Visual: Movira muncul dari bawah layar, lambang petir di dada berkedip; angka 1 · 2 · 3 muncul. Diputar setelah bunyi A-SIN (3 nada naik).

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S01-L01 | MOVIRA | Satu, dua, tiga... mata ke layar! | Ceria, tegas tapi lembut; naik di "layar" | 4 | Dipakai ulang di setiap sinyal perhatian |
| P1-S01-R01 | SISWA | Satu, dua... siap! | — | (2) | Tidak direkam; beri jeda 2 dtk |
| P1-S01-L02 | MOVIRA | Wah, kalian siap! Bip-bip! | Senang, kagum | 3 | — |

### P1-S02 · K-SAL Salam Movira (1:00)
Visual: Movira melambai, latar pantai Pulau Gerak.

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S02-L01 | MOVIRA | Bip-bip! Halo, teman-teman! | Gembira, melambai | 3 | — |
| P1-S02-R01 | SISWA | Halo, Movir! | — | (2) | Tidak direkam |
| P1-S02-L02 | MOVIRA | Namaku Movira. Panggil aku Movir! Aku robot kecil dari Pulau Gerak. | Ramah, memperkenalkan diri; ceria di "Panggil aku Movir!" | 7 | **[BARU]** diubah dari v1 "Aku Lumo. Aku robot kecil dari Pulau Gerak." Satu-satunya kemunculan nama lengkap. Bila ditolak, pakai versi minimal: "Aku Movir. Aku robot kecil dari Pulau Gerak." (5 dtk) |
| P1-S02-L03 | MOVIRA | Aku belum pandai bergerak. Maukah kalian mengajariku? | Malu-malu, penuh harap | 5 | Inti peran terbalik: siswa jadi "guru" Movira |
| P1-S02-R02 | SISWA | Mau! | — | (2) | Tidak direkam |
| P1-S02-L04 | MOVIRA | Horeee! Terima kasih! | Sangat senang | 3 | — |

### P1-S03 · K-ATR Aturan Bergambar (1:30)
Visual: 4 ikon (mata, telinga, jari di bibir, anak berbaris). Tiap baris L02–L05 diputar saat ikonnya disentuh.

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S03-L01 | MOVIRA | Sebelum belajar, ini aturan kita. Sentuh gambarnya, ya. | Tenang, mengajak | 5 | — |
| P1-S03-L02 | MOVIRA | Mata melihat. Tunjuk matamu! | Jelas, ceria | 3 | Ikon mata |
| P1-S03-L03 | MOVIRA | Telinga mendengar. Pegang telingamu! | Jelas, ceria | 3 | Ikon telinga |
| P1-S03-L04 | MOVIRA | Mulut tenang saat teman bicara. Jari di bibir... sst! | Berbisik di akhir | 6 | Ikon jari di bibir |
| P1-S03-L05 | MOVIRA | Tunggu giliran. Tangan di pangkuan. | Tenang | 4 | Ikon anak berbaris |
| P1-S03-L06 | MOVIRA | Pintar! Kalian sudah siap belajar. | Bangga | 4 | — |

### P1-S04 · K-TIM Papan Tim (1:00)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S04-L01 | MOVIRA | Ini tim kalian. Ada Matahari, Daun, Ombak, Bunga, dan Batu. | Ceria, menyebut pelan satu per satu | 6 | Nama tim masih usulan (keputusan 7 belum final) |
| P1-S04-L02 | MOVIRA | Cari gambar timmu! Tim yang fokus dan saling membantu, dapat bintang! | Bersemangat | 7 | — |
| P1-S04-L03 | MOVIRA | Wah, ada tim yang duduk rapi. Dapat bintang! | Kagum | 5 | Diputar setelah guru memberi bintang (+ SFX "ting"). Dipakai ulang kapan saja |

### P1-S05 · K-MIS Misi 1 (1:30)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S05-L01 | MOVIRA | Lihat, ini Pulau Gerak, rumahku. | Rindu, lembut | 4 | — |
| P1-S05-L02 | MOVIRA | Mesinku butuh Kepingan Energi, supaya aku bisa pulang. | Sedikit sedih, berharap | 5 | — |
| P1-S05-L03 | MOVIRA | Hari ini kita cari dua kepingan: Kepingan Jalan dan Kepingan Lari! | Bersemangat | 7 | — |
| P1-S05-L04 | MOVIRA | Ini Kepingan Jalan. | Kagum | 3 | Saat kepingan jalan disentuh |
| P1-S05-L05 | MOVIRA | Ini Kepingan Lari. | Kagum | 3 | Saat kepingan lari disentuh |
| P1-S05-L06 | MOVIRA | Ayo kita kumpulkan bersama! | Mengajak, semangat | 3 | — |

### P1-S06 · K-JDA Jeda Gerak 1 (1:30)
Visual: video V-08 "Ikuti Movira" + musik + timer 1:30. Baris diputar sesuai penanda waktu di video.

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S06-L01 | MOVIRA | Ayo berdiri! Ikuti aku, ya! | Energik | 4 | 00:00 |
| P1-S06-L02 | MOVIRA | Tepuk tangan! Tepuk, tepuk, tepuk! | Berirama | 4 | ±00:05 |
| P1-S06-L03 | MOVIRA | Angkat lutut! Satu, dua, satu, dua! | Berirama | 4 | ±00:25 · direvisi: tanpa kanan/kiri |
| P1-S06-L04 | MOVIRA | Putar lengan! Putar, putar! | Berirama | 3 | ±00:45 |
| P1-S06-L05 | MOVIRA | Jinjit! Tinggi... tinggi sekali! | Naik, ceria | 3 | ±01:05 |
| P1-S06-L06 | MOVIRA | Hebat! Sekarang duduk lagi, pelan-pelan. | Melambat, menenangkan | 4 | ±01:22 |

### P1-S07 · Ingat-ingat (1:00)
Visual: gambar anak berjalan ke sekolah; anak berlari bermain kejar-kejaran.

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S07-L01 | MOVIRA | Coba ingat. Kapan kalian berjalan? | Penasaran | 4 | Guru menunjuk 2–3 siswa |
| P1-S07-L02 | MOVIRA | Kapan kalian berlari? | Penasaran | 3 | — |
| P1-S07-L03 | MOVIRA | Wah, kalian sering bergerak, ya! | Kagum | 4 | Setelah jawaban siswa |

### P1-S08 · K-VID Video Berjalan (1:00) — video guru (V-01)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S08-N01 | NARATOR | Ini berjalan. | Tenang, jelas | 2 | Saat judul "Berjalan" |
| P1-S08-N02 | NARATOR | Badan tegak. Mata melihat ke depan. | Tenang | 4 | Panah ke badan |
| P1-S08-N03 | NARATOR | Lengan berayun. Kaki berpita maju, tangan tanpa pita ikut maju. | Tenang, pelan | 6 | Sudut samping; panah ke pita kaki dan tangan · direvisi: penanda pita |
| P1-S08-N04 | NARATOR | Satu kaki selalu di tanah. | Tenang, tekanan pada "selalu" | 4 | Panah ke tumit/kaki |

### P1-S09 · K-KRT Kartu Langkah Berjalan (1:30)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S09-L01 | MOVIRA | Ada tiga langkah berjalan. Sentuh kartunya satu per satu! | Mengajak | 6 | — |
| P1-S09-L02 | MOVIRA | Satu: Tegak. Badan lurus, mata ke depan. | Jelas, tekanan pada "Tegak" | 5 | Kartu 1 |
| P1-S09-L03 | MOVIRA | Dua: Ayun. Kaki berpita maju, tangan tanpa pita yang maju. | Jelas, pelan | 6 | Kartu 2 · direvisi: tanpa kanan/kiri |
| P1-S09-L04 | MOVIRA | Tiga: Tapak. Tumit dulu, lalu ujung kaki. | Jelas | 5 | Kartu 3 |

### P1-S10 · K-TIR Tiru di Tempat: Berjalan (1:30)
Visual: video berjalan diulang; Movira di pojok mencoba, awalnya lengan kaku lalu benar. Kelas berjalan di tempat 2 × 20 detik.

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S10-L01 | MOVIRA | Ayo jalan di tempat! Aku ikut, ya. | Semangat | 5 | Timer 0:20 mulai |
| P1-S10-L02 | MOVIRA | Jalan, jalan... Eh? Kok badanku kaku begini? | Bingung, lucu | 5 | **[UPS]** Movira jalan dengan lengan kaku di samping badan |
| P1-S10-L03 | MOVIRA | Teman-teman, lenganku harus bagaimana? | Bertanya, sungguh-sungguh | 3 | **[UPS]** Beri jeda 3 dtk |
| P1-S10-R01 | SISWA | Berayun! | — | (3) | Tidak direkam |
| P1-S10-L04 | MOVIRA | Oh, berayun! Ayun, ayun... Bip! Movir juga bisa! | Lega, senang | 5 | Movira kini berjalan benar |
| P1-S10-L05 | MOVIRA | Sekali lagi! Badan tegak, lengan berayun! | Semangat | 4 | Putaran 2, timer 0:20 |
| P1-S10-L06 | MOVIRA | Berhenti! Bagus sekali. | Puas | 3 | — |

### P1-S11 · K-MIS Kepingan Jalan (0:30)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S11-L01 | MOVIRA | Kepingan Jalan terkumpul! Terima kasih, teman-teman! | Gembira | 4 | Setelah SFX "klik" |

### P1-S12 · K-VID Video Berlari (1:00) — video guru (V-02)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S12-N01 | NARATOR | Ini berlari. | Tenang, jelas | 2 | — |
| P1-S12-N02 | NARATOR | Berlari lebih cepat dari berjalan. | Tenang | 4 | — |
| P1-S12-N03 | NARATOR | Lihat! Ada saat kedua kaki terbang. | Sedikit takjub | 4 | Saat gerak lambat 0,5× dan lingkaran sorot |
| P1-S12-N04 | NARATOR | Lengan menekuk dan berayun. | Tenang | 3 | Panah ke lengan |

### P1-S13 · K-KRT Kartu Langkah Berlari (1:30)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S13-L01 | MOVIRA | Sekarang tiga langkah berlari. Siapa mau menyentuh? | Mengajak | 5 | — |
| P1-S13-L02 | MOVIRA | Satu: Tekuk. Tekuk lenganmu. | Jelas | 3 | Kartu 1 |
| P1-S13-L03 | MOVIRA | Dua: Ayun. Lengan berayun, maju dan mundur. | Jelas, berirama | 5 | Kartu 2 |
| P1-S13-L04 | MOVIRA | Tiga: Terbang. Sebentar saja, kedua kaki terbang! | Takjub | 5 | Kartu 3 |

### P1-S14 · K-TIR Tiru di Tempat: Berlari (1:30)
Kelas lari **di tempat** 2 × 20 detik dengan jeda "patung".

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S14-L01 | MOVIRA | Lari di tempat! Lengan tekuk... ayun, ayun, ayun! | Energik, berirama | 5 | Timer 0:20 |
| P1-S14-L02 | MOVIRA | Lebih cepat! Lari, lari, lari! | Energik | 4 | — |
| P1-S14-L03 | MOVIRA | Berhenti! Patung! | Tegas, lucu | 2 | — |
| P1-S14-L04 | MOVIRA | Kalian patung yang hebat! Sekali lagi... lari! | Kagum lalu semangat | 5 | Putaran 2 |
| P1-S14-L05 | MOVIRA | Patung! Lalu duduk pelan-pelan. | Menenangkan | 3 | — |

### P1-S15 · K-SIN Sinyal (reset) (0:30)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S15-L01 | MOVIRA | Satu, dua, tiga... mata ke layar! | — | 4 | **[PAKAI ULANG]** P1-S01-L01 |

### P1-S16 · Tubuhku Bekerja (2:00)
Visual: Movira besar; bagian tubuh menyala saat disentuh benar. Butir lengkap di bank soal (TB-1 s.d. TB-3).

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S16-L01 | MOVIRA | Waktu berlari, bagian tubuhku mana yang bekerja? Ayo, sentuh! | Penasaran | 6 | — |
| P1-S16-L02 | MOVIRA | Bagian mana yang melangkah dan terbang? | Bertanya | 4 | Butir TB-1 (kunci: kaki) |
| P1-S16-L03 | MOVIRA | Ya, kaki! Kakiku melangkah dan terbang. | Senang | 4 | [CABANG] benar TB-1 |
| P1-S16-L04 | MOVIRA | Bagian mana yang berayun? | Bertanya | 3 | Butir TB-2 (kunci: lengan) |
| P1-S16-L05 | MOVIRA | Betul, lengan! Lenganku berayun. | Senang | 3 | [CABANG] benar TB-2 |
| P1-S16-L06 | MOVIRA | Bagian mana yang menekuk saat kaki melangkah? | Bertanya | 5 | Butir TB-3 (kunci: lutut) |
| P1-S16-L07 | MOVIRA | Hebat, lutut! Lututku menekuk. | Senang | 3 | [CABANG] benar TB-3 |
| P1-S16-L08 | MOVIRA | Hampir! Coba lihat tubuhku lagi, ya. | Lembut, menyemangati | 4 | [CABANG] belum tepat (semua butir) |
| P1-S16-L09 | MOVIRA | Bergerak membuat tubuh kuat dan sehat! | Bangga, mantap | 4 | Penutup (manfaat bergerak, K5) |

### P1-S17 · K-GM1 Tebak Gerak (4:00)
Butir lengkap di bank soal (GM1-1 s.d. GM1-4). Baris panggilan tim (L03–L07) dipakai di semua game.

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S17-L01 | MOVIRA | Ayo main Tebak Gerak! Lihat bayangannya, lalu pilih gambarnya. | Bersemangat | 6 | — |
| P1-S17-L02 | MOVIRA | Gerak apa ini? Diskusi dulu dengan timmu! | Penasaran | 5 | Diputar tiap butir; timer 10 dtk |
| P1-S17-L03 | MOVIRA | Tim Matahari, giliranmu! | Ceria | 3 | Panggilan tim (dipakai ulang) |
| P1-S17-L04 | MOVIRA | Tim Daun, giliranmu! | Ceria | 3 | Panggilan tim |
| P1-S17-L05 | MOVIRA | Tim Ombak, giliranmu! | Ceria | 3 | Panggilan tim |
| P1-S17-L06 | MOVIRA | Tim Bunga, giliranmu! | Ceria | 3 | Panggilan tim |
| P1-S17-L07 | MOVIRA | Tim Batu, giliranmu! | Ceria | 3 | Panggilan tim |
| P1-S17-L08 | MOVIRA | Hebat! Itu berjalan. Satu kaki selalu di tanah. | Senang | 5 | [CABANG] benar GM1-1 |
| P1-S17-L09 | MOVIRA | Betul! Itu berlari. Ada kaki terbang! | Senang | 4 | [CABANG] benar GM1-2 |
| P1-S17-L10 | MOVIRA | Pintar! Itu berlari. Lengannya berayun cepat. | Senang | 4 | [CABANG] benar GM1-3 |
| P1-S17-L11 | MOVIRA | Ya! Itu berjalan. Pelan dan tegak. | Senang | 4 | [CABANG] benar GM1-4 |
| P1-S17-L12 | MOVIRA | Hampir! Lihat kakinya lagi, ya. | Lembut, menyemangati | 4 | [CABANG] belum tepat; klip diputar ulang |
| P1-S17-L13 | MOVIRA | Coba sekali lagi. Timmu pasti bisa! | Hangat | 4 | [CABANG] sebelum percobaan kedua |

### P1-S18 · K-GM2 Benar atau Ups! (4:00)
Movira memperagakan gerak (animasi V-12). Kelas menjawab dengan tubuh: **berdiri + tangan ke atas = Benar**, **jongkok = Ups**; lalu perwakilan tim menyentuh tombol. Butir lengkap di bank soal (GM2-1 s.d. GM2-4).

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S18-L01 | MOVIRA | Sekarang aku yang mencoba. Movir sudah benar, atau ups? | Lucu, menantang | 6 | — |
| P1-S18-L02 | MOVIRA | Kalau benar, berdiri dan angkat tangan. Kalau ups, jongkok. | Jelas, pelan | 6 | — |
| P1-S18-L03 | MOVIRA | Lihat, aku berlari! | Percaya diri | 3 | **[UPS]** GM2-1: lari dengan lengan lurus kaku |
| P1-S18-L04 | MOVIRA | Movir benar, atau ups? | Bertanya | 3 | Diputar setelah setiap peragaan |
| P1-S18-L05 | MOVIRA | Ups! Lenganku kaku. Lengan harus menekuk dan berayun. Terima kasih! | Malu lucu, lalu berterima kasih | 6 | **[UPS]** [CABANG] jawaban tepat GM2-1 |
| P1-S18-L06 | MOVIRA | Hmm, coba lihat lenganku lagi, ya. | Lembut | 4 | **[UPS]** [CABANG] belum tepat GM2-1; animasi diulang |
| P1-S18-L07 | MOVIRA | Aku berlari lagi! | Ceria | 3 | GM2-2: lari benar |
| P1-S18-L08 | MOVIRA | Benar! Lenganku menekuk dan berayun. Horeee! | Gembira | 4 | [CABANG] jawaban tepat GM2-2 |
| P1-S18-L09 | MOVIRA | Hmm, lihat lagi. Lenganku menekuk, kan? | Lembut, memberi petunjuk | 4 | [CABANG] belum tepat GM2-2 |
| P1-S18-L10 | MOVIRA | Sekarang aku berjalan! | Percaya diri | 3 | **[UPS]** GM2-3: kedua kaki naik bersamaan berulang-ulang |
| P1-S18-L11 | MOVIRA | Ups! Kedua kakiku naik bersama. Waktu berjalan, satu kaki selalu di tanah. | Malu lucu, lalu paham | 7 | **[UPS]** [CABANG] jawaban tepat GM2-3 |
| P1-S18-L12 | MOVIRA | Hmm, lihat kakiku. Ada yang tetap di tanah? | Lembut | 5 | **[UPS]** [CABANG] belum tepat GM2-3 |
| P1-S18-L13 | MOVIRA | Aku berjalan lagi! | Ceria | 3 | GM2-4: berjalan tegak, lengan berayun |
| P1-S18-L14 | MOVIRA | Benar! Badanku tegak, lenganku berayun. | Bangga | 4 | [CABANG] jawaban tepat GM2-4 |
| P1-S18-L15 | MOVIRA | Hmm, lihat lagi. Badanku tegak, kan? | Lembut | 4 | [CABANG] belum tepat GM2-4 |

### P1-S19 · K-MIS Kepingan Lari (0:30)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S19-L01 | MOVIRA | Aku bisa berlari! Kepingan Lari terkumpul! | Sangat gembira | 4 | Movira berlari keliling layar dengan benar |

### P1-S20 · K-POS Peta Pos (3:00)
Baris L02–L06 diputar saat guru menyentuh tiap pos (kartu pos besar muncul 10 dtk).

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S20-L01 | MOVIRA | Di lapangan ada lima pos. Lihat nomornya. | Menjelaskan, tenang | 5 | — |
| P1-S20-L02 | MOVIRA | Pos satu: Jembatan Sempit. Berjalan di jembatan. | Jelas | 5 | — |
| P1-S20-L03 | MOVIRA | Pos dua: Jalan Ular. Berjalan berkelok-kelok. | Jelas, sedikit lucu | 4 | — |
| P1-S20-L04 | MOVIRA | Pos tiga: Lari Kilat. Berlari secepat kilat! | Bersemangat | 5 | — |
| P1-S20-L05 | MOVIRA | Pos empat: Tangga Kapur. Satu kaki, satu kotak. | Jelas, berirama | 5 | — |
| P1-S20-L06 | MOVIRA | Pos lima: Pos Guru. Tunjukkan larimu pada Bu Guru atau Pak Guru. | Ramah | 7 | — |
| P1-S20-L07 | MOVIRA | Tim kalian mulai di pos yang ada gambar timnya. | Jelas | 6 | — |
| P1-S20-L08 | MOVIRA | Kalau ada bunyi tet-tet, pindah ke pos berikutnya. Ikuti panah! | Jelas, tekanan pada "panah" | 6 | Putar SFX rotasi setelah baris ini |

### P1-S21 · K-LVL Pilih Level (1:30)
Contoh: Pos 3 Lari Kilat (klip V-10).

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S21-L01 | MOVIRA | Setiap pos punya tiga pilihan bintang. | Menjelaskan | 4 | — |
| P1-S21-L02 | MOVIRA | Satu bintang: lari sepuluh meter. | Jelas | 4 | Klip ★ |
| P1-S21-L03 | MOVIRA | Dua bintang: lari lima belas meter. | Jelas | 4 | Klip ★★ |
| P1-S21-L04 | MOVIRA | Tiga bintang: lari, ambil kantong biji, lalu kembali. | Jelas, menantang | 5 | Klip ★★★ |
| P1-S21-L05 | MOVIRA | Mulai dari yang kamu bisa. Berhasil tiga kali? Naik bintang! | Menyemangati | 6 | Pesan inti diferensiasi |
| P1-S21-L06 | MOVIRA | Tunjukkan jarimu. Mau mulai dari bintang berapa? | Bertanya, hangat | 5 | Siswa menunjukkan 1/2/3 jari |

### P1-S22 · K-AMN Aman di Lapangan (1:00)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S22-L01 | MOVIRA | Supaya aman di lapangan, ingat tiga hal. | Serius tapi ramah | 5 | — |
| P1-S22-L02 | MOVIRA | Jaga jarak dengan teman. | Jelas | 3 | Ikon 1 |
| P1-S22-L03 | MOVIRA | Mata ke depan saat berlari. | Jelas | 4 | Ikon 2 |
| P1-S22-L04 | MOVIRA | Peluit berbunyi? Berhenti! Jadi patung! | Tegas, lucu di akhir | 4 | Ikon 3; siswa memperagakan patung |

### P1-S23 · K-TUP Penutup (1:30)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S23-L01 | MOVIRA | Hari ini kita belajar berjalan dan berlari. | Hangat | 5 | — |
| P1-S23-L02 | MOVIRA | Dua kepingan sudah terkumpul. Lihat, mesinku mulai menyala! | Bangga, takjub | 5 | — |
| P1-S23-L03 | MOVIRA | Di lapangan, ajari aku lagi, ya! | Berharap | 4 | — |
| P1-S23-L04 | MOVIRA | Tunjukkan jempolmu! Sudah paham, ke atas. Sedikit paham, ke samping. Belum paham, ke bawah. | Pelan, jelas, beri jeda di tiap pilihan | 8 | — |
| P1-S23-L05 | MOVIRA | Belum paham juga tidak apa-apa. Kita latihan lagi di lapangan! | Hangat, menenangkan | 6 | Menjaga rasa percaya diri |

### P1-S24 · K-TUP Transisi (0:30)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P1-S24-L01 | MOVIRA | Baris per tim... siap ke lapangan! | Semangat, berirama | 4 | Musik berbaris |
| P1-S24-L02 | MOVIRA | Sampai jumpa di lapangan! Bip-bip! | Ceria | 4 | — |

---

## C. PERTEMUAN 2 — Melompat & Meloncat

### C.1 Storyboard ringkas Pertemuan 2 (mengikuti pola Pertemuan 1)

Disusun penulis karena desain hanya memuat storyboard Pertemuan 1. Pola menit, jenis layar, dan durasi **sama** dengan P1 agar guru tidak perlu belajar alur baru. Perbedaan: scene 16 diganti **Jejak Kakiku** (K2), game memakai **GM4 Pasangkan Jejak** dan **GM3 Susun Langkah** sesuai pembagian desain bagian 9.

| No | Layar/Scene | Teks di layar | Visual | Inti narasi | Interaksi | Durasi |
|---|---|---|---|---|---|---|
| 1 | K-SIN Sinyal | **1 · 2 · 3** | Sama dengan P1 | Sinyal (pakai ulang) | Guru sentuh Sinyal | 0:30 |
| 2 | K-SAL Salam | **Halo!** | Movira melambai, lalu berjalan dan berlari benar (hasil "diajari" minggu lalu) | Movira ingat minggu lalu, minta diajari lagi | Siswa membalas salam | 1:00 |
| 3 | K-ATR Aturan | **Lihat · Dengar · Tenang · Antre** | 4 ikon; ikon **Antre** berdenyut | Ulang aturan; tekankan antre (A2) | Sentuh ikon, peragakan isyarat | 1:30 |
| 4 | K-TIM Papan Tim | **1 2 3 4 5** | Ikon tim, bintang kembali 0 | Tim sama dengan minggu lalu | Guru beri bintang tim paling rapi | 1:00 |
| 5 | K-MIS Misi 2 | **Misi 2** | Peta; 2 kepingan menyala, 2 berkedip (kaki melompat, kaki meloncat) | Cari Kepingan Lompat & Loncat; "mirip tapi beda" | Siswa sentuh 2 kepingan | 1:30 |
| 6 | K-JDA Jeda Gerak | Timer **1:30** | Video V-08 yang sama | Pakai ulang audio P1 | Siswa meniru | 1:30 |
| 7 | Ingat-ingat | **?** | Gambar genangan air di jalan; katak di daun teratai | "Bagaimana melewati genangan? Bagaimana katak bergerak?" | Guru menunjuk 2–3 siswa | 1:00 |
| 8 | K-VID Melompat (V-03) | **Melompat** | Guru melompati 2 tali "sungai", samping, lalu 0,5×; jejak 1 → 2 muncul di tanah | Narator: tolak satu kaki, ayun lengan, mendarat dua kaki | Ulang, Lambat, Sudut | 1:00 |
| 9 | K-KRT Melompat | **1 Satu Kaki · 2 Ayun · 3 Mendarat** | 3 kartu | Movira membacakan kartu | Siswa maju menyentuh | 1:30 |
| 10 | K-TIR Melompat | Timer **0:20** | Lompat kecil **di tempat**; Movira mendarat satu kaki lalu oleng (**UPS**), lalu benar | Movira bertanya "berapa kaki?" | Kelas melompat kecil di tempat 2 × 20 dtk | 1:30 |
| 11 | K-MIS Kepingan Lompat | **Lompat ✓** | Kepingan masuk ke dada Movira | Kepingan Lompat terkumpul | Guru beri bintang | 0:30 |
| 12 | K-VID Meloncat (V-04) | **Meloncat** | Guru meloncat ke dalam simpai, samping + depan, 0,5×; jejak 2 → 2 | Narator: lutut tekuk, dua kaki menolak, mendarat dua kaki | Ulang, Lambat, Sudut | 1:00 |
| 13 | K-KRT Meloncat | **1 Tekuk · 2 Dua Kaki · 3 Mendarat** | 3 kartu | Movira membacakan kartu | Siswa maju menyentuh | 1:30 |
| 14 | K-TIR Meloncat | Timer **0:20** | Loncat kecil **di tempat**; Movira ikut benar | Tekuk–ayun–loncat–patung | Kelas meloncat kecil di tempat 2 × 20 dtk | 1:30 |
| 15 | K-SIN reset | **1 · 2 · 3** | Sama | Pakai ulang | Siswa duduk | 0:30 |
| 16 | K-JJK Jejak Kakiku | (tanpa teks; ikon jejak) | Dua kartu jejak besar: **1 → 2** dan **2 → 2** | "Melompat mulai satu kaki, meloncat mulai dua kaki" | Perwakilan tim sentuh jejak yang disebut | 2:00 |
| 17 | K-GM4 Pasangkan Jejak (4 butir) | **1 → 2 · 2 → 2** (grafis jejak) | Klip gerak 5 dtk → seret ke jejak | Movira memandu, umpan balik per butir | Diskusi tim 10 dtk, perwakilan menyeret | 4:00 |
| 18 | K-GM3 Susun Langkah (4 butir) | **1 · 2 · 3** (kotak kosong) | 3 kartu langkah acak | Movira memandu | Perwakilan menyeret kartu | 4:00 |
| 19 | K-MIS Kepingan Loncat | **Loncat ✓** | Kepingan masuk; Movira meloncat ke simpai dengan benar | 4 kepingan terkumpul | — | 0:30 |
| 20 | K-POS Peta Pos | **1 2 3 4 5** | Denah: Lompat Sungai, Loncat Simpai, Loncat Katak, Lompat Kardus, Pos Guru | Nama tiap pos + aturan pindah | Guru sentuh tiap pos | 3:00 |
| 21 | K-LVL Pilih Level | **★ · ★★ · ★★★** | Klip Pos 1 Lompat Sungai: 30 / 45 / 60 cm | Sungai kecil, sedang, lebar | Siswa tunjuk 1/2/3 jari | 1:30 |
| 22 | K-AMN Aman | **Aman** | 3 ikon: satu per satu, mendarat lutut tekuk, peluit = berhenti | Aturan aman melompat | Siswa peragakan mendarat lutut tekuk | 1:00 |
| 23 | K-TUP Penutup | **4/6** | 4 kepingan menyala; papan poin; jempol | Ringkas: satu kaki vs dua kaki | Jempol refleksi | 1:30 |
| 24 | K-TUP Transisi | Timer **0:30** | Ikon barisan | Pakai ulang | Berbaris | 0:30 |
| | | | | | **Total** | **35:00** |

Catatan keselamatan: di ruangan, melompat dan meloncat **hanya lompatan kecil di tempat** (desain bagian 4, prinsip 2). Pastikan meja/kursi tidak di dekat siswa.

### C.2 Naskah Pertemuan 2

### P2-S01 · K-SIN Sinyal Perhatian (0:30)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S01-L01 | MOVIRA | Satu, dua, tiga... mata ke layar! | — | 4 | **[PAKAI ULANG]** P1-S01-L01 |
| P2-S01-R01 | SISWA | Satu, dua... siap! | — | (2) | Tidak direkam |
| P2-S01-L02 | MOVIRA | Wah, kalian siap! Bip-bip! | — | 3 | **[PAKAI ULANG]** P1-S01-L02 |

### P2-S02 · K-SAL Salam Movira (1:00)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S02-L01 | MOVIRA | Bip-bip! Halo lagi, teman-teman! | Gembira | 3 | — |
| P2-S02-R01 | SISWA | Halo, Movir! | — | (2) | Tidak direkam |
| P2-S02-L02 | MOVIRA | Minggu lalu, kalian mengajariku berjalan dan berlari. Lihat! | Bangga | 5 | Movira berjalan lalu berlari dengan benar |
| P2-S02-L03 | MOVIRA | Hari ini, ajari aku lagi, ya? | Penuh harap | 4 | — |
| P2-S02-R02 | SISWA | Mau! / Ya! | — | (2) | Tidak direkam |

### P2-S03 · K-ATR Aturan Bergambar (1:30)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S03-L01 | MOVIRA | Masih ingat aturan kita? Sentuh gambarnya! | Mengajak | 4 | — |
| P2-S03-L02 | MOVIRA | Mata melihat. Tunjuk matamu! | — | 3 | **[PAKAI ULANG]** P1-S03-L02 |
| P2-S03-L03 | MOVIRA | Telinga mendengar. Pegang telingamu! | — | 3 | **[PAKAI ULANG]** P1-S03-L03 |
| P2-S03-L04 | MOVIRA | Mulut tenang saat teman bicara. Jari di bibir... sst! | — | 6 | **[PAKAI ULANG]** P1-S03-L04 |
| P2-S03-L05 | MOVIRA | Tunggu giliran. Tangan di pangkuan. | — | 4 | **[PAKAI ULANG]** P1-S03-L05 |
| P2-S03-L06 | MOVIRA | Hari ini, menunggu giliran penting sekali. Satu per satu, ya! | Serius tapi hangat | 6 | Penekanan A2 |

### P2-S04 · K-TIM Papan Tim (1:00)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S04-L01 | MOVIRA | Tim kalian masih sama. Cari gambar timmu! | Ceria | 5 | — |
| P2-S04-L02 | MOVIRA | Tim yang fokus dan saling membantu, dapat bintang! | Bersemangat | 5 | — |
| P2-S04-L03 | MOVIRA | Wah, ada tim yang duduk rapi. Dapat bintang! | — | 5 | **[PAKAI ULANG]** P1-S04-L03 |

### P2-S05 · K-MIS Misi 2 (1:30)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S05-L01 | MOVIRA | Lihat! Dua kepingan sudah menyala. Terima kasih! | Bangga | 5 | — |
| P2-S05-L02 | MOVIRA | Hari ini kita cari dua lagi: Kepingan Lompat dan Kepingan Loncat! | Bersemangat | 7 | — |
| P2-S05-L03 | MOVIRA | Ini Kepingan Lompat. | Kagum | 3 | Saat disentuh |
| P2-S05-L04 | MOVIRA | Ini Kepingan Loncat. | Kagum | 3 | Saat disentuh |
| P2-S05-L05 | MOVIRA | Lompat dan loncat itu mirip. Tapi ada bedanya! Ayo kita cari tahu. | Berbisik penasaran, lalu semangat | 7 | Memancing rasa ingin tahu [DEF] |

### P2-S06 · K-JDA Jeda Gerak (1:30)
Memakai video V-08 yang sama (prototipe hanya 1 versi jeda gerak).

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S06-L01 | MOVIRA | Ayo berdiri! Ikuti aku, ya! | — | 4 | **[PAKAI ULANG]** P1-S06-L01 |
| P2-S06-L02 | MOVIRA | Tepuk tangan! Tepuk, tepuk, tepuk! | — | 4 | **[PAKAI ULANG]** P1-S06-L02 |
| P2-S06-L03 | MOVIRA | Angkat lutut! Satu, dua, satu, dua! | — | 4 | **[PAKAI ULANG]** P1-S06-L03 |
| P2-S06-L04 | MOVIRA | Putar lengan! Putar, putar! | — | 3 | **[PAKAI ULANG]** P1-S06-L04 |
| P2-S06-L05 | MOVIRA | Jinjit! Tinggi... tinggi sekali! | — | 3 | **[PAKAI ULANG]** P1-S06-L05 |
| P2-S06-L06 | MOVIRA | Hebat! Sekarang duduk lagi, pelan-pelan. | — | 4 | **[PAKAI ULANG]** P1-S06-L06 |

### P2-S07 · Ingat-ingat (1:00)
Visual: gambar genangan air kecil di jalan menuju sekolah; katak di atas daun teratai.

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S07-L01 | MOVIRA | Ada genangan air di jalan. Bagaimana supaya sepatumu tidak basah? | Penasaran | 6 | Guru menunjuk 2–3 siswa |
| P2-S07-L02 | MOVIRA | Pernah lihat katak? Bagaimana katak bergerak? | Penasaran, lucu | 4 | — |
| P2-S07-L03 | MOVIRA | Wah, kalian pintar menjawab! | Kagum | 3 | — |

### P2-S08 · K-VID Video Melompat (1:00) — video guru (V-03)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S08-N01 | NARATOR | Ini melompat. | Tenang, jelas | 2 | [DEF] |
| P2-S08-N02 | NARATOR | Satu kaki mendorong tanah. | Tenang, tekanan pada "satu" | 3 | [DEF] Panah ke kaki tumpu |
| P2-S08-N03 | NARATOR | Lengan mengayun ke depan dan ke atas. | Tenang | 5 | Panah ke lengan |
| P2-S08-N04 | NARATOR | Mendarat dengan dua kaki. Lutut menekuk. | Tenang | 4 | Dipakai ulang di P2-S12 |
| P2-S08-N05 | NARATOR | Lihat jejaknya: satu, lalu dua. | Tenang, tekanan pada angka | 4 | [DEF] Grafis jejak 1 → 2 muncul |

### P2-S09 · K-KRT Kartu Langkah Melompat (1:30)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S09-L01 | MOVIRA | Ada tiga langkah melompat. Sentuh kartunya! | Mengajak | 4 | — |
| P2-S09-L02 | MOVIRA | Satu: Satu Kaki. Satu kaki mendorong tanah. | Jelas, tekanan pada "satu" | 5 | Kartu 1 [DEF] |
| P2-S09-L03 | MOVIRA | Dua: Ayun. Lengan ayun ke depan, ke atas! | Jelas, naik | 5 | Kartu 2 |
| P2-S09-L04 | MOVIRA | Tiga: Mendarat. Dua kaki, lutut menekuk. | Jelas, mantap | 4 | Kartu 3 |

### P2-S10 · K-TIR Tiru di Tempat: Melompat (1:30)
Lompatan **kecil di tempat**: tolak satu kaki, mendarat dua kaki. Movira mencoba, mendarat satu kaki lalu oleng, kemudian benar.

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S10-L01 | MOVIRA | Ayo melompat kecil di tempat. Kecil saja, ya! | Semangat, hati-hati | 5 | Timer 0:20 |
| P2-S10-L02 | MOVIRA | Satu kaki... hop! Mendarat dua kaki. | Berirama | 4 | — |
| P2-S10-L03 | MOVIRA | Aku coba, ya! Hop... eh, eh, eh! | Percaya diri lalu goyang | 5 | **[UPS]** Movira mendarat satu kaki, oleng |
| P2-S10-L04 | MOVIRA | Ups! Aku mendarat dengan satu kaki. Jadi goyang. Harusnya berapa kaki? | Malu lucu, lalu bertanya | 7 | **[UPS]** Beri jeda 3 dtk |
| P2-S10-R01 | SISWA | Dua! | — | (3) | Tidak direkam |
| P2-S10-L05 | MOVIRA | Dua kaki! Hop... Bip! Aku tidak goyang lagi! | Lega, gembira | 5 | Movira kini benar |
| P2-S10-L06 | MOVIRA | Sekali lagi semua! Satu kaki... hop! Lutut menekuk! | Semangat | 5 | Putaran 2 |

### P2-S11 · K-MIS Kepingan Lompat (0:30)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S11-L01 | MOVIRA | Kepingan Lompat terkumpul! Terima kasih, teman-teman! | Gembira | 4 | — |

### P2-S12 · K-VID Video Meloncat (1:00) — video guru (V-04)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S12-N01 | NARATOR | Ini meloncat. | Tenang, jelas | 2 | [DEF] |
| P2-S12-N02 | NARATOR | Siap: lutut menekuk, lengan ke belakang. | Tenang | 4 | — |
| P2-S12-N03 | NARATOR | Kedua kaki mendorong tanah bersama-sama. | Tenang, tekanan pada "kedua" | 4 | [DEF] |
| P2-S12-N04 | NARATOR | Mendarat dengan dua kaki. Lutut menekuk. | — | 4 | **[PAKAI ULANG]** P2-S08-N04 |
| P2-S12-N05 | NARATOR | Lihat jejaknya: dua, lalu dua. | Tenang, tekanan pada angka | 4 | [DEF] Grafis jejak 2 → 2 |

### P2-S13 · K-KRT Kartu Langkah Meloncat (1:30)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S13-L01 | MOVIRA | Sekarang tiga langkah meloncat! | Mengajak | 3 | — |
| P2-S13-L02 | MOVIRA | Satu: Tekuk. Lutut menekuk, lengan ke belakang. | Jelas | 5 | Kartu 1 |
| P2-S13-L03 | MOVIRA | Dua: Dua Kaki. Ayun lengan, dua kaki mendorong bersama! | Jelas, naik | 6 | Kartu 2 [DEF] |
| P2-S13-L04 | MOVIRA | Tiga: Mendarat. Dua kaki, lutut menekuk. Diam seperti patung. | Mantap, lucu di akhir | 6 | Kartu 3 |

### P2-S14 · K-TIR Tiru di Tempat: Meloncat (1:30)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S14-L01 | MOVIRA | Loncat kecil di tempat. Pelan saja, ya! | Semangat, hati-hati | 5 | Timer 0:20 |
| P2-S14-L02 | MOVIRA | Tekuk... ayun... loncat! Mendarat! | Berirama | 4 | — |
| P2-S14-L03 | MOVIRA | Lagi! Tekuk... ayun... loncat! | Berirama | 3 | Diulang sesuai tempo |
| P2-S14-L04 | MOVIRA | Patung! Kalian mendarat dengan dua kaki. Hebat! | Kagum | 5 | Putaran 2 setelah ini |
| P2-S14-L05 | MOVIRA | Duduk pelan-pelan, ya. | Menenangkan | 3 | — |

### P2-S15 · K-SIN Sinyal (reset) (0:30)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S15-L01 | MOVIRA | Satu, dua, tiga... mata ke layar! | — | 4 | **[PAKAI ULANG]** P1-S01-L01 |

### P2-S16 · K-JJK Jejak Kakiku (2:00)
Butir lengkap di bank soal (JJ-1, JJ-2).

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S16-L01 | MOVIRA | Lihat jejak kaki ini! | Penasaran | 3 | — |
| P2-S16-L02 | MOVIRA | Satu kaki, lalu dua kaki. Ini jejak melompat. | Jelas, pelan | 5 | [DEF] Kartu jejak 1 → 2 menyala |
| P2-S16-L03 | MOVIRA | Dua kaki, lalu dua kaki. Ini jejak meloncat. | Jelas, pelan | 5 | [DEF] Kartu jejak 2 → 2 menyala |
| P2-S16-L04 | MOVIRA | Sentuh jejak melompat! | Menantang | 3 | Butir JJ-1 |
| P2-S16-L05 | MOVIRA | Ya! Melompat: satu, lalu dua. | Senang | 4 | [CABANG] benar JJ-1 [DEF] |
| P2-S16-L06 | MOVIRA | Sentuh jejak meloncat! | Menantang | 3 | Butir JJ-2 |
| P2-S16-L07 | MOVIRA | Ya! Meloncat: dua, lalu dua. | Senang | 4 | [CABANG] benar JJ-2 [DEF] |
| P2-S16-L08 | MOVIRA | Hampir! Hitung jejak pertamanya. Satu, atau dua? | Lembut, memberi petunjuk | 5 | [CABANG] belum tepat (JJ-1, JJ-2) |
| P2-S16-L09 | MOVIRA | Ingat, ya. Melompat mulai dari satu kaki. Meloncat mulai dari dua kaki. | Pelan, mantap (kalimat kunci) | 7 | [DEF] Kalimat kunci K2 |

### P2-S17 · K-GM4 Pasangkan Jejak (4:00)
Butir lengkap di bank soal (GM4-1 s.d. GM4-4, cadangan GM4-5). Panggilan tim memakai P1-S17-L03 s.d. L07.

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S17-L01 | MOVIRA | Ayo main Pasangkan Jejak! Lihat gerakannya, lalu seret ke jejak yang cocok. | Bersemangat | 7 | — |
| P2-S17-L02 | MOVIRA | Gerak ini cocok dengan jejak yang mana? Diskusi dulu! | Penasaran | 6 | Diputar tiap butir; timer 10 dtk |
| P2-S17-L03 | MOVIRA | Betul! Satu kaki mendorong. Jejaknya satu, lalu dua. | Senang | 5 | [CABANG] benar GM4-1 [DEF] |
| P2-S17-L04 | MOVIRA | Hebat! Katak memakai dua kaki. Jejaknya dua, lalu dua. | Senang | 6 | [CABANG] benar GM4-2 [DEF] |
| P2-S17-L05 | MOVIRA | Betul! Dua kaki bersama masuk simpai. Dua, lalu dua. | Senang | 6 | [CABANG] benar GM4-3 [DEF] |
| P2-S17-L06 | MOVIRA | Pintar! Lari dulu, lalu satu kaki mendorong. Satu, lalu dua. | Senang | 6 | [CABANG] benar GM4-4 (kelas 2) [DEF] |
| P2-S17-L07 | MOVIRA | Betul! Dua kaki dari garis. Dua, lalu dua. | Senang | 5 | [CABANG] benar GM4-5 (cadangan) [DEF] |
| P2-S17-L08 | MOVIRA | Hampir! Lihat kakinya waktu mulai. Satu, atau dua? | Lembut, memberi petunjuk | 5 | [CABANG] belum tepat (semua butir); klip diulang lambat |

### P2-S18 · K-GM3 Susun Langkah (4:00)
Butir lengkap di bank soal (GM3-1 s.d. GM3-4).

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S18-L01 | MOVIRA | Ayo main Susun Langkah! Kartunya tercampur. Seret ke nomor satu, dua, tiga. | Bersemangat | 7 | — |
| P2-S18-L02 | MOVIRA | Susun langkah meloncat! | Menantang | 3 | GM3-1 |
| P2-S18-L03 | MOVIRA | Urutannya benar! Tekuk, dua kaki, mendarat. | Senang, berirama | 4 | [CABANG] benar GM3-1 |
| P2-S18-L04 | MOVIRA | Susun langkah melompat! | Menantang | 3 | GM3-2 |
| P2-S18-L05 | MOVIRA | Urutannya benar! Satu kaki, ayun, mendarat. | Senang, berirama | 4 | [CABANG] benar GM3-2 |
| P2-S18-L06 | MOVIRA | Susun langkah berlari! | Menantang | 3 | GM3-3 (ulasan P1) |
| P2-S18-L07 | MOVIRA | Urutannya benar! Tekuk, ayun, terbang. | Senang, berirama | 4 | [CABANG] benar GM3-3 |
| P2-S18-L08 | MOVIRA | Susun langkah berjalan! | Menantang | 3 | GM3-4 (ulasan P1) |
| P2-S18-L09 | MOVIRA | Urutannya benar! Tegak, ayun, tapak. | Senang, berirama | 4 | [CABANG] benar GM3-4 |
| P2-S18-L10 | MOVIRA | Hampir! Mulai dari yang pertama. Apa yang kita lakukan dulu? | Lembut, memberi petunjuk | 6 | [CABANG] belum tepat (semua butir); kartu yang sudah benar tetap menempel |

### P2-S19 · K-MIS Kepingan Loncat (0:30)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S19-L01 | MOVIRA | Aku bisa meloncat! Kepingan Loncat terkumpul! | Sangat gembira | 4 | Movira meloncat ke simpai dengan benar |

### P2-S20 · K-POS Peta Pos (3:00)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S20-L01 | MOVIRA | Di lapangan ada lima pos. Lihat nomornya. | — | 5 | **[PAKAI ULANG]** P1-S20-L01 |
| P2-S20-L02 | MOVIRA | Pos satu: Lompat Sungai. Satu kaki mendorong, lewati sungainya! | Bersemangat | 6 | [DEF] |
| P2-S20-L03 | MOVIRA | Pos dua: Loncat Simpai. Dua kaki masuk lingkaran! | Jelas | 5 | [DEF] |
| P2-S20-L04 | MOVIRA | Pos tiga: Loncat Katak. Loncat seperti katak di sepanjang garis! | Lucu | 6 | — |
| P2-S20-L05 | MOVIRA | Pos empat: Lompat Kardus. Lompati kardus yang rendah. | Jelas | 5 | — |
| P2-S20-L06 | MOVIRA | Pos lima: Pos Guru. Tunjukkan loncatanmu pada Bu Guru atau Pak Guru. | Ramah | 7 | — |
| P2-S20-L07 | MOVIRA | Tim kalian mulai di pos yang ada gambar timnya. | — | 6 | **[PAKAI ULANG]** P1-S20-L07 |
| P2-S20-L08 | MOVIRA | Kalau ada bunyi tet-tet, pindah ke pos berikutnya. Ikuti panah! | — | 6 | **[PAKAI ULANG]** P1-S20-L08 |

### P2-S21 · K-LVL Pilih Level (1:30)
Contoh: Pos 1 Lompat Sungai (lebar 30 / 45 / 60 cm).

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S21-L01 | MOVIRA | Setiap pos punya tiga pilihan bintang. | — | 4 | **[PAKAI ULANG]** P1-S21-L01 |
| P2-S21-L02 | MOVIRA | Satu bintang: sungai kecil. | Jelas | 3 | Klip ★ |
| P2-S21-L03 | MOVIRA | Dua bintang: sungai sedang. | Jelas | 3 | Klip ★★ |
| P2-S21-L04 | MOVIRA | Tiga bintang: sungai lebar! | Menantang | 3 | Klip ★★★ |
| P2-S21-L05 | MOVIRA | Mulai dari yang kamu bisa. Berhasil tiga kali? Naik bintang! | — | 6 | **[PAKAI ULANG]** P1-S21-L05 |
| P2-S21-L06 | MOVIRA | Tunjukkan jarimu. Mau mulai dari bintang berapa? | — | 5 | **[PAKAI ULANG]** P1-S21-L06 |

### P2-S22 · K-AMN Aman di Lapangan (1:00)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S22-L01 | MOVIRA | Supaya aman di lapangan, ingat tiga hal. | — | 5 | **[PAKAI ULANG]** P1-S22-L01 |
| P2-S22-L02 | MOVIRA | Satu per satu. Tunggu teman selesai mendarat. | Jelas | 5 | Ikon 1 |
| P2-S22-L03 | MOVIRA | Mendarat dengan dua kaki, lutut menekuk. | Jelas | 4 | Ikon 2; siswa memperagakan |
| P2-S22-L04 | MOVIRA | Peluit berbunyi? Berhenti! Jadi patung! | — | 4 | **[PAKAI ULANG]** P1-S22-L04 |

### P2-S23 · K-TUP Penutup (1:30)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S23-L01 | MOVIRA | Hari ini kita belajar melompat dan meloncat. | Hangat | 5 | — |
| P2-S23-L02 | MOVIRA | Empat kepingan sudah terkumpul! Mesinku makin terang! | Bangga, takjub | 5 | — |
| P2-S23-L03 | MOVIRA | Ingat, ya: melompat, satu kaki dulu. Meloncat, dua kaki. | Pelan, mantap | 6 | [DEF] Pengulangan kalimat kunci |
| P2-S23-L04 | MOVIRA | Di lapangan, ajari aku lagi, ya! | — | 4 | **[PAKAI ULANG]** P1-S23-L03 |
| P2-S23-L05 | MOVIRA | Tunjukkan jempolmu! Sudah paham, ke atas. Sedikit paham, ke samping. Belum paham, ke bawah. | — | 8 | **[PAKAI ULANG]** P1-S23-L04 |
| P2-S23-L06 | MOVIRA | Belum paham juga tidak apa-apa. Kita latihan lagi di lapangan! | — | 6 | **[PAKAI ULANG]** P1-S23-L05 |

### P2-S24 · K-TUP Transisi (0:30)

| ID | Pembicara | Teks | Emosi/nada | Durasi | Catatan |
|---|---|---|---|---|---|
| P2-S24-L01 | MOVIRA | Baris per tim... siap ke lapangan! | — | 4 | **[PAKAI ULANG]** P1-S24-L01 |
| P2-S24-L02 | MOVIRA | Sampai jumpa di lapangan! Bip-bip! | — | 4 | **[PAKAI ULANG]** P1-S24-L02 |

---

## D. Rekap jumlah baris dan durasi

Hanya baris MOVIRA/NARATOR (baris SISWA tidak dihitung). "Durasi semua baris" menjumlahkan semua ucapan termasuk cabang; yang benar-benar terdengar di kelas lebih sedikit karena baris [CABANG] hanya diputar salah satu.

| | Pertemuan 1 | Pertemuan 2 |
|---|---|---|
| Baris ucapan (MOVIRA + NARATOR) | 122 | 113 |
| — MOVIRA / NARATOR | 114 / 8 | 103 / 10 |
| — baru (perlu generate) | 121 | 85 |
| — pakai ulang (tidak perlu generate) | 1 | 28 |
| — baris [UPS] (gerak "salah" Movira) | 8 | 2 |
| — baris [CABANG] (benar/belum tepat) | 18 | 14 |
| Durasi semua baris | ±8 menit 46 detik (526 dtk) | ±8 menit 33 detik (513 dtk) |
| Durasi jalur utama (tanpa baris "belum tepat") | ±8 menit 17 detik (497 dtk) | ±8 menit 17 detik (497 dtk) |
| Durasi audio baru yang perlu dibuat | ±522 dtk | ±388 dtk |
| Jumlah karakter teks (semua baris / baris baru) | 4.800 / 4.767 | 4.773 / 3.621 |
| — perubahan dari v1 (nama Movir + [BARU] P1-S02-L02) | +27 / +27 | 0 / 0 |

Angka dihitung otomatis dari tabel naskah (tempo ±2 kata/detik + jeda). Ucapan terpanjang 8 detik (batas 15 detik terpenuhi). Narasi hanya ±23–24% dari sesi 35 menit; sisanya waktu siswa bergerak, menjawab, dan menyentuh layar. Total audio baru P1+P2: **206 klip, ±15 menit 10 detik (910 dtk), ±8.388 karakter** (v1: 8.361; +24 dari baris [BARU] P1-S02-L02, +3 dari "Movir" yang satu huruf lebih panjang dari "Lumo" di P1-S10-L04, P1-S18-L01, P1-S18-L04). Angka ini dipakai untuk memperkirakan kredit ElevenLabs sebelum meminta izin pemilik **[perlu verifikasi: hitung kredit per karakter di akun ElevenLabs]**. Baris panggilan tim, sinyal, dan pemberian bintang diputar berulang kali di kelas walaupun hanya dibuat sekali.

---

## E. Catatan untuk produser audio dan pemilik

1. **Urutan generate yang disarankan:** buat dulu 5–6 baris contoh (mis. P1-S02-L01 s.d. L04 dan P1-S08-N01 s.d. N04) untuk memilih suara Movira dan narator — **minta izin pemilik sebelum generate**.
2. Setiap file audio diberi nama sesuai ID (mis. `P1-S10-L02.mp3`) agar mudah dipasang di template modul.
3. Subtitle = kolom Teks (tanpa perubahan). Baris [UPS] tetap diberi subtitle.
4. Definisi melompat/meloncat sudah dikonfirmasi pemilik 27-11-2026; baris [DEF] siap di-generate. Pastikan model video memakai pita berwarna (lihat catatan istilah) sebelum rekaman, karena naskah P1-S08-N03 dan P1-S09-L03 merujuk pita.
5. Label kejujuran AI: tampilkan di layar Kredit/Menu Guru dan di setiap unggahan publik (lihat file teks layar, bagian Kredit).

---

✅ **Butuh approval:** Naskah narasi P1 dan P2 — balas "lanjut", "revisi: ...", atau "stop".
