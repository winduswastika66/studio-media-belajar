# Naskah Beranotasi Suara (Voice Direction) — Movira & Narator, Pertemuan 1 dan 2

- **Sasaran:** Produser audio (ElevenLabs `eleven_v4`) untuk narasi Mode Kelas; pendengar akhir siswa SD Fase A kelas 1–2 (usia 6–8 tahun, belum lancar membaca).
- **Tahap:** 3. Pengembangan materi → bahan untuk tahap 5 (Video & audio)
- **Versi:** v2 (v1 diarsipkan di `99-arsip/2026-11-28_naskah-beranotasi-suara-p1-p2_v1.md`)
- **Status:** disetujui (28 November 2026; baris [BARU] P1-S02-L02 disetujui pemilik)
- **Catatan:** Nama tokoh diganti dari Lumo menjadi Movira (panggilan Movir), 28-11-2026. Teks yang diucapkan memakai "Movir"; label dan catatan memakai "Movira" (tokoh laki-laki). Baris P1-S02-L02 diganti sesuai usulan [BARU] di naskah v2.
- **Tanggal:** 28 November 2026
- **Dasar:** naskah `03-materi/2026-11-28_naskah-narasi-movira-p1-p2_v2.md` (v2: nama Movira + 1 baris [BARU]; menunggu approval); `05-video-audio/panduan-arahan-suara.md` Bagian A–C; skill `arahan-suara`
- **Disusun oleh:** agent `penulis-materi` (dibuat dengan bantuan AI; perlu ditinjau pemilik)

> **Belum ada audio yang dibuat.** Setiap generate memakai kredit ElevenLabs dan wajib izin pemilik. Semua suara ditandai sebagai suara AI saat dipublikasikan.

---

## A. Cara memakai dokumen ini

| Kolom | Isi |
|---|---|
| **Teks asli** | Disalin persis dari naskah yang disetujui (juga = subtitle). |
| **Arahan (naskah kerja)** | Format Bagian A: `[EMOTION] [INTENSITY 1–5] [DELIVERY] [PACE]` + aspek lain yang perlu (PITCH, VOLUME, PAUSE, EMPHASIS, RHYTHM, ARTICULATION). Untuk manusia, **tidak dikirim** ke ElevenLabs. |
| **Teks kirim eleven_v4** | Yang ditempel ke ElevenLabs model `eleven_v4`. Hanya tag pendek berbahasa Inggris dari Bagian C + HURUF BESAR untuk penekanan (paling banyak 1–2 kata per kalimat). **Kata dan tanda baca sama persis dengan teks asli** — sudah dicek otomatis (teks kirim tanpa tag = teks asli, termasuk jumlah karakter). |
| **Catatan** | [UPS] gerak "salah" Movira · [CABANG] diputar sesuai jawaban · [DEF] bergantung definisi melompat/meloncat (sudah dikonfirmasi) · jeda tunggu untuk respons siswa · perkiraan durasi baru. |

**Keputusan suara (pemilik):**

| Pembicara | Suara | Arah dasar | Pascaproduksi |
|---|---|---|---|
| **MOVIRA** | ElevenLabs "Tio" | Playful, Curious, Excited; timbre bright. [UPS]: terkejut ringan → bingung lucu (bukan sedih). Berhasil: Proud + Happy level 3–4. | **Efek robot R2** diterapkan **setelah** generate, resep ffmpeg yang sama untuk semua klip (lihat `05-video-audio/contoh-suara/README.md`). Jangan minta efek robot lewat tag. |
| **NARATOR** | ElevenLabs "Mawar" (perempuan) | Calm, Warm, Sincere; delivery narration; pace lambat; jeda setelah tiap langkah. | Tanpa efek. |
| **SISWA** (ID `-R`) | **Tidak di-generate** — diucapkan murid langsung | — | Jeda tunggu dicatat di baris Movira sebelumnya dan diatur aplikasi (diam setelah klip), **bukan** dengan `[long pause]` di akhir klip. |

**Aturan yang diterapkan (Bagian B):** intensitas umumnya 2–3, level 4 hanya untuk sorakan/keberhasilan singkat, level 5 tidak dipakai · instruksi gerak lambat (100–120 kpm) dengan `[slowly]` dan jeda setelah tiap langkah · tidak ada emosi negatif kuat, tidak berbisik untuk instruksi, tidak berteriak · emosi bervariasi antarbaris · kata kunci gerak ditekan (SATU/DUA kaki, TEKUK, AYUN, BERPITA, MENDARAT).

**Catatan teknis:**
- `[slowly]` tidak bisa diatur angkanya di v4; bila hasil masih terlalu cepat, atur *speed* di pengaturan suara **[perlu verifikasi di akun ElevenLabs]**.
- Tag jeda menambah durasi ±0,4 dtk (`[short pause]`) dan ±0,9 dtk (`[pause]`); perkiraan baru ada di kolom Catatan. Ucapan terpanjang menjadi ±10,7 dtk (masih di bawah batas 15 dtk).
- Panjang teks kirim lebih banyak dari teks asli karena tag. Menurut uji arahan 28-11-2026 (`05-video-audio/contoh-suara/uji-arahan/README.md`), **tag ikut dihitung** sebagai karakter; jadi angka "dengan tag" di bagian E yang dipakai untuk memperkirakan kredit.
- Pengucapan kata sulit tetap mengikuti kamus cara baca di naskah v2 (bagian A.2).
- **Pelafalan nama (baru):** "Movir" dibaca **MO-vir** (o seperti "toko", i seperti "ikan"); "Movira" dibaca **mo-VI-ra**. Teks kirim tidak diberi ejaan khusus (aturan: tidak mengubah kata). Bila hasil dengar keliru (mis. dibaca gaya Inggris "MOO-ver"), tambahkan aturan *alias* di *pronunciation dictionary* ElevenLabs: `Movir → Mo-vir`, `Movira → Mo-vi-ra` **(dikonfirmasi pemilik 28-11-2026)**. Nama muncul di 4 baris yang di-generate: P1-S02-L02 [BARU], P1-S10-L04, P1-S18-L01, P1-S18-L04 — sertakan P1-S02-L02 saat uji suara.

---

## B. PERTEMUAN 1 — Berjalan & Berlari

### P1-S01 · K-SIN Sinyal Perhatian (0:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S01-L01 | MOVIRA (Tio + R2) | Satu, dua, tiga... mata ke layar! | [EMOTION: Excited, Playful] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [PITCH: naik di "layar"; VOLUME: firm; EMPHASIS: layar] | `[excited] Satu, dua, tiga... mata ke LAYAR!` | Jeda tunggu 2 dtk setelah klip untuk respons siswa P1-S01-R01 ("Satu, dua... siap!"), diatur aplikasi. · Durasi ±4 dtk (naskah 4 + jeda tag 0.0) |
| P1-S01-R01 | SISWA | Satu, dua... siap! | — | **tidak di-generate** (diucapkan murid langsung) | Jeda tunggu dicatat di baris sebelumnya |
| P1-S01-L02 | MOVIRA (Tio + R2) | Wah, kalian siap! Bip-bip! | [EMOTION: Happy → Playful] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [PITCH: "Bip-bip" naik ringan] | `[happy] Wah, kalian siap! [playful] Bip-bip!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |

### P1-S02 · K-SAL Salam Movira (1:00)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S02-L01 | MOVIRA (Tio + R2) | Bip-bip! Halo, teman-teman! | [EMOTION: Excited] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [VOLUME: normal–firm; PITCH: cerah] | `[excited] Bip-bip! Halo, teman-teman!` | Jeda tunggu 2 dtk untuk P1-S02-R01 ("Halo, Movir!"). · Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P1-S02-R01 | SISWA | Halo, Movir! | — | **tidak di-generate** (diucapkan murid langsung) | Jeda tunggu dicatat di baris sebelumnya |
| P1-S02-L02 | MOVIRA (Tio + R2) | Namaku Movira. Panggil aku Movir! Aku robot kecil dari Pulau Gerak. | [EMOTION: Warm → Playful → Warm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] [PAUSE: pendek setelah tiap kalimat; ARTICULATION: Movira (mo-VI-ra) dan Movir (MO-vir) jelas; EMPHASIS: Movir] | `[warmly] Namaku Movira. [short pause] [playful] Panggil aku MOVIR! [short pause] [warmly] Aku robot kecil dari Pulau Gerak.` | [BARU] diubah dari v1 ("Aku Movira. ..."). Satu-satunya nama lengkap di naskah. · Durasi ±8 dtk (naskah 7 + jeda tag 0.8) |
| P1-S02-L03 | MOVIRA (Tio + R2) | Aku belum pandai bergerak. Maukah kalian mengajariku? | [EMOTION: Gugup/malu ringan → Hopeful] [INTENSITY: 2] [DELIVERY: Intimate–conversational] [PACE: lambat (100–120 kpm)] [PAUSE: sedang sebelum pertanyaan; PITCH: naik di "mengajariku"] | `[softly] Aku belum pandai bergerak. [pause] [gently] Maukah kalian mengajariku?` | Jeda tunggu 2 dtk untuk P1-S02-R02 ("Mau!"). Inti peran terbalik. · Durasi ±6 dtk (naskah 5 + jeda tag 0.9) |
| P1-S02-R02 | SISWA | Mau! | — | **tidak di-generate** (diucapkan murid langsung) | Jeda tunggu dicatat di baris sebelumnya |
| P1-S02-L04 | MOVIRA (Tio + R2) | Horeee! Terima kasih! | [EMOTION: Excited → Happy] [INTENSITY: 4] [DELIVERY: Conversational] [PACE: normal] [Sorakan singkat; level 4 hanya di "Horeee"] | `[excited] Horeee! [happy] Terima kasih!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |

### P1-S03 · K-ATR Aturan Bergambar (1:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S03-L01 | MOVIRA (Tio + R2) | Sebelum belajar, ini aturan kita. Sentuh gambarnya, ya. | [EMOTION: Warm, Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [PAUSE: pendek sebelum ajakan] | `[warmly] Sebelum belajar, ini aturan kita. [short pause] Sentuh gambarnya, ya.` | Durasi ±5 dtk (naskah 5 + jeda tag 0.4) |
| P1-S03-L02 | MOVIRA (Tio + R2) | Mata melihat. Tunjuk matamu! | [EMOTION: Calm → Playful] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [PAUSE: sedang agar anak sempat menunjuk] | `[calm] Mata melihat. [pause] [playful] Tunjuk matamu!` | Durasi ±4 dtk (naskah 3 + jeda tag 0.9) |
| P1-S03-L03 | MOVIRA (Tio + R2) | Telinga mendengar. Pegang telingamu! | [EMOTION: Calm → Playful] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [PAUSE: sedang agar anak sempat memegang telinga] | `[calm] Telinga mendengar. [pause] [playful] Pegang telingamu!` | Durasi ±4 dtk (naskah 3 + jeda tag 0.9) |
| P1-S03-L04 | MOVIRA (Tio + R2) | Mulut tenang saat teman bicara. Jari di bibir... sst! | [EMOTION: Calm → Playful] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [VOLUME: normal; soft hanya pada "sst" (bukan berbisik untuk instruksi)] | `[calm] Mulut tenang saat teman bicara. [pause] [playful] Jari di bibir... [softly] sst!` | Durasi ±7 dtk (naskah 6 + jeda tag 0.9) |
| P1-S03-L05 | MOVIRA (Tio + R2) | Tunggu giliran. Tangan di pangkuan. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [PAUSE: sedang di antara dua instruksi] | `[calm] Tunggu giliran. [pause] Tangan di pangkuan.` | Durasi ±5 dtk (naskah 4 + jeda tag 0.9) |
| P1-S03-L06 | MOVIRA (Tio + R2) | Pintar! Kalian sudah siap belajar. | [EMOTION: Proud] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [PITCH: turun mantap di akhir] | `[proud] Pintar! Kalian sudah siap belajar.` | Durasi ±4 dtk (naskah 4 + jeda tag 0.0) |

