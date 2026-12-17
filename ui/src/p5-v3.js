// STS-P5 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-P5 plugin face, v3 — the pages on the line's kit (ui/src/sts-v3-kit.js: the case, the screen, the strip, the deck).
// Each screen holds the page's hero, drawn from the engine's own numbers (ui/src/p5-pro.js):
//   SOUND — the oscillators' mix through the filter as a phosphor surface: each slice is the wave at the cutoff the filter
//           envelope gives that far into the note (front: the key goes down), the slice the lead voice is at lit cyan;
//           beside it the filter's response, which you drag (sideways CUTOFF, up / down RESONANCE)
//   MOD   — POLY-MOD and WHEEL-MOD as cables to the five destinations; drag a source onto a destination to connect it
//   PLAY  — the eight voices as scopes: the wave each one plays at its own cutoff, its note, its level
// The region ids and kinds are the device's (k: knobs, sw: switches, seg rows), so its handlers, undo and the tests reach
// every control. Appended after the kit, inside the same closure (names start p5 / v3).

var P5LFOW = [['lf_saw', 'RAMP'], ['lf_tri', 'TRIANGLE'], ['lf_sq', 'SQUARE']], P5MODES = ['POLY', 'MONO', 'LEGATO', 'UNISON'];
function p5lead() { var lv = leadVoice(); return lv >= 0 ? eng.v[lv].pitch : 48; }
function p5sounding(v) { return eng.v[v].env > 0.003; }
/** a value big with its unit small after it, right-aligned at xr (the screen's readouts) */
function p5big(s, xr, y, size, col, a) {
  var parts = String(s).split(' '), u = parts.length > 1 ? parts.pop() : '', num = parts.join(' '); font(F3NM, 14); var uw = u ? g.text_measure(u)[0] + 6 : 0;
  if (u) text(u, xr, y, F3NM, 14, col, 0.55 * a, 1, 0);
  glowOn(col, 8, 0.9); text(num, xr - uw, y, F3N, size, col, a, 1, 0); glowOff();
}

