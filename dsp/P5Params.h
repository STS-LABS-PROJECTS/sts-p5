// STS-P5 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The parameter table (order = the host's parameter ids: append, never reorder). ui/params.json lists the same
// parameters for the interface: change both together.
#pragma once

enum EParam {
  kAFrq = 0, kASaw, kAPul, kAPw, kHsync, kBFrq, kBFn, kBSaw, kBTri, kBPul, kBPw, kBLow, kBKey, kLvA, kLvB, kLvN, kPmEnv, kPmOsc, kPmFa, kPmPwa, kPmFlt, kWmSrc, kWmAmt, kWmFa, kWmFb, kWmPwa, kWmPwb, kWmFlt, kLfRt, kLfSaw, kLfTri, kLfSq, kCut, kRes, kKbd, kFenv, kE1a, kE1d, kE1s, kE1r, kE2a, kE2d, kE2s, kE2r, kGlide, kVelf, kVela, kVmode, kUnv, kUdet, kHold, kAge, kAgeset, kSpread, kVol, kTune, kBendv, kBendf, kCho, kDlyon, kDlydiv, kDlyfb, kDlymix, kDlytone, kDlypp, kRevon, kRevsize, kRevdamp, kRevmix,
  kNumParams
};

struct P5ParamSpec { const char* key; const char* name; const char* shortName; double min, max, init;
  int nEnum; const char* const* enumLabels; const char* unit; const char* gen; double scale, off; };

static const char* const kE0[] = { "Off", "On" };
static const char* const kE1[] = { "Poly", "Mono", "Legato", "Unison" };
static const char* const kE2[] = { "1", "2", "3", "4" };
static const char* const kE3[] = { "Off", "I", "II" };
static const char* const kE4[] = { "1/16", "1/8T", "1/8", "1/4T", "1/8D", "1/4", "1/4D", "1/2" };