### P1-S04 · K-TIM Papan Tim (1:00)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S04-L01 | MOVIRA (Tio + R2) | Ini tim kalian. Ada Matahari, Daun, Ombak, Bunga, dan Batu. | [EMOTION: Happy] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [ARTICULATION: nama tim jelas, jeda pendek di tiap koma] | `[happy] Ini tim kalian. [short pause] Ada Matahari, Daun, Ombak, Bunga, dan Batu.` | Durasi ±6 dtk (naskah 6 + jeda tag 0.4) |
| P1-S04-L02 | MOVIRA (Tio + R2) | Cari gambar timmu! Tim yang fokus dan saling membantu, dapat bintang! | [EMOTION: Excited] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: bintang] | `[excited] Cari gambar timmu! [short pause] Tim yang fokus dan saling membantu, dapat BINTANG!` | Durasi ±7 dtk (naskah 7 + jeda tag 0.4) |
| P1-S04-L03 | MOVIRA (Tio + R2) | Wah, ada tim yang duduk rapi. Dapat bintang! | [EMOTION: Happy → Proud] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [Dipakai berulang; jangan terlalu tinggi agar tidak melelahkan] | `[happy] Wah, ada tim yang duduk rapi. [proud] Dapat bintang!` | Durasi ±5 dtk (naskah 5 + jeda tag 0.0) |

### P1-S05 · K-MIS Misi 1 (1:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S05-L01 | MOVIRA (Tio + R2) | Lihat, ini Pulau Gerak, rumahku. | [EMOTION: Warm, Sincere] [INTENSITY: 2] [DELIVERY: Storytelling] [PACE: lambat (100–120 kpm)] [VOLUME: soft–normal; PAUSE: pendek sebelum "rumahku"] | `[softly] Lihat, ini Pulau Gerak, [short pause] rumahku.` | Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P1-S05-L02 | MOVIRA (Tio + R2) | Mesinku butuh Kepingan Energi, supaya aku bisa pulang. | [EMOTION: Sincere, Hopeful] [INTENSITY: 2] [DELIVERY: Storytelling] [PACE: lambat (100–120 kpm)] [Sedih tidak dipakai; cukup berharap] | `[sincerely] Mesinku butuh Kepingan Energi, [short pause] supaya aku bisa pulang.` | Durasi ±5 dtk (naskah 5 + jeda tag 0.4) |
| P1-S05-L03 | MOVIRA (Tio + R2) | Hari ini kita cari dua kepingan: Kepingan Jalan dan Kepingan Lari! | [EMOTION: Excited] [INTENSITY: 3] [DELIVERY: Storytelling] [PACE: normal] [EMPHASIS: dua] | `[excited] Hari ini kita cari DUA kepingan: [short pause] Kepingan Jalan dan Kepingan Lari!` | Durasi ±7 dtk (naskah 7 + jeda tag 0.4) |
| P1-S05-L04 | MOVIRA (Tio + R2) | Ini Kepingan Jalan. | [EMOTION: Happy (kagum)] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[happy] Ini Kepingan Jalan.` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P1-S05-L05 | MOVIRA (Tio + R2) | Ini Kepingan Lari. | [EMOTION: Excited (kagum)] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[excited] Ini Kepingan Lari.` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P1-S05-L06 | MOVIRA (Tio + R2) | Ayo kita kumpulkan bersama! | [EMOTION: Excited] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [VOLUME: firm, mengajak] | `[excited] Ayo kita kumpulkan bersama!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |

### P1-S06 · K-JDA Jeda Gerak 1 (1:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S06-L01 | MOVIRA (Tio + R2) | Ayo berdiri! Ikuti aku, ya! | [EMOTION: Excited] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [Energik tapi tidak berteriak] | `[excited] Ayo berdiri! [short pause] Ikuti aku, ya!` | Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P1-S06-L02 | MOVIRA (Tio + R2) | Tepuk tangan! Tepuk, tepuk, tepuk! | [EMOTION: Playful] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [RHYTHM: ketukan rata mengikuti musik] | `[playful] Tepuk tangan! [short pause] Tepuk, tepuk, tepuk!` | Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P1-S06-L03 | MOVIRA (Tio + R2) | Angkat lutut! Satu, dua, satu, dua! | [EMOTION: Playful] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [RHYTHM: hitungan rata, satu hitungan per angkat lutut] | `[playful] Angkat lutut! [short pause] Satu, dua, satu, dua!` | Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P1-S06-L04 | MOVIRA (Tio + R2) | Putar lengan! Putar, putar! | [EMOTION: Playful] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [RHYTHM: berirama] | `[playful] Putar lengan! Putar, putar!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P1-S06-L05 | MOVIRA (Tio + R2) | Jinjit! Tinggi... tinggi sekali! | [EMOTION: Excited (kagum)] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [PITCH: naik bertahap di "tinggi... tinggi sekali"] | `[excited] Jinjit! [pause] Tinggi... tinggi sekali!` | Durasi ±4 dtk (naskah 3 + jeda tag 0.9) |
| P1-S06-L06 | MOVIRA (Tio + R2) | Hebat! Sekarang duduk lagi, pelan-pelan. | [EMOTION: Happy → Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [Transisi menenangkan: tempo dan pitch turun] | `[happy] Hebat! [pause] [calm] [slowly] Sekarang duduk lagi, pelan-pelan.` | Durasi ±5 dtk (naskah 4 + jeda tag 0.9) |

### P1-S07 · Ingat-ingat (1:00)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S07-L01 | MOVIRA (Tio + R2) | Coba ingat. Kapan kalian berjalan? | [EMOTION: Curious] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] [PITCH: naik di pertanyaan] | `[curious] Coba ingat. [short pause] Kapan kalian berjalan?` | Guru menunjuk siswa; lanjut ke L02 lewat tombol Lanjut. · Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P1-S07-L02 | MOVIRA (Tio + R2) | Kapan kalian berlari? | [EMOTION: Curious] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: berlari (kontras dengan berjalan)] | `[curious] Kapan kalian BERLARI?` | Jeda tunggu jawaban diatur guru. · Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P1-S07-L03 | MOVIRA (Tio + R2) | Wah, kalian sering bergerak, ya! | [EMOTION: Happy (kagum)] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[happy] Wah, kalian sering bergerak, ya!` | Durasi ±4 dtk (naskah 4 + jeda tag 0.0) |

### P1-S08 · K-VID Video Berjalan (1:00) — video guru (V-01)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S08-N01 | NARATOR (Mawar) | Ini berjalan. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Narration] [PACE: lambat (100–120 kpm)] [PITCH: turun, jelas] | `[calm] Ini berjalan.` | Durasi ±2 dtk (naskah 2 + jeda tag 0.0) |
| P1-S08-N02 | NARATOR (Mawar) | Badan tegak. Mata melihat ke depan. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Narration] [PACE: lambat (100–120 kpm)] [PAUSE: sedang di antara dua ciri] | `[calm] [slowly] Badan tegak. [pause] Mata melihat ke depan.` | Durasi ±5 dtk (naskah 4 + jeda tag 0.9) |
| P1-S08-N03 | NARATOR (Mawar) | Lengan berayun. Kaki berpita maju, tangan tanpa pita ikut maju. | [EMOTION: Calm, Warm] [INTENSITY: 2] [DELIVERY: Narration] [PACE: lambat (100–120 kpm)] [PAUSE: sedang setelah kalimat 1; EMPHASIS: berpita] | `[calm] [slowly] Lengan berayun. [pause] Kaki BERPITA maju, [short pause] tangan tanpa pita ikut maju.` | Durasi ±7 dtk (naskah 6 + jeda tag 1.3) |
| P1-S08-N04 | NARATOR (Mawar) | Satu kaki selalu di tanah. | [EMOTION: Sincere] [INTENSITY: 2] [DELIVERY: Narration] [PACE: lambat (100–120 kpm)] [EMPHASIS: selalu; PITCH: turun tegas di akhir] | `[sincerely] [slowly] Satu kaki SELALU di tanah.` | Durasi ±4 dtk (naskah 4 + jeda tag 0.0) |

### P1-S09 · K-KRT Kartu Langkah Berjalan (1:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S09-L01 | MOVIRA (Tio + R2) | Ada tiga langkah berjalan. Sentuh kartunya satu per satu! | [EMOTION: Playful] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[playful] Ada tiga langkah berjalan. [short pause] Sentuh kartunya satu per satu!` | Durasi ±6 dtk (naskah 6 + jeda tag 0.4) |
| P1-S09-L02 | MOVIRA (Tio + R2) | Satu: Tegak. Badan lurus, mata ke depan. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: tegak; PAUSE: sedang setelah kata kunci] | `[calm] [slowly] Satu: TEGAK. [pause] Badan lurus, mata ke depan.` | Durasi ±6 dtk (naskah 5 + jeda tag 0.9) |
| P1-S09-L03 | MOVIRA (Tio + R2) | Dua: Ayun. Kaki berpita maju, tangan tanpa pita yang maju. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: ayun, berpita (beda kalimat)] | `[calm] [slowly] Dua: AYUN. [pause] Kaki BERPITA maju, tangan tanpa pita yang maju.` | Durasi ±7 dtk (naskah 6 + jeda tag 0.9) |
| P1-S09-L04 | MOVIRA (Tio + R2) | Tiga: Tapak. Tumit dulu, lalu ujung kaki. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: tapak] | `[calm] [slowly] Tiga: TAPAK. [pause] Tumit dulu, [short pause] lalu ujung kaki.` | Durasi ±6 dtk (naskah 5 + jeda tag 1.3) |

### P1-S10 · K-TIR Tiru di Tempat: Berjalan (1:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S10-L01 | MOVIRA (Tio + R2) | Ayo jalan di tempat! Aku ikut, ya. | [EMOTION: Excited → Happy] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[excited] Ayo jalan di tempat! [happy] Aku ikut, ya.` | Durasi ±5 dtk (naskah 5 + jeda tag 0.0) |
| P1-S10-L02 | MOVIRA (Tio + R2) | Jalan, jalan... Eh? Kok badanku kaku begini? | [EMOTION: Playful → terkejut ringan → bingung lucu] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [PAUSE: sedang setelah "Eh?"; EMPHASIS: kaku] | `[playful] Jalan, jalan... [surprised] Eh? [pause] [confused] Kok badanku KAKU begini?` | [UPS] · Durasi ±6 dtk (naskah 5 + jeda tag 0.9) |
| P1-S10-L03 | MOVIRA (Tio + R2) | Teman-teman, lenganku harus bagaimana? | [EMOTION: Bingung lucu → Curious] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [PITCH: naik di pertanyaan] | `[confused] Teman-teman, [short pause] [curious] lenganku harus bagaimana?` | [UPS] Jeda tunggu 3 dtk untuk P1-S10-R01 ("Berayun!"). · Durasi ±3 dtk (naskah 3 + jeda tag 0.4) |
| P1-S10-R01 | SISWA | Berayun! | — | **tidak di-generate** (diucapkan murid langsung) | Jeda tunggu dicatat di baris sebelumnya |
| P1-S10-L04 | MOVIRA (Tio + R2) | Oh, berayun! Ayun, ayun... Bip! Movir juga bisa! | [EMOTION: Relieved → Playful → Proud] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [Proud di akhir boleh level 3–4] | `[relieved] Oh, berayun! [playful] Ayun, ayun... [proud] Bip! Movir juga bisa!` | Durasi ±5 dtk (naskah 5 + jeda tag 0.0) |
| P1-S10-L05 | MOVIRA (Tio + R2) | Sekali lagi! Badan tegak, lengan berayun! | [EMOTION: Excited] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: berayun] | `[excited] Sekali lagi! [slowly] Badan tegak, [short pause] lengan BERAYUN!` | Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P1-S10-L06 | MOVIRA (Tio + R2) | Berhenti! Bagus sekali. | [EMOTION: Happy → Proud] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [VOLUME: firm di "Berhenti!"] | `[happy] Berhenti! [short pause] [proud] Bagus sekali.` | Durasi ±3 dtk (naskah 3 + jeda tag 0.4) |

