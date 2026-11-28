/* =========================================================
   RUBRIK PENILAIAN & DATA LAPANGAN P1–P2
   Sumber: 03-materi/2026-11-27_rubrik-lembar-penilaian-p1-p2_v1.md (disetujui)
           03-materi/2026-11-27_kartu-pos-lapangan-p1-p2_v1.md (disetujui)
   Kriteria = adaptasi sederhana bergaya TGMD-3 (Ulrich, 2019), bukan kutipan [perlu verifikasi].
   ========================================================= */
window.RUBRIK = {
  // Gerak yang dinilai di Pos Amatan per pertemuan (opsional = "bila waktu cukup")
  pertemuan: {
    p1: [ { gerak: 'berlari' } ],
    p2: [ { gerak: 'meloncat' }, { gerak: 'melompat', opsional: true } ]
  },
  gerak: {
    berlari: { nama: 'Berlari', kriteria: [
      { kode: 'K1', singkat: 'Lengan tekuk-ayun', kriteria: 'Lengan menekuk dan berayun berlawanan dengan kaki',
        tanda: 'Siku menekuk ±90°; lengan maju saat kaki lawan maju' },
      { kode: 'K2', singkat: 'Kaki melayang', kriteria: 'Ada saat kedua kaki melayang',
        tanda: 'Sesaat kedua kaki tidak menyentuh tanah (paling jelas dari samping)' },
      { kode: 'K3', singkat: 'Menapak depan/tengah', kriteria: 'Menapak dengan bagian depan/tengah telapak; kaki belakang menekuk ke arah pantat',
        tanda: 'Tidak menghentak dengan tumit; tumit kaki belakang naik ke arah pantat' } ] },
    meloncat: { nama: 'Meloncat (tolakan dua kaki)', kriteria: [
      { kode: 'K1', singkat: 'Lutut tekuk, lengan ke belakang', kriteria: 'Persiapan: lutut menekuk, lengan ke belakang',
        tanda: 'Sebelum meloncat, badan merendah dan kedua lengan terayun ke belakang' },
      { kode: 'K2', singkat: 'Ayun lengan, dua kaki bersama', kriteria: 'Lengan mengayun kuat ke depan-atas, kedua kaki menolak bersamaan',
        tanda: 'Kedua kaki lepas dari tanah pada saat yang sama' },
      { kode: 'K3', singkat: 'Mendarat dua kaki, seimbang', kriteria: 'Mendarat dua kaki bersamaan, lutut menekuk, seimbang',
        tanda: 'Kedua kaki menyentuh tanah bersamaan; tidak jatuh' } ] },
    melompat: { nama: 'Melompat (tolakan satu kaki)', kriteria: [
      { kode: 'K1', singkat: 'Tolakan satu kaki', kriteria: 'Menolak dengan satu kaki (dengan atau tanpa awalan)',
        tanda: 'Hanya satu kaki yang mendorong tanah saat lepas' },
      { kode: 'K2', singkat: 'Ayun lengan depan-atas', kriteria: 'Lengan mengayun ke depan-atas saat menolak',
        tanda: 'Lengan terayun ke depan-atas saat kaki menolak' },
      { kode: 'K3', singkat: 'Mendarat dua kaki', kriteria: 'Mendarat dengan dua kaki, lutut menekuk, tidak jatuh',
        tanda: 'Kedua kaki mendarat, lutut menekuk, seimbang' } ] }
  },
  // Aturan predikat (bagian B dokumen rubrik) — dihitung di js/lapangan.js fungsi hitungPredikat()
  predikat: {
    4: 'Sangat Baik', 3: 'Baik', 2: 'Cukup', 1: 'Perlu Bimbingan'
  },
  aturanTeks: [
    'Sangat Baik (4): ketiga kriteria tampak di kedua percobaan.',
    'Baik (3): ketiga kriteria tampak di salah satu percobaan, atau 2 kriteria yang sama tampak di kedua percobaan.',
    'Cukup (2): minimal 1 kriteria tampak, tetapi belum memenuhi "Baik".',
    'Perlu Bimbingan (1): tidak ada kriteria yang tampak, atau hanya bisa dengan dibantu (D).'
  ],
  ket: { '': '—', D: 'D dibantu', TH: 'TH tidak hadir', N: 'N nilai nanti' },
  petunjuk: [
    'Berdiri di samping lintasan, bukan di depan atau di belakang siswa.',
    'Setiap siswa 2 percobaan. Centang kriteria yang tampak jelas; ragu-ragu = tidak dicentang.',
    'Level bintang tidak memengaruhi nilai: yang dinilai cara bergerak.',
    'Untuk data tesis pakai kode siswa (S01–S30), bukan nama.'
  ],
  // Kolom CSV (bagian I dokumen rubrik)
  kolomCSV: ['tanggal', 'pertemuan', 'kelas', 'kode_siswa', 'tim', 'gerak', 'p1_k1', 'p1_k2', 'p1_k3', 'p2_k1', 'p2_k2', 'p2_k3', 'skor_mentah', 'predikat', 'ket']
};

