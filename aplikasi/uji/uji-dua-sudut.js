/* Uji "Tiru di tempat dua sudut" (Playwright + Chromium).
   Jalankan dari folder aplikasi/:
     python3 -m http.server 8765 &   lalu   node uji/uji-dua-sudut.js
   Memeriksa layar P1-S10 (V-01-5), P1-S14 (V-02-5), P2-S14 (V-04-5):
   tata letak (depan besar kiri ±70%, samping kecil di pojok kanan atas, di luar 2/3 bawah),
   sinkron (selisih currentTime < 0,1 dtk; Lambat/jeda/putar/Ulang/loop berlaku ke keduanya),
   urutan awal samping → depan (±5 dtk), tukar lewat klik, tombol T, dan Enter (video tidak mulai ulang),
   sfx-klik, reduced motion, pengaturan Menu Guru (tersimpan), fallback bila -depan tidak ada / rusak,
   P2-S10 tetap guru memperagakan langsung, cache service worker untuk video -depan, 0 error konsol.
   Bila file video/<kode>-depan.mp4 belum ada, uji MENSIMULASIKANNYA (file samping disajikan sebagai -depan)
   dan mencatatnya sebagai "simulasi". */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const DIR = __dirname;
const APP = path.join(DIR, '..');
const BASE = process.env.BASE || 'http://localhost:8765/';
const KODE = ['V-01-5', 'V-02-5', 'V-04-5'];
const galat = [], catatan = [];
const cek = (k, p) => (k ? catatan : galat).push((k ? 'ok: ' : 'GAGAL: ') + p);
const tunggu = (ms) => new Promise((r) => setTimeout(r, ms));
const LAYAR = { 'p1-10': ['p1', 10, 'V-01-5'], 'p1-14': ['p1', 14, 'V-02-5'], 'p2-14': ['p2', 14, 'V-04-5'] };

const nyata = {};
KODE.forEach((k) => { const f = path.join(APP, 'video', k + '-depan.mp4'); nyata[k] = fs.existsSync(f) && fs.statSync(f).size > 20000; });