### P1-S11 · K-MIS Kepingan Jalan (0:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S11-L01 | MOVIRA (Tio + R2) | Kepingan Jalan terkumpul! Terima kasih, teman-teman! | [EMOTION: Excited → Warm] [INTENSITY: 4] [DELIVERY: Conversational] [PACE: normal] [Level 4 hanya di kalimat pertama (sorakan)] | `[excited] Kepingan Jalan terkumpul! [warmly] Terima kasih, teman-teman!` | Durasi ±4 dtk (naskah 4 + jeda tag 0.0) |

### P1-S12 · K-VID Video Berlari (1:00) — video guru (V-02)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S12-N01 | NARATOR (Mawar) | Ini berlari. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Narration] [PACE: lambat (100–120 kpm)] | `[calm] Ini berlari.` | Durasi ±2 dtk (naskah 2 + jeda tag 0.0) |
| P1-S12-N02 | NARATOR (Mawar) | Berlari lebih cepat dari berjalan. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Narration] [PACE: lambat (100–120 kpm)] [EMPHASIS: cepat] | `[calm] Berlari lebih CEPAT dari berjalan.` | Durasi ±4 dtk (naskah 4 + jeda tag 0.0) |
| P1-S12-N03 | NARATOR (Mawar) | Lihat! Ada saat kedua kaki terbang. | [EMOTION: Warm, Amazed ringan] [INTENSITY: 2] [DELIVERY: Narration] [PACE: lambat (100–120 kpm)] [PAUSE: pendek setelah "Lihat!"; EMPHASIS: terbang] | `[warmly] Lihat! [short pause] Ada saat kedua kaki TERBANG.` | Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P1-S12-N04 | NARATOR (Mawar) | Lengan menekuk dan berayun. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Narration] [PACE: lambat (100–120 kpm)] [EMPHASIS: menekuk] | `[calm] [slowly] Lengan MENEKUK [short pause] dan berayun.` | Durasi ±3 dtk (naskah 3 + jeda tag 0.4) |

### P1-S13 · K-KRT Kartu Langkah Berlari (1:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S13-L01 | MOVIRA (Tio + R2) | Sekarang tiga langkah berlari. Siapa mau menyentuh? | [EMOTION: Playful → Curious] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] [PITCH: naik di pertanyaan] | `[playful] Sekarang tiga langkah berlari. [short pause] [curious] Siapa mau menyentuh?` | Durasi ±5 dtk (naskah 5 + jeda tag 0.4) |
| P1-S13-L02 | MOVIRA (Tio + R2) | Satu: Tekuk. Tekuk lenganmu. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: tekuk] | `[calm] [slowly] Satu: TEKUK. [pause] Tekuk lenganmu.` | Durasi ±4 dtk (naskah 3 + jeda tag 0.9) |
| P1-S13-L03 | MOVIRA (Tio + R2) | Dua: Ayun. Lengan berayun, maju dan mundur. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: ayun] | `[calm] [slowly] Dua: AYUN. [pause] Lengan berayun, maju dan mundur.` | Durasi ±6 dtk (naskah 5 + jeda tag 0.9) |
| P1-S13-L04 | MOVIRA (Tio + R2) | Tiga: Terbang. Sebentar saja, kedua kaki terbang! | [EMOTION: Calm → Excited (kagum)] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: terbang] | `[calm] [slowly] Tiga: TERBANG. [pause] [excited] Sebentar saja, kedua kaki terbang!` | Durasi ±6 dtk (naskah 5 + jeda tag 0.9) |

### P1-S14 · K-TIR Tiru di Tempat: Berlari (1:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S14-L01 | MOVIRA (Tio + R2) | Lari di tempat! Lengan tekuk... ayun, ayun, ayun! | [EMOTION: Excited → Playful] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [RHYTHM: "ayun" mengikuti ketukan lari] | `[excited] Lari di tempat! [short pause] Lengan tekuk... [playful] ayun, ayun, ayun!` | Durasi ±5 dtk (naskah 5 + jeda tag 0.4) |
| P1-S14-L02 | MOVIRA (Tio + R2) | Lebih cepat! Lari, lari, lari! | [EMOTION: Excited] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [Tetap jelas; tidak dipercepat berlebihan] | `[excited] Lebih cepat! Lari, lari, lari!` | Durasi ±4 dtk (naskah 4 + jeda tag 0.0) |
| P1-S14-L03 | MOVIRA (Tio + R2) | Berhenti! Patung! | [EMOTION: Playful] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [VOLUME: firm; EMPHASIS: patung] | `[playful] Berhenti! [short pause] PATUNG!` | Durasi ±2 dtk (naskah 2 + jeda tag 0.4) |
| P1-S14-L04 | MOVIRA (Tio + R2) | Kalian patung yang hebat! Sekali lagi... lari! | [EMOTION: Proud → Excited] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [PAUSE: sedang sebelum aba-aba] | `[proud] Kalian patung yang hebat! [pause] [excited] Sekali lagi... lari!` | Durasi ±6 dtk (naskah 5 + jeda tag 0.9) |
| P1-S14-L05 | MOVIRA (Tio + R2) | Patung! Lalu duduk pelan-pelan. | [EMOTION: Playful → Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [Transisi menenangkan] | `[playful] Patung! [pause] [calm] [slowly] Lalu duduk pelan-pelan.` | Durasi ±4 dtk (naskah 3 + jeda tag 0.9) |

### P1-S15 · K-SIN Sinyal (reset) (0:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S15-L01 | MOVIRA (Tio + R2) | Satu, dua, tiga... mata ke layar! | = P1-S01-L01 | = P1-S01-L01 (pakai file audio yang sama) | [PAKAI ULANG] |

### P1-S16 · Tubuhku Bekerja (2:00)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S16-L01 | MOVIRA (Tio + R2) | Waktu berlari, bagian tubuhku mana yang bekerja? Ayo, sentuh! | [EMOTION: Curious → Excited] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[curious] Waktu berlari, bagian tubuhku mana yang bekerja? [short pause] [excited] Ayo, sentuh!` | Durasi ±6 dtk (naskah 6 + jeda tag 0.4) |
| P1-S16-L02 | MOVIRA (Tio + R2) | Bagian mana yang melangkah dan terbang? | [EMOTION: Curious] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [PITCH: naik di akhir] | `[curious] [slowly] Bagian mana yang melangkah dan terbang?` | Jeda tunggu: perwakilan tim maju. · Durasi ±4 dtk (naskah 4 + jeda tag 0.0) |
| P1-S16-L03 | MOVIRA (Tio + R2) | Ya, kaki! Kakiku melangkah dan terbang. | [EMOTION: Happy] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: kaki] | `[happy] Ya, KAKI! [short pause] Kakiku melangkah dan terbang.` | [CABANG] · Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P1-S16-L04 | MOVIRA (Tio + R2) | Bagian mana yang berayun? | [EMOTION: Curious] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] | `[curious] Bagian mana yang berayun?` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P1-S16-L05 | MOVIRA (Tio + R2) | Betul, lengan! Lenganku berayun. | [EMOTION: Happy] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: lengan] | `[happy] Betul, LENGAN! [short pause] Lenganku berayun.` | [CABANG] · Durasi ±3 dtk (naskah 3 + jeda tag 0.4) |
| P1-S16-L06 | MOVIRA (Tio + R2) | Bagian mana yang menekuk saat kaki melangkah? | [EMOTION: Curious] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] | `[curious] [slowly] Bagian mana yang menekuk saat kaki melangkah?` | Durasi ±5 dtk (naskah 5 + jeda tag 0.0) |
| P1-S16-L07 | MOVIRA (Tio + R2) | Hebat, lutut! Lututku menekuk. | [EMOTION: Proud] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: lutut] | `[proud] Hebat, LUTUT! [short pause] Lututku menekuk.` | [CABANG] · Durasi ±3 dtk (naskah 3 + jeda tag 0.4) |
| P1-S16-L08 | MOVIRA (Tio + R2) | Hampir! Coba lihat tubuhku lagi, ya. | [EMOTION: Empathetic, Gentle] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] [Hangat, tanpa nada kecewa] | `[gently] Hampir! [short pause] Coba lihat tubuhku lagi, ya.` | [CABANG] · Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P1-S16-L09 | MOVIRA (Tio + R2) | Bergerak membuat tubuh kuat dan sehat! | [EMOTION: Proud, Sincere] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: kuat; PITCH: turun mantap] | `[proud] Bergerak membuat tubuh KUAT dan sehat!` | Durasi ±4 dtk (naskah 4 + jeda tag 0.0) |

