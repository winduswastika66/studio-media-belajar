/* Penyusun gerak: membuat keyframe untuk rig (rig.js) sesuai teknik PJOK.
   - Berjalan: tumit menapak dulu → telapak datar → ujung kaki menolak; selalu ada kaki di tanah
     (fase topang ganda); lengan berayun BERLAWANAN dengan kaki.
   - Berlari: lengan menekuk ±90° berayun berlawanan; menapak telapak depan/tengah;
     ada fase MELAYANG (kedua kaki lepas); kaki belakang menekuk ke arah pantat.
   - Melompat: tolakan SATU kaki (kaki berpita), lengan ke depan-atas, mendarat DUA kaki, lutut menekuk.
   - Meloncat: siap (lutut tekuk, lengan ke belakang) → ayun lengan, tolakan DUA kaki → mendarat dua kaki, lutut menekuk.
   - Loncat katak: jongkok, tangan menyentuh lantai di depan → tolakan dua kaki → mendarat jongkok. */
"use strict";
const { Track, dims, ankFlat, ankHeel, ankToe, standY, clamp } = require("./rig");

const SIDES = ["L", "R"];
const other = (s) => (s === "L" ? "R" : "L");

class Anim {
  constructor(H, G, x0, opt) {
    opt = opt || {};
    this.D = dims(H); this.H = H; this.G = G;
    this.dir = opt.dir || 1;
    this.tr = { hipX: new Track(), hipY: new Track(), lean: new Track(), dir: new Track(true), sx: new Track(), bag: new Track(true) };
    for (const s of SIDES) {
      this.tr["ax" + s] = new Track(); this.tr["ay" + s] = new Track(); this.tr["p" + s] = new Track();
      this.tr["ua" + s] = new Track(); this.tr["fa" + s] = new Track(); this.tr["w" + s] = new Track();
      this.tr["hx" + s] = new Track(); this.tr["hy" + s] = new Track();
    }
    this.t = 0;
    this.feet = { L: x0, R: x0 };
    this.sY = standY(this.D, G);
    this.off = 0.045 * H; // kaki jauh sedikit di depan agar "dua kaki" tampak dari samping
    this.tr.dir.add(-99, this.dir);
    this.tr.sx.add(-99, 1);
    this.tr.bag.add(-99, null);
  }
  /* ---- key dasar ---- */
  hip(t, x, y) { this.tr.hipX.add(t, x); this.tr.hipY.add(t, y); }
  hipXk(t, x) { this.tr.hipX.add(t, x); }
  hipYk(t, y) { this.tr.hipY.add(t, y); }
  lean(t, v) { this.tr.lean.add(t, v); }
  leg(s, t, a) { this.tr["ax" + s].add(t, a[0]); this.tr["ay" + s].add(t, a[1]); this.tr["p" + s].add(t, a[2]); }
  arm(s, t, ua, fa, w, hx, hy) {
    this.tr["ua" + s].add(t, ua); this.tr["fa" + s].add(t, fa); this.tr["w" + s].add(t, w || 0);
    if (hx !== undefined) { this.tr["hx" + s].add(t, hx); this.tr["hy" + s].add(t, hy); }
  }
  arms(t, ua, fa) { this.arm("L", t, ua, fa); this.arm("R", t, ua + 4, fa + 4); }
  rest(t) { this.arm("L", t, -3, 3); this.arm("R", t, 4, 9); }
  flat(x) { return ankFlat(this.D, this.G, x); }
  heelOn(x, p) { return ankHeel(this.D, this.G, x - this.dir * this.D.hb, p, this.dir); } // x = posisi telapak datar
  toeOn(x, p) { return ankToe(this.D, this.G, x + this.dir * this.D.tf, p, this.dir); }
  hx(t) { return this.tr.hipX.at(t); }
  hy(t) { return this.tr.hipY.at(t); }

