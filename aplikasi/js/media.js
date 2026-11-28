/* =========================================================
   Suara (narasi per baris naskah), efek bunyi (Web Audio), dan video.
   - Narasi: audio/<ID>.mp3. Bila file belum ada → penanda + subtitle,
     lama tampil = kolom durasi di naskah. Aplikasi tetap bisa lanjut.
   - Video: video/<kode>.mp4. Bila belum ada → kotak video penanda
     (latar lapangan lembut + figur dari kartu langkah + label kode).
   ========================================================= */
var PERCEPAT = (function () {
  try { var m = /[?&]cepat=(\d+(?:\.\d+)?)/.exec(location.search); return m ? Math.max(1, parseFloat(m[1])) : 1; }
  catch (e) { return 1; }
})();

function mediaAda(jenis, nama) {
  var daftar = (window.MEDIA_TERSEDIA && window.MEDIA_TERSEDIA[jenis]) || [];
  return daftar.indexOf(nama) >= 0 || !!Store.data.pengaturan.cariOtomatis;
}

var Suara = (function () {
  var token = 0;
  var audio = null;
  var batalTunggu = null;
  var api = { tampil: function () {} };   // diisi Mode Kelas: menampilkan subtitle/balon/penanda

  function tunggu(ms) {
    return new Promise(function (selesai) {
      var t = setTimeout(function () { batalTunggu = null; selesai(true); }, ms / PERCEPAT);
      batalTunggu = function () { clearTimeout(t); batalTunggu = null; selesai(false); };
    });
  }
  function hentikanAudio() {
    if (batalTunggu) batalTunggu();
    if (audio) { try { audio.pause(); } catch (e) { /* */ } audio.onended = audio.onerror = null; audio = null; }
  }
  function ambilBaris(id) {
    if (typeof id === 'object') return id;  // baris tanpa audio, mis. {teks, siapa}
    return window.NASKAH[id] || { siapa: 'movira', teks: '', durasi: 2 };
  }
  function putarSatu(id, tk) {
    var b = ambilBaris(id);
    var kode = typeof id === 'string' ? id : (b.id || '');
    var berkas = b.audio || kode;
    var adaFile = b.siapa !== 'siswa' && kode && mediaAda('audio', berkas);
    api.tampil({ id: kode, baris: b, aktif: true, penanda: b.siapa !== 'siswa' && !adaFile });
    var p;
    if (b.siapa === 'siswa') {
      p = tunggu((b.durasi || 2) * 1000);
    } else if (adaFile) {
      p = new Promise(function (selesai) {
        try {
          audio = new Audio(KONFIG.folderAudio + berkas + '.mp3');
          audio.volume = Store.data.pengaturan.volNarasi;
          audio.onended = function () { audio = null; selesai(true); };
          audio.onerror = function () {
            audio = null;
            api.tampil({ id: kode, baris: b, aktif: true, penanda: true });
            tunggu((b.durasi || 3) * 1000).then(selesai);
          };
          var pr = audio.play();
          if (pr && pr.catch) pr.catch(function () { if (audio) { audio.onerror && audio.onerror(); } });
          batalTunggu = function () { selesai(false); };
        } catch (e) { tunggu((b.durasi || 3) * 1000).then(selesai); }
      });
    } else {
      p = tunggu((b.durasi || 3) * 1000);
    }
    return p.then(function (ok) {
      if (tk !== token) return false;
      api.tampil({ id: kode, baris: b, aktif: false });
      return ok ? tunggu(350).then(function (o) { return o && tk === token; }) : false;
    });
  }
  /* Putar beberapa baris berurutan; membatalkan antrean sebelumnya. */
  api.urutan = function (ids) {
    hentikanAudio();
    var tk = ++token;
    var p = Promise.resolve(true);
    (ids || []).forEach(function (id) {
      p = p.then(function (ok) { return ok && tk === token ? putarSatu(id, tk) : false; });
    });
    return p;
  };
  api.putar = function (id) { return api.urutan([id]); };
  api.hentikan = function () { token++; hentikanAudio(); };
  api.tunggu = function (ms) { var tk = token; return tunggu(ms).then(function (o) { return o && tk === token; }); };
  return api;
})();

/* ---------- Efek bunyi sederhana (Web Audio, tanpa file) ----------
   Dipakai untuk sinyal perhatian, bunyi timer, dan cadangan bila file efek
   bunyi belum ada. ting/klik/pop/selesai ikut sakelar "Efek bunyi" di Menu Guru;
   sinyal & tetTet (penanda fungsi untuk guru/lapangan) selalu berbunyi. */