### P1-S17 · K-GM1 Tebak Gerak (4:00)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S17-L01 | MOVIRA (Tio + R2) | Ayo main Tebak Gerak! Lihat bayangannya, lalu pilih gambarnya. | [EMOTION: Excited → Calm] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [Bagian instruksi lebih pelan] | `[excited] Ayo main Tebak Gerak! [pause] [calm] Lihat bayangannya, [short pause] lalu pilih gambarnya.` | Durasi ±7 dtk (naskah 6 + jeda tag 1.3) |
| P1-S17-L02 | MOVIRA (Tio + R2) | Gerak apa ini? Diskusi dulu dengan timmu! | [EMOTION: Curious → Playful] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[curious] Gerak apa ini? [short pause] [playful] Diskusi dulu dengan timmu!` | Timer diskusi 10 dtk. · Durasi ±5 dtk (naskah 5 + jeda tag 0.4) |
| P1-S17-L03 | MOVIRA (Tio + R2) | Tim Matahari, giliranmu! | [EMOTION: Happy] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [Kelima panggilan tim diucapkan dengan intensitas SAMA (adil)] | `[happy] Tim Matahari, giliranmu!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P1-S17-L04 | MOVIRA (Tio + R2) | Tim Daun, giliranmu! | [EMOTION: Happy] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [Sama dengan L03] | `[happy] Tim Daun, giliranmu!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P1-S17-L05 | MOVIRA (Tio + R2) | Tim Ombak, giliranmu! | [EMOTION: Happy] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [Sama dengan L03] | `[happy] Tim Ombak, giliranmu!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P1-S17-L06 | MOVIRA (Tio + R2) | Tim Bunga, giliranmu! | [EMOTION: Happy] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [Sama dengan L03] | `[happy] Tim Bunga, giliranmu!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P1-S17-L07 | MOVIRA (Tio + R2) | Tim Batu, giliranmu! | [EMOTION: Happy] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [Sama dengan L03] | `[happy] Tim Batu, giliranmu!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P1-S17-L08 | MOVIRA (Tio + R2) | Hebat! Itu berjalan. Satu kaki selalu di tanah. | [EMOTION: Happy → Calm] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: selalu] | `[happy] Hebat! Itu berjalan. [short pause] [calm] Satu kaki SELALU di tanah.` | [CABANG] · Durasi ±5 dtk (naskah 5 + jeda tag 0.4) |
| P1-S17-L09 | MOVIRA (Tio + R2) | Betul! Itu berlari. Ada kaki terbang! | [EMOTION: Excited] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: terbang] | `[excited] Betul! Itu berlari. [short pause] Ada kaki TERBANG!` | [CABANG] · Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P1-S17-L10 | MOVIRA (Tio + R2) | Pintar! Itu berlari. Lengannya berayun cepat. | [EMOTION: Proud] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[proud] Pintar! Itu berlari. [short pause] Lengannya berayun cepat.` | [CABANG] · Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P1-S17-L11 | MOVIRA (Tio + R2) | Ya! Itu berjalan. Pelan dan tegak. | [EMOTION: Happy → Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] [Tempo melambat di "pelan dan tegak"] | `[happy] Ya! Itu berjalan. [short pause] [calm] Pelan dan tegak.` | [CABANG] · Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P1-S17-L12 | MOVIRA (Tio + R2) | Hampir! Lihat kakinya lagi, ya. | [EMOTION: Empathetic, Gentle] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[gently] Hampir! [short pause] Lihat kakinya lagi, ya.` | [CABANG] · Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P1-S17-L13 | MOVIRA (Tio + R2) | Coba sekali lagi. Timmu pasti bisa! | [EMOTION: Warm, Hopeful] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[warmly] Coba sekali lagi. [short pause] Timmu pasti bisa!` | [CABANG] · Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |

### P1-S18 · K-GM2 Benar atau Ups! (4:00)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S18-L01 | MOVIRA (Tio + R2) | Sekarang aku yang mencoba. Movir sudah benar, atau ups? | [EMOTION: Playful → Curious] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [PITCH: naik di "ups?"] | `[playful] Sekarang aku yang mencoba. [pause] [curious] Movir sudah benar, atau ups?` | Durasi ±7 dtk (naskah 6 + jeda tag 0.9) |
| P1-S18-L02 | MOVIRA (Tio + R2) | Kalau benar, berdiri dan angkat tangan. Kalau ups, jongkok. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [PAUSE: sedang di antara dua aturan] | `[calm] [slowly] Kalau benar, berdiri dan angkat tangan. [pause] Kalau ups, jongkok.` | Durasi ±7 dtk (naskah 6 + jeda tag 0.9) |
| P1-S18-L03 | MOVIRA (Tio + R2) | Lihat, aku berlari! | [EMOTION: Proud (percaya diri polos)] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [Movira belum sadar salah; kesalahan terlihat di animasi] | `[proud] Lihat, aku berlari!` | [UPS] · Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P1-S18-L04 | MOVIRA (Tio + R2) | Movir benar, atau ups? | [EMOTION: Curious] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[curious] Movir benar, [short pause] atau ups?` | Jeda tunggu ±5 dtk untuk jawaban tubuh, lalu perwakilan menyentuh tombol. · Durasi ±3 dtk (naskah 3 + jeda tag 0.4) |
| P1-S18-L05 | MOVIRA (Tio + R2) | Ups! Lenganku kaku. Lengan harus menekuk dan berayun. Terima kasih! | [EMOTION: Terkejut ringan → bingung lucu → Calm → Warm] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: menekuk; giggle singkat, bukan tertawa panjang] | `[surprised] Ups! [giggles] Lenganku kaku. [pause] [calm] Lengan harus MENEKUK dan berayun. [warmly] Terima kasih!` | [UPS] · [CABANG] · Durasi ±7 dtk (naskah 6 + jeda tag 0.9) |
| P1-S18-L06 | MOVIRA (Tio + R2) | Hmm, coba lihat lenganku lagi, ya. | [EMOTION: Bingung lucu → Gentle] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[confused] Hmm, [short pause] [gently] coba lihat lenganku lagi, ya.` | [UPS] · [CABANG] · Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P1-S18-L07 | MOVIRA (Tio + R2) | Aku berlari lagi! | [EMOTION: Excited] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[excited] Aku berlari lagi!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P1-S18-L08 | MOVIRA (Tio + R2) | Benar! Lenganku menekuk dan berayun. Horeee! | [EMOTION: Proud → Excited] [INTENSITY: 4] [DELIVERY: Conversational] [PACE: normal] [Level 4 hanya di "Horeee"] | `[proud] Benar! Lenganku menekuk dan berayun. [excited] Horeee!` | [CABANG] · Durasi ±4 dtk (naskah 4 + jeda tag 0.0) |
| P1-S18-L09 | MOVIRA (Tio + R2) | Hmm, lihat lagi. Lenganku menekuk, kan? | [EMOTION: Gentle → Curious] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[gently] Hmm, lihat lagi. [short pause] [curious] Lenganku menekuk, kan?` | [CABANG] · Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P1-S18-L10 | MOVIRA (Tio + R2) | Sekarang aku berjalan! | [EMOTION: Playful (percaya diri polos)] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[playful] Sekarang aku berjalan!` | [UPS] · Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P1-S18-L11 | MOVIRA (Tio + R2) | Ups! Kedua kakiku naik bersama. Waktu berjalan, satu kaki selalu di tanah. | [EMOTION: Terkejut ringan → bingung lucu → Calm] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: satu; bagian aturan diucapkan lambat] | `[surprised] Ups! [confused] Kedua kakiku naik bersama. [pause] [calm] [slowly] Waktu berjalan, SATU kaki selalu di tanah.` | [UPS] · [CABANG] · Durasi ±8 dtk (naskah 7 + jeda tag 0.9) |
| P1-S18-L12 | MOVIRA (Tio + R2) | Hmm, lihat kakiku. Ada yang tetap di tanah? | [EMOTION: Bingung lucu → Curious] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[confused] Hmm, lihat kakiku. [short pause] [curious] Ada yang tetap di tanah?` | [UPS] · [CABANG] · Durasi ±5 dtk (naskah 5 + jeda tag 0.4) |
| P1-S18-L13 | MOVIRA (Tio + R2) | Aku berjalan lagi! | [EMOTION: Happy] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[happy] Aku berjalan lagi!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P1-S18-L14 | MOVIRA (Tio + R2) | Benar! Badanku tegak, lenganku berayun. | [EMOTION: Proud] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[proud] Benar! Badanku tegak, lenganku berayun.` | [CABANG] · Durasi ±4 dtk (naskah 4 + jeda tag 0.0) |
| P1-S18-L15 | MOVIRA (Tio + R2) | Hmm, lihat lagi. Badanku tegak, kan? | [EMOTION: Gentle → Curious] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[gently] Hmm, lihat lagi. [short pause] [curious] Badanku tegak, kan?` | [CABANG] · Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |

### P1-S19 · K-MIS Kepingan Lari (0:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S19-L01 | MOVIRA (Tio + R2) | Aku bisa berlari! Kepingan Lari terkumpul! | [EMOTION: Excited → Proud] [INTENSITY: 4] [DELIVERY: Conversational] [PACE: normal] [Momen keberhasilan] | `[excited] Aku bisa berlari! [proud] Kepingan Lari terkumpul!` | Durasi ±4 dtk (naskah 4 + jeda tag 0.0) |

### P1-S20 · K-POS Peta Pos (3:00)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S20-L01 | MOVIRA (Tio + R2) | Di lapangan ada lima pos. Lihat nomornya. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[calm] Di lapangan ada lima pos. [short pause] Lihat nomornya.` | Durasi ±5 dtk (naskah 5 + jeda tag 0.4) |
| P1-S20-L02 | MOVIRA (Tio + R2) | Pos satu: Jembatan Sempit. Berjalan di jembatan. | [EMOTION: Calm → Warm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [ARTICULATION: nama pos jelas] | `[calm] Pos satu: [short pause] Jembatan Sempit. [pause] [warmly] Berjalan di jembatan.` | Durasi ±6 dtk (naskah 5 + jeda tag 1.3) |
| P1-S20-L03 | MOVIRA (Tio + R2) | Pos dua: Jalan Ular. Berjalan berkelok-kelok. | [EMOTION: Calm → Playful] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] | `[calm] Pos dua: [short pause] Jalan Ular. [pause] [playful] Berjalan berkelok-kelok.` | Durasi ±5 dtk (naskah 4 + jeda tag 1.3) |
| P1-S20-L04 | MOVIRA (Tio + R2) | Pos tiga: Lari Kilat. Berlari secepat kilat! | [EMOTION: Calm → Excited] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[calm] Pos tiga: [short pause] Lari Kilat. [pause] [excited] Berlari secepat kilat!` | Durasi ±6 dtk (naskah 5 + jeda tag 1.3) |
| P1-S20-L05 | MOVIRA (Tio + R2) | Pos empat: Tangga Kapur. Satu kaki, satu kotak. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [RHYTHM: "satu kaki, satu kotak" berirama] | `[calm] Pos empat: [short pause] Tangga Kapur. [pause] [slowly] Satu kaki, satu kotak.` | Durasi ±6 dtk (naskah 5 + jeda tag 1.3) |
| P1-S20-L06 | MOVIRA (Tio + R2) | Pos lima: Pos Guru. Tunjukkan larimu pada Bu Guru atau Pak Guru. | [EMOTION: Calm → Warm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[calm] Pos lima: [short pause] Pos Guru. [pause] [warmly] Tunjukkan larimu pada Bu Guru atau Pak Guru.` | Durasi ±8 dtk (naskah 7 + jeda tag 1.3) |
| P1-S20-L07 | MOVIRA (Tio + R2) | Tim kalian mulai di pos yang ada gambar timnya. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] | `[calm] [slowly] Tim kalian mulai di pos yang ada gambar timnya.` | Durasi ±6 dtk (naskah 6 + jeda tag 0.0) |
| P1-S20-L08 | MOVIRA (Tio + R2) | Kalau ada bunyi tet-tet, pindah ke pos berikutnya. Ikuti panah! | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: panah; "tet-tet" dibaca "tet, tet"] | `[calm] [slowly] Kalau ada bunyi tet-tet, [short pause] pindah ke pos berikutnya. [pause] Ikuti PANAH!` | Durasi ±7 dtk (naskah 6 + jeda tag 1.3) |

### P1-S21 · K-LVL Pilih Level (1:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S21-L01 | MOVIRA (Tio + R2) | Setiap pos punya tiga pilihan bintang. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[calm] Setiap pos punya tiga pilihan bintang.` | Durasi ±4 dtk (naskah 4 + jeda tag 0.0) |
| P1-S21-L02 | MOVIRA (Tio + R2) | Satu bintang: lari sepuluh meter. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] | `[calm] Satu bintang: [short pause] lari sepuluh meter.` | Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P1-S21-L03 | MOVIRA (Tio + R2) | Dua bintang: lari lima belas meter. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] | `[calm] Dua bintang: [short pause] lari lima belas meter.` | Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P1-S21-L04 | MOVIRA (Tio + R2) | Tiga bintang: lari, ambil kantong biji, lalu kembali. | [EMOTION: Playful (menantang)] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] | `[playful] Tiga bintang: [short pause] lari, ambil kantong biji, lalu kembali.` | Durasi ±5 dtk (naskah 5 + jeda tag 0.4) |
| P1-S21-L05 | MOVIRA (Tio + R2) | Mulai dari yang kamu bisa. Berhasil tiga kali? Naik bintang! | [EMOTION: Warm → Curious → Excited] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [Pesan inti diferensiasi; hangat, tidak menekan] | `[warmly] Mulai dari yang kamu bisa. [pause] [curious] Berhasil tiga kali? [excited] Naik bintang!` | Durasi ±7 dtk (naskah 6 + jeda tag 0.9) |
| P1-S21-L06 | MOVIRA (Tio + R2) | Tunjukkan jarimu. Mau mulai dari bintang berapa? | [EMOTION: Warm → Curious] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[warmly] Tunjukkan jarimu. [short pause] [curious] Mau mulai dari bintang berapa?` | Jeda tunggu 3 dtk: siswa menunjukkan jari. · Durasi ±5 dtk (naskah 5 + jeda tag 0.4) |

### P1-S22 · K-AMN Aman di Lapangan (1:00)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S22-L01 | MOVIRA (Tio + R2) | Supaya aman di lapangan, ingat tiga hal. | [EMOTION: Sincere (serius ramah)] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] [PITCH: sedikit lebih rendah] | `[sincerely] Supaya aman di lapangan, ingat tiga hal.` | Durasi ±5 dtk (naskah 5 + jeda tag 0.0) |
| P1-S22-L02 | MOVIRA (Tio + R2) | Jaga jarak dengan teman. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: jarak] | `[calm] [slowly] Jaga JARAK dengan teman.` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P1-S22-L03 | MOVIRA (Tio + R2) | Mata ke depan saat berlari. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: depan] | `[calm] [slowly] Mata ke DEPAN saat berlari.` | Durasi ±4 dtk (naskah 4 + jeda tag 0.0) |
| P1-S22-L04 | MOVIRA (Tio + R2) | Peluit berbunyi? Berhenti! Jadi patung! | [EMOTION: Curious → firm → Playful] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [VOLUME: firm di "Berhenti!" (tidak berteriak)] | `[curious] Peluit berbunyi? [short pause] Berhenti! [playful] Jadi patung!` | Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |

### P1-S23 · K-TUP Penutup (1:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S23-L01 | MOVIRA (Tio + R2) | Hari ini kita belajar berjalan dan berlari. | [EMOTION: Warm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[warmly] Hari ini kita belajar berjalan dan berlari.` | Durasi ±5 dtk (naskah 5 + jeda tag 0.0) |
| P1-S23-L02 | MOVIRA (Tio + R2) | Dua kepingan sudah terkumpul. Lihat, mesinku mulai menyala! | [EMOTION: Proud → Excited (kagum)] [INTENSITY: 3] [DELIVERY: Storytelling] [PACE: normal] | `[proud] Dua kepingan sudah terkumpul. [pause] [excited] Lihat, mesinku mulai menyala!` | Durasi ±6 dtk (naskah 5 + jeda tag 0.9) |
| P1-S23-L03 | MOVIRA (Tio + R2) | Di lapangan, ajari aku lagi, ya! | [EMOTION: Hopeful, Gentle] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[gently] Di lapangan, ajari aku lagi, ya!` | Durasi ±4 dtk (naskah 4 + jeda tag 0.0) |
| P1-S23-L04 | MOVIRA (Tio + R2) | Tunjukkan jempolmu! Sudah paham, ke atas. Sedikit paham, ke samping. Belum paham, ke bawah. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [PAUSE: sedang di setiap pilihan agar anak sempat memilih] | `[calm] [slowly] Tunjukkan jempolmu! [pause] Sudah paham, ke atas. [pause] Sedikit paham, ke samping. [pause] Belum paham, ke bawah.` | Jeda tunggu 3 dtk setelah klip. · Durasi ±11 dtk (naskah 8 + jeda tag 2.7) |
| P1-S23-L05 | MOVIRA (Tio + R2) | Belum paham juga tidak apa-apa. Kita latihan lagi di lapangan! | [EMOTION: Empathetic, Warm → Happy] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] [Menenangkan, menjaga rasa percaya diri] | `[warmly] Belum paham juga tidak apa-apa. [short pause] [happy] Kita latihan lagi di lapangan!` | Durasi ±6 dtk (naskah 6 + jeda tag 0.4) |

### P1-S24 · K-TUP Transisi (0:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P1-S24-L01 | MOVIRA (Tio + R2) | Baris per tim... siap ke lapangan! | [EMOTION: Excited] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [RHYTHM: mengikuti musik berbaris] | `[excited] Baris per tim... [short pause] siap ke lapangan!` | Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P1-S24-L02 | MOVIRA (Tio + R2) | Sampai jumpa di lapangan! Bip-bip! | [EMOTION: Happy → Playful] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[happy] Sampai jumpa di lapangan! [playful] Bip-bip!` | Durasi ±4 dtk (naskah 4 + jeda tag 0.0) |