  /* berdiri tegak, kedua kaki sejajar */
  stand(dur, opt) {
    opt = opt || {};
    const t = this.t, x = opt.x !== undefined ? opt.x : (this.feet.L + this.feet.R) / 2;
    for (const tt of [t, t + dur]) {
      this.leg("L", tt, this.flat(this.feet.L)); this.leg("R", tt, this.flat(this.feet.R));
      this.hip(tt, x, this.sY); this.lean(tt, 0);
      if (!opt.keepArms) this.rest(tt);
    }
    this.t += dur;
    return this;
  }

  /* jalan/lari.
     steps: [{len, dur}] — len = jarak antar-tapak berurutan (px), dur = waktu antar-tapak (dtk)
     opt: first (kaki pertama mengayun), moving (masuk dalam keadaan sudah bergerak), end: 'stand'|'none'|'go',
          amp (amplitudo ayun lengan jalan), lean */
  gait(mode, steps, opt) {
    opt = opt || {};
    const D = this.D, H = this.H, dir = this.dir, run = mode === "run";
    const sf = run ? 0.6 : 0; // fraksi tapak lari
    const A = opt.first || "L", B = other(A);
    const t0 = this.t;
    const dur = (i) => steps[clamp(i, 0, steps.length - 1)].dur;
    const base = run ? this.sY + 0.012 * H : this.sY;
    const leanV = opt.lean !== undefined ? opt.lean : run ? 10 : 3;
    // daftar kontak (termasuk kontak awal)
    const C = [];
    if (opt.moving) {
      // dua kontak maya sebelum t0 agar figur masuk dalam keadaan bergerak
      const xB = this.feet[B];
      C.push({ leg: A, x: xB - dir * steps[0].len, t: t0 - dur(0), virt: true });
      C.push({ leg: B, x: xB, t: t0, virt: true });
    } else {
      C.push({ leg: A, x: this.feet[A], t: t0 - 1, init: true });
      C.push({ leg: B, x: this.feet[B], t: t0 - 0.5, init: true });
    }
    let tc = t0, xc = C[1].x;
    steps.forEach((s, i) => { tc += s.dur; xc += dir * s.len; C.push({ leg: i % 2 === 0 ? A : B, x: xc, t: tc, k: i }); });
    const n = C.length;
    // akhir tapak (te)
    for (let i = 0; i < n; i++) {
      const c = C[i];
      if (c.init) c.te = c.leg === A ? t0 + 0.06 : (run ? C[2].t + 0.02 : C[2].t + 0.2 * dur(1));
      else if (run) c.te = c.t + sf * dur((c.k !== undefined ? c.k : -1) + 1);
      else c.te = (i + 1 < n ? C[i + 1].t : c.t + dur(99)) + 0.2 * dur((c.k !== undefined ? c.k : -1) + 2);
    }
    // ---- pinggul ----
    const hipAt = (i) => (run ? C[i].x - dir * 0.1 * H : (C[i].x + C[i - 1].x) / 2);
    if (!opt.moving) { this.hipXk(t0, this.hx(t0)); this.hipYk(t0, this.hy(t0)); }
    for (let i = 2; i < n; i++) {
      const c = C[i];
      if (opt.moving && i === 2) this.hip(C[1].t, hipAt(1), run ? base + 0.015 * H : this.sY + 0.02 * H);
      this.hipXk(c.t, hipAt(i));
      if (run) {
        const ts = c.te - c.t;
        this.hipYk(c.t, base + 0.015 * H);
        this.hipYk(c.t + 0.45 * ts, base + 0.045 * H);
        this.hipYk(c.te, base + 0.004 * H);
        if (i + 1 < n) this.hipYk((c.te + C[i + 1].t) / 2, base - 0.042 * H);
      } else {
        const ramp = i === 2 && !opt.moving ? 0.4 : 1;
        this.hipYk(c.t, this.sY + 0.02 * H * ramp);
        if (i + 1 < n) this.hipYk((c.t + C[i + 1].t) / 2, this.sY - 0.006 * H);
      }
    }
    // ---- lengan & badan ----
    const amp = opt.amp || 28;
    for (let i = 2; i < n; i++) {
      const c = C[i], o = other(c.leg);
      const ramp = opt.moving ? 1 : clamp(0.55 + 0.25 * (i - 2), 0, 1);
      if (run) {
        const tk = c.t + 0.1 * (c.te - c.t);
        this.arm(c.leg, tk, -46 * ramp, -46 * ramp + 84);
        this.arm(o, tk, 36 * ramp, 36 * ramp + 86);
      } else {
        const a = amp * ramp;
        this.arm(c.leg, c.t, -a, -a + 6);
        this.arm(o, c.t, 0.85 * a, 0.85 * a + 6 + 0.85 * a * 0.6);
      }
      this.lean(c.t, leanV);
    }
    if (opt.moving) { this.lean(C[1].t, leanV); }
    // ---- kaki ----
    const last = n - 1, endMode = opt.end || "go";
    for (let i = 0; i < n; i++) {
      const c = C[i], s = c.leg;
      const prev = i >= 2 ? C[i - 2] : null;
      const dd = c.k !== undefined ? steps[c.k].dur : dur(0);
      // ayun (swing) dari kontak sebelumnya
      if (prev && !c.virt) {
        const ts = prev.te, sw = c.t - ts, dx = c.x - prev.x;
        if (run) {
          const r = clamp(Math.abs(dx) / (1.1 * H), 0.3, 1);
          const t1 = ts + 0.35 * sw, t2 = ts + 0.7 * sw;
          this.leg(s, t1, [this.hx(t1) - dir * 0.2 * H * r, this.hy(t1) + (0.26 + (1 - r) * 0.14) * H, -50 * r]);
          this.leg(s, t2, [this.hx(t2) + dir * 0.16 * H, this.hy(t2) + 0.34 * H, -6]);
        } else {
          const lift = clamp(Math.abs(dx) / (0.8 * H), 0.45, 1);
          const fy = this.flat(0)[1];
          this.leg(s, ts + 0.3 * sw, [prev.x + 0.22 * dx, fy - 0.085 * H * lift, -20 * lift]);
          this.leg(s, ts + 0.68 * sw, [prev.x + 0.72 * dx, fy - 0.045 * H * lift, 4]);
        }
      }
      // tapak (stance)
      const isClosing = endMode === "stand" && i === last;
      if (c.init) {
        this.leg(s, t0, this.flat(c.x));
        this.leg(s, Math.max(t0 + 0.01, c.te - (run ? 0.12 : 0.42 * dur(0))), this.flat(c.x));
      } else if (run) {
        const ts = c.te - c.t;
        this.leg(s, c.t, this.toeOn(c.x, -10));
        this.leg(s, c.t + 0.25 * ts, this.flat(c.x));
        if (i === last && endMode !== "go") { continue; }
        this.leg(s, c.te - 0.35 * ts, this.flat(c.x));
      } else {
        this.leg(s, c.t, this.heelOn(c.x, 16));
        this.leg(s, c.t + 0.15 * dd, this.flat(c.x));
        if ((i === last || i === last - 1) && endMode !== "go") continue;
        this.leg(s, c.te - 0.42 * dd, this.flat(c.x));
      }
      if (!((i === last || i === last - 1) && endMode !== "go") || c.init) this.leg(s, c.te, this.toeOn(c.x, run ? -42 : -32));
    }
    const cl = C[last], cp = C[last - 1];
    this.feet[cl.leg] = cl.x; this.feet[cp.leg] = cp.x;
    this.t = cl.t;
    const info = { t: cl.t, leg: cl.leg, x: cl.x, otherLeg: cp.leg, otherX: cp.x, otherTe: cp.te, dur: dur(steps.length - 1) };
    if (endMode === "stand") this._close(info, run);
    return info;
  }
  /* langkah penutup: kaki belakang dibawa sejajar, lalu berdiri */
  _close(info, run) {
    const H = this.H, s = info.otherLeg, x0 = info.otherX, x1 = info.x;
    const ts = run ? info.t + 0.08 : info.t + 0.2 * info.dur, te = ts + (run ? 0.32 : 0.42);
    this.leg(s, ts - 0.12, this.flat(x0));
    this.leg(s, ts, this.toeOn(x0, run ? -40 : -28));
    this.leg(s, ts + 0.45 * (te - ts), [(x0 + x1) / 2, this.flat(0)[1] - 0.06 * H, -10]);
    this.leg(s, te, this.flat(x1));
    this.leg(info.leg, te, this.flat(x1));
    this.hip(te + 0.15, x1, this.sY + (run ? 0.03 * H : 0.01 * H));
    this.hip(te + 0.55, x1, this.sY);
    this.lean(te + 0.15, run ? 6 : 2); this.lean(te + 0.6, 0);
    this.arm("L", te, -10, 30); this.arm("R", te, 10, 40);
    this.rest(te + 0.6);
    this.feet[s] = x1; this.feet[info.leg] = x1;
    this.t = te + 0.6;
  }

