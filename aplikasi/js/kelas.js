/* =========================================================
   MODE KELAS — TV sentuh 1920×1080 (kanvas tetap, diskalakan).
   Urutan layar dari data/p1.js & data/p2.js. Bilah guru kecil di kanan atas
   (di luar jangkauan anak); area sentuh siswa di dua pertiga bawah.
   ========================================================= */
var KEPINGAN = ['jalan', 'lari', 'lompat', 'loncat', 'variasi', 'kombinasi'];
var NAMA_KEPINGAN = { jalan: 'Kepingan Jalan', lari: 'Kepingan Lari', lompat: 'Kepingan Lompat', loncat: 'Kepingan Loncat', variasi: 'Kepingan Variasi', kombinasi: 'Kepingan Kombinasi' };
var KURANGI_GERAK = (function () { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } })();

function letak(e, x, y, w, h) {
  e.style.left = x + 'px'; e.style.top = y + 'px';
  if (w != null) e.style.width = w + 'px';
  if (h != null) e.style.height = h + 'px';
  if (!e.classList.contains('lp') && getComputedStyle(e).position !== 'absolute') e.classList.add('lp');
  return e;
}
function gambar(src, alt, kelas) { var i = el('img', kelas); i.src = src; i.alt = alt || ''; i.draggable = false; return i; }
function fmtWaktu(ms) { var s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
function detikDari(mmss) { var p = String(mmss).split(':'); return (+p[0]) * 60 + (+p[1]); }

/* ---------- Timer dengan lingkaran yang menyusut ---------- */
function buatTimer(wadah, detik, o) {
  o = o || {};
  var ukuran = o.ukuran || 300, tebal = o.tebal || Math.round(ukuran / 11);
  var r = (ukuran - tebal) / 2, kel = 2 * Math.PI * r;
  var total = detik * 1000, sisa = total, jalan = false, terakhir = 0, iv = null;
  var t = el('div', 'timer');
  t.innerHTML = '<svg width="' + ukuran + '" height="' + ukuran + '" viewBox="0 0 ' + ukuran + ' ' + ukuran + '" aria-hidden="true">' +
    '<circle class="ring-bg" cx="' + ukuran / 2 + '" cy="' + ukuran / 2 + '" r="' + r + '" stroke-width="' + tebal + '"/>' +
    '<circle class="ring" cx="' + ukuran / 2 + '" cy="' + ukuran / 2 + '" r="' + r + '" stroke-width="' + tebal + '" stroke-dasharray="' + kel + '" transform="rotate(-90 ' + ukuran / 2 + ' ' + ukuran / 2 + ')"/></svg>';
  var angka = el('div', 'angka'); angka.style.top = (ukuran / 2 - ukuran * 0.16) + 'px'; angka.style.fontSize = Math.round(ukuran * 0.27) + 'px';
  angka.setAttribute('role', 'timer'); angka.setAttribute('aria-live', 'off');
  t.appendChild(angka);
  var ring = t.querySelector('.ring');
  var kendali = null, bMulai = null;
  if (o.kendali !== false) {
    kendali = el('div', 'kendali');
    bMulai = el('button', null, 'Mulai'); bMulai.type = 'button';
    var bUlang = el('button', null, 'Ulang'); bUlang.type = 'button';
    bMulai.onclick = function () { api.toggle(); };
    bUlang.onclick = function () { api.ulang(); };
    kendali.appendChild(bMulai); kendali.appendChild(bUlang); t.appendChild(kendali);
  }
  function gambarUlang() {
    angka.textContent = fmtWaktu(sisa);
    ring.style.strokeDashoffset = String(kel * (1 - sisa / total));
    t.classList.toggle('habis', sisa <= 0);
    if (bMulai) bMulai.textContent = jalan ? 'Jeda' : (sisa <= 0 ? 'Mulai lagi' : 'Mulai');
  }
  function detak() {
    var kini = Date.now();
    sisa -= (kini - terakhir) * PERCEPAT; terakhir = kini;
    if (sisa <= 0) {
      sisa = 0; jalan = false; clearInterval(iv); gambarUlang();
      if (o.onTick) o.onTick(total);
      Efek.selesai();
      if (o.onHabis) o.onHabis();
      return;
    }
    gambarUlang();
    if (o.onTick) o.onTick(total - sisa);
  }
  var api = {
    el: t,
    get jalan() { return jalan; },
    mulai: function () {
      if (jalan) return;
      if (sisa <= 0) sisa = total;
      jalan = true; terakhir = Date.now(); clearInterval(iv); iv = setInterval(detak, 200);
      if (o.onMulai) o.onMulai(total - sisa);
      if (o.onTick) o.onTick(total - sisa);
      gambarUlang();
    },
    jeda: function () { jalan = false; clearInterval(iv); gambarUlang(); },
    toggle: function () { if (jalan) api.jeda(); else api.mulai(); },
    ulang: function () { jalan = false; clearInterval(iv); sisa = total; if (o.onUlang) o.onUlang(); gambarUlang(); },
    hapus: function () { clearInterval(iv); }
  };
  gambarUlang();
  wadah.appendChild(t);
  return api;
}

var Kelas = (function () {
  var P = null, idx = 0, sc = null;
  var panggung, lapis, kolomKanan, subtitle, penandaAudio, balon, wadahMovira, lapisan, nomorEl, bBaris, bLanjut, bKembali;
  var mov = null;
  var bersih = [];             // fungsi pembersih per layar
  var timerLayar = null;       // timer milik layar aktif (dikendalikan tombol Timer)
  var timerMengambang = null;
  var antreLanjut = [];
  var tersentuh = {};
  var akhirDiputar = false;
  var hookBaris = null;
  var tukarAktif = null;       // layar tiru dua sudut: tombol T menukar video besar/kecil
  var ekspresiPaksa = null;
  var siap = false;

  /* ---------- kerangka ---------- */
  function bangun() {
    if (siap) return;
    siap = true;
    panggung = document.getElementById('panggung');
    panggung.innerHTML = '';
    if (KURANGI_GERAK) panggung.classList.add('kurangi-gerak');
    // bilah atas
    var bar = el('header', 'bilah-atas');
    // pojok kiri atas: tombol Beranda (ikon rumah + teks), keluar lewat dialog konfirmasi
    bar.appendChild(tombolBeranda(tanyaKeluar));
    bar.appendChild(el('div', 'nama-apl', KONFIG.namaAplikasi));
    var misi = el('div', 'misi'); misi.id = 'k-misi'; bar.appendChild(misi);
    var kb = el('div', 'kepingan-bar'); kb.id = 'k-kepingan'; kb.setAttribute('aria-label', 'Kepingan misi'); bar.appendChild(kb);
    var guru = el('nav', 'bilah-guru'); guru.setAttribute('aria-label', 'Bilah guru');
    function tombol(label, ikon, fn, kelas, judul) {
      var b = el('button', kelas || null); b.type = 'button';
      b.innerHTML = (ikon ? IKON[ikon] : '') + '<span>' + label + '</span>';
      b.title = judul || label; b.onclick = fn; guru.appendChild(b); return b;
    }
    bKembali = tombol('Kembali', 'mundur', function () { pindah(idx - 1); }, null, 'Layar sebelumnya');
    nomorEl = el('span', 'nomor'); guru.appendChild(nomorEl);
    bLanjut = tombol('Lanjut', 'maju', function () { pindah(idx + 1); }, 'utama', 'Layar berikutnya');
    tombol('Sinyal', 'sinyal', sinyal, null, 'Sinyal perhatian 1 · 2 · 3');
    tombol('Poin', 'bintang', popupPoin, null, 'Beri bintang tim');
    tombol('Timer', 'jam', tombolTimer, null, 'Mulai/jeda timer');
    bBaris = tombol('Baris', 'bicara', barisBerikut, null, 'Putar baris narasi berikutnya');
    tombol('', 'info', popupInfo, null, 'Catatan layar untuk guru');
    bar.appendChild(guru);
    panggung.appendChild(bar);

    lapis = el('div'); lapis.id = 'layar'; panggung.appendChild(lapis);
    wadahMovira = el('div', 'pojok'); wadahMovira.id = 'movira-wadah'; panggung.appendChild(wadahMovira);
    mov = Movira.buat(wadahMovira);
    balon = el('div', 'kosong'); balon.id = 'balon'; balon.setAttribute('aria-hidden', 'true'); panggung.appendChild(balon);
    var pita = el('div'); pita.id = 'pita-bawah'; panggung.appendChild(pita);
    penandaAudio = el('div', 'tersembunyi'); penandaAudio.id = 'penanda-audio'; pita.appendChild(penandaAudio);
    subtitle = el('div', 'kosong'); subtitle.id = 'subtitle'; subtitle.setAttribute('aria-live', 'polite'); pita.appendChild(subtitle);
    lapisan = el('div'); lapisan.id = 'lapisan'; panggung.appendChild(lapisan);

    Suara.tampil = tampilBaris;
    window.addEventListener('resize', skala);
    document.addEventListener('keydown', function (e) {
      if (!document.getElementById('v-kelas').classList.contains('aktif')) return;
      if (document.querySelector('.dialog-latar')) return;   // dialog terbuka: panah tidak memindah layar
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); pindah(idx + 1); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); pindah(idx - 1); }
      else if ((e.key === 't' || e.key === 'T') && tukarAktif && !e.ctrlKey && !e.metaKey && !e.altKey &&
               !/^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || '')) { e.preventDefault(); tukarAktif(); }
    });
  }
  function skala() {
    if (!panggung) return;
    var s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    panggung.style.transform = 'translate(-50%, -50%) scale(' + s + ')';
    panggung.dataset.skala = s;
  }
  function skalaKini() { return parseFloat(panggung.dataset.skala || '1'); }

  /* ---------- subtitle, balon, penanda audio, ekspresi ---------- */
  function tampilBaris(info) {
    var b = info.baris;
    if (info.aktif) {
      subtitle.className = Store.data.pengaturan.ukuranSubtitle || 'besar';
      subtitle.innerHTML = '';
      if (b.siapa === 'narator') subtitle.appendChild(el('span', 'siapa', 'Narator'));
      if (b.siapa === 'siswa') subtitle.appendChild(el('span', 'siapa', 'Siswa'));
      subtitle.appendChild(el('span', b.siapa === 'siswa' ? 'siswa-teks' : null, b.teks));
      if (b.siapa === 'movira') {
        balon.textContent = b.teks; balon.classList.remove('kosong');
        var ek = ekspresiPaksa || (sc && sc.ekspresi && sc.ekspresi[info.id]) || b.ekspresi || Movira.dariEmosi(b);
        mov.ekspresi(ek);
      } else {
        balon.classList.add('kosong');
        if (b.siapa === 'siswa') mov.ekspresi('penasaran');
      }
      if (info.penanda) {
        // penanda di dalam pita subtitle (sisi kiri), tidak menimpa tombol layar
        penandaAudio.innerHTML = IKON.speaker + '<span><b>' + (info.id || 'baris') + '</b><small>audio belum ada</small></span>';
        penandaAudio.title = (info.id || 'baris') + ' · audio belum ada';
        penandaAudio.classList.remove('tersembunyi');
        subtitle.classList.add('ada-penanda');
      } else penandaAudio.classList.add('tersembunyi');
    } else {
      penandaAudio.classList.add('tersembunyi');
    }
    if (hookBaris) hookBaris(info.id, info.aktif);
  }
  function aturBalon(o) {
    balon.style.left = balon.style.right = balon.style.top = balon.style.bottom = '';
    ['left', 'right', 'top', 'bottom'].forEach(function (k) { if (o[k] != null) balon.style[k] = o[k] + 'px'; });
    balon.style.maxWidth = (o.lebar || 420) + 'px';
    balon.classList.toggle('ekor-bawah', o.ekor === 'bawah');
    balon.classList.toggle('ekor-kiri', o.ekor === 'kiri');
  }
  function modeMovira(mode, ek) {
    wadahMovira.className = mode;
    wadahMovira.style.left = wadahMovira.style.top = wadahMovira.style.width = wadahMovira.style.height = '';
    if (mode === 'pojok') aturBalon({ right: 24, bottom: 452, ekor: 'bawah' });
    else if (mode === 'tengah') aturBalon({ left: 1240, top: 300, ekor: 'kiri', lebar: 480 });
    if (ek) mov.ekspresi(ek);
  }

  /* ---------- kepingan & misi di bilah atas ---------- */
  function kepinganMenyala(sampaiIdx) {
    var nyala = P.kepinganAwal.slice();
    P.layar.forEach(function (l, i) { if (l.jenis === 'keping' && i <= sampaiIdx && l.isi && nyala.indexOf(l.isi.keping) < 0) nyala.push(l.isi.keping); });
    return nyala;
  }
  function perbaruiBilah(nyalaKhusus) {
    var kelas = Store.data.pengaturan.kelas;
    document.getElementById('k-misi').textContent = P.misi + ' · P' + P.no + ' · Kelas ' + kelas;
    var nyala = nyalaKhusus || kepinganMenyala(sc && sc.jenis === 'keping' ? idx - 1 : idx);
    var kb = document.getElementById('k-kepingan'); kb.innerHTML = '';
    KEPINGAN.forEach(function (k) {
      var on = nyala.indexOf(k) >= 0;
      var i = gambar('aset/ikon/kepingan/kepingan-' + k + '-' + (on ? 'menyala' : 'mati') + '.svg', NAMA_KEPINGAN[k] + (on ? ' menyala' : ' belum menyala'));
      if (!on && P.kepinganTarget.indexOf(k) >= 0) i.classList.add('target');
      i.dataset.keping = k;
      kb.appendChild(i);
    });
  }

  /* ---------- navigasi ---------- */
  function buka(pid) {
    bangun();
    P = window.PERTEMUAN[pid];
    skala();
    pindah(0, true);
  }
  function hentikanLayar() {
    Suara.hentikan();
    bersih.forEach(function (f) { try { f(); } catch (e) { /* */ } }); bersih = [];
    if (timerLayar) { timerLayar.hapus(); timerLayar = null; }
    hookBaris = null; ekspresiPaksa = null;
    lapisan.innerHTML = ''; lapisan.classList.remove('tampak');
  }
  function pindah(i, paksa) {
    if (!P) return;
    if (i < 0 || i >= P.layar.length) { if (i >= P.layar.length) notifikasi('Ini layar terakhir. Tekan tombol Beranda (kiri atas) untuk kembali.'); return; }
    if (i === idx && !paksa) return;
    hentikanLayar();
    idx = i; sc = P.layar[i];
    lapis.innerHTML = '';
    subtitle.className = 'kosong'; subtitle.innerHTML = '';
    balon.classList.add('kosong'); balon.textContent = '';
    penandaAudio.classList.add('tersembunyi');
    tersentuh = {}; akhirDiputar = false;
    antreLanjut = (sc.lanjut || []).slice();
    kolomKanan = el('div', 'kolom-kanan'); lapis.appendChild(kolomKanan);
    modeMovira('pojok', 'senang');
    lapis.setAttribute('aria-label', sc.alt || sc.nama);
    lapis.setAttribute('role', 'region');
    nomorEl.textContent = (i + 1) + '/' + P.layar.length;
    bKembali.disabled = i === 0;
    bLanjut.disabled = i === P.layar.length - 1;
    perbaruiBilah();
    var fn = TATA[sc.jenis];
    if (fn) fn(sc);
    perbaruiTombolBaris();
    if (sc.awal && sc.awal.length && !sc._tanpaAwal) Suara.urutan(sc.awal);
    document.getElementById('v-kelas').dataset.layar = sc.jenis;
    document.getElementById('v-kelas').dataset.nomor = String(i + 1);
  }
  function perbaruiTombolBaris() {
    var sisa = antreLanjut.length + (!akhirDiputar && sc.akhir ? sc.akhir.length : 0);
    bBaris.disabled = sisa === 0;
    bBaris.querySelector('span').textContent = sisa ? 'Baris (' + sisa + ')' : 'Baris';
  }
  function barisBerikut() {
    if (antreLanjut.length) { Suara.putar(antreLanjut.shift()); }
    else if (!akhirDiputar && sc.akhir) { akhirDiputar = true; Suara.urutan(sc.akhir); }
    perbaruiTombolBaris();
  }
  /* Benda disentuh: putar barisnya; bila semua sudah → baris akhir */
  function sentuhBenda(kunci, total, baris) {
    tersentuh[kunci] = true;
    var semua = Object.keys(tersentuh).length >= total;
    var daftar = baris ? [baris] : [];
    if (semua && !akhirDiputar && sc.akhir) { akhirDiputar = true; daftar = daftar.concat(sc.akhir); }
    if (daftar.length) Suara.urutan(daftar);
    perbaruiTombolBaris();
  }
  /* Tombol Beranda: tanya dulu dengan dialog dalam halaman (Escape / klik di luar = Tidak) */
  function tanyaKeluar() {
    return konfirmasi('Pelajaran akan berhenti. Poin tim tetap tersimpan.', 'Ya, ke Beranda',
      { judul: 'Keluar ke Beranda?', labelTidak: 'Tidak', besar: true, fokusTidak: true })
      .then(function (ya) { if (ya) keluar(); return false; });
  }
  function keluar() {
    hentikanLayar();
    if (timerMengambang) { timerMengambang.hapus(); timerMengambang = null; }
    location.hash = '#beranda';
  }

  /* ---------- bintang tim ---------- */
  function tambahBintang(t, jeda) {
    Store.atur(function (d) { d.poin[P.id][t] = (d.poin[P.id][t] || 0) + 1; });
    Sfx.putar('bintang', { jeda: jeda || 0 });
    document.querySelectorAll('[data-poin-tim="' + t + '"]').forEach(function (e) { e.textContent = Store.data.poin[P.id][t]; });
    var papan = document.querySelector('.papan-tim');
    if (papan) gambarPapanTim(papan, papan._opsi);
  }
  function popupPoin() {
    lapisan.innerHTML = ''; lapisan.classList.add('tampak');
    var p = el('div', 'popup'); p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Beri bintang tim');
    p.appendChild(el('h3', null, 'Beri bintang (+1) — poin tidak pernah dikurangi'));
    var baris = el('div', 'tim-baris');
    KONFIG.tim.forEach(function (t, i) {
      var b = el('button'); b.type = 'button';
      b.appendChild(gambar(t.ikon, 'Tim ' + t.no + ' ' + Store.namaTim(i)));
      b.appendChild(el('span', null, t.no + ' ' + Store.namaTim(i)));
      var n = el('span', 'bintang-angka'); n.dataset.poinTim = i; n.textContent = Store.data.poin[P.id][i];
      b.appendChild(n);
      b.onclick = function () { tambahBintang(i); };
      baris.appendChild(b);
    });
    p.appendChild(baris);
    var tutup = el('button', 'tutup', 'Tutup'); tutup.type = 'button';
    tutup.onclick = function () { lapisan.classList.remove('tampak'); lapisan.innerHTML = ''; };
    p.appendChild(tutup);
    lapisan.appendChild(p);
  }
  function popupInfo() {
    lapisan.innerHTML = ''; lapisan.classList.add('tampak');
    var p = el('div', 'popup'); p.setAttribute('role', 'dialog');
    p.appendChild(el('h3', null, 'S' + String(idx + 1).padStart(2, '0') + ' · ' + sc.kode + ' · ' + sc.nama));
    var dl = el('dl');
    [['Kegiatan siswa', sc.kegiatan], ['Interaksi', sc.interaksi], ['Media direncanakan', (sc.media || []).join(' · ')],
      ['Durasi rencana', fmtWaktu(sc.durasi * 1000)], ['Teks alternatif', sc.alt]].forEach(function (r) {
      dl.appendChild(el('dt', null, r[0])); dl.appendChild(el('dd', null, r[1] || '—'));
    });
    p.appendChild(dl);
    var tutup = el('button', 'tutup', 'Tutup'); tutup.type = 'button';
    tutup.onclick = function () { lapisan.classList.remove('tampak'); lapisan.innerHTML = ''; };
    p.appendChild(tutup);
    lapisan.appendChild(p);
  }
  function tombolTimer() {
    if (timerLayar) { timerLayar.toggle(); return; }
    if (timerMengambang) { timerMengambang.toggle(); return; }
    lapisan.innerHTML = ''; lapisan.classList.add('tampak');
    var p = el('div', 'popup'); p.style.width = '560px';
    p.appendChild(el('h3', null, 'Timer'));
    var pr = el('div', 'preset');
    [10, 20, 30, 60, 90].forEach(function (d) {
      var b = el('button', null, fmtWaktu(d * 1000)); b.type = 'button';
      b.onclick = function () {
        lapisan.classList.remove('tampak'); lapisan.innerHTML = '';
        var w = el('div'); letak(w, 1530, 116, 340); w.style.zIndex = 22; panggung.appendChild(w);
        timerMengambang = buatTimer(w, d, { ukuran: 220, onHabis: function () { setTimeout(function () { if (timerMengambang) { timerMengambang.hapus(); timerMengambang = null; w.remove(); } }, 2500); } });
        timerMengambang.mulai();
        var tutupT = el('button', null, 'Tutup'); tutupT.type = 'button';
        tutupT.onclick = function () { if (timerMengambang) timerMengambang.hapus(); timerMengambang = null; w.remove(); };
        w.querySelector('.kendali').appendChild(tutupT);
      };
      pr.appendChild(b);
    });
    p.appendChild(pr);
    var tutup = el('button', 'tutup', 'Tutup'); tutup.type = 'button';
    tutup.onclick = function () { lapisan.classList.remove('tampak'); lapisan.innerHTML = ''; };
    p.appendChild(tutup);
    lapisan.appendChild(p);
  }

  /* ---------- Sinyal perhatian (bisa dipanggil kapan saja) ---------- */
  function animasiSinyal(wadah, lalu) {
    var a = el('div', 'angka-sinyal');
    a.innerHTML = '<span>1</span> · <span>2</span> · <span>3</span>';
    a.setAttribute('aria-label', 'Satu, dua, tiga');
    wadah.appendChild(a);
    var s = a.querySelectorAll('span');
    Efek.sinyal();
    var ts = [0, 500, 1000].map(function (d, i) { return setTimeout(function () { s[i].classList.add('tampak'); }, d); });
    var tl = setTimeout(lalu, 1400);
    return function () { ts.concat([tl]).forEach(clearTimeout); };
  }
  function sinyal() {
    Suara.hentikan();
    lapisan.innerHTML = ''; lapisan.classList.add('tampak');
    var o = el('div', 'overlay-sinyal'); lapisan.appendChild(o);
    var m = gambar(Movira.berkas('semangat'), Movira.alt('semangat'));
    letak(m, 760, 330, 400, 462); m.style.position = 'absolute'; o.appendChild(m);
    var tutup = el('button', 'tbl gelap', 'Tutup sinyal'); tutup.type = 'button';
    letak(tutup, 1600, 130, 260, 70); tutup.style.position = 'absolute'; o.appendChild(tutup);
    var selesai = function () { lapisan.classList.remove('tampak'); lapisan.innerHTML = ''; };
    tutup.onclick = function () { Suara.hentikan(); selesai(); };
    var id = P.id === 'p2' ? 'P2-S01-L01' : 'P1-S01-L01';
    animasiSinyal(o, function () {
      Suara.urutan([id]).then(function (ok) { if (ok) setTimeout(function () { if (lapisan.contains(o)) selesai(); }, 1200 / PERCEPAT); });
    });
  }

  /* ---------- papan tim ---------- */
  function gambarPapanTim(wadah, opsi) {
    wadah._opsi = opsi; wadah.innerHTML = '';
    KONFIG.tim.forEach(function (t, i) {
      var kol = el(opsi.bisaSentuh ? 'button' : 'div', 'sentuh'); if (opsi.bisaSentuh) kol.type = 'button';
      var w = opsi.lebar, x = opsi.x + i * (w + opsi.jarak);
      letak(kol, x, opsi.y, w, opsi.tinggi);
      kol.style.borderColor = t.warna; kol.style.borderWidth = '8px';
      var ik = gambar(t.ikon, 'Tim ' + t.no + ' ' + Store.namaTim(i)); ik.style.width = ik.style.height = opsi.ikon + 'px';
      kol.appendChild(ik);
      kol.appendChild(el('div', 'kata', String(t.no)));
      var nm = el('div', null, Store.namaTim(i)); nm.style.fontSize = '30px'; nm.style.fontWeight = '800'; kol.appendChild(nm);
      var n = Store.data.poin[P.id][i] || 0;
      var bb = el('div', 'bintang-baris');
      for (var k = 0; k < Math.min(n, opsi.maksIkon || 6); k++) bb.appendChild(gambar('aset/ikon/bintang/bintang-penuh.svg', ''));
      if (n === 0) bb.appendChild(gambar('aset/ikon/bintang/bintang-kosong.svg', ''));
      kol.appendChild(bb);
      var angka = el('div', 'bintang-angka', '★ ' + n); angka.setAttribute('aria-label', n + ' bintang'); kol.appendChild(angka);
      kol.setAttribute('aria-label', 'Tim ' + t.no + ' ' + Store.namaTim(i) + ', ' + n + ' bintang' + (opsi.bisaSentuh ? '. Sentuh untuk menambah bintang.' : ''));
      if (opsi.bisaSentuh) kol.onclick = function () { tambahBintang(i); if (opsi.baris) Suara.putar(opsi.baris); };
      else kol.style.cursor = 'default';
      wadah.appendChild(kol);
    });
  }

  /* ---------- latar pulau (penanda; peta Pulau Gerak belum ada asetnya) ---------- */
  function latarPulau(x, y, w, h) {
    var d = el('div', 'latar-pulau'); letak(d, x, y, w, h);
    d.innerHTML = '<svg viewBox="0 0 1400 800" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="1400" height="800" fill="#d6ecf7"/>' +
      '<path d="M0 520 Q350 470 700 500 T1400 490 V800 H0Z" fill="#bfe1f0"/>' +
      '<ellipse cx="700" cy="560" rx="560" ry="200" fill="#f5e6c4"/>' +
      '<ellipse cx="700" cy="530" rx="470" ry="160" fill="#cfe8b8"/>' +
      '<ellipse cx="700" cy="510" rx="300" ry="95" fill="#bcdda2"/></svg>';
    var lab = el('div', null, 'Pulau Gerak (latar penanda)');
    lab.style.cssText = 'position:absolute;left:18px;bottom:14px;font-size:20px;font-weight:800;background:rgba(255,255,255,.85);border-radius:10px;padding:4px 10px;';
    d.appendChild(lab);
    return d;
  }

  /* =========================================================
     TATA LETAK PER JENIS LAYAR
     ========================================================= */
  var TATA = {
    sinyal: function () {
      modeMovira('tengah', 'semangat');
      sc._tanpaAwal = true;
      wadahMovira.style.top = KURANGI_GERAK ? '' : '700px';
      setTimeout(function () { wadahMovira.style.top = ''; }, 50);
      var hentikan = animasiSinyal(lapis, function () { Suara.urutan(sc.awal); });
      bersih.push(hentikan, function () { wadahMovira.style.top = ''; });
    },
    salam: function () {
      lapis.appendChild(latarPulau(60, 116, 1400, 830));
      modeMovira('tengah', 'senang');
      var h = el('div', null, 'Halo!'); letak(h, 760, 160, 400, 150);
      h.style.cssText += 'font-size:120px;font-weight:900;text-align:center;color:#1d2433;';
      lapis.appendChild(h);
      if (sc.isi && sc.isi.jalanSaat) {
        hookBaris = function (id, aktif) {
          if (id !== sc.isi.jalanSaat) return;
          if (aktif) { ekspresiPaksa = 'samping'; mov.ekspresi('samping'); mov.jalan(true); }
          else { ekspresiPaksa = null; mov.jalan(false); mov.ekspresi('senang'); }
        };
        bersih.push(function () { mov.jalan(false); });
      }
    },
    aturan: function () {
      var ikon = sc.isi.ikon, w = 310, jarak = 50, x0 = 60 + (1400 - (ikon.length * w + (ikon.length - 1) * jarak)) / 2;
      ikon.forEach(function (k, i) {
        var b = el('button', 'sentuh'); b.type = 'button';
        letak(b, x0 + i * (w + jarak), 380, w, 400);
        b.appendChild(gambar(k.gambar, '', null)).style.cssText = 'width:240px;height:240px;';
        b.appendChild(el('div', 'kata', k.kata));
        b.setAttribute('aria-label', 'Aturan: ' + k.kata);
        if (sc.isi.denyut === i + 1) b.classList.add('denyut');
        b.onclick = function () {
          lapis.querySelectorAll('.sentuh.aktif').forEach(function (e) { e.classList.remove('aktif'); e.classList.add('sudah'); });
          b.classList.remove('denyut'); b.classList.add('aktif'); Sfx.putar('klik');
          sentuhBenda(i, ikon.length, k.baris);
        };
        lapis.appendChild(b);
      });
    },
    tim: function () {
      var papan = el('div', 'papan-tim'); lapis.appendChild(papan);
      gambarPapanTim(papan, { x: 70, y: 300, lebar: 254, jarak: 30, tinggi: 600, ikon: 190, bisaSentuh: true, baris: sc.isi.barisBintang, maksIkon: 6 });
      var ket = el('div', null, 'Guru: sentuh tim yang paling rapi untuk memberi bintang.');
      letak(ket, 70, 140, 1380, 60); ket.style.cssText += 'font-size:28px;font-weight:800;color:#5b6375;text-align:center;';
      lapis.appendChild(ket);
    },
    misi: function () {
      lapis.appendChild(latarPulau(60, 116, 1400, 830));
      var nyala = P.kepinganAwal;
      var target = sc.isi.keping.map(function (k) { return k.id; });
      var posisi = [[130, 600], [360, 420], [600, 330], [840, 330], [1080, 420], [1260, 600]];
      KEPINGAN.forEach(function (k, i) {
        var on = nyala.indexOf(k) >= 0, t = target.indexOf(k);
        var b = el(t >= 0 ? 'button' : 'div', 'sentuh'); if (t >= 0) b.type = 'button';
        letak(b, posisi[i][0], posisi[i][1], 200, 200);
        b.style.borderRadius = '50%'; b.style.padding = '10px';
        b.appendChild(gambar('aset/ikon/kepingan/kepingan-' + k + '-' + (on ? 'menyala' : 'mati') + '.svg', NAMA_KEPINGAN[k] + (on ? ' (menyala)' : ''))).style.cssText = 'width:160px;height:160px;';
        if (t >= 0) {
          b.classList.add('denyut');
          b.setAttribute('aria-label', NAMA_KEPINGAN[k]);
          b.onclick = function () {
            b.classList.remove('denyut'); b.classList.add('goyang'); setTimeout(function () { b.classList.remove('goyang'); }, 800);
            Sfx.putar('klik'); sentuhBenda(k, target.length, sc.isi.keping[t].baris);
          };
        } else { b.style.cursor = 'default'; if (on) b.classList.add('menyala'); }
        lapis.appendChild(b);
      });
      var judul = el('div', null, P.misi); letak(judul, 520, 150, 480, 120);
      judul.style.cssText += 'font-size:96px;font-weight:900;text-align:center;';
      lapis.appendChild(judul);
    },
    jeda: function () {
      var v = buatVideo(lapis, { kode: sc.isi.video, gambar: Movira.berkas('semangat'), catatan: 'Ikuti Movira · musik', alt: sc.alt });
      letak(v.el, 60, 130, 1280, 720);
      v.el.querySelector('.figur') && (v.el.querySelector('.figur').style.cssText = 'left:30%;width:40%;');
      bersih.push(v.hentikan);
      var diputar = {};
      var jadwal = sc.isi.baris.map(function (id) { return { id: id, t: detikDari((window.NASKAH[id] || {}).waktu || '0:00') * 1000 }; });
      timerLayar = buatTimer(kolomKanan, sc.isi.timer, {
        ukuran: 300,
        onTick: function (ms) {
          jadwal.forEach(function (j) { if (!diputar[j.id] && ms >= j.t) { diputar[j.id] = 1; Suara.putar(j.id); } });
        },
        onUlang: function () { diputar = {}; Suara.hentikan(); }
      });
      modeMovira('pojok', 'semangat');
    },
    ingat: function () {
      var tanya = el('div', null, '?'); letak(tanya, 620, 120, 280, 200);
      tanya.style.cssText += 'font-size:180px;font-weight:900;text-align:center;line-height:200px;';
      lapis.appendChild(tanya);
      sc.isi.gambar.forEach(function (g, i) {
        var b = el('button', 'sentuh'); b.type = 'button';
        letak(b, 110 + i * 680, 360, 620, 540);
        var v = buatVideo(b, { kode: null, fig: g.fig, alt: g.label });
        v.el.style.cssText = 'position:relative;width:100%;height:400px;border-width:0;border-radius:24px;box-shadow:none;';
        v.el.querySelector('.label-kode').innerHTML = 'Gambar belum ada<small>' + g.catatan + '</small>';
        if (!g.fig) {
          var t = el('div', null, g.label); t.style.cssText = 'position:absolute;inset:30% 8% auto;text-align:center;font-size:44px;font-weight:900;color:#1d2433;';
          v.el.appendChild(t);
        }
        var lab = el('div', null, g.label); lab.style.cssText = 'font-size:30px;font-weight:800;';
        b.appendChild(lab);
        b.setAttribute('aria-label', 'Gambar: ' + g.label);
        b.onclick = function () { lapis.querySelectorAll('.sentuh.aktif').forEach(function (e) { e.classList.remove('aktif'); }); b.classList.add('aktif'); Sfx.putar('klik'); };
        lapis.appendChild(b);
      });
      modeMovira('pojok', 'berpikir');
    },
    video: function () {
      var o = sc.isi;
      var v = buatVideo(lapis, { kode: o.video, fig: o.fig, judul: o.judul, catatan: o.catatan, sorot: !!o.sorot, alt: sc.alt });
      letak(v.el, 120, 116, 1280, 720);
      bersih.push(v.hentikan);
      var jejak = null;
      if (o.jejak) {
        jejak = el('div', 'sentuh'); jejak.style.position = 'relative'; jejak.style.width = '380px'; jejak.style.opacity = '.25';
        jejak.appendChild(gambar('aset/kartu-langkah/' + o.jejak.kartu + '.svg', window.SOAL.JJ.kartu[o.jejak.kartu.slice(4)].alt)).style.width = '340px';
        var lab = el('div', null, o.jejak.label); lab.style.cssText = 'font-size:28px;font-weight:900;color:#b34700;';
        jejak.appendChild(lab);
        kolomKanan.appendChild(jejak);
      }
      hookBaris = function (id, aktif) {
        if (!aktif) return;
        if (o.sorot && id === o.baris[2]) v.sorot(true);
        if (jejak && id === o.jejak.saat) { jejak.style.opacity = '1'; jejak.classList.add('menyala'); }
      };
      function putar() { v.sorot(false); if (jejak) { jejak.style.opacity = '.25'; jejak.classList.remove('menyala'); } Suara.urutan(o.baris); }
      var tb = [['Ulang', 'ulang'], ['Lambat', 'lambat'], ['Sudut', 'sudut']];
      tb.forEach(function (t, i) {
        var b = el('button', 'tbl-besar'); b.type = 'button';
        b.innerHTML = IKON[t[1]] + '<span>' + t[0] + '</span>';
        letak(b, 190 + i * 390, 852, 360, 104); b.style.fontSize = '36px';
        if (t[1] === 'ulang') b.onclick = function () { v.ulang(); putar(); };
        if (t[1] === 'lambat') { b.setAttribute('aria-pressed', 'false'); b.onclick = function () { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on)); v.lambat(on); b.querySelector('span').textContent = on ? 'Lambat 0,5×' : 'Lambat'; }; }
        if (t[1] === 'sudut') {
          b.querySelector('span').textContent = 'Sudut: samping';   // acuan utama = samping
          b.onclick = function () { var s = v.gantiSudut(); b.querySelector('span').textContent = 'Sudut: ' + s; };
        }
        lapis.appendChild(b);
      });
      modeMovira('pojok', 'penasaran');
      sc._tanpaAwal = true;
      putar();
    },
    kartu: function () {
      var kartu = sc.isi.kartu, w = 440, h = 350;
      kartu.forEach(function (k, i) {
        var b = el('button', 'sentuh'); b.type = 'button';
        letak(b, 60 + i * (w + 40), 420, w, h);
        b.style.padding = '10px';
        b.appendChild(gambar('aset/kartu-langkah/' + k.kode + '.svg', window.SOAL.kartu[k.kode].alt)).style.cssText = 'width:416px;height:312px;';
        b.setAttribute('aria-label', window.SOAL.kartu[k.kode].alt);
        b.onclick = function () {
          lapis.querySelectorAll('.sentuh.aktif').forEach(function (e) { e.classList.remove('aktif'); e.classList.add('sudah'); });
          b.classList.add('aktif'); Sfx.putar('klik');
          var lama = b.querySelector('.chip-klip'); if (lama) lama.remove();
          var chip = el('div', 'chip-klip', 'klip 3 dtk · ' + sc.isi.klip + ' (penanda)'); b.appendChild(chip);
          setTimeout(function () { chip.remove(); }, 3000);
          sentuhBenda(k.kode, kartu.length, k.baris);
        };
        lapis.appendChild(b);
      });
      var judul = el('div', null, '1 · 2 · 3'); letak(judul, 60, 170, 1400, 140);
      judul.style.cssText += 'font-size:110px;font-weight:900;text-align:center;';
      lapis.appendChild(judul);
    },
    tiru: function () {
      var o = sc.isi;
      var catatan = o.catatan + (o.ani ? ' · ' + o.ani : '');
      var v = null;
      // Dua sudut (desain bag. 13): hanya bila video samping DAN video -depan sudah ada; selain itu satu video seperti semula.
      var pilihan = Store.data.pengaturan.tiruSudut || 'dua';
      var adaDua = o.video && !o.guruLangsung && mediaAda('video', o.video) && mediaAda('video', o.video + '-depan');
      if (adaDua && pilihan !== 'samping') {
        v = buatVideoDuaSudut(lapis, { kode: o.video, mode: pilihan === 'depan' ? 'depan' : 'dua', fig: o.fig, catatan: catatan, alt: sc.alt });
        bersih.push(v.hentikan);
        if (pilihan === 'dua') {
          // ±5 dtk pertama samping besar, lalu depan besar: saat baris narasi pertama layar ini selesai (atau paling lambat 5 dtk)
          var tAuto = setTimeout(function () { v.otomatis(); }, 5000 / PERCEPAT);
          var awal0 = sc.awal && sc.awal[0];
          hookBaris = function (id, aktif) { if (!aktif && id === awal0) v.otomatis(); };
          tukarAktif = function () { v.tukar(); };
          bersih.push(function () { clearTimeout(tAuto); tukarAktif = null; });
        }
      } else {
        v = buatVideo(lapis, { kode: o.video, fig: o.fig, catatan: catatan, loop: true, guruLangsung: o.guruLangsung, alt: sc.alt });
        letak(v.el, 60, 116, 1280, 720);
        bersih.push(v.hentikan);
      }
      timerLayar = buatTimer(kolomKanan, o.timer, { ukuran: 300 });
      modeMovira('pojok');
    },
    keping: function () {
      modeMovira('tengah', 'bangga');
      var k = sc.isi.keping;
      var kata = el('div', null, sc.isi.kata + ' ✓'); letak(kata, 120, 200, 560, 160);
      kata.style.cssText += 'font-size:110px;font-weight:900;';
      lapis.appendChild(kata);
      var g = gambar('aset/ikon/kepingan/kepingan-' + k + '-menyala.svg', NAMA_KEPINGAN[k]);
      letak(g, 220, 430, 240, 240); g.style.transition = 'left 1.6s ease-in-out, top 1.6s ease-in-out, width 1.6s, height 1.6s, opacity .6s 1.6s';
      g.style.position = 'absolute'; g.style.zIndex = 22;
      panggung.appendChild(g);
      Efek.klik();
      var t1 = setTimeout(function () { letak(g, 925, 520, 70, 70); g.style.opacity = '0'; }, KURANGI_GERAK ? 0 : 600);
      var t2 = setTimeout(function () { perbaruiBilah(kepinganMenyala(idx)); Efek.ting(); }, KURANGI_GERAK ? 50 : 2300);
      bersih.push(function () { clearTimeout(t1); clearTimeout(t2); g.remove(); });
    },
    pos: function () {
      var o = sc.isi, data = window.POS[P.id];
      var peta = gambar(o.peta, 'Peta lapangan dengan lima pos bernomor dan panah rotasi searah jarum jam.');
      letak(peta, 60, 116, 1120, 630); peta.style.position = 'absolute';
      lapis.appendChild(peta);
      var titik = [[92, 93], [342, 49], [592, 93], [527, 298], [157, 298]];
      function bukaPos(i) {
        var pos = data.pos[i];
        Sfx.putar('klik');
        lapis.querySelectorAll('.kartu-pos-besar').forEach(function (e) { e.remove(); });
        var kp = el('div', 'kartu-pos-besar'); kp.setAttribute('role', 'dialog'); kp.setAttribute('aria-label', 'Kartu pos ' + pos.no + ' ' + pos.nama);
        var jd = el('div', 'kp-judul'); jd.appendChild(gambar('aset/ikon/pos/nomor-pos-' + pos.no + '.svg', 'Pos ' + pos.no));
        jd.appendChild(el('span', null, pos.nama));
        if (pos.guru) jd.appendChild(gambar('aset/ikon/pos/ikon-pos-guru.svg', 'Pos Guru'));
        kp.appendChild(jd);
        var gb = el('div', 'kp-gambar');
        if (pos.denah) gb.appendChild(gambar(pos.denah, 'Denah pos ' + pos.nama + ' dari atas.'));
        else { var tim = gambar(KONFIG.tim[i].ikon, 'Tim ' + (i + 1) + ' mulai di pos ini'); tim.style.width = '260px'; gb.appendChild(tim); }
        kp.appendChild(gb);
        var lv = el('div', 'kp-level');
        pos.level.forEach(function (t, j) {
          var r = el('div'); r.appendChild(gambar('aset/ikon/bintang/bintang-level-' + (j + 1) + '.svg', (j + 1) + ' bintang')); r.appendChild(el('span', null, t)); lv.appendChild(r);
        });
        kp.appendChild(lv);
        var am = el('div', 'kp-aman');
        pos.aman.forEach(function (a) { am.appendChild(gambar('aset/ikon/keselamatan/' + a + '.svg', window.POS.ikonAman[a])); });
        kp.appendChild(am);
        var hit = el('div', 'kp-hitung'); kp.appendChild(hit);
        var sisa = 10;
        hit.textContent = 'sentuh untuk menutup · ' + sisa;
        var iv = setInterval(function () { sisa--; hit.textContent = 'sentuh untuk menutup · ' + sisa; if (sisa <= 0) { clearInterval(iv); kp.remove(); } }, 1000 / PERCEPAT);
        kp.onclick = function () { clearInterval(iv); kp.remove(); };
        bersih.push(function () { clearInterval(iv); });
        lapis.appendChild(kp);
        sentuhBenda(i, 5, o.baris[i]);
      }
      titik.forEach(function (t, i) {
        var z = el('button'); z.type = 'button'; z.setAttribute('aria-label', 'Pos ' + (i + 1));
        var s = 1120 / 800;
        letak(z, 60 + t[0] * s - 80, 116 + t[1] * s - 60, 170, 170);
        z.style.cssText += 'position:absolute;background:transparent;border:0;border-radius:50%;';
        z.onclick = function () { bukaPos(i); };
        lapis.appendChild(z);
        var b = el('button', 'sentuh'); b.type = 'button';
        letak(b, 80 + i * 230, 776, 190, 176);
        b.appendChild(gambar('aset/ikon/pos/nomor-pos-' + (i + 1) + '.svg', '')).style.cssText = 'width:130px;height:130px;';
        b.setAttribute('aria-label', 'Pos ' + (i + 1) + ' ' + data.pos[i].nama);
        b.onclick = function () { bukaPos(i); };
        lapis.appendChild(b);
      });
      hookBaris = function (id, aktif) { if (!aktif && id === o.bunyiSetelah) Efek.tetTet(); };
      var ket = el('div', null, 'Tim N mulai di Pos N · ikuti panah'); letak(ket, 1200, 640, 290, 120);
      ket.style.cssText += 'font-size:26px;font-weight:800;color:#5b6375;';
      lapis.appendChild(ket);
    },
    level: function () {
      var o = sc.isi;
      o.level.forEach(function (lv, i) {
        var x = 70 + i * 470;
        var v = buatVideo(lapis, { kode: lv.klip, fig: o.fig, alt: 'Klip level ' + (i + 1) + ': ' + lv.kata });
        letak(v.el, x, 150, 430, 242); v.el.style.borderWidth = '6px';
        var lk = v.el.querySelector('.label-kode'); if (lk) lk.style.fontSize = '18px';   // hanya ada pada penanda (video belum ada)
        bersih.push(v.hentikan);
        var b = el('button', 'sentuh'); b.type = 'button';
        letak(b, x + 15, 440, 400, 400);
        b.appendChild(gambar('aset/ikon/bintang/bintang-level-' + (i + 1) + '.svg', '')).style.cssText = 'width:360px;height:160px;';
        var kata = el('div', 'kata', lv.kata); kata.style.fontSize = '44px'; kata.style.textAlign = 'center'; b.appendChild(kata);
        b.setAttribute('aria-label', ['Satu bintang, mudah', 'Dua bintang, sedang', 'Tiga bintang, tantangan'][i] + ': ' + lv.kata);
        b.onclick = function () {
          lapis.querySelectorAll('.sentuh.aktif').forEach(function (e) { e.classList.remove('aktif'); e.classList.add('sudah'); });
          b.classList.add('aktif'); v.ulang(); Sfx.putar('klik');
          sentuhBenda(i, o.level.length, lv.baris);
        };
        lapis.appendChild(b);
      });
    },
    aman: function () {
      var ik = sc.isi.ikon;
      var judul = el('div', null, 'Aman'); letak(judul, 60, 150, 1400, 150);
      judul.style.cssText += 'font-size:110px;font-weight:900;text-align:center;';
      lapis.appendChild(judul);
      ik.forEach(function (k, i) {
        var b = el('button', 'sentuh'); b.type = 'button';
        letak(b, 110 + i * 450, 380, 400, 440);
        b.appendChild(gambar(k.gambar, k.alt)).style.cssText = 'width:340px;height:340px;';
        b.setAttribute('aria-label', k.alt);
        b.onclick = function () {
          lapis.querySelectorAll('.sentuh.aktif').forEach(function (e) { e.classList.remove('aktif'); e.classList.add('sudah'); });
          b.classList.add('aktif'); Sfx.putar('klik'); sentuhBenda(i, ik.length, k.baris);
        };
        lapis.appendChild(b);
      });
    },
    tutup: function () {
      modeMovira('pojok', 'bangga');
      var nyala = kepinganMenyala(idx);
      var row = el('div'); letak(row, 60, 120, 1400, 190); row.style.cssText += 'display:flex;justify-content:center;gap:24px;align-items:center;';
      KEPINGAN.forEach(function (k) {
        var on = nyala.indexOf(k) >= 0;
        row.appendChild(gambar('aset/ikon/kepingan/kepingan-' + k + '-' + (on ? 'menyala' : 'mati') + '.svg', NAMA_KEPINGAN[k] + (on ? ' menyala' : ' belum'))).style.cssText = 'width:150px;height:150px;';
      });
      var jumlah = el('div', null, nyala.length + '/6'); jumlah.style.cssText = 'font-size:72px;font-weight:900;margin-left:20px;';
      row.appendChild(jumlah);
      lapis.appendChild(row);
      // papan bintang kecil
      var papan = el('div', 'papan-tim'); lapis.appendChild(papan);
      gambarPapanTim(papan, { x: 60, y: 330, lebar: 262, jarak: 22, tinggi: 250, ikon: 90, bisaSentuh: false, maksIkon: 0 });
      papan.querySelectorAll('.bintang-baris').forEach(function (b) { b.remove(); });
      papan.querySelectorAll('.kata').forEach(function (b) { b.style.fontSize = '40px'; });
      // jempol
      var jenis = [['atas', 'Sudah paham'], ['samping', 'Sedikit paham'], ['bawah', 'Belum paham']];
      jenis.forEach(function (j, i) {
        var b = el('button', 'sentuh'); b.type = 'button';
        letak(b, 140 + i * 430, 610, 360, 340);
        b.appendChild(gambar('aset/ikon/jempol/jempol-' + j[0] + '.svg', 'Jempol ke ' + j[0] + ': ' + j[1])).style.cssText = 'width:230px;height:230px;';
        var n = el('div', 'bintang-angka', String(Store.data.jempol[P.id][j[0]] || 0)); b.appendChild(n);
        b.setAttribute('aria-label', 'Hitung jempol ke ' + j[0] + ' (' + j[1] + ')');
        b.dataset.jempol = j[0];
        b.onclick = function () {
          Store.atur(function (d) { d.jempol[P.id][j[0]] = (d.jempol[P.id][j[0]] || 0) + 1; });
          n.textContent = Store.data.jempol[P.id][j[0]]; Sfx.putar('klik');
        };
        lapis.appendChild(b);
      });
    },
    transisi: function () {
      timerLayar = buatTimer(lapis, sc.isi.timer, {
        ukuran: 460,
        onHabis: function () { antreLanjut = []; perbaruiTombolBaris(); Suara.urutan(sc.isi.saatHabis); }
      });
      letak(timerLayar.el, 520, 150, 480);
      timerLayar.el.style.position = 'absolute';
      var baris = el('div'); letak(baris, 60, 760, 1400, 190); baris.style.cssText += 'display:flex;justify-content:center;gap:40px;';
      KONFIG.tim.forEach(function (t, i) {
        var k = el('div'); k.style.cssText = 'display:flex;flex-direction:column;align-items:center;font-size:30px;font-weight:900;';
        k.appendChild(gambar(t.ikon, 'Tim ' + t.no + ' ' + Store.namaTim(i))).style.cssText = 'width:140px;height:140px;';
        k.appendChild(el('span', null, String(t.no)));
        baris.appendChild(k);
      });
      lapis.appendChild(baris);
      modeMovira('pojok', 'semangat');
    },
    // game: lihat js/game.js
    tubuh: function () { Game.mulai('TB', konteks()); },
    gm1: function () { Game.mulai('GM1', konteks()); },
    gm2: function () { Game.mulai('GM2', konteks()); },
    jejak: function () { Game.mulai('JJ', konteks()); },
    gm4: function () { Game.mulai('GM4', konteks()); },
    gm3: function () { Game.mulai('GM3', konteks()); }
  };

  /* konteks untuk game */
  function konteks() {
    return {
      lapis: lapis, kolom: kolomKanan, panggung: panggung, P: P, sc: sc,
      kelas: Store.data.pengaturan.kelas,
      putar: function (ids) { return Suara.urutan(ids); },
      ekspresi: function (n) { ekspresiPaksa = n; if (n) mov.ekspresi(n); },
      modeMovira: modeMovira, aturBalon: aturBalon,
      posisiMovira: function (x, y, w, h, ek) { wadahMovira.className = ''; letak(wadahMovira, x, y, w, h); if (ek) mov.ekspresi(ek); },
      movira: function () { return mov; },
      bintang: function (t, jeda) { tambahBintang(t, jeda); },
      skala: skalaKini,
      bersih: function (f) { bersih.push(f); },
      buatTimer: buatTimer
    };
  }

  return {
    buka: buka, pindah: pindah, skala: skala,
    get indeks() { return idx; },
    hentikan: function () { if (siap) hentikanLayar(); }
  };
})();
