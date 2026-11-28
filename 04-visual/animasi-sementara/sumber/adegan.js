/* Daftar klip animasi sementara (pengganti kotak video penanda sampai rekaman guru siap).
   Isi gerak mengikuti 05-video-audio/2026-11-27_shot-list-rekaman-guru-p1-p2_v1.md,
   kartu pos (04-visual/aset-final/kartu-pos, denah) dan bank soal GM1/GM4 (03-materi). */
"use strict";
const { Anim, diTempat, standPose } = require("./gerak");
const { dims } = require("./rig");
const B = require("./latar");
const LIB = require(require("path").join(__dirname, "../../aset-final/sumber/lib.js"));

// skala "besar": figur utuh ±66% tinggi bingkai; 1 m ≈ 288 px; kamera ±5 m setinggi pinggang
const HB = 485, GB = 650, PXM_B = (HB * 0.98) / 1.65, FB = PXM_B * 5;
// skala "lebar" (klip level/pos): figur ±45%; 1 m ≈ 196 px; kamera ±7 m
const HM = 330, GM = 625, PXM_M = (HM * 0.98) / 1.65, FM = PXM_M * 7;

const steps = (n, len, dur) => Array.from({ length: n }, () => ({ len, dur }));
const smooth = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));

/* adegan bersegmen: tiap segmen = satu Anim dengan jam sendiri (mis. lintasan ke-2 masuk lagi dari kiri) */
function seg(list) {
  return (t) => {
    let s = list[0];
    for (const x of list) if (t >= x.t0) s = x;
    const tt = s.warp ? s.warp(t - s.t0) : t - s.t0;
    return { p: s.anim.pose(tt), D: s.anim.D, G: s.anim.G };
  };
}
/* jalan / lari melintas dari luar kiri sampai keluar kanan */
function melintas(mode, H, G, len, dur, startX, endX) {
  const a = new Anim(H, G, startX);
  a.feet.R = startX; a.feet.L = startX - len;
  const n = Math.ceil((endX - startX) / len);
  // satu titik hip awal agar trek tidak kosong
  a.hip(-5, startX - len / 2, a.sY);
  a.gait(mode, steps(n, len, dur), { moving: true, first: "L", end: "go" });
  return a;
}

const S = [];
function klip(o) { S.push(o); return o; }

/* ================= 1. Video utama ================= */
// V-01 Berjalan lurus melintas — 2 lintasan × ±4 siklus langkah
klip({
  kode: "V-01", dur: 11, gerak: "Berjalan lurus melintas (2 lintasan, ±4 siklus langkah per lintasan)",
  pose: seg([
    { t0: 0, anim: melintas("walk", HB, GB, 0.4 * HB, 0.58, -150, 1550) },
    { t0: 5.1, anim: melintas("walk", HB, GB, 0.4 * HB, 0.58, -170, 1550) },
  ]),
});
// V-02 Berlari — 3 lintasan lari sedang
klip({
  kode: "V-02", dur: 9, gerak: "Berlari lurus melintas (3 lintasan, lari sedang)",
  pose: seg([0, 3, 6].map((t0) => ({ t0, anim: melintas("run", HB, GB, 0.55 * HB, 0.36, -300, 1650) }))),
});