---

## C. PERTEMUAN 2 — Melompat & Meloncat

### P2-S01 · K-SIN Sinyal Perhatian (0:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S01-L01 | MOVIRA (Tio + R2) | Satu, dua, tiga... mata ke layar! | = P1-S01-L01 | = P1-S01-L01 (pakai file audio yang sama) | [PAKAI ULANG] Jeda tunggu 2 dtk untuk respons siswa. |
| P2-S01-R01 | SISWA | Satu, dua... siap! | — | **tidak di-generate** (diucapkan murid langsung) | Jeda tunggu dicatat di baris sebelumnya |
| P2-S01-L02 | MOVIRA (Tio + R2) | Wah, kalian siap! Bip-bip! | = P1-S01-L02 | = P1-S01-L02 (pakai file audio yang sama) | [PAKAI ULANG] |

### P2-S02 · K-SAL Salam Movira (1:00)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S02-L01 | MOVIRA (Tio + R2) | Bip-bip! Halo lagi, teman-teman! | [EMOTION: Excited] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[excited] Bip-bip! Halo lagi, teman-teman!` | Jeda tunggu 2 dtk untuk P2-S02-R01. · Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P2-S02-R01 | SISWA | Halo, Movir! | — | **tidak di-generate** (diucapkan murid langsung) | Jeda tunggu dicatat di baris sebelumnya |
| P2-S02-L02 | MOVIRA (Tio + R2) | Minggu lalu, kalian mengajariku berjalan dan berlari. Lihat! | [EMOTION: Proud → Excited] [INTENSITY: 3] [DELIVERY: Storytelling] [PACE: normal] [PAUSE: sedang sebelum "Lihat!"] | `[proud] Minggu lalu, kalian mengajariku berjalan dan berlari. [pause] [excited] Lihat!` | Durasi ±6 dtk (naskah 5 + jeda tag 0.9) |
| P2-S02-L03 | MOVIRA (Tio + R2) | Hari ini, ajari aku lagi, ya? | [EMOTION: Hopeful, Gentle] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] [PITCH: naik di "ya?"] | `[gently] Hari ini, ajari aku lagi, ya?` | Jeda tunggu 2 dtk untuk P2-S02-R02. · Durasi ±4 dtk (naskah 4 + jeda tag 0.0) |
| P2-S02-R02 | SISWA | Mau! / Ya! | — | **tidak di-generate** (diucapkan murid langsung) | Jeda tunggu dicatat di baris sebelumnya |

### P2-S03 · K-ATR Aturan Bergambar (1:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S03-L01 | MOVIRA (Tio + R2) | Masih ingat aturan kita? Sentuh gambarnya! | [EMOTION: Curious → Playful] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[curious] Masih ingat aturan kita? [short pause] [playful] Sentuh gambarnya!` | Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P2-S03-L02 | MOVIRA (Tio + R2) | Mata melihat. Tunjuk matamu! | = P1-S03-L02 | = P1-S03-L02 (pakai file audio yang sama) | [PAKAI ULANG] |
| P2-S03-L03 | MOVIRA (Tio + R2) | Telinga mendengar. Pegang telingamu! | = P1-S03-L03 | = P1-S03-L03 (pakai file audio yang sama) | [PAKAI ULANG] |
| P2-S03-L04 | MOVIRA (Tio + R2) | Mulut tenang saat teman bicara. Jari di bibir... sst! | = P1-S03-L04 | = P1-S03-L04 (pakai file audio yang sama) | [PAKAI ULANG] |
| P2-S03-L05 | MOVIRA (Tio + R2) | Tunggu giliran. Tangan di pangkuan. | = P1-S03-L05 | = P1-S03-L05 (pakai file audio yang sama) | [PAKAI ULANG] |
| P2-S03-L06 | MOVIRA (Tio + R2) | Hari ini, menunggu giliran penting sekali. Satu per satu, ya! | [EMOTION: Sincere → Warm] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: penting] | `[sincerely] Hari ini, menunggu giliran PENTING sekali. [pause] [warmly] Satu per satu, ya!` | Durasi ±7 dtk (naskah 6 + jeda tag 0.9) |

### P2-S04 · K-TIM Papan Tim (1:00)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S04-L01 | MOVIRA (Tio + R2) | Tim kalian masih sama. Cari gambar timmu! | [EMOTION: Happy] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[happy] Tim kalian masih sama. [short pause] Cari gambar timmu!` | Durasi ±5 dtk (naskah 5 + jeda tag 0.4) |
| P2-S04-L02 | MOVIRA (Tio + R2) | Tim yang fokus dan saling membantu, dapat bintang! | [EMOTION: Excited] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: bintang] | `[excited] Tim yang fokus dan saling membantu, dapat BINTANG!` | Durasi ±5 dtk (naskah 5 + jeda tag 0.0) |
| P2-S04-L03 | MOVIRA (Tio + R2) | Wah, ada tim yang duduk rapi. Dapat bintang! | = P1-S04-L03 | = P1-S04-L03 (pakai file audio yang sama) | [PAKAI ULANG] |

### P2-S05 · K-MIS Misi 2 (1:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S05-L01 | MOVIRA (Tio + R2) | Lihat! Dua kepingan sudah menyala. Terima kasih! | [EMOTION: Proud → Warm] [INTENSITY: 3] [DELIVERY: Storytelling] [PACE: normal] | `[proud] Lihat! Dua kepingan sudah menyala. [warmly] Terima kasih!` | Durasi ±5 dtk (naskah 5 + jeda tag 0.0) |
| P2-S05-L02 | MOVIRA (Tio + R2) | Hari ini kita cari dua lagi: Kepingan Lompat dan Kepingan Loncat! | [EMOTION: Excited] [INTENSITY: 3] [DELIVERY: Storytelling] [PACE: normal] [ARTICULATION: Lompat vs Loncat harus jelas berbeda] | `[excited] Hari ini kita cari dua lagi: [short pause] Kepingan Lompat dan Kepingan Loncat!` | Durasi ±7 dtk (naskah 7 + jeda tag 0.4) |
| P2-S05-L03 | MOVIRA (Tio + R2) | Ini Kepingan Lompat. | [EMOTION: Happy (kagum)] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[happy] Ini Kepingan Lompat.` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P2-S05-L04 | MOVIRA (Tio + R2) | Ini Kepingan Loncat. | [EMOTION: Excited (kagum)] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[excited] Ini Kepingan Loncat.` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P2-S05-L05 | MOVIRA (Tio + R2) | Lompat dan loncat itu mirip. Tapi ada bedanya! Ayo kita cari tahu. | [EMOTION: Curious → soft → Excited] [INTENSITY: 2] [DELIVERY: Storytelling] [PACE: normal] [Naskah asal: "berbisik penasaran" → diganti soft (bukan whisper) sesuai Bagian B] | `[curious] Lompat dan loncat itu mirip. [pause] [softly] Tapi ada bedanya! [excited] Ayo kita cari tahu.` | [DEF] · Durasi ±8 dtk (naskah 7 + jeda tag 0.9) |

### P2-S06 · K-JDA Jeda Gerak (1:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S06-L01 | MOVIRA (Tio + R2) | Ayo berdiri! Ikuti aku, ya! | = P1-S06-L01 | = P1-S06-L01 (pakai file audio yang sama) | [PAKAI ULANG] |
| P2-S06-L02 | MOVIRA (Tio + R2) | Tepuk tangan! Tepuk, tepuk, tepuk! | = P1-S06-L02 | = P1-S06-L02 (pakai file audio yang sama) | [PAKAI ULANG] |
| P2-S06-L03 | MOVIRA (Tio + R2) | Angkat lutut! Satu, dua, satu, dua! | = P1-S06-L03 | = P1-S06-L03 (pakai file audio yang sama) | [PAKAI ULANG] |
| P2-S06-L04 | MOVIRA (Tio + R2) | Putar lengan! Putar, putar! | = P1-S06-L04 | = P1-S06-L04 (pakai file audio yang sama) | [PAKAI ULANG] |
| P2-S06-L05 | MOVIRA (Tio + R2) | Jinjit! Tinggi... tinggi sekali! | = P1-S06-L05 | = P1-S06-L05 (pakai file audio yang sama) | [PAKAI ULANG] |
| P2-S06-L06 | MOVIRA (Tio + R2) | Hebat! Sekarang duduk lagi, pelan-pelan. | = P1-S06-L06 | = P1-S06-L06 (pakai file audio yang sama) | [PAKAI ULANG] |