  /* MELOMPAT: lanjutan dari gait(end:'none') yang berakhir dengan kaki tolak (L, berpita) menapak.
     land = posisi telapak datar saat mendarat; hold = lama tahan seimbang */
  lompat(info, land, opt) {
    opt = opt || {};
    const H = this.H, dir = this.dir, tk = info.t, T = info.leg, Ld = info.otherLeg;
    const xT = info.x, sY = this.sY;
    const st = opt.stance || 0.3, v = (xT - info.otherX) / info.dur;
    const tOff = tk + st, fl = opt.flight || 0.42, tLand = tOff + fl, hold = opt.hold !== undefined ? opt.hold : 1.2;
    // tumpuan & tolakan kaki berpita
    this.leg(T, tk + 0.33 * st, this.flat(xT));
    this.leg(T, tk + 0.66 * st, this.flat(xT));
    this.leg(T, tOff, this.toeOn(xT, -42));
    const hOff = [xT + dir * 0.15 * H, sY - 0.02 * H];
    this.hip(tk + 0.45 * st, (xT + info.otherX) / 2 + v * 0.45 * st, sY + 0.045 * H);
    this.hip(tOff, hOff[0], hOff[1]);
    // kaki ayun (pemimpin) naik ke depan
    this.leg(Ld, info.otherTe - 0.06, this.flat(info.otherX));
    this.leg(Ld, info.otherTe, this.toeOn(info.otherX, -34));
    this.leg(Ld, tk + 0.55 * st, [this.hx(tk + 0.55 * st) - dir * 0.02 * H, this.flat(0)[1] - 0.12 * H, -20]);
    this.leg(Ld, tOff, [hOff[0] + dir * 0.2 * H, hOff[1] + 0.31 * H, 4]);
    // lengan: ke belakang lalu mengayun ke depan-atas
    this.arm(T, tk + 0.4 * st, -42, -30); this.arm(Ld, tk + 0.4 * st, -14, -2);
    this.arm(T, tOff + 0.04, 96, 112); this.arm(Ld, tOff + 0.04, 102, 118);
    this.lean(tk + 0.4 * st, 12); this.lean(tOff, 10);
    // melayang (lintasan parabola pinggul)
    const xl = land - dir * 0.15 * H;
    const peak = sY - (opt.peak || 0.1) * H;
    const P = (u) => [hOff[0] + (xl - hOff[0]) * u, (1 - u) * (1 - u) * hOff[1] + 2 * u * (1 - u) * (2 * peak - (hOff[1] + sY) / 2) + u * u * (sY - 0.005 * H)];
    for (const u of [0.25, 0.5, 0.75]) { const p = P(u); this.hip(tOff + u * fl, p[0], p[1]); }
    const tm = tOff + 0.5 * fl, pm = P(0.5);
    this.leg(T, tm, [pm[0] - dir * 0.02 * H, pm[1] + 0.35 * H, -22]);
    this.leg(Ld, tm, [pm[0] + dir * 0.26 * H, pm[1] + 0.36 * H, 10]);
    const tpl = tLand - 0.07, pp = P(0.84);
    this.leg(T, tpl, [pp[0] + dir * 0.18 * H, pp[1] + 0.43 * H, 14]);
    this.leg(Ld, tpl, [pp[0] + dir * 0.2 * H, pp[1] + 0.43 * H, 14]);
    this.arm(T, tm, 108, 122); this.arm(Ld, tm, 112, 126);
    this.lean(tm, 8);
    // mendarat dua kaki, lutut menekuk
    this._landing(tLand, land, hold, opt);
  }
  _landing(tLand, land, hold, opt) {
    const H = this.H, dir = this.dir, sY = this.sY;
    for (const s of ["L", "R"]) {
      const xx = land + (s === "R" ? dir * this.off : 0);
      this.leg(s, tLand, this.heelOn(xx, 12));
      this.leg(s, tLand + 0.07, this.flat(xx));
      this.leg(s, tLand + 0.3 + hold + 0.6, this.flat(xx));
    }
    this.hip(tLand, land - dir * 0.15 * H, sY + 0.0 * H);
    const crouch = sY + (opt.crouch || 0.16) * H;
    this.hip(tLand + 0.26, land - dir * 0.08 * H, crouch);
    this.hip(tLand + 0.26 + hold, land - dir * 0.075 * H, crouch - 0.01 * H);
    this.hip(tLand + 0.26 + hold + 0.6, land, sY);
    this.arm("L", tLand + 0.05, 95, 112); this.arm("R", tLand + 0.05, 98, 116);
    this.arm("L", tLand + 0.26, 72, 86); this.arm("R", tLand + 0.26, 76, 90);
    this.arm("L", tLand + 0.26 + hold, 66, 80); this.arm("R", tLand + 0.26 + hold, 70, 84);
    this.lean(tLand, 14); this.lean(tLand + 0.26, 26); this.lean(tLand + 0.26 + hold, 24);
    this.lean(tLand + 0.26 + hold + 0.6, 0);
    this.rest(tLand + 0.26 + hold + 0.65);
    this.feet.L = land; this.feet.R = land + dir * this.off;
    this.t = tLand + 0.26 + hold + 0.65;
  }