/* melompat melewati sungai (tolakan kaki berpita, mendarat dua kaki) */
function animLompat(H, G, xTolak, xDarat, o) {
  o = o || {};
  const len = (o.len || 0.42) * H, dur = o.dur || 0.42, n = o.n || 3;
  const a = new Anim(H, G, 0);
  let info;
  if (o.dariBerdiri) {
    const ls = o.lens.map((k) => k * H), tot = ls.reduce((p, q) => p + q, 0);
    a.feet.L = a.feet.R = xTolak - tot;
    a.stand(o.berdiri || 0.5);
    info = a.gait(o.run ? "run" : "walk", ls.map((l, i) => ({ len: l, dur: o.durs[i] })), { first: "L", end: "none" });
  } else {
    a.feet.R = xTolak - n * len; a.feet.L = a.feet.R - len;
    a.hip(-5, a.feet.R - len / 2, a.sY);
    info = a.gait(o.run ? "run" : "walk", steps(n, len, dur), { moving: true, first: "L", end: "none", lean: o.run ? 10 : 5, amp: 32 });
  }
  a.lompat(info, xDarat, { hold: o.hold, flight: o.flight, peak: o.peak, stance: o.stance });
  if (o.keluar) a.gait("walk", steps(8, 0.4 * H, 0.58), { first: "L", end: "go" });
  else a.stand(6);
  return a;
}
// sungai V-03: lebar ±45 cm
const lebarB = 0.45 * PXM_B, RX = 640;
const tolakB = RX - lebarB / 2 - 0.25 * PXM_B - dims(HB).tf; // ujung kaki ±25 cm sebelum tali
const daratB = RX + lebarB / 2 + 0.35 * PXM_B + dims(HB).hb; // tumit ±25 cm sesudah tali
const camB = B.kamera(GB, FB), camM = B.kamera(GM, FM);
const scB = 1, scM = HM / HB;
klip({
  kode: "V-03", dur: 12, gerak: "Melompat melewati sungai 2 tali: tolakan satu kaki (berpita), mendarat dua kaki lutut menekuk (2 kali)",
  back: () => B.sungai(camB, RX - lebarB / 2, RX + lebarB / 2, scB),
  pose: seg([
    { t0: 0, anim: animLompat(HB, GB, tolakB, daratB, { hold: 1.0, keluar: true }) },
    { t0: 6.0, anim: animLompat(HB, GB, tolakB, daratB, { hold: 1.4 }) },
  ]),
});
// V-04 meloncat ke dalam simpai: 3 simpai berderet
const R_SIMPAI = 0.33 * PXM_B, PUSAT = [500, 720, 940];
function animLoncat(H, G, x0, jarakList, o) {
  o = o || {};
  const a = new Anim(H, G, x0);
  a.feet.R = x0 + a.off;
  a.stand(o.awal || 0.5);
  for (const d of jarakList) { a.loncat(d, { hold: o.hold || 0.8 }); a.stand(o.jeda || 0.25); }
  a.stand(6);
  return a;
}
const telapakTengah = (H) => (dims(H).tf - dims(H).hb) / 2; // pusat sepatu relatif pergelangan
klip({
  kode: "V-04", dur: 11, gerak: "Meloncat ke dalam simpai 3 kali: siap–ayun lengan & tolakan dua kaki–mendarat dua kaki lutut menekuk",
  back: () => PUSAT.map((c) => B.simpai(camB, c, R_SIMPAI, scB, "belakang")).join(""),
  front: () => PUSAT.map((c) => B.simpai(camB, c, R_SIMPAI, scB, "depan")).join(""),
  pose: seg([{ t0: 0, anim: animLoncat(HB, GB, PUSAT[0] - telapakTengah(HB) - 220, [220, 220, 220], { awal: 0.6 }) }]),
});

/* ================= 2. Tiru di tempat (loop 20 dtk) ================= */
const XT = 600;
klip({ kode: "V-01-5", dur: 20, loop: true, gerak: "Jalan di tempat, ±2 langkah/dtk, lengan berayun berlawanan (loop)",
  pose: (() => { const fn = diTempat("jalan", HB, GB, XT, { T: 1.0 }); const D = dims(HB); return (t) => ({ p: fn(t), D, G: GB }); })() });
klip({ kode: "V-02-5", dur: 20, loop: true, gerak: "Lari di tempat (lengan menekuk, lutut naik) lalu diam \"patung\" 3 dtk (detik 15–18)",
  pose: (() => {
    const fn = diTempat("lari", HB, GB, XT, { T: 2 / 3 }); const D = dims(HB);
    return (t) => {
      const amp = 1 - smooth((t - 14.4) / 0.6) + smooth((t - 18.0) / 0.6);
      return { p: fn(t, Math.min(1, Math.max(0, amp))), D, G: GB };
    };
  })() });