### P2-S07 · Ingat-ingat (1:00)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S07-L01 | MOVIRA (Tio + R2) | Ada genangan air di jalan. Bagaimana supaya sepatumu tidak basah? | [EMOTION: Curious] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[curious] Ada genangan air di jalan. [short pause] Bagaimana supaya sepatumu tidak basah?` | Guru menunjuk siswa; jeda tunggu diatur guru. · Durasi ±6 dtk (naskah 6 + jeda tag 0.4) |
| P2-S07-L02 | MOVIRA (Tio + R2) | Pernah lihat katak? Bagaimana katak bergerak? | [EMOTION: Playful → Curious] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[playful] Pernah lihat katak? [short pause] [curious] Bagaimana katak bergerak?` | Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P2-S07-L03 | MOVIRA (Tio + R2) | Wah, kalian pintar menjawab! | [EMOTION: Happy] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[happy] Wah, kalian pintar menjawab!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |

### P2-S08 · K-VID Video Melompat (1:00) — video guru (V-03)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S08-N01 | NARATOR (Mawar) | Ini melompat. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Narration] [PACE: lambat (100–120 kpm)] | `[calm] Ini melompat.` | [DEF] · Durasi ±2 dtk (naskah 2 + jeda tag 0.0) |
| P2-S08-N02 | NARATOR (Mawar) | Satu kaki mendorong tanah. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Narration] [PACE: lambat (100–120 kpm)] [EMPHASIS: satu] | `[calm] [slowly] SATU kaki mendorong tanah.` | [DEF] · Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P2-S08-N03 | NARATOR (Mawar) | Lengan mengayun ke depan dan ke atas. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Narration] [PACE: lambat (100–120 kpm)] | `[calm] [slowly] Lengan mengayun ke depan [short pause] dan ke atas.` | Durasi ±5 dtk (naskah 5 + jeda tag 0.4) |
| P2-S08-N04 | NARATOR (Mawar) | Mendarat dengan dua kaki. Lutut menekuk. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Narration] [PACE: lambat (100–120 kpm)] [EMPHASIS: mendarat] | `[calm] [slowly] MENDARAT dengan dua kaki. [pause] Lutut menekuk.` | Dipakai ulang di P2-S12-N04. · Durasi ±5 dtk (naskah 4 + jeda tag 0.9) |
| P2-S08-N05 | NARATOR (Mawar) | Lihat jejaknya: satu, lalu dua. | [EMOTION: Warm] [INTENSITY: 2] [DELIVERY: Narration] [PACE: lambat (100–120 kpm)] [PAUSE: sedang sebelum angka; EMPHASIS: satu] | `[warmly] Lihat jejaknya: [pause] SATU, [short pause] lalu dua.` | [DEF] · Durasi ±5 dtk (naskah 4 + jeda tag 1.3) |

### P2-S09 · K-KRT Kartu Langkah Melompat (1:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S09-L01 | MOVIRA (Tio + R2) | Ada tiga langkah melompat. Sentuh kartunya! | [EMOTION: Playful] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[playful] Ada tiga langkah melompat. [short pause] Sentuh kartunya!` | Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P2-S09-L02 | MOVIRA (Tio + R2) | Satu: Satu Kaki. Satu kaki mendorong tanah. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: satu (kalimat kedua)] | `[calm] [slowly] Satu: Satu Kaki. [pause] SATU kaki mendorong tanah.` | [DEF] · Durasi ±6 dtk (naskah 5 + jeda tag 0.9) |
| P2-S09-L03 | MOVIRA (Tio + R2) | Dua: Ayun. Lengan ayun ke depan, ke atas! | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: ayun] | `[calm] [slowly] Dua: AYUN. [pause] Lengan ayun ke depan, [short pause] ke atas!` | Durasi ±6 dtk (naskah 5 + jeda tag 1.3) |
| P2-S09-L04 | MOVIRA (Tio + R2) | Tiga: Mendarat. Dua kaki, lutut menekuk. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: mendarat] | `[calm] [slowly] Tiga: MENDARAT. [pause] Dua kaki, [short pause] lutut menekuk.` | Durasi ±5 dtk (naskah 4 + jeda tag 1.3) |

### P2-S10 · K-TIR Tiru di Tempat: Melompat (1:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S10-L01 | MOVIRA (Tio + R2) | Ayo melompat kecil di tempat. Kecil saja, ya! | [EMOTION: Excited → Gentle] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [Nada hati-hati di kalimat kedua] | `[excited] Ayo melompat kecil di tempat. [pause] [gently] Kecil saja, ya!` | Durasi ±6 dtk (naskah 5 + jeda tag 0.9) |
| P2-S10-L02 | MOVIRA (Tio + R2) | Satu kaki... hop! Mendarat dua kaki. | [EMOTION: Playful] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: dua; "hop" pendek] | `[playful] [slowly] Satu kaki... hop! [pause] Mendarat DUA kaki.` | Durasi ±5 dtk (naskah 4 + jeda tag 0.9) |
| P2-S10-L03 | MOVIRA (Tio + R2) | Aku coba, ya! Hop... eh, eh, eh! | [EMOTION: Proud (percaya diri) → terkejut ringan] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] ["eh, eh, eh" lucu, bukan panik] | `[proud] Aku coba, ya! [playful] Hop... [surprised] eh, eh, eh!` | [UPS] · Durasi ±5 dtk (naskah 5 + jeda tag 0.0) |
| P2-S10-L04 | MOVIRA (Tio + R2) | Ups! Aku mendarat dengan satu kaki. Jadi goyang. Harusnya berapa kaki? | [EMOTION: Terkejut ringan → bingung lucu → Curious] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: satu; PITCH: naik di pertanyaan] | `[surprised] Ups! [confused] Aku mendarat dengan SATU kaki. [short pause] Jadi goyang. [pause] [curious] Harusnya berapa kaki?` | [UPS] Jeda tunggu 3 dtk untuk P2-S10-R01 ("Dua!"). · Durasi ±8 dtk (naskah 7 + jeda tag 1.3) |
| P2-S10-R01 | SISWA | Dua! | — | **tidak di-generate** (diucapkan murid langsung) | Jeda tunggu dicatat di baris sebelumnya |
| P2-S10-L05 | MOVIRA (Tio + R2) | Dua kaki! Hop... Bip! Aku tidak goyang lagi! | [EMOTION: Relieved → Playful → Proud] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[relieved] Dua kaki! [playful] Hop... [proud] Bip! Aku tidak goyang lagi!` | Durasi ±5 dtk (naskah 5 + jeda tag 0.0) |
| P2-S10-L06 | MOVIRA (Tio + R2) | Sekali lagi semua! Satu kaki... hop! Lutut menekuk! | [EMOTION: Excited] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: menekuk] | `[excited] Sekali lagi semua! [slowly] Satu kaki... hop! [pause] Lutut MENEKUK!` | Durasi ±6 dtk (naskah 5 + jeda tag 0.9) |

### P2-S11 · K-MIS Kepingan Lompat (0:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S11-L01 | MOVIRA (Tio + R2) | Kepingan Lompat terkumpul! Terima kasih, teman-teman! | [EMOTION: Excited → Warm] [INTENSITY: 4] [DELIVERY: Conversational] [PACE: normal] [Level 4 hanya di kalimat pertama] | `[excited] Kepingan Lompat terkumpul! [warmly] Terima kasih, teman-teman!` | Durasi ±4 dtk (naskah 4 + jeda tag 0.0) |

### P2-S12 · K-VID Video Meloncat (1:00) — video guru (V-04)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S12-N01 | NARATOR (Mawar) | Ini meloncat. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Narration] [PACE: lambat (100–120 kpm)] | `[calm] Ini meloncat.` | [DEF] · Durasi ±2 dtk (naskah 2 + jeda tag 0.0) |
| P2-S12-N02 | NARATOR (Mawar) | Siap: lutut menekuk, lengan ke belakang. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Narration] [PACE: lambat (100–120 kpm)] [PAUSE: pendek di tiap bagian] | `[calm] [slowly] Siap: [short pause] lutut menekuk, [short pause] lengan ke belakang.` | Durasi ±5 dtk (naskah 4 + jeda tag 0.8) |
| P2-S12-N03 | NARATOR (Mawar) | Kedua kaki mendorong tanah bersama-sama. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Narration] [PACE: lambat (100–120 kpm)] [EMPHASIS: kedua] | `[calm] [slowly] KEDUA kaki mendorong tanah bersama-sama.` | [DEF] · Durasi ±4 dtk (naskah 4 + jeda tag 0.0) |
| P2-S12-N04 | NARATOR (Mawar) | Mendarat dengan dua kaki. Lutut menekuk. | = P2-S08-N04 | = P2-S08-N04 (pakai file audio yang sama) | [PAKAI ULANG] |
| P2-S12-N05 | NARATOR (Mawar) | Lihat jejaknya: dua, lalu dua. | [EMOTION: Warm] [INTENSITY: 2] [DELIVERY: Narration] [PACE: lambat (100–120 kpm)] [EMPHASIS: dua (pertama)] | `[warmly] Lihat jejaknya: [pause] DUA, [short pause] lalu dua.` | [DEF] · Durasi ±5 dtk (naskah 4 + jeda tag 1.3) |

### P2-S13 · K-KRT Kartu Langkah Meloncat (1:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S13-L01 | MOVIRA (Tio + R2) | Sekarang tiga langkah meloncat! | [EMOTION: Excited] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[excited] Sekarang tiga langkah meloncat!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P2-S13-L02 | MOVIRA (Tio + R2) | Satu: Tekuk. Lutut menekuk, lengan ke belakang. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: tekuk] | `[calm] [slowly] Satu: TEKUK. [pause] Lutut menekuk, lengan ke belakang.` | Durasi ±6 dtk (naskah 5 + jeda tag 0.9) |
| P2-S13-L03 | MOVIRA (Tio + R2) | Dua: Dua Kaki. Ayun lengan, dua kaki mendorong bersama! | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: dua (kalimat kedua)] | `[calm] [slowly] Dua: Dua Kaki. [pause] Ayun lengan, [short pause] DUA kaki mendorong bersama!` | [DEF] · Durasi ±7 dtk (naskah 6 + jeda tag 1.3) |
| P2-S13-L04 | MOVIRA (Tio + R2) | Tiga: Mendarat. Dua kaki, lutut menekuk. Diam seperti patung. | [EMOTION: Calm → Playful] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: mendarat] | `[calm] [slowly] Tiga: MENDARAT. [pause] Dua kaki, lutut menekuk. [pause] [playful] Diam seperti patung.` | Durasi ±8 dtk (naskah 6 + jeda tag 1.8) |

### P2-S14 · K-TIR Tiru di Tempat: Meloncat (1:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S14-L01 | MOVIRA (Tio + R2) | Loncat kecil di tempat. Pelan saja, ya! | [EMOTION: Excited → Gentle] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[excited] Loncat kecil di tempat. [short pause] [gently] Pelan saja, ya!` | Durasi ±5 dtk (naskah 5 + jeda tag 0.4) |
| P2-S14-L02 | MOVIRA (Tio + R2) | Tekuk... ayun... loncat! Mendarat! | [EMOTION: Playful] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [RHYTHM: tiga ketukan rata] | `[playful] [slowly] Tekuk... ayun... loncat! [short pause] Mendarat!` | Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P2-S14-L03 | MOVIRA (Tio + R2) | Lagi! Tekuk... ayun... loncat! | [EMOTION: Playful] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [RHYTHM: sama dengan L02] | `[playful] Lagi! [slowly] Tekuk... ayun... loncat!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P2-S14-L04 | MOVIRA (Tio + R2) | Patung! Kalian mendarat dengan dua kaki. Hebat! | [EMOTION: Playful → Proud] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: dua] | `[playful] Patung! [pause] [proud] Kalian mendarat dengan DUA kaki. Hebat!` | Durasi ±6 dtk (naskah 5 + jeda tag 0.9) |
| P2-S14-L05 | MOVIRA (Tio + R2) | Duduk pelan-pelan, ya. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [Menenangkan] | `[calm] [slowly] Duduk pelan-pelan, ya.` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |

### P2-S15 · K-SIN Sinyal (reset) (0:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S15-L01 | MOVIRA (Tio + R2) | Satu, dua, tiga... mata ke layar! | = P1-S01-L01 | = P1-S01-L01 (pakai file audio yang sama) | [PAKAI ULANG] |

### P2-S16 · K-JJK Jejak Kakiku (2:00)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S16-L01 | MOVIRA (Tio + R2) | Lihat jejak kaki ini! | [EMOTION: Curious] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[curious] Lihat jejak kaki ini!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P2-S16-L02 | MOVIRA (Tio + R2) | Satu kaki, lalu dua kaki. Ini jejak melompat. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: melompat] | `[calm] [slowly] Satu kaki, [short pause] lalu dua kaki. [pause] Ini jejak MELOMPAT.` | [DEF] · Durasi ±6 dtk (naskah 5 + jeda tag 1.3) |
| P2-S16-L03 | MOVIRA (Tio + R2) | Dua kaki, lalu dua kaki. Ini jejak meloncat. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: meloncat] | `[calm] [slowly] Dua kaki, [short pause] lalu dua kaki. [pause] Ini jejak MELONCAT.` | [DEF] · Durasi ±6 dtk (naskah 5 + jeda tag 1.3) |
| P2-S16-L04 | MOVIRA (Tio + R2) | Sentuh jejak melompat! | [EMOTION: Playful (menantang)] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: melompat] | `[playful] Sentuh jejak MELOMPAT!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P2-S16-L05 | MOVIRA (Tio + R2) | Ya! Melompat: satu, lalu dua. | [EMOTION: Happy] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[happy] Ya! [short pause] Melompat: satu, lalu dua.` | [DEF] · [CABANG] · Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P2-S16-L06 | MOVIRA (Tio + R2) | Sentuh jejak meloncat! | [EMOTION: Playful (menantang)] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: meloncat] | `[playful] Sentuh jejak MELONCAT!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P2-S16-L07 | MOVIRA (Tio + R2) | Ya! Meloncat: dua, lalu dua. | [EMOTION: Happy] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[happy] Ya! [short pause] Meloncat: dua, lalu dua.` | [DEF] · [CABANG] · Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P2-S16-L08 | MOVIRA (Tio + R2) | Hampir! Hitung jejak pertamanya. Satu, atau dua? | [EMOTION: Gentle → Curious] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] | `[gently] Hampir! [short pause] Hitung jejak pertamanya. [pause] [curious] Satu, atau dua?` | [CABANG] · Durasi ±6 dtk (naskah 5 + jeda tag 1.3) |
| P2-S16-L09 | MOVIRA (Tio + R2) | Ingat, ya. Melompat mulai dari satu kaki. Meloncat mulai dari dua kaki. | [EMOTION: Sincere] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [Kalimat kunci K2; EMPHASIS: satu, dua] | `[sincerely] Ingat, ya. [pause] [slowly] Melompat mulai dari SATU kaki. [pause] Meloncat mulai dari DUA kaki.` | [DEF] · Durasi ±9 dtk (naskah 7 + jeda tag 1.8) |

### P2-S17 · K-GM4 Pasangkan Jejak (4:00)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S17-L01 | MOVIRA (Tio + R2) | Ayo main Pasangkan Jejak! Lihat gerakannya, lalu seret ke jejak yang cocok. | [EMOTION: Excited → Calm] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [Instruksi lebih pelan] | `[excited] Ayo main Pasangkan Jejak! [pause] [calm] Lihat gerakannya, [short pause] lalu seret ke jejak yang cocok.` | Durasi ±8 dtk (naskah 7 + jeda tag 1.3) |
| P2-S17-L02 | MOVIRA (Tio + R2) | Gerak ini cocok dengan jejak yang mana? Diskusi dulu! | [EMOTION: Curious → Playful] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[curious] Gerak ini cocok dengan jejak yang mana? [short pause] [playful] Diskusi dulu!` | Timer diskusi 10 dtk. · Durasi ±6 dtk (naskah 6 + jeda tag 0.4) |
| P2-S17-L03 | MOVIRA (Tio + R2) | Betul! Satu kaki mendorong. Jejaknya satu, lalu dua. | [EMOTION: Happy → Calm] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: satu] | `[happy] Betul! SATU kaki mendorong. [short pause] [calm] Jejaknya satu, lalu dua.` | [DEF] · [CABANG] · Durasi ±5 dtk (naskah 5 + jeda tag 0.4) |
| P2-S17-L04 | MOVIRA (Tio + R2) | Hebat! Katak memakai dua kaki. Jejaknya dua, lalu dua. | [EMOTION: Excited → Calm] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: dua] | `[excited] Hebat! Katak memakai DUA kaki. [short pause] [calm] Jejaknya dua, lalu dua.` | [DEF] · [CABANG] · Durasi ±6 dtk (naskah 6 + jeda tag 0.4) |
| P2-S17-L05 | MOVIRA (Tio + R2) | Betul! Dua kaki bersama masuk simpai. Dua, lalu dua. | [EMOTION: Happy → Calm] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[happy] Betul! Dua kaki bersama masuk simpai. [short pause] [calm] Dua, lalu dua.` | [DEF] · [CABANG] · Durasi ±6 dtk (naskah 6 + jeda tag 0.4) |
| P2-S17-L06 | MOVIRA (Tio + R2) | Pintar! Lari dulu, lalu satu kaki mendorong. Satu, lalu dua. | [EMOTION: Proud → Calm] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: satu] | `[proud] Pintar! Lari dulu, lalu SATU kaki mendorong. [short pause] [calm] Satu, lalu dua.` | [DEF] · [CABANG] · Durasi ±6 dtk (naskah 6 + jeda tag 0.4) |
| P2-S17-L07 | MOVIRA (Tio + R2) | Betul! Dua kaki dari garis. Dua, lalu dua. | [EMOTION: Happy → Calm] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[happy] Betul! Dua kaki dari garis. [short pause] [calm] Dua, lalu dua.` | [DEF] · [CABANG] · Durasi ±5 dtk (naskah 5 + jeda tag 0.4) |
| P2-S17-L08 | MOVIRA (Tio + R2) | Hampir! Lihat kakinya waktu mulai. Satu, atau dua? | [EMOTION: Gentle → Curious] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] | `[gently] Hampir! [short pause] Lihat kakinya waktu mulai. [pause] [curious] Satu, atau dua?` | [CABANG] · Durasi ±6 dtk (naskah 5 + jeda tag 1.3) |

