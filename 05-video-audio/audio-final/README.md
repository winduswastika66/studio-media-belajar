# Audio Final — Suara Game & Efek Bunyi P1–P2

- **Sasaran:** aplikasi Mode Kelas PJOK SD Fase A kelas 1–2 (bagian game P1-S16 s.d. S18 dan P2-S16 s.d. S18)
- **Status:** menunggu approval (hasil dengar perlu dicek pemilik)
- **Tanggal:** 28 November 2026
- **Dibuat dengan:** ElevenLabs. Suara: model `eleven_v4`. Efek bunyi: model `eleven_text_to_sound_v2`.
- **Label wajib saat dipublikasikan:** **Suara dan efek bunyi dibuat dengan AI (ElevenLabs).**
- **Flow ElevenLabs:** "Suara game P1-P2" (flow_id `GXVPUWy4ZaNbFtzleI32`)
- **Izin kredit:** pilihan "A. Hemat" yang disetujui pemilik (±5.400 kredit): 1 take per baris (generations_count = 1) dan 6 efek bunyi × 4 variasi (default).
- **Sumber teks:** kolom "Teks kirim eleven_v4" di `03-materi/2026-11-28_naskah-beranotasi-suara-p1-p2_v2.md`, disalin persis bersama tag-nya. Ditambah 1 baris BARU yang disetujui pemilik (GM-UMUM-L01).

## Ringkasan kredit

| Bagian | Jumlah generate | Kredit |
|---|---|---|
| Suara Movira (TTS, 1 take/baris) | 65 | 4159 |
| Efek bunyi (6 jenis × 4 variasi) | 24 | 408 |
| **Total** | **89** | **4567** |

Catatan: 1 estimasi biaya (`estimate_only`) dijalankan dulu, gratis (tidak ditagih). Tarif TTS ternyata ±1 kredit per karakter, tag ikut dihitung. Tidak ada generate ulang.

## Pemrosesan
- **Movira (semua 65 baris):** file mentah dari ElevenLabs disimpan di `mentah/<ID>.mp3`. Setelah itu diberi efek robot **R2** dengan resep ffmpeg di `05-video-audio/contoh-suara/README.md`, dipakai persis apa adanya (termasuk `loudnorm`). Hasilnya: `aplikasi/audio/<ID>.mp3`, mono 44,1 kHz.
- **Narator:** di bagian game ini **tidak ada baris narator**, jadi tidak ada file narator.
- **Efek bunyi:** semua variasi dinormalisasi dengan `loudnorm` (tanpa R2) lalu disimpan di `sfx-variasi/`. Untuk sementara, **variasi v1** disalin ke `aplikasi/audio/sfx/`. Pemilik bisa menggantinya dengan variasi lain.

## Baris yang tidak di-generate
- **Baris siswa (-R):** di bagian game ini tidak ada.
- **Baris [PAKAI ULANG]:** di bagian game (S16–S18) tidak ada. Baris [PAKAI ULANG] terdekat ada di luar cakupan, yaitu P1-S15-L01 dan P2-S15-L01, yang memakai `P1-S01-L01.mp3`.
- **Baris gagal:** tidak ada. Ke-65 TTS dan ke-24 efek bunyi berhasil (`all_completed`, tanpa kegagalan).

## Daftar suara (ID → file → pembicara → kredit)