klip({ kode: "V-04-5", dur: 20, loop: true, gerak: "Loncat kecil di tempat (rendah ±6 cm), lutut menekuk sebelum & sesudah, mendarat lembut dua kaki (loop)",
  pose: (() => { const fn = diTempat("loncat", HB, GB, XT, { T: 1.0 }); const D = dims(HB); return (t) => ({ p: fn(t), D, G: GB }); })() });

/* ================= 3. Pasangkan Jejak (5 dtk) ================= */
klip({ kode: "V-03-1", dur: 5, gerak: "Melompati sungai 2 tali: tolakan satu kaki → mendarat dua kaki",
  back: () => B.sungai(camB, RX - lebarB / 2, RX + lebarB / 2, scB),
  pose: seg([{ t0: 0, anim: animLompat(HB, GB, tolakB, daratB, { hold: 1.5 }) }]) });
klip({ kode: "V-04-1", dur: 5, gerak: "Meloncat ke dalam simpai: tolakan dua kaki → mendarat dua kaki",
  back: () => B.simpai(camB, 700, R_SIMPAI, scB, "belakang"), front: () => B.simpai(camB, 700, R_SIMPAI, scB, "depan"),
  pose: seg([{ t0: 0, anim: animLoncat(HB, GB, 700 - telapakTengah(HB) - 230, [230], { awal: 0.5, hold: 1.3 }) }]) });
const tolak4 = 560, darat4 = tolak4 + dims(HB).tf + 1.15 * PXM_B;
klip({ kode: "V-03-4", dur: 5, gerak: "Lompat ke depan dengan awalan lari kecil: tolakan satu kaki tanpa berhenti → mendarat dua kaki",
  back: () => B.garisKapur(camB, tolak4 + dims(HB).tf + 14, scB, -190, 420),
  pose: seg([{ t0: 0, anim: animLompat(HB, GB, tolak4, darat4, { run: true, n: 3, len: 0.5, dur: 0.36, stance: 0.2, flight: 0.44, peak: 0.11, hold: 1.5 }) }]) });
// loncat katak (kartu pos P2 pos 3, ★ = 3 loncatan, tanda daun tiap ±50 cm)
const K0 = 330, KJ = 0.5 * PXM_M;
klip({ kode: "V-10-P2-3", dur: 5.5, gerak: "Loncat katak di garis: jongkok, tangan menyentuh lantai → tolakan dua kaki → mendarat jongkok (3 kali)",
  back: () => B.garisPanjang(camM, K0 - 120, K0 + 7 * KJ + 80, scM) + Array.from({ length: 7 }, (_, i) => B.daun(camM, K0 + telapakTengah(HM) + i * KJ, scM)).join(""),
  pose: seg([{ t0: 0, anim: (() => { const a = new Anim(HM, GM, K0); a.stand(0.4); a.katak(3, KJ, { jeda: 0.4, berdiri: true }); a.stand(6); return a; })() }]) });

/* ================= 4. Siluet Tebak Gerak (5 dtk) ================= */
function freezeWarp(tf, lama) { return (t) => (t < tf ? t : t < tf + lama ? tf : t - lama); }
// GM1-2: cari saat kedua kaki melayang dekat tengah layar
function cariMelayang(a, xmin, xmax) {
  let best = 1.2, bh = -1;
  for (let t = 0; t < 4; t += 1 / 30) {
    const p = a.pose(t);
    if (p.hipX < xmin || p.hipX > xmax) continue;
    const { solve } = require("./rig");
    const J = solve(p, a.D, a.G);
    const low = Math.max(J.legs.L.heel[1], J.legs.L.toe[1], J.legs.R.heel[1], J.legs.R.toe[1]) + a.D.sh;
    if (a.G - low > bh) { bh = a.G - low; best = t; }
  }
  return best;
}
const run2 = melintas("run", HB, GB, 0.55 * HB, 0.36, -300, 1650);
const tf2 = cariMelayang(run2, 560, 760);
klip({ kode: "V-11-1", dur: 5, sil: true, gerak: "Siluet berjalan biasa, tampak samping (satu kaki selalu menapak)",
  pose: seg([{ t0: 0, anim: melintas("walk", HB, GB, 0.4 * HB, 0.58, -60, 1600) }]) });
