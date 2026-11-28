# Contoh Suara Movira & Narator (uji pilih suara)

- **Status:** contoh untuk dipilih pemilik
- **Catatan:** Nama tokoh diganti dari Lumo menjadi Movira (panggilan Movir), 28-11-2026. **Nama file contoh tetap bernama lama `lumo-*.mp3`** (tidak diganti); isinya adalah suara tokoh Movira. Kalimat contoh di tabel tidak menyebut nama tokoh, jadi audio tetap bisa dipakai untuk memilih suara.
- **Tanggal:** 27 November 2026
- **Dibuat dengan:** ElevenLabs (model eleven_v4) — **suara dibuat dengan AI**
- **Kredit terpakai:** ±584 kredit (3 suara Movira × 2 take × ±81 + 1 suara narator × 2 take × ±49)
- **Flow ElevenLabs:** "Contoh suara Lumo & narator" (nama flow lama di ElevenLabs, tidak diganti)

| File | Pembicara | Suara (ElevenLabs) | Kalimat |
|---|---|---|---|
| lumo-L1-tio-take1/2.mp3 | Movira | Tio – Charming, Smart, All Rounder | "Bip-bip! Halo, teman-teman! Aku belum pandai bergerak. Maukah kalian mengajariku?" |
| lumo-L2-zulsyifah-take1/2.mp3 | Movira | Zulsyifah - Expressive & Confident | (sama) |
| lumo-L3-lunetta-take1/2.mp3 | Movira | Lunetta | (sama) |
| narator-N1-mawar-take1/2.mp3 | Narator | Mawar - Warm Educator & Storyteller | "Ini berjalan. Badan tegak. Mata melihat ke depan." |

## Varian efek robot (gratis, diproses dengan ffmpeg dari lumo-L1-tio-take1.mp3)
| File | Efek |
|---|---|
| lumo-robot-R1-ringan.mp3 | Nada sedikit dinaikkan, flanger + gema pendek: sentuhan logam tipis, sangat jelas |
| lumo-robot-R2-sedang.mp3 | Ditambah modulasi cincin halus 55 Hz (bunyi "kaleng") + gema ganda |
| lumo-robot-R3-kuat.mp3 | Modulasi cincin 80 Hz, bitcrush ringan, gema kaleng, band-pass: paling robotik |

**Keputusan pemilik (28-11-2026):** Movira memakai suara Tio + efek **R2 (sedang)** (semula R3, diganti pemilik); narator memakai Mawar.

## Resep ffmpeg efek R2 (dipakai untuk semua klip Movira)
```bash
ffmpeg -i INPUT.mp3 -filter_complex "[0:a]asetrate=44100*1.08,aresample=44100,atempo=0.93[v];sine=f=55:sample_rate=44100[s];[v][s]amultiply,volume=2[rm];[0:a]asetrate=44100*1.08,aresample=44100,atempo=0.93[d];[d][rm]amix=inputs=2:weights='1 0.6',aecho=0.8:0.5:8|16:0.3|0.2,highpass=f=150,loudnorm" -ar 44100 OUTPUT.mp3
```
