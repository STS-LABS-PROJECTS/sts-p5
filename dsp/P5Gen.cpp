// STS-P5 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The voice engine: written first in GenExpr for the instrument's Max for Live version and translated to C++; this is
// now its source. tools/p5-render.cpp renders it without a host (see the README).
#include "P5Gen.h"
#include <cstring>
#include <cmath>
#include <algorithm>

static inline double gx_min(double a, double b) { return a < b ? a : (b < a ? b : a); }
static inline double gx_max(double a, double b) { return a > b ? a : (b > a ? b : a); }
static inline double gx_sign(double x) { return x > 0 ? 1.0 : x < 0 ? -1.0 : x; }
static inline double gx_clamp(double x, double a, double b) { return x < a ? a : x > b ? b : x; }
static inline double gx_mix(double a, double b, double t) { return a + (b - a) * t; }
static inline double gx_fract(double x) { return x - std::floor(x); }
static inline double gx_fixdenorm(double x) { return std::fabs(x) < 1e-30 ? 0.0 : x; }
static inline double gx_fixnan(double x) { return std::isfinite(x) ? x : 0.0; }
static inline double gx_peek(const GxBuf& b, double i, double c = 0)
{
  const double fi = std::floor(i), fc = std::floor(c);
  if (!b.data || fi < 0 || fi >= b.len || fc < 0 || fc >= b.ch) return 0.0;
  return b.data[(int) fc * b.len + (int) fi];
}
static inline void gx_poke(GxBuf& b, double v, double i, double c = 0)
{
  const double fi = std::floor(i), fc = std::floor(c);
  if (!b.data || fi < 0 || fi >= b.len || fc < 0 || fc >= b.ch) return;
  b.data[(int) fc * b.len + (int) fi] = v;
}
static inline double gx_dim(const GxBuf& b) { return b.data ? b.len : 0; }
static inline double gx_channels(const GxBuf& b) { return b.data ? b.ch : 0; }

static double f_sat(double v_x)
{
return (((((v_x) > ((3.0))) ? 1.0 : 0.0)) ? ((1.0)) : (((((((v_x) < ((-(3.0)))) ? 1.0 : 0.0)) ? ((-(1.0))) : ((((v_x * (((27.0) + (v_x * v_x))))) / (((27.0) + (((9.0) * v_x) * v_x)))))))));
return 0;
}

static double f_blep(double v_t, double v_dt)
{
  double v_r = 0, v_u = 0;
v_r = (0.0);
if ((((v_t) < (v_dt)) ? 1.0 : 0.0)) {
v_u = (v_t / v_dt);
v_r = (((v_u + v_u) - (v_u * v_u)) - (1.0));
} else if ((((v_t) > (((1.0) - v_dt))) ? 1.0 : 0.0)) {
v_u = (((v_t - (1.0))) / v_dt);
v_r = ((((v_u * v_u) + v_u) + v_u) + (1.0));
}
return v_r;
return 0;
}

static double f_sel8(double v_i, double v_a, double v_b, double v_c, double v_d, double v_e2, double v_f, double v_g, double v_h)
{
return (((((v_i) < ((0.5))) ? 1.0 : 0.0)) ? (v_a) : (((((((v_i) < ((1.5))) ? 1.0 : 0.0)) ? (v_b) : (((((((v_i) < ((2.5))) ? 1.0 : 0.0)) ? (v_c) : (((((((v_i) < ((3.5))) ? 1.0 : 0.0)) ? (v_d) : (((((((v_i) < ((4.5))) ? 1.0 : 0.0)) ? (v_e2) : (((((((v_i) < ((5.5))) ? 1.0 : 0.0)) ? (v_f) : (((((((v_i) < ((6.5))) ? 1.0 : 0.0)) ? (v_g) : (v_h))))))))))))))))))));
return 0;
}