klip({ kode: "V-11-2", dur: 5, sil: true, gerak: "Siluet berlari; berhenti sejenak (1,2 dtk) saat kedua kaki melayang",
  pose: seg([{ t0: 0, anim: run2, warp: freezeWarp(tf2, 1.2) }, { t0: 4.0, anim: melintas("run", HB, GB, 0.55 * HB, 0.36, -300, 1650) }]) });
klip({ kode: "V-11-3", dur: 5, sil: true, gerak: "Siluet berlari cepat, lengan menekuk berayun jelas",
  pose: seg([0, 1.75, 3.5].map((t0) => ({ t0, anim: melintas("run", HB, GB, 0.68 * HB, 0.3, -300, 1700) }))) });
klip({ kode: "V-11-4", dur: 5, sil: true, gerak: "Siluet berjalan pelan dan tegak",
  pose: seg([{ t0: 0, anim: (() => { const a = melintas("walk", HB, GB, 0.33 * HB, 0.75, 80, 1700); return a; })() }]) });
klip({ kode: "V-11-5", dur: 5, sil: true, gerak: "Siluet berjalan cepat (langkah cepat, tanpa fase melayang)",
  pose: seg([{ t0: 0, anim: melintas("walk", HB, GB, 0.44 * HB, 0.42, -200, 1600) }, { t0: 3.55, anim: melintas("walk", HB, GB, 0.44 * HB, 0.42, -260, 1600) }]) });