  /* MELONCAT dari posisi berdiri (kedua kaki sejajar) sejauh dist */
  loncat(dist, opt) {
    opt = opt || {};
    const H = this.H, dir = this.dir, sY = this.sY, t0 = this.t;
    const x0 = this.feet.L, land = x0 + dir * dist;
    const tSiap = t0 + (opt.siap || 0.55), tHold = tSiap + (opt.holdSiap || 0.3);
    const tPush = tHold + 0.14, tOff = tHold + 0.3, fl = opt.flight || 0.36, tLand = tOff + fl;
    for (const s of ["L", "R"]) {
      const xx = this.feet[s];
      this.leg(s, t0, this.flat(xx)); this.leg(s, tPush, this.flat(xx));
      this.leg(s, tOff, this.toeOn(xx, -42));
    }
    this.hip(t0, x0, sY); this.lean(t0, 0); this.rest(t0);
    // SIAP: lutut menekuk, badan condong, lengan ke belakang
    this.hip(tSiap, x0 - dir * 0.1 * H, sY + 0.15 * H); this.lean(tSiap, 30);
    this.arm("L", tSiap, -58, -42); this.arm("R", tSiap, -54, -38);
    this.hip(tHold, x0 - dir * 0.105 * H, sY + 0.155 * H); this.lean(tHold, 31);
    this.arm("L", tHold, -62, -46); this.arm("R", tHold, -58, -42);
    // GERAK: ayun lengan kuat ke depan-atas, kedua kaki menolak bersamaan
    this.hip(tPush, x0 - dir * 0.02 * H, sY + 0.1 * H); this.lean(tPush, 26);
    this.arm("L", tPush, 30, 52); this.arm("R", tPush, 34, 56);
    const hOff = [x0 + dir * 0.13 * H, sY - 0.02 * H];
    this.hip(tOff, hOff[0], hOff[1]); this.lean(tOff, 16);
    this.arm("L", tOff, 108, 122); this.arm("R", tOff, 112, 126);
    const xl = land - dir * 0.14 * H, peak = sY - (opt.peak || 0.085) * H;
    const P = (u) => [hOff[0] + (xl - hOff[0]) * u, (1 - u) * (1 - u) * hOff[1] + 2 * u * (1 - u) * (2 * peak - (hOff[1] + sY) / 2) + u * u * (sY - 0.005 * H)];
    for (const u of [0.25, 0.5, 0.75]) { const p = P(u); this.hip(tOff + u * fl, p[0], p[1]); }
    const tm = tOff + 0.5 * fl, pm = P(0.5);
    for (const s of ["L", "R"]) {
      const o = s === "R" ? this.off * dir : 0;
      this.leg(s, tm, [pm[0] + dir * 0.06 * H + o, pm[1] + 0.38 * H, -12]);
      const pp = P(0.84);
      this.leg(s, tLand - 0.06, [pp[0] + dir * 0.17 * H + o, pp[1] + 0.43 * H, 12]);
    }
    this.arm("L", tm, 100, 112); this.arm("R", tm, 104, 116); this.lean(tm, 10);
    this._landing(tLand, land, opt.hold !== undefined ? opt.hold : 0.9, opt);
  }

