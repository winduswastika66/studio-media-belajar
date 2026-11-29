/* =========================================================
   Penyimpanan di perangkat (localStorage, dengan cadangan di memori).
   Semua akses dibungkus try/catch: aplikasi tetap jalan di jendela
   privat, iframe, atau saat penyimpanan diblokir.
   ========================================================= */
var Store = (function () {
  var KUNCI = KONFIG.kunciPenyimpanan + ':v1';
  var bisaSimpan = true;
  var data = null;

  function bawaan() {
    return {
      pengaturan: {
        pertemuan: 'p1', kelas: 1, ukuranSubtitle: 'besar', volNarasi: 1, volEfek: 0.55, efekBunyi: true,
        cariOtomatis: false, tiruSudut: 'dua', durasiRotasi: KONFIG.durasiRotasiMenitBawaan, jumlahSiswa: KONFIG.jumlahSiswaBawaan
      },
      namaTim: KONFIG.tim.map(function (t) { return t.nama; }),
      poin: { p1: [0, 0, 0, 0, 0], p2: [0, 0, 0, 0, 0] },
      giliran: 0,
      jempol: { p1: { atas: 0, samping: 0, bawah: 0 }, p2: { atas: 0, samping: 0, bawah: 0 } },
      nilai: {},   // kunci "p1|berlari|S01" → {k:[[0,0,0],[0,0,0]], tim:'', ket:'', kelas, tanggal}
      log: []      // catatan game formatif
    };
  }
  function gabung(dasar, isi) {
    if (!isi || typeof isi !== 'object') return dasar;
    Object.keys(isi).forEach(function (k) {
      if (dasar[k] && typeof dasar[k] === 'object' && !Array.isArray(dasar[k]) && typeof isi[k] === 'object' && !Array.isArray(isi[k])) {
        dasar[k] = gabung(dasar[k], isi[k]);
      } else { dasar[k] = isi[k]; }
    });
    return dasar;
  }
  function muat() {
    data = bawaan();
    try {
      var s = window.localStorage.getItem(KUNCI);
      if (s) {
        var lama = JSON.parse(s);
        // data dari versi 0.1.0: volume efek bawaan 70% → 55% (efek bunyi lebih pelan dari suara Movira)
        if (lama && lama.pengaturan && lama.pengaturan.efekBunyi == null && lama.pengaturan.volEfek === 0.7) lama.pengaturan.volEfek = 0.55;
        data = gabung(bawaan(), lama);
      }
    } catch (e) { bisaSimpan = false; }
    return data;
  }
  function simpan() {
    if (!bisaSimpan) return false;
    try { window.localStorage.setItem(KUNCI, JSON.stringify(data)); return true; }
    catch (e) { bisaSimpan = false; return false; }
  }
  muat();
  return {
    get data() { return data; },
    simpan: simpan,
    bisaSimpan: function () { return bisaSimpan; },
    atur: function (fn) { fn(data); simpan(); },
    hapusSemua: function () {
      data = bawaan();
      try { window.localStorage.removeItem(KUNCI); } catch (e) { /* abaikan */ }
      simpan();
    },
    namaTim: function (i) { return data.namaTim[i] || KONFIG.tim[i].nama; }
  };
})();

