# Folder audio — narasi Movira & narator

- **Nama file = ID baris naskah** + `.mp3`, persis huruf besar-kecilnya. Contoh: `P1-S02-L01.mp3`, `P1-S08-N01.mp3`.
- Sumber ID: `03-materi/2026-11-28_naskah-narasi-movira-p1-p2_v2.md` (juga di `data/naskah.js`).
- Baris **[PAKAI ULANG]** tidak perlu file sendiri: aplikasi otomatis memutar file sumbernya
  (mis. `P2-S01-L01` memutar `P1-S01-L01.mp3`; lihat kolom `audio` di `data/naskah.js`).
- Baris SISWA (`-R01`, `-R02`) **tidak direkam**; aplikasi hanya memberi jeda + subtitle.
- Setelah menaruh file, **daftarkan** namanya di `data/media-tersedia.js` (tanpa `.mp3`), atau jalankan
  `python3 alat/daftar-media.py` dari folder `aplikasi/`, atau nyalakan Menu Guru → Pengaturan → "Cari file audio/video otomatis".
- Format disarankan: MP3 mono 44,1 kHz, 96–128 kbps, tanpa jeda panjang di awal/akhir. Movira: ElevenLabs "Tio" + efek robot R2; narator: ElevenLabs "Mawar".
- Selama file belum ada, aplikasi menampilkan penanda (ikon speaker + ID) dan subtitle selama durasi baris di naskah.
- Pembuatan suara memakai kredit ElevenLabs → **wajib izin pemilik** sebelum generate.

## Isi saat ini (28-11-2026)
- 65 suara Movira untuk semua game P1–P2 + baris umum `GM-UMUM-L01` (sudah terdaftar di `data/media-tersedia.js`).
- `sfx/`: 6 efek bunyi `sfx-tepat`, `sfx-coba-lagi`, `sfx-klik`, `sfx-letak`, `sfx-bintang`, `sfx-sorak` (.mp3).
  Nama file tetap; ganti isinya untuk memakai variasi lain. Dibuat dengan AI (ElevenLabs).