/* ---------- POS LAPANGAN (kartu pos) ---------- */
window.POS = {
  ikonAman: {
    'IK-ANTRE': 'Satu per satu, tunggu giliran', 'IK-JARAK': 'Jaga jarak', 'IK-MATA': 'Mata ke depan',
    'IK-PELUIT': 'Peluit = berhenti', 'IK-LUTUT': 'Mendarat lutut tekuk', 'IK-ALAT': 'Alat roboh? Rapikan dulu'
  },
  p1: {
    peta: 'aset/denah/peta-pos-p1.svg',
    pos: [
      { no: 1, nama: 'Jembatan Sempit', gerak: 'Berjalan', denah: 'aset/denah/denah-p1-pos1.svg',
        level: ['2 garis', '1 garis', 'jinjit + kantong'],
        rinci: ['berjalan di antara 2 garis berjarak ±30 cm', 'berjalan di atas 1 garis', 'berjalan jinjit di atas 1 garis sambil membawa kantong biji di kepala'],
        aman: ['IK-ANTRE', 'IK-JARAK', 'IK-PELUIT'],
        cek: ['garis rata dan tidak licin', 'ujung lakban rekat', 'kantong biji tidak bocor'] },
      { no: 2, nama: 'Jalan Ular', gerak: 'Berjalan', denah: 'aset/denah/denah-p1-pos2.svg',
        level: ['jauh', 'dekat', 'cepat + mundur'],
        rinci: ['kun berjarak ±1,5 m', 'kun berjarak ±1 m', 'jalan cepat zig-zag, lalu kembali jalan mundur pelan'],
        aman: ['IK-ANTRE', 'IK-ALAT', 'IK-PELUIT'],
        cek: ['tutup botol rapat', 'tidak ada botol kaca/retak', 'jalur mundur bebas'] },
      { no: 3, nama: 'Lari Kilat', gerak: 'Berlari', denah: null,
        level: ['10 m', '15 m', 'ambil + kembali'],
        rinci: ['lari 10 m', 'lari 15 m', 'lari 15 m, ambil 1 kantong biji di kun finis, lari kembali ke start'],
        aman: ['IK-MATA', 'IK-JARAK', 'IK-PELUIT'],
        cek: ['lintasan bebas batu/genangan', 'ada ruang melambat ±3 m setelah finis', 'jalur kembali terpisah'] },
      { no: 4, nama: 'Tangga Kapur', gerak: 'Berjalan → berlari', denah: 'aset/denah/denah-p1-pos4.svg',
        level: ['jalan', 'lari kecil', 'cepat, tanpa garis'],
        rinci: ['berjalan, satu kaki per kotak', 'lari kecil, satu kaki per kotak', 'lari cepat, satu kaki per kotak tanpa menginjak garis'],
        aman: ['IK-ANTRE', 'IK-MATA', 'IK-PELUIT'],
        cek: ['garis kapur jelas', 'permukaan tidak licin', 'ada ruang keluar di ujung tangga'] },
      { no: 5, nama: 'Pos Guru', gerak: 'Berlari (dinilai rubrik)', denah: null, guru: true,
        level: ['10 m', '15 m', 'bolak-balik'],
        rinci: ['lari 10 m (2 kali percobaan)', 'lari 15 m (2 kali)', 'lari 15 m bolak-balik (2 kali)'],
        aman: ['IK-MATA', 'IK-ANTRE', 'IK-PELUIT'],
        cek: ['HP terisi daya, aplikasi terbuka', 'lembar rubrik cetak cadangan', 'lintasan bebas'] }
    ]
  },
  p2: {
    peta: 'aset/denah/peta-pos-p2.svg',
    pos: [
      { no: 1, nama: 'Lompat Sungai', gerak: 'Melompat', denah: 'aset/denah/denah-p2-pos1.svg',
        level: ['kecil', 'sedang', 'lebar'],
        rinci: ['sungai 30 cm', 'sungai 45 cm', 'sungai 60 cm (boleh 2–3 langkah awalan)'],
        aman: ['IK-ANTRE', 'IK-LUTUT', 'IK-ALAT'],
        cek: ['tali rata di tanah', 'pemberat tidak tajam', 'area pendaratan rata'] },
      { no: 2, nama: 'Loncat Simpai', gerak: 'Meloncat', denah: null,
        level: ['1 simpai', '2 simpai', '3 simpai'],
        rinci: ['loncat masuk 1 simpai', '2 simpai berderet, loncat berurutan', '3 simpai berderet, tanpa berhenti lama'],
        aman: ['IK-ANTRE', 'IK-LUTUT', 'IK-PELUIT'],
        cek: ['sambungan selang rapat', 'simpai tidak licin', 'atau: lingkaran kapur sudah digambar'] },
      { no: 3, nama: 'Loncat Katak', gerak: 'Meloncat (loncat katak)', denah: 'aset/denah/denah-p2-pos3.svg',
        level: ['3 kali', '5 kali', '7 kali'],
        rinci: ['3 loncatan kecil', '5 loncatan kecil', '7 loncatan kecil'],
        aman: ['IK-JARAK', 'IK-LUTUT', 'IK-PELUIT'],
        cek: ['permukaan rumput/tanah rata', 'garis jelas', 'jarak antar anak cukup'] },
      { no: 4, nama: 'Lompat Kardus', gerak: 'Melompat', denah: null,
        level: ['rendah', 'sedang', 'tinggi'],
        rinci: ['rintangan 10 cm', 'rintangan 15 cm', 'rintangan 20 cm'],
        aman: ['IK-ANTRE', 'IK-ALAT', 'IK-LUTUT'],
        cek: ['tidak ada paku/staples', 'rintangan roboh bila disentuh ringan', 'area pendaratan rata'] },
      { no: 5, nama: 'Pos Guru', gerak: 'Meloncat dari garis (dinilai rubrik)', denah: null, guru: true,
        level: ['dekat', 'sedang', 'jauh'],
        rinci: ['sasaran ±30 cm', 'sasaran ±50 cm', 'sasaran ±70 cm [perlu verifikasi jarak]'],
        aman: ['IK-ANTRE', 'IK-LUTUT', 'IK-PELUIT'],
        cek: ['HP terisi daya, aplikasi terbuka', 'lembar rubrik cadangan', 'area pendaratan rumput/tanah'] }
    ]
  }
};