static double f_softlim(double v_x)
{
  double v_a = 0;
v_a = std::fabs(v_x);
return (((((v_a) <= ((0.7))) ? 1.0 : 0.0)) ? (v_x) : ((((((((v_x) > ((0.0))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))) * (((0.7) + ((0.3) * std::tanh((((v_a - (0.7))) / (0.3)))))))));
return 0;
}

static const char* const kParamNames[71] = { "a_frq", "a_saw", "a_pul", "a_pw", "hsync", "b_frq", "b_fn", "b_saw", "b_tri", "b_pul", "b_pw", "b_low", "b_key", "lv_a", "lv_b", "lv_n", "pm_env", "pm_osc", "pm_fa", "pm_pwa", "pm_flt", "wm_src", "wm_amt", "wm_fa", "wm_fb", "wm_pwa", "wm_pwb", "wm_flt", "lf_rt", "lf_saw", "lf_tri", "lf_sq", "cut", "res", "kbd", "fenv", "e1a", "e1d", "e1s", "e1r", "e2a", "e2d", "e2s", "e2r", "glide", "velf", "vela", "age", "ageset", "tune", "bend", "bendv", "bendf", "wheel", "spread", "vol", "voices", "udet", "ugain", "cho", "tempo", "dlyon", "dlydiv", "dlyfb", "dlymix", "dlytone", "dlypp", "revon", "revsize", "revdamp", "revmix" };
static const double kParamMin[71] = { -24, 0.0, 0.0, 0.0, 0.0, -24, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 20.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0 };
static const double kParamMax[71] = { 36.0, 1.0, 1.0, 1.0, 1.0, 36.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 3.0, 1.0, 1.0, 12.0, 1.0, 1.0, 1.0, 2.0, 8.0, 1.0, 1.0, 2.0, 999.0, 1.0, 7.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0 };

P5Gen::P5Gen()
{
  s_vs.assign((size_t) 192 * 1, 0.0); b_vs.data = s_vs.data(); b_vs.len = 192; b_vs.ch = 1;
  s_ag.assign((size_t) 160 * 1, 0.0); b_ag.data = s_ag.data(); b_ag.len = 160; b_ag.ch = 1;
  s_firl.assign((size_t) 94 * 1, 0.0); b_firl.data = s_firl.data(); b_firl.len = 94; b_firl.ch = 1;
  s_firr.assign((size_t) 94 * 1, 0.0); b_firr.data = s_firr.data(); b_firr.len = 94; b_firr.ch = 1;
  s_chb.assign((size_t) 4096 * 1, 0.0); b_chb.data = s_chb.data(); b_chb.len = 4096; b_chb.ch = 1;
  s_dyl.assign((size_t) 192000 * 1, 0.0); b_dyl.data = s_dyl.data(); b_dyl.len = 192000; b_dyl.ch = 1;
  s_dyr.assign((size_t) 192000 * 1, 0.0); b_dyr.data = s_dyr.data(); b_dyr.len = 192000; b_dyr.ch = 1;
  s_rv0.assign((size_t) 8192 * 1, 0.0); b_rv0.data = s_rv0.data(); b_rv0.len = 8192; b_rv0.ch = 1;
  s_rv1.assign((size_t) 8192 * 1, 0.0); b_rv1.data = s_rv1.data(); b_rv1.len = 8192; b_rv1.ch = 1;
  s_rv2.assign((size_t) 8192 * 1, 0.0); b_rv2.data = s_rv2.data(); b_rv2.len = 8192; b_rv2.ch = 1;
  s_rv3.assign((size_t) 8192 * 1, 0.0); b_rv3.data = s_rv3.data(); b_rv3.len = 8192; b_rv3.ch = 1;
  s_apa.assign((size_t) 2048 * 1, 0.0); b_apa.data = s_apa.data(); b_apa.len = 2048; b_apa.ch = 1;
  s_apb.assign((size_t) 2048 * 1, 0.0); b_apb.data = s_apb.data(); b_apb.len = 2048; b_apb.ch = 1;
}

void P5Gen::reset(double fs)
{
  fs_ = fs; ns_ = 2463534242u;
  g_a_frq = 0.0;
  g_a_saw = 1.0;
  g_a_pul = 0.0;
  g_a_pw = 0.5;
  g_hsync = 0.0;
  g_b_frq = 0.0;
  g_b_fn = 0.1;
  g_b_saw = 1.0;
  g_b_tri = 0.0;
  g_b_pul = 0.0;
  g_b_pw = 0.5;
  g_b_low = 0.0;
  g_b_key = 1.0;
  g_lv_a = 0.8;
  g_lv_b = 0.8;
  g_lv_n = 0.0;
  g_pm_env = 0.0;
  g_pm_osc = 0.0;
  g_pm_fa = 0.0;
  g_pm_pwa = 0.0;
  g_pm_flt = 0.0;
  g_wm_src = 0.0;
  g_wm_amt = 0.0;
  g_wm_fa = 1.0;
  g_wm_fb = 1.0;
  g_wm_pwa = 0.0;
  g_wm_pwb = 0.0;
  g_wm_flt = 0.0;
  g_lf_rt = 0.55;
  g_lf_saw = 0.0;
  g_lf_tri = 1.0;
  g_lf_sq = 0.0;
  g_cut = 0.62;
  g_res = 0.0;
  g_kbd = 1.0;
  g_fenv = 0.3;
  g_e1a = 0.0;
  g_e1d = 0.45;
  g_e1s = 0.4;
  g_e1r = 0.35;
  g_e2a = 0.0;
  g_e2d = 0.5;
  g_e2s = 1.0;
  g_e2r = 0.35;
  g_glide = 0.0;
  g_velf = 0.0;
  g_vela = 0.3;
  g_age = 0.3;
  g_ageset = 0.0;
  g_tune = 0.0;
  g_bend = 0.0;
  g_bendv = 2.0;
  g_bendf = 0.0;
  g_wheel = 0.0;
  g_spread = 0.3;
  g_vol = 1.0;
  g_voices = 8.0;
  g_udet = 0.0;
  g_ugain = 1.0;
  g_cho = 0.0;
  g_tempo = 120.0;
  g_dlyon = 0.0;
  g_dlydiv = 4.0;
  g_dlyfb = 0.35;
  g_dlymix = 0.25;
  g_dlytone = 0.55;
  g_dlypp = 1.0;
  g_revon = 0.0;
  g_revsize = 0.45;
  g_revdamp = 0.5;
  g_revmix = 0.22;
  g_cwi = 0.0;
  g_cph = 0.0;
  g_dwi = 0.0;
  g_dtime = 24000.0;
  g_dlpl = 0.0;
  g_dlpr = 0.0;
  g_rwi = 0.0;
  g_awi = 0.0;
  g_rl0 = 0.0;
  g_rl1 = 0.0;
  g_rl2 = 0.0;
  g_rl3 = 0.0;
  g_alive = 0.0;
  g_scpos = 0.0;
  g_inited = 0.0;
  g_firp = 0.0;
  g_lfph = 0.0;
  g_lfrn = 0.0;
  g_wnz = 0.0;
  std::fill(s_vs.begin(), s_vs.end(), 0.0);
  std::fill(s_ag.begin(), s_ag.end(), 0.0);
  std::fill(s_firl.begin(), s_firl.end(), 0.0);
  std::fill(s_firr.begin(), s_firr.end(), 0.0);
  std::fill(s_chb.begin(), s_chb.end(), 0.0);
  std::fill(s_dyl.begin(), s_dyl.end(), 0.0);
  std::fill(s_dyr.begin(), s_dyr.end(), 0.0);
  std::fill(s_rv0.begin(), s_rv0.end(), 0.0);
  std::fill(s_rv1.begin(), s_rv1.end(), 0.0);
  std::fill(s_rv2.begin(), s_rv2.end(), 0.0);
  std::fill(s_rv3.begin(), s_rv3.end(), 0.0);
  std::fill(s_apa.begin(), s_apa.end(), 0.0);
  std::fill(s_apb.begin(), s_apb.end(), 0.0);
}

const char* P5Gen::paramName(int i) { return i >= 0 && i < kNumParams ? kParamNames[i] : nullptr; }
int P5Gen::paramIndex(const char* name) const { for (int i = 0; i < kNumParams; i++) if (!std::strcmp(name, kParamNames[i])) return i; return -1; }
void P5Gen::setIndex(int i, double v)
{
  if (i < 0 || i >= kNumParams) return;
  v = v < kParamMin[i] ? kParamMin[i] : v > kParamMax[i] ? kParamMax[i] : v;   // Math.min(max, Math.max(min, v))
  switch (i) { case 0: g_a_frq = v; break; case 1: g_a_saw = v; break; case 2: g_a_pul = v; break; case 3: g_a_pw = v; break; case 4: g_hsync = v; break; case 5: g_b_frq = v; break; case 6: g_b_fn = v; break; case 7: g_b_saw = v; break; case 8: g_b_tri = v; break; case 9: g_b_pul = v; break; case 10: g_b_pw = v; break; case 11: g_b_low = v; break; case 12: g_b_key = v; break; case 13: g_lv_a = v; break; case 14: g_lv_b = v; break; case 15: g_lv_n = v; break; case 16: g_pm_env = v; break; case 17: g_pm_osc = v; break; case 18: g_pm_fa = v; break; case 19: g_pm_pwa = v; break; case 20: g_pm_flt = v; break; case 21: g_wm_src = v; break; case 22: g_wm_amt = v; break; case 23: g_wm_fa = v; break; case 24: g_wm_fb = v; break; case 25: g_wm_pwa = v; break; case 26: g_wm_pwb = v; break; case 27: g_wm_flt = v; break; case 28: g_lf_rt = v; break; case 29: g_lf_saw = v; break; case 30: g_lf_tri = v; break; case 31: g_lf_sq = v; break; case 32: g_cut = v; break; case 33: g_res = v; break; case 34: g_kbd = v; break; case 35: g_fenv = v; break; case 36: g_e1a = v; break; case 37: g_e1d = v; break; case 38: g_e1s = v; break; case 39: g_e1r = v; break; case 40: g_e2a = v; break; case 41: g_e2d = v; break; case 42: g_e2s = v; break; case 43: g_e2r = v; break; case 44: g_glide = v; break; case 45: g_velf = v; break; case 46: g_vela = v; break; case 47: g_age = v; break; case 48: g_ageset = v; break; case 49: g_tune = v; break; case 50: g_bend = v; break; case 51: g_bendv = v; break; case 52: g_bendf = v; break; case 53: g_wheel = v; break; case 54: g_spread = v; break; case 55: g_vol = v; break; case 56: g_voices = v; break; case 57: g_udet = v; break; case 58: g_ugain = v; break; case 59: g_cho = v; break; case 60: g_tempo = v; break; case 61: g_dlyon = v; break; case 62: g_dlydiv = v; break; case 63: g_dlyfb = v; break; case 64: g_dlymix = v; break; case 65: g_dlytone = v; break; case 66: g_dlypp = v; break; case 67: g_revon = v; break; case 68: g_revsize = v; break; case 69: g_revdamp = v; break; case 70: g_revmix = v; break; default: break; }
}
double P5Gen::getIndex(int i) const { switch (i) { case 0: return g_a_frq; case 1: return g_a_saw; case 2: return g_a_pul; case 3: return g_a_pw; case 4: return g_hsync; case 5: return g_b_frq; case 6: return g_b_fn; case 7: return g_b_saw; case 8: return g_b_tri; case 9: return g_b_pul; case 10: return g_b_pw; case 11: return g_b_low; case 12: return g_b_key; case 13: return g_lv_a; case 14: return g_lv_b; case 15: return g_lv_n; case 16: return g_pm_env; case 17: return g_pm_osc; case 18: return g_pm_fa; case 19: return g_pm_pwa; case 20: return g_pm_flt; case 21: return g_wm_src; case 22: return g_wm_amt; case 23: return g_wm_fa; case 24: return g_wm_fb; case 25: return g_wm_pwa; case 26: return g_wm_pwb; case 27: return g_wm_flt; case 28: return g_lf_rt; case 29: return g_lf_saw; case 30: return g_lf_tri; case 31: return g_lf_sq; case 32: return g_cut; case 33: return g_res; case 34: return g_kbd; case 35: return g_fenv; case 36: return g_e1a; case 37: return g_e1d; case 38: return g_e1s; case 39: return g_e1r; case 40: return g_e2a; case 41: return g_e2d; case 42: return g_e2s; case 43: return g_e2r; case 44: return g_glide; case 45: return g_velf; case 46: return g_vela; case 47: return g_age; case 48: return g_ageset; case 49: return g_tune; case 50: return g_bend; case 51: return g_bendv; case 52: return g_bendf; case 53: return g_wheel; case 54: return g_spread; case 55: return g_vol; case 56: return g_voices; case 57: return g_udet; case 58: return g_ugain; case 59: return g_cho; case 60: return g_tempo; case 61: return g_dlyon; case 62: return g_dlydiv; case 63: return g_dlyfb; case 64: return g_dlymix; case 65: return g_dlytone; case 66: return g_dlypp; case 67: return g_revon; case 68: return g_revsize; case 69: return g_revdamp; case 70: return g_revmix; default: return 0; } }
bool P5Gen::set(const char* name, double v) { const int i = paramIndex(name); if (i < 0) return false; setIndex(i, v); return true; }
bool P5Gen::bind(const char* name, double* data, int len, int ch)
{
  if (!std::strcmp(name, "meter")) { b_meter.data = data; b_meter.len = len; b_meter.ch = ch; return true; }
  if (!std::strcmp(name, "vtab")) { b_vtab.data = data; b_vtab.len = len; b_vtab.ch = ch; return true; }
  return false;
}
GxBuf* P5Gen::data(const char* name)
{
  if (!std::strcmp(name, "vs")) return &b_vs;
  if (!std::strcmp(name, "ag")) return &b_ag;
  if (!std::strcmp(name, "firl")) return &b_firl;
  if (!std::strcmp(name, "firr")) return &b_firr;
  if (!std::strcmp(name, "chb")) return &b_chb;
  if (!std::strcmp(name, "dyl")) return &b_dyl;
  if (!std::strcmp(name, "dyr")) return &b_dyr;
  if (!std::strcmp(name, "rv0")) return &b_rv0;
  if (!std::strcmp(name, "rv1")) return &b_rv1;
  if (!std::strcmp(name, "rv2")) return &b_rv2;
  if (!std::strcmp(name, "rv3")) return &b_rv3;
  if (!std::strcmp(name, "apa")) return &b_apa;
  if (!std::strcmp(name, "apb")) return &b_apb;
  return nullptr;
}

void P5Gen::tick(const double* in_, double* out_)
{
  for (int k = 0; k < kNumOut; k++) out_[k] = 0;
  double v_fs = 0, v_fos = 0, v_q = 0, v_nv = 0, v_lrp = 0, v_lrn = 0, v_lon = 0, v_lfov = 0, v_wz = 0, v_wsig = 0, v_ml0 = 0, v_mr0 = 0, v_ml1 = 0, v_mr1 = 0, v_nact = 0, v_ags = 0, v_k = 0, v_vb = 0, v_tb = 0, v_vnote = 0, v_vvel = 0, v_vgate = 0, v_vtrig = 0, v_ltr0 = 0, v_gon0 = 0, v_pv0 = 0, v_gon1 = 0, v_e2s1 = 0, v_e2v1 = 0, v_fcm = 0, v_ab = 0, v_cda = 0, v_cdb = 0, v_cdp = 0, v_cdc = 0, v_cde = 0, v_cpn = 0, v_cun = 0, v_vtg = 0, v_vpit = 0, v_vvl = 0, v_gsec = 0, v_gstp = 0, v_dr0 = 0, v_env1 = 0, v_env2 = 0, v_es0_1 = 0, v_ev0_1 = 0, v_tsc_1 = 0, v_xa_1 = 0, v_xd_1 = 0, v_xr_1 = 0, v_es0_2 = 0, v_ev0_2 = 0, v_tsc_2 = 0, v_xa_2 = 0, v_xd_2 = 0, v_xr_2 = 0, v_pbase = 0, v_pita = 0, v_pbb = 0, v_fqa = 0, v_fqb = 0, v_pwa0 = 0, v_pwb = 0, v_fco0 = 0, v_kres = 0, v_ch = 0, v_amp = 0, v_pnv = 0, v_gl = 0, v_gr = 0, v_ga = 0, v_gb = 0, v_gn = 0, v_p1 = 0, v_p2 = 0, v_hp0 = 0, v_s0 = 0, v_s1 = 0, v_s2 = 0, v_s3 = 0, v_v2l = 0, v_dt2 = 0, v_ya = 0, v_yb = 0, v_os = 0, v_pmo = 0, v_dt1 = 0, v_wr2 = 0, v_wda = 0, v_sw1 = 0, v_w1 = 0, v_q1 = 0, v_pl1 = 0, v_osa = 0, v_sw2 = 0, v_w2 = 0, v_q2 = 0, v_pl2 = 0, v_tr2 = 0, v_vbb = 0, v_xin = 0, v_fcx = 0, v_gg = 0, v_gG = 0, v_gB = 0, v_sg = 0, v_zz = 0, v_uu = 0, v_fv = 0, v_y1 = 0, v_y2 = 0, v_y3 = 0, v_y4 = 0, v_mb = 0, v_pa = 0, v_start = 0, v_sql = 0, v_sqr = 0, v_x_cwi = 0, v_x_cph = 0, v_x_dwi = 0, v_x_dtime = 0, v_x_dlpl = 0, v_x_dlpr = 0, v_x_rwi = 0, v_x_awi = 0, v_x_rl0 = 0, v_x_rl1 = 0, v_x_rl2 = 0, v_x_rl3 = 0, v_fxl = 0, v_fxr = 0, v_cw = 0, v_crt = 0, v_cdp2 = 0, v_cp = 0, v_cdep = 0, v_cbase = 0, v_crl = 0, v_ci0 = 0, v_cf0 = 0, v_cwl = 0, v_crr = 0, v_ci1 = 0, v_cf1 = 0, v_cwr = 0, v_dbeats = 0, v_dtgt = 0, v_dtm2 = 0, v_dw = 0, v_drd = 0, v_di0 = 0, v_df0 = 0, v_di1 = 0, v_dol2 = 0, v_dor2 = 0, v_dtc = 0, v_dfb = 0, v_din = 0, v_wdl = 0, v_wdr = 0, v_rsc = 0, v_rin = 0, v_aw = 0, v_la = 0, v_va = 0, v_yra = 0, v_lbb = 0, v_vb2 = 0, v_yrb = 0, v_rw = 0, v_n0 = 0, v_n1 = 0, v_n2 = 0, v_n3 = 0, v_q0 = 0, v_qq1 = 0, v_qq2 = 0, v_q3 = 0, v_rdc = 0, v_rtime = 0, v_g0 = 0, v_gr1 = 0, v_gr2 = 0, v_g3 = 0, v_hs = 0, v_rdry = 0, v_p_sc = 0;
if ((((g_alive) < ((0.5))) ? 1.0 : 0.0)) {
v_fs = fs_;
v_fos = (v_fs * (2.0));
if ((((g_inited) < ((0.5))) ? 1.0 : 0.0)) {
for (v_q = (0.0); (((v_q) < ((8.0))) ? 1.0 : 0.0); v_q += (1.0)) {
gx_poke(b_vs, (4.0), ((v_q * (24.0)) + (7.0)), (0.0));
gx_poke(b_vs, (4.0), ((v_q * (24.0)) + (9.0)), (0.0));
}
gx_poke(b_ag, (0.0), (0.0), (0.0));
gx_poke(b_ag, (1.4), (1.0), (0.0));
gx_poke(b_ag, (0.0), (2.0), (0.0));
gx_poke(b_ag, (0.0), (3.0), (0.0));
gx_poke(b_ag, (0.0), (4.0), (0.0));
gx_poke(b_ag, (3.7), (5.0), (0.0));
gx_poke(b_ag, (-(4.1)), (6.0), (0.0));
gx_poke(b_ag, (0.018), (7.0), (0.0));
gx_poke(b_ag, (-(0.09)), (8.0), (0.0));
gx_poke(b_ag, (0.07), (9.0), (0.0));
gx_poke(b_ag, (-(2.9)), (10.0), (0.0));
gx_poke(b_ag, (3.3), (11.0), (0.0));
gx_poke(b_ag, (-(0.024)), (12.0), (0.0));
gx_poke(b_ag, (0.12), (13.0), (0.0));
gx_poke(b_ag, (-(0.05)), (14.0), (0.0));
gx_poke(b_ag, (5.2), (15.0), (0.0));
gx_poke(b_ag, (-(0.7)), (16.0), (0.0));
gx_poke(b_ag, (0.011), (17.0), (0.0));
gx_poke(b_ag, (-(0.04)), (18.0), (0.0));
gx_poke(b_ag, (0.1), (19.0), (0.0));
gx_poke(b_ag, (-(4.6)), (20.0), (0.0));
gx_poke(b_ag, (4.9), (21.0), (0.0));
gx_poke(b_ag, (-(0.03)), (22.0), (0.0));
gx_poke(b_ag, (0.08), (23.0), (0.0));
gx_poke(b_ag, (-(0.08)), (24.0), (0.0));
gx_poke(b_ag, (1.8), (25.0), (0.0));
gx_poke(b_ag, (-(3.6)), (26.0), (0.0));
gx_poke(b_ag, (0.026), (27.0), (0.0));
gx_poke(b_ag, (-(0.13)), (28.0), (0.0));
gx_poke(b_ag, (0.03), (29.0), (0.0));
gx_poke(b_ag, (-(1.1)), (30.0), (0.0));
gx_poke(b_ag, (2.2), (31.0), (0.0));
gx_poke(b_ag, (-(0.006)), (32.0), (0.0));
gx_poke(b_ag, (0.05), (33.0), (0.0));
gx_poke(b_ag, (-(0.1)), (34.0), (0.0));
gx_poke(b_ag, (6.3), (35.0), (0.0));
gx_poke(b_ag, (-(5.4)), (36.0), (0.0));
gx_poke(b_ag, (0.021), (37.0), (0.0));
gx_poke(b_ag, (0.1), (38.0), (0.0));
gx_poke(b_ag, (0.06), (39.0), (0.0));
gx_poke(b_ag, (0.0), (40.0), (0.0));
gx_poke(b_ag, (-(2.6)), (41.0), (0.0));
gx_poke(b_ag, (0.0), (42.0), (0.0));
gx_poke(b_ag, (0.0), (43.0), (0.0));
gx_poke(b_ag, (0.0), (44.0), (0.0));
gx_poke(b_ag, (-(2.2)), (45.0), (0.0));
gx_poke(b_ag, (1.9), (46.0), (0.0));
gx_poke(b_ag, (-(0.015)), (47.0), (0.0));
gx_poke(b_ag, (0.11), (48.0), (0.0));
gx_poke(b_ag, (-(0.06)), (49.0), (0.0));
gx_poke(b_ag, (4.4), (50.0), (0.0));
gx_poke(b_ag, (-(4.7)), (51.0), (0.0));
gx_poke(b_ag, (0.029), (52.0), (0.0));
gx_poke(b_ag, (-(0.06)), (53.0), (0.0));
gx_poke(b_ag, (0.09), (54.0), (0.0));
gx_poke(b_ag, (-(5.8)), (55.0), (0.0));
gx_poke(b_ag, (3.8), (56.0), (0.0));
gx_poke(b_ag, (-(0.022)), (57.0), (0.0));
gx_poke(b_ag, (0.14), (58.0), (0.0));
gx_poke(b_ag, (-(0.03)), (59.0), (0.0));
gx_poke(b_ag, (2.7), (60.0), (0.0));
gx_poke(b_ag, (-(1.2)), (61.0), (0.0));
gx_poke(b_ag, (0.008), (62.0), (0.0));
gx_poke(b_ag, (-(0.1)), (63.0), (0.0));
gx_poke(b_ag, (0.11), (64.0), (0.0));
gx_poke(b_ag, (-(0.9)), (65.0), (0.0));
gx_poke(b_ag, (5.6), (66.0), (0.0));
gx_poke(b_ag, (0.033), (67.0), (0.0));
gx_poke(b_ag, (0.03), (68.0), (0.0));
gx_poke(b_ag, (-(0.09)), (69.0), (0.0));
gx_poke(b_ag, (3.9), (70.0), (0.0));
gx_poke(b_ag, (-(3.1)), (71.0), (0.0));
gx_poke(b_ag, (-(0.027)), (72.0), (0.0));
gx_poke(b_ag, (-(0.12)), (73.0), (0.0));
gx_poke(b_ag, (0.04), (74.0), (0.0));
gx_poke(b_ag, (-(3.3)), (75.0), (0.0));
gx_poke(b_ag, (0.6), (76.0), (0.0));
gx_poke(b_ag, (0.012), (77.0), (0.0));
gx_poke(b_ag, (0.07), (78.0), (0.0));
gx_poke(b_ag, (-(0.07)), (79.0), (0.0));
gx_poke(b_ag, (0.0), (80.0), (0.0));
gx_poke(b_ag, (3.4), (81.0), (0.0));
gx_poke(b_ag, (0.0), (82.0), (0.0));
gx_poke(b_ag, (0.0), (83.0), (0.0));
gx_poke(b_ag, (0.0), (84.0), (0.0));
gx_poke(b_ag, (6.8), (85.0), (0.0));
gx_poke(b_ag, (-(6.1)), (86.0), (0.0));
gx_poke(b_ag, (0.035), (87.0), (0.0));
gx_poke(b_ag, (-(0.17)), (88.0), (0.0));
gx_poke(b_ag, (0.13), (89.0), (0.0));
gx_poke(b_ag, (-(7.4)), (90.0), (0.0));
gx_poke(b_ag, (5.2), (91.0), (0.0));
gx_poke(b_ag, (-(0.04)), (92.0), (0.0));
gx_poke(b_ag, (0.2), (93.0), (0.0));
gx_poke(b_ag, (-(0.11)), (94.0), (0.0));
gx_poke(b_ag, (4.1), (95.0), (0.0));
gx_poke(b_ag, (-(8.4)), (96.0), (0.0));
gx_poke(b_ag, (0.027), (97.0), (0.0));
gx_poke(b_ag, (-(0.11)), (98.0), (0.0));
gx_poke(b_ag, (0.16), (99.0), (0.0));
gx_poke(b_ag, (-(5.5)), (100.0), (0.0));
gx_poke(b_ag, (7.1), (101.0), (0.0));
gx_poke(b_ag, (-(0.038)), (102.0), (0.0));
gx_poke(b_ag, (0.15), (103.0), (0.0));
gx_poke(b_ag, (-(0.14)), (104.0), (0.0));
gx_poke(b_ag, (8.2), (105.0), (0.0));
gx_poke(b_ag, (-(2.4)), (106.0), (0.0));
gx_poke(b_ag, (0.016), (107.0), (0.0));
gx_poke(b_ag, (-(0.21)), (108.0), (0.0));
gx_poke(b_ag, (0.08), (109.0), (0.0));
gx_poke(b_ag, (-(3.8)), (110.0), (0.0));
gx_poke(b_ag, (6.6), (111.0), (0.0));
gx_poke(b_ag, (0.041), (112.0), (0.0));
gx_poke(b_ag, (0.09), (113.0), (0.0));
gx_poke(b_ag, (-(0.17)), (114.0), (0.0));
gx_poke(b_ag, (2.9), (115.0), (0.0));
gx_poke(b_ag, (-(4.9)), (116.0), (0.0));
gx_poke(b_ag, (-(0.031)), (117.0), (0.0));
gx_poke(b_ag, (0.18), (118.0), (0.0));
gx_poke(b_ag, (0.12), (119.0), (0.0));
gx_poke(b_ag, (0.0), (120.0), (0.0));
gx_poke(b_ag, (0.5), (121.0), (0.0));
gx_poke(b_ag, (0.0), (122.0), (0.0));
gx_poke(b_ag, (0.0), (123.0), (0.0));
gx_poke(b_ag, (0.0), (124.0), (0.0));
gx_poke(b_ag, (1.1), (125.0), (0.0));
gx_poke(b_ag, (-(1.2)), (126.0), (0.0));
gx_poke(b_ag, (0.006), (127.0), (0.0));
gx_poke(b_ag, (-(0.03)), (128.0), (0.0));
gx_poke(b_ag, (0.025), (129.0), (0.0));
gx_poke(b_ag, (-(0.8)), (130.0), (0.0));
gx_poke(b_ag, (0.9), (131.0), (0.0));
gx_poke(b_ag, (-(0.008)), (132.0), (0.0));
gx_poke(b_ag, (0.04), (133.0), (0.0));
gx_poke(b_ag, (-(0.02)), (134.0), (0.0));
gx_poke(b_ag, (1.5), (135.0), (0.0));
gx_poke(b_ag, (-(0.3)), (136.0), (0.0));
gx_poke(b_ag, (0.004), (137.0), (0.0));
gx_poke(b_ag, (-(0.015)), (138.0), (0.0));
gx_poke(b_ag, (0.035), (139.0), (0.0));
gx_poke(b_ag, (-(1.3)), (140.0), (0.0));
gx_poke(b_ag, (1.4), (141.0), (0.0));
gx_poke(b_ag, (-(0.01)), (142.0), (0.0));
gx_poke(b_ag, (0.03), (143.0), (0.0));
gx_poke(b_ag, (-(0.03)), (144.0), (0.0));
gx_poke(b_ag, (0.6), (145.0), (0.0));
gx_poke(b_ag, (-(1.0)), (146.0), (0.0));
gx_poke(b_ag, (0.009), (147.0), (0.0));
gx_poke(b_ag, (-(0.045)), (148.0), (0.0));
gx_poke(b_ag, (0.01), (149.0), (0.0));
gx_poke(b_ag, (-(0.4)), (150.0), (0.0));
gx_poke(b_ag, (0.7), (151.0), (0.0));
gx_poke(b_ag, (-(0.002)), (152.0), (0.0));
gx_poke(b_ag, (0.02), (153.0), (0.0));
gx_poke(b_ag, (-(0.035)), (154.0), (0.0));
gx_poke(b_ag, (1.9), (155.0), (0.0));
gx_poke(b_ag, (-(1.6)), (156.0), (0.0));
gx_poke(b_ag, (0.007), (157.0), (0.0));
gx_poke(b_ag, (0.035), (158.0), (0.0));
gx_poke(b_ag, (0.02), (159.0), (0.0));
g_inited = (1.0);
}
v_nv = gx_clamp(std::floor((g_voices + (0.5))), (1.0), (8.0));
v_lrp = (g_lfph + (((0.015) * std::pow((2000.0), g_lf_rt)) / v_fs));
v_lrn = g_lfrn;
if ((((v_lrp) >= ((1.0))) ? 1.0 : 0.0)) {
v_lrp = (v_lrp - (1.0));
v_lrn = noise_();
}
g_lfph = v_lrp;
g_lfrn = v_lrn;
v_lon = ((g_lf_saw + g_lf_tri) + g_lf_sq);
v_lfov = (((((v_lon) < ((0.5))) ? 1.0 : 0.0)) ? (((1.0) - ((4.0) * std::fabs((v_lrp - (0.5)))))) : ((((((g_lf_saw * ((((2.0) * v_lrp) - (1.0)))) + (g_lf_tri * (((1.0) - ((4.0) * std::fabs((v_lrp - (0.5)))))))) + (g_lf_sq * ((((((v_lrp) < ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0)))))))) / gx_max((1.0), v_lon))));
v_wz = (g_wnz + (((noise_() - g_wnz)) * (0.02)));
g_wnz = v_wz;
v_wsig = (((((((1.0) - g_wm_src)) * v_lfov) + (g_wm_src * gx_clamp((v_wz * (3.0)), (-(1.0)), (1.0))))) * gx_clamp((g_wm_amt + g_wheel), (0.0), (1.0)));
v_ml0 = (0.0);
v_mr0 = (0.0);
v_ml1 = (0.0);
v_mr1 = (0.0);
v_nact = (0.0);
v_ags = gx_clamp(std::floor((g_ageset + (0.5))), (0.0), (3.0));
for (v_k = (0.0); (((v_k) < ((8.0))) ? 1.0 : 0.0); v_k += (1.0)) {
v_vb = (v_k * (24.0));
v_tb = (v_k * (5.0));
v_vnote = gx_peek(b_vtab, v_tb, (0.0));
v_vvel = gx_peek(b_vtab, (v_tb + (1.0)), (0.0));
v_vgate = gx_peek(b_vtab, (v_tb + (2.0)), (0.0));
v_vtrig = gx_peek(b_vtab, (v_tb + (3.0)), (0.0));
v_ltr0 = gx_peek(b_vs, (v_vb + (5.0)), (0.0));
v_gon0 = gx_peek(b_vs, (v_vb + (4.0)), (0.0));
if ((((v_k) < (v_nv)) ? 1.0 : 0.0)) {
if ((((v_vtrig) != (v_ltr0)) ? 1.0 : 0.0)) {
gx_poke(b_vs, v_vtrig, (v_vb + (5.0)), (0.0));
gx_poke(b_vs, v_vvel, (v_vb + (3.0)), (0.0));
gx_poke(b_vs, (1.0), (v_vb + (4.0)), (0.0));
gx_poke(b_vs, v_vnote, (v_vb + (17.0)), (0.0));
v_pv0 = gx_peek(b_vs, (v_vb + (2.0)), (0.0));
if (((((((g_glide) <= ((0.0))) ? 1.0 : 0.0)) || ((((v_pv0) < ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, v_vnote, (v_vb + (2.0)), (0.0));
}
gx_poke(b_vs, (0.0), (v_vb + (7.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (9.0)), (0.0));
} else if (((((((v_vgate) < ((0.5))) ? 1.0 : 0.0)) && ((((v_gon0) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, (0.0), (v_vb + (4.0)), (0.0));
gx_poke(b_vs, (3.0), (v_vb + (7.0)), (0.0));
gx_poke(b_vs, (3.0), (v_vb + (9.0)), (0.0));
} else if (((((((v_vgate) > ((0.5))) ? 1.0 : 0.0)) && ((((v_gon0) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, v_vnote, (v_vb + (17.0)), (0.0));
}
}
v_gon1 = gx_peek(b_vs, (v_vb + (4.0)), (0.0));
v_e2s1 = gx_peek(b_vs, (v_vb + (9.0)), (0.0));
v_e2v1 = gx_peek(b_vs, (v_vb + (8.0)), (0.0));
v_fcm = (0.0);
v_ab = ((((v_ags * (8.0)) + v_k)) * (5.0));
v_cda = gx_peek(b_ag, v_ab, (0.0));
v_cdb = gx_peek(b_ag, (v_ab + (1.0)), (0.0));
v_cdp = gx_peek(b_ag, (v_ab + (2.0)), (0.0));
v_cdc = gx_peek(b_ag, (v_ab + (3.0)), (0.0));
v_cde = gx_peek(b_ag, (v_ab + (4.0)), (0.0));
if (((((((v_e2s1) < ((3.5))) ? 1.0 : 0.0)) || ((((v_e2v1) > ((0.0))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_nact = (v_nact + (1.0));
v_cpn = f_sel8(v_k, (0.0), (0.6), (-(0.6)), (0.3), (-(0.3)), (0.85), (-(0.85)), (0.15));
v_cun = f_sel8(v_k, (-(1.0)), (1.0), (-(0.55)), (0.55), (-(0.25)), (0.25), (-(0.8)), (0.8));
v_vtg = gx_peek(b_vs, (v_vb + (17.0)), (0.0));
v_vpit = gx_peek(b_vs, (v_vb + (2.0)), (0.0));
v_vvl = gx_peek(b_vs, (v_vb + (3.0)), (0.0));
v_gsec = (((2.0) * g_glide) * g_glide);
v_gstp = ((12.0) / ((gx_max(v_gsec, (0.0005)) * v_fs)));
v_vpit = (((((v_gsec) <= ((0.0005))) ? 1.0 : 0.0)) ? (v_vtg) : (((((((std::fabs((v_vtg - v_vpit))) <= (v_gstp)) ? 1.0 : 0.0)) ? (v_vtg) : ((v_vpit + ((((((v_vtg) > (v_vpit)) ? 1.0 : 0.0)) ? (v_gstp) : (((0.0) - v_gstp))))))))));
gx_poke(b_vs, v_vpit, (v_vb + (2.0)), (0.0));
v_dr0 = gx_peek(b_vs, (v_vb + (15.0)), (0.0));
v_dr0 = ((v_dr0 + (noise_() * std::sqrt(((2.0) / (((3.0) * v_fs)))))) - (v_dr0 / (((3.0) * v_fs))));
gx_poke(b_vs, v_dr0, (v_vb + (15.0)), (0.0));
v_env1 = (0.0);
v_env2 = (0.0);
v_es0_1 = gx_peek(b_vs, (v_vb + (7.0)), (0.0));
v_ev0_1 = gx_peek(b_vs, (v_vb + (6.0)), (0.0));
v_tsc_1 = ((1.0) + (g_age * v_cde));
if ((((v_es0_1) < ((0.5))) ? 1.0 : 0.0)) {
v_xa_1 = ((1.0) / ((((((0.62) * (0.001)) * std::pow((5000.0), g_e1a)) * v_tsc_1) * v_fs)));
v_ev0_1 = (v_ev0_1 + (((((1.25) - v_ev0_1)) * v_xa_1) / (((1.0) + v_xa_1))));
if ((((v_ev0_1) >= ((1.0))) ? 1.0 : 0.0)) {
v_ev0_1 = (1.0);
v_es0_1 = (1.0);
}
} else if ((((v_es0_1) < ((2.5))) ? 1.0 : 0.0)) {
v_xd_1 = ((1.0) / ((((((0.145) * (0.002)) * std::pow((7500.0), g_e1d)) * v_tsc_1) * v_fs)));
v_ev0_1 = (v_ev0_1 + ((((g_e1s - v_ev0_1)) * v_xd_1) / (((1.0) + v_xd_1))));
} else if ((((v_es0_1) < ((3.5))) ? 1.0 : 0.0)) {
v_xr_1 = ((1.0) / ((((((0.145) * (0.002)) * std::pow((7500.0), g_e1r)) * v_tsc_1) * v_fs)));
v_ev0_1 = (v_ev0_1 - ((v_ev0_1 * v_xr_1) / (((1.0) + v_xr_1))));
if ((((v_ev0_1) < ((0.00002))) ? 1.0 : 0.0)) {
v_ev0_1 = (0.0);
v_es0_1 = (4.0);
}
}
gx_poke(b_vs, v_es0_1, (v_vb + (7.0)), (0.0));
gx_poke(b_vs, v_ev0_1, (v_vb + (6.0)), (0.0));
v_env1 = v_ev0_1;
v_es0_2 = gx_peek(b_vs, (v_vb + (9.0)), (0.0));
v_ev0_2 = gx_peek(b_vs, (v_vb + (8.0)), (0.0));
v_tsc_2 = ((1.0) + (g_age * v_cde));
if ((((v_es0_2) < ((0.5))) ? 1.0 : 0.0)) {
v_xa_2 = ((1.0) / ((((((0.62) * (0.001)) * std::pow((5000.0), g_e2a)) * v_tsc_2) * v_fs)));
v_ev0_2 = (v_ev0_2 + (((((1.25) - v_ev0_2)) * v_xa_2) / (((1.0) + v_xa_2))));
if ((((v_ev0_2) >= ((1.0))) ? 1.0 : 0.0)) {
v_ev0_2 = (1.0);
v_es0_2 = (1.0);
}
} else if ((((v_es0_2) < ((2.5))) ? 1.0 : 0.0)) {
v_xd_2 = ((1.0) / ((((((0.145) * (0.002)) * std::pow((7500.0), g_e2d)) * v_tsc_2) * v_fs)));
v_ev0_2 = (v_ev0_2 + ((((g_e2s - v_ev0_2)) * v_xd_2) / (((1.0) + v_xd_2))));
} else if ((((v_es0_2) < ((3.5))) ? 1.0 : 0.0)) {
v_xr_2 = ((1.0) / ((((((0.145) * (0.002)) * std::pow((7500.0), g_e2r)) * v_tsc_2) * v_fs)));
v_ev0_2 = (v_ev0_2 - ((v_ev0_2 * v_xr_2) / (((1.0) + v_xr_2))));
if ((((v_ev0_2) < ((0.00002))) ? 1.0 : 0.0)) {
v_ev0_2 = (0.0);
v_es0_2 = (4.0);
}
}
gx_poke(b_vs, v_es0_2, (v_vb + (9.0)), (0.0));
gx_poke(b_vs, v_ev0_2, (v_vb + (8.0)), (0.0));
v_env2 = v_ev0_2;
v_pbase = ((((v_vpit + g_tune) + (g_bend * g_bendv)) + ((g_age * v_dr0) * (0.035))) + (((g_udet * g_udet) * (0.5)) * v_cun));
v_pita = ((((v_pbase + g_a_frq) + ((g_age * v_cda) / (100.0))) + ((g_wm_fa * v_wsig) * (2.0))) + (((g_pm_fa * g_pm_env) * v_env1) * (36.0)));
v_pita = (v_pita + (gx_min((9.0), ((2.2) * gx_max((0.0), (((v_pita - (48.0))) / (12.0))))) / (100.0)));
v_pbb = ((((((((((g_b_key) > ((0.5))) ? 1.0 : 0.0)) ? (v_pbase) : (((60.0) + g_tune)))) + g_b_frq) + (g_b_fn * (0.5))) + ((g_age * v_cdb) / (100.0))) + ((g_wm_fb * v_wsig) * (2.0)));
v_pbb = (v_pbb + (gx_min((9.0), ((2.2) * gx_max((0.0), (((v_pbb - (48.0))) / (12.0))))) / (100.0)));
v_fqa = gx_min(((440.0) * std::pow((2.0), (((v_pita - (69.0))) / (12.0)))), ((0.45) * v_fs));
v_fqb = (((((g_b_low) > ((0.5))) ? 1.0 : 0.0)) ? ((((0.5) * std::pow((2.0), (((g_b_frq + (12.0))) / (4.5)))) * std::pow((2.0), (((g_wm_fb * v_wsig) * (2.0)) / (12.0))))) : (gx_min(((440.0) * std::pow((2.0), (((v_pbb - (69.0))) / (12.0)))), ((0.45) * v_fs))));
v_pwa0 = (((g_a_pw + (g_age * v_cdp)) + (((g_pm_pwa * g_pm_env) * v_env1) * (0.45))) + ((g_wm_pwa * v_wsig) * (0.4)));
v_pwb = gx_clamp(((0.03) + ((0.94) * gx_clamp(((g_b_pw + (g_age * v_cdp)) + ((g_wm_pwb * v_wsig) * (0.4))), (0.0), (1.0)))), (0.03), (0.97));
v_fco0 = ((((((((g_cut * (10.0)) + ((g_fenv * (10.0)) * v_env1)) + ((g_kbd * ((v_vpit - (60.0)))) / (12.0))) + ((g_velf * (3.0)) * ((v_vvl - (0.5))))) + ((g_bend * g_bendf) * (3.0))) + (g_age * v_cdc)) + ((g_wm_flt * v_wsig) * (3.0))) + (((g_pm_flt * g_pm_env) * v_env1) * (6.0)));
v_kres = ((((4.6) * g_res) * g_res) * (((1.0) - ((0.1) * gx_min((1.0), (((16.0) * std::pow((2.0), gx_clamp(v_fco0, (0.0), (11.0)))) / (12000.0)))))));
v_ch = ((1.0) - std::exp(((((0.0) - ((2.0 * 3.141592653589793) * (12.0)))) / v_fos)));
v_amp = ((v_env2 * ((((1.0) - g_vela) + ((g_vela * v_vvl) * (1.25))))) * g_ugain);
v_pnv = gx_clamp((g_spread * v_cpn), (-(1.0)), (1.0));
v_gl = (v_amp * std::sqrt(((0.5) * (((1.0) - v_pnv)))));
v_gr = (v_amp * std::sqrt(((0.5) * (((1.0) + v_pnv)))));
v_ga = (g_lv_a * g_lv_a);
v_gb = (g_lv_b * g_lv_b);
v_gn = (g_lv_n * g_lv_n);
v_p1 = gx_peek(b_vs, (v_vb + (0.0)), (0.0));
v_p2 = gx_peek(b_vs, (v_vb + (1.0)), (0.0));
v_hp0 = gx_peek(b_vs, (v_vb + (10.0)), (0.0));
v_s0 = gx_peek(b_vs, (v_vb + (11.0)), (0.0));
v_s1 = gx_peek(b_vs, (v_vb + (12.0)), (0.0));
v_s2 = gx_peek(b_vs, (v_vb + (13.0)), (0.0));
v_s3 = gx_peek(b_vs, (v_vb + (14.0)), (0.0));
v_v2l = gx_peek(b_vs, (v_vb + (16.0)), (0.0));
v_dt2 = (v_fqb / v_fos);
v_ya = (0.0);
v_yb = (0.0);
for (v_os = (0.0); (((v_os) < ((2.0))) ? 1.0 : 0.0); v_os += (1.0)) {
v_pmo = (g_pm_osc * v_v2l);
v_dt1 = gx_clamp(((v_fqa * std::pow((2.0), ((g_pm_fa * v_pmo) * (3.0)))) / v_fos), (0.0), (0.45));
v_p1 = (v_p1 + v_dt1);
v_p2 = (v_p2 + v_dt2);
v_wr2 = (0.0);
if ((((v_p1) >= ((1.0))) ? 1.0 : 0.0)) {
v_p1 = (v_p1 - (1.0));
}
if ((((v_p2) >= ((1.0))) ? 1.0 : 0.0)) {
v_p2 = (v_p2 - (1.0));
v_wr2 = (1.0);
}
if (((((((g_hsync) > ((0.5))) ? 1.0 : 0.0)) && ((((v_wr2) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_p1 = ((v_p2 / gx_max(v_dt2, (0.0000001))) * v_dt1);
}
v_wda = gx_clamp(((0.03) + ((0.94) * gx_clamp((v_pwa0 + ((g_pm_pwa * v_pmo) * (0.4))), (0.0), (1.0)))), (0.03), (0.97));
v_sw1 = ((((2.0) * v_p1) - (1.0)) - f_blep(v_p1, v_dt1));
v_w1 = ((1.0) - v_wda);
v_q1 = ((v_p1 + (1.0)) - v_w1);
v_q1 = (v_q1 - std::floor(v_q1));
v_pl1 = ((0.0) - ((((((((((v_p1) < (v_w1)) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))) + f_blep(v_p1, v_dt1)) - f_blep(v_q1, v_dt1)) - ((((2.0) * v_w1) - (1.0))))));
v_osa = ((g_a_saw * v_sw1) + (g_a_pul * v_pl1));
v_sw2 = ((((2.0) * v_p2) - (1.0)) - f_blep(v_p2, v_dt2));
v_w2 = ((1.0) - v_pwb);
v_q2 = ((v_p2 + (1.0)) - v_w2);
v_q2 = (v_q2 - std::floor(v_q2));
v_pl2 = ((0.0) - ((((((((((v_p2) < (v_w2)) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))) + f_blep(v_p2, v_dt2)) - f_blep(v_q2, v_dt2)) - ((((2.0) * v_w2) - (1.0))))));
v_tr2 = ((1.0) - ((4.0) * std::fabs((v_p2 - (0.5)))));
v_vbb = (((g_b_saw * v_sw2) + (g_b_tri * v_tr2)) + (g_b_pul * v_pl2));
v_v2l = v_vbb;
v_xin = ([&]() { const double gx_l = (((((v_osa * v_ga) + (v_vbb * v_gb)) + (noise_() * v_gn))) * (0.5)); const double gx_r = (noise_() * (0.00001)); return (gx_l + gx_r); }());
v_hp0 = (v_hp0 + (((v_xin - v_hp0)) * v_ch));
v_xin = (v_xin - v_hp0);
v_fcx = gx_min(((16.0) * std::pow((2.0), gx_clamp((v_fco0 + ((g_pm_flt * v_pmo) * (4.0))), (0.0), (11.0)))), ((0.44) * v_fos));
v_gg = std::tan(((3.141592653589793 * v_fcx) / v_fos));
v_gG = (v_gg / (((1.0) + v_gg)));
v_gB = ((1.0) - v_gG);
v_sg = (((((((v_gG * v_gG) * v_gG) * v_gB) * v_s0) + (((v_gG * v_gG) * v_gB) * v_s1)) + ((v_gG * v_gB) * v_s2)) + (v_gB * v_s3));
v_zz = ((((v_xin * (((1.0) + ((0.12) * v_kres)))) - (v_kres * v_sg))) / (((1.0) + ((((v_kres * v_gG) * v_gG) * v_gG) * v_gG))));
v_uu = (((f_sat(((v_zz * (0.45)) + (0.18))) - f_sat((0.18)))) / (0.45));
v_fv = (((v_uu - v_s0)) * v_gG);
v_y1 = (v_fv + v_s0);
v_s0 = (v_y1 + v_fv);
v_fv = (((v_y1 - v_s1)) * v_gG);
v_y2 = (v_fv + v_s1);
v_s1 = (v_y2 + v_fv);
v_fv = (((v_y2 - v_s2)) * v_gG);
v_y3 = (v_fv + v_s2);
v_s2 = (v_y3 + v_fv);
v_fv = (((v_y3 - v_s3)) * v_gG);
v_y4 = (v_fv + v_s3);
v_s3 = (v_y4 + v_fv);
if ((((v_os) < ((0.5))) ? 1.0 : 0.0)) {
v_ya = v_y4;
} else {
v_yb = v_y4;
}
}
gx_poke(b_vs, v_p1, (v_vb + (0.0)), (0.0));
gx_poke(b_vs, v_p2, (v_vb + (1.0)), (0.0));
gx_poke(b_vs, v_hp0, (v_vb + (10.0)), (0.0));
gx_poke(b_vs, v_s0, (v_vb + (11.0)), (0.0));
gx_poke(b_vs, v_s1, (v_vb + (12.0)), (0.0));
gx_poke(b_vs, v_s2, (v_vb + (13.0)), (0.0));
gx_poke(b_vs, v_s3, (v_vb + (14.0)), (0.0));
gx_poke(b_vs, v_v2l, (v_vb + (16.0)), (0.0));
v_ml0 = (v_ml0 + (v_ya * v_gl));
v_mr0 = (v_mr0 + (v_ya * v_gr));
v_ml1 = (v_ml1 + (v_yb * v_gl));
v_mr1 = (v_mr1 + (v_yb * v_gr));
v_fcm = v_fco0;
}
gx_poke(b_vs, v_fcm, (v_vb + (18.0)), (0.0));
v_mb = ((0.0) + (v_k * (5.0)));
gx_poke(b_meter, v_e2v1, v_mb, (0.0));
gx_poke(b_meter, gx_peek(b_vs, (v_vb + (2.0)), (0.0)), (v_mb + (1.0)), (0.0));
gx_poke(b_meter, v_fcm, (v_mb + (2.0)), (0.0));
gx_poke(b_meter, v_gon1, (v_mb + (3.0)), (0.0));
gx_poke(b_meter, (0.0), (v_mb + (4.0)), (0.0));
}
v_pa = std::fmod(((g_firp + (1.0))), (47.0));
gx_poke(b_firl, v_ml0, v_pa, (0.0));
gx_poke(b_firl, v_ml0, (v_pa + (47.0)), (0.0));
gx_poke(b_firr, v_mr0, v_pa, (0.0));
gx_poke(b_firr, v_mr0, (v_pa + (47.0)), (0.0));
v_pa = std::fmod(((v_pa + (1.0))), (47.0));
gx_poke(b_firl, v_ml1, v_pa, (0.0));
gx_poke(b_firl, v_ml1, (v_pa + (47.0)), (0.0));
gx_poke(b_firr, v_mr1, v_pa, (0.0));
gx_poke(b_firr, v_mr1, (v_pa + (47.0)), (0.0));
g_firp = v_pa;
v_start = (v_pa + (1.0));
v_sql = ((((((((((((((((((((((((((((0.00010451055827103651) * gx_peek(b_firl, (v_start + (2.0)), (0.0))) + ((-(0.00049581885120414968)) * gx_peek(b_firl, (v_start + (4.0)), (0.0)))) + ((0.0013718065034654988) * gx_peek(b_firl, (v_start + (6.0)), (0.0)))) + ((-(0.0030522379666525598)) * gx_peek(b_firl, (v_start + (8.0)), (0.0)))) + ((0.0059963595749628236) * gx_peek(b_firl, (v_start + (10.0)), (0.0)))) + ((-(0.010847625757932812)) * gx_peek(b_firl, (v_start + (12.0)), (0.0)))) + ((0.018581654022125804) * gx_peek(b_firl, (v_start + (14.0)), (0.0)))) + ((-(0.030992063476643916)) * gx_peek(b_firl, (v_start + (16.0)), (0.0)))) + ((0.052465979242486326) * gx_peek(b_firl, (v_start + (18.0)), (0.0)))) + ((-(0.099016831949696085)) * gx_peek(b_firl, (v_start + (20.0)), (0.0)))) + ((0.31588379840625153) * gx_peek(b_firl, (v_start + (22.0)), (0.0)))) + ((0.50000093938913315) * gx_peek(b_firl, (v_start + (23.0)), (0.0)))) + ((0.31588379840625158) * gx_peek(b_firl, (v_start + (24.0)), (0.0)))) + ((-(0.099016831949696071)) * gx_peek(b_firl, (v_start + (26.0)), (0.0)))) + ((0.052465979242486339) * gx_peek(b_firl, (v_start + (28.0)), (0.0)))) + ((-(0.030992063476643916)) * gx_peek(b_firl, (v_start + (30.0)), (0.0)))) + ((0.018581654022125808) * gx_peek(b_firl, (v_start + (32.0)), (0.0)))) + ((-(0.010847625757932808)) * gx_peek(b_firl, (v_start + (34.0)), (0.0)))) + ((0.0059963595749628271) * gx_peek(b_firl, (v_start + (36.0)), (0.0)))) + ((-(0.0030522379666525637)) * gx_peek(b_firl, (v_start + (38.0)), (0.0)))) + ((0.0013718065034654980) * gx_peek(b_firl, (v_start + (40.0)), (0.0)))) + ((-(0.00049581885120414968)) * gx_peek(b_firl, (v_start + (42.0)), (0.0)))) + ((0.00010451055827103799) * gx_peek(b_firl, (v_start + (44.0)), (0.0))))) * g_vol) * g_vol) * (0.84));
v_sqr = ((((((((((((((((((((((((((((0.00010451055827103651) * gx_peek(b_firr, (v_start + (2.0)), (0.0))) + ((-(0.00049581885120414968)) * gx_peek(b_firr, (v_start + (4.0)), (0.0)))) + ((0.0013718065034654988) * gx_peek(b_firr, (v_start + (6.0)), (0.0)))) + ((-(0.0030522379666525598)) * gx_peek(b_firr, (v_start + (8.0)), (0.0)))) + ((0.0059963595749628236) * gx_peek(b_firr, (v_start + (10.0)), (0.0)))) + ((-(0.010847625757932812)) * gx_peek(b_firr, (v_start + (12.0)), (0.0)))) + ((0.018581654022125804) * gx_peek(b_firr, (v_start + (14.0)), (0.0)))) + ((-(0.030992063476643916)) * gx_peek(b_firr, (v_start + (16.0)), (0.0)))) + ((0.052465979242486326) * gx_peek(b_firr, (v_start + (18.0)), (0.0)))) + ((-(0.099016831949696085)) * gx_peek(b_firr, (v_start + (20.0)), (0.0)))) + ((0.31588379840625153) * gx_peek(b_firr, (v_start + (22.0)), (0.0)))) + ((0.50000093938913315) * gx_peek(b_firr, (v_start + (23.0)), (0.0)))) + ((0.31588379840625158) * gx_peek(b_firr, (v_start + (24.0)), (0.0)))) + ((-(0.099016831949696071)) * gx_peek(b_firr, (v_start + (26.0)), (0.0)))) + ((0.052465979242486339) * gx_peek(b_firr, (v_start + (28.0)), (0.0)))) + ((-(0.030992063476643916)) * gx_peek(b_firr, (v_start + (30.0)), (0.0)))) + ((0.018581654022125808) * gx_peek(b_firr, (v_start + (32.0)), (0.0)))) + ((-(0.010847625757932808)) * gx_peek(b_firr, (v_start + (34.0)), (0.0)))) + ((0.0059963595749628271) * gx_peek(b_firr, (v_start + (36.0)), (0.0)))) + ((-(0.0030522379666525637)) * gx_peek(b_firr, (v_start + (38.0)), (0.0)))) + ((0.0013718065034654980) * gx_peek(b_firr, (v_start + (40.0)), (0.0)))) + ((-(0.00049581885120414968)) * gx_peek(b_firr, (v_start + (42.0)), (0.0)))) + ((0.00010451055827103799) * gx_peek(b_firr, (v_start + (44.0)), (0.0))))) * g_vol) * g_vol) * (0.84));
v_x_cwi = g_cwi;
v_x_cph = g_cph;
v_x_dwi = g_dwi;
v_x_dtime = g_dtime;
v_x_dlpl = g_dlpl;
v_x_dlpr = g_dlpr;
v_x_rwi = g_rwi;
v_x_awi = g_awi;
v_x_rl0 = g_rl0;
v_x_rl1 = g_rl1;
v_x_rl2 = g_rl2;
v_x_rl3 = g_rl3;
v_fxl = v_sql;
v_fxr = v_sqr;
v_cw = std::fmod(((v_x_cwi + (1.0))), (4096.0));
v_x_cwi = v_cw;
gx_poke(b_chb, (((v_fxl + v_fxr)) * (0.5)), v_cw, (0.0));
if ((((g_cho) > ((0.5))) ? 1.0 : 0.0)) {
v_crt = (((((g_cho) < ((1.5))) ? 1.0 : 0.0)) ? ((0.42)) : ((0.93)));
v_cdp2 = (((((g_cho) < ((1.5))) ? 1.0 : 0.0)) ? ((0.0034)) : ((0.0022)));
v_cp = (v_x_cph + (v_crt / v_fs));
v_cp = (v_cp - std::floor(v_cp));
v_x_cph = v_cp;
v_cdep = (v_cdp2 * v_fs);
v_cbase = ((0.0065) * v_fs);
v_crl = (v_cw - ((v_cbase + (v_cdep * std::sin(((2.0 * 3.141592653589793) * v_cp))))));
if ((((v_crl) < ((0.0))) ? 1.0 : 0.0)) {
v_crl = (v_crl + (4096.0));
}
v_ci0 = std::floor(v_crl);
v_cf0 = (v_crl - v_ci0);
v_cwl = ((gx_peek(b_chb, v_ci0, (0.0)) * (((1.0) - v_cf0))) + (gx_peek(b_chb, std::fmod(((v_ci0 + (1.0))), (4096.0)), (0.0)) * v_cf0));
v_crr = (v_cw - ((v_cbase + (v_cdep * std::sin(((2.0 * 3.141592653589793) * ((v_cp + (0.25)))))))));
if ((((v_crr) < ((0.0))) ? 1.0 : 0.0)) {
v_crr = (v_crr + (4096.0));
}
v_ci1 = std::floor(v_crr);
v_cf1 = (v_crr - v_ci1);
v_cwr = ((gx_peek(b_chb, v_ci1, (0.0)) * (((1.0) - v_cf1))) + (gx_peek(b_chb, std::fmod(((v_ci1 + (1.0))), (4096.0)), (0.0)) * v_cf1));
v_fxl = ((v_fxl * (0.72)) + (v_cwl * (0.72)));
v_fxr = ((v_fxr * (0.72)) + (v_cwr * (0.72)));
}
v_dbeats = (((((g_dlydiv) < ((0.5))) ? 1.0 : 0.0)) ? ((0.25)) : (((((((g_dlydiv) < ((1.5))) ? 1.0 : 0.0)) ? (((1.0) / (3.0))) : (((((((g_dlydiv) < ((2.5))) ? 1.0 : 0.0)) ? ((0.5)) : (((((((g_dlydiv) < ((3.5))) ? 1.0 : 0.0)) ? (((2.0) / (3.0))) : (((((((g_dlydiv) < ((4.5))) ? 1.0 : 0.0)) ? ((0.75)) : (((((((g_dlydiv) < ((5.5))) ? 1.0 : 0.0)) ? ((1.0)) : (((((((g_dlydiv) < ((6.5))) ? 1.0 : 0.0)) ? ((1.5)) : ((2.0)))))))))))))))))))));
v_dtgt = gx_min((((v_dbeats * (60.0)) / gx_max(g_tempo, (20.0))) * v_fs), (191000.0));
v_dtm2 = (v_x_dtime + (((v_dtgt - v_x_dtime)) * (0.0003)));
v_x_dtime = v_dtm2;
v_dw = std::fmod(((v_x_dwi + (1.0))), (192000.0));
v_x_dwi = v_dw;
v_drd = (v_dw - v_dtm2);
if ((((v_drd) < ((0.0))) ? 1.0 : 0.0)) {
v_drd = (v_drd + (192000.0));
}
v_di0 = std::floor(v_drd);
v_df0 = (v_drd - v_di0);
v_di1 = std::fmod(((v_di0 + (1.0))), (192000.0));
v_dol2 = ((gx_peek(b_dyl, v_di0, (0.0)) * (((1.0) - v_df0))) + (gx_peek(b_dyl, v_di1, (0.0)) * v_df0));
v_dor2 = ((gx_peek(b_dyr, v_di0, (0.0)) * (((1.0) - v_df0))) + (gx_peek(b_dyr, v_di1, (0.0)) * v_df0));
v_dtc = ((1.0) - std::exp(((((0.0) - ((2.0 * 3.141592653589793) * (((1200.0) + (((13000.0) * g_dlytone) * g_dlytone)))))) / v_fs)));
v_x_dlpl = (v_x_dlpl + (((v_dol2 - v_x_dlpl)) * v_dtc));
v_x_dlpr = (v_x_dlpr + (((v_dor2 - v_x_dlpr)) * v_dtc));
v_dfb = (g_dlyfb * (0.93));
v_din = (((((g_dlyon) > ((0.5))) ? 1.0 : 0.0)) ? ((((v_fxl + v_fxr)) * (0.5))) : ((0.0)));
v_wdl = (0.0);
v_wdr = (0.0);
if ((((g_dlypp) > ((0.5))) ? 1.0 : 0.0)) {
v_wdl = (v_din + (v_dfb * v_x_dlpr));
v_wdr = (v_dfb * v_x_dlpl);
} else {
v_wdl = (v_din + (v_dfb * v_x_dlpl));
v_wdr = (v_din + (v_dfb * v_x_dlpr));
}
gx_poke(b_dyl, std::tanh(v_wdl), v_dw, (0.0));
gx_poke(b_dyr, std::tanh(v_wdr), v_dw, (0.0));
v_fxl = (v_fxl + ((g_dlymix * (1.2)) * v_x_dlpl));
v_fxr = (v_fxr + ((g_dlymix * (1.2)) * v_x_dlpr));
v_rsc = (v_fs / (48000.0));
v_rin = (((((g_revon) > ((0.5))) ? 1.0 : 0.0)) ? ((((v_fxl + v_fxr)) * (0.35))) : ((0.0)));
v_aw = std::fmod(((v_x_awi + (1.0))), (2048.0));
v_x_awi = v_aw;
v_la = std::floor(((142.0) * v_rsc));
v_va = gx_peek(b_apa, std::fmod((((v_aw - v_la) + (2048.0))), (2048.0)), (0.0));
v_yra = (v_va - ((0.6) * v_rin));
gx_poke(b_apa, (v_rin + ((0.6) * v_yra)), v_aw, (0.0));
v_lbb = std::floor(((379.0) * v_rsc));
v_vb2 = gx_peek(b_apb, std::fmod((((v_aw - v_lbb) + (2048.0))), (2048.0)), (0.0));
v_yrb = (v_vb2 - ((0.6) * v_yra));
gx_poke(b_apb, (v_yra + ((0.6) * v_yrb)), v_aw, (0.0));
v_rw = std::fmod(((v_x_rwi + (1.0))), (8192.0));
v_x_rwi = v_rw;
v_n0 = std::floor(((1687.0) * v_rsc));
v_n1 = std::floor(((1999.0) * v_rsc));
v_n2 = std::floor(((2371.0) * v_rsc));
v_n3 = std::floor(((2753.0) * v_rsc));
v_q0 = gx_peek(b_rv0, std::fmod((((v_rw - v_n0) + (8192.0))), (8192.0)), (0.0));
v_qq1 = gx_peek(b_rv1, std::fmod((((v_rw - v_n1) + (8192.0))), (8192.0)), (0.0));
v_qq2 = gx_peek(b_rv2, std::fmod((((v_rw - v_n2) + (8192.0))), (8192.0)), (0.0));
v_q3 = gx_peek(b_rv3, std::fmod((((v_rw - v_n3) + (8192.0))), (8192.0)), (0.0));
v_rdc = ((1.0) - std::exp(((((0.0) - ((2.0 * 3.141592653589793) * (((16000.0) - ((14500.0) * g_revdamp)))))) / v_fs)));
v_x_rl0 = (v_x_rl0 + (((v_q0 - v_x_rl0)) * v_rdc));
v_x_rl1 = (v_x_rl1 + (((v_qq1 - v_x_rl1)) * v_rdc));
v_x_rl2 = (v_x_rl2 + (((v_qq2 - v_x_rl2)) * v_rdc));
v_x_rl3 = (v_x_rl3 + (((v_q3 - v_x_rl3)) * v_rdc));
v_rtime = ((0.35) + (((7.65) * g_revsize) * g_revsize));
v_g0 = (v_x_rl0 * std::pow((10.0), (((((0.0) - (3.0))) * v_n0) / ((v_fs * v_rtime)))));
v_gr1 = (v_x_rl1 * std::pow((10.0), (((((0.0) - (3.0))) * v_n1) / ((v_fs * v_rtime)))));
v_gr2 = (v_x_rl2 * std::pow((10.0), (((((0.0) - (3.0))) * v_n2) / ((v_fs * v_rtime)))));
v_g3 = (v_x_rl3 * std::pow((10.0), (((((0.0) - (3.0))) * v_n3) / ((v_fs * v_rtime)))));
v_hs = (((((v_g0 + v_gr1) + v_gr2) + v_g3)) * (0.5));
gx_poke(b_rv0, ((v_yrb + v_g0) - v_hs), v_rw, (0.0));
gx_poke(b_rv1, ((v_yrb + v_gr1) - v_hs), v_rw, (0.0));
gx_poke(b_rv2, ((v_yrb + v_gr2) - v_hs), v_rw, (0.0));
gx_poke(b_rv3, ((v_yrb + v_g3) - v_hs), v_rw, (0.0));
v_rdry = (((((g_revon) > ((0.5))) ? 1.0 : 0.0)) ? (((1.0) - ((0.25) * g_revmix))) : ((1.0)));
v_fxl = ((v_fxl * v_rdry) + ((g_revmix * (0.9)) * ((v_x_rl0 + v_x_rl2))));
v_fxr = ((v_fxr * v_rdry) + ((g_revmix * (0.9)) * ((v_x_rl1 + v_x_rl3))));
g_cwi = v_x_cwi;
g_cph = v_x_cph;
g_dwi = v_x_dwi;
g_dtime = v_x_dtime;
g_dlpl = v_x_dlpl;
g_dlpr = v_x_dlpr;
g_rwi = v_x_rwi;
g_awi = v_x_awi;
g_rl0 = v_x_rl0;
g_rl1 = v_x_rl1;
g_rl2 = v_x_rl2;
g_rl3 = v_x_rl3;
out_[0] = f_softlim(v_fxl);
out_[1] = f_softlim(v_fxr);
v_p_sc = std::fmod(((g_scpos + (1.0))), (512.0));
g_scpos = v_p_sc;
gx_poke(b_meter, (((v_sql + v_sqr)) * (0.5)), ((64.0) + v_p_sc), (0.0));
gx_poke(b_meter, v_p_sc, (46.0), (0.0));
gx_poke(b_meter, v_fs, (40.0), (0.0));
gx_poke(b_meter, v_nact, (41.0), (0.0));
gx_poke(b_meter, v_lfov, (42.0), (0.0));
g_alive = (0.0);
}
}
