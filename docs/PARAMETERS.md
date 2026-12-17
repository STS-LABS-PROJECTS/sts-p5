# STS-P5 — parameters

Every parameter the host sees, in host order (the order is the parameter id: `dsp/P5Params.h`). Ranges are in the
parameter's own units; the interface may show some of them in friendlier ones (a cutoff in Hz, a time in ms).
All 69 are automatable and saved with your project.

- [Global](#global)
- [VCO A](#vco-a)
- [VCO B](#vco-b)
- [Mixer](#mixer)
- [Poly-Mod](#poly-mod)
- [Wheel-Mod](#wheel-mod)
- [LFO](#lfo)
- [Filter](#filter)
- [Amp](#amp)
- [Velocity](#velocity)
- [Unison](#unison)
- [Age](#age)
- [Bend](#bend)
- [Delay](#delay)
- [Reverb](#reverb)

## Global

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 4 | Sync | Off · On | Off |
| 32 | Cutoff | 0 … 100 % | 62 % |
| 33 | Resonance | 0 … 100 % | 0 % |
| 44 | Glide | 0 … 100 % | 0 % |
| 47 | Voice Mode | Poly · Mono · Legato · Unison | Poly |
| 50 | Hold | Off · On | Off |
| 53 | Spread | 0 … 100 % | 30 % |
| 54 | Volume | 0 … 100 % | 35 % |
| 55 | Master Tune | −100 … 100 % | 0 % |
| 58 | Chorus | Off · I · II | Off |
| 64 | Ping-Pong | Off · On | On |

## VCO A

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 0 | VCO A Frequency | −24 … 36 st | 0 st |
| 1 | VCO A Saw | Off · On | On |
| 2 | VCO A Pulse | Off · On | Off |
| 3 | VCO A Pulse Width | 0 … 100 % | 50 % |

## VCO B

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 5 | VCO B Frequency | −24 … 36 st | 0 st |
| 6 | VCO B Fine | −100 … 100 % | 8 % |
| 7 | VCO B Saw | Off · On | On |
| 8 | VCO B Triangle | Off · On | Off |
| 9 | VCO B Pulse | Off · On | Off |
| 10 | VCO B Pulse Width | 0 … 100 % | 50 % |
| 11 | VCO B Low Freq | Off · On | Off |
| 12 | VCO B Keyboard | Off · On | On |

## Mixer

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 13 | Mixer VCO A | 0 … 100 % | 80 % |
| 14 | Mixer VCO B | 0 … 100 % | 70 % |
| 15 | Mixer Noise | 0 … 100 % | 0 % |

## Poly-Mod

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 16 | Poly-Mod Filter Env | 0 … 100 % | 0 % |
| 17 | Poly-Mod VCO B | 0 … 100 % | 0 % |
| 18 | Poly-Mod → Freq A | Off · On | Off |
| 19 | Poly-Mod → PW A | Off · On | Off |
| 20 | Poly-Mod → Filter | Off · On | Off |

## Wheel-Mod

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 21 | Wheel-Mod Source | 0 … 100 % | 0 % |
| 22 | Wheel-Mod LFO Amount | 0 … 100 % | 0 % |
| 23 | Wheel-Mod → Freq A | Off · On | On |
| 24 | Wheel-Mod → Freq B | Off · On | On |
| 25 | Wheel-Mod → PW A | Off · On | Off |
| 26 | Wheel-Mod → PW B | Off · On | Off |
| 27 | Wheel-Mod → Filter | Off · On | Off |

## LFO

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 28 | LFO Rate | 0 … 100 % | 55 % |
| 29 | LFO Ramp | Off · On | Off |
| 30 | LFO Triangle | Off · On | On |
| 31 | LFO Square | Off · On | Off |

## Filter

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 34 | Filter Keyboard | 0 … 100 % | 50 % |
| 35 | Filter Env Amount | 0 … 100 % | 30 % |
| 36 | Filter Attack | 0 … 100 % | 0 % |
| 37 | Filter Decay | 0 … 100 % | 45 % |
| 38 | Filter Sustain | 0 … 100 % | 40 % |
| 39 | Filter Release | 0 … 100 % | 35 % |

## Amp

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 40 | Amp Attack | 0 … 100 % | 0 % |
| 41 | Amp Decay | 0 … 100 % | 50 % |
| 42 | Amp Sustain | 0 … 100 % | 100 % |
| 43 | Amp Release | 0 … 100 % | 35 % |

## Velocity

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 45 | Velocity → Filter | 0 … 100 % | 0 % |
| 46 | Velocity → Amp | 0 … 100 % | 30 % |

## Unison

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 48 | Unison Voices | 2 … 8 | 4 |
| 49 | Unison Detune | 0 … 100 % | 30 % |

## Age

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 51 | Age | 0 … 100 % | 30 % |
| 52 | Age Set | 1 · 2 · 3 · 4 | 1 |

## Bend

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 56 | Bend Range | 0 … 12 | 2 |
| 57 | Bend → Filter | 0 … 100 % | 0 % |

## Delay

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 59 | Delay On | Off · On | Off |
| 60 | Delay Time | 1/16 · 1/8T · 1/8 · 1/4T · 1/8D · 1/4 · 1/4D · 1/2 | 1/8D |
| 61 | Delay Feedback | 0 … 100 % | 35 % |
| 62 | Delay Mix | 0 … 100 % | 25 % |
| 63 | Delay Tone | 0 … 100 % | 55 % |

## Reverb

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 65 | Reverb On | Off · On | Off |
| 66 | Reverb Size | 0 … 100 % | 45 % |
| 67 | Reverb Damp | 0 … 100 % | 50 % |
| 68 | Reverb Mix | 0 … 100 % | 22 % |


[← back to the README](../README.md)