| ID | Game | File (mentah → aplikasi) | Pembicara | Kredit | Teks kirim |
|---|---|---|---|---|---|
| P1-S16-L01 | TB Tubuhku Bekerja | `mentah/P1-S16-L01.mp3` → `aplikasi/audio/P1-S16-L01.mp3` | Movira (Tio + R2) | 95 | `[curious] Waktu berlari, bagian tubuhku mana yang bekerja? [short pause] [excited] Ayo, sentuh!` |
| P1-S16-L02 | TB Tubuhku Bekerja | `mentah/P1-S16-L02.mp3` → `aplikasi/audio/P1-S16-L02.mp3` | Movira (Tio + R2) | 58 | `[curious] [slowly] Bagian mana yang melangkah dan terbang?` |
| P1-S16-L03 | TB Tubuhku Bekerja | `mentah/P1-S16-L03.mp3` → `aplikasi/audio/P1-S16-L03.mp3` | Movira (Tio + R2) | 61 | `[happy] Ya, KAKI! [short pause] Kakiku melangkah dan terbang.` |
| P1-S16-L04 | TB Tubuhku Bekerja | `mentah/P1-S16-L04.mp3` → `aplikasi/audio/P1-S16-L04.mp3` | Movira (Tio + R2) | 35 | `[curious] Bagian mana yang berayun?` |
| P1-S16-L05 | TB Tubuhku Bekerja | `mentah/P1-S16-L05.mp3` → `aplikasi/audio/P1-S16-L05.mp3` | Movira (Tio + R2) | 54 | `[happy] Betul, LENGAN! [short pause] Lenganku berayun.` |
| P1-S16-L06 | TB Tubuhku Bekerja | `mentah/P1-S16-L06.mp3` → `aplikasi/audio/P1-S16-L06.mp3` | Movira (Tio + R2) | 64 | `[curious] [slowly] Bagian mana yang menekuk saat kaki melangkah?` |
| P1-S16-L07 | TB Tubuhku Bekerja | `mentah/P1-S16-L07.mp3` → `aplikasi/audio/P1-S16-L07.mp3` | Movira (Tio + R2) | 52 | `[proud] Hebat, LUTUT! [short pause] Lututku menekuk.` |
| P1-S16-L08 | TB Tubuhku Bekerja | `mentah/P1-S16-L08.mp3` → `aplikasi/audio/P1-S16-L08.mp3` | Movira (Tio + R2) | 59 | `[gently] Hampir! [short pause] Coba lihat tubuhku lagi, ya.` |
| P1-S16-L09 | TB Tubuhku Bekerja | `mentah/P1-S16-L09.mp3` → `aplikasi/audio/P1-S16-L09.mp3` | Movira (Tio + R2) | 46 | `[proud] Bergerak membuat tubuh KUAT dan sehat!` |
| P1-S17-L01 | GM1 Tebak Gerak | `mentah/P1-S17-L01.mp3` → `aplikasi/audio/P1-S17-L01.mp3` | Movira (Tio + R2) | 101 | `[excited] Ayo main Tebak Gerak! [pause] [calm] Lihat bayangannya, [short pause] lalu pilih gambarnya.` |
| P1-S17-L02 | GM1 Tebak Gerak | `mentah/P1-S17-L02.mp3` → `aplikasi/audio/P1-S17-L02.mp3` | Movira (Tio + R2) | 75 | `[curious] Gerak apa ini? [short pause] [playful] Diskusi dulu dengan timmu!` |
| P1-S17-L03 | GM1 Tebak Gerak | `mentah/P1-S17-L03.mp3` → `aplikasi/audio/P1-S17-L03.mp3` | Movira (Tio + R2) | 32 | `[happy] Tim Matahari, giliranmu!` |
| P1-S17-L04 | GM1 Tebak Gerak | `mentah/P1-S17-L04.mp3` → `aplikasi/audio/P1-S17-L04.mp3` | Movira (Tio + R2) | 28 | `[happy] Tim Daun, giliranmu!` |
| P1-S17-L05 | GM1 Tebak Gerak | `mentah/P1-S17-L05.mp3` → `aplikasi/audio/P1-S17-L05.mp3` | Movira (Tio + R2) | 29 | `[happy] Tim Ombak, giliranmu!` |
| P1-S17-L06 | GM1 Tebak Gerak | `mentah/P1-S17-L06.mp3` → `aplikasi/audio/P1-S17-L06.mp3` | Movira (Tio + R2) | 29 | `[happy] Tim Bunga, giliranmu!` |
| P1-S17-L07 | GM1 Tebak Gerak | `mentah/P1-S17-L07.mp3` → `aplikasi/audio/P1-S17-L07.mp3` | Movira (Tio + R2) | 28 | `[happy] Tim Batu, giliranmu!` |
| P1-S17-L08 | GM1 Tebak Gerak | `mentah/P1-S17-L08.mp3` → `aplikasi/audio/P1-S17-L08.mp3` | Movira (Tio + R2) | 76 | `[happy] Hebat! Itu berjalan. [short pause] [calm] Satu kaki SELALU di tanah.` |
| P1-S17-L09 | GM1 Tebak Gerak | `mentah/P1-S17-L09.mp3` → `aplikasi/audio/P1-S17-L09.mp3` | Movira (Tio + R2) | 61 | `[excited] Betul! Itu berlari. [short pause] Ada kaki TERBANG!` |
| P1-S17-L10 | GM1 Tebak Gerak | `mentah/P1-S17-L10.mp3` → `aplikasi/audio/P1-S17-L10.mp3` | Movira (Tio + R2) | 67 | `[proud] Pintar! Itu berlari. [short pause] Lengannya berayun cepat.` |
| P1-S17-L11 | GM1 Tebak Gerak | `mentah/P1-S17-L11.mp3` → `aplikasi/audio/P1-S17-L11.mp3` | Movira (Tio + R2) | 63 | `[happy] Ya! Itu berjalan. [short pause] [calm] Pelan dan tegak.` |
| P1-S17-L12 | GM1 Tebak Gerak | `mentah/P1-S17-L12.mp3` → `aplikasi/audio/P1-S17-L12.mp3` | Movira (Tio + R2) | 54 | `[gently] Hampir! [short pause] Lihat kakinya lagi, ya.` |
| P1-S17-L13 | GM1 Tebak Gerak | `mentah/P1-S17-L13.mp3` → `aplikasi/audio/P1-S17-L13.mp3` | Movira (Tio + R2) | 58 | `[warmly] Coba sekali lagi. [short pause] Timmu pasti bisa!` |
| P1-S18-L01 | GM2 Benar atau Ups! | `mentah/P1-S18-L01.mp3` → `aplikasi/audio/P1-S18-L01.mp3` | Movira (Tio + R2) | 83 | `[playful] Sekarang aku yang mencoba. [pause] [curious] Movir sudah benar, atau ups?` |
| P1-S18-L02 | GM2 Benar atau Ups! | `mentah/P1-S18-L02.mp3` → `aplikasi/audio/P1-S18-L02.mp3` | Movira (Tio + R2) | 83 | `[calm] [slowly] Kalau benar, berdiri dan angkat tangan. [pause] Kalau ups, jongkok.` |
| P1-S18-L03 | GM2 Benar atau Ups! | `mentah/P1-S18-L03.mp3` → `aplikasi/audio/P1-S18-L03.mp3` | Movira (Tio + R2) | 27 | `[proud] Lihat, aku berlari!` |
| P1-S18-L04 | GM2 Benar atau Ups! | `mentah/P1-S18-L04.mp3` → `aplikasi/audio/P1-S18-L04.mp3` | Movira (Tio + R2) | 46 | `[curious] Movir benar, [short pause] atau ups?` |
| P1-S18-L05 | GM2 Benar atau Ups! | `mentah/P1-S18-L05.mp3` → `aplikasi/audio/P1-S18-L05.mp3` | Movira (Tio + R2) | 113 | `[surprised] Ups! [giggles] Lenganku kaku. [pause] [calm] Lengan harus MENEKUK dan berayun. [warmly] Terima kasih!` |
| P1-S18-L06 | GM2 Benar atau Ups! | `mentah/P1-S18-L06.mp3` → `aplikasi/audio/P1-S18-L06.mp3` | Movira (Tio + R2) | 68 | `[confused] Hmm, [short pause] [gently] coba lihat lenganku lagi, ya.` |
| P1-S18-L07 | GM2 Benar atau Ups! | `mentah/P1-S18-L07.mp3` → `aplikasi/audio/P1-S18-L07.mp3` | Movira (Tio + R2) | 27 | `[excited] Aku berlari lagi!` |
| P1-S18-L08 | GM2 Benar atau Ups! | `mentah/P1-S18-L08.mp3` → `aplikasi/audio/P1-S18-L08.mp3` | Movira (Tio + R2) | 62 | `[proud] Benar! Lenganku menekuk dan berayun. [excited] Horeee!` |
| P1-S18-L09 | GM2 Benar atau Ups! | `mentah/P1-S18-L09.mp3` → `aplikasi/audio/P1-S18-L09.mp3` | Movira (Tio + R2) | 72 | `[gently] Hmm, lihat lagi. [short pause] [curious] Lenganku menekuk, kan?` |
| P1-S18-L10 | GM2 Benar atau Ups! | `mentah/P1-S18-L10.mp3` → `aplikasi/audio/P1-S18-L10.mp3` | Movira (Tio + R2) | 32 | `[playful] Sekarang aku berjalan!` |
| P1-S18-L11 | GM2 Benar atau Ups! | `mentah/P1-S18-L11.mp3` → `aplikasi/audio/P1-S18-L11.mp3` | Movira (Tio + R2) | 121 | `[surprised] Ups! [confused] Kedua kakiku naik bersama. [pause] [calm] [slowly] Waktu berjalan, SATU kaki selalu di tanah.` |
| P1-S18-L12 | GM2 Benar atau Ups! | `mentah/P1-S18-L12.mp3` → `aplikasi/audio/P1-S18-L12.mp3` | Movira (Tio + R2) | 78 | `[confused] Hmm, lihat kakiku. [short pause] [curious] Ada yang tetap di tanah?` |
| P1-S18-L13 | GM2 Benar atau Ups! | `mentah/P1-S18-L13.mp3` → `aplikasi/audio/P1-S18-L13.mp3` | Movira (Tio + R2) | 26 | `[happy] Aku berjalan lagi!` |
| P1-S18-L14 | GM2 Benar atau Ups! | `mentah/P1-S18-L14.mp3` → `aplikasi/audio/P1-S18-L14.mp3` | Movira (Tio + R2) | 47 | `[proud] Benar! Badanku tegak, lenganku berayun.` |
| P1-S18-L15 | GM2 Benar atau Ups! | `mentah/P1-S18-L15.mp3` → `aplikasi/audio/P1-S18-L15.mp3` | Movira (Tio + R2) | 69 | `[gently] Hmm, lihat lagi. [short pause] [curious] Badanku tegak, kan?` |
| P2-S16-L01 | JJ Jejak Kakiku | `mentah/P2-S16-L01.mp3` → `aplikasi/audio/P2-S16-L01.mp3` | Movira (Tio + R2) | 31 | `[curious] Lihat jejak kaki ini!` |
| P2-S16-L02 | JJ Jejak Kakiku | `mentah/P2-S16-L02.mp3` → `aplikasi/audio/P2-S16-L02.mp3` | Movira (Tio + R2) | 83 | `[calm] [slowly] Satu kaki, [short pause] lalu dua kaki. [pause] Ini jejak MELOMPAT.` |
| P2-S16-L03 | JJ Jejak Kakiku | `mentah/P2-S16-L03.mp3` → `aplikasi/audio/P2-S16-L03.mp3` | Movira (Tio + R2) | 82 | `[calm] [slowly] Dua kaki, [short pause] lalu dua kaki. [pause] Ini jejak MELONCAT.` |
| P2-S16-L04 | JJ Jejak Kakiku | `mentah/P2-S16-L04.mp3` → `aplikasi/audio/P2-S16-L04.mp3` | Movira (Tio + R2) | 32 | `[playful] Sentuh jejak MELOMPAT!` |
| P2-S16-L05 | JJ Jejak Kakiku | `mentah/P2-S16-L05.mp3` → `aplikasi/audio/P2-S16-L05.mp3` | Movira (Tio + R2) | 51 | `[happy] Ya! [short pause] Melompat: satu, lalu dua.` |
| P2-S16-L06 | JJ Jejak Kakiku | `mentah/P2-S16-L06.mp3` → `aplikasi/audio/P2-S16-L06.mp3` | Movira (Tio + R2) | 32 | `[playful] Sentuh jejak MELONCAT!` |
| P2-S16-L07 | JJ Jejak Kakiku | `mentah/P2-S16-L07.mp3` → `aplikasi/audio/P2-S16-L07.mp3` | Movira (Tio + R2) | 50 | `[happy] Ya! [short pause] Meloncat: dua, lalu dua.` |
| P2-S16-L08 | JJ Jejak Kakiku | `mentah/P2-S16-L08.mp3` → `aplikasi/audio/P2-S16-L08.mp3` | Movira (Tio + R2) | 89 | `[gently] Hampir! [short pause] Hitung jejak pertamanya. [pause] [curious] Satu, atau dua?` |
| P2-S16-L09 | JJ Jejak Kakiku | `mentah/P2-S16-L09.mp3` → `aplikasi/audio/P2-S16-L09.mp3` | Movira (Tio + R2) | 108 | `[sincerely] Ingat, ya. [pause] [slowly] Melompat mulai dari SATU kaki. [pause] Meloncat mulai dari DUA kaki.` |
| P2-S17-L01 | GM4 Pasangkan Jejak | `mentah/P2-S17-L01.mp3` → `aplikasi/audio/P2-S17-L01.mp3` | Movira (Tio + R2) | 114 | `[excited] Ayo main Pasangkan Jejak! [pause] [calm] Lihat gerakannya, [short pause] lalu seret ke jejak yang cocok.` |
| P2-S17-L02 | GM4 Pasangkan Jejak | `mentah/P2-S17-L02.mp3` → `aplikasi/audio/P2-S17-L02.mp3` | Movira (Tio + R2) | 87 | `[curious] Gerak ini cocok dengan jejak yang mana? [short pause] [playful] Diskusi dulu!` |
| P2-S17-L03 | GM4 Pasangkan Jejak | `mentah/P2-S17-L03.mp3` → `aplikasi/audio/P2-S17-L03.mp3` | Movira (Tio + R2) | 81 | `[happy] Betul! SATU kaki mendorong. [short pause] [calm] Jejaknya satu, lalu dua.` |
| P2-S17-L04 | GM4 Pasangkan Jejak | `mentah/P2-S17-L04.mp3` → `aplikasi/audio/P2-S17-L04.mp3` | Movira (Tio + R2) | 85 | `[excited] Hebat! Katak memakai DUA kaki. [short pause] [calm] Jejaknya dua, lalu dua.` |
| P2-S17-L05 | GM4 Pasangkan Jejak | `mentah/P2-S17-L05.mp3` → `aplikasi/audio/P2-S17-L05.mp3` | Movira (Tio + R2) | 81 | `[happy] Betul! Dua kaki bersama masuk simpai. [short pause] [calm] Dua, lalu dua.` |
| P2-S17-L06 | GM4 Pasangkan Jejak | `mentah/P2-S17-L06.mp3` → `aplikasi/audio/P2-S17-L06.mp3` | Movira (Tio + R2) | 89 | `[proud] Pintar! Lari dulu, lalu SATU kaki mendorong. [short pause] [calm] Satu, lalu dua.` |
| P2-S17-L07 | GM4 Pasangkan Jejak | `mentah/P2-S17-L07.mp3` → `aplikasi/audio/P2-S17-L07.mp3` | Movira (Tio + R2) | 71 | `[happy] Betul! Dua kaki dari garis. [short pause] [calm] Dua, lalu dua.` |
| P2-S17-L08 | GM4 Pasangkan Jejak | `mentah/P2-S17-L08.mp3` → `aplikasi/audio/P2-S17-L08.mp3` | Movira (Tio + R2) | 91 | `[gently] Hampir! [short pause] Lihat kakinya waktu mulai. [pause] [curious] Satu, atau dua?` |
| P2-S18-L01 | GM3 Susun Langkah | `mentah/P2-S18-L01.mp3` → `aplikasi/audio/P2-S18-L01.mp3` | Movira (Tio + R2) | 124 | `[excited] Ayo main Susun Langkah! [short pause] [playful] Kartunya tercampur. [pause] [calm] Seret ke nomor satu, dua, tiga.` |
| P2-S18-L02 | GM3 Susun Langkah | `mentah/P2-S18-L02.mp3` → `aplikasi/audio/P2-S18-L02.mp3` | Movira (Tio + R2) | 33 | `[playful] Susun langkah MELONCAT!` |
| P2-S18-L03 | GM3 Susun Langkah | `mentah/P2-S18-L03.mp3` → `aplikasi/audio/P2-S18-L03.mp3` | Movira (Tio + R2) | 72 | `[proud] Urutannya benar! [short pause] [calm] Tekuk, dua kaki, mendarat.` |
| P2-S18-L04 | GM3 Susun Langkah | `mentah/P2-S18-L04.mp3` → `aplikasi/audio/P2-S18-L04.mp3` | Movira (Tio + R2) | 33 | `[playful] Susun langkah MELOMPAT!` |
| P2-S18-L05 | GM3 Susun Langkah | `mentah/P2-S18-L05.mp3` → `aplikasi/audio/P2-S18-L05.mp3` | Movira (Tio + R2) | 72 | `[happy] Urutannya benar! [short pause] [calm] Satu kaki, ayun, mendarat.` |
| P2-S18-L06 | GM3 Susun Langkah | `mentah/P2-S18-L06.mp3` → `aplikasi/audio/P2-S18-L06.mp3` | Movira (Tio + R2) | 32 | `[playful] Susun langkah BERLARI!` |
| P2-S18-L07 | GM3 Susun Langkah | `mentah/P2-S18-L07.mp3` → `aplikasi/audio/P2-S18-L07.mp3` | Movira (Tio + R2) | 69 | `[excited] Urutannya benar! [short pause] [calm] Tekuk, ayun, terbang.` |
| P2-S18-L08 | GM3 Susun Langkah | `mentah/P2-S18-L08.mp3` → `aplikasi/audio/P2-S18-L08.mp3` | Movira (Tio + R2) | 33 | `[playful] Susun langkah BERJALAN!` |
| P2-S18-L09 | GM3 Susun Langkah | `mentah/P2-S18-L09.mp3` → `aplikasi/audio/P2-S18-L09.mp3` | Movira (Tio + R2) | 65 | `[happy] Urutannya benar! [short pause] [calm] Tegak, ayun, tapak.` |
| P2-S18-L10 | GM3 Susun Langkah | `mentah/P2-S18-L10.mp3` → `aplikasi/audio/P2-S18-L10.mp3` | Movira (Tio + R2) | 101 | `[gently] Hampir! [short pause] Mulai dari yang pertama. [pause] [curious] Apa yang kita lakukan dulu?` |
| GM-UMUM-L01 | Umum (semua game) | `mentah/GM-UMUM-L01.mp3` → `aplikasi/audio/GM-UMUM-L01.mp3` | Movira (Tio + R2) | 89 | `[warmly] Ayo kita lihat jawabannya bersama! [short pause] [playful] Lain kali pasti bisa!` |