var Efek = (function () {
  var ctx = null;
  function konteks() {
    try {
      if (!ctx) { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; ctx = new AC(); }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    } catch (e) { return null; }
  }
  function nada(frek, mulai, lama, tipe, vol) {
    var c = konteks(); if (!c) return;
    try {
      var o = c.createOscillator(), g = c.createGain();
      o.type = tipe || 'sine'; o.frequency.value = frek;
      var v = (vol || 0.3) * Store.data.pengaturan.volEfek;
      var t = c.currentTime + mulai;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, v), t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + lama);
      o.connect(g); g.connect(c.destination);
      o.start(t); o.stop(t + lama + 0.05);
    } catch (e) { /* abaikan */ }
  }
  function bolehMain() { return Store.data.pengaturan.efekBunyi !== false; }
  document.addEventListener('pointerdown', function () { if (ctx && ctx.state === 'suspended') { try { ctx.resume(); } catch (e) { /* */ } } }, true);
  return {
    ting: function () { if (!bolehMain()) return; nada(1318, 0, 0.35, 'sine', 0.35); nada(1976, 0.09, 0.45, 'sine', 0.25); },
    klik: function () { if (!bolehMain()) return; nada(660, 0, 0.08, 'triangle', 0.25); },
    pop: function () { if (!bolehMain()) return; nada(520, 0, 0.12, 'sine', 0.2); nada(780, 0.05, 0.12, 'sine', 0.15); },
    sinyal: function () { nada(523, 0, 0.35, 'sine', 0.35); nada(659, 0.5, 0.35, 'sine', 0.35); nada(784, 1.0, 0.5, 'sine', 0.35); },
    tetTet: function () { nada(880, 0, 0.22, 'square', 0.25); nada(880, 0.32, 0.22, 'square', 0.25); },
    selesai: function () { if (!bolehMain()) return; nada(784, 0, 0.2, 'sine', 0.3); nada(988, 0.18, 0.2, 'sine', 0.3); nada(1175, 0.36, 0.4, 'sine', 0.3); }
  };
})();

/* ---------- Efek bunyi dari file (audio/sfx/<nama>.mp3) ----------
   Sfx.putar('tepat' | 'coba-lagi' | 'klik' | 'letak' | 'bintang' | 'sorak', {jeda: ms})
   - Volume = volume narasi × volume efek bunyi (Menu Guru; bawaan 55%), jadi efek
     bunyi selalu lebih pelan dari suara Movira walau diputar bersamaan.
   - Sakelar Menu Guru "Efek bunyi: nyala/mati" (pengaturan.efekBunyi).
   - Baru berbunyi setelah ada interaksi pengguna (kebijakan autoplay peramban).
   - File yang belum terdaftar di data/media-tersedia.js (sfx) → bunyi Web Audio
     sederhana sebagai cadangan. Semua galat diabaikan diam-diam. */
var Sfx = (function () {
  var CADANGAN = { 'tepat': 'ting', 'coba-lagi': null, 'klik': 'pop', 'letak': 'klik', 'bintang': 'ting', 'sorak': 'selesai' };
  var sudahInteraksi = false, pramuat = {};
  function tandai() {
    if (sudahInteraksi) return;
    sudahInteraksi = true;
    // pramuat file efek bunyi agar tidak terlambat saat pertama diputar
    try {
      Object.keys(CADANGAN).forEach(function (n) {
        if (!ada(n)) return;
        var a = new Audio(); a.preload = 'auto'; a.src = berkas(n); pramuat[n] = a;
      });
    } catch (e) { /* */ }
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, tandai, true); });
  function berkas(n) { return KONFIG.folderAudio + 'sfx/sfx-' + n + '.mp3'; }
  function ada(n) { return mediaAda('sfx', 'sfx-' + n); }
  function nyala() { return Store.data.pengaturan.efekBunyi !== false; }
  function bunyikan(n, o) {
    if (!nyala() || !sudahInteraksi) return;
    try { if (window.__logSfx) window.__logSfx.push(n); } catch (e) { /* */ }
    if (!ada(n)) { var c = CADANGAN[n]; if (c && Efek[c]) Efek[c](); return; }
    try {
      var a = new Audio(berkas(n));
      var p = Store.data.pengaturan;
      a.volume = Math.max(0, Math.min(1, (p.volNarasi == null ? 1 : p.volNarasi) * (p.volEfek == null ? 0.55 : p.volEfek) * (o && o.skala || 1)));
      a.onerror = function () { /* diam */ };
      var pr = a.play();
      if (pr && pr.catch) pr.catch(function () { /* diam: autoplay/berkas */ });
    } catch (e) { /* diam */ }
  }
  return {
    putar: function (n, o) {
      if (o && o.jeda) { setTimeout(function () { bunyikan(n, o); }, o.jeda / PERCEPAT); return; }
      bunyikan(n, o);
    },
    sudahInteraksi: function () { return sudahInteraksi; }
  };
})();