// ---- SOUND: the surface and the filter on the screen ------------------------------------------------------------------------------
function p5SoundScreen() {
  var x = V3X, y = V3Y, w = V3W, lv = leadVoice(), note = p5lead(), S = p5mix(note), res = shown.res / 100, i, j, v;
  v3ScreenHead(p5oscName('a'), 'VCO B · ' + p5oscName('b') + ' · ' + (vals.b_low > 0.5 ? 'LO FREQ' : fmt('b_frq', vals.b_frq).toUpperCase()));
  var on = []; for (v = 0; v < Q.VOICES; v++) if (p5sounding(v)) on.push(eng.v[v]);
  if (V3A.headA > 0.01) {   // the cutoff set, the resonance, the notes sounding
    g.save(); if (g.set_alpha) g.set_alpha(V3A.headA);
    text('CUTOFF', x + w - 22, y + 30, F3B, 11, V3C.amber, 0.6, 1, 1.4);
    p5big(hz(cutHz(shown.cut)).toUpperCase(), x + w - 22, y + 66, 32, V3C.amber, 1);
    text('RES ' + fmt('res', vals.res), x + w - 22, y + 88, F3NM, 13, V3C.amber, 0.75, 1, 0);
    if (on.length) {
      text('VOICES', x + w - 22, y + 118, F3B, 11, V3C.cyan, 0.7, 1, 1.4);
      glowOn(V3C.cyan, 2.8, 0.8); text(on.slice(0, 5).map(function (e) { return noteName(e.pitch); }).join(' · ') + (on.length > 5 ? ' …' : ''), x + w - 22, y + 136, F3NM, 14, V3C.cyan, 1, 1, 0); glowOff(); dirty = true;
    }
    g.restore();
  }
  g.save(); if (g.set_alpha) g.set_alpha(1 - 0.92 * V3A.dim);   // a touch overlay dims the picture under it
  // the surface: front = the key goes down, each slice further in is later in the note, at the cutoff the filter envelope gives then
  var n = 16, x0 = x + 34, y0 = y + 182, sw = 404, dx = 8, dy = -5.6, amp = 30, e1 = p5times(1), T = Math.max(0.25, Math.min(6, e1.a + e1.d * 0.9)), sl = [];
  for (j = 0; j < n; j++) { var t = T * j / (n - 1); if (j === 0 && e1.a < T / (n - 1)) t = e1.a; sl.push(p5cutAt(note, p5env(1, t))); }
  var hot = -1; if (lv >= 0) { var fn = 16 * Math.pow(2, eng.v[lv].fco), best = 1e9; sl.forEach(function (fc, jj) { var d = Math.abs(Math.log(fc / fn)); if (d < best) { best = d; hot = jj; } }); dirty = true; }
  var sc = 1 / Math.max(1, S.peak);
  for (j = n - 1; j >= 0; j--) {
    var ys = p5through(S, sl[j], res), bx = x0 + j * dx, by = y0 + j * dy, pts = [];
    for (i = 0; i < P5N; i += 2) pts.push([bx + sw * i / (P5N - 2), by - amp * Math.max(-1.6, Math.min(1.6, ys[i] * sc))]);
    v3path(pts); g.line_to(pts[pts.length - 1][0], by + amp * 1.7); g.line_to(pts[0][0], by + amp * 1.7); g.close_path(); rgba(BLACK, 1); g.fill();
    v3path(pts);
    if (j === hot) { glowOn(V3C.cyan, 5, 0.9); rgba(V3C.cyan, 1); g.set_line_width(2); }
    else if (j === 0) { glowOn(V3C.amber, 6, 0.8); rgba(V3C.amber, 1); g.set_line_width(2.4); }
    else { rgba(V3C.amber, 0.12 + 0.5 * (1 - j / n)); g.set_line_width(0.9); }
    g.set_line_join('round'); g.stroke(); glowOff();
  }
  // the time axis into the depth: from the key down (front) to how far in the back slice is
  var ax0 = x0 + sw + 14, ay0 = y0 + 8, ax1 = ax0 + (n - 1) * dx, ay1 = ay0 + (n - 1) * dy;
  g.new_path(); g.move_to(ax0, ay0); g.line_to(ax1, ay1); rgba(V3C.amber, 0.3); g.set_line_width(1); g.stroke();
  [[ax0, ay0], [ax1, ay1]].forEach(function (q) { g.new_path(); g.move_to(q[0], q[1]); g.line_to(q[0] + 5, q[1]); g.stroke(); });
  text('0', ax0 + 9, ay0 + 4, F3NM, 11, V3C.amberText, 1, 0, 0); text(secs(T), ax1 + 9, ay1 + 4, F3NM, 11, V3C.amberText, 1, 0, 0);
  // the filter: its response at the cutoff set, how far the envelope opens it, where the lead voice is; drag it
  var gx = x + 668, gw = 206, gy = y + 66, gh = 112, hv = Math.max(v3hov('fscr'), drag && drag.id === 'fscr' ? 1 : 0), fc0 = p5cutAt(note, 0), reach = p5cutAt(note, 1);
  var X = function (f) { return gx + gw * Math.log(Math.max(20, Math.min(20000, f)) / 20) / Math.log(1000); }, Y = function (dbv) { return gy + gh * (24 - Math.max(-48, Math.min(24, dbv))) / 72; }, fp = [];
  R.push({ id: 'fscr', kind: 'fscr', x: gx - 8, y: gy - 8, w: gw + 16, h: gh + 22, horiz: true });
  if (hv > 0.01) { rr(gx - 7.5, gy - 7.5, gw + 15, gh + 15, 3); rgba(V3C.amber, 0.4 * hv); g.set_line_width(1); g.stroke(); }
  hline(gx, gx + gw, Y(0), V3C.amber, 0.12);
  [100, 1000, 10000].forEach(function (f) { vline(X(f), gy, gy + gh, V3C.amber, 0.08); text(f >= 1000 ? f / 1000 + 'k' : '' + f, X(f), gy + gh + 15, F3NM, 11, V3C.amberText, 1, 0.5, 0); });
  if (Math.abs(shown.fenv) > 0.5) { var ra = X(fc0), rb = X(reach); fillBox(Math.min(ra, rb), gy + gh - 4, Math.max(2, Math.abs(rb - ra)), 3, 1, V3C.cyan, 0.45); }
  for (i = 0; i <= 120; i++) { var f = 20 * Math.pow(1000, i / 120); fp.push([X(f), Y(p5ladderDb(f, fc0, res))]); }
  v3path(fp); g.line_to(gx + gw, gy + gh); g.line_to(gx, gy + gh); g.close_path(); vgrad(gy, gy + gh, [[0, V3C.amber, 0.26], [1, V3C.amber, 0]]); g.fill();
  v3path(fp); glowOn(V3C.amber, 4, 0.8); rgba(V3C.amber, 1); g.set_line_width(2); g.set_line_join('round'); g.stroke(); glowOff();
  v3circle(X(fc0), Y(p5ladderDb(fc0, fc0, res)), 4.5); rgba(BLACK, 1); g.fill_preserve(); glowOn(V3C.amber, 3, 0.9); rgba(V3C.amber, 1); g.set_line_width(2); g.stroke(); glowOff();
  if (lv >= 0) {   // the lead voice: its own response (where its envelope has the cutoff now), thin cyan, its cutoff a dot
    var fl = 16 * Math.pow(2, eng.v[lv].fco), lp = []; for (i = 0; i <= 120; i++) { var f2 = 20 * Math.pow(1000, i / 120); lp.push([X(f2), Y(p5ladderDb(f2, fl, res))]); }
    v3path(lp); rgba(V3C.cyan, 0.7); g.set_line_width(1.2); g.stroke();
    v3circle(X(fl), Y(p5ladderDb(fl, fl, res)), 3.6); glowOn(V3C.cyan, 3, 0.9); rgba(V3C.cyan, 1); g.fill(); glowOff();
  }
  g.restore();
}
/** one oscillator's two cycles in a small display (before the mixer) */
function p5oscLcd(o, x, y, w, h) {
  var pts = [], any = false; ['saw', 'tri', 'pul'].forEach(function (s) { if (vals[o + '_' + s] > 0.5) any = true; });
  if (!any) { hline(x, x + w, y + h / 2, V3C.amber, 0.35); return; }
  for (var i = 0; i <= 96; i++) pts.push([x + w * i / 96, y + h / 2 - (h / 2 - 2) * p5osc(o, (2 * i / 96) % 1) / 2]);
  v3path(pts); glowOn(V3C.amber, 2.8, 0.8); rgba(V3C.amber, 1); g.set_line_width(1.4); g.set_line_join('round'); g.stroke(); glowOff();
}
/** an envelope in its small display: the RC curves on one time axis, the sustain a band; the amp envelope's level now in cyan */
function p5envLcd(n, x, y, w, h) {
  var G = p5envGeom(n, x, w), Y = function (l) { return y + h - (h - 4) * l - 2; }, EP = p5envPts(n, G, Y), lv = leadVoice();
  fillBox(G.xd, y + 2, G.xk - G.xd, h - 4, 2, V3C.cyan, 0.09);
  v3path(EP); g.line_to(G.xr, y + h); g.line_to(x, y + h); g.close_path(); vgrad(y, y + h, [[0, V3C.amber, 0.32], [1, V3C.amber, 0.02]]); g.fill();
  v3path(EP); glowOn(V3C.amber, 2.8, 0.8); rgba(V3C.amber, 1); g.set_line_width(1.8); g.set_line_join('round'); g.stroke(); glowOff();
  [[G.xa, Y(1)], [G.xd, Y(G.e.s)], [G.xk, Y(G.e.s)], [G.xr, Y(0)]].forEach(function (q) { v3circle(q[0], q[1], 2.4); rgba(V3C.lcd, 1); g.fill_preserve(); rgba(V3C.amber, 1); g.set_line_width(1.3); g.stroke(); });
  if (n === 2 && lv >= 0 && eng.v[lv].env > 0.003) { v3circle(x + w + 4, Y(clamp01(eng.v[lv].env)), 3); glowOn(V3C.cyan, 3, 0.9); rgba(V3C.cyan, 1); g.fill(); glowOff(); dirty = true; }
}
function p5tog(k, x, y, w, h, label) { v3btn('sw:' + k, x, y, w, h, label, vals[k] > 0.5, { kind: 'toggle', extra: k }); }
function p5SoundDeck() {
  var T0 = V3TOP, lv = leadVoice(), note = p5lead();
  // VCO A
  v3title(24, 200, T0 + 12, 'VCO A'); v3lcd(212, T0 - 2, 78, 26); p5oscLcd('a', 216, T0 + 1, 70, 20);
  p5tog('a_saw', 24, T0 + 34, 84, 30, 'SAW'); p5tog('a_pul', 114, T0 + 34, 84, 30, 'PULSE'); p5tog('hsync', 204, T0 + 34, 86, 30, 'SYNC');
  v3knob('a_frq', 80, T0 + 126, 28, 'FREQUENCY', T0 + 180); v3knob('a_pw', 222, T0 + 126, 19, 'WIDTH', T0 + 180, { dim: vals.a_pul < 0.5 });

  // VCO B
  v3title(320, 520, T0 + 12, 'VCO B'); v3lcd(532, T0 - 2, 78, 26); p5oscLcd('b', 536, T0 + 1, 70, 20);
  p5tog('b_saw', 320, T0 + 34, 54, 30, 'SAW'); p5tog('b_tri', 378, T0 + 34, 54, 30, 'TRI'); p5tog('b_pul', 436, T0 + 34, 58, 30, 'PULSE');
  p5tog('b_low', 502, T0 + 34, 52, 30, 'LO'); p5tog('b_key', 558, T0 + 34, 52, 30, 'KBD');
  v3knob('b_frq', 364, T0 + 126, 26, 'FREQUENCY', T0 + 180); v3knob('b_fn', 466, T0 + 126, 17, 'FINE', T0 + 180, { dim: vals.b_low > 0.5 }); v3knob('b_pw', 560, T0 + 126, 17, 'WIDTH', T0 + 180, { dim: vals.b_pul < 0.5 });

  // MIXER
  v3title(640, 762, T0 + 12, 'MIXER');
  v3knob('lv_a', 670, T0 + 68, 16, 'VCO A', T0 + 100); v3knob('lv_b', 734, T0 + 68, 16, 'VCO B', T0 + 100); v3knob('lv_n', 702, T0 + 158, 16, 'NOISE', T0 + 192);

  // FILTER: its response in the small display, the set cutoff amber, where the lead voice is cyan
  v3title(800, 974, T0 + 12, 'FILTER'); v3lcd(986, T0 - 2, 90, 26);
  var fx = 990, fy = T0 + 1, fw = 82, fh = 20, fpts = [], fc0 = p5cutAt(note, 0), res = shown.res / 100;
  for (var i = 0; i <= 60; i++) { var f = 20 * Math.pow(1000, i / 60); fpts.push([fx + fw * i / 60, fy + 4 + (fh - 8) * (24 - Math.max(-48, Math.min(24, p5ladderDb(f, fc0, res)))) / 72]); }
  v3path(fpts); glowOn(V3C.amber, 2.8, 0.8); rgba(V3C.amber, 1); g.set_line_width(1.4); g.stroke(); glowOff();
  var fdot = function (hz0, col) { v3circle(fx + fw * Math.log(Math.max(20, Math.min(20000, hz0)) / 20) / Math.log(1000), fy + 4 + (fh - 8) * (24 - Math.max(-48, Math.min(24, p5ladderDb(hz0, hz0, res)))) / 72, 2.6); rgba(col, 1); g.fill(); };
  fdot(fc0, V3C.amber); if (lv >= 0) { fdot(16 * Math.pow(2, eng.v[lv].fco), V3C.cyan); dirty = true; }
  v3knob('cut', 850, T0 + 96, 30, 'CUTOFF', T0 + 152); v3knob('res', 950, T0 + 70, 17, 'RESONANCE', T0 + 102); v3knob('fenv', 1036, T0 + 70, 17, 'ENV AMOUNT', T0 + 102);
  v3knob('kbd', 950, T0 + 162, 15, 'KEYBOARD', T0 + 192); v3knob('velf', 1036, T0 + 162, 15, 'VELOCITY', T0 + 192);
  // the envelopes: the filter's and the amplifier's
  var EY = V3EY, cw = 514;
  [[1, 'FILTER ENV'], [2, 'AMP ENV']].forEach(function (c, ci) {
    var n = c[0], x = 24 + ci * (cw + 24), kw = cw / 4, p = 'e' + n;
    v3title(x, x + cw, EY + 6, c[1]);
    v3lcd(x, EY + 20, cw, 62); p5envLcd(n, x + 12, EY + 27, cw - 24, 48);
    [[p + 'a', 'ATTACK'], [p + 'd', 'DECAY'], [p + 's', 'SUSTAIN'], [p + 'r', 'RELEASE']].forEach(function (q, j) { v3knob(q[0], x + kw * (j + 0.5), EY + 114, 16, q[1], EY + 148); });
  });
}

