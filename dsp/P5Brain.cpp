// STS-P5 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Port of the STS-P5 v8ui brain (see P5Brain.h). Names follow ui/src/device.js, line by line.
#include "P5Brain.h"
#include <algorithm>
#include <cmath>
#include <cstring>

static int jsRound(double x) { return (int) std::floor(x + 0.5); }   // Math.round

P5Brain::P5Brain(P5Gen& e) : mE(e)
{
  for (int i = 0; i < kNumParams; i++) { mVals[i] = kP5Params[i].init; mGen[i] = kP5Params[i].gen ? mE.paramIndex(kP5Params[i].gen) : -1; }
  gBend = mE.paramIndex("bend"); gWheel = mE.paramIndex("wheel"); gUdet = mE.paramIndex("udet"); gUgain = mE.paramIndex("ugain");
  mE.bind("meter", mMeter, kP5MeterBuf); mE.bind("vtab", mVtab, kP5VtabBuf);
  std::memset(mPhys, 0, sizeof mPhys);
}

void P5Brain::reset(double fs)
{
  mE.reset(fs);
  std::memset(mMeter, 0, sizeof mMeter); std::memset(mVtab, 0, sizeof mVtab);
  for (int i = 0; i < kP5Voices; i++) { mV[i] = Voice(); mVtab[i * kP5VtStride] = 60; }
  mClock = 0; mNKeys = 0; std::memset(mPhys, 0, sizeof mPhys);
  for (int i = 0; i < kNumParams; i++) forward(i);
  brainReset();
}

void P5Brain::forward(int idx) { const P5ParamSpec& p = kP5Params[idx]; if (mGen[idx] >= 0) mE.setIndex(mGen[idx], mVals[idx] * p.scale + p.off); }
void P5Brain::setParam(int idx, double v)
{
  if (idx < 0 || idx >= kNumParams) return;
  const double was = mVals[idx]; mVals[idx] = v; forward(idx);
  if (was != v) changed(idx);
}
// ui/src/device.js changed()
void P5Brain::changed(int k)
{
  if (k == kVmode) brainReset();
  else if (k == kHold) holdChanged();
  else if (k == kUdet || k == kUnv) mode();
}

// ---- ui/src/device.js ------------------------------------------------------------------------------------------
int P5Brain::vmode() const { return jsRound(mVals[kVmode]); }
int P5Brain::uniN() const { return std::max(2, std::min(kP5Voices, jsRound(mVals[kUnv]))); }
bool P5Brain::active(int v) const { return mMeter[kP5MVoice + v * kP5MVStride] > 0.00001; }
void P5Brain::put(int v, bool attack)
{
  const Voice& x = mV[v]; double* r = mVtab + v * kP5VtStride;
  r[0] = x.note < 0 ? 60 : x.note; r[1] = x.vel; r[2] = x.gate; r[4] = 0;
  if (attack) r[3] = (double) ((int) r[3] + 1);
}
void P5Brain::start(int v, int note, double vel) { mV[v].note = note; mV[v].vel = vel; mV[v].gate = 1; mV[v].at = ++mClock; put(v, true); }
void P5Brain::stop(int v) { if (mV[v].gate) { mV[v].gate = 0; mV[v].off = ++mClock; put(v, false); } }
void P5Brain::mode() { const bool u = vmode() == 3; setGen(gUdet, u ? mVals[kUdet] / 100 : 0); setGen(gUgain, u ? std::pow((double) uniN(), -0.3) : 1); }
void P5Brain::mono(bool retrig, bool wasHeld)
{
  const int n = vmode() == 3 ? uniN() : 1;
  if (!mNKeys) { for (int j = 0; j < n; j++) stop(j); return; }
  const Key& k = mKeys[mNKeys - 1];
  for (int j = 0; j < n; j++) { if (!retrig && wasHeld && mV[j].gate) { mV[j].note = k.n; put(j, false); } else start(j, k.n, k.v); }
}
void P5Brain::polyOn(int n, double vel)
{
  int v = -1, j;
  for (j = 0; j < kP5Voices && v < 0; j++) if (mV[j].note == n && (mV[j].gate || active(j))) v = j;
  if (v < 0) { for (j = 0; j < kP5Voices; j++) if (!mV[j].gate && !active(j) && (v < 0 || mV[j].off < mV[v].off)) v = j; }
  if (v < 0) { for (j = 0; j < kP5Voices; j++) if (!mV[j].gate && (v < 0 || mV[j].off < mV[v].off)) v = j; }
  if (v < 0) { v = 0; for (j = 1; j < kP5Voices; j++) if (mV[j].at < mV[v].at) v = j; }
  start(v, n, vel);
}
void P5Brain::polyOff(int n) { for (int j = 0; j < kP5Voices; j++) if (mV[j].gate && mV[j].note == n) stop(j); }
void P5Brain::removeKey(int n) { int w = 0; for (int i = 0; i < mNKeys; i++) if (mKeys[i].n != n) mKeys[w++] = mKeys[i]; mNKeys = w; }
void P5Brain::down(int n, double vel)
{
  const bool was = mNKeys > 0; const int m = vmode();
  removeKey(n); if (mNKeys < 128) mKeys[mNKeys++] = Key { n, vel };
  if (m == 0) polyOn(n, vel); else mono(m != 2 || !was, was);
}
void P5Brain::up(int n)
{
  const int m = vmode(); const int before = mNKeys ? mKeys[mNKeys - 1].n : -1;
  removeKey(n);
  if (m == 0) polyOff(n);
  else if (!mNKeys) mono(false, false);
  else if (before == n) mono(m != 2, true);
}
void P5Brain::keyOn(int n, double vel) { mode(); mPhys[n] = true; down(n, vel); }
void P5Brain::keyOff(int n) { if (!mPhys[n]) return; mPhys[n] = false; if (mVals[kHold] > 0.5) return; up(n); }
void P5Brain::holdChanged()
{
  if (mVals[kHold] > 0.5) return;
  Key copy[128]; const int n = mNKeys; std::memcpy(copy, mKeys, sizeof(Key) * n);
  for (int i = 0; i < n; i++) if (!mPhys[copy[i].n]) up(copy[i].n);
}
void P5Brain::brainReset() { allOff(); mode(); }
void P5Brain::allOff() { mNKeys = 0; std::memset(mPhys, 0, sizeof mPhys); for (int j = 0; j < kP5Voices; j++) stop(j); }

// ---- the keys (ui/src/device.js) ---------------------------------------------------------------------------------
void P5Brain::midinote(int n, int v)
{
  if (n < 0 || n > 127) return;
  if (v > 0) keyOn(n, v / 127.0); else keyOff(n);
}
void P5Brain::bend(double c) { setGen(gBend, std::max(-1.0, std::min(1.0, c))); }
void P5Brain::cc(int n, int v)
{
  if (n == 1) setGen(gWheel, v / 127.0);
  else if ((n == 123 || n == 120) && v == 0) allOff();
}
void P5Brain::allNotesOff() { allOff(); }

