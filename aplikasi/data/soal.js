/* =========================================================
   BANK SOAL GAME SENTUH P1–P2
   Sumber: 03-materi/2026-11-27_bank-soal-game-sentuh-p1-p2_v1.md (disetujui).
   Aturan umum (semua game):
     - tanya → tim diskusi 10 dtk → perwakilan menyentuh/menyeret (tim bergiliran 1 → 5).
     - tepat  : Movira senang + "ting" + 1 bintang tim + alasan (baris `tepat`).
     - belum tepat: TANPA bunyi/kata "salah"; petunjuk lembut (baris `belum`), klip diulang,
       coba sekali lagi. Bila masih belum tepat: jawaban ditunjukkan, tanpa bintang, lanjut.
     - catatan formatif per butir: tepat-1 / tepat-2 / dibantu (disimpan di perangkat).
   `kelas`: butir dipakai untuk kelas berapa (kosong = semua). `cadangan`: hanya bila guru memilih.
   `tepatTeks`: teks umpan balik untuk butir tanpa audio (cadangan).
   ========================================================= */
window.SOAL = {
  // Panggilan tim (dipakai ulang di semua game): Tim 1..5
  panggilTim: ['P1-S17-L03', 'P1-S17-L04', 'P1-S17-L05', 'P1-S17-L06', 'P1-S17-L07'],

  // Gambar pilihan gerak (figur dari kartu langkah; ikon khusus GM1 belum dibuat desainer)
  gerak: {
    jalan: { label: 'Berjalan', fig: 'KL-JLN-2', alt: 'Orang berjalan: satu kaki selalu di tanah.' },
    lari:  { label: 'Berlari',  fig: 'KL-LRI-3', alt: 'Orang berlari: kedua kaki melayang sebentar.' },
    diam:  { label: 'Diam',     fig: 'KL-JLN-1', alt: 'Orang berdiri tegak.' }
  },

  /* ---------- P1-S16 Tubuhku Bekerja (pendukung, K5, C1) ---------- */
  TB: {
    judul: 'Tubuhku Bekerja', intro: ['P1-S16-L01'], belum: 'P1-S16-L08', penutup: ['P1-S16-L09'],
    // zona sentuh pada gambar Movira (koordinat viewBox -10 20 320 370 dari movira-rig.svg)
    zona: {
      kepala: { label: 'kepala', kotak: [[62, 34, 176, 150]] },
      lengan: { label: 'lengan', kotak: [[0, 190, 104, 100], [196, 190, 104, 100]] },
      kaki:   { label: 'kaki',   kotak: [[96, 284, 108, 98]] },
      siku:   { label: 'siku',   kotak: [[16, 192, 92, 86], [192, 192, 92, 86]] },
      lutut:  { label: 'lutut',  kotak: [[96, 284, 108, 98]] }
    },
    butir: [
      { kode: 'TB-1', tanya: 'P1-S16-L02', pilihan: ['kepala', 'lengan', 'kaki'],  kunci: 'kaki',   tepat: 'P1-S16-L03' },
      { kode: 'TB-2', tanya: 'P1-S16-L04', pilihan: ['kepala', 'lengan', 'kaki'],  kunci: 'lengan', tepat: 'P1-S16-L05' },
      // [perlu keputusan pemilik] siku boleh dianggap tepat atau tidak — prototipe: belum tepat (petunjuk lembut)
      { kode: 'TB-3', tanya: 'P1-S16-L06', pilihan: ['kepala', 'siku', 'lutut'],   kunci: 'lutut',  tepat: 'P1-S16-L07' }
    ]
  },

  /* ---------- P1-S17 GM1 Tebak Gerak (K1, C1) ---------- */
  GM1: {
    judul: 'Tebak Gerak', intro: ['P1-S17-L01'], tanya: 'P1-S17-L02', belum: 'P1-S17-L12', cobaLagi: 'P1-S17-L13',
    butir: [
      { kode: 'GM1-1', klip: 'V-11-1', fig: 'KL-JLN-2', siluet: 'Siluet berjalan biasa, tampak samping',
        pilihan: ['jalan', 'lari'], kunci: 'jalan', tepat: 'P1-S17-L08' },
      { kode: 'GM1-2', klip: 'V-11-2', fig: 'KL-LRI-3', siluet: 'Siluet berlari; berhenti sejenak saat kedua kaki melayang',
        pilihan: ['jalan', 'lari'], kunci: 'lari', tepat: 'P1-S17-L09' },
      { kode: 'GM1-3', klip: 'V-11-3', fig: 'KL-LRI-2', siluet: 'Siluet berlari cepat, lengan menekuk berayun',
        pilihan: ['jalan', 'lari', 'diam'], kunci: 'lari', tepat: 'P1-S17-L10' },
      { kode: 'GM1-4', klip: 'V-11-4', fig: 'KL-JLN-1', siluet: 'Siluet berjalan pelan dan tegak',
        pilihan: ['jalan', 'lari', 'diam'], kunci: 'jalan', tepat: 'P1-S17-L11' },
      { kode: 'GM1-5', cadangan: true, kelas: [2], klip: 'V-11-5', fig: 'KL-JLN-2', siluet: 'Siluet berjalan cepat (tanpa fase melayang)',
        pilihan: ['jalan', 'lari', 'diam'], kunci: 'jalan', tepat: null,
        tepatTeks: 'Wah, jeli! Cepat, tapi satu kaki selalu di tanah. Itu berjalan.' }
    ]
  },

  /* ---------- P1-S18 GM2 Benar atau Ups! (K2, C2) — gerak "ups" diperankan Movira ---------- */
  GM2: {
    judul: 'Benar atau Ups!', intro: ['P1-S18-L01', 'P1-S18-L02'], tanya: 'P1-S18-L04',
    butir: [
      { kode: 'GM2-1', ani: 'ANI-13a', ups: true, peraga: 'P1-S18-L03', pose: 'pose-ups-lengan-kaku',
        kunci: 'ups', tepat: 'P1-S18-L05', belum: 'P1-S18-L06', petunjuk: 'lengan' },
      { kode: 'GM2-2', ani: 'ANI-13b', peraga: 'P1-S18-L07', pose: 'semangat',
        kunci: 'benar', tepat: 'P1-S18-L08', belum: 'P1-S18-L09', petunjuk: 'lengan' },
      { kode: 'GM2-3', ani: 'ANI-13c', ups: true, peraga: 'P1-S18-L10', pose: 'kaget-oleng',
        kunci: 'ups', tepat: 'P1-S18-L11', belum: 'P1-S18-L12', petunjuk: 'kaki' },
      { kode: 'GM2-4', ani: 'ANI-13d', peraga: 'P1-S18-L13', pose: 'senang',
        kunci: 'benar', tepat: 'P1-S18-L14', belum: 'P1-S18-L15', petunjuk: 'badan' },
      { kode: 'GM2-5', cadangan: true, ani: 'ANI-13e', ups: true, peraga: null, peragaTeks: 'Movira berjalan membungkuk, mata ke tanah.',
        pose: 'sedih-kecil', kunci: 'ups', tepat: null, belum: null,
        tepatTeks: 'Ups! Badanku bungkuk. Waktu berjalan, badan tegak, mata ke depan.',
        belumTeks: 'Hmm, lihat badanku. Tegak, atau bungkuk?' }
    ]
  },

  /* ---------- P2-S16 Jejak Kakiku (pendukung, K2, C1) ---------- */
  JJ: {
    judul: 'Jejak Kakiku', intro: ['P2-S16-L01', 'P2-S16-L02', 'P2-S16-L03'],  // L02/L03: kartu menyala bergantian
    kenalkan: [ { baris: 'P2-S16-L02', kartu: '12' }, { baris: 'P2-S16-L03', kartu: '22' } ],
    belum: 'P2-S16-L08', penutup: ['P2-S16-L09'],
    kartu: {
      '12': { gambar: 'aset/kartu-langkah/JJK-12.svg', alt: 'Jejak melompat: satu jejak kaki, lalu dua jejak kaki.' },
      '22': { gambar: 'aset/kartu-langkah/JJK-22.svg', alt: 'Jejak meloncat: dua jejak kaki, lalu dua jejak kaki.' }
    },
    butir: [
      { kode: 'JJ-1', tanya: 'P2-S16-L04', kunci: '12', tepat: 'P2-S16-L05' },
      { kode: 'JJ-2', tanya: 'P2-S16-L06', kunci: '22', tepat: 'P2-S16-L07' }
    ]
  },

  /* ---------- P2-S17 GM4 Pasangkan Jejak (K2, C2) — seret klip ke kartu jejak ---------- */
  GM4: {
    judul: 'Pasangkan Jejak', intro: ['P2-S17-L01'], tanya: 'P2-S17-L02', belum: 'P2-S17-L08',
    butir: [
      { kode: 'GM4-1', klip: 'V-03-1',     fig: 'KL-LMP-1', gerak: 'Melompati 2 tali "sungai", tolakan satu kaki', kunci: '12', tepat: 'P2-S17-L03' },
      { kode: 'GM4-2', klip: 'V-10-P2-3',  fig: 'KL-LNC-1', gerak: 'Loncat katak, dua kaki menolak bersamaan',      kunci: '22', tepat: 'P2-S17-L04' },
      { kode: 'GM4-3', klip: 'V-04-1',     fig: 'KL-LNC-2', gerak: 'Meloncat ke dalam simpai dengan dua kaki',      kunci: '22', tepat: 'P2-S17-L05' },
      { kode: 'GM4-4', kelas: [2], klip: 'V-03-4', fig: 'KL-LMP-2', gerak: 'Lari 3 langkah, lalu satu kaki menolak', kunci: '12', tepat: 'P2-S17-L06' },
      // GM4-5: pengganti GM4-4 untuk kelas 1. Kode klip belum ditetapkan di daftar video [perlu verifikasi].
      { kode: 'GM4-5', kelas: [1], klip: 'GM4-5', fig: 'KL-LNC-3', gerak: 'Meloncat ke depan dari garis kapur dengan dua kaki', kunci: '22', tepat: 'P2-S17-L07' }
    ]
  },

  /* ---------- P2-S18 GM3 Susun Langkah (K3, C2) — seret kartu ke kotak 1, 2, 3 ---------- */
  GM3: {
    judul: 'Susun Langkah', intro: ['P2-S18-L01'], belum: 'P2-S18-L10',
    butir: [
      { kode: 'GM3-1', tanya: 'P2-S18-L02', acak: ['KL-LNC-3', 'KL-LNC-1', 'KL-LNC-2'], kunci: ['KL-LNC-1', 'KL-LNC-2', 'KL-LNC-3'], tepat: 'P2-S18-L03' },
      { kode: 'GM3-2', tanya: 'P2-S18-L04', acak: ['KL-LMP-2', 'KL-LMP-3', 'KL-LMP-1'], kunci: ['KL-LMP-1', 'KL-LMP-2', 'KL-LMP-3'], tepat: 'P2-S18-L05' },
      // [perlu keputusan pemilik] GM3-3 dan GM3-4 (urutan perhatian, bukan urutan waktu)
      { kode: 'GM3-3', tanya: 'P2-S18-L06', acak: ['KL-LRI-3', 'KL-LRI-1', 'KL-LRI-2'], kunci: ['KL-LRI-1', 'KL-LRI-2', 'KL-LRI-3'], tepat: 'P2-S18-L07' },
      { kode: 'GM3-4', tanya: 'P2-S18-L08', acak: ['KL-JLN-3', 'KL-JLN-2', 'KL-JLN-1'], kunci: ['KL-JLN-1', 'KL-JLN-2', 'KL-JLN-3'], tepat: 'P2-S18-L09' }
    ]
  },

  // Kata kunci kartu langkah (teks layar bagian C) — dipakai GM3 dan alt text
  kartu: {
    'KL-JLN-1': { kata: 'Tegak', alt: 'Langkah 1, Tegak: badan lurus dan mata melihat ke depan.' },
    'KL-JLN-2': { kata: 'Ayun', alt: 'Langkah 2, Ayun: kaki berpita maju, tangan tanpa pita ikut maju.' },
    'KL-JLN-3': { kata: 'Tapak', alt: 'Langkah 3, Tapak: tumit menapak dulu, lalu ujung kaki.' },
    'KL-LRI-1': { kata: 'Tekuk', alt: 'Langkah 1, Tekuk: kedua lengan ditekuk.' },
    'KL-LRI-2': { kata: 'Ayun', alt: 'Langkah 2, Ayun: lengan yang ditekuk berayun maju dan mundur.' },
    'KL-LRI-3': { kata: 'Terbang', alt: 'Langkah 3, Terbang: sesaat kedua kaki tidak menyentuh tanah.' },
    'KL-LMP-1': { kata: 'Satu Kaki', alt: 'Langkah 1, Satu Kaki: satu kaki mendorong tanah.' },
    'KL-LMP-2': { kata: 'Ayun', alt: 'Langkah 2, Ayun: lengan diayun ke depan dan ke atas.' },
    'KL-LMP-3': { kata: 'Mendarat', alt: 'Langkah 3, Mendarat: mendarat dengan dua kaki dan lutut menekuk.' },
    'KL-LNC-1': { kata: 'Tekuk', alt: 'Langkah 1, Tekuk: lutut menekuk dan lengan ke belakang.' },
    'KL-LNC-2': { kata: 'Dua Kaki', alt: 'Langkah 2, Dua Kaki: lengan diayun, dua kaki mendorong tanah bersama.' },
    'KL-LNC-3': { kata: 'Mendarat', alt: 'Langkah 3, Mendarat: mendarat dengan dua kaki di dalam lingkaran, lutut menekuk.' }
  }
};
