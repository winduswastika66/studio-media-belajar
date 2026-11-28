/* =========================================================
   PERTEMUAN 2 — Melompat & Meloncat (Mode Kelas, 24 layar)
   Struktur kolom sama dengan data/p1.js (lihat penjelasan di sana).
   Definisi (dikonfirmasi pemilik 27-11-2026): melompat = tolakan 1 kaki (jejak 1 → 2),
   meloncat = tolakan 2 kaki (jejak 2 → 2).
   ========================================================= */
window.PERTEMUAN = window.PERTEMUAN || {};
window.PERTEMUAN.p2 = {
  id: 'p2', no: 2, judul: 'Melompat & Meloncat', misi: 'Misi 2',
  tujuan: 'Membedakan melompat (tolakan 1 kaki) dan meloncat (tolakan 2 kaki); mengumpulkan Kepingan Lompat dan Loncat (4/6).',
  kepinganAwal: ['jalan', 'lari'],
  kepinganTarget: ['lompat', 'loncat'],
  layar: [
    { kode: 'K-SIN', nama: 'Sinyal Perhatian', durasi: 30, jenis: 'sinyal', teks: '1 · 2 · 3', media: ['ANI-01', 'A-SIN'],
      kegiatan: 'Guru menyentuh Sinyal; siswa menjawab dan melihat layar.', interaksi: 'Tombol Sinyal di bilah guru.',
      alt: 'Movira muncul dari bawah layar dengan lambang petir di dada berkedip; angka satu, dua, tiga muncul bergantian.',
      awal: ['P2-S01-L01', 'P2-S01-R01', 'P2-S01-L02'] },

    { kode: 'K-SAL', nama: 'Salam Movira', durasi: 60, jenis: 'salam', teks: 'Halo!', media: ['ANI-18 (rakitan ANI-13b, 13d)'],
      kegiatan: 'Siswa membalas salam dan menjawab "Mau!/Ya!".', interaksi: 'Guru menyentuh Lanjut.',
      alt: 'Movira melambai, lalu berjalan dan berlari dengan lengan berayun.',
      awal: ['P2-S02-L01', 'P2-S02-R01', 'P2-S02-L02', 'P2-S02-L03', 'P2-S02-R02'],
      isi: { jalanSaat: 'P2-S02-L02' } },

    { kode: 'K-ATR', nama: 'Aturan Bergambar', durasi: 90, jenis: 'aturan', teks: 'Lihat · Dengar · Tenang · Antre', media: ['ANI-03'],
      kegiatan: 'Siswa menyentuh ikon dan memperagakan isyarat; penekanan antre (A2).',
      interaksi: 'Sentuh ikon → membesar + narasi; ikon Antre berdenyut pelan.',
      alt: 'Empat gambar aturan; gambar anak berbaris tampak lebih menonjol.',
      awal: ['P2-S03-L01'], akhir: ['P2-S03-L06'],
      isi: { denyut: 3, ikon: [
        { kata: 'Lihat',  gambar: 'aset/ikon/aturan/aturan-lihat.svg',  baris: 'P2-S03-L02' },
        { kata: 'Dengar', gambar: 'aset/ikon/aturan/aturan-dengar.svg', baris: 'P2-S03-L03' },
        { kata: 'Tenang', gambar: 'aset/ikon/aturan/aturan-tenang.svg', baris: 'P2-S03-L04' },
        { kata: 'Antre',  gambar: 'aset/ikon/aturan/aturan-antre.svg',  baris: 'P2-S03-L05' } ] } },

    { kode: 'K-TIM', nama: 'Papan Tim', durasi: 60, jenis: 'tim', teks: '1 2 3 4 5', media: ['ANI-04'],
      kegiatan: 'Siswa duduk per tim (tim sama dengan P1).',
      interaksi: 'Guru menyentuh ikon tim paling rapi = +1 bintang; bintang mulai dari 0.',
      alt: 'Lima ikon tim bernomor dengan kolom bintang kosong.',
      awal: ['P2-S04-L01', 'P2-S04-L02'], isi: { barisBintang: 'P2-S04-L03' } },

    { kode: 'K-MIS', nama: 'Misi 2', durasi: 90, jenis: 'misi', teks: 'Misi 2', media: ['ANI-19'],
      kegiatan: 'Siswa maju menyentuh 2 kepingan berkedip.', interaksi: 'Sentuh kepingan → narasi nama (L03, L04).',
      alt: 'Peta Pulau Gerak; kepingan jalan dan lari menyala, kepingan bergambar kaki melompat dan kaki meloncat berkedip.',
      awal: ['P2-S05-L01', 'P2-S05-L02'], akhir: ['P2-S05-L05'],
      isi: { keping: [ { id: 'lompat', baris: 'P2-S05-L03' }, { id: 'loncat', baris: 'P2-S05-L04' } ] } },

    { kode: 'K-JDA', nama: 'Jeda Gerak', durasi: 90, jenis: 'jeda', teks: '1:30 (timer)', media: ['ANI-06 = V-08 (sama dengan P1)'],
      kegiatan: 'Siswa berdiri dan meniru di tempat.', interaksi: 'Timer 1:30.',
      alt: 'Sama dengan P1-S06: Movira bergerak: tepuk tangan, angkat lutut, putar lengan, jinjit; timer hitung mundur.',
      isi: { video: 'V-08', timer: 90, baris: ['P2-S06-L01', 'P2-S06-L02', 'P2-S06-L03', 'P2-S06-L04', 'P2-S06-L05', 'P2-S06-L06'] } },

    { kode: '—', nama: 'Ingat-ingat', durasi: 60, jenis: 'ingat', teks: '?', media: ['ANI-20', '2 gambar'],
      kegiatan: 'Guru menunjuk 2–3 siswa menjawab.', interaksi: 'Guru menyentuh gambar sesuai jawaban.',
      alt: 'Gambar pertama: genangan air kecil di jalan menuju sekolah. Gambar kedua: katak di atas daun teratai.',
      awal: ['P2-S07-L01'], lanjut: ['P2-S07-L02', 'P2-S07-L03'],
      isi: { gambar: [
        { label: 'genangan air di jalan', fig: null, catatan: 'gambar ANI-20 belum ada' },
        { label: 'katak di daun teratai', fig: null, catatan: 'gambar ANI-20 belum ada' } ] } },

    { kode: 'K-VID', nama: 'Video Melompat', durasi: 60, jenis: 'video', teks: 'Melompat', media: ['V-03 (V-03-1…3)'],
      kegiatan: 'Siswa menonton.', interaksi: 'Ulang, Lambat (0,5×), Sudut.',
      alt: 'Video guru melompati dua tali di tanah dengan tolakan satu kaki, dilihat dari samping lalu diperlambat; jejak satu kaki lalu dua kaki muncul.',
      isi: { video: 'V-03', judul: 'Melompat', fig: 'KL-LMP-1', catatan: 'melewati 2 tali',
             jejak: { kartu: 'JJK-12', label: 'Jejak melompat', saat: 'P2-S08-N05' },
             baris: ['P2-S08-N01', 'P2-S08-N02', 'P2-S08-N03', 'P2-S08-N04', 'P2-S08-N05'] } },

    { kode: 'K-KRT', nama: 'Kartu Langkah Melompat', durasi: 90, jenis: 'kartu', teks: '1 Satu Kaki · 2 Ayun · 3 Mendarat',
      media: ['KL-LMP-1…3', 'klip 3 dtk dari V-03'],
      kegiatan: 'Siswa maju menyentuh kartu.', interaksi: 'Sentuh kartu → Movira membacakan + klip 3 dtk.',
      alt: 'Tiga kartu langkah melompat berdampingan.',
      awal: ['P2-S09-L01'],
      isi: { klip: 'V-03', kartu: [
        { kode: 'KL-LMP-1', kata: 'Satu Kaki', baris: 'P2-S09-L02' },
        { kode: 'KL-LMP-2', kata: 'Ayun',      baris: 'P2-S09-L03' },
        { kode: 'KL-LMP-3', kata: 'Mendarat',  baris: 'P2-S09-L04' } ] } },

    { kode: 'K-TIR', nama: 'Tiru di Tempat: Melompat', durasi: 90, jenis: 'tiru', teks: '0:20 (timer)',
      media: ['GAP: guru memperagakan langsung (tanpa klip video)', 'ANI-21 (V-12)'],
      kegiatan: 'Kelas melompat kecil di tempat 2 × 20 dtk (tolak satu kaki, mendarat dua kaki). Meja/kursi dijauhkan.',
      interaksi: 'Timer 0:20.',
      alt: 'Movira mencoba melompat kecil, mendarat satu kaki dan oleng, lalu mendarat dua kaki; guru memperagakan langsung.',
      awal: ['P2-S10-L01', 'P2-S10-L02', 'P2-S10-L03', 'P2-S10-L04', 'P2-S10-R01', 'P2-S10-L05'], lanjut: ['P2-S10-L06'],
      ekspresi: { 'P2-S10-L03': 'pose-ups-mendarat-oleng', 'P2-S10-L04': 'kaget-oleng', 'P2-S10-L05': 'senang' },
      isi: { video: null, guruLangsung: true, fig: 'KL-LMP-1', timer: 20, catatan: 'guru memperagakan langsung', ani: 'ANI-21' } },

    { kode: 'K-MIS', nama: 'Kepingan Lompat', durasi: 30, jenis: 'keping', teks: 'Lompat ✓', media: ['ANI-22'],
      kegiatan: 'Siswa menonton; guru memberi bintang.', interaksi: 'Tombol Poin.',
      alt: 'Kepingan Lompat masuk ke dada Movira.',
      awal: ['P2-S11-L01'], isi: { keping: 'lompat', kata: 'Lompat' } },

    { kode: 'K-VID', nama: 'Video Meloncat', durasi: 60, jenis: 'video', teks: 'Meloncat', media: ['V-04 (V-04-1…4)'],
      kegiatan: 'Siswa menonton.', interaksi: 'Ulang, Lambat (0,5×), Sudut (samping + depan).',
      alt: 'Video guru meloncat ke dalam lingkaran dengan dua kaki, dari samping dan depan, lalu diperlambat; jejak dua kaki lalu dua kaki muncul.',
      isi: { video: 'V-04', judul: 'Meloncat', fig: 'KL-LNC-2', catatan: 'ke dalam simpai',
             jejak: { kartu: 'JJK-22', label: 'Jejak meloncat', saat: 'P2-S12-N05' },
             baris: ['P2-S12-N01', 'P2-S12-N02', 'P2-S12-N03', 'P2-S12-N04', 'P2-S12-N05'] } },

    { kode: 'K-KRT', nama: 'Kartu Langkah Meloncat', durasi: 90, jenis: 'kartu', teks: '1 Tekuk · 2 Dua Kaki · 3 Mendarat',
      media: ['KL-LNC-1…3', 'klip 3 dtk dari V-04'],
      kegiatan: 'Siswa maju menyentuh kartu.', interaksi: 'Sentuh kartu → Movira membacakan + klip 3 dtk.',
      alt: 'Tiga kartu langkah meloncat berdampingan.',
      awal: ['P2-S13-L01'],
      isi: { klip: 'V-04', kartu: [
        { kode: 'KL-LNC-1', kata: 'Tekuk',    baris: 'P2-S13-L02' },
        { kode: 'KL-LNC-2', kata: 'Dua Kaki', baris: 'P2-S13-L03' },
        { kode: 'KL-LNC-3', kata: 'Mendarat', baris: 'P2-S13-L04' } ] } },

    { kode: 'K-TIR', nama: 'Tiru di Tempat: Meloncat', durasi: 90, jenis: 'tiru', teks: '0:20 (timer)',
      media: ['V-04-5 (loop 20 dtk)', 'ANI-23'],
      kegiatan: 'Kelas meloncat kecil di tempat 2 × 20 dtk.', interaksi: 'Timer 0:20.',
      alt: 'Video loncatan kecil di tempat; Movira ikut meloncat.',
      awal: ['P2-S14-L01', 'P2-S14-L02', 'P2-S14-L03'], lanjut: ['P2-S14-L04', 'P2-S14-L05'],
      isi: { video: 'V-04-5', fig: 'KL-LNC-2', timer: 20, catatan: 'loncat rendah 5–10 cm', ani: 'ANI-23' } },

    { kode: 'K-SIN', nama: 'Sinyal (reset)', durasi: 30, jenis: 'sinyal', teks: '1 · 2 · 3', media: ['ANI-01'],
      kegiatan: 'Siswa duduk kembali.', interaksi: 'Tombol Sinyal.',
      alt: 'Sama dengan P1-S01: Movira muncul dari bawah layar; angka satu, dua, tiga muncul bergantian.',
      awal: ['P2-S15-L01'] },

    { kode: 'K-JJK', nama: 'Jejak Kakiku (JJ-1, JJ-2)', durasi: 120, jenis: 'jejak', teks: '(tanpa teks; grafis 1 → 2 dan 2 → 2)',
      media: ['ANI-24', 'JJK-12, JJK-22'],
      kegiatan: 'Perwakilan tim maju menyentuh jejak yang disebut.',
      interaksi: 'Tepat → kartu menyala + bintang; belum tepat → L08.',
      alt: 'Dua kartu jejak kaki besar: kartu bingkai bulat berisi satu jejak lalu dua jejak; kartu bingkai persegi berisi dua jejak lalu dua jejak.',
      isi: { game: 'JJ' } },

    { kode: 'K-GM4', nama: 'Pasangkan Jejak (GM4-1…4)', durasi: 240, jenis: 'gm4', teks: '1 → 2 · 2 → 2 (grafis jejak)',
      media: ['klip 5 dtk: V-03-1, V-10-P2-3, V-04-1, V-03-4', 'ANI-25'],
      kegiatan: 'Diskusi tim 10 dtk; perwakilan menyeret klip ke jejak. Kelas 1: GM4-1, 2, 3 (+GM4-5); kelas 2: GM4-1 s.d. 4.',
      interaksi: 'Seret–lepas ke kartu jejak; bila belum tepat klip diulang 0,5×.',
      alt: 'Klip gerak pendek di atas, dua kartu jejak di bawah sebagai tempat menyeret.',
      isi: { game: 'GM4' } },

    { kode: 'K-GM3', nama: 'Susun Langkah (GM3-1…4)', durasi: 240, jenis: 'gm3', teks: '1 · 2 · 3 (kotak kosong)',
      media: ['kartu KL-LNC, KL-LMP, KL-LRI, KL-JLN', 'ANI-25'],
      kegiatan: 'Perwakilan tim menyeret kartu ke kotak 1, 2, 3.',
      interaksi: 'Seret–lepas; kartu yang sudah tepat tetap menempel.',
      alt: 'Tiga kotak kosong bernomor di atas dan tiga kartu langkah acak di bawah.',
      isi: { game: 'GM3' } },

    { kode: 'K-MIS', nama: 'Kepingan Loncat', durasi: 30, jenis: 'keping', teks: 'Loncat ✓', media: ['ANI-26'],
      kegiatan: 'Siswa menonton Movira meloncat ke simpai dengan benar.', interaksi: '—',
      alt: 'Kepingan Loncat masuk ke dada Movira; Movira meloncat ke dalam lingkaran.',
      awal: ['P2-S19-L01'], isi: { keping: 'loncat', kata: 'Loncat' } },

    { kode: 'K-POS', nama: 'Peta Pos', durasi: 180, jenis: 'pos', teks: '1 2 3 4 5', media: ['ANI-15 (pakai ulang)', 'kartu pos besar ×5'],
      kegiatan: 'Siswa melihat pos awal timnya.', interaksi: 'Guru menyentuh tiap pos → kartu pos besar 10 dtk.',
      alt: 'Denah lapangan dengan lima pos: sungai dua tali, lingkaran simpai, garis katak, kardus rendah, dan pos guru.',
      awal: ['P2-S20-L01'], akhir: ['P2-S20-L07', 'P2-S20-L08'],
      isi: { peta: 'aset/denah/peta-pos-p2.svg',
             baris: ['P2-S20-L02', 'P2-S20-L03', 'P2-S20-L04', 'P2-S20-L05', 'P2-S20-L06'],
             bunyiSetelah: 'P2-S20-L08' } },

    { kode: 'K-LVL', nama: 'Pilih Level', durasi: 90, jenis: 'level', teks: '★ · ★★ · ★★★', media: ['V-10-P2-1-1…3', 'ANI-15'],
      kegiatan: 'Siswa menunjukkan 1/2/3 jari.', interaksi: 'Sentuh level → klip 5 dtk.',
      alt: 'Tiga klip lompat sungai: sungai sempit, sedang, dan lebar.',
      awal: ['P2-S21-L01'], akhir: ['P2-S21-L05', 'P2-S21-L06'],
      isi: { fig: 'KL-LMP-2', level: [
        { klip: 'V-10-P2-1-1', kata: 'sungai kecil',  baris: 'P2-S21-L02' },
        { klip: 'V-10-P2-1-2', kata: 'sungai sedang', baris: 'P2-S21-L03' },
        { klip: 'V-10-P2-1-3', kata: 'sungai lebar',  baris: 'P2-S21-L04' } ] } },

    { kode: 'K-AMN', nama: 'Aman di Lapangan', durasi: 60, jenis: 'aman', teks: 'Aman', media: ['ANI-16'],
      kegiatan: 'Siswa memperagakan mendarat dengan lutut menekuk.', interaksi: 'Sentuh ikon → narasi.',
      alt: 'Tiga ikon: anak menunggu di belakang garis, anak mendarat dengan lutut menekuk, peluit dengan anak berdiri diam.',
      awal: ['P2-S22-L01'],
      isi: { ikon: [
        { gambar: 'aset/ikon/keselamatan/IK-ANTRE.svg',  alt: 'Anak menunggu giliran di belakang garis.',        baris: 'P2-S22-L02' },
        { gambar: 'aset/ikon/keselamatan/IK-LUTUT.svg',  alt: 'Anak mendarat dengan dua kaki dan lutut menekuk.', baris: 'P2-S22-L03' },
        { gambar: 'aset/ikon/keselamatan/IK-PELUIT.svg', alt: 'Peluit berbunyi dan anak berhenti diam.',          baris: 'P2-S22-L04' } ] } },

    { kode: 'K-TUP', nama: 'Penutup', durasi: 90, jenis: 'tutup', teks: '4/6', media: ['ANI-17'],
      kegiatan: 'Siswa mengangkat jempol.', interaksi: 'Hitungan cepat jempol (opsional).',
      alt: 'Peta misi dengan empat kepingan menyala, papan bintang, dan tiga gambar jempol.',
      awal: ['P2-S23-L01', 'P2-S23-L02', 'P2-S23-L03', 'P2-S23-L04', 'P2-S23-L05'], lanjut: ['P2-S23-L06'],
      ekspresi: { 'P2-S23-L02': 'bangga' } },

    { kode: 'K-TUP', nama: 'Transisi', durasi: 30, jenis: 'transisi', teks: '0:30 (timer)', media: ['ANI-17', 'musik berbaris'],
      kegiatan: 'Siswa berbaris per tim.', interaksi: 'Timer 0:30.',
      alt: 'Ikon barisan per tim dan hitung mundur.',
      awal: ['P2-S24-L01'], lanjut: ['P2-S24-L02'],
      isi: { timer: 30, saatHabis: ['P2-S24-L02'] } }
  ]
};
