/* =========================================================
   PERTEMUAN 1 — Berjalan & Berlari (Mode Kelas, 24 layar)
   Sumber: storyboard 04-visual/storyboard-p1-p2 (urutan, durasi, teks, media, alt)
           + naskah 03-materi/2026-11-28_naskah-narasi-movira-p1-p2_v2.md (ID baris).
   Arti kolom:
     kode    : kode layar desain (K-SIN, K-VID, ...)
     jenis   : tata letak layar di js/kelas.js
     durasi  : detik (rencana storyboard)
     teks    : teks layar di area anak
     media   : kode video/animasi/audio yang direncanakan (penanda bila file belum ada)
     kegiatan: yang dilakukan siswa · interaksi: yang disentuh guru/siswa
     alt     : teks alternatif layar
     awal    : baris yang diputar otomatis saat layar dibuka (berurutan)
     lanjut  : baris yang diputar satu per satu lewat tombol "Baris ▶" di bilah guru
     akhir   : baris yang diputar setelah semua benda di layar disentuh
     ekspresi: ganti ekspresi Movira untuk baris tertentu (nama file di aset/movira)
   Isi khusus tiap jenis ada di kolom `isi`. Butir game ada di data/soal.js.
   ========================================================= */
window.PERTEMUAN = window.PERTEMUAN || {};
window.PERTEMUAN.p1 = {
  id: 'p1', no: 1, judul: 'Berjalan & Berlari', misi: 'Misi 1',
  tujuan: 'Mengenal dan menirukan berjalan dan berlari; mengumpulkan Kepingan Jalan dan Lari (2/6).',
  kepinganAwal: [],                 // kepingan yang sudah menyala sebelum pertemuan
  kepinganTarget: ['jalan', 'lari'],
  layar: [
    { kode: 'K-SIN', nama: 'Sinyal Perhatian', durasi: 30, jenis: 'sinyal', teks: '1 · 2 · 3',
      media: ['ANI-01', 'A-SIN bunyi 3 nada'],
      kegiatan: 'Guru menyentuh tombol Sinyal. Siswa menjawab "Satu, dua... siap!", diam, melihat layar.',
      interaksi: 'Tombol Sinyal di bilah guru (bisa dipanggil kapan saja). Tidak ada sentuhan siswa.',
      alt: 'Movira muncul dari bawah layar dengan lambang petir di dada berkedip; angka satu, dua, tiga muncul bergantian.',
      awal: ['P1-S01-L01', 'P1-S01-R01', 'P1-S01-L02'] },

    { kode: 'K-SAL', nama: 'Salam Movira', durasi: 60, jenis: 'salam', teks: 'Halo!', media: ['ANI-02'],
      kegiatan: 'Siswa membalas salam dan menjawab "Mau!".', interaksi: 'Guru menyentuh Lanjut.',
      alt: 'Movira, robot kecil, melambai; di belakangnya pantai sebuah pulau.',
      awal: ['P1-S02-L01', 'P1-S02-R01', 'P1-S02-L02', 'P1-S02-L03', 'P1-S02-R02', 'P1-S02-L04'] },

    { kode: 'K-ATR', nama: 'Aturan Bergambar', durasi: 90, jenis: 'aturan', teks: 'Lihat · Dengar · Tenang · Antre',
      media: ['ANI-03'],
      kegiatan: 'Siswa memperagakan isyarat: tunjuk mata, pegang telinga, jari di bibir, tangan di pangkuan.',
      interaksi: 'Guru/siswa menyentuh tiap ikon → ikon membesar + narasi (L02–L05).',
      alt: 'Empat gambar aturan: mata, telinga, jari di bibir, anak-anak berbaris.',
      awal: ['P1-S03-L01'], akhir: ['P1-S03-L06'],
      isi: { ikon: [
        { kata: 'Lihat',  gambar: 'aset/ikon/aturan/aturan-lihat.svg',  baris: 'P1-S03-L02' },
        { kata: 'Dengar', gambar: 'aset/ikon/aturan/aturan-dengar.svg', baris: 'P1-S03-L03' },
        { kata: 'Tenang', gambar: 'aset/ikon/aturan/aturan-tenang.svg', baris: 'P1-S03-L04' },
        { kata: 'Antre',  gambar: 'aset/ikon/aturan/aturan-antre.svg',  baris: 'P1-S03-L05' } ] } },

    { kode: 'K-TIM', nama: 'Papan Tim', durasi: 60, jenis: 'tim', teks: '1 2 3 4 5', media: ['ANI-04'],
      kegiatan: 'Siswa duduk per tim dan mencari ikon timnya.',
      interaksi: 'Guru menyentuh ikon tim paling rapi = +1 bintang (bunyi "ting").',
      alt: 'Lima ikon tim bernomor: matahari, daun, ombak, bunga, batu, masing-masing dengan kolom bintang.',
      awal: ['P1-S04-L01', 'P1-S04-L02'], isi: { barisBintang: 'P1-S04-L03' } },

    { kode: 'K-MIS', nama: 'Misi 1', durasi: 90, jenis: 'misi', teks: 'Misi 1', media: ['ANI-05'],
      kegiatan: 'Siswa maju menyentuh 2 kepingan yang berkedip.',
      interaksi: 'Sentuh kepingan → kepingan bergoyang + narasi nama (L04, L05).',
      alt: 'Peta Pulau Gerak dengan enam kepingan roda gigi; dua kepingan bergambar kaki berjalan dan kaki berlari berkedip.',
      awal: ['P1-S05-L01', 'P1-S05-L02', 'P1-S05-L03'], akhir: ['P1-S05-L06'],
      ekspresi: { 'P1-S05-L02': 'sedih-kecil' },
      isi: { keping: [ { id: 'jalan', baris: 'P1-S05-L04' }, { id: 'lari', baris: 'P1-S05-L05' } ] } },

    { kode: 'K-JDA', nama: 'Jeda Gerak 1', durasi: 90, jenis: 'jeda', teks: '1:30 (timer)',
      media: ['ANI-06 = V-08 "Ikuti Movira"', 'musik'],
      kegiatan: 'Siswa berdiri di tempat dan meniru: tepuk tangan, angkat lutut, putar lengan, jinjit. Guru memimpin bersama video.',
      interaksi: 'Timer 1:30; guru Mulai/Berhenti.',
      alt: 'Movira bergerak: tepuk tangan, angkat lutut, putar lengan, jinjit; timer hitung mundur.',
      // baris diputar menurut kolom "waktu" di naskah saat timer berjalan
      isi: { video: 'V-08', timer: 90, baris: ['P1-S06-L01', 'P1-S06-L02', 'P1-S06-L03', 'P1-S06-L04', 'P1-S06-L05', 'P1-S06-L06'] } },

    { kode: '—', nama: 'Ingat-ingat', durasi: 60, jenis: 'ingat', teks: '?', media: ['ANI-07', '2 gambar'],
      kegiatan: 'Guru menunjuk 2–3 siswa; siswa menjawab dari pengalaman.',
      interaksi: 'Guru menyentuh gambar sesuai jawaban → gambar membesar.',
      alt: 'Gambar pertama: anak berjalan ke sekolah membawa tas. Gambar kedua: anak-anak berlari bermain kejar-kejaran di halaman.',
      awal: ['P1-S07-L01'], lanjut: ['P1-S07-L02', 'P1-S07-L03'],
      isi: { gambar: [
        { label: 'anak berjalan ke sekolah', fig: 'KL-JLN-2', catatan: 'gambar ANI-07 belum ada' },
        { label: 'anak berlari kejar-kejaran', fig: 'KL-LRI-2', catatan: 'gambar ANI-07 belum ada' } ] } },

    { kode: 'K-VID', nama: 'Video Berjalan', durasi: 60, jenis: 'video', teks: 'Berjalan', media: ['V-01 (V-01-1…4)'],
      kegiatan: 'Siswa menonton.',
      interaksi: 'Guru: Ulang, Lambat (0,5×), Sudut (samping/depan). Subtitle tampil. Judul tetap tampil sebagai label putih (revisi 0.1.1; storyboard: hilang setelah 3 dtk).',
      alt: 'Video guru berjalan lurus dilihat dari samping lalu dari depan; panah kecil menunjuk lengan dan tumit.',
      isi: { video: 'V-01', judul: 'Berjalan', fig: 'KL-JLN-2', catatan: 'guru berpita merah',
             baris: ['P1-S08-N01', 'P1-S08-N02', 'P1-S08-N03', 'P1-S08-N04'] } },

    { kode: 'K-KRT', nama: 'Kartu Langkah Berjalan', durasi: 90, jenis: 'kartu', teks: '1 Tegak · 2 Ayun · 3 Tapak',
      media: ['KL-JLN-1…3', 'klip 3 dtk dari V-01'],
      kegiatan: 'Siswa per tim maju menyentuh kartu 1, 2, 3 bergantian.',
      interaksi: 'Sentuh kartu → Movira membacakan + klip 3 dtk.',
      alt: 'Tiga kartu langkah berjalan berdampingan.',
      awal: ['P1-S09-L01'],
      isi: { klip: 'V-01', kartu: [
        { kode: 'KL-JLN-1', kata: 'Tegak', baris: 'P1-S09-L02' },
        { kode: 'KL-JLN-2', kata: 'Ayun',  baris: 'P1-S09-L03' },
        { kode: 'KL-JLN-3', kata: 'Tapak', baris: 'P1-S09-L04' } ] } },

    { kode: 'K-TIR', nama: 'Tiru di Tempat: Berjalan', durasi: 90, jenis: 'tiru', teks: '0:20 (timer)',
      media: ['V-01-5 (loop 20 dtk)', 'ANI-08 (V-12)'],
      kegiatan: 'Seluruh kelas berjalan di tempat 2 × 20 dtk; guru memberi umpan balik lisan.',
      interaksi: 'Timer 0:20, Mulai/Ulang.',
      alt: 'Video berjalan diulang; Movira kecil di pojok mencoba berjalan, awalnya lengan kaku lalu berayun.',
      awal: ['P1-S10-L01', 'P1-S10-L02', 'P1-S10-L03', 'P1-S10-R01', 'P1-S10-L04'], lanjut: ['P1-S10-L05', 'P1-S10-L06'],
      ekspresi: { 'P1-S10-L02': 'pose-ups-lengan-kaku', 'P1-S10-L03': 'bingung-ramah', 'P1-S10-L04': 'senang' },
      isi: { video: 'V-01-5', fig: 'KL-JLN-2', timer: 20, catatan: 'loop 20 dtk', ani: 'ANI-08' } },

    { kode: 'K-MIS', nama: 'Kepingan Jalan', durasi: 30, jenis: 'keping', teks: 'Jalan ✓', media: ['ANI-09', 'SFX klik'],
      kegiatan: 'Siswa menonton; guru memberi bintang ke tim paling fokus.', interaksi: 'Tombol Poin di bilah guru.',
      alt: 'Kepingan Jalan terbang masuk ke dada Movira dan lambang petir di dadanya menyala.',
      awal: ['P1-S11-L01'], isi: { keping: 'jalan', kata: 'Jalan' } },

    { kode: 'K-VID', nama: 'Video Berlari', durasi: 60, jenis: 'video', teks: 'Berlari', media: ['V-02 (V-02-1…4)'],
      kegiatan: 'Siswa menonton.', interaksi: 'Ulang, Lambat (0,5×), Sudut.',
      alt: 'Video guru berlari dari samping, lalu diperlambat; lingkaran menyorot saat kedua kaki tidak menyentuh tanah.',
      isi: { video: 'V-02', judul: 'Berlari', fig: 'KL-LRI-3', catatan: '0,5× + lingkaran sorot', sorot: 'kaki terbang',
             baris: ['P1-S12-N01', 'P1-S12-N02', 'P1-S12-N03', 'P1-S12-N04'] } },

    { kode: 'K-KRT', nama: 'Kartu Langkah Berlari', durasi: 90, jenis: 'kartu', teks: '1 Tekuk · 2 Ayun · 3 Terbang',
      media: ['KL-LRI-1…3', 'klip 3 dtk dari V-02'],
      kegiatan: 'Siswa maju menyentuh kartu.', interaksi: 'Sentuh kartu → Movira membacakan + klip 3 dtk.',
      alt: 'Tiga kartu langkah berlari berdampingan.',
      awal: ['P1-S13-L01'],
      isi: { klip: 'V-02', kartu: [
        { kode: 'KL-LRI-1', kata: 'Tekuk',   baris: 'P1-S13-L02' },
        { kode: 'KL-LRI-2', kata: 'Ayun',    baris: 'P1-S13-L03' },
        { kode: 'KL-LRI-3', kata: 'Terbang', baris: 'P1-S13-L04' } ] } },

    { kode: 'K-TIR', nama: 'Tiru di Tempat: Berlari', durasi: 90, jenis: 'tiru', teks: '0:20 (timer)',
      media: ['V-02-5 (loop + patung)', 'ANI-10'],
      kegiatan: 'Kelas lari di tempat 2 × 20 dtk dengan jeda "patung".', interaksi: 'Timer 0:20.',
      alt: 'Video lari di tempat; Movira ikut berlari di tempat.',
      awal: ['P1-S14-L01', 'P1-S14-L02', 'P1-S14-L03'], lanjut: ['P1-S14-L04', 'P1-S14-L05'],
      isi: { video: 'V-02-5', fig: 'KL-LRI-2', timer: 20, catatan: 'loop 20 dtk + patung', ani: 'ANI-10' } },

    { kode: 'K-SIN', nama: 'Sinyal (reset)', durasi: 30, jenis: 'sinyal', teks: '1 · 2 · 3', media: ['ANI-01'],
      kegiatan: 'Siswa duduk kembali; guru memberi bintang ke tim yang paling cepat tenang.', interaksi: 'Tombol Sinyal, lalu Poin.',
      alt: 'Sama dengan P1-S01: Movira muncul dari bawah layar; angka satu, dua, tiga muncul bergantian.',
      awal: ['P1-S15-L01'] },

    { kode: 'K-GM', nama: 'Tubuhku Bekerja (TB-1…3)', durasi: 120, jenis: 'tubuh', teks: '(tanpa teks)', media: ['ANI-11 (G-TBH)'],
      kegiatan: 'Perwakilan 3 tim maju menyentuh bagian tubuh yang disebut.',
      interaksi: 'Tepat → bagian menyala + "ting"; belum tepat → L08, coba lagi.',
      alt: 'Movira berdiri besar; kaki, lengan, dan lutut dapat disentuh dan menyala.',
      isi: { game: 'TB' } },

    { kode: 'K-GM1', nama: 'Tebak Gerak (GM1-1…4)', durasi: 240, jenis: 'gm1', teks: '?', media: ['V-11 siluet 5 dtk', 'ANI-12 reaksi'],
      kegiatan: 'Tim berdiskusi 10 dtk; perwakilan tim bergiliran maju menyentuh gambar.',
      interaksi: 'Sentuh 1 dari 2–3 gambar besar. Tepat → +1 bintang; belum tepat → klip diulang, coba sekali lagi.',
      alt: 'Klip bayangan hitam orang bergerak, lalu dua atau tiga gambar pilihan besar.',
      isi: { game: 'GM1' } },

    { kode: 'K-GM2', nama: 'Benar atau Ups! (GM2-1…4)', durasi: 240, jenis: 'gm2', teks: 'Benar · Ups (pada 2 tombol)',
      media: ['ANI-13a–d (V-12)'],
      kegiatan: 'Seluruh kelas menjawab dengan tubuh (berdiri + tangan ke atas = Benar, jongkok = Ups), lalu 1 perwakilan tim menyentuh tombol.',
      interaksi: 'Tombol Benar (jempol, hijau) / Ups (wajah bingung, oranye).',
      alt: 'Movira memperagakan gerak; di bawahnya tombol jempol bertuliskan Benar dan tombol wajah bingung bertuliskan Ups.',
      isi: { game: 'GM2' } },

    { kode: 'K-MIS', nama: 'Kepingan Lari', durasi: 30, jenis: 'keping', teks: 'Lari ✓', media: ['ANI-14'],
      kegiatan: 'Siswa menonton Movira berlari keliling layar dengan benar.', interaksi: '—',
      alt: 'Kepingan Lari masuk ke dada Movira; Movira berlari kecil mengelilingi layar.',
      awal: ['P1-S19-L01'], isi: { keping: 'lari', kata: 'Lari' } },

    { kode: 'K-POS', nama: 'Peta Pos', durasi: 180, jenis: 'pos', teks: '1 2 3 4 5', media: ['ANI-15', 'kartu pos besar ×5'],
      kegiatan: 'Siswa melihat pos awal timnya.',
      interaksi: 'Guru menyentuh tiap pos → kartu pos besar muncul 10 dtk (L02–L06).',
      alt: 'Denah lapangan dengan lima pos bernomor bergambar, ikon tim di pos awal, dan panah searah jarum jam.',
      awal: ['P1-S20-L01'], akhir: ['P1-S20-L07', 'P1-S20-L08'],
      isi: { peta: 'aset/denah/peta-pos-p1.svg',
             baris: ['P1-S20-L02', 'P1-S20-L03', 'P1-S20-L04', 'P1-S20-L05', 'P1-S20-L06'],
             bunyiSetelah: 'P1-S20-L08' } },

    { kode: 'K-LVL', nama: 'Pilih Level', durasi: 90, jenis: 'level', teks: '★ · ★★ · ★★★', media: ['V-10-P1-3-1…3', 'ANI-15'],
      kegiatan: 'Siswa menunjukkan 1/2/3 jari untuk pilihannya.', interaksi: 'Sentuh level → klip 5 dtk.',
      alt: 'Tiga klip pendek lari: 10 meter, 15 meter, dan 15 meter sambil mengambil kantong biji.',
      awal: ['P1-S21-L01'], akhir: ['P1-S21-L05', 'P1-S21-L06'],
      isi: { fig: 'KL-LRI-2', level: [
        { klip: 'V-10-P1-3-1', kata: 'lari 10 m', baris: 'P1-S21-L02' },
        { klip: 'V-10-P1-3-2', kata: 'lari 15 m', baris: 'P1-S21-L03' },
        { klip: 'V-10-P1-3-3', kata: '15 m + kantong biji', baris: 'P1-S21-L04' } ] } },

    { kode: 'K-AMN', nama: 'Aman di Lapangan', durasi: 60, jenis: 'aman', teks: 'Aman', media: ['ANI-16'],
      kegiatan: 'Siswa memperagakan "berhenti seperti patung".', interaksi: 'Sentuh ikon → narasi.',
      alt: 'Tiga ikon: dua anak berjarak, anak berlari dengan mata ke depan, peluit dengan anak berdiri diam.',
      awal: ['P1-S22-L01'],
      isi: { ikon: [
        { gambar: 'aset/ikon/keselamatan/IK-JARAK.svg',  alt: 'Dua anak berjarak, ada panah di antaranya.', baris: 'P1-S22-L02' },
        { gambar: 'aset/ikon/keselamatan/IK-MATA.svg',   alt: 'Anak berlari sambil melihat ke depan.',      baris: 'P1-S22-L03' },
        { gambar: 'aset/ikon/keselamatan/IK-PELUIT.svg', alt: 'Peluit berbunyi dan anak berhenti diam.',    baris: 'P1-S22-L04' } ] } },

    { kode: 'K-TUP', nama: 'Penutup', durasi: 90, jenis: 'tutup', teks: '2/6', media: ['ANI-17'],
      kegiatan: 'Siswa mengangkat jempol (atas/samping/bawah).', interaksi: 'Guru boleh menyentuh hitungan cepat jempol (opsional).',
      alt: 'Peta misi dengan dua kepingan menyala, papan bintang tim, dan tiga gambar jempol: ke atas, ke samping, ke bawah.',
      awal: ['P1-S23-L01', 'P1-S23-L02', 'P1-S23-L03', 'P1-S23-L04'], lanjut: ['P1-S23-L05'],
      ekspresi: { 'P1-S23-L02': 'bangga' } },

    { kode: 'K-TUP', nama: 'Transisi', durasi: 30, jenis: 'transisi', teks: '0:30 (timer)', media: ['ANI-17', 'musik berbaris'],
      kegiatan: 'Siswa berbaris per tim.', interaksi: 'Timer 0:30.',
      alt: 'Ikon anak-anak berbaris per tim dan hitung mundur.',
      awal: ['P1-S24-L01'], lanjut: ['P1-S24-L02'],
      isi: { timer: 30, saatHabis: ['P1-S24-L02'] } }
  ]
};