// ---- MOD: the routes on the screen; POLY-MOD, WHEEL-MOD and the LFO on the deck ----------------------------------------------------
function p5ModScreen() {
  var x = V3X, y = V3Y, w = V3W, rts = p5routes(), nr = rts.length, lfo = eng.active > 0 ? Math.max(-1, Math.min(1, eng.lfo)) : null;
  v3ScreenHead(nr ? nr + (nr > 1 ? ' ROUTES' : ' ROUTE') : 'NO ROUTES', 'POLY-MOD ' + fmt('pm_env', vals.pm_env) + ' / ' + fmt('pm_osc', vals.pm_osc) + ' · WHEEL-MOD ' + fmt('wm_amt', vals.wm_amt));
  if (V3A.headA > 0.01) {
    g.save(); if (g.set_alpha) g.set_alpha(V3A.headA);
    text('LFO', x + w - 22, y + 30, F3B, 11, V3C.amber, 0.6, 1, 1.4);
    p5big(fmt('lf_rt', vals.lf_rt).toUpperCase(), x + w - 22, y + 62, 26, V3C.amber, 1);
    g.restore();
  }
  var xs = x + 250, xd = x + w - 330, YS = function (i) { return y + 104 + i * 64; }, YD = function (j) { return y + 70 + j * 31; };
  var hk = hover && hover.indexOf('mc:') === 0 ? hover : null, lk = drag && drag.id === 'mlink' ? drag : null;
  rts.forEach(function (rt) {
    var si = rt[0], di = rt[1], a = p5srcAmt(si), x1 = xs + 7, y1 = YS(si), x2 = xd - 7, y2 = YD(di), c1 = x1 + (x2 - x1) * 0.42, c2 = x2 - (x2 - x1) * 0.42, pts = [], q, id = 'mc:' + si + ':' + di, isF = hk === id;
    for (q = 0; q <= 40; q++) { var t = q / 40, mt = 1 - t; pts.push([mt * mt * mt * x1 + 3 * mt * mt * t * c1 + 3 * mt * t * t * c2 + t * t * t * x2, mt * mt * mt * y1 + 3 * mt * mt * t * y1 + 3 * mt * t * t * y2 + t * t * t * y2]); }
    var back = hk && !isF ? 0.35 : 1;
    if (isF) glowOn(V3C.cream, 6, 0.8); else glowOn(V3C.cyan, 4, 0.6);
    rgba(isF ? V3C.cream : V3C.cyan, (0.35 + 0.65 * Math.max(0.15, a)) * back); g.set_line_width(1.2 + 4.5 * Math.max(0.1, a)); g.set_line_cap('round');
    if (a < 0.005) { for (q = 0; q < 40; q += 2) { g.new_path(); g.move_to(pts[q][0], pts[q][1]); g.line_to(pts[q + 1][0], pts[q + 1][1]); g.stroke(); } }   // switched on, but its source at 0: dashed
    else { v3path(pts); g.stroke(); }
    glowOff();
    var mp = pts[20]; R.push({ id: id, kind: 'mcable', k: rt[2], si: si, di: di, x: mp[0] - 14, y: mp[1] - 12, w: 28, h: 24 });
    v3circle(mp[0], mp[1], isF ? 6 : 4); rgba(BLACK, 1); g.fill_preserve(); rgba(isF ? V3C.cream : V3C.cyan, 1); g.set_line_width(1.5); g.stroke();
    if (isF) { g.new_path(); g.move_to(mp[0] - 2.5, mp[1] - 2.5); g.line_to(mp[0] + 2.5, mp[1] + 2.5); g.move_to(mp[0] + 2.5, mp[1] - 2.5); g.line_to(mp[0] - 2.5, mp[1] + 2.5); rgba(V3C.cream, 1); g.set_line_width(1.4); g.stroke(); }
  });
  if (lk) {   // the cable being pulled, from its point to the pointer
    var fx0 = lk.side === 's' ? xs : xd, fy0 = lk.side === 's' ? YS(lk.i) : YD(lk.i);
    g.new_path(); g.move_to(fx0, fy0); g.curve_to(fx0 + (lk.x - fx0) * 0.42, fy0, lk.x - (lk.x - fx0) * 0.42, lk.y, lk.x, lk.y); glowOn(V3C.cream, 6, 0.8); rgba(V3C.cream, 0.9); g.set_line_width(2); g.set_line_cap('round'); g.stroke(); glowOff();
    v3circle(lk.x, lk.y, 4); rgba(V3C.cream, 1); g.fill(); dirty = true;
  }
  P5SRC.forEach(function (s0, i) {
    R.push({ id: 'mn:s:' + i, kind: 'mnode', side: 's', i: i, x: xs - 150, y: YS(i) - 22, w: 162, h: 44 });
    var hvn = Math.max(v3hov('mn:s:' + i), lk && lk.side === 's' && lk.i === i ? 1 : 0, lk && lk.side === 'd' && p5route(i, lk.i) ? 0.35 : 0);
    if (hvn > 0.01) { v3circle(xs, YS(i), 9); rgba(V3C.cream, 0.35 * hvn); g.set_line_width(2); g.stroke(); }
    var act = rts.some(function (r) { return r[0] === i; }), live = i === 1 && lfo !== null && vals.wm_src < 99, r0 = 4 + (live ? 2.5 * Math.abs(lfo) : 0);
    text(s0[1], xs - 16, YS(i) + 2, F3B, 12, V3C.amber, act ? 1 : 0.5, 1, 1.4);
    text(i === 0 ? 'ENV ' + fmt('pm_env', vals.pm_env) + ' · VCO B ' + fmt('pm_osc', vals.pm_osc) : fmt('wm_src', vals.wm_src) + ' · ' + fmt('wm_amt', vals.wm_amt), xs - 16, YS(i) + 18, F3NM, 11, V3C.amberText, 1, 1, 0);
    v3circle(xs, YS(i), r0); if (act) { glowOn(V3C.cyan, 4, 0.8); rgba(V3C.cyan, 1); g.fill(); glowOff(); } else { rgba(V3C.amber, 0.45); g.set_line_width(1.2); g.stroke(); }
    if (live) dirty = true;
  });
  P5DST.forEach(function (d, j) {
    R.push({ id: 'mn:d:' + j, kind: 'mnode', side: 'd', i: j, x: xd - 12, y: YD(j) - 13, w: 130, h: 26 });
    var can = !lk || lk.side === 'd' || p5route(lk.i, j), hvd = Math.max(v3hov('mn:d:' + j), lk && lk.side === 'd' && lk.i === j ? 1 : 0, lk && lk.side === 's' && can ? 0.35 : 0);
    if (hvd > 0.01) { v3circle(xd, YD(j), 9); rgba(V3C.cream, 0.35 * hvd); g.set_line_width(2); g.stroke(); }
    var act = rts.some(function (r) { return r[1] === j; });
    v3circle(xd, YD(j), 4); if (act) { glowOn(V3C.cyan, 4, 0.8); rgba(V3C.cyan, 1); g.fill(); glowOff(); } else { rgba(V3C.amber, can ? 0.45 : 0.15); g.set_line_width(1.2); g.stroke(); }
    text(d[1], xd + 16, YD(j) + 4, F3B, 12, V3C.amber, act ? 1 : can ? 0.5 : 0.2, 0, 1.4);
  });
  if (!nr && !lk) {   // an empty state
    text('NO ROUTES', (xs + xd) / 2, y + 128, F3B, 16, V3C.amber, 0.85, 0.5, 2);
    text('Drag a source onto a destination', (xs + xd) / 2, y + 150, F3S, 12, V3C.amberText, 1, 0.5, 0.4);
  }
}
function p5lfoShape(p) {
  var lon = (vals.lf_saw > 0.5 ? 1 : 0) + (vals.lf_tri > 0.5 ? 1 : 0) + (vals.lf_sq > 0.5 ? 1 : 0), tri = 1 - 4 * Math.abs(p - 0.5);
  if (!lon) return tri;
  return ((vals.lf_saw > 0.5 ? 2 * p - 1 : 0) + (vals.lf_tri > 0.5 ? tri : 0) + (vals.lf_sq > 0.5 ? (p < 0.5 ? 1 : -1) : 0)) / lon;
}
function p5ModDeck() {
  var T0 = V3TOP;
  // POLY-MOD: how much of the filter envelope and of VCO B, and where they go
  v3title(24, 400, T0 + 12, 'POLY-MOD', 'PER VOICE');
  v3knob('pm_env', 80, T0 + 100, 28, 'FILTER ENV', T0 + 158); v3knob('pm_osc', 200, T0 + 100, 28, 'VCO B', T0 + 158);
  p5tog('pm_fa', 280, T0 + 34, 120, 32, 'FREQ A'); p5tog('pm_pwa', 280, T0 + 76, 120, 32, 'PW A'); p5tog('pm_flt', 280, T0 + 118, 120, 32, 'FILTER');

  // WHEEL-MOD: the LFO or noise (or a blend), its amount (the wheel adds to it), and where it goes
  v3title(440, 1076, T0 + 12, 'WHEEL-MOD', 'AMOUNT + MOD WHEEL');
  v3knob('wm_src', 500, T0 + 100, 28, 'LFO › NOISE', T0 + 158); v3knob('wm_amt', 620, T0 + 100, 28, 'AMOUNT', T0 + 158);
  p5tog('wm_fa', 700, T0 + 34, 184, 32, 'FREQ A'); p5tog('wm_fb', 892, T0 + 34, 184, 32, 'FREQ B');
  p5tog('wm_pwa', 700, T0 + 76, 184, 32, 'PW A'); p5tog('wm_pwb', 892, T0 + 76, 184, 32, 'PW B');
  p5tog('wm_flt', 700, T0 + 118, 376, 32, 'FILTER');
  // LFO: its shapes (any together: they mix), the shape over two cycles with where it is now, the rate
  var EY = V3EY;
  v3title(24, 1076, EY + 6, 'LFO');
  P5LFOW.forEach(function (q, i) {
    var bx = 24 + i * 118, by = EY + 20, bw = 110, bh = 56, on0 = vals[q[0]] > 0.5;
    v3btn('sw:' + q[0], bx, by, bw, bh, '', on0, { kind: 'toggle', extra: q[0] });
    var ip = []; for (var s = 0; s <= 24; s++) { var p = s / 24; ip.push([bx + 30 + (bw - 44) * p, by + 22 - 7 * (i === 0 ? 2 * p - 1 : i === 1 ? 1 - 4 * Math.abs(p - 0.5) : (p < 0.5 ? 1 : -1))]); }
    v3path(ip); rgba(on0 ? V3C.arc : V3C.btnInk, 1); g.set_line_width(1.8); g.set_line_join('round'); g.stroke();
    text(q[1], bx + bw / 2 + 6, by + 46, F3S, 11, on0 ? V3C.btnInkOn : V3C.btnInk, 1, 0.5, 0.6);
  });
  var lx = 386, lw = 520, ly = EY + 20, lh = 120, mid = ly + lh / 2, pts = [], lfo = eng.active > 0 ? Math.max(-1, Math.min(1, eng.lfo)) : null;
  v3lcd(lx, ly, lw, lh); hline(lx + 10, lx + lw - 10, mid, V3C.amber, 0.18);
  for (var k = 0; k <= 200; k++) pts.push([lx + 14 + (lw - 40) * k / 200, mid - (lh / 2 - 14) * p5lfoShape((k / 200 * 2) % 1)]);
  v3path(pts); glowOn(V3C.amber, 2.8, 0.85); rgba(V3C.amber, 1); g.set_line_width(1.8); g.set_line_join('round'); g.stroke(); glowOff();
  if (lfo !== null) { v3circle(lx + lw - 14, mid - (lh / 2 - 14) * lfo, 4); glowOn(V3C.cyan, 4, 0.9); rgba(V3C.cyan, 1); g.fill(); glowOff(); dirty = true; }   // where the LFO is now (the engine's value)
  v3knob('lf_rt', 990, EY + 72, 30, 'RATE', EY + 130);
}

