// STS-P5 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-P5 plugin face, v3 — the P5's own part of the line's plugin layer (ui/src/sts-pro.js): its colours (old gold on
// the screen), its Quick Controls, the engine's own numbers for what the screen draws (the oscillators' waves, the
// 4-pole filter, the RC envelopes, the cutoff the filter envelope reaches), the modulation's sources and destinations,
// the overlays that follow the touch, and its hooks. The pages are ui/src/p5-v3.js. ui/build.mjs appends this file
// after the device's code (ui/src/device.js: the brain and the presets) and sts-pro.js, before the kit.
var V3P = { name: 'P5', screen: '#e2b45c', deep: '#a8771f', light: '#ffe2a8', dim: '#b08a45', led: '#f2a93a', dimAcid: '#8f7232', light2: '#ffe2a8' };
var V3PAGES = [['SOUND', 0], ['MOD', 2], ['PLAY', 3]], PAGES = V3PAGES;

var QC_DEFAULT = ['cut', 'res', 'fenv', 'e2r', 'vol'], QC = QC_DEFAULT.slice();
var QC_CHOICES = ['a_frq', 'a_pw', 'b_frq', 'b_fn', 'b_pw', 'lv_a', 'lv_b', 'lv_n', 'cut', 'res', 'fenv', 'kbd', 'e1a', 'e1d', 'e1s', 'e1r', 'e2a', 'e2d', 'e2s', 'e2r', 'pm_env', 'pm_osc', 'wm_src', 'wm_amt', 'lf_rt', 'glide', 'udet', 'age', 'spread', 'vol', 'tune'];
var QC_NAMES = { a_frq: 'VCO A frequency', a_pw: 'VCO A width', b_frq: 'VCO B frequency', b_fn: 'VCO B fine', b_pw: 'VCO B width', lv_a: 'Mixer VCO A', lv_b: 'Mixer VCO B', lv_n: 'Noise',
  cut: 'Cutoff', res: 'Resonance', fenv: 'Filter env amount', kbd: 'Keyboard follow', e1a: 'Filter attack', e1d: 'Filter decay', e1s: 'Filter sustain', e1r: 'Filter release',
  e2a: 'Amp attack', e2d: 'Amp decay', e2s: 'Amp sustain', e2r: 'Amp release', pm_env: 'Poly-mod env', pm_osc: 'Poly-mod VCO B', wm_src: 'Wheel-mod source', wm_amt: 'Wheel-mod amount',
  lf_rt: 'LFO rate', glide: 'Glide', udet: 'Unison detune', age: 'Age', spread: 'Spread', vol: 'Volume', tune: 'Tune' };
var QC_GROUPS = [['Oscillators', ['a_frq', 'a_pw', 'b_frq', 'b_fn', 'b_pw', 'lv_a', 'lv_b', 'lv_n']], ['Filter', ['cut', 'res', 'fenv', 'kbd']], ['Envelopes', ['e1a', 'e1d', 'e1s', 'e1r', 'e2a', 'e2d', 'e2s', 'e2r']],
  ['Mod', ['pm_env', 'pm_osc', 'wm_src', 'wm_amt', 'lf_rt']], ['Play', ['glide', 'udet', 'age', 'spread', 'tune', 'vol']]];
var V3QCLAB = { a_frq: 'FREQ A', a_pw: 'WIDTH A', b_frq: 'FREQ B', b_fn: 'FINE B', b_pw: 'WIDTH B', lv_a: 'MIX A', lv_b: 'MIX B', lv_n: 'NOISE', cut: 'CUTOFF', res: 'RESONANCE', fenv: 'ENV AMOUNT', kbd: 'KEYBOARD',
  e1a: 'F ATTACK', e1d: 'F DECAY', e1s: 'F SUSTAIN', e1r: 'F RELEASE', e2a: 'AMP ATTACK', e2d: 'AMP DECAY', e2s: 'AMP SUSTAIN', e2r: 'AMP RELEASE', pm_env: 'PM ENV', pm_osc: 'PM VCO B',
  wm_src: 'WM SOURCE', wm_amt: 'WM AMOUNT', lf_rt: 'LFO RATE', glide: 'GLIDE', udet: 'DETUNE', age: 'AGE', spread: 'SPREAD', vol: 'VOLUME', tune: 'TUNE' };

