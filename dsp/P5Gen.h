// STS-P5 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The voice engine: written first in GenExpr for the instrument's Max for Live version and translated to C++; this is
// now its source. tools/p5-render.cpp renders it without a host (see the README).
#pragma once
#include <vector>
#include <cmath>
#include <algorithm>

/** a buffer the engine reads and writes: channels × length, channel-major (Buffer: bound by the owner; Data: owned) */
struct GxBuf { double* data = nullptr; int len = 0; int ch = 1; };

class P5Gen
{
public:
  static constexpr int kNumIn = 1, kNumOut = 2, kNumParams = 71;
  P5Gen();
  /** all state as when gen~ compiles: Params to their defaults, Histories to their initial values, Data to zero, the noise seed */
  void reset(double fs);
  /** sets a Param by name (clamped as gen~ does); false if unknown */
  bool set(const char* name, double v);
  int paramIndex(const char* name) const;          // -1 if unknown
  void setIndex(int i, double v);                  // clamped
  double getIndex(int i) const;
  static const char* paramName(int i);
  /** binds a Buffer (by its gen~ name) to memory the owner keeps; false if unknown */
  bool bind(const char* name, double* data, int len, int ch = 1);
  GxBuf* data(const char* name);                   // a Data, or nullptr
  void tick(const double* in_, double* out_);

  double fs_ = 48000;
  double g_a_frq = 0.0;
  double g_a_saw = 1.0;
  double g_a_pul = 0.0;
  double g_a_pw = 0.5;
  double g_hsync = 0.0;
  double g_b_frq = 0.0;
  double g_b_fn = 0.1;
  double g_b_saw = 1.0;
  double g_b_tri = 0.0;
  double g_b_pul = 0.0;
  double g_b_pw = 0.5;
  double g_b_low = 0.0;
  double g_b_key = 1.0;
  double g_lv_a = 0.8;
  double g_lv_b = 0.8;
  double g_lv_n = 0.0;
  double g_pm_env = 0.0;
  double g_pm_osc = 0.0;
  double g_pm_fa = 0.0;
  double g_pm_pwa = 0.0;
  double g_pm_flt = 0.0;
  double g_wm_src = 0.0;
  double g_wm_amt = 0.0;
  double g_wm_fa = 1.0;
  double g_wm_fb = 1.0;
  double g_wm_pwa = 0.0;
  double g_wm_pwb = 0.0;
  double g_wm_flt = 0.0;
  double g_lf_rt = 0.55;
  double g_lf_saw = 0.0;
  double g_lf_tri = 1.0;
  double g_lf_sq = 0.0;
  double g_cut = 0.62;
  double g_res = 0.0;
  double g_kbd = 1.0;
  double g_fenv = 0.3;
  double g_e1a = 0.0;
  double g_e1d = 0.45;
  double g_e1s = 0.4;
  double g_e1r = 0.35;
  double g_e2a = 0.0;
  double g_e2d = 0.5;
  double g_e2s = 1.0;
  double g_e2r = 0.35;
  double g_glide = 0.0;
  double g_velf = 0.0;
  double g_vela = 0.3;
  double g_age = 0.3;
  double g_ageset = 0.0;
  double g_tune = 0.0;
  double g_bend = 0.0;
  double g_bendv = 2.0;
  double g_bendf = 0.0;
  double g_wheel = 0.0;
  double g_spread = 0.3;
  double g_vol = 1.0;
  double g_voices = 8.0;
  double g_udet = 0.0;
  double g_ugain = 1.0;
  double g_cho = 0.0;
  double g_tempo = 120.0;
  double g_dlyon = 0.0;
  double g_dlydiv = 4.0;
  double g_dlyfb = 0.35;
  double g_dlymix = 0.25;
  double g_dlytone = 0.55;
  double g_dlypp = 1.0;
  double g_revon = 0.0;
  double g_revsize = 0.45;
  double g_revdamp = 0.5;
  double g_revmix = 0.22;
  double g_cwi = 0.0;
  double g_cph = 0.0;
  double g_dwi = 0.0;
  double g_dtime = 24000.0;
  double g_dlpl = 0.0;
  double g_dlpr = 0.0;
  double g_rwi = 0.0;
  double g_awi = 0.0;
  double g_rl0 = 0.0;
  double g_rl1 = 0.0;
  double g_rl2 = 0.0;
  double g_rl3 = 0.0;
  double g_alive = 0.0;
  double g_scpos = 0.0;
  double g_inited = 0.0;
  double g_firp = 0.0;
  double g_lfph = 0.0;
  double g_lfrn = 0.0;
  double g_wnz = 0.0;
  std::vector<double> s_vs; GxBuf b_vs;
  std::vector<double> s_ag; GxBuf b_ag;
  std::vector<double> s_firl; GxBuf b_firl;
  std::vector<double> s_firr; GxBuf b_firr;
  std::vector<double> s_chb; GxBuf b_chb;
  std::vector<double> s_dyl; GxBuf b_dyl;
  std::vector<double> s_dyr; GxBuf b_dyr;
  std::vector<double> s_rv0; GxBuf b_rv0;
  std::vector<double> s_rv1; GxBuf b_rv1;
  std::vector<double> s_rv2; GxBuf b_rv2;
  std::vector<double> s_rv3; GxBuf b_rv3;
  std::vector<double> s_apa; GxBuf b_apa;
  std::vector<double> s_apb; GxBuf b_apb;
  GxBuf b_meter;
  GxBuf b_vtab;
private:
  unsigned int ns_ = 2463534242u;
  double noise_() { ns_ ^= ns_ << 13; ns_ ^= ns_ >> 17; ns_ ^= ns_ << 5; return ns_ / 2147483648.0 - 1.0; }
};