### P2-S18 · K-GM3 Susun Langkah (4:00)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S18-L01 | MOVIRA (Tio + R2) | Ayo main Susun Langkah! Kartunya tercampur. Seret ke nomor satu, dua, tiga. | [EMOTION: Excited → Playful → Calm] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [Instruksi di akhir lambat] | `[excited] Ayo main Susun Langkah! [short pause] [playful] Kartunya tercampur. [pause] [calm] Seret ke nomor satu, dua, tiga.` | Durasi ±8 dtk (naskah 7 + jeda tag 1.3) |
| P2-S18-L02 | MOVIRA (Tio + R2) | Susun langkah meloncat! | [EMOTION: Playful (menantang)] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: meloncat] | `[playful] Susun langkah MELONCAT!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P2-S18-L03 | MOVIRA (Tio + R2) | Urutannya benar! Tekuk, dua kaki, mendarat. | [EMOTION: Proud → Calm] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [Urutan diucapkan berirama] | `[proud] Urutannya benar! [short pause] [calm] Tekuk, dua kaki, mendarat.` | [CABANG] · Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P2-S18-L04 | MOVIRA (Tio + R2) | Susun langkah melompat! | [EMOTION: Playful (menantang)] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: melompat] | `[playful] Susun langkah MELOMPAT!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P2-S18-L05 | MOVIRA (Tio + R2) | Urutannya benar! Satu kaki, ayun, mendarat. | [EMOTION: Happy → Calm] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[happy] Urutannya benar! [short pause] [calm] Satu kaki, ayun, mendarat.` | [CABANG] · Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P2-S18-L06 | MOVIRA (Tio + R2) | Susun langkah berlari! | [EMOTION: Playful (menantang)] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: berlari] | `[playful] Susun langkah BERLARI!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P2-S18-L07 | MOVIRA (Tio + R2) | Urutannya benar! Tekuk, ayun, terbang. | [EMOTION: Excited → Calm] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[excited] Urutannya benar! [short pause] [calm] Tekuk, ayun, terbang.` | [CABANG] · Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P2-S18-L08 | MOVIRA (Tio + R2) | Susun langkah berjalan! | [EMOTION: Playful (menantang)] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] [EMPHASIS: berjalan] | `[playful] Susun langkah BERJALAN!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.0) |
| P2-S18-L09 | MOVIRA (Tio + R2) | Urutannya benar! Tegak, ayun, tapak. | [EMOTION: Happy → Calm] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: normal] | `[happy] Urutannya benar! [short pause] [calm] Tegak, ayun, tapak.` | [CABANG] · Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P2-S18-L10 | MOVIRA (Tio + R2) | Hampir! Mulai dari yang pertama. Apa yang kita lakukan dulu? | [EMOTION: Gentle → Curious] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] | `[gently] Hampir! [short pause] Mulai dari yang pertama. [pause] [curious] Apa yang kita lakukan dulu?` | [CABANG] · Durasi ±7 dtk (naskah 6 + jeda tag 1.3) |

### P2-S19 · K-MIS Kepingan Loncat (0:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S19-L01 | MOVIRA (Tio + R2) | Aku bisa meloncat! Kepingan Loncat terkumpul! | [EMOTION: Excited → Proud] [INTENSITY: 4] [DELIVERY: Conversational] [PACE: normal] [Momen keberhasilan] | `[excited] Aku bisa meloncat! [proud] Kepingan Loncat terkumpul!` | Durasi ±4 dtk (naskah 4 + jeda tag 0.0) |

### P2-S20 · K-POS Peta Pos (3:00)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S20-L01 | MOVIRA (Tio + R2) | Di lapangan ada lima pos. Lihat nomornya. | = P1-S20-L01 | = P1-S20-L01 (pakai file audio yang sama) | [PAKAI ULANG] |
| P2-S20-L02 | MOVIRA (Tio + R2) | Pos satu: Lompat Sungai. Satu kaki mendorong, lewati sungainya! | [EMOTION: Calm → Excited] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: satu] | `[calm] Pos satu: [short pause] Lompat Sungai. [pause] [excited] SATU kaki mendorong, lewati sungainya!` | [DEF] · Durasi ±7 dtk (naskah 6 + jeda tag 1.3) |
| P2-S20-L03 | MOVIRA (Tio + R2) | Pos dua: Loncat Simpai. Dua kaki masuk lingkaran! | [EMOTION: Calm → Playful] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: dua] | `[calm] Pos dua: [short pause] Loncat Simpai. [pause] [playful] DUA kaki masuk lingkaran!` | [DEF] · Durasi ±6 dtk (naskah 5 + jeda tag 1.3) |
| P2-S20-L04 | MOVIRA (Tio + R2) | Pos tiga: Loncat Katak. Loncat seperti katak di sepanjang garis! | [EMOTION: Calm → Playful] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[calm] Pos tiga: [short pause] Loncat Katak. [pause] [playful] Loncat seperti katak di sepanjang garis!` | Durasi ±7 dtk (naskah 6 + jeda tag 1.3) |
| P2-S20-L05 | MOVIRA (Tio + R2) | Pos empat: Lompat Kardus. Lompati kardus yang rendah. | [EMOTION: Calm → Warm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] | `[calm] Pos empat: [short pause] Lompat Kardus. [pause] [warmly] Lompati kardus yang rendah.` | Durasi ±6 dtk (naskah 5 + jeda tag 1.3) |
| P2-S20-L06 | MOVIRA (Tio + R2) | Pos lima: Pos Guru. Tunjukkan loncatanmu pada Bu Guru atau Pak Guru. | [EMOTION: Calm → Warm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[calm] Pos lima: [short pause] Pos Guru. [pause] [warmly] Tunjukkan loncatanmu pada Bu Guru atau Pak Guru.` | Durasi ±8 dtk (naskah 7 + jeda tag 1.3) |
| P2-S20-L07 | MOVIRA (Tio + R2) | Tim kalian mulai di pos yang ada gambar timnya. | = P1-S20-L07 | = P1-S20-L07 (pakai file audio yang sama) | [PAKAI ULANG] |
| P2-S20-L08 | MOVIRA (Tio + R2) | Kalau ada bunyi tet-tet, pindah ke pos berikutnya. Ikuti panah! | = P1-S20-L08 | = P1-S20-L08 (pakai file audio yang sama) | [PAKAI ULANG] |

