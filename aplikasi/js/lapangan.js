/* =========================================================
   MODE LAPANGAN — HP guru (vertikal, satu tangan)
   Tab: Timer rotasi · Peta pos · Daftar pos · Nilai (rubrik)
   Data nilai tersimpan di perangkat dan bisa diekspor CSV.
   ========================================================= */

/* Aturan predikat — dokumen rubrik bagian B.
   r = {k:[[k1,k2,k3],[k1,k2,k3]], ket:''|'D'|'TH'|'N'} → 4/3/2/1, atau 0 bila TH/N (tidak dinilai) */
function hitungPredikat(r) {
  if (!r) return 0;
  if (r.ket === 'TH' || r.ket === 'N') return 0;
  if (r.ket === 'D') return 1;
  var a = r.k[0], b = r.k[1];
  var na = a.reduce(function (s, v) { return s + (v ? 1 : 0); }, 0);
  var nb = b.reduce(function (s, v) { return s + (v ? 1 : 0); }, 0);
  if (na === 3 && nb === 3) return 4;
  if (na === 3 || nb === 3) return 3;
  var sama = [0, 1, 2].filter(function (j) { return a[j] && b[j]; }).length;
  if (sama >= 2) return 3;
  if (na + nb > 0) return 2;
  return 1;
}
function skorMentah(r) { return r ? r.k[0].concat(r.k[1]).reduce(function (s, v) { return s + (v ? 1 : 0); }, 0) : 0; }

function csvNilai() {
  var kol = window.RUBRIK.kolomCSV;
  var baris = [kol.join(',')];
  Object.keys(Store.data.nilai).sort().forEach(function (kunci) {
    var r = Store.data.nilai[kunci], p = kunci.split('|');
    var pred = hitungPredikat(r);
    var tim = r.tim !== '' && r.tim != null ? (+r.tim + 1) + ' ' + Store.namaTim(+r.tim) : '';
    var isi = [r.tanggal || '', p[0].replace('p', ''), r.kelas || '', p[2], tim, p[1]]
      .concat(r.k[0].map(Number), r.k[1].map(Number))
      .concat([r.ket === 'TH' || r.ket === 'N' ? '' : skorMentah(r), pred || '', r.ket || '']);
    baris.push(isi.map(csvSel).join(','));
  });
  return baris.join('\n');
}
function csvGame() {
  var kol = ['tanggal', 'waktu', 'pertemuan', 'kelas', 'game', 'butir', 'tim', 'nama_tim', 'hasil'];
  return [kol.join(',')].concat(Store.data.log.map(function (r) { return kol.map(function (k) { return csvSel(r[k]); }).join(','); })).join('\n');
}