/* Unduh berkas teks (CSV/JSON) lewat tautan Blob biasa */
function unduhBerkas(nama, isi, tipe) {
  try {
    var blob = new Blob(['﻿' + isi], { type: tipe || 'text/csv;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = nama; a.rel = 'noopener';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1500);
    return true;
  } catch (e) { return false; }
}
function csvSel(v) {
  var s = v == null ? '' : String(v);
  return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
function tanggalHariIni() {
  var d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function el(tag, kelas, teks) {
  var e = document.createElement(tag);
  if (kelas) e.className = kelas;
  if (teks != null) e.textContent = teks;
  return e;
}
function notifikasi(teks) {
  var n = el('div', 'notifikasi', teks);
  n.setAttribute('role', 'status');
  document.body.appendChild(n);
  setTimeout(function () { n.remove(); }, 2600);
}
/* Dialog dalam halaman (pengganti confirm()). Escape atau klik di luar = jawaban "tidak".
   opsi: { judul, labelTidak, besar (tombol & huruf besar), fokusTidak (fokus awal di tombol "tidak") } */
function konfirmasi(teks, labelYa, opsi) {
  opsi = opsi || {};
  return new Promise(function (selesai) {
    var asal = document.activeElement;
    var latar = el('div', 'dialog-latar');
    var d = el('div', 'dialog' + (opsi.besar ? ' besar' : ''));
    d.setAttribute('role', 'alertdialog'); d.setAttribute('aria-modal', 'true');
    var idT = 'dlg-' + Date.now();
    if (opsi.judul) { var h = el('h2', null, opsi.judul); h.id = idT; d.appendChild(h); d.setAttribute('aria-labelledby', idT); }
    var p = el('p', null, teks); p.id = idT + '-isi'; d.appendChild(p); d.setAttribute('aria-describedby', p.id);
    if (!opsi.judul) d.setAttribute('aria-labelledby', p.id);
    var aksi = el('div', 'aksi');
    var tidak = el('button', 'tbl sekunder', opsi.labelTidak || 'Batal'); tidak.type = 'button'; tidak.dataset.jawab = 'tidak';
    var ya = el('button', 'tbl', labelYa || 'Ya'); ya.type = 'button'; ya.dataset.jawab = 'ya';
    aksi.appendChild(tidak); aksi.appendChild(ya); d.appendChild(aksi); latar.appendChild(d);
    document.body.appendChild(latar);
    function tutup(hasil) {
      document.removeEventListener('keydown', tombolKunci, true);
      latar.remove();
      try { if (asal && asal.focus && document.contains(asal)) asal.focus(); } catch (e) { /* */ }
      selesai(hasil);
    }
    function tombolKunci(e) {
      if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); e.stopPropagation(); tutup(false); return; }
      if (e.key === 'Tab') {   // fokus tetap di dalam dialog
        e.preventDefault();
        (document.activeElement === ya ? tidak : ya).focus();
        return;
      }
      // tombol lain (mis. panah untuk pindah layar) tidak diteruskan selama dialog terbuka
      if (e.key !== 'Enter' && e.key !== ' ') e.stopPropagation();
    }
    document.addEventListener('keydown', tombolKunci, true);
    latar.addEventListener('click', function (e) { if (e.target === latar) tutup(false); });
    tidak.onclick = function () { tutup(false); };
    ya.onclick = function () { tutup(true); };
    (opsi.fokusTidak ? tidak : ya).focus();
  });
}
/* Tombol Beranda (ikon rumah + teks) untuk pojok kiri atas setiap bilah atas.
   fnSebelum (opsional) mengembalikan Promise<boolean>: false = batal keluar. */
function tombolBeranda(fnSebelum) {
  var b = el('button', 'tbl-beranda'); b.type = 'button';
  b.innerHTML = IKON.rumah + '<span>Beranda</span>';
  b.setAttribute('aria-label', 'Beranda');
  b.title = 'Kembali ke Beranda';
  b.onclick = function () {
    var lanjut = fnSebelum ? fnSebelum() : Promise.resolve(true);
    Promise.resolve(lanjut).then(function (ok) { if (ok) location.hash = '#beranda'; });
  };
  return b;
}
var IKON = {
  speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  ulang: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.1-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M4 3v5h5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  lambat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 16c0-4 3-7 8-7s7 3 7 6h2a2 2 0 0 0 0-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="11" cy="15" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 17l-1 3M15 17l1 3" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  sudut: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  maju: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  mundur: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  bintang: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" fill="#f2b705" stroke="#2b2233" stroke-width="1.4" stroke-linejoin="round"/></svg>',
  jam: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 9v4l3 2M9 2h6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  sinyal: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 18h3v-4H5zM10.5 18h3V10h-3zM16 18h3V6h-3z" fill="currentColor"/></svg>',
  rumah: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.2 12 3.5l9 7.7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 9.8V20h5v-5.5h3V20h5V9.8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/></svg>',
  keluar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
  info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 11v6M12 7.5v.5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>',
  mata: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',
  tukar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  bicara: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v10H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>'
};