// ---- PLAY: the voices on the screen; voices, pitch, output and the effects on the deck -------------------------------------------
function p5PlayScreen() {
  var x = V3X, y = V3Y, w = V3W, md = Math.round(vals.vmode), uni = md === 3, mono = md === 1 || md === 2, nv = mono ? 1 : uni ? Math.round(vals.unv) : Q.VOICES, act = 0, v;
  for (v = 0; v < Q.VOICES; v++) if (p5sounding(v)) act++;
  v3ScreenHead(P5MODES[md] + (uni ? ' · ' + nv + ' VOICES' : ''), (vals.hold > 0.5 ? 'HOLD · ' : '') + 'GLIDE ' + fmt('glide', vals.glide).toUpperCase());
  if (V3A.headA > 0.01) { glowOn(act ? V3C.cyan : V3C.amber, 3, 0.8); text(act + ' / ' + nv, x + w - 104, y + 36, F3N, 20, act ? V3C.cyan : V3C.amber, V3A.headA, 1, 0); glowOff(); text('SOUNDING', x + w - 22, y + 35, F3B, 11, act ? V3C.cyan : V3C.amber, 0.6 * V3A.headA, 1, 1.2); }
  var gx = x + 22, gy = y + 52, gw = w - 44, gh = 186;
  if (!mono) {
    var cols = 4, gap = 12, cw = (gw - gap * 3) / cols, ch = (gh - gap) / 2, ord = [];
    for (v = 0; v < Q.VOICES; v++) if (p5sounding(v)) ord.push(v); for (v = 0; v < Q.VOICES; v++) if (ord.indexOf(v) < 0) ord.push(v);   // the sounding voices first
    for (var i = 0; i < Q.VOICES; i++) { var vv = ord[i]; p5scope(vv, gx + (i % cols) * (cw + gap), gy + Math.floor(i / cols) * (ch + gap), cw, ch, vv >= nv); }
  } else {
    var bw = gw * 0.64; p5scope(0, gx, gy, bw, gh, false);
    var sx = gx + bw + 28, rows = [['KEYS', md === 2 ? 'LEGATO' : 'RETRIGGER'], ['GLIDE', fmt('glide', vals.glide).toUpperCase()], ['HOLD', vals.hold > 0.5 ? 'ON' : 'OFF'], ['BEND', fmt('bendv', vals.bendv)]];
    rows.forEach(function (r, i2) { var ry = gy + 30 + i2 * 40; text(r[0], sx, ry, F3B, 11, V3C.amber, 0.6, 0, 1.4); text(r[1], sx + 90, ry, F3N, 15, V3C.amber, 1, 0, 0); });
  }
}
/** one voice: the wave it plays at its own cutoff (cyan while it sounds), its note, its cutoff, its level */
function p5scope(v, x, y, w, h, over) {
  var e = eng.v[v], on = !over && p5sounding(v), res = shown.res / 100;
  rr(x + 0.5, y + 0.5, w - 1, h - 1, 3); rgba(on ? V3C.cyan : V3C.amber, on ? 0.55 : 0.14); g.set_line_width(1); g.stroke();
  text('VOICE ' + (v + 1), x + 10, y + 17, F3B, 11, V3C.amber, over ? 0.25 : 0.6, 0, 1.2);
  if (over) { text('OFF', x + w - 10, y + 17, F3B, 11, V3C.amber, 0.25, 1, 1.2); return; }
  var note = on ? e.pitch : 48, S = p5mix(note), ys = p5through(S, on ? 16 * Math.pow(2, e.fco) : p5cutAt(48, 0), res), mid = y + h / 2 + 4, amp = h / 2 - 22, pts = [], sc = 1 / Math.max(1, S.peak);
  for (var i = 0; i < P5N; i += 2) pts.push([x + 10 + (w - 20) * i / (P5N - 2), mid - amp * Math.max(-1.4, Math.min(1.4, ys[i] * sc))]);
  v3path(pts); if (on) glowOn(V3C.cyan, 4, 0.8); rgba(on ? V3C.cyan : V3C.amber, on ? 1 : 0.18); g.set_line_width(on ? 1.8 : 1.2); g.set_line_join('round'); g.stroke(); glowOff();
  if (!on) { text('IDLE', x + w - 10, y + 17, F3B, 11, V3C.amber, 0.35, 1, 1.2); return; }
  dirty = true;
  text(noteName(e.pitch), x + w - 10, y + 18, F3N, 14, V3C.cyan, 1, 1, 0);
  fillBox(x + 10, y + h - 9, (w - 90) * clamp01(e.env), 3, 1, V3C.cyan, 1);
  text(hz(16 * Math.pow(2, e.fco)).toUpperCase(), x + w - 10, y + h - 6, F3NM, 11, V3C.cyan, 0.8, 1, 0);
}
function p5PlayDeck() {
  var T0 = V3TOP, md = Math.round(vals.vmode), uni = md === 3, mono = md === 1 || md === 2, nv = mono ? 1 : uni ? Math.round(vals.unv) : Q.VOICES;
  // VOICES: the mode, HOLD, unison's voices and detune, which voices are sounding
  v3title(24, 470, T0 + 12, 'VOICES');
  v3seg('sw:vmode', 'vmode', 24, T0 + 34, 320, 32, P5MODES, 6);
  p5tog('hold', 352, T0 + 34, 118, 32, 'HOLD');
  v3knob('unv', 70, T0 + 132, 19, 'UNISON', T0 + 178, { dim: !uni }); v3knob('udet', 168, T0 + 132, 19, 'DETUNE', T0 + 178, { dim: !uni });
  text('IN USE', 240, T0 + 108, F3B, 11, V3C.dim, 1, 0, 1.2);
  for (var v = 0; v < Q.VOICES; v++) {
    var lx = 250 + v * 28, ly = T0 + 132, sounding = p5sounding(v), out = v >= nv, lv0 = clamp01(eng.v[v].env * 1.6);
    v3circle(lx, ly, 5); rgba(V3C.ledOff, out ? 0.35 : 1); g.fill();
    if (sounding && !out) { glowOn(V3C.ledOn, 3 + 6 * lv0, 0.9); v3circle(lx, ly, 5); rgba(V3C.ledOn, 0.35 + 0.65 * lv0); g.fill(); glowOff(); dirty = true; }
    text('' + (v + 1), lx, ly + 22, F3N, 12, V3C.dim, out ? 0.4 : 1, 0.5, 0);
  }

  // PITCH: glide, bend (and how much it moves the filter), tune
  v3title(510, 760, T0 + 12, 'PITCH');
  v3knob('glide', 566, T0 + 100, 28, 'GLIDE', T0 + 158); v3knob('bendv', 654, T0 + 70, 15, 'BEND', T0 + 100); v3knob('bendf', 726, T0 + 70, 15, 'BEND › FILT', T0 + 100);
  v3knob('tune', 690, T0 + 162, 15, 'TUNE', T0 + 192);

  // OUTPUT: volume, velocity to the amplifier, the stereo spread, AGE (the voices' own small differences) and its set
  v3title(800, 1076, T0 + 12, 'OUTPUT');
  v3knob('vol', 850, T0 + 100, 28, 'VOLUME', T0 + 158); v3knob('vela', 950, T0 + 70, 15, 'VEL › AMP', T0 + 100); v3knob('spread', 1036, T0 + 70, 15, 'SPREAD', T0 + 100);
  v3knob('age', 950, T0 + 162, 15, 'AGE', T0 + 192);
  v3stepper('ags', 'ageset', 1000, T0 + 147, 76, 28, spec.ageset.e.map(function (s) { return 'SET ' + s; }), spec.ageset.e.map(function (s) { return 'Set ' + s; }));
  // the effects: chorus, delay, reverb
  var EY = V3EY;
  v3title(24, 200, EY + 6, 'CHORUS');
  v3seg('sw:cho', 'cho', 24, EY + 20, 176, 32, ['OFF', 'I', 'II'], 4);

  var dx = 240, dw = 456, don = vals.dlyon > 0.5;
  v3title(dx, dx + dw, EY + 6, 'DELAY');
  p5tog('dlyon', dx, EY + 20, 84, 32, 'ON'); v3stepper('dlt', 'dlydiv', dx + 94, EY + 20, 128, 32, spec.dlydiv.e, spec.dlydiv.e); p5tog('dlypp', dx + 232, EY + 20, 132, 32, 'PING-PONG');
  [['dlyfb', 'FEEDBACK'], ['dlymix', 'MIX'], ['dlytone', 'TONE']].forEach(function (q, j) { v3knob(q[0], dx + dw / 3 * (j + 0.5), EY + 114, 16, q[1], EY + 148, { dim: !don }); });

  var rx = 736, rw = 340, ron = vals.revon > 0.5;
  v3title(rx, rx + rw, EY + 6, 'REVERB');
  p5tog('revon', rx, EY + 20, 84, 32, 'ON');
  [['revsize', 'SIZE'], ['revdamp', 'DAMP'], ['revmix', 'MIX']].forEach(function (q, j) { v3knob(q[0], rx + rw / 3 * (j + 0.5), EY + 114, 16, q[1], EY + 148, { dim: !ron }); });
}