var Lapangan = (function () {
  var akar, isi, tabAktif = 'timer';
  var rot = { putaran: 0, sisa: 0, jalan: false, iv: null, terakhir: 0, kunciLayar: null };
  var siswaPilih = null, gerakPilih = null;

  function P() { return Store.data.pengaturan.pertemuan; }
  function tampil() {
    akar = document.getElementById('v-lapangan');
    akar.innerHTML = '';
    var kep = el('header', 'kepala');
    var kembali = el('a', null, '‹ Beranda'); kembali.href = '#beranda'; kembali.style.fontWeight = '800';
    kep.appendChild(kembali);
    var j = el('div'); j.appendChild(el('div', 'nama-apl', 'Mode Lapangan')); j.appendChild(el('div', 'sub', KONFIG.namaAplikasi));
    kep.appendChild(j);
    akar.appendChild(kep);
    var hal = el('div', 'halaman');
    // pilih pertemuan & kelas
    var pil = el('div', 'kartu-putih');
    pil.appendChild(segmen('Pertemuan', [['p1', 'P1 Jalan & Lari'], ['p2', 'P2 Lompat & Loncat']], P(), function (v) {
      Store.atur(function (d) { d.pengaturan.pertemuan = v; }); gerakPilih = null; siswaPilih = null; tampil();
    }));
    pil.appendChild(segmen('Kelas', [[1, 'Kelas 1'], [2, 'Kelas 2']], Store.data.pengaturan.kelas, function (v) {
      Store.atur(function (d) { d.pengaturan.kelas = v; }); tampil();
    }));
    hal.appendChild(pil);
    isi = el('div'); hal.appendChild(isi);
    akar.appendChild(hal);
    // tab bawah
    var tab = el('nav', 'tab-bawah'); tab.setAttribute('role', 'tablist');
    [['timer', 'Timer', IKON.jam], ['peta', 'Peta', IKON.sudut], ['pos', 'Pos', IKON.bintang], ['nilai', 'Nilai', IKON.info]].forEach(function (t) {
      var b = el('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.dataset.tab = t[0];
      b.setAttribute('aria-selected', String(tabAktif === t[0]));
      b.innerHTML = t[2] + '<span>' + t[1] + '</span>';
      b.onclick = function () { tabAktif = t[0]; tampil(); };
      tab.appendChild(b);
    });
    akar.appendChild(tab);
    ({ timer: tabTimer, peta: tabPeta, pos: tabPos, nilai: tabNilai })[tabAktif]();
  }
  function segmen(label, opsi, nilai, fn) {
    var w = el('div'); w.style.margin = '6px 0';
    w.appendChild(el('div', null, label)).style.fontWeight = '800';
    var s = el('div', 'segmen');
    opsi.forEach(function (o) {
      var b = el('button', null, o[1]); b.type = 'button';
      b.setAttribute('aria-pressed', String(o[0] === nilai));
      b.onclick = function () { fn(o[0]); };
      s.appendChild(b);
    });
    w.appendChild(s);
    return w;
  }

  /* ---------- Timer rotasi 5 pos ---------- */
  function durasiMs() { return (Store.data.pengaturan.durasiRotasi || 6) * 60000; }
  function tabTimer() {
    var k = el('div', 'kartu-putih timer-rotasi');
    if (!rot.sisa) rot.sisa = durasiMs();
    var put = el('div', 'putaran'); k.appendChild(put);
    var angka = el('div', 'angka-besar'); angka.setAttribute('role', 'timer'); k.appendChild(angka);
    var kendali = el('div', 'kendali');
    var bMulai = el('button', 'tbl'); bMulai.type = 'button';
    var bUlang = el('button', 'tbl sekunder', 'Ulang'); bUlang.type = 'button';
    var bLanjut = el('button', 'tbl sekunder', 'Putaran berikut ›'); bLanjut.type = 'button';
    var bUji = el('button', 'tbl sekunder kecil', 'Uji bunyi'); bUji.type = 'button';
    kendali.appendChild(bMulai); kendali.appendChild(bUlang); kendali.appendChild(bLanjut); kendali.appendChild(bUji);
    k.appendChild(kendali);
    var dur = segmen('Durasi tiap pos', [[4, '4 mnt'], [5, '5 mnt'], [6, '6 mnt'], [7, '7 mnt']], Store.data.pengaturan.durasiRotasi, function (v) {
      Store.atur(function (d) { d.pengaturan.durasiRotasi = v; }); if (!rot.jalan) rot.sisa = durasiMs(); tampil();
    });
    dur.style.textAlign = 'left'; k.appendChild(dur);
    var peta = el('div', 'peta-rotasi'); k.appendChild(peta);
    isi.appendChild(k);
    function gambar2() {
      put.textContent = rot.putaran >= 5 ? 'Rotasi selesai' : 'Putaran ' + (rot.putaran + 1) + ' dari 5';
      angka.textContent = fmtWaktu(Math.max(0, rot.sisa));
      bMulai.textContent = rot.jalan ? 'Jeda' : 'Mulai';
      peta.innerHTML = '';
      var pos = window.POS[P()].pos;
      KONFIG.tim.forEach(function (t, i) {
        var nPos = ((i + rot.putaran) % 5);
        var r = el('div');
        r.appendChild(gambar(t.ikon, ''));
        r.appendChild(el('span', null, 'Tim ' + t.no + ' ' + Store.namaTim(i) + ' → Pos ' + (nPos + 1) + ' ' + pos[nPos].nama));
        peta.appendChild(r);
      });
    }
    rot.gambar = gambar2;
    bMulai.onclick = function () { if (rot.jalan) jeda(); else mulai(); gambar2(); };
    bUlang.onclick = function () { jeda(); rot.sisa = durasiMs(); gambar2(); };
    bLanjut.onclick = function () { berikutnya(false); gambar2(); };
    bUji.onclick = function () { Efek.tetTet(); getar(); };
    gambar2();
  }
  function getar() { try { if (navigator.vibrate) navigator.vibrate([300, 150, 300]); } catch (e) { /* */ } }
  function kunciLayar(on) {
    try {
      if (on && navigator.wakeLock && !rot.kunciLayar) navigator.wakeLock.request('screen').then(function (k) { rot.kunciLayar = k; }).catch(function () { });
      if (!on && rot.kunciLayar) { rot.kunciLayar.release(); rot.kunciLayar = null; }
    } catch (e) { /* */ }
  }
  function mulai() {
    if (rot.putaran >= 5) { rot.putaran = 0; rot.sisa = durasiMs(); }
    rot.jalan = true; rot.terakhir = Date.now(); clearInterval(rot.iv);
    rot.iv = setInterval(detak, 250); kunciLayar(true);
  }
  function jeda() { rot.jalan = false; clearInterval(rot.iv); kunciLayar(false); }
  function detak() {
    var n = Date.now(); rot.sisa -= (n - rot.terakhir) * PERCEPAT; rot.terakhir = n;
    if (rot.sisa <= 0) berikutnya(true);
    if (rot.gambar && document.body.contains(isi)) rot.gambar();
  }
  function berikutnya(otomatis) {
    // bunyi "tet-tet" tiga kali + getar, lalu pindah ke putaran berikut
    Efek.tetTet(); setTimeout(Efek.tetTet, 900); setTimeout(Efek.tetTet, 1800); getar();
    rot.putaran++;
    if (rot.putaran >= 5) { jeda(); rot.sisa = 0; notifikasi('Rotasi 5 pos selesai'); return; }
    rot.sisa = durasiMs();
    if (otomatis && rot.jalan) { rot.terakhir = Date.now(); }
  }

  /* ---------- Peta & daftar pos ---------- */
  function tabPeta() {
    var k = el('div', 'kartu-putih');
    k.appendChild(el('h2', null, 'Peta pos · Pertemuan ' + P().slice(1)));
    var g = gambar(window.POS[P()].peta, 'Peta lapangan dengan lima pos bernomor, ikon tim di pos awal, dan panah searah jarum jam.');
    g.style.width = '100%'; k.appendChild(g);
    k.appendChild(el('p', null, 'Tim N mulai di Pos N. Saat timer berbunyi "tet-tet", semua tim pindah searah jarum jam (ikuti panah). Pos 5 = Pos Guru (penilaian).'));
    isi.appendChild(k);
  }
  function tabPos() {
    var k = el('div', 'kartu-putih daftar-pos');
    k.appendChild(el('h2', null, '5 pos · Pertemuan ' + P().slice(1)));
    window.POS[P()].pos.forEach(function (p) {
      var r = el('div', 'pos');
      r.appendChild(gambar('aset/ikon/pos/nomor-pos-' + p.no + '.svg', 'Pos ' + p.no, 'no'));
      var d = el('div');
      d.appendChild(el('strong', null, p.nama + (p.guru ? ' (Pos Amatan)' : ''))).style.fontSize = '1.15rem';
      d.appendChild(el('div', null, 'Gerak: ' + p.gerak));
      var lv = el('div', 'lv');
      p.level.forEach(function (t, j) { lv.appendChild(el('div', null, ['★', '★★', '★★★'][j] + ' ' + t + ' — ' + p.rinci[j])); });
      d.appendChild(lv);
      var am = el('div', 'aman');
      p.aman.forEach(function (a) { am.appendChild(gambar('aset/ikon/keselamatan/' + a + '.svg', window.POS.ikonAman[a])); });
      d.appendChild(am);
      d.appendChild(el('div', null, 'Cek: ' + p.cek.join(' · '))).style.fontSize = '.9rem';
      if (p.denah) { var dn = gambar(p.denah, 'Denah ' + p.nama + ' dari atas', 'denah'); d.appendChild(dn); }
      r.appendChild(d);
      k.appendChild(r);
    });
    k.appendChild(el('p', null, 'Berhasil 3 kali? Naik bintang. Boleh turun bintang kapan saja. Level bintang tidak memengaruhi nilai.'));
    isi.appendChild(k);
  }

  /* ---------- Nilai (rubrik) ---------- */
  function kunciNilai(g, kode) { return P() + '|' + g + '|' + kode; }
  function tabNilai() {
    var daftarGerak = window.RUBRIK.pertemuan[P()];
    if (!gerakPilih || !daftarGerak.some(function (g) { return g.gerak === gerakPilih; })) gerakPilih = daftarGerak[0].gerak;
    var k = el('div', 'kartu-putih');
    k.appendChild(el('h2', null, 'Penilaian Pos Amatan'));
    k.appendChild(segmen('Gerak', daftarGerak.map(function (g) { return [g.gerak, window.RUBRIK.gerak[g.gerak].nama.split(' (')[0] + (g.opsional ? ' (opsional)' : '')]; }), gerakPilih, function (v) { gerakPilih = v; tampil(); }));
    var ul = el('ul', 'kriteria-ket');
    window.RUBRIK.gerak[gerakPilih].kriteria.forEach(function (c) { ul.appendChild(el('li', null, c.kode + ' = ' + c.kriteria)); });
    k.appendChild(ul);
    var grid = el('div', 'siswa-daftar'); grid.setAttribute('aria-label', 'Daftar kode siswa');
    var n = Store.data.pengaturan.jumlahSiswa || 30;
    for (var i = 1; i <= n; i++) {
      (function (kode) {
        var r = Store.data.nilai[kunciNilai(gerakPilih, kode)];
        var pred = hitungPredikat(r);
        var b = el('button'); b.type = 'button'; b.dataset.siswa = kode;
        b.appendChild(el('span', null, kode));
        var lab = r ? (r.ket === 'TH' || r.ket === 'N' ? r.ket : window.RUBRIK.predikat[pred]) : 'belum';
        b.appendChild(el('small', null, lab));
        if (r) b.classList.add(r.ket === 'TH' || r.ket === 'N' ? 'ket' : 'p' + pred);
        if (siswaPilih === kode) b.setAttribute('aria-current', 'true');
        b.onclick = function () { siswaPilih = kode; tampil(); setTimeout(function () { var d = document.getElementById('nilai-detail'); if (d) d.scrollIntoView({ block: 'nearest' }); }, 30); };
        grid.appendChild(b);
      })('S' + String(i).padStart(2, '0'));
    }
    k.appendChild(grid);
    isi.appendChild(k);
    if (siswaPilih) isi.appendChild(detailSiswa(siswaPilih));
    var ex = el('div', 'kartu-putih');
    ex.appendChild(el('h2', null, 'Ekspor'));
    var bx = el('button', 'tbl', 'Ekspor CSV nilai'); bx.type = 'button'; bx.id = 'ekspor-csv';
    bx.onclick = function () { if (unduhBerkas('nilai-' + KONFIG.kunciPenyimpanan + '-' + tanggalHariIni() + '.csv', csvNilai())) notifikasi('CSV nilai diunduh'); };
    ex.appendChild(bx);
    ex.appendChild(el('p', null, 'Kolom: ' + window.RUBRIK.kolomCSV.join(', ') + '. Data hanya tersimpan di perangkat ini.' + (Store.bisaSimpan() ? '' : ' (Penyimpanan perangkat tidak tersedia: data hilang bila halaman ditutup — ekspor sebelum keluar.)'))).style.fontSize = '.9rem';
    isi.appendChild(ex);
  }
  function detailSiswa(kode) {
    var kunci = kunciNilai(gerakPilih, kode);
    var r = Store.data.nilai[kunci] || { k: [[0, 0, 0], [0, 0, 0]], tim: '', ket: '' };
    var k = el('div', 'kartu-putih nilai-detail'); k.id = 'nilai-detail';
    k.appendChild(el('h2', null, kode + ' · ' + window.RUBRIK.gerak[gerakPilih].nama));
    function simpan() {
      r.kelas = Store.data.pengaturan.kelas; r.tanggal = tanggalHariIni();
      Store.atur(function (d) { d.nilai[kunci] = r; });
      tampil();
    }
    k.appendChild(segmen('Tim', KONFIG.tim.map(function (t, i) { return [i, t.no + ' ' + Store.namaTim(i)]; }), r.tim === '' ? null : +r.tim, function (v) { r.tim = v; simpan(); }));
    var tb = el('table');
    var kep = el('tr'); kep.appendChild(el('th', null, ''));
    window.RUBRIK.gerak[gerakPilih].kriteria.forEach(function (c) { var th = el('th', null, c.kode); th.title = c.kriteria; kep.appendChild(th); });
    tb.appendChild(kep);
    [0, 1].forEach(function (p) {
      var tr = el('tr'); tr.appendChild(el('th', null, 'Percobaan ' + (p + 1)));
      [0, 1, 2].forEach(function (j) {
        var td = el('td'); var b = el('button', null, r.k[p][j] ? '☑' : '☐'); b.type = 'button';
        b.setAttribute('aria-pressed', String(!!r.k[p][j]));
        b.setAttribute('aria-label', 'Percobaan ' + (p + 1) + ' ' + window.RUBRIK.gerak[gerakPilih].kriteria[j].kode + ': ' + window.RUBRIK.gerak[gerakPilih].kriteria[j].singkat);
        b.dataset.p = p; b.dataset.k = j;
        b.onclick = function () { r.k[p][j] = r.k[p][j] ? 0 : 1; simpan(); };
        td.appendChild(b); tr.appendChild(td);
      });
      tb.appendChild(tr);
    });
    k.appendChild(tb);
    var ket = el('div', 'kriteria-ket');
    window.RUBRIK.gerak[gerakPilih].kriteria.forEach(function (c) { ket.appendChild(el('div', null, c.kode + ': ' + c.singkat + ' — ' + c.tanda)); });
    k.appendChild(ket);
    k.appendChild(segmen('Keterangan', [['', '—'], ['D', 'D dibantu'], ['TH', 'TH tidak hadir'], ['N', 'N nilai nanti']], r.ket || '', function (v) { r.ket = v; simpan(); }));
    var pred = Store.data.nilai[kunci] ? hitungPredikat(r) : null;
    var box = el('div', 'predikat-kotak p' + (pred || 0)); box.id = 'predikat';
    box.appendChild(el('span', null, pred ? pred + ' · ' + window.RUBRIK.predikat[pred] : (Store.data.nilai[kunci] ? 'Tidak dinilai (' + r.ket + ')' : 'Belum dinilai')));
    box.appendChild(el('span', null, 'skor mentah ' + skorMentah(r) + '/6'));
    k.appendChild(box);
    var nav = el('div'); nav.style.cssText = 'display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;';
    var nomor = +kode.slice(1), n = Store.data.pengaturan.jumlahSiswa || 30;
    var bBer = el('button', 'tbl', 'Siswa berikutnya ›'); bBer.type = 'button'; bBer.disabled = nomor >= n;
    bBer.onclick = function () { siswaPilih = 'S' + String(nomor + 1).padStart(2, '0'); tampil(); };
    nav.appendChild(bBer);
    var bHapus = el('button', 'tbl sekunder', 'Kosongkan'); bHapus.type = 'button';
    bHapus.onclick = function () { konfirmasi('Kosongkan nilai ' + kode + '?', 'Kosongkan').then(function (ya) { if (ya) { Store.atur(function (d) { delete d.nilai[kunci]; }); tampil(); } }); };
    nav.appendChild(bHapus);
    k.appendChild(nav);
    var aturan = el('details', 'panduan'); aturan.appendChild(el('summary', null, 'Aturan predikat'));
    window.RUBRIK.aturanTeks.concat(window.RUBRIK.petunjuk).forEach(function (t) { aturan.appendChild(el('p', null, t)); });
    k.appendChild(aturan);
    return k;
  }

  return { tampil: tampil, hentikan: function () { /* timer rotasi tetap berjalan saat pindah layar */ } };
})();
