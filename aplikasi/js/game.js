/* =========================================================
   GAME SENTUH (isi dari data/soal.js)
   TB Tubuhku Bekerja · GM1 Tebak Gerak · GM2 Benar atau Ups!
   JJ Jejak Kakiku · GM4 Pasangkan Jejak (seret) · GM3 Susun Langkah (seret)
   Umpan balik selalu positif: tanpa bunyi/kata "salah", tanpa tanda silang.
   Bintang hanya untuk tim dan tidak pernah dikurangi.
   ========================================================= */
var Game = (function () {
  function timAktif() { return (Store.data.giliran || 0) % 5; }
  function majukanGiliran() { Store.atur(function (d) { d.giliran = ((d.giliran || 0) + 1) % 5; }); }
  function catat(ctx, game, kode, hasil, tim) {
    Store.atur(function (d) {
      d.log.push({ tanggal: tanggalHariIni(), waktu: new Date().toTimeString().slice(0, 5), pertemuan: ctx.P.id, kelas: ctx.kelas,
        game: game, butir: kode, tim: tim + 1, nama_tim: Store.namaTim(tim), hasil: hasil });
    });
  }
  function pilihButir(def, kelas, cadangan) {
    return def.butir.filter(function (b) {
      if (b.cadangan && !cadangan) return false;
      return !b.kelas || b.kelas.indexOf(kelas) >= 0;
    });
  }
  var BARIS_DIBANTU = 'GM-UMUM-L01';   // "Ayo kita lihat jawabannya bersama! Lain kali pasti bisa!"
  function teksBaris(teks) { return { siapa: 'movira', teks: teks, durasi: Math.max(3, Math.round(teks.split(' ').length / 2) + 1), emosi: 'senang' }; }
  function barisAtauTeks(id, teks) { return id ? [id] : (teks ? [teksBaris(teks)] : []); }

  /* ---------- seret-lepas dengan pointer (sentuh & tetikus) ---------- */
  function bisaSeret(elm, ctx, onLepas) {
    elm.classList.add('seret');
    elm.dataset.asalX = parseFloat(elm.style.left); elm.dataset.asalY = parseFloat(elm.style.top);
    var awal = null, sasaranKini = null;
    function sasaranDi(x, y) {
      var daftar = document.elementsFromPoint(x, y);
      for (var i = 0; i < daftar.length; i++) if (daftar[i].dataset && daftar[i].dataset.lepas != null) return daftar[i];
      return null;
    }
    elm.addEventListener('pointerdown', function (e) {
      if (elm.dataset.kunci === '1') return;
      e.preventDefault();
      try { elm.setPointerCapture(e.pointerId); } catch (er) { /* */ }
      awal = { x: e.clientX, y: e.clientY, l: parseFloat(elm.style.left), t: parseFloat(elm.style.top), s: ctx.skala() };
      Sfx.putar('klik');
      elm.classList.remove('kembali'); elm.classList.add('diseret');
    });
    elm.addEventListener('pointermove', function (e) {
      if (!awal) return;
      elm.style.left = (awal.l + (e.clientX - awal.x) / awal.s) + 'px';
      elm.style.top = (awal.t + (e.clientY - awal.y) / awal.s) + 'px';
      var s = sasaranDi(e.clientX, e.clientY);
      if (s !== sasaranKini) { if (sasaranKini) sasaranKini.classList.remove('dekat'); sasaranKini = s; if (s) s.classList.add('dekat'); }
    });
    function lepas(e) {
      if (!awal) return;
      awal = null; elm.classList.remove('diseret');
      if (sasaranKini) sasaranKini.classList.remove('dekat');
      var s = sasaranDi(e.clientX, e.clientY); sasaranKini = null;
      onLepas(s);
    }
    elm.addEventListener('pointerup', lepas);
    elm.addEventListener('pointercancel', function () { if (awal) { awal = null; elm.classList.remove('diseret'); kembalikan(elm); } });
  }
  function kecilkan(elm) { elm.style.transformOrigin = '0 0'; elm.style.transform = 'scale(.5)'; }
  function kembalikan(elm) {
    elm.classList.add('kembali');
    elm.style.left = elm.dataset.asalX + 'px'; elm.style.top = elm.dataset.asalY + 'px';
    setTimeout(function () { elm.classList.remove('kembali'); }, 900);
  }
  function tempelKe(elm, sasaran, dx, dy) {
    elm.style.left = (parseFloat(sasaran.style.left) + (dx || 0)) + 'px';
    elm.style.top = (parseFloat(sasaran.style.top) + (dy || 0)) + 'px';
    elm.dataset.kunci = '1'; elm.style.cursor = 'default';
  }

  /* ---------- panel guru (kolom kanan): giliran tim, butir, tombol ---------- */
  function buatPanel(ctx, judul, o) {
    var p = el('div', 'panel-game');
    var kode = el('div', 'kode', judul); p.appendChild(kode);
    var gil = el('button', 'giliran'); gil.type = 'button'; gil.title = 'Ganti tim yang mendapat giliran';
    p.appendChild(gil);
    var b1 = el('div', 'baris'); var lab = el('span', null, ''); var titik = el('div', 'titik');
    b1.appendChild(lab); b1.appendChild(titik); p.appendChild(b1);
    var b2 = el('div', 'baris');
    var bUlang = null, bCad = null;
    if (o.ulang) { bUlang = el('button', null, 'Ulang klip'); bUlang.type = 'button'; bUlang.onclick = o.ulang; b2.appendChild(bUlang); }
    var bLanjut = el('button', 'utama', 'Butir ▶'); bLanjut.type = 'button'; bLanjut.onclick = o.berikut; b2.appendChild(bLanjut);
    if (o.cadangan) { bCad = el('button', null, '+ Cadangan'); bCad.type = 'button'; bCad.onclick = function () { o.cadangan(); bCad.remove(); }; b2.appendChild(bCad); }
    p.appendChild(b2);
    ctx.kolom.appendChild(p);
    function gambarGiliran() {
      var t = timAktif(), info = KONFIG.tim[t];
      gil.innerHTML = '';
      gil.appendChild(gambar(info.ikon, ''));
      gil.appendChild(el('span', null, 'Tim ' + info.no + ' ' + Store.namaTim(t)));
      gil.setAttribute('aria-label', 'Giliran Tim ' + info.no + ' ' + Store.namaTim(t) + '. Sentuh untuk mengganti tim.');
    }
    gil.onclick = function () { majukanGiliran(); gambarGiliran(); if (o.gantiTim) o.gantiTim(); };
    gambarGiliran();
    return {
      el: p,
      perbarui: function (i, daftar, hasil, kodeButir) {
        kode.textContent = judul + (kodeButir ? ' · ' + kodeButir : '');
        lab.textContent = i < daftar.length ? 'Butir ' + (i + 1) + '/' + daftar.length : 'Selesai';
        titik.innerHTML = '';
        daftar.forEach(function (b, j) {
          var s = el('span', j === i ? 'kini' : (hasil[j] === 'tepat-1' ? 't1' : hasil[j] === 'tepat-2' ? 't2' : hasil[j] === 'dibantu' ? 'db' : ''));
          s.title = b.kode + (hasil[j] ? ': ' + hasil[j] : ''); titik.appendChild(s);
        });
        gambarGiliran();
        bLanjut.textContent = i >= daftar.length - 1 ? 'Selesai ▶' : 'Butir ▶';
        bLanjut.disabled = i >= daftar.length;
      },
      sorotLanjut: function (on) { bLanjut.style.boxShadow = on ? '0 0 0 6px rgba(255,201,40,.8)' : ''; },
      gambarGiliran: gambarGiliran
    };
  }

  /* ---------- mesin umum: butir, percobaan, umpan balik ---------- */
  function mesin(ctx, kodeGame, spec) {
    var def = window.SOAL[kodeGame];
    var daftar = pilihButir(def, ctx.kelas, false);
    var adaCadangan = def.butir.some(function (b) { return b.cadangan && (!b.kelas || b.kelas.indexOf(ctx.kelas) >= 0); });
    var i = -1, hasil = [], st = null;
    var area = el('div'); area.className = 'area-game'; ctx.lapis.appendChild(area);
    var atas = el('div'); atas.style.cssText = 'position:absolute;inset:0;z-index:22;pointer-events:none;'; ctx.panggung.appendChild(atas);
    ctx.bersih(function () { atas.remove(); });
    var panel = buatPanel(ctx, def.judul, {
      ulang: spec.ulang ? function () { if (st) spec.ulang(st, true); } : null,
      berikut: function () { berikut(); },
      cadangan: adaCadangan ? function () {
        daftar = daftar.concat(def.butir.filter(function (b) { return b.cadangan && (!b.kelas || b.kelas.indexOf(ctx.kelas) >= 0); }));
        panel.perbarui(i, daftar, hasil, daftar[i] && daftar[i].kode);
      } : null
    });
    function mulaiButir(n, denganIntro) {
      i = n;
      area.innerHTML = ''; atas.innerHTML = '';
      panel.sorotLanjut(false);
      if (i >= daftar.length) { selesaiSemua(); return; }
      var b = daftar[i];
      st = { butir: b, percobaan: 0, selesai: false, tim: timAktif(), area: area, atas: atas };
      panel.perbarui(i, daftar, hasil, b.kode);
      spec.render(st);
      var urut = (denganIntro ? def.intro || [] : []).concat(spec.pembuka(st));
      ctx.putar(urut).then(function (ok) { if (ok && spec.setelahTanya) spec.setelahTanya(st); });
    }
    function berikut() {
      if (st && !st.selesai) hasil[i] = hasil[i] || 'dilewati';
      if (i < daftar.length) majukanGiliran();
      mulaiButir(i + 1, false);
    }
    function selesaiSemua() {
      panel.perbarui(daftar.length, daftar, hasil, null);
      ctx.ekspresi('bangga');
      var ringkas = el('div'); ringkas.style.cssText = 'position:absolute;left:160px;top:300px;width:1200px;text-align:center;font-size:72px;font-weight:900;';
      ringkas.textContent = 'Hebat, semua tim!';
      var bb = el('div', 'bintang-baris'); bb.style.marginTop = '30px';
      for (var k = 0; k < hasil.filter(function (h) { return h === 'tepat-1' || h === 'tepat-2'; }).length; k++) bb.appendChild(gambar('aset/ikon/bintang/bintang-penuh.svg', ''));
      ringkas.appendChild(bb);
      area.appendChild(ringkas);
      if (spec.selesai) spec.selesai();
      // sorak setelah baris penutup Movira selesai (tidak menimpa suara); tanpa penutup → langsung
      if (def.penutup) ctx.putar(def.penutup).then(function (ok) { if (ok) Sfx.putar('sorak'); });
      else Sfx.putar('sorak', { jeda: 200 });
    }
    // jawaban: benar (bool). Mengatur percobaan 1 → petunjuk → percobaan 2 → ditunjukkan.
    function jawab(benar, info) {
      if (!st || st.selesai) return;
      var b = st.butir;
      if (benar) {
        st.selesai = true;
        hasil[i] = st.percobaan === 0 ? 'tepat-1' : 'tepat-2';
        Sfx.putar('tepat', { jeda: 150 });
        ctx.bintang(st.tim, 900);           // sfx-bintang menyusul setelah sfx-tepat
        catat(ctx, kodeGame, b.kode, hasil[i], st.tim);
        spec.tandaiTepat(st, info);
        ctx.ekspresi(spec.ekspresiTetap || null);
        ctx.putar(barisAtauTeks(b.tepat, b.tepatTeks)).then(function () { panel.sorotLanjut(true); });
        panel.perbarui(i, daftar, hasil, b.kode);
        return;
      }
      st.percobaan++;
      Sfx.putar('coba-lagi', { jeda: 150 });   // lembut, bukan buzzer
      if (st.percobaan === 1) {
        if (spec.tandaiBelum) spec.tandaiBelum(st, info);
        ctx.putar(spec.barisBelum(st)).then(function (ok) { if (ok && spec.setelahBelum) spec.setelahBelum(st); });
        if (spec.ulang) spec.ulang(st, false);
      } else {
        st.selesai = true;
        hasil[i] = 'dibantu';
        catat(ctx, kodeGame, b.kode, 'dibantu', st.tim);
        if (spec.tandaiBelum) spec.tandaiBelum(st, info);
        spec.tunjukkan(st);
        // 2× belum tepat: jawaban ditunjukkan tanpa bintang + baris umum yang ramah (bukan baris "tepat")
        ctx.ekspresi(spec.ekspresiTetap || 'senang');
        ctx.putar([BARIS_DIBANTU]).then(function () { if (!spec.ekspresiTetap) ctx.ekspresi(null); panel.sorotLanjut(true); });
        panel.perbarui(i, daftar, hasil, b.kode);
      }
    }
    setTimeout(function () { mulaiButir(0, true); }, 0);
    return { jawab: jawab, get st() { return st; } };
  }

  /* ---------- kotak diskusi 10 detik (visual) ---------- */
  function timerDiskusi(ctx, st, x, y) {
    var w = el('div'); letak(w, x, y, 200); w.style.position = 'absolute';
    st.area.appendChild(w);
    var t = ctx.buatTimer(w, 10, { ukuran: 170, kendali: false });
    t.mulai();
    ctx.bersih(t.hapus);
    return t;
  }

  /* =========================================================
     TB — Tubuhku Bekerja: Movira besar dengan zona sentuh
     ========================================================= */
  function TB(ctx) {
    var def = window.SOAL.TB;
    var X = 400, Y = 136, W = 700, H = 810;           // Movira (viewBox -10 20 320 370)
    var sx = W / 320, sy = H / 370;
    ctx.posisiMovira(X, Y, W, H, 'rig');
    ctx.ekspresi('rig');
    ctx.aturBalon({ left: 1120, top: 160, ekor: 'kiri', lebar: 360 });
    var m = mesin(ctx, 'TB', {
      ekspresiTetap: 'rig',
      render: function (st) {
        ctx.ekspresi('rig');
        st.zona = {};
        st.butir.pilihan.forEach(function (nama) {
          var z = def.zona[nama];
          st.zona[nama] = z.kotak.map(function (k) {
            var d = el('button'); d.type = 'button';
            letak(d, X + (k[0] + 10) * sx, Y + (k[1] - 20) * sy, k[2] * sx, k[3] * sy);
            d.style.cssText += 'position:absolute;pointer-events:auto;background:transparent;border:4px dashed rgba(29,36,51,.0);border-radius:40px;transition:background .4s, box-shadow .4s;';
            d.setAttribute('aria-label', 'Bagian tubuh: ' + z.label);
            d.dataset.zona = nama;
            d.onclick = function () { Sfx.putar('klik'); m.jawab(nama === st.butir.kunci, nama); };
            st.atas.appendChild(d);
            return d;
          });
        });
        var lab = el('div'); letak(lab, 1120, 520, 360, 300);
        lab.style.cssText += 'display:flex;flex-direction:column;gap:12px;font-size:30px;font-weight:800;color:#5b6375;';
        st.butir.pilihan.forEach(function (n) { lab.appendChild(el('div', null, '• ' + def.zona[n].label)); });
        st.area.appendChild(lab);
      },
      pembuka: function (st) { return [window.SOAL.panggilTim[st.tim], st.butir.tanya]; },
      barisBelum: function () { return [def.belum]; },
      tandaiTepat: function (st, nama) { nyalakan(st.zona[st.butir.kunci]); },
      tunjukkan: function (st) { nyalakan(st.zona[st.butir.kunci]); }
    });
    function nyalakan(zs) { zs.forEach(function (d) { d.style.background = 'rgba(255,210,77,.45)'; d.style.boxShadow = '0 0 40px 10px rgba(255,201,40,.8)'; }); }
    ctx.bersih(function () { ctx.ekspresi(null); });
  }

  /* =========================================================
     GM1 — Tebak Gerak: siluet 5 dtk → pilih gambar
     ========================================================= */
  function GM1(ctx) {
    var def = window.SOAL.GM1;
    ctx.modeMovira('pojok');
    var m = mesin(ctx, 'GM1', {
      render: function (st) {
        var b = st.butir;
        st.video = buatVideo(st.area, { kode: b.klip, fig: b.fig, siluet: true, catatan: 'siluet 5 dtk', alt: b.siluet });
        letak(st.video.el, 420, 116, 680, 382);
        st.video.el.style.borderWidth = '6px';
        st.pilihan = {};
        var n = b.pilihan.length, w = 380, jarak = 60, x0 = 60 + (1400 - (n * w + (n - 1) * jarak)) / 2;
        b.pilihan.forEach(function (g, j) {
          var info = window.SOAL.gerak[g];
          var c = el('button', 'sentuh'); c.type = 'button';
          letak(c, x0 + j * (w + jarak), 540, w, 400);
          c.appendChild(gambar('aset/figur/fig-' + info.fig + '.svg', info.alt)).style.cssText = 'width:340px;height:240px;object-fit:contain;';
          c.appendChild(el('div', 'kata', info.label)).style.fontSize = '52px';
          c.setAttribute('aria-label', info.label);
          c.dataset.pilihan = g;
          c.onclick = function () { Sfx.putar('klik'); m.jawab(g === b.kunci, g); };
          st.area.appendChild(c);
          st.pilihan[g] = c;
        });
      },
      pembuka: function (st) { return [window.SOAL.panggilTim[st.tim], def.tanya]; },
      setelahTanya: function (st) { if (!st.selesai) timerDiskusi(ctx, st, 1180, 130); },
      barisBelum: function () { return [def.belum, def.cobaLagi]; },
      ulang: function (st, manual) { st.video.lambat(!manual); st.video.ulang(); },
      tandaiBelum: function (st, g) { var c = st.pilihan[g]; if (c) { c.classList.add('goyang'); setTimeout(function () { c.classList.remove('goyang'); }, 800); } },
      tandaiTepat: function (st) { st.pilihan[st.butir.kunci].classList.add('menyala'); },
      tunjukkan: function (st) { st.pilihan[st.butir.kunci].classList.add('menyala'); }
    });
  }

  /* =========================================================
     GM2 — Benar atau Ups!: Movira memperagakan → tombol Benar / Ups
     ========================================================= */
  function GM2(ctx) {
    var def = window.SOAL.GM2;
    var lat = el('div', 'kotak-video'); letak(lat, 160, 116, 900, 480);
    lat.appendChild(el('div', 'lapangan-lembut'));
    var lab = el('div', 'label-kode'); lat.appendChild(lab);
    ctx.lapis.appendChild(lat);
    ctx.posisiMovira(450, 140, 320, 370, 'senang');
    ctx.aturBalon({ left: 1090, top: 150, ekor: 'kiri', lebar: 380 });
    var m = mesin(ctx, 'GM2', {
      render: function (st) {
        var b = st.butir;
        lab.innerHTML = ''; lab.appendChild(document.createTextNode(b.ani)); lab.appendChild(el('small', null, 'animasi V-12 · penanda'));
        ctx.ekspresi(b.pose);
        st.tombol = {};
        [['benar', 'aset/ikon/tombol/tombol-benar.svg', 'Benar'], ['ups', 'aset/ikon/tombol/tombol-ups.svg', 'Ups']].forEach(function (t, j) {
          var c = el('button', 'sentuh'); c.type = 'button';
          letak(c, 160 + j * 640, 640, 560, 280);
          c.style.padding = '20px';
          c.appendChild(gambar(t[1], '')).style.cssText = 'width:500px;height:222px;';
          c.setAttribute('aria-label', t[2]);
          c.dataset.jawab = t[0];
          c.onclick = function () { Sfx.putar('klik'); m.jawab(t[0] === b.kunci, t[0]); };
          st.area.appendChild(c);
          st.tombol[t[0]] = c;
        });
        if (b.peragaTeks) { var c2 = el('div', null, b.peragaTeks); letak(c2, 320, 540, 860, 50); c2.style.cssText += 'font-size:24px;font-weight:800;text-align:center;'; st.area.appendChild(c2); }
      },
      pembuka: function (st) {
        var b = st.butir;
        // selama peragaan, Movira memakai pose butir; sesudah itu ekspresi mengikuti naskah
        return [window.SOAL.panggilTim[st.tim]].concat(b.peraga ? [b.peraga] : []).concat([def.tanya]);
      },
      setelahTanya: function () { ctx.ekspresi(null); },
      barisBelum: function (st) { return barisAtauTeks(st.butir.belum, st.butir.belumTeks); },
      ulang: function (st) {
        ctx.ekspresi(st.butir.pose); var mv = ctx.movira(); mv.jalan(true);
        setTimeout(function () { mv.jalan(false); ctx.ekspresi(null); }, 2600 / PERCEPAT);
      },
      tandaiBelum: function (st, j) { var c = st.tombol[j]; if (c) { c.classList.add('goyang'); setTimeout(function () { c.classList.remove('goyang'); }, 800); } },
      tandaiTepat: function (st) { st.tombol[st.butir.kunci].classList.add('menyala'); },
      tunjukkan: function (st) { st.tombol[st.butir.kunci].classList.add('menyala'); },
      selesai: function () { lat.remove(); ctx.modeMovira('pojok', 'bangga'); }
    });
    // pose peragaan dipakai saat baris peraga diputar
    ctx.bersih(function () { ctx.ekspresi(null); ctx.movira().jalan(false); });
  }

  /* =========================================================
     JJ — Jejak Kakiku: kenalkan 2 kartu jejak → sentuh
     ========================================================= */
  function JJ(ctx) {
    var def = window.SOAL.JJ;
    ctx.modeMovira('pojok', 'penasaran');
    var kartu = {};
    ['12', '22'].forEach(function (k, j) {
      var c = el('button', 'sentuh'); c.type = 'button';
      letak(c, 110 + j * 680, 380, 620, 500);
      c.appendChild(gambar(def.kartu[k].gambar, def.kartu[k].alt)).style.cssText = 'width:580px;height:435px;';
      c.setAttribute('aria-label', def.kartu[k].alt);
      c.dataset.jejak = k;
      ctx.lapis.appendChild(c);
      kartu[k] = c;
    });
    var m = mesin(ctx, 'JJ', {
      render: function (st) {
        Object.keys(kartu).forEach(function (k) {
          kartu[k].classList.remove('menyala', 'aktif');
          kartu[k].onclick = function () { Sfx.putar('klik'); m.jawab(k === st.butir.kunci, k); };
        });
      },
      pembuka: function (st) { return [window.SOAL.panggilTim[st.tim], st.butir.tanya]; },
      barisBelum: function () { return [def.belum]; },
      tandaiBelum: function (st, k) { kartu[k].classList.add('goyang'); setTimeout(function () { kartu[k].classList.remove('goyang'); }, 800); },
      tandaiTepat: function (st) { kartu[st.butir.kunci].classList.add('menyala'); },
      tunjukkan: function (st) { kartu[st.butir.kunci].classList.add('menyala'); }
    });
    // pengenalan: kartu menyala bergantian saat baris L02/L03
    var kenal = {}; def.kenalkan.forEach(function (k) { kenal[k.baris] = k.kartu; });
    var hookLama = null;
    Suara.tampil = (function (asli) {
      hookLama = asli;
      return function (info) {
        asli(info);
        if (kenal[info.id]) { kartu[kenal[info.id]].classList.toggle('aktif', info.aktif); }
      };
    })(Suara.tampil);
    ctx.bersih(function () { if (hookLama) Suara.tampil = hookLama; });
  }

  /* =========================================================
     GM4 — Pasangkan Jejak: seret klip ke kartu jejak 1 → 2 / 2 → 2
     ========================================================= */
  function GM4(ctx) {
    var def = window.SOAL.GM4, jj = window.SOAL.JJ.kartu;
    ctx.modeMovira('pojok', 'penasaran');
    var sasaran = {};
    ['12', '22'].forEach(function (k, j) {
      var d = el('div', 'lepas'); d.dataset.lepas = k;
      letak(d, 150 + j * 700, 590, 500, 370);
      d.appendChild(gambar(jj[k].gambar, jj[k].alt)).style.cssText = 'width:470px;height:352px;pointer-events:none;';
      d.setAttribute('role', 'img'); d.setAttribute('aria-label', 'Tempat jejak: ' + jj[k].alt);
      ctx.lapis.appendChild(d);
      sasaran[k] = d;
    });
    var m = mesin(ctx, 'GM4', {
      render: function (st) {
        var b = st.butir;
        Object.keys(sasaran).forEach(function (k) { sasaran[k].style.borderColor = ''; });
        st.video = buatVideo(st.area, { kode: b.klip, fig: b.fig, catatan: 'klip 5 dtk', alt: b.gerak });
        letak(st.video.el, 120, 116, 560, 315); st.video.el.style.borderWidth = '6px';
        var tok = el('div', 'sentuh'); tok.setAttribute('role', 'button');
        tok.setAttribute('aria-label', 'Klip gerak ' + b.klip + ' — seret ke jejak yang cocok');
        letak(tok, 770, 140, 300, 260);
        tok.style.padding = '8px';
        var mini = el('div'); mini.style.cssText = 'position:relative;width:270px;height:170px;border-radius:20px;overflow:hidden;pointer-events:none;';
        mini.appendChild(el('div', 'lapangan-lembut'));
        mini.appendChild(gambar('aset/figur/fig-' + b.fig + '.svg', '')).style.cssText = 'position:absolute;left:10%;width:80%;height:90%;bottom:4%;object-fit:contain;';
        tok.appendChild(mini);
        var lab = el('div', null, 'seret aku'); lab.style.cssText = 'font-size:30px;font-weight:900;pointer-events:none;';
        tok.appendChild(lab);
        tok.dataset.token = b.kode;
        st.token = tok;
        st.area.appendChild(tok);
        bisaSeret(tok, ctx, function (s) {
          if (!s) { kembalikan(tok); return; }
          var k = s.dataset.lepas;
          if (k === b.kunci) { kecilkan(tok); tempelKe(tok, s, 330, 10); Sfx.putar('letak'); }
          else kembalikan(tok);
          m.jawab(k === b.kunci, k);
        });
      },
      pembuka: function (st) { return [window.SOAL.panggilTim[st.tim], def.tanya]; },
      setelahTanya: function (st) { if (!st.selesai) timerDiskusi(ctx, st, 1110, 160); },
      barisBelum: function () { return [def.belum]; },
      ulang: function (st, manual) { st.video.lambat(!manual); st.video.ulang(); },
      tandaiTepat: function (st) { sasaran[st.butir.kunci].style.borderColor = '#e0a800'; },
      tunjukkan: function (st) { kecilkan(st.token); tempelKe(st.token, sasaran[st.butir.kunci], 330, 10); sasaran[st.butir.kunci].style.borderColor = '#e0a800'; }
    });
    ctx.bersih(function () { Object.keys(sasaran).forEach(function (k) { sasaran[k].style.borderColor = ''; }); });
  }

  /* =========================================================
     GM3 — Susun Langkah: seret 3 kartu ke kotak 1, 2, 3
     ========================================================= */
  function GM3(ctx) {
    var def = window.SOAL.GM3;
    ctx.modeMovira('pojok', 'penasaran');
    var W = 360, H = 290, xs = [120, 540, 960];
    var m = mesin(ctx, 'GM3', {
      render: function (st) {
        var b = st.butir;
        st.slot = []; st.terisi = 0; st.salahLepas = 0;
        xs.forEach(function (x, j) {
          var d = el('div', 'lepas'); d.dataset.lepas = String(j);
          letak(d, x, 300, W, H);
          var n = el('div', 'nomor-slot', String(j + 1)); d.appendChild(n);
          d.setAttribute('role', 'img'); d.setAttribute('aria-label', 'Kotak nomor ' + (j + 1));
          st.area.appendChild(d); st.slot.push(d);
        });
        st.kartu = {};
        b.acak.forEach(function (kode, j) {
          var info = window.SOAL.kartu[kode];
          var c = el('div', 'sentuh'); c.setAttribute('role', 'button');
          c.setAttribute('aria-label', 'Kartu ' + info.kata + ' — seret ke kotak nomornya');
          letak(c, xs[j], 640, W, H);
          c.style.padding = '8px';
          c.appendChild(gambar('aset/figur/fig-' + kode + '.svg', info.alt)).style.cssText = 'width:330px;height:200px;object-fit:contain;pointer-events:none;';
          c.appendChild(el('div', 'kata', info.kata)).style.cssText = 'font-size:46px;pointer-events:none;';
          c.dataset.kartu = kode;
          st.area.appendChild(c);
          st.kartu[kode] = c;
          bisaSeret(c, ctx, function (s) {
            if (st.selesai) { kembalikan(c); return; }
            if (!s) { kembalikan(c); return; }
            var j2 = +s.dataset.lepas;
            if (b.kunci[j2] === kode && !s.dataset.isi) {
              tempelKe(c, s); s.dataset.isi = '1'; Sfx.putar('letak'); st.terisi++;
              c.classList.add('goyang'); setTimeout(function () { c.classList.remove('goyang'); }, 800);
              if (st.terisi === 3) { if (st.salahLepas) st.percobaan = 1; m.jawab(true); }
            } else {
              kembalikan(c);
              st.salahLepas++;
              if (st.salahLepas === 1) { Sfx.putar('coba-lagi', { jeda: 150 }); ctx.putar([def.belum]); }
              else { st.percobaan = 1; m.jawab(false); }
            }
          });
        });
      },
      pembuka: function (st) { return [window.SOAL.panggilTim[st.tim], st.butir.tanya]; },
      barisBelum: function () { return [def.belum]; },
      tandaiTepat: function (st) { st.slot.forEach(function (s) { s.style.borderColor = '#e0a800'; }); },
      tunjukkan: function (st) { tunjukkanSemua(st); }
    });
    function tunjukkanSemua(st) {
      st.butir.kunci.forEach(function (kode, j) {
        var c = st.kartu[kode];
        if (c.dataset.kunci !== '1') { c.classList.add('kembali'); tempelKe(c, st.slot[j]); st.slot[j].dataset.isi = '1'; }
      });
    }
  }

  var GAME = { TB: TB, GM1: GM1, GM2: GM2, JJ: JJ, GM4: GM4, GM3: GM3 };
  return {
    mulai: function (kode, ctx) { GAME[kode](ctx); }
  };
})();
