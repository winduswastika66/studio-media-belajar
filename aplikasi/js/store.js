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
        cariOtomatis: false, durasiRotasi: KONFIG.durasiRotasiMenitBawaan, jumlahSiswa: KONFIG.jumlahSiswaBawaan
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
function konfirmasi(teks, labelYa) {
  return new Promise(function (selesai) {
    var latar = el('div', 'dialog-latar');
    var d = el('div', 'dialog');
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.appendChild(el('p', null, teks));
    var aksi = el('div', 'aksi');
    var tidak = el('button', 'tbl sekunder', 'Batal');
    var ya = el('button', 'tbl', labelYa || 'Ya');
    aksi.appendChild(tidak); aksi.appendChild(ya); d.appendChild(aksi); latar.appendChild(d);
    document.body.appendChild(latar);
    ya.focus();
    tidak.onclick = function () { latar.remove(); selesai(false); };
    ya.onclick = function () { latar.remove(); selesai(true); };
  });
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
  keluar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
  info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 11v6M12 7.5v.5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>',
  bicara: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v10H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>'
};
