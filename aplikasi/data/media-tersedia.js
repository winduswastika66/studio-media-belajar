/* =========================================================
   DAFTAR FILE AUDIO/VIDEO YANG SUDAH ADA
   Aplikasi hanya memutar file yang tercantum di sini (agar tidak ada
   permintaan ke file yang belum ada). Setelah menaruh file di folder
   audio/ atau video/, tambahkan namanya (tanpa .mp3/.mp4) ke daftar.
   Contoh:  audio: ['P1-S02-L01', 'P1-S02-L02'],  video: ['V-01', 'V-01-depan']
   Alternatif: Menu Guru → Pengaturan → "Cari file audio/video otomatis"
   (aplikasi mencoba memutar setiap ID; file yang belum ada diganti penanda).
   Daftar ini juga bisa dibuat otomatis: python3 alat/daftar-media.py
   ========================================================= */
window.MEDIA_TERSEDIA = {
  audio: [],
  video: []
};
