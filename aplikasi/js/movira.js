/* =========================================================
   Movira (wujud B1) — ekspresi dari file SVG di aset/movira/.
   - Bila dibuka lewat http(s): SVG disisipkan (inline) sehingga mata bisa
     berkedip pelan (tiap ±5 dtk) + napas ringan.
   - Bila dibuka dari file:// : pakai <img> (napas ringan saja).
   - prefers-reduced-motion: tanpa napas/kedip.
   ========================================================= */
var Movira = (function () {
  var cache = {};
  var bisaInline = /^https?:/.test(location.protocol) && !!window.fetch && String(window.origin || location.origin) !== 'null';  // iframe sandbox: origin 'null' → pakai <img>
  var kurangiGerak = false;
  try { kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* */ }

  function berkas(nama) {
    if (nama === 'rig') return 'aset/movira/movira-rig.svg';
    if (nama === 'samping') return 'aset/movira/movira-samping.svg';
    if (nama.indexOf('pose-') === 0) return 'aset/movira/movira-' + nama + '.svg';
    return 'aset/movira/movira-ekspresi-' + nama + '.svg';
  }
  var ALT = {
    senang: 'Movira tersenyum dan melambai.', penasaran: 'Movira penasaran.', 'bingung-ramah': 'Movira bingung dengan ramah.',
    'kaget-oleng': 'Movira kaget dan oleng.', bangga: 'Movira bangga, lambang dadanya bersinar.', 'sedih-kecil': 'Movira sedikit sedih.',
    semangat: 'Movira bersemangat, lengan terangkat.', berpikir: 'Movira berpikir, tangan di dagu.', rig: 'Movira berdiri tegak.',
    samping: 'Movira tampak samping.', 'pose-ups-lengan-kaku': 'Movira berlari dengan lengan kaku (gerak ups).',
    'pose-ups-mendarat-oleng': 'Movira mendarat dengan satu kaki dan oleng (gerak ups).'
  };
  function ambil(nama) {
    if (!bisaInline) return Promise.resolve(null);
    if (cache[nama]) return Promise.resolve(cache[nama]);
    return fetch(berkas(nama)).then(function (r) { return r.ok ? r.text() : null; })
      .then(function (t) {
        if (t) { t = t.replace(/<\?xml[^>]*>/, ''); cache[nama] = t; }
        return t;
      }).catch(function () { return null; });
  }
  // Pra-muat ekspresi umum
  ['senang', 'semangat', 'penasaran', 'bingung-ramah', 'bangga'].forEach(function (n) { ambil(n); });

  /* Ekspresi dari kolom emosi naskah (bisa ditimpa per baris lewat data layar). */
  function dariEmosi(b) {
    var e = (b.emosi || '').toLowerCase(), t = (b.teks || '').toLowerCase();
    if (/^(hampir|hmm)/.test(t)) return 'bingung-ramah';
    if (/^ups/.test(t) || /malu/.test(e)) return 'bingung-ramah';
    if (/bangga|mantap/.test(e)) return 'bangga';
    if (/sedih|rindu|berharap|malu-malu/.test(e)) return 'sedih-kecil';
    if (/penasaran|bertanya|menantang/.test(e)) return 'penasaran';
    if (/semangat|energik|tegas|berirama|kagum|takjub|gembira/.test(e)) return 'semangat';
    return 'senang';
  }

  function buat(wadah) {
    var kini = null, timerKedip = null, nomor = 0;
    var div = el('div', 'movira');
    wadah.innerHTML = ''; wadah.appendChild(div);
    function kedip() {
      clearTimeout(timerKedip);
      if (kurangiGerak) return;
      timerKedip = setTimeout(function () {
        if (div.querySelector('svg')) {
          div.classList.add('kedip');
          setTimeout(function () { div.classList.remove('kedip'); }, 160);
        }
        kedip();
      }, 4200 + Math.random() * 2400);
    }
    function ekspresi(nama) {
      nama = nama || 'senang';
      if (nama === kini) return;
      kini = nama;
      var n = ++nomor;
      var img = el('img'); img.src = berkas(nama); img.alt = ALT[nama] || 'Movira'; img.draggable = false;
      div.innerHTML = ''; div.appendChild(img);
      ambil(nama).then(function (t) {
        if (!t || n !== nomor) return;
        div.innerHTML = t;
        var svg = div.querySelector('svg');
        if (svg) { svg.removeAttribute('width'); svg.removeAttribute('height'); svg.setAttribute('aria-label', ALT[nama] || 'Movira'); }
      });
    }
    ekspresi('senang');
    kedip();
    return {
      el: div,
      ekspresi: ekspresi,
      jalan: function (nyala) { div.classList.toggle('jalan', !!nyala); },
      hapus: function () { clearTimeout(timerKedip); }
    };
  }
  return { buat: buat, dariEmosi: dariEmosi, berkas: berkas, alt: function (n) { return ALT[n] || 'Movira'; } };
})();
