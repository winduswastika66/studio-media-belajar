/* Uji otomatis prototipe (Playwright + Chromium).
   Jalankan dari folder aplikasi/:
     python3 -m http.server 8765 &   lalu   node uji/uji.js
   Hasil: tangkapan layar PNG di uji/, ringkasan di konsol. */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const DIR = __dirname;
const BASE = process.env.BASE || 'http://localhost:8765/';
const Q = 'index.html?cepat=25';
const galat = [];
const catatan = [];
function cek(kondisi, pesan) { if (!kondisi) { galat.push('GAGAL: ' + pesan); } else catatan.push('ok: ' + pesan); }
function pantau(page, label) {
  page.on('console', m => { if (m.type() === 'error') galat.push(`[${label}] console.error: ${m.text()}`); });
  page.on('pageerror', e => galat.push(`[${label}] pageerror: ${e.message}`));
}
const tunggu = ms => new Promise(r => setTimeout(r, ms));

async function seret(page, dari, ke) {
  const a = await page.locator(dari).boundingBox();
  const b = await page.locator(ke).boundingBox();
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
  await page.mouse.down();
  for (let i = 1; i <= 8; i++) await page.mouse.move(a.x + a.width / 2 + (b.x + b.width / 2 - a.x - a.width / 2) * i / 8, a.y + a.height / 2 + (b.y + b.height / 2 - a.y - a.height / 2) * i / 8);
  await page.mouse.up();
}
async function bintangTotal(page, p) {
  return page.evaluate(p => Store.data.poin[p].reduce((a, b) => a + b, 0), p);
}
async function layar(page) { return page.evaluate(() => document.getElementById('v-kelas').dataset.layar + '#' + document.getElementById('v-kelas').dataset.nomor); }
async function lanjut(page) { await page.click('.bilah-guru button.utama'); await tunggu(250); }
async function ke(page, n) { // pindah ke layar n (1-based)
  await page.evaluate(n => Kelas.pindah(n - 1), n); await tunggu(400);
}
/* log audio: setiap play() pada <audio> dicatat (narasi & efek bunyi), sfx lewat window.__logSfx */
const PANTAU_AUDIO = () => {
  window.__logAudio = []; window.__logSfx = [];
  const asli = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    try { window.__logAudio.push(decodeURIComponent((this.currentSrc || this.src || '').split('/').pop())); } catch (e) { /* */ }
    return asli.apply(this, arguments);
  };
};
async function kosongkanLog(page) { await page.evaluate(() => { window.__logAudio.length = 0; window.__logSfx.length = 0; }); }
async function ambilLog(page) { return page.evaluate(() => ({ audio: window.__logAudio.slice(), sfx: window.__logSfx.slice() })); }
async function tungguLog(page, fn, ms = 8000) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) { const l = await ambilLog(page); if (fn(l)) return l; await tunggu(200); }
  return ambilLog(page);
}
async function kunciButir(page, game, i) {
  return page.evaluate(([g, i]) => { const k = Store.data.pengaturan.kelas; return SOAL[g].butir.filter(b => !b.cadangan && (!b.kelas || b.kelas.indexOf(k) >= 0))[i].kunci; }, [game, i]);
}
/* skenario 2× belum tepat: tanpa bintang, GM-UMUM-L01 diputar, sfx coba-lagi */
async function cekDibantu(page, pid, nama, aksiSalah) {
  const b0 = await bintangTotal(page, pid);
  await kosongkanLog(page);
  await aksiSalah();
  const l = await tungguLog(page, l => l.audio.includes('GM-UMUM-L01.mp3'));
  cek(await bintangTotal(page, pid) === b0, `${nama}: 2× belum tepat → jawaban ditunjukkan tanpa bintang`);
  cek(l.audio.includes('GM-UMUM-L01.mp3'), `${nama}: baris GM-UMUM-L01 diputar (${l.audio.filter(a => a.startsWith('GM') || a.startsWith('P')).join(',')})`);
  cek(l.sfx.filter(x => x === 'coba-lagi').length >= 1 && !l.sfx.includes('bintang') && !l.sfx.includes('tepat'), `${nama}: sfx coba-lagi, tanpa sfx tepat/bintang (${l.sfx.join(',')})`);
  cek(l.audio.includes('sfx-coba-lagi.mp3'), `${nama}: file sfx-coba-lagi.mp3 diputar`);
  const balon = await page.textContent('#balon');
  cek(balon.includes('Ayo kita lihat jawabannya bersama'), `${nama}: subtitle/balon GM-UMUM-L01 tampil`);
}
async function foto(page, nama) { await page.screenshot({ path: path.join(DIR, nama) }); catatan.push('foto: uji/' + nama); }

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, acceptDownloads: true });
  await ctx.addInitScript(PANTAU_AUDIO);
  const page = await ctx.newPage();
  pantau(page, 'tv');

  /* ---------- Beranda ---------- */
  await page.goto(BASE + Q + '#beranda');
  await page.waitForSelector('#ke-kelas');
  cek((await page.title()) === 'PJOK Gerak Ceria', 'judul tab dari config.js');
  await page.evaluate(() => { localStorage.clear(); });
  await page.reload(); await page.waitForSelector('#ke-kelas');
  await foto(page, '01-beranda-1920.png');

  for (const pid of ['p1', 'p2']) {
    await page.goto(BASE + Q + '#beranda'); await page.waitForSelector('#ke-kelas');
    await page.click(`[data-pertemuan="${pid}"]`);
    await page.click(`[data-kelas="${pid === 'p1' ? 1 : 2}"]`);
    await page.click('#ke-kelas');
    await page.waitForSelector('#k-misi');
    await tunggu(500);
    /* jalani 24 layar dengan tombol Lanjut */
    const urut = [];
    for (let i = 1; i <= 24; i++) {
      urut.push(await layar(page));
      await tunggu(350);
      if (i < 24) await lanjut(page);
    }
    cek(urut.length === 24 && urut[23].endsWith('#24'), `${pid}: 24 layar dijalani dengan Lanjut (${urut.map(u => u.split('#')[0]).join(',')})`);
    const nonaktif = await page.$eval('.bilah-guru button.utama', b => b.disabled);
    cek(nonaktif, `${pid}: Lanjut nonaktif di layar terakhir`);
    // Kembali
    await page.click('.bilah-guru button[title="Layar sebelumnya"]'); await tunggu(300);
    cek((await layar(page)).endsWith('#23'), `${pid}: tombol Kembali`);

    if (pid === 'p1') {
      /* aturan: sentuh ikon */
      await ke(page, 3);
      const tombolAturan = page.locator('#layar button.sentuh');
      for (let i = 0; i < 4; i++) await tombolAturan.nth(i).click();
      cek(await page.locator('#layar .sentuh.aktif').count() === 1, 'aturan: ikon membesar saat disentuh');
      await foto(page, '02-p1-s03-aturan.png');
      /* papan tim + Poin */
      await ke(page, 4);
      const b0 = await bintangTotal(page, 'p1');
      await page.locator('.papan-tim button').nth(2).click();
      cek(await bintangTotal(page, 'p1') === b0 + 1, 'papan tim: +1 bintang');
      await page.click('.bilah-guru button[title="Beri bintang tim"]');
      await kosongkanLog(page);
      await page.locator('.popup .tim-baris button').first().click();
      cek(await bintangTotal(page, 'p1') === b0 + 2, 'popup Poin: +1 bintang');
      const lp = await tungguLog(page, l => l.audio.includes('sfx-bintang.mp3'), 3000);
      cek(lp.sfx.includes('bintang') && lp.audio.includes('sfx-bintang.mp3'), 'popup Poin: sfx-bintang diputar');
      await page.click('.popup .tutup');
      /* misi: sentuh kepingan */
      await ke(page, 5);
      await page.locator('#layar button.sentuh').first().click({ force: true });   // kepingan berdenyut pelan
      /* jeda: timer */
      await ke(page, 6);
      await page.click('.bilah-guru button[title="Mulai/jeda timer"]'); await tunggu(1200);
      const t = await page.$eval('.timer .angka', e => e.textContent);
      cek(t !== '1:30', 'jeda gerak: timer berjalan (' + t + ')');
      /* video V-01 (animasi sementara) + tombol Ulang/Lambat/Sudut */
      await ke(page, 8);
      const infoV = () => page.evaluate(() => { const v = document.querySelector('#layar .kotak-video video'); return v ? { src: v.currentSrc.split('/').pop(), t: v.currentTime, paused: v.paused } : null; });
      let iv = await infoV();
      cek(iv && iv.src === 'V-01.mp4', 'S08: elemen <video> memakai V-01.mp4 (' + (iv && iv.src) + ')');
      cek(await page.locator('#layar .kotak-video .label-kode').count() === 0, 'S08: kotak penanda video tidak tampil (video ada)');
      if (iv && iv.paused) { await page.locator('#layar .tbl-besar', { hasText: 'Ulang' }).click(); await tunggu(200); }
      const vt1 = (await infoV()).t; await tunggu(1200); iv = await infoV();
      cek(iv.t > vt1 + 0.5 && !iv.paused, `S08: video memutar (currentTime ${vt1.toFixed(2)} → ${iv.t.toFixed(2)} dtk)`);
      const bSudut = page.locator('#layar .tbl-besar', { hasText: 'Sudut' });
      cek((await bSudut.textContent()).trim() === 'Sudut: samping', 'video: sudut bawaan = samping');
      await bSudut.click(); await tunggu(200);
      cek((await bSudut.textContent()).trim() === 'Sudut: depan', 'video: tombol Sudut → depan');
      await bSudut.click(); await tunggu(300);
      cek((await infoV() || {}).src === 'V-01.mp4', 'video: kembali ke sudut samping → <video> V-01.mp4 lagi');
      await page.locator('#layar .tbl-besar', { hasText: 'Lambat' }).click();
      cek(await page.evaluate(() => document.querySelector('#layar .kotak-video video').playbackRate) === 0.5, 'video: Lambat → playbackRate 0,5');
      await page.evaluate(() => { window.PERCEPAT = 1; });   // kecepatan normal agar penanda audio terlihat
      await page.locator('#layar .tbl-besar', { hasText: 'Ulang' }).click();
      await tunggu(3800);   // judul dulu memudar setelah 3 dtk; sekarang harus tetap jelas
      const jd = await page.$eval('.kotak-video .judul-video', e => { const c = getComputedStyle(e); return { op: c.opacity, bg: c.backgroundColor, warna: c.color, teks: e.textContent }; });
      cek(jd.teks === 'Berjalan' && jd.op === '1' && jd.bg === 'rgba(255, 255, 255, 0.92)' && jd.warna === 'rgb(29, 36, 51)', 'video: judul "Berjalan" label putih jelas (' + JSON.stringify(jd) + ')');
      const kotakJudul = await page.locator('.kotak-video .judul-video').boundingBox();
      const kotakVid = await page.locator('#layar .kotak-video').boundingBox();
      cek(kotakJudul.y + kotakJudul.height < kotakVid.y + kotakVid.height * 0.2, 'video: judul di pita atas kotak video');
      cek(await page.locator('#penanda-audio:not(.tersembunyi)').count() === 1, 'penanda audio tampil');
      const pa = await page.locator('#penanda-audio').boundingBox();
      const bu = await page.locator('#layar .tbl-besar').first().boundingBox();
      const tumpang = !(pa.x + pa.width <= bu.x || bu.x + bu.width <= pa.x || pa.y + pa.height <= bu.y || bu.y + bu.height <= pa.y);
      cek(!tumpang, 'penanda audio tidak menimpa tombol Ulang');
      const st = await page.locator('#subtitle').boundingBox();
      cek(pa.y >= st.y - 1 && pa.y + pa.height <= st.y + st.height + 1, 'penanda audio berada di dalam pita subtitle');
      await foto(page, '03-p1-s08-video-penanda.png');
      await page.evaluate(() => { window.PERCEPAT = 25; });
      /* kartu langkah */
      await ke(page, 9);
      await page.locator('#layar button.sentuh').nth(1).click(); await tunggu(300);
      cek(await page.locator('.chip-klip').count() === 1, 'kartu langkah: klip 3 dtk penanda');
      /* Sinyal */
      await page.click('.bilah-guru button[title="Sinyal perhatian 1 · 2 · 3"]'); await tunggu(500);
      cek(await page.locator('.overlay-sinyal').count() === 1, 'tombol Sinyal: lapisan 1·2·3');
      await page.click('text=Tutup sinyal');
      /* TB */
      await ke(page, 16); await tunggu(1500);
      const sb = await bintangTotal(page, 'p1');
      await kosongkanLog(page);
      await page.locator('[data-zona="kepala"]').first().click(); await tunggu(300);
      await page.locator('[data-zona="kaki"]').first().click(); await tunggu(500);
      cek(await bintangTotal(page, 'p1') === sb + 1, 'TB: tepat di percobaan 2 → +1 bintang');
      const ltb = await tungguLog(page, l => l.audio.includes('sfx-bintang.mp3') && l.audio.includes('P1-S16-L03.mp3'), 4000);
      cek(['klik', 'coba-lagi', 'tepat', 'bintang'].every(x => ltb.sfx.includes(x)), 'TB: sfx klik, coba-lagi, tepat, bintang (' + ltb.sfx.join(',') + ')');
      cek(ltb.audio.includes('P1-S16-L08.mp3') && ltb.audio.includes('P1-S16-L03.mp3'), 'TB: suara Movira P1-S16-L08 (hampir) & L03 (tepat) diputar');
      await foto(page, '04-p1-s16-tubuhku-bekerja.png');
      // butir 2: dua kali belum tepat
      await page.click('text=Butir ▶'); await tunggu(1500);
      const ktb = await kunciButir(page, 'TB', 1);
      const salahTb = ['kepala', 'lengan', 'kaki'].filter(z => z !== ktb);
      await cekDibantu(page, 'p1', 'TB', async () => {
        await page.locator(`[data-zona="${salahTb[0]}"]`).first().click(); await tunggu(300);
        await page.locator(`[data-zona="${salahTb[1]}"]`).first().click(); await tunggu(300);
      });
      // selesaikan game → sfx-sorak setelah baris penutup P1-S16-L09
      await page.click('text=Butir ▶'); await tunggu(800);
      await kosongkanLog(page);
      await page.click('text=Selesai ▶');
      const lso = await tungguLog(page, l => l.audio.includes('sfx-sorak.mp3'), 9000);
      cek(lso.audio.indexOf('P1-S16-L09.mp3') >= 0 && lso.audio.indexOf('sfx-sorak.mp3') > lso.audio.indexOf('P1-S16-L09.mp3'), 'TB selesai: sfx-sorak setelah baris penutup (' + lso.audio.join(',') + ')');
      /* GM1 */
      await ke(page, 17); await tunggu(1500);
      const g1 = await bintangTotal(page, 'p1');
      await page.locator('[data-pilihan="lari"]').click(); await tunggu(400);
      await page.locator('[data-pilihan="jalan"]').click(); await tunggu(600);
      cek(await bintangTotal(page, 'p1') === g1 + 1, 'GM1: pilih gambar → +1 bintang');
      await page.click('text=Butir ▶'); await tunggu(1500);
      await cekDibantu(page, 'p1', 'GM1', async () => {
        await page.locator('[data-pilihan="jalan"]').click(); await tunggu(300);
        await page.locator('[data-pilihan="jalan"]').click(); await tunggu(300);
      });
      cek(await page.locator('.sentuh.menyala').count() === 1, 'GM1: setelah 2 percobaan jawaban ditunjukkan');
      await tunggu(300);
      await foto(page, '05-p1-s17-tebak-gerak.png');
      /* GM2 */
      await ke(page, 18); await tunggu(2000);
      const g2 = await bintangTotal(page, 'p1');
      await page.locator('[data-jawab="ups"]').click(); await tunggu(600);
      cek(await bintangTotal(page, 'p1') === g2 + 1, 'GM2: tombol Ups (GM2-1) → +1 bintang');
      await foto(page, '06-p1-s18-benar-atau-ups.png');
      await page.click('text=Butir ▶'); await tunggu(2500);
      const kg2 = await kunciButir(page, 'GM2', 1);
      const sg2 = kg2 === 'benar' ? 'ups' : 'benar';
      await cekDibantu(page, 'p1', 'GM2', async () => {
        await page.locator(`[data-jawab="${sg2}"]`).click(); await tunggu(300);
        await page.locator(`[data-jawab="${sg2}"]`).click(); await tunggu(300);
      });
      /* Peta pos */
      await ke(page, 20);
      for (let i = 0; i < 5; i++) { await page.locator('#layar button.sentuh').nth(i).click(); await tunggu(150); }
      cek(await page.locator('.kartu-pos-besar').count() === 1, 'peta pos: kartu pos besar');
      await foto(page, '07-p1-s20-peta-pos.png');
      /* level, aman, penutup jempol */
      await ke(page, 21); await page.locator('#layar button.sentuh').nth(2).click();
      await ke(page, 22); await page.locator('#layar button.sentuh').nth(0).click();
      await ke(page, 23);
      await page.locator('[data-jempol="atas"]').click();
      cek(await page.evaluate(() => Store.data.jempol.p1.atas) >= 1, 'penutup: hitung jempol');
      await foto(page, '08-p1-s23-penutup-jempol.png');
    } else {
      /* JJ */
      await ke(page, 16); await tunggu(2500);
      const j0 = await bintangTotal(page, 'p2');
      await page.locator('[data-jejak="12"]').click(); await tunggu(600);
      cek(await bintangTotal(page, 'p2') === j0 + 1, 'Jejak Kakiku: sentuh jejak melompat → +1 bintang');
      await page.click('text=Butir ▶'); await tunggu(1500);
      const kjj = await kunciButir(page, 'JJ', 1);
      const sjj = kjj === '12' ? '22' : '12';
      await cekDibantu(page, 'p2', 'JJ', async () => {
        await page.locator(`[data-jejak="${sjj}"]`).click(); await tunggu(300);
        await page.locator(`[data-jejak="${sjj}"]`).click(); await tunggu(300);
      });
      /* GM4 seret */
      await ke(page, 17); await tunggu(1500);
      const g4 = await bintangTotal(page, 'p2');
      await kosongkanLog(page);
      await seret(page, '[data-token]', '[data-lepas="22"]'); await tunggu(1200);
      cek(await bintangTotal(page, 'p2') === g4, 'GM4: seret ke jejak yang belum cocok → kembali, tanpa bintang');
      await seret(page, '[data-token]', '[data-lepas="12"]'); await tunggu(600);
      cek(await bintangTotal(page, 'p2') === g4 + 1, 'GM4: seret klip ke jejak 1 → 2 → +1 bintang');
      const lg4 = await ambilLog(page);
      cek(lg4.sfx.includes('klik') && lg4.sfx.includes('letak'), 'GM4: sfx klik (mulai seret) & letak (diletakkan) (' + lg4.sfx.join(',') + ')');
      await foto(page, '09-p2-s17-pasangkan-jejak.png');
      await page.click('text=Butir ▶'); await tunggu(1500);
      const kg4 = await kunciButir(page, 'GM4', 1);
      const sg4 = kg4 === '12' ? '22' : '12';
      await cekDibantu(page, 'p2', 'GM4', async () => {
        await seret(page, '[data-token]', `[data-lepas="${sg4}"]`); await tunggu(1100);
        await seret(page, '[data-token]', `[data-lepas="${sg4}"]`); await tunggu(400);
      });
      /* GM3 seret */
      await ke(page, 18); await tunggu(1500);
      const g3 = await bintangTotal(page, 'p2');
      const kunci = await page.evaluate(() => SOAL.GM3.butir[0].kunci);
      await seret(page, `[data-kartu="${kunci[2]}"]`, '[data-lepas="0"]'); await tunggu(1100);
      for (let j = 0; j < 3; j++) { await seret(page, `[data-kartu="${kunci[j]}"]`, `[data-lepas="${j}"]`); await tunggu(300); }
      await tunggu(500);
      cek(await bintangTotal(page, 'p2') === g3 + 1, 'GM3: susun 3 kartu (setelah 1 petunjuk) → +1 bintang');
      const log = await page.evaluate(() => Store.data.log.filter(l => l.game === 'GM3').map(l => l.hasil));
      cek(log[0] === 'tepat-2', 'GM3: dicatat tepat-2 (' + log.join(',') + ')');
      await foto(page, '10-p2-s18-susun-langkah.png');
      await page.click('text=Butir ▶'); await tunggu(1500);
      const kg3 = await kunciButir(page, 'GM3', 1);
      await cekDibantu(page, 'p2', 'GM3', async () => {
        await seret(page, `[data-kartu="${kg3[2]}"]`, '[data-lepas="0"]'); await tunggu(1100);
        await seret(page, `[data-kartu="${kg3[1]}"]`, '[data-lepas="0"]'); await tunggu(400);
      });
      cek(await page.evaluate(() => Store.data.log.filter(l => l.game === 'GM3').map(l => l.hasil)[1]) === 'dibantu', 'GM3: dicatat dibantu');
      await ke(page, 8); await tunggu(800);
      await foto(page, '11-p2-s08-video-melompat.png');
    }
  }
  cek(!(await page.content()).toLowerCase().includes('salah'), 'tidak ada kata "salah" di layar aktif');

  /* ---------- tombol Beranda (Mode Kelas) + dialog ---------- */
  await page.goto(BASE + Q + '#beranda'); await page.waitForSelector('#ke-kelas');
  await page.click('[data-pertemuan="p1"]'); await page.click('#ke-kelas'); await page.waitForSelector('#k-misi');
  await ke(page, 8); await tunggu(400);
  const tb = page.locator('#v-kelas .bilah-atas .tbl-beranda');
  cek(await tb.count() === 1 && (await tb.textContent()).trim() === 'Beranda' && await tb.locator('svg').count() === 1, 'Kelas: tombol Beranda (ikon rumah + teks) ada');
  const kTb = await tb.boundingBox();
  const kNama = await page.locator('#v-kelas .bilah-atas .nama-apl').boundingBox();
  const kMisi = await page.locator('#k-misi').boundingBox();
  cek(kTb.x < 60 && kTb.y < 20 && kTb.x + kTb.width < kNama.x, `Kelas: tombol Beranda di pojok kiri atas, sebelum nama aplikasi (x=${kTb.x}, y=${kTb.y})`);
  cek(kTb.height >= 72 && kTb.width >= 190, `Kelas: target sentuh Beranda besar (${Math.round(kTb.width)}×${Math.round(kTb.height)} px di kanvas 1920)`);
  cek(kNama.width > 0 && kMisi.width > 0 && kMisi.x + kMisi.width < (await page.locator('.bilah-guru').boundingBox()).x, 'Kelas: nama aplikasi & misi tetap terlihat, tidak menimpa bilah guru');
  cek(await page.locator('.bilah-guru button[title="Keluar ke Beranda"]').count() === 0, 'Kelas: ikon ✕ lama di bilah guru sudah dihapus');
  const warnaTb = await tb.evaluate(e => { const c = getComputedStyle(e); return [c.backgroundColor, c.color]; });
  cek(warnaTb[0] === 'rgb(255, 255, 255)' && warnaTb[1] === 'rgb(29, 36, 51)', 'Kelas: Beranda putih/teks gelap (kontras ±15:1) ' + warnaTb.join(' / '));
  await tb.focus(); await page.keyboard.press('Shift+Tab'); await page.keyboard.press('Tab');
  const fokus = await tb.evaluate(e => { const c = getComputedStyle(e); return { aktif: document.activeElement === e, garis: c.outlineStyle + ' ' + c.outlineWidth + ' ' + c.outlineColor }; });
  cek(fokus.aktif && fokus.garis.startsWith('solid 5px') && fokus.garis.includes('255, 201, 40'), 'Kelas: fokus keyboard terlihat (' + fokus.garis + ')');
  // Tidak → tetap
  await tb.click(); await tunggu(200);
  const dlg = page.locator('.dialog-latar .dialog');
  cek(await dlg.count() === 1 && (await dlg.locator('h2').textContent()) === 'Keluar ke Beranda?', 'Dialog "Keluar ke Beranda?" tampil (dalam halaman, bukan confirm())');
  cek((await dlg.locator('[data-jawab="ya"]').textContent()) === 'Ya, ke Beranda' && (await dlg.locator('[data-jawab="tidak"]').textContent()) === 'Tidak', 'Dialog: tombol "Ya, ke Beranda" dan "Tidak"');
  const ukYa = await dlg.locator('[data-jawab="ya"]').boundingBox(), ukTd = await dlg.locator('[data-jawab="tidak"]').boundingBox();
  cek(ukYa.height >= 88 && ukTd.height >= 88, `Dialog: tombol besar (tinggi ${Math.round(ukYa.height)} / ${Math.round(ukTd.height)} px)`);
  cek(await page.evaluate(() => document.activeElement && document.activeElement.dataset.jawab) === 'tidak', 'Dialog: fokus awal di "Tidak" (aman)');
  await page.keyboard.press('ArrowRight'); await tunggu(200);
  cek((await layar(page)).endsWith('#8'), 'Dialog terbuka: tombol panah tidak memindah layar');
  await foto(page, '15-p1-dialog-beranda.png');
  await dlg.locator('[data-jawab="tidak"]').click(); await tunggu(300);
  cek(await page.locator('.dialog-latar').count() === 0 && (await page.evaluate(() => location.hash)) === '#kelas' && (await layar(page)).endsWith('#8'), 'Dialog: "Tidak" → tetap di Mode Kelas layar 8');
  // Escape → tetap
  await tb.click(); await tunggu(200);
  await page.keyboard.press('Escape'); await tunggu(200);
  cek(await page.locator('.dialog-latar').count() === 0 && (await page.evaluate(() => location.hash)) === '#kelas', 'Dialog: Escape = Tidak (tetap di Mode Kelas)');
  // klik di luar → tetap
  await tb.click(); await tunggu(200);
  await page.mouse.click(30, 1050); await tunggu(200);
  cek(await page.locator('.dialog-latar').count() === 0 && (await page.evaluate(() => location.hash)) === '#kelas' && (await layar(page)).endsWith('#8'), 'Dialog: klik di luar = Tidak (tetap di layar 8)');
  // Ya → Beranda
  await tb.click(); await tunggu(200);
  await page.locator('.dialog [data-jawab="ya"]').click(); await tunggu(500);
  cek((await page.evaluate(() => location.hash)) === '#beranda' && await page.locator('#ke-kelas').isVisible(), 'Dialog: "Ya, ke Beranda" → Beranda');
  cek(await page.evaluate(() => !document.querySelector('#layar .kotak-video video') || document.querySelector('#layar .kotak-video video').paused), 'Keluar: video berhenti');

  /* ---------- Menu Guru & Tentang ---------- */
  await page.goto(BASE + Q + '#tentang'); await tunggu(300);
  cek((await page.textContent('#v-tentang')).includes('Suara Movira dan narator dibuat dengan AI (ElevenLabs)'), 'Tentang: kredit AI tampil');
  cek(await page.locator('#v-tentang .kepala .tbl-beranda').count() === 1, 'Tentang: tombol Beranda (ikon rumah) di kiri atas');
  await page.goto(BASE + Q + '#guru'); await tunggu(300);
  const gTb = page.locator('#v-guru .kepala .tbl-beranda');
  const gk = await gTb.boundingBox();
  cek(gk && gk.x < 40 && gk.height >= 48 && (await gTb.textContent()).trim() === 'Beranda', 'Menu Guru: tombol Beranda kiri atas, tinggi ≥48 px');
  await page.fill('[data-tim="0"]', 'Mentari'); await page.press('[data-tim="0"]', 'Tab');
  cek(await page.evaluate(() => Store.namaTim(0)) === 'Mentari', 'Menu Guru: ganti nama tim');
  await page.fill('[data-tim="0"]', 'Matahari'); await page.press('[data-tim="0"]', 'Tab');
  await page.fill('#jumlah-siswa', '28'); await page.press('#jumlah-siswa', 'Tab');
  cek(await page.evaluate(() => Store.data.pengaturan.jumlahSiswa) === 28, 'Menu Guru: jumlah siswa');
  const [dlJson] = await Promise.all([page.waitForEvent('download'), page.click('text=Cadangan JSON (semua data)')]);
  cek(!!(await dlJson.path()), 'Menu Guru: ekspor JSON');
  await page.click('text=Reset poin P1'); await page.click('.dialog .tbl:not(.sekunder)');
  cek(await bintangTotal(page, 'p1') === 0, 'Menu Guru: reset poin P1 (dengan konfirmasi)');
  const selEfek = page.locator('label.bidang', { hasText: 'Efek bunyi' }).first().locator('select');
  await selEfek.selectOption('0');
  cek(await page.evaluate(() => Store.data.pengaturan.efekBunyi) === false, 'Menu Guru: Efek bunyi mati');
  await page.evaluate(() => { window.__logSfx.length = 0; Sfx.putar('tepat'); });
  cek((await ambilLog(page)).sfx.length === 0, 'Efek bunyi mati → tidak ada sfx');
  await selEfek.selectOption('1');
  cek(await page.evaluate(() => Store.data.pengaturan.efekBunyi) === true, 'Menu Guru: Efek bunyi nyala');
  const vol = await page.evaluate(() => Store.data.pengaturan.volEfek);
  cek(vol >= 0.5 && vol <= 0.6, 'volume efek bawaan 50–60% dari suara (' + vol + ')');
  await foto(page, '12-menu-guru-1920.png');
  await gTb.click(); await tunggu(300);
  cek(await page.locator('.dialog-latar').count() === 0 && (await page.evaluate(() => location.hash)) === '#beranda', 'Menu Guru: Beranda langsung (tanpa dialog, data sudah tersimpan)');

  /* ---------- Service worker ---------- */
  const sw = await page.evaluate(async () => { try { const r = await navigator.serviceWorker.getRegistration(); return !!r; } catch (e) { return 'err'; } });
  cek(sw === true, 'service worker terdaftar (http)');
  const man = await page.evaluate(async () => (await fetch('manifest.webmanifest')).json());
  cek(man.name === 'PJOK Gerak Ceria', 'manifest berisi nama dari config (' + man.name + ')');
  await page.evaluate(() => navigator.serviceWorker.ready); await tunggu(2500);
  const cacheInfo = await page.evaluate(async () => {
    const ks = await caches.keys(); const k = ks.find(x => x === 'pjok-' + KONFIG.versi);
    if (!k) return { ks };
    const c = await caches.open(k); const isi = (await c.keys()).map(r => r.url);
    return { k, audio: isi.filter(u => /\/audio\/[^/]+\.mp3$/.test(u)).length, sfx: isi.filter(u => /\/audio\/sfx\//.test(u)).length };
  });
  cek(cacheInfo.audio === 65 && cacheInfo.sfx === 6, 'service worker menyimpan 65 audio + 6 sfx (' + JSON.stringify(cacheInfo) + ')');

  /* ---------- Mode Lapangan (HP 390×844) ---------- */
  const hp = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, acceptDownloads: true });
  const ph = await hp.newPage(); pantau(ph, 'hp');
  await ph.goto(BASE + Q + '#lapangan'); await ph.waitForSelector('.tab-bawah');
  const lTb = await ph.locator('#v-lapangan .kepala .tbl-beranda').boundingBox();
  cek(lTb && lTb.x < 30 && lTb.y < 20 && lTb.height >= 48 && lTb.width >= 48, `Lapangan: tombol Beranda kiri atas (${Math.round(lTb.width)}×${Math.round(lTb.height)} px)`);
  await ph.click('text=P1 Jalan & Lari');
  await ph.click('.timer-rotasi .tbl >> nth=0'); await tunggu(1500);
  const sisa = await ph.textContent('.angka-besar');
  cek(sisa !== '6:00', 'lapangan: timer rotasi berjalan (' + sisa + ')');
  await ph.click('text=Putaran berikut ›');
  cek((await ph.textContent('.putaran')).includes('Putaran 2'), 'lapangan: putaran berikut (bunyi tet-tet)');
  await ph.screenshot({ path: path.join(DIR, '13-hp-lapangan-timer.png') }); catatan.push('foto: uji/13-hp-lapangan-timer.png');
  await ph.click('[data-tab="pos"]'); await tunggu(200);
  cek(await ph.locator('.daftar-pos .pos').count() === 5, 'lapangan: daftar 5 pos dengan level');
  await ph.click('[data-tab="peta"]'); await tunggu(200);
  await ph.click('[data-tab="nilai"]'); await tunggu(200);
  // S01: semua kriteria kedua percobaan → Sangat Baik
  await ph.click('[data-siswa="S01"]');
  await ph.click('text=1 Matahari');
  for (const p of [0, 1]) for (const k of [0, 1, 2]) await ph.click(`#nilai-detail button[data-p="${p}"][data-k="${k}"]`);
  cek((await ph.textContent('#predikat')).includes('Sangat Baik'), 'rubrik S01 → Sangat Baik (4)');
  // S02: K1+K2 di P1, K2+K3 di P2 → Cukup (hanya 1 kriteria konsisten)
  await ph.click('text=Siswa berikutnya ›');
  await ph.click('text=2 Daun');
  for (const [p, k] of [[0, 0], [0, 1], [1, 1], [1, 2]]) await ph.click(`#nilai-detail button[data-p="${p}"][data-k="${k}"]`);
  cek((await ph.textContent('#predikat')).includes('Cukup'), 'rubrik S02 (K1K2 / K2K3) → Cukup');
  await ph.click(`#nilai-detail button[data-p="1"][data-k="0"]`);
  cek((await ph.textContent('#predikat')).includes('Baik'), 'rubrik S02 (K1K2 / K1K2K3) → Baik');
  await ph.screenshot({ path: path.join(DIR, '14-hp-lapangan-nilai.png'), fullPage: false }); catatan.push('foto: uji/14-hp-lapangan-nilai.png');
  const [dl] = await Promise.all([ph.waitForEvent('download'), ph.click('#ekspor-csv')]);
  const csv = fs.readFileSync(await dl.path(), 'utf8').replace(/^﻿/, '');
  fs.writeFileSync(path.join(DIR, 'contoh-ekspor-nilai.csv'), csv);
  const baris = csv.trim().split('\n');
  cek(baris[0] === 'tanggal,pertemuan,kelas,kode_siswa,tim,gerak,p1_k1,p1_k2,p1_k3,p2_k1,p2_k2,p2_k3,skor_mentah,predikat,ket', 'CSV: kepala kolom sesuai dokumen rubrik');
  cek(baris.length === 3 && baris[1].includes(',S01,1 Matahari,berlari,1,1,1,1,1,1,6,4,') && baris[2].includes(',S02,2 Daun,berlari,1,1,0,1,1,1,5,3,'), 'CSV: 2 siswa tersimpan & predikat otomatis');
  // data tetap ada setelah muat ulang
  await ph.reload(); await ph.waitForSelector('.tab-bawah');
  cek(await ph.evaluate(() => Object.keys(Store.data.nilai).length) === 2, 'nilai tersimpan di perangkat setelah muat ulang');
  await ph.locator('#v-lapangan .tbl-beranda').click(); await tunggu(300);
  cek(await ph.locator('.dialog-latar').count() === 0 && (await ph.evaluate(() => location.hash)) === '#beranda', 'Lapangan: Beranda langsung (tanpa dialog, nilai sudah tersimpan)');
  await ph.screenshot({ path: path.join(DIR, '18-hp-beranda.png') }); catatan.push('foto: uji/18-hp-beranda.png');

  /* ---------- tanpa service worker: file:// dan iframe sandbox ---------- */
  const f = await ctx.newPage(); pantau(f, 'file');
  await f.goto('file://' + path.resolve(DIR, '..', 'index.html') + '#kelas'); await tunggu(800);
  await f.click('.bilah-guru button.utama'); await tunggu(300);
  cek((await f.evaluate(() => document.getElementById('v-kelas').dataset.nomor)) === '2', 'file:// tanpa service worker: Mode Kelas jalan');
  const ifr = await ctx.newPage(); pantau(ifr, 'iframe');
  await ifr.setContent(`<iframe id="f" src="${BASE}index.html#beranda" sandbox="allow-scripts" style="width:1200px;height:800px"></iframe>`);
  await tunggu(1500);
  const fr = ifr.frames().find(x => x.url().includes('index.html'));
  cek(fr && (await fr.locator('#ke-kelas').count()) === 1, 'iframe sandbox (tanpa penyimpanan & SW): Beranda tampil');

  await browser.close();
  console.log(catatan.join('\n'));
  console.log('\n' + (galat.length ? galat.join('\n') : 'SEMUA UJI LULUS · 0 error konsol'));
  process.exit(galat.length ? 1 : 0);
})().catch(e => { console.error(e); console.log(galat.join('\n')); process.exit(2); });
