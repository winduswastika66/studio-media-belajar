# Panduan Arahan Suara (Voice Direction)

- **Sasaran:** semua naskah suara proyek (Movira, narator, teman sekelas virtual, konten medsos)
- **Status:** disetujui pemilik (28 November 2026)
- **Catatan:** Nama tokoh diganti dari Lumo menjadi Movira (panggilan Movir), 28-11-2026.
- **Sumber:** panduan dari pemilik proyek, disesuaikan untuk anak SD dan model ElevenLabs `eleven_v4`

> **PRINSIP UTAMA: READ WITH MEANING, SPEAK WITH EMOTION, DELIVER WITH CONTROL.**
> Pahami makna, suasana, situasi, dan pesan setiap kalimat. Bangun dinamika suara; jangan satu emosi atau tempo sepanjang naskah. Pengucapan harus manusiawi, natural, dan jelas.

---

## Bagian A — Panduan pemilik (ringkas, 14 aspek)

### 1. EMOTION
- **Positif:** Happy, Excited, Amazed, Hopeful, Proud, Relieved, Romantic, Playful
- **Negatif:** Sad, Angry, Disappointed, Frustrated, Fearful, Anxious, Worried, Desperate, Lonely, Resigned
- **Netral/kompleks:** Calm, Serious, Empathetic, Curious, Mysterious, Suspenseful, Nostalgic, Reflective, Sarcastic, Sincere, Authoritative, Persuasive
- **Ekspresi khusus:** menahan tangis, menahan amarah, terkejut spontan, gugup/ragu, panik, terharu, merasa bersalah, tidak percaya, penuh keyakinan, lega setelah ketegangan

Pilih emosi paling tepat; boleh dikombinasikan asal tidak bertentangan.

### 2. INTENSITY
Level 1 Subtle · Level 2 Mild · Level 3 Moderate · Level 4 Strong · Level 5 Intense. Jangan selalu tinggi.

### 3. DELIVERY
Conversational · Narration · Storytelling · Documentary · Dramatic · Persuasive · Intimate · Cinematic · News presentation · Commercial. Hindari kaku/monoton.

### 4. PAUSING
Pendek 0,3–0,5 dtk · Sedang 0,8–1 dtk · Panjang 1,5–2 dtk · Dramatis 2–3 dtk (jarang).
Beri jeda setelah pernyataan penting, sebelum pertanyaan retoris, sebelum informasi penting, setelah kalimat emosional, saat pindah suasana. Napas alami; jangan memotong frasa.

### 5. PITCH
Naik untuk rasa penasaran; turun untuk pernyataan tegas; rendah untuk serius/misterius; tinggi untuk antusias/terkejut. Hindari datar; jangan naik di setiap akhir kalimat.

### 6. PACE
Normal 130–150 kpm · Lambat 100–120 · Cepat 160–180 · Sangat lambat 80–100 (momen tertentu). Jangan korbankan kejelasan.

### 7. VOLUME
Soft · Normal · Firm · Strong · Whisper. Jangan berteriak kecuali benar-benar perlu.

### 8. TIMBRE
Warm · Deep · Bright · Breathless · Raspy · Soft · Resonant · Neutral. Jaga karakter dasar suara.

### 9. ARTICULATION
Jelas setiap kata; perhatikan nama, angka, istilah; jangan menelan akhiran; tekan kata kunci; tidak dibuat-buat; lancar antarfrasa.

### 10. RHYTHM & VOCAL DYNAMICS
Variasikan tempo, tekan kata bermakna, ubah nada, bangun ketegangan bertahap, beri ruang momen emosional, turunkan intensitas setelah bagian kuat.

### 11. BREATH CONTROL
Napas di titik wajar; jangan paksakan kalimat panjang; hindari suara napas mengganggu; stabil saat emosional.

### 12. ATURAN PENTING
1. Pahami isi sebelum menentukan ekspresi. 2. Jangan menambah kata/mengubah makna. 3. Jangan berlebihan. 4. Tidak semua dramatis. 5. Jangan seperti robot (kecuali karakter robot—lihat Movira). 6. Tempo bervariasi. 7. Tekan hanya kata penting. 8. Emosi dari konteks, bukan tanda baca. 9. Transisi emosi alami. 10. Kejelasan dan kenyamanan pendengar diutamakan.

### 13. FORMAT ANOTASI
```
[EMOTION: …] [INTENSITY: …] [DELIVERY: …] [PITCH: …] [VOLUME: …]
[PACE: …] [PAUSE: …] [BREATH: …] [EMPHASIS: …]
```
Pakai hanya yang perlu; ubah sesuai perkembangan suasana.

