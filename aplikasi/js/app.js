/* =========================================================
   Aplikasi utama: rute (#beranda, #kelas, #lapangan, #guru, #tentang),
   Beranda, Tentang, service worker (opsional).
   ========================================================= */
var App = (function () {
  var swStatus = 'tidak tersedia (dibuka dari file atau di dalam bingkai) — aplikasi tetap jalan';
  var swSiap = false;

  function aturNama() {
    document.title = KONFIG.namaAplikasi;
    var meta = document.querySelector('meta[name="application-name"]'); if (meta) meta.content = KONFIG.namaAplikasi;
    var apple = document.querySelector('meta[name="apple-mobile-web-app-title"]'); if (apple) apple.content = KONFIG.namaPendek;
  }
  function daftarSW() {
    try {
      if (!/^https?:/.test(location.protocol) || !('serviceWorker' in navigator)) return;
      swStatus = 'menyiapkan…';
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        swStatus = 'aktif — file inti tersimpan untuk offline';
        swSiap = true;
        if (reg.installing) swStatus = 'sedang menyimpan file untuk offline…';
        perbaruiLencana();
      }).catch(function () { swStatus = 'tidak dapat dipasang di sini — aplikasi tetap jalan online'; perbaruiLencana(); });
    } catch (e) { swStatus = 'tidak tersedia — aplikasi tetap jalan'; }
  }
  function perbaruiLencana() {
    document.querySelectorAll('.status-offline').forEach(function (s) {
      var online = navigator.onLine !== false;
      s.textContent = (online ? 'Online' : 'Offline') + (swSiap ? ' · siap offline ✓' : '');
      s.classList.toggle('siap', swSiap);
    });
  }

  /* ---------- Beranda ---------- */
  function beranda() {
    var akar = document.getElementById('v-beranda');
    akar.innerHTML = '';
    var kep = el('header', 'kepala');
    kep.appendChild(el('div', 'nama-apl', KONFIG.namaAplikasi));
    var kanan = el('div', 'isi-kanan'); kanan.appendChild(el('span', 'status-offline', ''));
    kep.appendChild(kanan);
    akar.appendChild(kep);
    var hal = el('div', 'halaman'); akar.appendChild(hal);
    var pg = Store.data.pengaturan;

    var hero = el('section', 'kartu-putih beranda-hero');
    var t = el('div');
    t.appendChild(el('h1', null, KONFIG.namaAplikasi));
    t.appendChild(el('p', null, 'Belajar pola gerak dasar bersama Movira dari Pulau Gerak. PJOK SD kelas 1–2 (Fase A).'));
    hero.appendChild(t);
    hero.appendChild(gambar(Movira.berkas('senang'), 'Movira, robot kecil putih-oranye, tersenyum dan melambai.'));
    hal.appendChild(hero);

    var s1 = el('section', 'kartu-putih'); s1.appendChild(el('h2', null, '1. Pilih pertemuan'));
    var g1 = el('div', 'pilih-grup');
    ['p1', 'p2'].forEach(function (p) {
      var P = window.PERTEMUAN[p];
      var b = el('button', 'pilih'); b.type = 'button'; b.dataset.pertemuan = p;
      b.setAttribute('aria-pressed', String(pg.pertemuan === p));
      var ik = el('span'); ik.style.display = 'flex';
      P.kepinganTarget.forEach(function (k) { ik.appendChild(gambar('aset/ikon/kepingan/kepingan-' + k + '-menyala.svg', '')); });
      b.appendChild(ik);
      var tx = el('span'); tx.appendChild(document.createTextNode('Pertemuan ' + P.no + ': ' + P.judul));
      tx.appendChild(el('small', null, P.tujuan)); b.appendChild(tx);
      b.onclick = function () { Store.atur(function (d) { d.pengaturan.pertemuan = p; }); beranda(); };
      g1.appendChild(b);
    });
    s1.appendChild(g1); hal.appendChild(s1);

    var s2 = el('section', 'kartu-putih'); s2.appendChild(el('h2', null, '2. Pilih kelas'));
    var g2 = el('div', 'pilih-grup');
    [1, 2].forEach(function (k) {
      var b = el('button', 'pilih kelas', 'Kelas ' + k); b.type = 'button'; b.dataset.kelas = k;
      b.setAttribute('aria-pressed', String(pg.kelas === k));
      b.onclick = function () { Store.atur(function (d) { d.pengaturan.kelas = k; }); beranda(); };
      g2.appendChild(b);
    });
    s2.appendChild(g2);
    s2.appendChild(el('p', null, 'Kelas memengaruhi butir game (mis. Pasangkan Jejak: kelas 1 butir 1–3 + 5, kelas 2 butir 1–4) dan butir cadangan.')).style.fontSize = '.9rem';
    hal.appendChild(s2);

    var s3 = el('section', 'kartu-putih'); s3.appendChild(el('h2', null, '3. Mulai'));
    var g3 = el('div', 'mode-grup');
    function mode(id, judul, ket, kelas) {
      var a = el('a', 'tbl ' + (kelas || '')); a.href = '#' + id; a.id = 'ke-' + id;
      a.appendChild(document.createTextNode(judul)); a.appendChild(el('small', null, ket));
      a.style.textDecoration = 'none';
      g3.appendChild(a);
    }
    mode('kelas', 'Mode Kelas', 'TV sentuh · 24 layar');
    mode('lapangan', 'Mode Lapangan', 'HP guru · timer pos & nilai');
    mode('guru', 'Menu Guru', 'tim · data · pengaturan', 'sekunder');
    mode('tentang', 'Tentang', 'kredit & catatan prototipe', 'sekunder');
    s3.appendChild(g3); hal.appendChild(s3);
    perbaruiLencana();
  }

  /* ---------- Tentang ---------- */
  function tentang() {
    var akar = document.getElementById('v-tentang');
    akar.innerHTML = '';
    var kep = el('header', 'kepala');
    var kembali = el('a', null, '‹ Beranda'); kembali.href = '#beranda'; kembali.style.fontWeight = '800';
    kep.appendChild(kembali); kep.appendChild(el('div', 'nama-apl', 'Tentang'));
    akar.appendChild(kep);
    var hal = el('div', 'halaman'); akar.appendChild(hal);
    var k = el('section', 'kartu-putih');
    k.appendChild(el('h1', null, KONFIG.namaAplikasi));
    k.appendChild(el('p', null, KONFIG.deskripsi + ' Versi ' + KONFIG.versi + ' (prototipe Pertemuan 1–2). Nama aplikasi masih sementara.'));
    k.appendChild(el('p', 'kredit-ai', 'Suara Movira dan narator dibuat dengan AI (ElevenLabs).'));
    k.appendChild(el('p', null, KONFIG.kredit));
    hal.appendChild(k);
    var k2 = el('section', 'kartu-putih'); k2.appendChild(el('h2', null, 'Catatan'));
    var ul = el('ul');
    ['Tokoh: Movira (panggilan Movir), robot laki-laki dari Pulau Gerak. Suara Movir: ElevenLabs "Tio" + efek robot; narator: ElevenLabs "Mawar". File audio belum dibuat — aplikasi menampilkan penanda dan subtitle.',
      'Video demonstrasi (V-01 s.d. V-12) belum direkam — aplikasi menampilkan kotak video penanda dengan figur dari kartu langkah.',
      'Gambar, ikon, kartu langkah, denah, dan Movira digambar sebagai kode SVG oleh tim (tanpa generator gambar AI, tanpa stok gambar).',
      'Huruf: Nunito (SIL Open Font License) dari Google Fonts; bila offline memakai huruf sistem.',
      'Kriteria rubrik adalah adaptasi sederhana bergaya TGMD-3 (Ulrich, 2019), bukan kutipan [perlu verifikasi].',
      'Data nilai hanya tersimpan di perangkat ini; tidak dikirim ke server. Pakai kode siswa (S01–S30) bila data dibagikan.',
      'Tanpa kata kanan/kiri untuk siswa: model memakai pita merah di kaki dan tangan sisi yang sama.'
    ].forEach(function (t) { ul.appendChild(el('li', null, t)); });
    k2.appendChild(ul);
    hal.appendChild(k2);
  }

  /* ---------- rute ---------- */
  function rute() {
    var h = (location.hash || '#beranda').slice(1);
    if (['beranda', 'kelas', 'lapangan', 'guru', 'tentang'].indexOf(h) < 0) h = 'beranda';
    if (h !== 'kelas') Kelas.hentikan();
    document.querySelectorAll('.view').forEach(function (v) { v.classList.toggle('aktif', v.id === 'v-' + h); });
    document.body.dataset.rute = h;
    if (h === 'beranda') beranda();
    else if (h === 'kelas') Kelas.buka(Store.data.pengaturan.pertemuan);
    else if (h === 'lapangan') Lapangan.tampil();
    else if (h === 'guru') Guru.tampil();
    else if (h === 'tentang') tentang();
    window.scrollTo(0, 0);
  }

  function mulai() {
    aturNama();
    window.addEventListener('hashchange', rute);
    window.addEventListener('online', perbaruiLencana);
    window.addEventListener('offline', perbaruiLencana);
    rute();
    daftarSW();
  }
  return {
    mulai: mulai,
    statusOffline: function () { return 'Penyimpanan offline (service worker): ' + swStatus + '. Penyimpanan data: ' + (Store.bisaSimpan() ? 'tersedia' : 'tidak tersedia') + '.'; }
  };
})();
document.addEventListener('DOMContentLoaded', App.mulai);
