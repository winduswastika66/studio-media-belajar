# Folder video — demonstrasi guru & animasi

- **Nama file = kode video** + `.mp4`. Contoh: `V-01.mp4` (video berjalan), `V-02.mp4`, `V-03.mp4`, `V-04.mp4`,
  `V-08.mp4` (jeda gerak "Ikuti Movira"), `V-01-5.mp4` (loop tiru di tempat), `V-11-1.mp4` … `V-11-5.mp4` (siluet Tebak Gerak),
  `V-03-1.mp4`, `V-10-P2-3.mp4`, `V-04-1.mp4`, `V-03-4.mp4` (klip Pasangkan Jejak), `V-10-P1-3-1.mp4` … (klip pilih level).
- **Sudut depan** (tombol Sudut): beri akhiran `-depan`, mis. `V-01-depan.mp4`. Bila tidak ada, aplikasi tetap memakai penanda.
- **Tiru di tempat dua sudut:** `V-01-5-depan.mp4`, `V-02-5-depan.mp4`, `V-04-5-depan.mp4` (durasi & fps sama dengan versi samping,
  karena keduanya diputar sinkron). Bila belum ada, layar tiru memakai satu video samping.
- Daftar kode per layar ada di `data/p1.js`, `data/p2.js` (kolom `video`, `klip`) dan `data/soal.js`.
- Setelah menaruh file, **daftarkan** namanya di `data/media-tersedia.js` (tanpa `.mp4`), atau jalankan
  `python3 alat/daftar-media.py` dari folder `aplikasi/`, atau nyalakan "Cari file audio/video otomatis" di Menu Guru.
- Format disarankan: MP4 (H.264 + AAC), 1280×720 atau 1920×1080, ≤ 60 detik, tanpa kamera goyang/zoom cepat,
  subtitle tetap dari naskah (aplikasi yang menampilkan). Bila narasi sudah ada di dalam video, jangan taruh file audio `-N0x` agar tidak dobel.
- Selama file belum ada, aplikasi menampilkan kotak video penanda (latar lapangan lembut + figur dari kartu langkah + label kode).
- **Saat ini folder ini berisi ANIMASI SEMENTARA** (22 klip, tanda "animasi sementara" di pojok kanan bawah) buatan
  `04-visual/animasi-sementara/` (lihat README di sana). Rekaman guru cukup **menimpa** file dengan nama yang sama,
  lalu naikkan `versi` di `js/config.js` agar cache offline diperbarui.