/** the effective value the engine plays now, in the parameter's units (the cyan arc): the lead voice's cutoff */
function modNow(k) {
  var lv = leadVoice(); if (lv < 0) return null;
  if (k === 'cut') return eng.v[lv].fco * 10;   // the engine reports octaves over 16 Hz; CUTOFF is 10 octaves over 100
  return null;
}

// ---- the engine's numbers, for drawing only -----------------------------------------------------------
/** the RC envelope n (1 filter, 2 amp) t seconds after the key: the attack aims at 1.25 and lands on 1 at its time; the
 *  decay falls −60 dB at its time toward the sustain */
function p5times(n) { var p = 'e' + n; return { a: 0.001 * Math.pow(5000, vals[p + 'a'] / 100), d: 0.002 * Math.pow(7500, vals[p + 'd'] / 100), s: vals[p + 's'] / 100, r: 0.002 * Math.pow(7500, vals[p + 'r'] / 100) }; }
function p5env(n, t) { var e = p5times(n); if (t < e.a) return Math.min(1, 1.25 * (1 - Math.exp(-t / (0.62 * e.a)))); return e.s + (1 - e.s) * Math.exp(-(t - e.a) / (0.145 * e.d)); }
/** the cutoff (Hz) for a note and the filter envelope's level: CUTOFF + ENV AMOUNT × 10 octaves + the keyboard's follow */
function p5cutAt(note, env) { var o = shown.cut / 10 + shown.fenv / 10 * env + shown.kbd / 100 * (note - 60) / 12; return Math.min(16 * Math.pow(2, Math.max(0, Math.min(11, o))), 21000); }
/** the 4-pole ladder's response at f for a cutoff fc (the engine's loop gain and its passband compensation): [re, im] */
function p5ladder(f, fc, res) {
  var K = Math.min(3.9, 4.6 * res * res), x = f / fc, ar = 1 - x * x, ai = 2 * x, br = ar * ar - ai * ai + K, bi = 2 * ar * ai, d = br * br + bi * bi, g0 = 1 + 0.12 * K;
  return [g0 * br / d, -g0 * bi / d];
}
function p5ladderDb(f, fc, res) { var h = p5ladder(f, fc, res); return 10 * Math.log(h[0] * h[0] + h[1] * h[1]) / Math.LN10; }
/** VCO A and VCO B: which waves are on, in words */
function p5oscName(o) {
  var on = o === 'a' ? [['a_saw', 'SAW'], ['a_pul', 'PULSE']] : [['b_saw', 'SAW'], ['b_tri', 'TRI'], ['b_pul', 'PULSE']], l = on.filter(function (q) { return vals[q[0]] > 0.5; }).map(function (q) { return q[1]; });
  return l.length ? l.join(' + ') : 'OFF';
}
/** one oscillator's sample at phase p (the engine's shapes: a rising saw, a pulse high for the last part of the cycle) */
function p5osc(o, p) {
  var s = 0, wd = 0.03 + 0.94 * clamp01(shown[o + '_pw'] / 100);
  if (vals[o + '_saw'] > 0.5) s += 2 * p - 1;
  if (o === 'b' && vals.b_tri > 0.5) s += 1 - 4 * Math.abs(p - 0.5);
  if (vals[o + '_pul'] > 0.5) s += p >= 1 - wd ? 1 : -1;
  return s;
}
/** VCO B's frequency over VCO A's for a note (LO FREQ: a fixed sub-audio rate; KEYBOARD off: B stays at C3's pitch) */
function p5ratio(note) {
  var fa = 440 * Math.pow(2, (note + shown.a_frq - 69) / 12);
  var fb = vals.b_low > 0.5 ? 0.5 * Math.pow(2, (shown.b_frq + 12) / 4.5) : 440 * Math.pow(2, ((vals.b_key > 0.5 ? note : 60) + shown.b_frq + shown.b_fn / 200 - 69) / 12);
  return { fa: fa, r: fb / fa };
}
/** the mixer's output over two cycles of VCO A (sync: A restarts with every cycle of B), and its spectrum (256 points) */
var P5N = 256, P5S = { key: '', re: null, im: null, peak: 1, fa: 110, wave: null };
function p5fft(re, im, inv) {
  var n = re.length, i, j = 0, k, len, t;
  for (i = 1; i < n; i++) { var bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
  for (len = 2; len <= n; len <<= 1) {
    var ang = 2 * Math.PI / len * (inv ? 1 : -1), wr = Math.cos(ang), wi = Math.sin(ang), h = len >> 1;
    for (i = 0; i < n; i += len) { var cr = 1, ci = 0; for (k = 0; k < h; k++) { var a = i + k, b = a + h, xr = re[b] * cr - im[b] * ci, xi = re[b] * ci + im[b] * cr; re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi; t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t; } }
  }
  if (inv) for (i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
}
function p5mix(note) {
  var key = [Math.round(note), shown.a_frq, vals.a_saw, vals.a_pul, shown.a_pw, vals.hsync, shown.b_frq, shown.b_fn, vals.b_saw, vals.b_tri, vals.b_pul, shown.b_pw, vals.b_low, vals.b_key, shown.lv_a, shown.lv_b, shown.lv_n].map(function (v) { return Math.round(v * 20); }).join(',');
  if (key === P5S.key) return P5S;
  var rt = p5ratio(Math.round(note)), r = rt.r, re = new Float64Array(P5N), im = new Float64Array(P5N), la = shown.lv_a / 100, lb = shown.lv_b / 100, ln = shown.lv_n / 100, seed = 90127, pk = 1e-6, i;
  for (i = 0; i < P5N; i++) {
    var t = 2 * i / P5N, pb = (t * r) % 1, pa = vals.hsync > 0.5 ? ((pb / r) % 1) : t % 1;
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    re[i] = la * p5osc('a', pa) + lb * p5osc('b', pb) + ln * 1.4 * (seed / 0x3fffffff - 1);
    pk = Math.max(pk, Math.abs(re[i]));
  }
  P5S.wave = Float64Array.from(re); p5fft(re, im, false);
  P5S.key = key; P5S.re = re; P5S.im = im; P5S.peak = pk; P5S.fa = rt.fa; return P5S;
}
/** the mix through the filter at a cutoff: the time signal (the screen's slices, the voices' scopes) */
function p5through(S, fc, res) {
  var re = new Float64Array(P5N), im = new Float64Array(P5N), half = P5N / 2;
  for (var k = 0; k < P5N; k++) {
    var kk = k <= half ? k : k - P5N, h = p5ladder(Math.abs(kk) * S.fa / 2, fc, res), hi = kk < 0 ? -h[1] : h[1];
    re[k] = S.re[k] * h[0] - S.im[k] * hi; im[k] = S.re[k] * hi + S.im[k] * h[0];
  }
  p5fft(re, im, true); return re;
}
/** an envelope on one honest time axis: each stage as wide as it lasts (decay and release to −60 dB), the sustain a band */
var P5SUS = 0.16;
function p5envGeom(n, x, w) {
  var e = p5times(n), tot = Math.max(1e-4, e.a + e.d + e.r), W = w * (1 - P5SUS), xa = x + W * e.a / tot, xd = xa + W * e.d / tot, xk = xd + w * P5SUS, xr = xk + W * e.r / tot;
  return { e: e, x0: x, xa: xa, xd: xd, xk: xk, xr: xr };
}
/** the envelope's curve as points (the RC shapes, not straight lines), Y maps a level */
function p5envPts(n, G, Y) {
  var e = G.e, pts = [], i;
  for (i = 0; i <= 16; i++) { var ta = e.a * i / 16; pts.push([G.x0 + (G.xa - G.x0) * i / 16, Y(Math.min(1, 1.25 * (1 - Math.exp(-ta / (0.62 * e.a)))))]); }
  for (i = 1; i <= 24; i++) pts.push([G.xa + (G.xd - G.xa) * i / 24, Y(e.s + (1 - e.s) * Math.exp(-6.9 * i / 24))]);
  pts.push([G.xk, Y(e.s)]);
  for (i = 1; i <= 24; i++) pts.push([G.xk + (G.xr - G.xk) * i / 24, Y(e.s * Math.exp(-6.9 * i / 24))]);
  return pts;
}

// ---- the modulation: two sources (POLY-MOD, WHEEL-MOD), five destinations; a cable is a switch that is on -----------------------
var P5DST = [['fa', 'FREQ A'], ['fb', 'FREQ B'], ['pwa', 'PW A'], ['pwb', 'PW B'], ['flt', 'FILTER']];
var P5SRC = [['pm', 'POLY-MOD'], ['wm', 'WHEEL-MOD']];
/** the switch for a source → destination (null: the instrument has no such route — POLY-MOD reaches A and the filter only) */
function p5route(si, di) { var s = P5SRC[si][0], d = P5DST[di][0]; if (s === 'pm' && (d === 'fb' || d === 'pwb')) return null; return s + '_' + d; }
function p5srcAmt(si) { return si === 0 ? Math.max(vals.pm_env, vals.pm_osc) / 100 : vals.wm_amt / 100; }
function p5routes() { var out = []; P5SRC.forEach(function (s, si) { P5DST.forEach(function (d, di) { var k = p5route(si, di); if (k && vals[k] > 0.5) out.push([si, di, k]); }); }); return out; }

// ---- the overlays that follow the touch: the filter, an envelope, the oscillators ------------------------------------------------
function v3ProductTouchKind(k) {
  if (k === 'cut' || k === 'res' || k === 'kbd' || k === 'fenv' || k === 'velf') return 'filter';
  if (/^e1[adsr]$/.test(k)) return 'env1'; if (/^e2[adsr]$/.test(k)) return 'env2';
  if (/^(a|b)_(frq|fn|pw)$/.test(k) || /^lv_/.test(k)) return 'osc';
  return 'readout';
}
function v3ProductTouch(tc, H) {
  var k = tc.key, kind = tc.kind, x0 = H.x0, y0 = H.y0, w0 = H.w0, head = H.head, legend = H.legend, hotLab = H.hotLab, lv = leadVoice(), x, y, w, h, i;
  if (kind === 'filter') {
    x = x0 + 70; w = w0 - 140; y = y0 + 62; h = 112;
    var note = lv >= 0 ? eng.v[lv].pitch : 60, fc = p5cutAt(note, 0), reach = p5cutAt(note, 1), res = shown.res / 100;
    var Y = function (dbv) { return y + h * (24 - Math.max(-48, Math.min(24, dbv))) / 72; }, X = function (f) { return x + w * Math.log(Math.max(20, Math.min(20000, f)) / 20) / Math.log(1000); }, pts = [];
    [0, -24].forEach(function (dbv) { hline(x, x + w, Y(dbv), V3C.amber, 0.12); text(dbv + ' dB', x - 8, Y(dbv) + 4, F3NM, 11, V3C.amberText, 1, 1, 0); });
    [100, 1000, 10000].forEach(function (f) { vline(X(f), y, y + h, V3C.amber, 0.08); text(f >= 1000 ? f / 1000 + 'k' : '' + f, X(f), y + h + 16, F3NM, 11, V3C.amberText, 1, 0.5, 0); });
    if (Math.abs(shown.fenv) > 0.5) {   // how far the filter envelope opens it
      var xa = X(fc), xb = X(reach); fillBox(Math.min(xa, xb), y + h - 6, Math.max(2, Math.abs(xb - xa)), 4, 1, V3C.cyan, 0.5);
      var right = xb > x + w - 120; text('ENV › ' + hz(reach).toUpperCase(), right ? xb - 8 : xb + 8, y + h - 10, F3NM, 11, V3C.cyan, 0.85, right ? 1 : 0, 0);
    }
    for (i = 0; i <= 200; i++) { var f = 20 * Math.pow(1000, i / 200); pts.push([X(f), Y(p5ladderDb(f, fc, res))]); }
    v3path(pts); g.line_to(x + w, y + h); g.line_to(x, y + h); g.close_path(); vgrad(y, y + h, [[0, V3C.amber, 0.3], [1, V3C.amber, 0]]); g.fill();
    v3path(pts); glowOn(V3C.amber, 6, 0.8); rgba(V3C.amber, 1); g.set_line_width(2.6); g.set_line_join('round'); g.stroke(); glowOff();
    var xc = X(fc); for (var dy = y; dy < y + h; dy += 7) vline(xc, dy, Math.min(y + h, dy + 3), V3C.amber, 0.5);
    v3circle(xc, Y(p5ladderDb(fc, fc, res)), 5); rgba(BLACK, 1); g.fill_preserve(); glowOn(V3C.amber, 3, 0.9); rgba(V3C.amber, 1); g.set_line_width(2); g.stroke(); glowOff();
    if (lv >= 0) {   // the lead voice's own response, thin cyan, and its cutoff
      var fn = 16 * Math.pow(2, eng.v[lv].fco), lp = []; for (i = 0; i <= 200; i++) { var f3 = 20 * Math.pow(1000, i / 200); lp.push([X(f3), Y(p5ladderDb(f3, fn, res))]); }
      v3path(lp); rgba(V3C.cyan, 0.75); g.set_line_width(1.4); g.stroke();
      v3circle(X(fn), Y(p5ladderDb(fn, fn, res)), 4); glowOn(V3C.cyan, 3, 0.9); rgba(V3C.cyan, 1); g.fill(); glowOff(); dirty = true;
    }
    head('FILTER'); legend([['cut', 'CUT', fmt('cut', vals.cut)], ['res', 'RES', fmt('res', vals.res)], ['fenv', 'ENV', fmt('fenv', vals.fenv)], ['kbd', 'KBD', fmt('kbd', vals.kbd)], ['velf', 'VEL', fmt('velf', vals.velf)]]);
    return true;
  }
  if (kind === 'env1' || kind === 'env2') {
    var n = +kind.slice(3), st = k.charAt(2); x = x0 + 70; w = w0 - 140; y = y0 + 68; h = 108;
    var G = p5envGeom(n, x, w), Ye = function (l) { return y + h - (h - 6) * l - 3; }, EP = p5envPts(n, G, Ye), seg = { a: [0, 16], d: [16, 40], s: [40, 41], r: [41, 65] }[st] || [0, 16];
    fillBox(G.xd, y, G.xk - G.xd, h, 2, V3C.cyan, 0.07); text('SUSTAIN', (G.xd + G.xk) / 2, y + h - 10, F3B, 11, V3C.cyan, 0.7, 0.5, 1.2);
    v3path(EP); g.line_to(G.xr, y + h); g.line_to(x, y + h); g.close_path(); vgrad(y, y + h, [[0, V3C.amber, 0.32], [1, V3C.amber, 0.02]]); g.fill();
    v3path(EP); glowOn(V3C.amber, 6, 0.8); rgba(V3C.amber, 1); g.set_line_width(2.6); g.set_line_join('round'); g.stroke(); glowOff();
    v3path(EP.slice(seg[0], seg[1] + 1)); glowOn(V3C.cream, 3, 0.8); rgba(V3C.cream, 1); g.set_line_width(3.2); g.set_line_cap('round'); g.stroke(); glowOff();
    [[G.xa, Ye(1)], [G.xd, Ye(G.e.s)], [G.xk, Ye(G.e.s)], [G.xr, Ye(0)]].forEach(function (q) { v3circle(q[0], q[1], 4.2); rgba(BLACK, 1); g.fill_preserve(); rgba(V3C.amber, 1); g.set_line_width(2); g.stroke(); });
    var L = st === 'a' ? (G.xa - x > 90 ? [G.xa - 12, Ye(1) - 2, 1] : [G.xa + 12, Ye(1) + 14, 0]) : st === 'd' ? [G.xd + 12, Ye(G.e.s) - 12, 0] : st === 's' ? [(G.xd + G.xk) / 2, Ye(G.e.s) - 12, 0.5] : [G.xr - 12, Ye(0) - 12, 1];
    hotLab(L[0], L[1], H.val, L[2]);
    if (lv >= 0 && n === 2 && eng.v[lv].env > 0.003) { v3circle(x + w + 8, Ye(clamp01(eng.v[lv].env)), 3.5); rgba(V3C.cyan, 1); g.fill(); dirty = true; }
    var p = 'e' + n; head(n === 1 ? 'FILTER ENV' : 'AMP ENV'); legend([[p + 'a', 'A', fmt(p + 'a', vals[p + 'a'])], [p + 'd', 'D', fmt(p + 'd', vals[p + 'd'])], [p + 's', 'S', fmt(p + 's', vals[p + 's'])], [p + 'r', 'R', fmt(p + 'r', vals[p + 'r'])]]);
    return true;
  }
  if (kind === 'osc') {   // the mixer's output over two cycles of VCO A, as the oscillators make it (before the filter)
    var S = p5mix(lv >= 0 ? eng.v[lv].pitch : 48), wv = S.wave, ow = [];
    x = x0 + 120; w = w0 - 240; y = y0 + 66; h = 112;
    hline(x, x + w, y + h / 2, V3C.amber, 0.2);
    for (i = 0; i < P5N; i++) ow.push([x + w * i / (P5N - 1), y + h / 2 - (h / 2 - 6) * wv[i] / Math.max(1, S.peak)]);
    v3path(ow); glowOn(V3C.amber, 6, 0.8); rgba(V3C.amber, 1); g.set_line_width(2.2); g.set_line_join('round'); g.stroke(); glowOff();
    head(k.charAt(0) === 'b' ? 'VCO B' : k.indexOf('lv_') === 0 ? 'MIXER' : 'VCO A');
    legend([['a_frq', 'A', fmt('a_frq', vals.a_frq)], ['b_frq', 'B', fmt('b_frq', vals.b_frq)], ['b_fn', 'FINE', fmt('b_fn', vals.b_fn)], ['lv_a', 'MIX A', fmt('lv_a', vals.lv_a)], ['lv_b', 'MIX B', fmt('lv_b', vals.lv_b)], ['lv_n', 'NOISE', fmt('lv_n', vals.lv_n)]]);
    return true;
  }
  return false;
}

// ---- the P5's hooks into the line's plugin layer (ui/src/sts-pro.js) ------------------------------------------------------------
function productPage() { if (page === 0) v3Page(p5SoundScreen, p5SoundDeck); else if (page === 2) v3Page(p5ModScreen, p5ModDeck); else v3Page(p5PlayScreen, p5PlayDeck); }
function productPanelOpen() { return false; }
/** the P5's own regions: the filter on the screen (drag: sideways CUTOFF, up / down RESONANCE), a cable's end, a cable */
function productClick(r, x, y, cmd, sh) {
  if (r.kind === 'fscr') { gestureStart(); drag = { id: 'fscr', x: x, y: y, c: vals.cut, e: vals.res, w: r.w }; v3ShowTouch('cut'); return true; }
  if (r.kind === 'mnode') { gestureStart(); drag = { id: 'mlink', side: r.side, i: r.i, x: x, y: y }; dirty = true; return true; }
  if (r.kind === 'mcable') { gestureStart(); setVal(r.k, 0); gestureEnd(); showOverlay('ROUTE OFF', P5SRC[r.si][1] + ' → ' + P5DST[r.di][1]); dirty = true; return true; }
  return false;
}
function productDrag(x, y, but, cmd, sh) {
  if (drag.id === 'fscr') {
    if (!but) { drag = null; gestureEnd(); v3EndTouch(); dirty = true; return true; }
    setVal('cut', Math.max(0, Math.min(100, drag.c + (x - drag.x) / drag.w * 99.7 / (sh ? 6 : 1)))); setVal('res', Math.max(0, Math.min(100, drag.e + (drag.y - y) * (sh ? 0.1 : 0.6))));
    v3ShowTouch(Math.abs(x - drag.x) >= Math.abs(y - drag.y) ? 'cut' : 'res'); return true;
  }
  if (drag.id === 'mlink') {   // let go on a point on the other side → that switch on
    if (but) { drag.x = x; drag.y = y; dirty = true; return true; }
    var tr = hit(x, y), lk = drag; drag = null;
    if (tr && tr.kind === 'mnode' && tr.side !== lk.side) {
      var si = lk.side === 's' ? lk.i : tr.i, di = lk.side === 's' ? tr.i : lk.i, rk = p5route(si, di);
      if (rk) { setVal(rk, 1); showOverlay('ROUTE', P5SRC[si][1] + ' → ' + P5DST[di][1]); }
      else showOverlay(P5SRC[si][1], 'reaches FREQ A, PW A and the FILTER');
    }
    gestureEnd(); dirty = true; return true;
  }
  return false;
}
var TIPP5 = { 'fscr': ['Filter', 'Drag sideways for CUTOFF, up or down for RESONANCE (Shift: finer)'] };
function productTip(id) {
  if (id.indexOf('bt:') === 0) return [{ 0: 'SOUND', 2: 'MOD', 3: 'PLAY' }[+id.slice(3)], { 0: 'The oscillators, the mixer, the filter and the two envelopes', 2: 'Poly-mod, wheel-mod and the LFO: drag a source onto a destination on the screen', 3: 'Voices, pitch, output and the effects' }[+id.slice(3)]];
  if (id.indexOf('mn:') === 0) { var s = id.charAt(3) === 's', i = +id.slice(5); return [s ? P5SRC[i][1] : P5DST[i][1], s ? 'Drag it onto a destination to switch that route on' : 'Drag it onto a source to switch that route on']; }
  if (id.indexOf('mc:') === 0) { var q = id.slice(3).split(':'); return [P5SRC[+q[0]][1] + ' → ' + P5DST[+q[1]][1], 'Click to switch this route off']; }
  if (TIPP5[id]) return TIPP5[id];
  return undefined;
}