### 14. HASIL AKHIR
Manusiawi, natural, dinamis; pendengar bisa membedakan kalimat informatif, emosional, reflektif, tegang, bahagia, dramatis.

---

## Bagian B — Penyesuaian untuk proyek PJOK SD (kelas 1–2)

| Aspek | Aturan proyek |
|---|---|
| Intensitas | Umumnya **2–3**. Level 4 hanya untuk sorakan/keberhasilan singkat. Level 5 tidak dipakai. |
| Pace | Instruksi gerak: **lambat (100–120 kpm)**. Sapaan/sorakan: normal. Tidak ada tempo cepat untuk instruksi. |
| Emosi yang dipakai | Happy, Excited, Curious, Playful, Proud, Amazed, Hopeful, Relieved, Calm, Sincere, Empathetic, Warm, terkejut spontan (ringan). |
| Emosi yang TIDAK dipakai | Angry, Fearful, Desperate, Lonely, Sad (kuat), Sarcastic, Romantic, Mysterious, Suspenseful, menahan tangis/amarah, panik. |
| Volume | Normal–firm. Tidak berbisik untuk instruksi (TV di kelas). Tidak berteriak. |
| Jeda | Setelah setiap langkah gerak: jeda sedang–panjang agar anak sempat meniru. Pertanyaan ke kelas (mis. "Harus berapa kaki?"): jeda panjang 2–3 dtk untuk jawaban anak. |
| Penekanan | Kata kunci gerak: SATU kaki, DUA kaki, TEKUK, AYUN, BERPITA, MENDARAT. Maksimal 1–2 kata per kalimat. |

### Profil karakter
| Karakter | Suara | Arah dasar |
|---|---|---|
| **Movira** | ElevenLabs "Tio" + **efek robot R2** (ffmpeg, setelah generate) | Playful, Curious, Excited; timbre bright. Saat **[UPS]** (gerak salah): terkejut ringan → bingung yang lucu (bukan sedih). Saat berhasil: Proud + Happy level 3–4. |
| **Narator** | ElevenLabs "Mawar" | Calm, Warm, Sincere; delivery narration; pace lambat; jeda setelah tiap langkah. |
| **Teman sekelas virtual** (bila dipakai) | belum dipilih | Excited/Happy, level 3; hanya contoh jawaban pertama, pancingan, sorakan. |

---

## Bagian C — Terjemahan ke tag ElevenLabs `eleven_v4`

Format Bagian A adalah **naskah kerja** (untuk manusia). Naskah yang **dikirim** ke ElevenLabs harus memakai tag pendek berbahasa Inggris, diletakkan tepat sebelum kata yang diwarnai. Tag berlaku sampai tag berikutnya.

| Arahan | Tag / teknik `eleven_v4` |
|---|---|
| EMOTION Happy / Excited / Curious / Playful / Proud | `[happy]` `[excited]` `[curious]` `[playful]` `[proud]` |
| EMOTION Calm / Sincere / Warm / Empathetic | `[calm]` `[sincerely]` `[warmly]` `[gently]` |
| Terkejut spontan | `[surprised]`, `[gasps]` |
| Bingung lucu | `[confused]`, `[giggles]` |
| Lega | `[relieved]`, `[sighs]` (ringan) |
| DELIVERY intimate / soft | `[softly]` |
| PACE lambat | `[slowly]` (tidak ada pengatur angka kecepatan di v4) |
| PAUSE pendek / sedang / panjang | koma · `…` atau `[short pause]` · `[pause]` · `[long pause]` |
| EMPHASIS | KATA KUNCI dalam huruf besar, secukupnya |
| Tertawa kecil | `[chuckles]`, `[giggles]`, `[laughs]` |

Aturan teknis:
- Jangan kirim teks `[EMOTION: …]` mentah ke ElevenLabs.
- Tag menjelaskan **cara bicara**, bukan aksi (bukan `[melompat]`).
- Jangan menambah atau mengubah kata naskah saat menerjemahkan.
- Model tanpa tag (`eleven_multilingual_v2`, flash, turbo) membacakan isi kurung → jangan pakai tag di model itu.
- Efek robot Movira (R2) diterapkan **setelah** audio jadi, dengan resep ffmpeg yang sama untuk semua klip.

### Contoh
Naskah kerja:
> [EMOTION: Playful → Surprised → Curious] [INTENSITY: 3] [PAUSE: sedang setelah "Eh?"] [EMPHASIS: kaku]
> **Movira (P1-S10-L02):** "Jalan, jalan... Eh? Kok badanku kaku begini?"

Dikirim ke ElevenLabs:
> `[playful] Jalan, jalan... [surprised] Eh? [pause] [curious] Kok badanku KAKU begini?`
