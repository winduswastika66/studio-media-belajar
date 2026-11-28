---
name: arahan-suara
description: Menambahkan arahan suara (voice direction) ke naskah narasi/dialog sebelum dibuat suaranya di ElevenLabs atau direkam. Gunakan setiap kali ada naskah Movira, narator, teman sekelas virtual, atau naskah konten medsos yang akan dijadikan suara; juga saat pemilik minta "anotasi naskah", "arahan suara", "voice direction", atau ingin memperbaiki suara AI yang terdengar datar.
---

# Arahan Suara

- **Catatan:** Nama tokoh diganti dari Lumo menjadi Movira (panggilan Movir), 28-11-2026.

Panduan lengkap: `05-video-audio/panduan-arahan-suara.md` (baca dulu, terutama Bagian B dan C).
Prinsip: **READ WITH MEANING, SPEAK WITH EMOTION, DELIVER WITH CONTROL.**

## Langkah
1. **Pahami naskah**: siapa pembicara, untuk siapa (anak kelas 1–2? audiens medsos dewasa?), situasi scene, tujuan kalimat (instruksi, sapaan, pertanyaan, umpan balik, sorakan, gerak salah [UPS]).
2. **Tentukan arah per kalimat** dengan format naskah kerja, hanya aspek yang perlu:
   `[EMOTION] [INTENSITY 1–5] [DELIVERY] [PITCH] [VOLUME] [PACE] [PAUSE] [BREATH] [EMPHASIS]`
   - Variasikan emosi dan tempo antarbaris; jangan semua sama.
   - Untuk anak SD ikuti Bagian B: intensitas 2–3, instruksi gerak lambat, jeda untuk ditiru/dijawab, emosi negatif kuat tidak dipakai.
   - Ikuti profil karakter (Movira: playful/curious, UPS = terkejut ringan → bingung lucu; Narator: calm/warm/sincere).
3. **Terjemahkan** ke naskah kirim `eleven_v4` sesuai Bagian C: tag pendek berbahasa Inggris sebelum kata yang diwarnai, jeda dengan koma/`…`/`[pause]`, penekanan dengan HURUF BESAR secukupnya. **Jangan menambah/mengubah kata naskah.**
4. **Keluaran** satu tabel per baris: `ID | Pembicara | Teks asli | Arahan (naskah kerja) | Teks kirim eleven_v4 | Catatan`. Simpan di folder yang sama dengan naskah asal sebagai file baru (jangan menimpa naskah yang sudah disetujui).
5. **Jangan generate audio** di skill ini. Generate memakai kredit dan wajib izin pemilik (lihat CLAUDE.md). Untuk uji, usulkan 3–4 baris contoh beserta perkiraan kredit.
6. Untuk Movira, ingatkan bahwa efek robot **R2** diterapkan setelah audio jadi (resep ffmpeg di `05-video-audio/contoh-suara/README.md`).

## Pemeriksaan sebelum selesai
- Tidak ada teks `[EMOTION: …]` mentah di kolom teks kirim.
- Tag hanya menjelaskan cara bicara, bukan aksi.
- Kata dalam teks kirim sama persis dengan teks asli (kecuali huruf besar untuk penekanan).
- Ada variasi emosi/tempo sepanjang naskah; tidak semua dramatis.