## Efek bunyi

| Nama | Semua variasi | Dipakai aplikasi | Durasi v1–v4 (dtk) | Kredit | Prompt |
|---|---|---|---|---|---|
| sfx-tepat | `sfx-variasi/sfx-tepat-v1..v4.mp3` | `aplikasi/audio/sfx/sfx-tepat.mp3` (= v1, sementara) | 1,0 / 1,0 / 1,0 / 1,0 | 4 × 17 = 68 | Bright cheerful single chime "ting", correct answer sound, kids educational game, about 1 second, no music |
| sfx-coba-lagi | `sfx-variasi/sfx-coba-lagi-v1..v4.mp3` | `aplikasi/audio/sfx/sfx-coba-lagi.mp3` (= v1, sementara) | 3,0 / 2,0 / 2,0 / 2,0 | 4 × 17 = 68 | Soft gentle two-note "hmm" boop, encouraging try-again cue for a kids game, NOT a buzzer, not negative, about 1 second, no music |
| sfx-klik | `sfx-variasi/sfx-klik-v1..v4.mp3` | `aplikasi/audio/sfx/sfx-klik.mp3` (= v1, sementara) | 1,0 / 2,0 / 2,0 / **14,0** | 4 × 17 = 68 | Soft rounded UI tap click, wooden or plastic, very short about 0.3 seconds, kids app, no music |
| sfx-letak | `sfx-variasi/sfx-letak-v1..v4.mp3` | `aplikasi/audio/sfx/sfx-letak.mp3` (= v1, sementara) | 2,0 / 3,0 / 2,0 / 1,0 | 4 × 17 = 68 | Soft "tuk" sound of a card snapping into place, satisfying, about 0.4 seconds, kids game, no music |
| sfx-bintang | `sfx-variasi/sfx-bintang-v1..v4.mp3` | `aplikasi/audio/sfx/sfx-bintang.mp3` (= v1, sementara) | 3,0 / 0,5 / 4,0 / 2,0 | 4 × 17 = 68 | Magical sparkle twinkle, star reward sound for a kids game, about 1 second, no music |
| sfx-sorak | `sfx-variasi/sfx-sorak-v1..v4.mp3` | `aplikasi/audio/sfx/sfx-sorak.mp3` (= v1, sementara) | 1,0 / 1,0 / 2,0 / 2,0 | 4 × 17 = 68 | Small group of young children cheering and clapping happily in a classroom, about 3 seconds, no music |