/* opsi: daftar = 'dengan' (paksa -depan terdaftar) | 'tanpa' (sembunyikan -depan dari daftar) | 'rusak' (terdaftar tetapi isinya rusak) */
async function siapkanRute(ctx, daftar) {
  await ctx.route('**/data/media-tersedia.js', async (route) => {
    const res = await route.fetch(); let isi = await res.text();
    if (daftar === 'tanpa') isi += '\nMEDIA_TERSEDIA.video = MEDIA_TERSEDIA.video.filter(function (n) { return !/-depan$/.test(n); });';
    else isi += '\n' + JSON.stringify(KODE.map((k) => k + '-depan')) + '.forEach(function (n) { if (MEDIA_TERSEDIA.video.indexOf(n) < 0) MEDIA_TERSEDIA.video.push(n); });';
    await route.fulfill({ response: res, body: isi, headers: { ...res.headers(), 'content-type': 'application/javascript' } });
  });
  await ctx.route(/video\/V-0\d-5-depan\.mp4/, async (route) => {
    const nama = route.request().url().split('/').pop().split('?')[0];
    const k = nama.replace('-depan.mp4', '');
    if (daftar === 'rusak') return route.fulfill({ status: 200, contentType: 'video/mp4', body: Buffer.from('bukan video') });
    if (nyata[k]) return route.continue();
    const body = fs.readFileSync(path.join(APP, 'video', k + '.mp4'));   // simulasi: file samping sebagai -depan
    const range = route.request().headers()['range'];
    const m = range && /bytes=(\d*)-(\d*)/.exec(range);
    if (m) {
      const a = m[1] ? +m[1] : 0, b = m[2] ? Math.min(+m[2], body.length - 1) : body.length - 1;
      return route.fulfill({ status: 206, headers: { 'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${a}-${b}/${body.length}`, 'Content-Length': String(b - a + 1) }, body: body.subarray(a, b + 1) });
    }
    return route.fulfill({ status: 200, headers: { 'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes' }, body });
  });
}
async function konteks(browser, daftar, opsi) {
  const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, serviceWorkers: 'block', ...(opsi || {}) });
  await ctx.addInitScript(() => { window.__logSfx = []; });
  await siapkanRute(ctx, daftar);
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') galat.push(`[${daftar}] console.error: ${m.text()}`); });
  page.on('pageerror', (e) => galat.push(`[${daftar}] pageerror: ${e.message}`));
  await page.goto(BASE + 'index.html#beranda'); await page.waitForSelector('#ke-kelas');
  return { ctx, page };
}
async function buka(page, kunci, q) {
  const [pid, no] = LAYAR[kunci] || [kunci.split('-')[0], +kunci.split('-')[1]];
  await page.goto(BASE + 'index.html' + (q || '') + '#beranda'); await page.waitForSelector('#ke-kelas');
  await page.click(`[data-pertemuan="${pid}"]`);
  await page.click(`[data-kelas="${pid === 'p1' ? 1 : 2}"]`);
  await page.click('#ke-kelas'); await page.waitForSelector('#k-misi');
  await page.mouse.click(5, 1075);   // interaksi pertama (kebijakan autoplay/sfx)
  await page.evaluate((n) => Kelas.pindah(n - 1), no);
  await tunggu(150);
}
/* keadaan: posisi di kanvas 1920×1080, video aktif, waktu */
async function keadaan(page) {
  return page.evaluate(() => {
    const pg = document.getElementById('panggung').getBoundingClientRect();
    const s = parseFloat(document.getElementById('panggung').dataset.skala || '1');
    const kotak = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return { x: Math.round((r.left - pg.left) / s), y: Math.round((r.top - pg.top) / s), w: Math.round(r.width / s), h: Math.round(r.height / s) }; };
    const akar = document.querySelector('#layar .tiru-dua');
    const info = (sel) => {
      const j = document.querySelector('#layar .jendela-sudut' + sel); if (!j) return null;
      const v = j.querySelector('video');
      return { sudut: j.dataset.sudut, kotak: kotak(j), label: (j.querySelector('.label-sudut') || {}).textContent, tukar: getComputedStyle(j.querySelector('.chip-tukar') || j).display,
        src: v && v.currentSrc.split('/').pop(), t: v && v.currentTime, paused: v && v.paused, rate: v && v.playbackRate, rs: v && v.readyState, role: j.getAttribute('role'), tab: j.getAttribute('tabindex') };
    };
    const tunggal = document.querySelector('#layar .kotak-video video');
    return { ada: !!akar, jumlah: akar && akar.dataset.jumlah, besar: info('.besar'), kecil: info('.kecil'),
      tunggal: tunggal ? { src: tunggal.currentSrc.split('/').pop(), kotak: kotak(tunggal.parentNode) } : null,
      penanda: !!document.querySelector('#layar .kotak-video .label-kode') };
  });
}
async function selisih(page) {
  return page.evaluate(() => {
    const k = document.querySelector('#layar .tiru-dua')._kendali;
    const a = k.video('samping'), b = k.video('depan');
    return { d: Math.abs(a.currentTime - b.currentTime), ta: a.currentTime, tb: b.currentTime, pa: a.paused, pb: b.paused, ra: a.playbackRate, rb: b.playbackRate };
  });
}
async function cekSinkron(page, label, n, jeda) {
  let maks = 0, maju = 0, awal = null;
  for (let i = 0; i < n; i++) { const s = await selisih(page); if (awal == null) awal = s.ta; maju = s.ta - awal; maks = Math.max(maks, s.d); await tunggu(jeda); }
  cek(maks < 0.1 && maju > 0.2, `${label}: selisih currentTime maks ${maks.toFixed(3)} dtk (< 0,1) dari ${n} sampel, video maju ${maju.toFixed(2)} dtk`);
}
async function tungguSiap(page) {
  await page.waitForFunction(() => { const v = document.querySelectorAll('#layar .jendela-sudut video'); return v.length && [...v].every((x) => x.readyState >= 2 && !x.paused); }, null, { timeout: 8000 }).catch(() => {});
}