  /* LONCAT KATAK: dimulai/diakhiri jongkok, tangan menyentuh lantai di depan */
  jongkok(t, x, w) {
    const H = this.H, dir = this.dir, G = this.G;
    for (const s of ["L", "R"]) this.leg(s, t, this.flat(x + (s === "R" ? dir * this.off : 0)));
    this.hip(t, x - dir * 0.05 * H, this.sY + 0.33 * H);
    this.lean(t, 52);
    const hy = G - 0.032 * H;
    this.arm("L", t, 40, 30, w, x + dir * 0.2 * H, hy);
    this.arm("R", t, 44, 34, w, x + dir * 0.24 * H, hy);
  }
  katak(n, jarak, opt) {
    opt = opt || {};
    const H = this.H, dir = this.dir, sY = this.sY;
    let t = this.t, x = this.feet.L;
    // dari berdiri turun ke jongkok
    if (!opt.dariJongkok) {
      for (const s of ["L", "R"]) this.leg(s, t, this.flat(this.feet[s]));
      this.hip(t, x, sY); this.lean(t, 0); this.rest(t);
      this.arm("L", t + 0.35, 20, 25, 0, x + dir * 0.2 * H, this.G); this.arm("R", t + 0.35, 24, 28, 0, x + dir * 0.24 * H, this.G);
      t += 0.8; this.jongkok(t, x, 1);
    }
    for (let i = 0; i < n; i++) {
      const tHold = t + (opt.jeda || 0.45), tOff = tHold + 0.24, fl = 0.3, tLand = tOff + fl, xn = x + dir * jarak;
      this.jongkok(tHold, x, 1);
      // tolakan dua kaki: kaki lurus, lengan mengayun ke depan
      for (const s of ["L", "R"]) this.leg(s, tOff, this.toeOn(x + (s === "R" ? dir * this.off : 0), -40));
      this.hip(tOff, x + dir * 0.14 * H, sY + 0.06 * H); this.lean(tOff, 34);
      this.arm("L", tOff, 95, 105, 0, x + dir * 0.2 * H, this.G); this.arm("R", tOff, 99, 109, 0, x + dir * 0.24 * H, this.G);
      const tm = tOff + fl / 2, hm = [x + dir * (0.14 * H + jarak * 0.5), sY + 0.02 * H];
      this.hip(tm, hm[0], hm[1]); this.lean(tm, 36);
      for (const s of ["L", "R"]) this.leg(s, tm, [hm[0] + dir * (0.02 * H + (s === "R" ? this.off : 0)), hm[1] + 0.3 * H, -6]);
      this.arm("L", tm, 80, 70, 0); this.arm("R", tm, 84, 74, 0);
      // mendarat jongkok, tangan menyentuh lantai di depan
      for (const s of ["L", "R"]) this.leg(s, tLand, this.heelOn(xn + (s === "R" ? dir * this.off : 0), 8));
      this.hip(tLand, xn - dir * 0.08 * H, sY + 0.16 * H);
      this.arm("L", tLand, 55, 45, 0.6, xn + dir * 0.2 * H, this.G - 0.032 * H); this.arm("R", tLand, 59, 49, 0.6, xn + dir * 0.24 * H, this.G - 0.032 * H);
      this.jongkok(tLand + 0.22, xn, 1);
      t = tLand + 0.22; x = xn;
    }
    this.feet.L = x; this.feet.R = x + dir * this.off;
    this.t = t;
    if (opt.berdiri) {
      const t1 = t + (opt.jeda || 0.45) + 0.2, t2 = t1 + 0.7;
      this.jongkok(t1 - 0.2, x, 1);
      this.arm("L", t1, 20, 25, 0, x, this.G); this.arm("R", t1, 24, 28, 0, x, this.G);
      for (const s of ["L", "R"]) this.leg(s, t2, this.flat(this.feet[s]));
      this.hip(t2, x, sY); this.lean(t2, 0); this.rest(t2 + 0.1);
      this.t = t2 + 0.1;
    }
  }