/* ---------- Video (atau kotak video penanda) ---------- */
function buatVideo(wadah, o) {
  // o: {kode, fig, gambar, judul, siluet, catatan, loop, guruLangsung}
  var kotak = el('div', 'kotak-video');
  var kode = o.kode;
  var video = null, sudut = 'samping', lambat = false;
  var namaFile = function () { return sudut === 'depan' ? kode + '-depan' : kode; };
  function penanda() {
    kotak.innerHTML = '';
    kotak.appendChild(el('div', 'lapangan-lembut'));
    kotak.appendChild(el('div', 'bayang-kaki'));
    var src = o.gambar || (o.fig ? 'aset/figur/fig-' + o.fig + '.svg' : null);
    if (src) {
      var img = el('img', 'figur'); img.src = src; img.alt = ''; img.draggable = false;
      kotak.appendChild(img);
    }
    if (o.sorot) { var s = el('div', 'sorot'); kotak.appendChild(s); }
    var lab = el('div', 'label-kode');
    lab.innerHTML = '';
    lab.appendChild(document.createTextNode(o.guruLangsung ? 'GURU memperagakan langsung' : (kode || 'Klip')));
    var kecil = el('small', null, o.guruLangsung ? '(tanpa klip video)' : 'penanda · video belum ada');
    lab.appendChild(kecil);
    kotak.appendChild(lab);
    var catatan = [];
    if (o.catatan) catatan.push(o.catatan);
    if (sudut === 'depan') catatan.push('sudut: depan');
    if (lambat) catatan.push('0,5×');
    if (catatan.length) kotak.appendChild(el('div', 'label-bawah', catatan.join(' · ')));
    kotak.classList.toggle('siluet', !!o.siluet);
    kotak.classList.toggle('lambat', lambat);
    kotak.setAttribute('role', 'img');
    kotak.setAttribute('aria-label', (o.alt || 'Penanda video') + (kode ? ' (kode ' + kode + ')' : ''));
  }
  function pasang() {
    if (kode && !o.guruLangsung && mediaAda('video', namaFile())) {
      kotak.innerHTML = '';
      video = document.createElement('video');
      video.src = KONFIG.folderVideo + namaFile() + '.mp4';
      video.playsInline = true; video.muted = false; video.loop = !!o.loop; video.preload = 'auto';
      video.playbackRate = lambat ? 0.5 : 1;
      video.onerror = function () { video = null; penanda(); tambahJudul(); };
      kotak.appendChild(video);
      // klip siluet (V-11-x) sudah berupa siluet hitam di latar terang; filter brightness(0) di sini
      // akan menghitamkan seluruh bingkai, jadi hanya penanda (gambar figur) yang memakai filter.
      if (o.siluet) video.classList.add('siluet-video');
      var pr = video.play(); if (pr && pr.catch) pr.catch(function () { /* autoplay diblokir: guru tekan Ulang */ });
    } else { video = null; penanda(); }
    tambahJudul();
  }
  // Judul: label putih membulat yang tetap jelas (revisi pemilik; tidak memudar agar tidak tampak samar).
  var judulEl = null, tJudul = null;
  function tambahJudul() {
    if (!o.judul) return;
    judulEl = el('div', 'judul-video', o.judul);
    kotak.appendChild(judulEl);
  }
  pasang();
  wadah.appendChild(kotak);
  return {
    el: kotak,
    ulang: function () {
      if (video) { try { video.currentTime = 0; var pr = video.play(); if (pr && pr.catch) pr.catch(function () { /* dihentikan/diblokir: abaikan */ }); } catch (e) { /* */ } }
      else { kotak.classList.remove('ulang-anim'); void kotak.offsetWidth; kotak.classList.add('ulang-anim'); }
    },
    lambat: function (nyala) {
      lambat = nyala;
      if (video) video.playbackRate = nyala ? 0.5 : 1; else { penanda(); tambahJudul(); }
    },
    gantiSudut: function () { sudut = sudut === 'samping' ? 'depan' : 'samping'; pasang(); return sudut; },
    sorot: function (nyala) { var s = kotak.querySelector('.sorot'); if (s) s.classList.toggle('tampak', nyala); },
    hentikan: function () { clearTimeout(tJudul); if (video) { try { video.pause(); } catch (e) { /* */ } } }
  };
}