(async () => {
  const browser = await chromium.launch();
  catatan.push('info: file -depan ' + KODE.map((k) => `${k}: ${nyata[k] ? 'NYATA' : 'simulasi (file samping)'}`).join(', '));

  /* ---------- 1. P1-S10: tata letak, urutan awal, sinkron, kendali ---------- */
  let { ctx, page } = await konteks(browser, 'dengan');
  await page.evaluate(() => localStorage.clear()); await page.reload(); await page.waitForSelector('#ke-kelas');
  await buka(page, 'p1-10');
  const t0 = Date.now();
  let k = await keadaan(page);
  cek(k.ada && k.jumlah === '2', 'P1-S10: dua jendela video (depan + samping)');
  cek(k.besar && k.besar.sudut === 'samping' && k.kecil && k.kecil.sudut === 'depan', `P1-S10 awal: SAMPING besar, depan kecil (${k.besar && k.besar.sudut}/${k.kecil && k.kecil.sudut})`);
  await tungguSiap(page);
  k = await keadaan(page);
  cek(k.besar.src === 'V-01-5.mp4' && k.kecil.src === 'V-01-5-depan.mp4', `P1-S10: sumber ${k.besar.src} (besar) + ${k.kecil.src} (kecil)`);
  await tunggu(Math.max(0, 4300 - (Date.now() - t0)));
  k = await keadaan(page);
  cek(k.besar.sudut === 'samping', `P1-S10: pada ${((Date.now() - t0) / 1000).toFixed(1)} dtk masih samping besar`);
  await page.waitForFunction(() => document.querySelector('#layar .tiru-dua').dataset.besar === 'depan', null, { timeout: 4000 }).catch(() => {});
  const tSwap = (Date.now() - t0) / 1000;
  await tunggu(600);
  k = await keadaan(page);
  cek(k.besar.sudut === 'depan' && tSwap > 4.3 && tSwap < 6.2, `P1-S10: otomatis bertukar → DEPAN besar pada ±${tSwap.toFixed(1)} dtk (akhir baris P1-S10-L01 / maks 5 dtk)`);
  // tata letak
  const B = k.besar.kotak, K = k.kecil.kotak;
  cek(B.x === 60 && B.y === 116 && B.w === 1280 && B.h === 720, `tata letak: video besar di kiri ${B.x},${B.y} ${B.w}×${B.h} = ${(B.w / 1920 * 100).toFixed(0)}% lebar layar (±70%)`);
  cek(K.x + K.w <= B.x + B.w && K.x > B.x + B.w / 2 && K.y >= B.y && K.y + K.h <= 360 && K.w === 384 && K.h === 216,
    `tata letak: jendela kecil di pojok kanan atas ${K.x},${K.y} ${K.w}×${K.h}, bawah ${K.y + K.h} px ≤ 360 (di luar 2/3 bawah)`);
  cek(/Depan/.test(k.besar.label) && /Samping/.test(k.kecil.label) && k.kecil.tukar === 'flex' && k.besar.tukar === 'none',
    `label: besar "${k.besar.label}", kecil "${k.kecil.label}" + chip "⇄ Tukar" hanya di jendela kecil`);
  cek(k.kecil.role === 'button' && k.kecil.tab === '0' && k.besar.tab === null, 'jendela kecil = tombol yang bisa difokus (role=button, tabindex=0)');
  const gaya = await page.evaluate(() => { const c = getComputedStyle(document.querySelector('.jendela-sudut.kecil')); return { b: c.borderTopColor + ' ' + c.borderTopWidth, sh: c.boxShadow, tr: c.transitionDuration }; });
  cek(/255, 255, 255/.test(gaya.b) && /255, 122, 26/.test(gaya.sh) && /rgba\(29, 36, 51/.test(gaya.sh), `bingkai jendela kecil putih + cincin oranye + bayangan lembut (${gaya.b})`);
  cek(/0\.4s/.test(gaya.tr), `transisi tukar 0,4 dtk (${gaya.tr})`);
  // sinkron
  await cekSinkron(page, 'sinkron (1×)', 12, 250);
  await page.evaluate(() => document.querySelector('.tiru-dua')._kendali.lambat(true)); await tunggu(300);
  let s = await selisih(page);
  cek(s.ra === 0.5 && s.rb === 0.5, `Lambat 0,5× berlaku ke keduanya (${s.ra}/${s.rb})`);
  await cekSinkron(page, 'sinkron (0,5×)', 8, 250);
  await page.evaluate(() => document.querySelector('.tiru-dua')._kendali.lambat(false));
  await page.evaluate(() => document.querySelector('.tiru-dua')._kendali.jeda()); await tunggu(300);
  s = await selisih(page);
  cek(s.pa && s.pb && s.d < 0.1, `jeda berlaku ke keduanya (selisih ${s.d.toFixed(3)})`);
  await page.evaluate(() => document.querySelector('.tiru-dua')._kendali.putar()); await tunggu(400);
  s = await selisih(page);
  cek(!s.pa && !s.pb && s.ra === 1 && s.rb === 1, 'putar lagi: keduanya memutar pada 1×');
  await tunggu(800);
  await page.evaluate(() => document.querySelector('.tiru-dua')._kendali.ulang()); await tunggu(300);
  s = await selisih(page);
  cek(s.ta < 0.7 && s.tb < 0.7 && s.d < 0.1 && !s.pa && !s.pb, `Ulang: keduanya dari awal (${s.ta.toFixed(2)} / ${s.tb.toFixed(2)} dtk)`);
  // loop bersama
  await page.evaluate(() => { document.querySelector('.tiru-dua')._kendali.video('samping').currentTime = 19.6; }); await tunggu(1300);
  s = await selisih(page);
  cek(s.ta < 1.5 && s.tb < 1.5 && s.d < 0.1 && !s.pa && !s.pb, `loop bersama: setelah akhir klip keduanya kembali ke awal (${s.ta.toFixed(2)} / ${s.tb.toFixed(2)} dtk)`);
  await ctx.close();

  /* ---------- 2. P1-S14: tukar (klik, T, Enter), tangkapan layar 19 & 20 ---------- */
  ({ ctx, page } = await konteks(browser, 'dengan'));
  await buka(page, 'p1-14');
  await tungguSiap(page);
  await page.waitForFunction(() => document.querySelector('#layar .tiru-dua').dataset.besar === 'depan', null, { timeout: 7000 }).catch(() => {});
  await tunggu(900);
  k = await keadaan(page);
  cek(k.besar && k.besar.sudut === 'depan' && k.besar.src === 'V-02-5-depan.mp4', `P1-S14: depan besar (${k.besar && k.besar.src}), samping kecil (${k.kecil && k.kecil.src})`);
  await page.screenshot({ path: path.join(DIR, '19-p1-s14-dua-sudut.png') }); catatan.push('foto: uji/19-p1-s14-dua-sudut.png (sebelum tukar)');
  const vSebelum = await page.evaluate(() => { const k = document.querySelector('.tiru-dua')._kendali; window.__vDepan = k.video('depan'); window.__vSamping = k.video('samping'); return k.video('samping').currentTime; });
  await page.evaluate(() => { window.__logSfx.length = 0; });
  await page.click('#layar .jendela-sudut.kecil');
  await tunggu(200);
  const tengah = await keadaan(page);
  const lebarTengah = await page.evaluate(() => Math.round(document.querySelector('.jendela-sudut[data-sudut="samping"]').getBoundingClientRect().width));
  await tunggu(400);
  k = await keadaan(page);
  const vSesudah = await page.evaluate(() => { const k = document.querySelector('.tiru-dua')._kendali; return { t: k.video('samping').currentTime, sama: window.__vDepan === k.video('depan') && window.__vSamping === k.video('samping'), sfx: window.__logSfx.slice() }; });
  cek(k.besar.sudut === 'samping' && k.kecil.sudut === 'depan' && /Samping/.test(k.besar.label) && /Depan/.test(k.kecil.label), 'klik jendela kecil → SAMPING besar, depan kecil, label ikut benar');
  cek(lebarTengah > 400 && lebarTengah < 1270, `transisi halus: lebar di tengah transisi ${lebarTengah} px (antara 384 dan 1280)`);
  cek(vSesudah.sama && vSesudah.t > vSebelum && !k.besar.paused && !k.kecil.paused, `video tetap berjalan tanpa mulai ulang (${vSebelum.toFixed(2)} → ${vSesudah.t.toFixed(2)} dtk, elemen sama)`);
  cek(k.besar.kotak.w === 1280 && k.kecil.kotak.w === 384 && k.kecil.kotak.y + k.kecil.kotak.h <= 360, 'setelah tukar: ukuran/posisi besar & kecil benar');
  cek(vSesudah.sfx.includes('klik'), `sfx-klik diputar saat tukar (${vSesudah.sfx.join(',')})`);
  await cekSinkron(page, 'sinkron setelah tukar', 6, 200);
  await page.screenshot({ path: path.join(DIR, '20-p1-s14-dua-sudut-tukar.png') }); catatan.push('foto: uji/20-p1-s14-dua-sudut-tukar.png (sesudah tukar)');
  void tengah;
  // tombol T
  await page.keyboard.press('t'); await tunggu(500);
  k = await keadaan(page);
  cek(k.besar.sudut === 'depan', 'tombol T → tukar lagi (depan besar)');
  await page.keyboard.press('T'); await tunggu(500);
  cek((await keadaan(page)).besar.sudut === 'samping', 'tombol T (huruf besar) → tukar (samping besar)');
  // Enter saat jendela kecil fokus
  await page.focus('#layar .jendela-sudut.kecil'); await page.keyboard.press('Enter'); await tunggu(500);
  k = await keadaan(page);
  const fokus = await page.evaluate(() => document.activeElement && document.activeElement.classList.contains('kecil'));
  cek(k.besar.sudut === 'depan' && fokus, 'Enter pada jendela kecil yang fokus → tukar; fokus pindah ke jendela kecil yang baru');
  // efek bunyi mati → tanpa sfx
  await page.evaluate(() => { Store.atur((d) => { d.pengaturan.efekBunyi = false; }); window.__logSfx.length = 0; });
  await page.keyboard.press('t'); await tunggu(300);
  cek((await page.evaluate(() => window.__logSfx.length)) === 0, 'efek bunyi Mati → tukar tanpa sfx');
  await page.evaluate(() => { Store.atur((d) => { d.pengaturan.efekBunyi = true; }); });
  // tukar manual sebelum 5 dtk membatalkan pertukaran otomatis
  await buka(page, 'p1-14'); await tunggu(500);
  await page.click('#layar .jendela-sudut.kecil'); await tunggu(5600);
  cek((await keadaan(page)).besar.sudut === 'depan', 'guru menukar sendiri sebelum 5 dtk → alur otomatis tidak menukar balik');
  // keluar layar menghentikan video & T tidak berlaku
  await page.evaluate(() => Kelas.pindah(14)); await tunggu(300);
  await page.keyboard.press('t');
  cek(!(await page.$('#layar .tiru-dua')), 'pindah layar: komponen dua sudut dibersihkan, T tidak berpengaruh');
  // P2-S10 tetap guru memperagakan langsung
  await buka(page, 'p2-10'); await tunggu(300);
  k = await keadaan(page);
  cek(!k.ada && k.penanda && (await page.textContent('#layar .label-kode')).includes('GURU'), 'P2-S10 tidak berubah: GURU memperagakan langsung (tanpa dua sudut)');
  // P2-S14
  await buka(page, 'p2-14'); await tungguSiap(page);
  k = await keadaan(page);
  cek(k.ada && k.besar.src === 'V-04-5.mp4' && k.kecil.src === 'V-04-5-depan.mp4', `P2-S14: dua sudut (${k.besar.src} + ${k.kecil.src})`);
  await cekSinkron(page, 'P2-S14 sinkron', 6, 200);

  /* ---------- 3. Menu Guru: pengaturan tersimpan ---------- */
  await page.goto(BASE + 'index.html#guru'); await page.waitForSelector('#v-guru select');
  const sel = page.locator('#v-guru label.bidang', { hasText: 'Tampilan tiru di tempat' }).locator('select');
  cek(await sel.count() === 1 && (await sel.inputValue()) === 'dua', 'Menu Guru: pilihan "Tampilan tiru di tempat", bawaan Depan + samping');
  const opsi = await sel.locator('option').allTextContents();
  cek(opsi.join('|') === 'Depan + samping (bawaan)|Depan saja|Samping saja', 'Menu Guru: opsi ' + opsi.join(' / '));
  await sel.selectOption('depan'); await tunggu(200);
  await page.reload(); await page.waitForSelector('#ke-kelas, #v-guru select');
  cek((await page.evaluate(() => Store.data.pengaturan.tiruSudut)) === 'depan', 'pengaturan "Depan saja" tersimpan setelah muat ulang');
  await buka(page, 'p1-14'); await tungguSiap(page); await tunggu(5600);
  k = await keadaan(page);
  cek(k.ada && k.jumlah === '1' && k.besar.sudut === 'depan' && !k.kecil && k.besar.src === 'V-02-5-depan.mp4', `"Depan saja": satu video depan besar (${k.besar && k.besar.src}), tanpa jendela kecil, tanpa tukar otomatis`);
  await page.keyboard.press('t'); await tunggu(300);
  cek((await keadaan(page)).besar.sudut === 'depan', '"Depan saja": T tidak menukar');
  await page.evaluate(() => Store.atur((d) => { d.pengaturan.tiruSudut = 'samping'; }));
  await buka(page, 'p1-14'); await tunggu(600);
  k = await keadaan(page);
  cek(!k.ada && k.tunggal && k.tunggal.src === 'V-02-5.mp4' && k.tunggal.kotak.w === 1280, `"Samping saja": satu video samping seperti semula (${k.tunggal && k.tunggal.src})`);
  await page.evaluate(() => Store.atur((d) => { d.pengaturan.tiruSudut = 'dua'; }));
  await ctx.close();

  /* ---------- 4. Fallback: -depan tidak terdaftar / file rusak ---------- */
  ({ ctx, page } = await konteks(browser, 'tanpa'));
  for (const kunci of ['p1-10', 'p1-14', 'p2-14']) {
    await buka(page, kunci); await tunggu(500);
    k = await keadaan(page);
    cek(!k.ada && k.tunggal && k.tunggal.src === LAYAR[kunci][2] + '.mp4' && !k.penanda, `fallback ${kunci}: -depan tidak ada → satu video ${k.tunggal && k.tunggal.src} seperti sekarang`);
  }
  await page.keyboard.press('t'); await tunggu(200);
  cek(!(await page.$('#layar .tiru-dua')), 'fallback: tombol T tidak berbuat apa-apa');
  await ctx.close();
  ({ ctx, page } = await konteks(browser, 'rusak'));
  await buka(page, 'p1-14'); await tunggu(1500);
  k = await keadaan(page);
  cek(k.ada && k.jumlah === '1' && k.besar.sudut === 'samping' && !k.kecil && k.besar.src === 'V-02-5.mp4', 'fallback: file -depan rusak → otomatis satu video samping, tanpa error');
  await page.keyboard.press('t'); await tunggu(5000);
  cek((await keadaan(page)).besar.sudut === 'samping', 'fallback rusak: T dan alur otomatis tidak menimbulkan galat');
  await ctx.close();

  /* ---------- 5. prefers-reduced-motion → tanpa animasi ---------- */
  ({ ctx, page } = await konteks(browser, 'dengan', { reducedMotion: 'reduce' }));
  await buka(page, 'p1-14'); await tunggu(400);
  const tr = await page.evaluate(() => getComputedStyle(document.querySelector('.jendela-sudut')).transitionDuration);
  await page.click('#layar .jendela-sudut.kecil'); await tunggu(30);
  const lebarLangsung = await page.evaluate(() => Math.round(document.querySelector('.jendela-sudut[data-sudut="depan"]').getBoundingClientRect().width));
  cek(/^0s/.test(tr) && lebarLangsung === 1280, `reduced motion: transisi ${tr}, tukar langsung (lebar ${lebarLangsung} px seketika)`);
  await ctx.close();

  /* ---------- 6. Service worker menyimpan video -depan yang terdaftar ---------- */
  const ctxSw = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const pSw = await ctxSw.newPage();
  pSw.on('console', (m) => { if (m.type() === 'error') galat.push('[sw] console.error: ' + m.text()); });
  await pSw.goto(BASE + 'index.html#beranda'); await pSw.waitForSelector('#ke-kelas');
  const sw = await pSw.evaluate(async () => {
    await navigator.serviceWorker.ready; await new Promise((r) => setTimeout(r, 4000));
    const c = await caches.open('pjok-' + KONFIG.versi);
    const isi = (await c.keys()).map((r) => new URL(r.url).pathname.split('/').pop());
    const terdaftar = MEDIA_TERSEDIA.video.filter((n) => /-depan$/.test(n));
    return { versi: KONFIG.versi, terdaftar, tersimpan: terdaftar.filter((n) => isi.includes(n + '.mp4')) };
  });
  cek(sw.versi === '0.1.4-prototipe', 'versi config.js ' + sw.versi);
  cek(sw.tersimpan.length === sw.terdaftar.length, `service worker menyimpan video -depan terdaftar: ${sw.tersimpan.join(', ') || '(belum ada yang terdaftar)'}`);
  await ctxSw.close();

  await browser.close();
  console.log(catatan.join('\n'));
  console.log(galat.length ? '\n' + galat.join('\n') : '\nSemua uji dua sudut lulus, 0 error konsol.');
  process.exit(galat.length ? 1 : 0);
})();