### Catatan untuk dicek pemilik
- Durasi efek bunyi dibulatkan oleh model, tidak persis sesuai permintaan. **sfx-klik-v4 berdurasi 14 dtk**, jadi jangan dipakai. sfx-sorak hanya 1–2 dtk, bukan ±3 dtk. Beberapa efek mungkin berakhir dengan sisa sunyi. Bila perlu, file bisa dipangkas gratis dengan ffmpeg.
- Pelafalan "Movir" (P1-S18-L01, P1-S18-L04) perlu dicek dengan didengar. Bila terbaca gaya Inggris, gunakan *pronunciation dictionary* **(dikonfirmasi pemilik 28-11-2026)**.
- Nama file belum didaftarkan di `aplikasi/data/media-tersedia.js` karena kode aplikasi tidak diubah. Untuk mendaftarkannya, jalankan `python3 alat/daftar-media.py` dari folder `aplikasi/`, atau aktifkan "Cari file audio/video otomatis" di Menu Guru.

## Konfirmasi pemilik (28-11-2026)
- Efek bunyi (versi perbaikan, v1 dipangkas & disamakan kekerasannya) **sudah terdengar baik**.
- Pelafalan "Movir" (cek di P1-S18-L01) **sudah benar**; tidak perlu kamus pelafalan.