  /* hasilkan pose pada waktu t */
  pose(t) {
    const g = (k) => this.tr[k].at(t);
    const p = { hipX: g("hipX"), hipY: g("hipY"), lean: g("lean") || 0, dir: g("dir"), sx: g("sx"), bag: g("bag"), legs: {}, arms: {} };
    for (const s of SIDES) {
      p.legs[s] = { ax: g("ax" + s), ay: g("ay" + s), pitch: g("p" + s) };
      const w = g("w" + s) || 0;
      p.arms[s] = { ua: g("ua" + s), fa: g("fa" + s), w: clamp(w, 0, 1), hx: g("hx" + s), hy: g("hy" + s) };
    }
    return p;
  }
}

/* ---------- gerak di tempat (prosedural, periodik → loop mulus) ---------- */
function diTempat(kind, H, G, x, opt) {
  opt = opt || {};
  const D = dims(H), sY = standY(D, G);
  const fy = ankFlat(D, G, 0)[1];
  const T = opt.T;
  const s01 = (u) => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);
  return function (t, amp) {
    amp = amp === undefined ? 1 : amp;
    const ph = (t / T) % 1;
    const p = { hipX: x, hipY: sY, lean: 0, dir: 1, sx: 1, legs: {}, arms: {} };
    if (kind === "jalan" || kind === "lari") {
      const run = kind === "lari";
      // tiap kaki terangkat pada setengah siklusnya (L: 0–0.5, R: 0.5–1)
      for (const s of SIDES) {
        const u = (ph + (s === "R" ? 0.5 : 0)) % 1;
        const liftFrac = run ? 0.62 : 0.5;
        let lift = 0, pitch = 0, fx = 0;
        if (u < liftFrac) {
          const v = u / liftFrac, e = Math.sin(Math.PI * v);
          lift = e * (run ? 0.17 : 0.11) * H * amp;
          fx = e * (run ? 0.07 : 0.045) * H * amp;
          pitch = -e * (run ? 30 : 22) * amp;
        }
        p.legs[s] = { ax: x + fx, ay: fy - lift, pitch };
      }
      // lengan berlawanan dengan kaki: saat kaki L naik (depan), lengan L ke belakang
      const sw = Math.cos(2 * Math.PI * (ph - (run ? 0.31 : 0.25)));
      const A = (run ? 44 : 30) * amp;
      for (const s of SIDES) {
        const k = s === "L" ? -1 : 1;
        const ua = k * sw * A - (run ? 4 : 0) * amp;
        p.arms[s] = run ? { ua, fa: ua + 86 * amp + (1 - amp) * 5, w: 0 } : { ua, fa: ua + 6 + Math.max(0, ua) * 0.5, w: 0 };
      }
      p.hipY = sY + (run ? 0.012 * H : 0.004 * H) * amp - (run ? 0.022 * H * amp * Math.max(0, Math.cos(4 * Math.PI * (ph - 0.06))) : 0.006 * H * amp * s01(2 * ph));
      p.lean = (run ? 5 : 1) * amp;
    } else if (kind === "loncat") {
      // loncat kecil di tempat: tekuk → tolak dua kaki → melayang rendah (±6 cm) → mendarat lembut, tekuk
      const fl = 0.24, tOff = 0.42;
      let hy = sY, pitch = 0, lift = 0;
      const crouch = 0.07 * H;
      if (ph < tOff) { const v = ph / tOff; hy = sY + crouch * Math.sin(Math.PI * Math.min(1, v * 1.1)) ** 1.2; pitch = v > 0.8 ? -32 * (v - 0.8) / 0.2 : 0; }
      else if (ph < tOff + fl) { const v = (ph - tOff) / fl; lift = 4 * v * (1 - v) * 0.075 * H; hy = sY - 0.01 * H - lift; pitch = -32 * (1 - v) + 6 * v; }
      else { const v = (ph - tOff - fl) / (1 - tOff - fl); hy = sY + crouch * 0.9 * Math.sin(Math.PI * Math.min(1, v * 1.25)); pitch = v < 0.15 ? 6 * (1 - v / 0.15) : 0; }
      for (const s of SIDES) {
        const xx = x + (s === "R" ? 0.045 * H : 0);
        if (ph >= tOff && ph < tOff + fl) {
          const v = (ph - tOff) / fl;
          p.legs[s] = { ax: xx + 0.01 * H, ay: fy - lift - 0.01 * H * Math.sin(Math.PI * v), pitch };
        } else p.legs[s] = pitch < 0 ? (() => { const a = ankToe(D, G, xx + D.tf, pitch, 1); return { ax: a[0], ay: a[1], pitch }; })() : { ax: xx, ay: fy, pitch };
      }
      p.hipY = hy;
      p.hipX = x - 0.035 * H * Math.max(0, (hy - sY) / crouch);
      p.lean = 16 * Math.max(0, (hy - sY) / crouch);
      // lengan mengayun kecil: ke belakang saat tekuk, ke depan saat tolakan
      const a = Math.sin(2 * Math.PI * (ph - 0.18));
      for (const s of SIDES) { const ua = 6 + a * 26 + (s === "R" ? 4 : 0); p.arms[s] = { ua, fa: ua + 14, w: 0 }; }
    }
    return p;
  };
}
/* campur dua pose (untuk jeda "patung") */
function standPose(H, G, x) {
  const D = dims(H), fy = ankFlat(D, G, 0)[1];
  return { hipX: x, hipY: standY(D, G), lean: 0, dir: 1, sx: 1, legs: { L: { ax: x, ay: fy, pitch: 0 }, R: { ax: x, ay: fy, pitch: 0 } }, arms: { L: { ua: -3, fa: 3, w: 0 }, R: { ua: 4, fa: 9, w: 0 } } };
}

module.exports = { Anim, diTempat, standPose };