static const P5ParamSpec kP5Params[kNumParams] = {
  { "a_frq", "VCO A Frequency", "Freq A", -24.0, 36.0, 0.0, 0, nullptr, "st", "a_frq", 1.0, 0.0 },
  { "a_saw", "VCO A Saw", "Saw A", 0.0, 1.0, 1.0, 2, kE0, "enum", "a_saw", 1.0, 0.0 },
  { "a_pul", "VCO A Pulse", "Pulse A", 0.0, 1.0, 0.0, 2, kE0, "enum", "a_pul", 1.0, 0.0 },
  { "a_pw", "VCO A Pulse Width", "PW A", 0.0, 100.0, 50.0, 0, nullptr, "pct", "a_pw", 0.01, 0.0 },
  { "hsync", "Sync", "Sync", 0.0, 1.0, 0.0, 2, kE0, "enum", "hsync", 1.0, 0.0 },
  { "b_frq", "VCO B Frequency", "Freq B", -24.0, 36.0, 0.0, 0, nullptr, "st", "b_frq", 1.0, 0.0 },
  { "b_fn", "VCO B Fine", "Fine B", -100.0, 100.0, 8.0, 0, nullptr, "pct", "b_fn", 0.01, 0.0 },
  { "b_saw", "VCO B Saw", "Saw B", 0.0, 1.0, 1.0, 2, kE0, "enum", "b_saw", 1.0, 0.0 },
  { "b_tri", "VCO B Triangle", "Tri B", 0.0, 1.0, 0.0, 2, kE0, "enum", "b_tri", 1.0, 0.0 },
  { "b_pul", "VCO B Pulse", "Pulse B", 0.0, 1.0, 0.0, 2, kE0, "enum", "b_pul", 1.0, 0.0 },
  { "b_pw", "VCO B Pulse Width", "PW B", 0.0, 100.0, 50.0, 0, nullptr, "pct", "b_pw", 0.01, 0.0 },
  { "b_low", "VCO B Low Freq", "Lo Freq B", 0.0, 1.0, 0.0, 2, kE0, "enum", "b_low", 1.0, 0.0 },
  { "b_key", "VCO B Keyboard", "Kbd B", 0.0, 1.0, 1.0, 2, kE0, "enum", "b_key", 1.0, 0.0 },
  { "lv_a", "Mixer VCO A", "Mix A", 0.0, 100.0, 80.0, 0, nullptr, "pct", "lv_a", 0.01, 0.0 },
  { "lv_b", "Mixer VCO B", "Mix B", 0.0, 100.0, 70.0, 0, nullptr, "pct", "lv_b", 0.01, 0.0 },
  { "lv_n", "Mixer Noise", "Noise", 0.0, 100.0, 0.0, 0, nullptr, "pct", "lv_n", 0.01, 0.0 },
  { "pm_env", "Poly-Mod Filter Env", "PM Env", 0.0, 100.0, 0.0, 0, nullptr, "pct", "pm_env", 0.01, 0.0 },
  { "pm_osc", "Poly-Mod VCO B", "PM Osc B", 0.0, 100.0, 0.0, 0, nullptr, "pct", "pm_osc", 0.01, 0.0 },
  { "pm_fa", "Poly-Mod → Freq A", "PM Freq A", 0.0, 1.0, 0.0, 2, kE0, "enum", "pm_fa", 1.0, 0.0 },
  { "pm_pwa", "Poly-Mod → PW A", "PM PW A", 0.0, 1.0, 0.0, 2, kE0, "enum", "pm_pwa", 1.0, 0.0 },
  { "pm_flt", "Poly-Mod → Filter", "PM Filter", 0.0, 1.0, 0.0, 2, kE0, "enum", "pm_flt", 1.0, 0.0 },
  { "wm_src", "Wheel-Mod Source", "WM Source", 0.0, 100.0, 0.0, 0, nullptr, "pct", "wm_src", 0.01, 0.0 },
  { "wm_amt", "Wheel-Mod LFO Amount", "WM Amount", 0.0, 100.0, 0.0, 0, nullptr, "pct", "wm_amt", 0.01, 0.0 },
  { "wm_fa", "Wheel-Mod → Freq A", "WM Freq A", 0.0, 1.0, 1.0, 2, kE0, "enum", "wm_fa", 1.0, 0.0 },
  { "wm_fb", "Wheel-Mod → Freq B", "WM Freq B", 0.0, 1.0, 1.0, 2, kE0, "enum", "wm_fb", 1.0, 0.0 },
  { "wm_pwa", "Wheel-Mod → PW A", "WM PW A", 0.0, 1.0, 0.0, 2, kE0, "enum", "wm_pwa", 1.0, 0.0 },
  { "wm_pwb", "Wheel-Mod → PW B", "WM PW B", 0.0, 1.0, 0.0, 2, kE0, "enum", "wm_pwb", 1.0, 0.0 },
  { "wm_flt", "Wheel-Mod → Filter", "WM Filter", 0.0, 1.0, 0.0, 2, kE0, "enum", "wm_flt", 1.0, 0.0 },
  { "lf_rt", "LFO Rate", "LFO Rate", 0.0, 100.0, 55.0, 0, nullptr, "pct", "lf_rt", 0.01, 0.0 },
  { "lf_saw", "LFO Ramp", "LFO Ramp", 0.0, 1.0, 0.0, 2, kE0, "enum", "lf_saw", 1.0, 0.0 },
  { "lf_tri", "LFO Triangle", "LFO Tri", 0.0, 1.0, 1.0, 2, kE0, "enum", "lf_tri", 1.0, 0.0 },
  { "lf_sq", "LFO Square", "LFO Sqr", 0.0, 1.0, 0.0, 2, kE0, "enum", "lf_sq", 1.0, 0.0 },
  { "cut", "Cutoff", "Cutoff", 0.0, 100.0, 62.0, 0, nullptr, "pct", "cut", 0.01, 0.0 },
  { "res", "Resonance", "Reso", 0.0, 100.0, 0.0, 0, nullptr, "pct", "res", 0.01, 0.0 },
  { "kbd", "Filter Keyboard", "Kbd", 0.0, 100.0, 50.0, 0, nullptr, "pct", "kbd", 0.01, 0.0 },
  { "fenv", "Filter Env Amount", "Env Amt", 0.0, 100.0, 30.0, 0, nullptr, "pct", "fenv", 0.01, 0.0 },
  { "e1a", "Filter Attack", "F Att", 0.0, 100.0, 0.0, 0, nullptr, "pct", "e1a", 0.01, 0.0 },
  { "e1d", "Filter Decay", "F Dec", 0.0, 100.0, 45.0, 0, nullptr, "pct", "e1d", 0.01, 0.0 },
  { "e1s", "Filter Sustain", "F Sus", 0.0, 100.0, 40.0, 0, nullptr, "pct", "e1s", 0.01, 0.0 },
  { "e1r", "Filter Release", "F Rel", 0.0, 100.0, 35.0, 0, nullptr, "pct", "e1r", 0.01, 0.0 },
  { "e2a", "Amp Attack", "A Att", 0.0, 100.0, 0.0, 0, nullptr, "pct", "e2a", 0.01, 0.0 },
  { "e2d", "Amp Decay", "A Dec", 0.0, 100.0, 50.0, 0, nullptr, "pct", "e2d", 0.01, 0.0 },
  { "e2s", "Amp Sustain", "A Sus", 0.0, 100.0, 100.0, 0, nullptr, "pct", "e2s", 0.01, 0.0 },
  { "e2r", "Amp Release", "A Rel", 0.0, 100.0, 35.0, 0, nullptr, "pct", "e2r", 0.01, 0.0 },
  { "glide", "Glide", "Glide", 0.0, 100.0, 0.0, 0, nullptr, "pct", "glide", 0.01, 0.0 },
  { "velf", "Velocity → Filter", "Vel Filt", 0.0, 100.0, 0.0, 0, nullptr, "pct", "velf", 0.01, 0.0 },
  { "vela", "Velocity → Amp", "Vel Amp", 0.0, 100.0, 30.0, 0, nullptr, "pct", "vela", 0.01, 0.0 },
  { "vmode", "Voice Mode", "Mode", 0.0, 3.0, 0.0, 4, kE1, "enum", nullptr, 1.0, 0.0 },
  { "unv", "Unison Voices", "Uni Voices", 2.0, 8.0, 4.0, 0, nullptr, "int", nullptr, 1.0, 0.0 },
  { "udet", "Unison Detune", "Uni Det", 0.0, 100.0, 30.0, 0, nullptr, "pct", nullptr, 0.01, 0.0 },
  { "hold", "Hold", "Hold", 0.0, 1.0, 0.0, 2, kE0, "enum", nullptr, 1.0, 0.0 },
  { "age", "Age", "Age", 0.0, 100.0, 30.0, 0, nullptr, "pct", "age", 0.01, 0.0 },
  { "ageset", "Age Set", "Age Set", 0.0, 3.0, 0.0, 4, kE2, "enum", "ageset", 1.0, 0.0 },
  { "spread", "Spread", "Spread", 0.0, 100.0, 30.0, 0, nullptr, "pct", "spread", 0.01, 0.0 },
  { "vol", "Volume", "Volume", 0.0, 100.0, 35.0, 0, nullptr, "pct", "vol", 0.02, 0.0 },
  { "tune", "Master Tune", "Tune", -100.0, 100.0, 0.0, 0, nullptr, "pct", "tune", 0.01, 0.0 },
  { "bendv", "Bend Range", "Bend", 0.0, 12.0, 2.0, 0, nullptr, "int", "bendv", 1.0, 0.0 },
  { "bendf", "Bend → Filter", "Bend Filt", 0.0, 100.0, 0.0, 0, nullptr, "pct", "bendf", 0.01, 0.0 },
  { "cho", "Chorus", "Chorus", 0.0, 2.0, 0.0, 3, kE3, "enum", "cho", 1.0, 0.0 },
  { "dlyon", "Delay On", "Delay On", 0.0, 1.0, 0.0, 2, kE0, "enum", "dlyon", 1.0, 0.0 },
  { "dlydiv", "Delay Time", "Dly Time", 0.0, 7.0, 4.0, 8, kE4, "enum", "dlydiv", 1.0, 0.0 },
  { "dlyfb", "Delay Feedback", "Dly Fb", 0.0, 100.0, 35.0, 0, nullptr, "pct", "dlyfb", 0.01, 0.0 },
  { "dlymix", "Delay Mix", "Dly Mix", 0.0, 100.0, 25.0, 0, nullptr, "pct", "dlymix", 0.01, 0.0 },
  { "dlytone", "Delay Tone", "Dly Tone", 0.0, 100.0, 55.0, 0, nullptr, "pct", "dlytone", 0.01, 0.0 },
  { "dlypp", "Ping-Pong", "Ping-Pong", 0.0, 1.0, 1.0, 2, kE0, "enum", "dlypp", 1.0, 0.0 },
  { "revon", "Reverb On", "Reverb On", 0.0, 1.0, 0.0, 2, kE0, "enum", "revon", 1.0, 0.0 },
  { "revsize", "Reverb Size", "Rev Size", 0.0, 100.0, 45.0, 0, nullptr, "pct", "revsize", 0.01, 0.0 },
  { "revdamp", "Reverb Damp", "Rev Damp", 0.0, 100.0, 50.0, 0, nullptr, "pct", "revdamp", 0.01, 0.0 },
  { "revmix", "Reverb Mix", "Rev Mix", 0.0, 100.0, 22.0, 0, nullptr, "pct", "revmix", 0.01, 0.0 },
};

// the older plugin (with the sequencer): its parameter count, and where each of its parameters is now (−1: gone)
constexpr int kP5LegacyParams = 159;
static const int kP5LegacyMap[kP5LegacyParams] = { 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1 };

constexpr int kP5MeterLen = 576;
constexpr int kP5Voices = 8, kP5VtStride = 5, kP5MVoice = 0, kP5MVStride = 5;
constexpr int kP5MeterBuf = 1024, kP5VtabBuf = 64;