/* ================= 5. Pilih level ================= */
// P1 Pos 3 Lari Kilat: lintasan diagonal menjauh agar 10–15 m muat di layar (seperti kamera lebar)
const PL = { x0: 170, cos: 0.56, sin: 0.83, G: 655, F: PXM_M * 7 };
const camL = B.kamera(PL.G, PL.F);
const jalur = (u) => camL(PL.x0 + u * PL.cos, u * PL.sin); // u = jarak di lintasan (px skala lokal)
function rencanaLari(target, H) {
  const acc = [0.32, 0.42, 0.52, 0.6, 0.66].map((k) => k * H), dec = [0.55, 0.42].map((k) => k * H);
  const accD = [0.36, 0.34, 0.33, 0.32, 0.31], decD = [0.32, 0.34];
  const cruise = 0.7 * H;
  let sum = acc.reduce((a, b) => a + b, 0) + dec.reduce((a, b) => a + b, 0);
  const n = Math.max(0, Math.round((target - sum) / cruise));
  const mid = Array.from({ length: n }, () => ({ len: (target - sum) / Math.max(1, n), dur: 0.3 }));
  return acc.map((l, i) => ({ len: l, dur: accD[i] })).concat(mid, dec.map((l, i) => ({ len: l, dur: decD[i] })));
}
const M10 = 10 * PXM_M, M15 = 15 * PXM_M;
function animLevelLari(jarak, ambil) {
  const H = HM, a = new Anim(H, GM, 0);
  a.stand(0.5);
  a.gait("run", rencanaLari(jarak + 0.35 * PXM_M, H), { first: "L", end: "stand" });
  if (ambil) {
    const x = a.feet.L, t = a.t, sY = a.sY, G = GM;
    // melambat → menekuk lutut mengambil kantong biji (badan tidak membungkuk sambil berlari)
    a.hip(t + 0.45, x - 0.08 * H, sY + 0.2 * H); a.lean(t + 0.45, 38);
    a.arm("L", t + 0.45, 30, 25, 1, x + 0.2 * H, G - 0.04 * H); a.arm("R", t + 0.45, 30, 30);
    a.tr.bag.add(t + 0.5, "tangan");
    a.hip(t + 0.75, x - 0.08 * H, sY + 0.2 * H); a.lean(t + 0.75, 38); a.arm("L", t + 0.75, 30, 25, 1, x + 0.2 * H, G - 0.04 * H);
    a.hip(t + 1.25, x, sY); a.lean(t + 1.25, 0); a.arm("L", t + 1.25, 10, 60, 0, x + 0.2 * H, G - 0.04 * H); a.rest(t + 1.25);
    a.leg("L", t + 1.25, a.flat(x)); a.leg("R", t + 1.25, a.flat(x));
    // berbalik badan
    a.tr.sx.add(t + 1.3, 1); a.tr.sx.add(t + 1.48, 0.02); a.tr.dir.add(t + 1.49, -1); a.tr.sx.add(t + 1.5, 0.02); a.tr.sx.add(t + 1.68, 1);
    a.dir = -1; a.t = t + 1.7;
    a.stand(0.15, { keepArms: false });
    a.gait("run", rencanaLari(jarak + 0.35 * PXM_M - 0.2 * PXM_M, H), { first: "R", end: "stand" });
  }
  a.stand(8);
  return a;
}
function belakangLari(jarak, ambil) {
  return (t, pose) => {
    let s = "";
    // garis start & finis (kapur) melintang lintasan
    const garis = (u) => { const c = jalur(u); return `<ellipse cx="${c[0].toFixed(1)}" cy="${(c[1] + 1).toFixed(1)}" rx="${(70 * c[2]).toFixed(1)}" ry="${(5 * c[2]).toFixed(1)}" fill="#ffffff" opacity=".85"/>`; };
    s += garis(-0.1 * PXM_M) + garis(jarak);
    // kun di kiri-kanan garis start & finis
    for (const u of [-0.1 * PXM_M, jarak]) { const c = jalur(u); s += LIB.bottle(c[0] + 92 * c[2], c[1] - 6 * c[2], 70 * c[2]); }
    if (ambil && !(pose && pose.p.bag === "tangan")) { const c = jalur(jarak + 0.75 * PXM_M); s += B.kantong([c[0], c[1] - 6 * c[2]], 46 * c[2]); }
    return s;
  };
}
function depanLari(jarak) {
  return () => { let s = ""; for (const u of [-0.1 * PXM_M, jarak]) { const c = jalur(u); s += LIB.bottle(c[0] - 92 * c[2], c[1] + 6 * c[2], 70 * c[2]); } return s; };
}
for (const [kode, jarak, ambil, dur, ket] of [["V-10-P1-3-1", M10, false, 6, "Lari Kilat ★: lari 10 m"], ["V-10-P1-3-2", M15, false, 7, "Lari Kilat ★★: lari 15 m"], ["V-10-P1-3-3", M15, true, 13, "Lari Kilat ★★★: lari 15 m, ambil kantong biji (melambat & menekuk lutut), lari kembali"]]) {
  klip({ kode, dur, gerak: ket, diag: { jalur, G: GM }, back: belakangLari(jarak, ambil), front: depanLari(jarak),
    pose: seg([{ t0: 0, anim: animLevelLari(jarak, ambil) }]) });
}
// P2 Pos 1 Lompat Sungai: lebar 30 / 45 / 60 cm
for (const [kode, cm, ket] of [["V-10-P2-1-1", 30, "Lompat Sungai ★: lebar 30 cm"], ["V-10-P2-1-2", 45, "Lompat Sungai ★★: lebar 45 cm"], ["V-10-P2-1-3", 60, "Lompat Sungai ★★★: lebar 60 cm"]]) {
  const w = (cm / 100) * PXM_M, rx = 700;
  const tol = rx - w / 2 - 0.25 * PXM_M - dims(HM).tf, dar = rx + w / 2 + 0.35 * PXM_M + dims(HM).hb;
  klip({ kode, dur: 5.5, gerak: ket + " — awalan 3 langkah, tolakan satu kaki, mendarat dua kaki",
    back: () => B.sungai(camM, rx - w / 2, rx + w / 2, scM),
    pose: seg([{ t0: 0, anim: animLompat(HM, GM, tol, dar, { dariBerdiri: true, lens: [0.3, 0.4, 0.44], durs: [0.5, 0.44, 0.42], berdiri: 0.6, hold: 1.4, peak: 0.08 + cm / 1000, flight: 0.36 + cm / 600 }) }]) });
}

module.exports = { S, HB, GB, FB, HM, GM, FM, camB, camM };