### P2-S21 · K-LVL Pilih Level (1:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S21-L01 | MOVIRA (Tio + R2) | Setiap pos punya tiga pilihan bintang. | = P1-S21-L01 | = P1-S21-L01 (pakai file audio yang sama) | [PAKAI ULANG] |
| P2-S21-L02 | MOVIRA (Tio + R2) | Satu bintang: sungai kecil. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] | `[calm] Satu bintang: [short pause] sungai kecil.` | Durasi ±3 dtk (naskah 3 + jeda tag 0.4) |
| P2-S21-L03 | MOVIRA (Tio + R2) | Dua bintang: sungai sedang. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] | `[calm] Dua bintang: [short pause] sungai sedang.` | Durasi ±3 dtk (naskah 3 + jeda tag 0.4) |
| P2-S21-L04 | MOVIRA (Tio + R2) | Tiga bintang: sungai lebar! | [EMOTION: Playful (menantang)] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: lebar] | `[playful] Tiga bintang: [short pause] sungai LEBAR!` | Durasi ±3 dtk (naskah 3 + jeda tag 0.4) |
| P2-S21-L05 | MOVIRA (Tio + R2) | Mulai dari yang kamu bisa. Berhasil tiga kali? Naik bintang! | = P1-S21-L05 | = P1-S21-L05 (pakai file audio yang sama) | [PAKAI ULANG] |
| P2-S21-L06 | MOVIRA (Tio + R2) | Tunjukkan jarimu. Mau mulai dari bintang berapa? | = P1-S21-L06 | = P1-S21-L06 (pakai file audio yang sama) | [PAKAI ULANG] |

### P2-S22 · K-AMN Aman di Lapangan (1:00)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S22-L01 | MOVIRA (Tio + R2) | Supaya aman di lapangan, ingat tiga hal. | = P1-S22-L01 | = P1-S22-L01 (pakai file audio yang sama) | [PAKAI ULANG] |
| P2-S22-L02 | MOVIRA (Tio + R2) | Satu per satu. Tunggu teman selesai mendarat. | [EMOTION: Sincere] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] | `[sincerely] [slowly] Satu per satu. [pause] Tunggu teman selesai mendarat.` | Durasi ±6 dtk (naskah 5 + jeda tag 0.9) |
| P2-S22-L03 | MOVIRA (Tio + R2) | Mendarat dengan dua kaki, lutut menekuk. | [EMOTION: Calm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [EMPHASIS: dua] | `[calm] [slowly] Mendarat dengan DUA kaki, [short pause] lutut menekuk.` | Durasi ±4 dtk (naskah 4 + jeda tag 0.4) |
| P2-S22-L04 | MOVIRA (Tio + R2) | Peluit berbunyi? Berhenti! Jadi patung! | = P1-S22-L04 | = P1-S22-L04 (pakai file audio yang sama) | [PAKAI ULANG] |

### P2-S23 · K-TUP Penutup (1:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S23-L01 | MOVIRA (Tio + R2) | Hari ini kita belajar melompat dan meloncat. | [EMOTION: Warm] [INTENSITY: 2] [DELIVERY: Conversational] [PACE: normal] | `[warmly] Hari ini kita belajar melompat dan meloncat.` | Durasi ±5 dtk (naskah 5 + jeda tag 0.0) |
| P2-S23-L02 | MOVIRA (Tio + R2) | Empat kepingan sudah terkumpul! Mesinku makin terang! | [EMOTION: Excited → Proud] [INTENSITY: 3] [DELIVERY: Storytelling] [PACE: normal] | `[excited] Empat kepingan sudah terkumpul! [proud] Mesinku makin terang!` | Durasi ±5 dtk (naskah 5 + jeda tag 0.0) |
| P2-S23-L03 | MOVIRA (Tio + R2) | Ingat, ya: melompat, satu kaki dulu. Meloncat, dua kaki. | [EMOTION: Sincere] [INTENSITY: 3] [DELIVERY: Conversational] [PACE: lambat (100–120 kpm)] [Pengulangan kalimat kunci; EMPHASIS: satu, dua] | `[sincerely] Ingat, ya: [pause] [slowly] melompat, SATU kaki dulu. [pause] Meloncat, DUA kaki.` | [DEF] · Durasi ±8 dtk (naskah 6 + jeda tag 1.8) |
| P2-S23-L04 | MOVIRA (Tio + R2) | Di lapangan, ajari aku lagi, ya! | = P1-S23-L03 | = P1-S23-L03 (pakai file audio yang sama) | [PAKAI ULANG] |
| P2-S23-L05 | MOVIRA (Tio + R2) | Tunjukkan jempolmu! Sudah paham, ke atas. Sedikit paham, ke samping. Belum paham, ke bawah. | = P1-S23-L04 | = P1-S23-L04 (pakai file audio yang sama) | [PAKAI ULANG] |
| P2-S23-L06 | MOVIRA (Tio + R2) | Belum paham juga tidak apa-apa. Kita latihan lagi di lapangan! | = P1-S23-L05 | = P1-S23-L05 (pakai file audio yang sama) | [PAKAI ULANG] |

### P2-S24 · K-TUP Transisi (0:30)

| ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan |
|---|---|---|---|---|---|
| P2-S24-L01 | MOVIRA (Tio + R2) | Baris per tim... siap ke lapangan! | = P1-S24-L01 | = P1-S24-L01 (pakai file audio yang sama) | [PAKAI ULANG] |
| P2-S24-L02 | MOVIRA (Tio + R2) | Sampai jumpa di lapangan! Bip-bip! | = P1-S24-L02 | = P1-S24-L02 (pakai file audio yang sama) | [PAKAI ULANG] |

---

## D. Ringkasan sebaran emosi dan arah

Dihitung dari baris yang di-generate (tanpa baris pakai ulang dan baris siswa). "Tag emosi pembuka" = tag pertama tiap baris; "semua tag emosi" = setiap kemunculan tag emosi (satu baris bisa berpindah emosi).

### D.1 Jumlah baris beranotasi

| | Pertemuan 1 | Pertemuan 2 | Total |
|---|---|---|---|
| Baris di-generate (diberi arahan lengkap) | 121 (Movira 113, narator 8) | 85 (Movira 76, narator 9) | **206** |
| Baris pakai ulang (merujuk ID asal) | 1 | 28 | 29 |
| Baris siswa (tidak di-generate) | 4 | 4 | 8 |
| Baris [UPS] | 8 | 2 | 10 |
| Pace lambat / normal | 44 / 77 | 36 / 49 | 80 / 126 |
| Intensitas 2 / 3 / 4 | 64 / 53 / 4 | 41 / 42 / 2 | 105 / 95 / 6 |

### D.2 Tag emosi pembuka per baris

| Tag | P1 | P2 | Dipakai untuk |
|---|---|---|---|
| `[calm]` | 31 | 24 | Instruksi gerak, kartu langkah, narator, nama pos |
| `[excited]` | 19 | 15 | Ajakan, sorakan, kepingan terkumpul |
| `[happy]` | 18 | 10 | Umpan balik benar, sapaan |
| `[playful]` | 11 | 13 | Jeda gerak, tantangan game, peragaan Movira |
| `[proud]` | 9 | 5 | Keberhasilan, pujian |
| `[curious]` | 9 | 5 | Pertanyaan ke kelas |
| `[warmly]` | 8 | 3 | Narator, terima kasih, penutup |
| `[gently]` | 5 | 4 | "Hampir!", permintaan Movira |
| `[sincerely]` | 3 | 4 | Aturan aman, kalimat kunci |
| `[confused]` | 3 | 0 | [UPS] bingung lucu |
| `[surprised]` | 2 | 1 | [UPS] terkejut ringan |
| `[softly]` | 2 | 0 | Cerita Pulau Gerak, malu-malu |
| `[relieved]` | 1 | 1 | Lega setelah diajari |

### D.3 Semua kemunculan tag emosi

| Tag | P1 | P2 |
|---|---|---|
| calm | 38 | 35 |
| excited | 26 | 18 |
| happy | 21 | 10 |
| playful | 22 | 21 |
| curious | 17 | 10 |
| proud | 13 | 9 |
| warmly | 13 | 8 |
| gently | 7 | 6 |
| confused | 5 | 1 |
| sincerely | 3 | 4 |
| surprised | 3 | 2 |
| softly | 3 | 1 |
| relieved | 1 | 1 |
| giggles | 1 | 0 |

**Catatan keseimbangan:** `[calm]` paling banyak karena sesuai Bagian B (instruksi lambat dan jelas); hampir semua baris calm diapit tag emosi lain di baris yang sama atau baris sekitarnya, sehingga dinamika tetap terjaga. Tidak ada tag emosi negatif. P2 lebih sedikit [UPS] dan lebih banyak `[playful]` (tantangan game jejak).

---

## E. Usulan 4 baris uji (bandingkan dengan versi tanpa arahan)

Tujuan: membandingkan **teks asli tanpa tag** vs **teks kirim beranotasi** dengan suara yang sama, sebelum generate massal. Setiap baris = 2 generate (tanpa arahan + dengan arahan) → **8 generate**. **Wajib izin pemilik dulu** (memakai kredit).

| No | ID | Pembicara | Alasan dipilih | Teks kirim eleven_v4 | Karakter (dengan tag / tanpa tag) |
|---|---|---|---|---|---|
| 1 | P1-S10-L02 | MOVIRA (Tio) | Mewakili [UPS]: playful → terkejut ringan → bingung lucu, jeda, penekanan; juga contoh di panduan | `[playful] Jalan, jalan... [surprised] Eh? [pause] [confused] Kok badanku KAKU begini?` | 85 / 45 |
| 2 | P1-S18-L08 | MOVIRA (Tio) | Mewakili keberhasilan: Proud → Excited level 4 ("Horeee!"), untuk cek tidak berlebihan | `[proud] Benar! Lenganku menekuk dan berayun. [excited] Horeee!` | 62 / 44 |
| 3 | P1-S08-N03 | NARATOR (Mawar) | Mewakili instruksi gerak lambat dengan dua jeda dan kata kunci BERPITA | `[calm] [slowly] Lengan berayun. [pause] Kaki BERPITA maju, [short pause] tangan tanpa pita ikut maju.` | 101 / 63 |
| 4 | P2-S08-N05 | NARATOR (Mawar) | Mewakili penekanan angka jejak (inti K2) dengan nada hangat | `[warmly] Lihat jejaknya: [pause] SATU, [short pause] lalu dua.` | 62 / 31 |
| | | | | **Jumlah 4 baris** | **310 / 183** |

Perkiraan untuk uji perbandingan: versi dengan arahan ±310 karakter + versi tanpa arahan ±183 karakter = **±493 karakter** (bila tag ikut dihitung). Efek R2 diterapkan pada kedua versi Movira agar perbandingan adil.

Hal yang didengar saat membandingkan: (1) apakah emosi berpindah alami, bukan meloncat; (2) apakah jeda cukup untuk anak meniru; (3) apakah huruf besar terdengar sebagai penekanan, bukan teriakan; (4) apakah "Ups" dan "Eh?" terdengar lucu, bukan takut; (5) kejelasan "berpita", "satu", "dua".

### E.1 Total untuk generate penuh (setelah uji disetujui)

| | P1 | P2 | Total |
|---|---|---|---|
| Karakter teks kirim (dengan tag) | 7.559 | 5.845 | **13.404** |
| Karakter tanpa tag (= naskah v2) | 4.767 | 3.621 | **8.388** |
| Perubahan dari v1 (dengan tag / tanpa tag) | +60 / +27 | 0 / 0 | **+60 / +27** |

---

✅ **Butuh approval:** naskah beranotasi suara P1–P2 (206 baris diberi arahan, 29 rujukan pakai ulang, 8 baris siswa) dan usulan 4 baris uji — balas "lanjut", "revisi: ...", atau "stop".
