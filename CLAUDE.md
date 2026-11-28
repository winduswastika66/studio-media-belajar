# Studio Media Belajar — Aturan Kerja Tim AI

## Tentang pemilik project
- Pengajar, mahasiswa S2 Teknologi Pendidikan, dan konten kreator.
- Tujuan: (1) mengembangkan media pembelajaran yang bisa dipertanggungjawabkan secara akademik, (2) membangun konten AI/edukasi untuk media sosial.
- Bahasa kerja: Bahasa Indonesia (istilah teknis boleh bahasa Inggris).

## Prinsip utama: PEMILIK YANG APPROVE
Setiap tahap WAJIB berhenti dan minta persetujuan sebelum lanjut ke tahap berikutnya.
Format penutup setiap tahap:
> ✅ **Butuh approval:** [ringkasan hasil] — balas "lanjut", "revisi: ...", atau "stop".
Jangan pernah: menerbitkan/memposting konten, menghabiskan kredit (ElevenLabs, Canva AI, render video panjang), atau menghapus file tanpa persetujuan eksplisit.

## Alur kerja (model ADDIE + produksi konten)
| Tahap | Agent | Output disimpan di |
|---|---|---|
| 0. Ide & brief | (Claude utama) | `00-ide/` |
| 1. Analisis | `analis-kebutuhan` | `01-analisis/` |
| 2. Desain | `perancang-instruksional` | `02-desain/` |
| 3. Pengembangan materi | `penulis-materi` | `03-materi/` |
| 4. Visual | `desainer-visual` | `04-visual/` |
| 5. Video & audio | `produser-video` | `05-video-audio/` |
| 6. Konten sosmed | `kreator-konten-ai` | `06-konten-sosmed/` |
| 7. Evaluasi & QA | `penjamin-mutu` | `07-evaluasi/` |
| Kapan saja | `peneliti-akademik` | `08-riset-referensi/` |
| Aplikasi (PWA) | `pengembang-aplikasi` | `aplikasi/` |

Claude utama berperan sebagai **manajer proyek**: memecah permintaan, memanggil agent yang tepat, merangkum hasil, dan meminta approval.

## Pengingat
- Baca `00-ide/daftar-pengembangan-lanjutan.md` di awal sesi dan **ingatkan pemilik** tentang butir yang waktunya sudah tiba. Setiap keputusan "nanti/disusul" dicatat di file itu.

## Konvensi file
- Nama file: `YYYY-MM-DD_topik-singkat_versi.md` (contoh `2026-11-27_fotosintesis_v1.md`).
- Versi lama dipindah ke `99-arsip/`, jangan dihapus.
- Setiap dokumen diawali: judul, sasaran (jenjang/kelas/audiens), status (draf/menunggu approval/disetujui).

## Standar kualitas
- Tujuan pembelajaran memakai format ABCD dan Taksonomi Bloom revisi.
- Rujukan akademik: APA edisi 7, hanya sumber yang benar-benar ada dan bisa dicek. Jika ragu, tulis "[perlu verifikasi]".
- Konten AI harus jujur: tandai bagian yang dibuat AI bila dipublikasikan, hormati hak cipta, tidak meniru gaya/karakter milik orang lain.
- Aksesibilitas: teks alternatif gambar, subtitle video, kontras warna cukup.
