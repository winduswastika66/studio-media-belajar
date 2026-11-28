/* Uji video animasi sementara (Playwright + Chromium).
   Jalankan dari folder aplikasi/:
     python3 -m http.server 8765 &   lalu   node uji/uji-video.js
   Memeriksa: <video> di P1-S08 (V-01) & P2-S08 (V-03) memutar, tombol Lambat & Ulang bekerja,
   klip siluet GM1 tidak dihitamkan seluruhnya, service worker menyimpan video, 0 error konsol. */
const { chromium } = require('playwright');
const path = require('path');
const DIR = __dirname;
const BASE = process.env.BASE || 'http://localhost:8765/';
const galat = [], catatan = [];
const cek = (k, p) => (k ? catatan : galat).push((k ? 'ok: ' : 'GAGAL: ') + p);
const tunggu = (ms) => new Promise((r) => setTimeout(r, ms));

async function bukaS08(page, pid) {
  await page.goto(BASE + 'index.html#beranda'); await page.waitForSelector('#ke-kelas');
  await page.click(`[data-pertemuan="${pid}"]`);
  await page.click(`[data-kelas="${pid === 'p1' ? 1 : 2}"]`);
  await page.click('#ke-kelas'); await page.waitForSelector('#k-misi');
  await page.evaluate(() => Kelas.pindah(7)); await tunggu(600);
}
async function infoVideo(page) {
  return page.evaluate(() => {
    const v = document.querySelector('#layar .kotak-video video');
    return v ? { src: v.currentSrc.split('/').pop(), t: v.currentTime, rate: v.playbackRate, paused: v.paused, w: v.videoWidth, h: v.videoHeight, filter: getComputedStyle(v).filter } : null;
  });
}
async function ujiS08(page, pid, kode, foto) {
  await bukaS08(page, pid);
  let v = await infoVideo(page);
  cek(v && v.src === kode + '.mp4', `${pid}-S08: <video> memakai ${kode}.mp4 (${v && v.src})`);
  if (!v) return;
  cek(await page.locator('#layar .kotak-video .label-kode').count() === 0, `${pid}-S08: kotak penanda tidak tampil lagi`);
  if (v.paused) { await page.locator('#layar .tbl-besar', { hasText: 'Ulang' }).click(); await tunggu(200); }
  const t1 = (await infoVideo(page)).t; await tunggu(1500); const t2 = (await infoVideo(page)).t;
  v = await infoVideo(page);
  cek(t2 > t1 + 0.8 && !v.paused, `${pid}-S08: video memutar (currentTime ${t1.toFixed(2)} → ${t2.toFixed(2)} dtk), ${v.w}×${v.h}`);
  // Lambat
  await page.locator('#layar .tbl-besar', { hasText: 'Lambat' }).click(); await tunggu(200);
  const a = (await infoVideo(page)); await tunggu(1000); const b = (await infoVideo(page));
  const laju = (b.t - a.t);
  cek(a.rate === 0.5 && laju > 0.3 && laju < 0.75, `${pid}-S08: Lambat → playbackRate ${a.rate}, maju ${laju.toFixed(2)} dtk per 1 dtk`);
  await page.locator('#layar .tbl-besar', { hasText: 'Lambat' }).click(); await tunggu(200);
  cek((await infoVideo(page)).rate === 1, `${pid}-S08: Lambat dimatikan → playbackRate 1`);
  // Ulang
  await tunggu(800);
  const sebelum = (await infoVideo(page)).t;
  await page.locator('#layar .tbl-besar', { hasText: 'Ulang' }).click(); await tunggu(150);
  const sesudah = (await infoVideo(page));
  cek(sebelum > 1 && sesudah.t < 0.6 && !sesudah.paused, `${pid}-S08: Ulang → mulai dari awal (${sebelum.toFixed(2)} → ${sesudah.t.toFixed(2)} dtk) dan tetap memutar`);
  await tunggu(pid === 'p1' ? 1900 : 1450);   // bingkai yang memperlihatkan gerak (P2: saat melayang di atas sungai)
  await page.screenshot({ path: path.join(DIR, foto) });
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') galat.push('console.error: ' + m.text()); });
  page.on('pageerror', (e) => galat.push('pageerror: ' + e.message));
  page.on('requestfailed', (r) => { if (/\.mp4/.test(r.url()) && !/ERR_ABORTED/.test(r.failure().errorText)) galat.push('gagal memuat ' + r.url() + ' ' + r.failure().errorText); });
  await page.goto(BASE + 'index.html#beranda'); await page.waitForSelector('#ke-kelas');
  await page.evaluate(() => localStorage.clear()); await page.reload(); await page.waitForSelector('#ke-kelas');

  await ujiS08(page, 'p1', 'V-01', '16-p1-s08-video-animasi.png');
  await ujiS08(page, 'p2', 'V-03', '17-p2-s08-video-animasi.png');

  // siluet Tebak Gerak (P1 layar 17): video siluet tidak boleh dihitamkan seluruhnya
  await bukaS08(page, 'p1'); await page.evaluate(() => Kelas.pindah(16)); await tunggu(1200);
  const mulai = page.locator('#layar button', { hasText: /Mulai|Butir/ }).first();
  if (await mulai.count()) { await mulai.click().catch(() => {}); await tunggu(1200); }
  const sv = await infoVideo(page);
  if (sv) {
    const terang = await page.evaluate(async () => {
      const v = document.querySelector('#layar .kotak-video video');
      await new Promise((r) => (v.readyState >= 2 ? r() : v.addEventListener('loadeddata', r, { once: true })));
      const c = document.createElement('canvas'); c.width = 64; c.height = 36;
      const g = c.getContext('2d'); g.drawImage(v, 0, 0, 64, 36);
      const d = g.getImageData(0, 0, 64, 36).data; let s = 0; for (let i = 0; i < d.length; i += 4) s += (d[i] + d[i + 1] + d[i + 2]) / 3;
      return s / (d.length / 4);
    });
    cek(/V-11-\d\.mp4/.test(sv.src) && sv.filter === 'none' && terang > 150, `GM1 siluet: ${sv.src}, filter ${sv.filter}, kecerahan rata-rata ${terang.toFixed(0)} (latar terang, figur hitam)`);
  } else catatan.push('info: video siluet belum tampil pada layar 17 (game menunggu tombol), dilewati');

  // service worker menyimpan video terdaftar
  const sw = await page.evaluate(async () => {
    if (!('serviceWorker' in navigator)) return null;
    await navigator.serviceWorker.ready; await new Promise((r) => setTimeout(r, 4000));
    const ks = await caches.keys(); const k = ks.find((x) => x.indexOf('pjok-') === 0);
    if (!k) return { ks };
    const c = await caches.open(k); const isi = (await c.keys()).map((r) => new URL(r.url).pathname.split('/').pop());
    return { k, video: isi.filter((n) => /\.mp4$/.test(n)).length, versi: KONFIG.versi };
  });
  cek(sw && sw.k === 'pjok-' + sw.versi && sw.versi === '0.1.3-prototipe' && sw.video >= 22, `service worker: cache ${sw && sw.k} berisi ${sw && sw.video} video (versi ${sw && sw.versi})`);

  await browser.close();
  console.log(catatan.join('\n'));
  console.log(galat.length ? '\n' + galat.join('\n') : '\nSemua uji video lulus, 0 error konsol.');
  process.exit(galat.length ? 1 : 0);
})();
