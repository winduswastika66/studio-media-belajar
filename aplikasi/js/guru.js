/* =========================================================
   MENU GURU — tim & siswa, poin, data/ekspor, pengaturan, panduan ringkas
   ========================================================= */
var Guru = (function () {
  function tampil() {
    var akar = document.getElementById('v-guru');
    akar.innerHTML = '';
    var kep = el('header', 'kepala');
    kep.appendChild(tombolBeranda());
    var j = el('div'); j.appendChild(el('div', 'nama-apl', 'Menu Guru')); j.appendChild(el('div', 'sub', KONFIG.namaAplikasi));
    kep.appendChild(j);
    akar.appendChild(kep);
    var hal = el('div', 'halaman'); akar.appendChild(hal);
    var d = Store.data;

    /* --- G-01 Kelas & tim --- */
    var k1 = el('section', 'kartu-putih'); k1.appendChild(el('h2', null, 'Kelas & tim'));
    KONFIG.tim.forEach(function (t, i) {
      var lab = el('label', 'bidang');
      var atas = el('span'); atas.appendChild(gambar(t.ikon, '')).style.cssText = 'width:32px;height:32px;vertical-align:middle;margin-right:6px;';
      atas.appendChild(document.createTextNode('Nama Tim ' + t.no)); lab.appendChild(atas);
      var inp = el('input'); inp.value = Store.namaTim(i); inp.maxLength = 20; inp.dataset.tim = i;
      inp.onchange = function () { var v = inp.value.trim() || t.nama; Store.atur(function (x) { x.namaTim[i] = v; }); notifikasi('Nama tim disimpan'); };
      lab.appendChild(inp); k1.appendChild(lab);
    });
    k1.appendChild(el('p', null, 'Catatan: suara Movira menyebut nama tim bawaan (Matahari, Daun, Ombak, Bunga, Batu). Bila nama diganti, layar memakai nama baru tetapi suara tetap nama lama.')).style.fontSize = '.9rem';
    var labN = el('label', 'bidang'); labN.appendChild(el('span', null, 'Jumlah siswa (kode S01–Snn)'));
    var inN = el('input'); inN.type = 'number'; inN.min = 1; inN.max = 40; inN.value = d.pengaturan.jumlahSiswa; inN.id = 'jumlah-siswa';
    inN.onchange = function () { var v = Math.max(1, Math.min(40, parseInt(inN.value, 10) || 30)); Store.atur(function (x) { x.pengaturan.jumlahSiswa = v; }); inN.value = v; notifikasi('Jumlah siswa: ' + v); };
    labN.appendChild(inN); k1.appendChild(labN);
    hal.appendChild(k1);

    /* --- Poin tim --- */
    var k2 = el('section', 'kartu-putih'); k2.appendChild(el('h2', null, 'Poin bintang tim'));
    var tb = el('table', 'tabel-sederhana');
    var h = el('tr'); ['Tim', 'Pertemuan 1', 'Pertemuan 2'].forEach(function (x) { h.appendChild(el('th', null, x)); }); tb.appendChild(h);
    KONFIG.tim.forEach(function (t, i) {
      var r = el('tr'); r.appendChild(el('td', null, t.no + ' ' + Store.namaTim(i)));
      r.appendChild(el('td', null, '★ ' + d.poin.p1[i])); r.appendChild(el('td', null, '★ ' + d.poin.p2[i])); tb.appendChild(r);
    });
    k2.appendChild(tb);
    k2.appendChild(el('p', null, 'Poin hanya untuk tim dan tidak pernah dikurangi selama pelajaran. Reset hanya untuk memulai kelas/pertemuan baru.')).style.fontSize = '.9rem';
    var aksi = el('div'); aksi.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
    ['p1', 'p2'].forEach(function (p) {
      var b = el('button', 'tbl sekunder', 'Reset poin ' + p.toUpperCase()); b.type = 'button';
      b.onclick = function () { konfirmasi('Mulai poin ' + p.toUpperCase() + ' dari 0 lagi (untuk kelas baru)?', 'Reset').then(function (ya) { if (ya) { Store.atur(function (x) { x.poin[p] = [0, 0, 0, 0, 0]; x.jempol[p] = { atas: 0, samping: 0, bawah: 0 }; }); tampil(); notifikasi('Poin ' + p.toUpperCase() + ' direset'); } }); };
      aksi.appendChild(b);
    });
    k2.appendChild(aksi);
    hal.appendChild(k2);

    /* --- G-03 Data & ekspor --- */
    var k3 = el('section', 'kartu-putih'); k3.appendChild(el('h2', null, 'Data & ekspor'));
    var jmlNilai = Object.keys(d.nilai).length;
    k3.appendChild(el('p', null, jmlNilai + ' catatan nilai · ' + d.log.length + ' catatan game · jempol P1 ' + d.jempol.p1.atas + '/' + d.jempol.p1.samping + '/' + d.jempol.p1.bawah + ', P2 ' + d.jempol.p2.atas + '/' + d.jempol.p2.samping + '/' + d.jempol.p2.bawah + ' (atas/samping/bawah).'));
    var ak = el('div'); ak.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
    function tombol(label, fn) { var b = el('button', 'tbl', label); b.type = 'button'; b.onclick = fn; ak.appendChild(b); return b; }
    tombol('CSV nilai rubrik', function () { unduhBerkas('nilai-' + tanggalHariIni() + '.csv', csvNilai()); });
    tombol('CSV hasil game', function () { unduhBerkas('game-' + tanggalHariIni() + '.csv', csvGame()); });
    tombol('Cadangan JSON (semua data)', function () { unduhBerkas('cadangan-' + KONFIG.kunciPenyimpanan + '-' + tanggalHariIni() + '.json', JSON.stringify(Store.data, null, 2), 'application/json'); });
    var bh = el('button', 'tbl sekunder', 'Hapus semua data di perangkat'); bh.type = 'button';
    bh.onclick = function () { konfirmasi('Hapus SEMUA nilai, poin, dan pengaturan di perangkat ini? Ekspor dulu bila perlu.', 'Hapus').then(function (ya) { if (ya) { Store.hapusSemua(); tampil(); notifikasi('Data dihapus'); } }); };
    ak.appendChild(bh);
    k3.appendChild(ak);
    k3.appendChild(el('p', null, Store.bisaSimpan() ? 'Data tersimpan di perangkat ini saja (tidak dikirim ke server). Untuk tesis, bagikan dengan kode siswa, bukan nama.' : 'Penyimpanan perangkat tidak tersedia di jendela ini; data hanya ada selama halaman terbuka. Ekspor sebelum menutup.')).style.fontSize = '.9rem';
    hal.appendChild(k3);

    /* --- G-08 Pengaturan --- */
    var k4 = el('section', 'kartu-putih'); k4.appendChild(el('h2', null, 'Pengaturan'));
    function pilihan(label, opsi, nilai, fn) {
      var lab = el('label', 'bidang'); lab.appendChild(el('span', null, label));
      var s = el('select'); opsi.forEach(function (o) { var op = el('option', null, o[1]); op.value = o[0]; if (String(o[0]) === String(nilai)) op.selected = true; s.appendChild(op); });
      s.onchange = function () { fn(s.value); notifikasi('Disimpan'); };
      lab.appendChild(s); k4.appendChild(lab);
    }
    function geser(label, nilai, fn) {
      var lab = el('label', 'bidang'); lab.appendChild(el('span', null, label + ': ' + Math.round(nilai * 100) + '%'));
      var r = el('input'); r.type = 'range'; r.min = 0; r.max = 1; r.step = 0.05; r.value = nilai;
      r.oninput = function () { lab.firstChild.textContent = label + ': ' + Math.round(r.value * 100) + '%'; };
      r.onchange = function () { fn(parseFloat(r.value)); };
      lab.appendChild(r); k4.appendChild(lab);
    }
    pilihan('Ukuran subtitle (subtitle selalu tampil)', [['normal', 'Normal'], ['besar', 'Besar'], ['sangat-besar', 'Sangat besar']], d.pengaturan.ukuranSubtitle, function (v) { Store.atur(function (x) { x.pengaturan.ukuranSubtitle = v; }); });
    geser('Volume narasi', d.pengaturan.volNarasi, function (v) { Store.atur(function (x) { x.pengaturan.volNarasi = v; }); });
    pilihan('Efek bunyi', [['1', 'Nyala'], ['0', 'Mati']], d.pengaturan.efekBunyi === false ? '0' : '1', function (v) { Store.atur(function (x) { x.pengaturan.efekBunyi = v === '1'; }); if (v === '1') Sfx.putar('tepat'); });
    geser('Volume efek bunyi (dibanding suara; disarankan 50–60%)', d.pengaturan.volEfek, function (v) { Store.atur(function (x) { x.pengaturan.volEfek = v; }); Sfx.putar('tepat'); });
    pilihan('Tampilan tiru di tempat (video depan & samping)', [['dua', 'Depan + samping (bawaan)'], ['depan', 'Depan saja'], ['samping', 'Samping saja']], d.pengaturan.tiruSudut || 'dua', function (v) { Store.atur(function (x) { x.pengaturan.tiruSudut = v; }); });
    pilihan('Durasi rotasi pos', [[4, '4 menit'], [5, '5 menit'], [6, '6 menit'], [7, '7 menit']], d.pengaturan.durasiRotasi, function (v) { Store.atur(function (x) { x.pengaturan.durasiRotasi = +v; }); });
    pilihan('Cari file audio/video otomatis', [['0', 'Tidak — hanya file di data/media-tersedia.js'], ['1', 'Ya — coba setiap ID (file yang belum ada diganti penanda)']], d.pengaturan.cariOtomatis ? '1' : '0', function (v) { Store.atur(function (x) { x.pengaturan.cariOtomatis = v === '1'; }); });
    hal.appendChild(k4);

    /* --- Status offline --- */
    var k5 = el('section', 'kartu-putih'); k5.appendChild(el('h2', null, 'Offline & pemasangan'));
    k5.appendChild(el('p', null, App.statusOffline()));
    k5.appendChild(el('p', null, 'Pasang sebagai aplikasi: buka di Chrome/Edge (TV Android, laptop, HP) → menu ⋮ → "Instal aplikasi" / "Tambahkan ke layar utama". Lihat README untuk langkah lengkap.')).style.fontSize = '.9rem';
    hal.appendChild(k5);

    /* --- Panduan guru ringkas --- */
    var k6 = el('section', 'kartu-putih'); k6.appendChild(el('h2', null, 'Panduan guru (ringkas)'));
    window.PANDUAN.bagian.forEach(function (b, i) {
      var det = el('details', 'panduan'); if (i === 1) det.open = true;
      det.appendChild(el('summary', null, b.judul));
      var ul = el('ul'); b.butir.forEach(function (t) { ul.appendChild(el('li', null, t)); }); det.appendChild(ul);
      k6.appendChild(det);
    });
    k6.appendChild(el('p', null, 'Dokumen lengkap: ' + window.PANDUAN.sumber)).style.fontSize = '.9rem';
    hal.appendChild(k6);

    var k7 = el('section', 'kartu-putih'); k7.appendChild(el('h2', null, 'Kredit'));
    k7.appendChild(el('p', 'kredit-ai', KONFIG.kredit));
    hal.appendChild(k7);
  }
  return { tampil: tampil };
})();
