// STS-P5 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-J8 · developed by Stereotape Syndicate — STS LABS
// made by the plugin build
var VERSION = "1.0.0";
var STS_MARK = [["M",0.5,0],["C",0.63261,0,0.75978,0.05268,0.85355,0.14645],["C",0.94732,0.24021,1,0.36739,1,0.5],["C",1,0.63261,0.94732,0.75978,0.85355,0.85355],["C",0.75978,0.94732,0.63261,1,0.5,1],["C",0.36739,1,0.24021,0.94732,0.14645,0.85355],["C",0.05268,0.75978,0,0.63261,0,0.5],["C",0,0.36739,0.05268,0.24021,0.14645,0.14645],["C",0.24021,0.05268,0.36739,0,0.5,0],["Z"],["M",0.5,0.11803],["C",0.45831,0.11803,0.41733,0.12485,0.37854,0.13786],["L",0.43927,0.31893],["C",0.41505,0.32705,0.3927,0.33996,0.37355,0.35687],["L",0.24711,0.21374],["C",0.24122,0.21894,0.23549,0.22433,0.22991,0.22991],["C",0.17643,0.28338,0.14045,0.35108,0.12565,0.42412],["L",0.31282,0.46206],["C",0.30775,0.4871,0.30775,0.5129,0.31282,0.53794],["L",0.12565,0.57588],["C",0.14045,0.64891,0.17643,0.71661,0.22991,0.77009],["C",0.23549,0.77567,0.24123,0.78106,0.24711,0.78626],["L",0.37355,0.64313],["C",0.3927,0.66004,0.41505,0.67295,0.43927,0.68107],["L",0.37854,0.86214],["C",0.41733,0.87515,0.45831,0.88197,0.5,0.88197],["C",0.54169,0.88197,0.58267,0.87515,0.62146,0.86214],["L",0.56073,0.68107],["C",0.58495,0.67295,0.6073,0.66004,0.62645,0.64313],["L",0.75289,0.78626],["C",0.75877,0.78106,0.76451,0.77567,0.77009,0.77009],["C",0.82357,0.71661,0.85955,0.64891,0.87435,0.57588],["L",0.68718,0.53794],["C",0.69225,0.5129,0.69225,0.4871,0.68718,0.46206],["L",0.87435,0.42412],["C",0.85955,0.35108,0.82357,0.28338,0.77009,0.22991],["C",0.76451,0.22433,0.75877,0.21894,0.75289,0.21374],["L",0.62645,0.35687],["C",0.6073,0.33996,0.58495,0.32705,0.56073,0.31893],["L",0.62146,0.13786],["C",0.58267,0.12485,0.54168,0.11803,0.5,0.11803],["Z"]];
var Q = {"VOICES":8,"VT_STRIDE":5,"M_VOICE":0,"M_VSTRIDE":5,"M_FS":40,"M_ACTIVE":41,"M_LFO":42,"METER_STEP":44,"M_STEPN":45,"M_SCPOS":46,"PAT_STRIDE":5,"ARP":100,"SCOPE":64,"SCOPE_LEN":512};
var PARAMS = [{"k":"a_frq","n":"VCO A Frequency","s":"Freq A","type":"float","min":-24,"max":36,"init":0,"gen":"a_frq","scale":1,"unit":"st"},{"k":"a_saw","n":"VCO A Saw","s":"Saw A","type":"enum","e":["Off","On"],"init":1,"gen":"a_saw"},{"k":"a_pul","n":"VCO A Pulse","s":"Pulse A","type":"enum","e":["Off","On"],"init":0,"gen":"a_pul"},{"k":"a_pw","n":"VCO A Pulse Width","s":"PW A","type":"float","min":0,"max":100,"init":50,"gen":"a_pw","scale":0.01,"unit":"pct"},{"k":"hsync","n":"Sync","s":"Sync","type":"enum","e":["Off","On"],"init":0,"gen":"hsync"},{"k":"b_frq","n":"VCO B Frequency","s":"Freq B","type":"float","min":-24,"max":36,"init":0,"gen":"b_frq","scale":1,"unit":"st"},{"k":"b_fn","n":"VCO B Fine","s":"Fine B","type":"float","min":-100,"max":100,"init":8,"gen":"b_fn","scale":0.01,"unit":"pct"},{"k":"b_saw","n":"VCO B Saw","s":"Saw B","type":"enum","e":["Off","On"],"init":1,"gen":"b_saw"},{"k":"b_tri","n":"VCO B Triangle","s":"Tri B","type":"enum","e":["Off","On"],"init":0,"gen":"b_tri"},{"k":"b_pul","n":"VCO B Pulse","s":"Pulse B","type":"enum","e":["Off","On"],"init":0,"gen":"b_pul"},{"k":"b_pw","n":"VCO B Pulse Width","s":"PW B","type":"float","min":0,"max":100,"init":50,"gen":"b_pw","scale":0.01,"unit":"pct"},{"k":"b_low","n":"VCO B Low Freq","s":"Lo Freq B","type":"enum","e":["Off","On"],"init":0,"gen":"b_low"},{"k":"b_key","n":"VCO B Keyboard","s":"Kbd B","type":"enum","e":["Off","On"],"init":1,"gen":"b_key"},{"k":"lv_a","n":"Mixer VCO A","s":"Mix A","type":"float","min":0,"max":100,"init":80,"gen":"lv_a","scale":0.01,"unit":"pct"},{"k":"lv_b","n":"Mixer VCO B","s":"Mix B","type":"float","min":0,"max":100,"init":70,"gen":"lv_b","scale":0.01,"unit":"pct"},{"k":"lv_n","n":"Mixer Noise","s":"Noise","type":"float","min":0,"max":100,"init":0,"gen":"lv_n","scale":0.01,"unit":"pct"},{"k":"pm_env","n":"Poly-Mod Filter Env","s":"PM Env","type":"float","min":0,"max":100,"init":0,"gen":"pm_env","scale":0.01,"unit":"pct"},{"k":"pm_osc","n":"Poly-Mod VCO B","s":"PM Osc B","type":"float","min":0,"max":100,"init":0,"gen":"pm_osc","scale":0.01,"unit":"pct"},{"k":"pm_fa","n":"Poly-Mod → Freq A","s":"PM Freq A","type":"enum","e":["Off","On"],"init":0,"gen":"pm_fa"},{"k":"pm_pwa","n":"Poly-Mod → PW A","s":"PM PW A","type":"enum","e":["Off","On"],"init":0,"gen":"pm_pwa"},{"k":"pm_flt","n":"Poly-Mod → Filter","s":"PM Filter","type":"enum","e":["Off","On"],"init":0,"gen":"pm_flt"},{"k":"wm_src","n":"Wheel-Mod Source","s":"WM Source","type":"float","min":0,"max":100,"init":0,"gen":"wm_src","scale":0.01,"unit":"pct"},{"k":"wm_amt","n":"Wheel-Mod LFO Amount","s":"WM Amount","type":"float","min":0,"max":100,"init":0,"gen":"wm_amt","scale":0.01,"unit":"pct"},{"k":"wm_fa","n":"Wheel-Mod → Freq A","s":"WM Freq A","type":"enum","e":["Off","On"],"init":1,"gen":"wm_fa"},{"k":"wm_fb","n":"Wheel-Mod → Freq B","s":"WM Freq B","type":"enum","e":["Off","On"],"init":1,"gen":"wm_fb"},{"k":"wm_pwa","n":"Wheel-Mod → PW A","s":"WM PW A","type":"enum","e":["Off","On"],"init":0,"gen":"wm_pwa"},{"k":"wm_pwb","n":"Wheel-Mod → PW B","s":"WM PW B","type":"enum","e":["Off","On"],"init":0,"gen":"wm_pwb"},{"k":"wm_flt","n":"Wheel-Mod → Filter","s":"WM Filter","type":"enum","e":["Off","On"],"init":0,"gen":"wm_flt"},{"k":"lf_rt","n":"LFO Rate","s":"LFO Rate","type":"float","min":0,"max":100,"init":55,"gen":"lf_rt","scale":0.01,"unit":"pct"},{"k":"lf_saw","n":"LFO Ramp","s":"LFO Ramp","type":"enum","e":["Off","On"],"init":0,"gen":"lf_saw"},{"k":"lf_tri","n":"LFO Triangle","s":"LFO Tri","type":"enum","e":["Off","On"],"init":1,"gen":"lf_tri"},{"k":"lf_sq","n":"LFO Square","s":"LFO Sqr","type":"enum","e":["Off","On"],"init":0,"gen":"lf_sq"},{"k":"cut","n":"Cutoff","s":"Cutoff","type":"float","min":0,"max":100,"init":62,"gen":"cut","scale":0.01,"unit":"pct"},{"k":"res","n":"Resonance","s":"Reso","type":"float","min":0,"max":100,"init":0,"gen":"res","scale":0.01,"unit":"pct"},{"k":"kbd","n":"Filter Keyboard","s":"Kbd","type":"float","min":0,"max":100,"init":50,"gen":"kbd","scale":0.01,"unit":"pct"},{"k":"fenv","n":"Filter Env Amount","s":"Env Amt","type":"float","min":0,"max":100,"init":30,"gen":"fenv","scale":0.01,"unit":"pct"},{"k":"e1a","n":"Filter Attack","s":"F Att","type":"float","min":0,"max":100,"init":0,"gen":"e1a","scale":0.01,"unit":"pct"},{"k":"e1d","n":"Filter Decay","s":"F Dec","type":"float","min":0,"max":100,"init":45,"gen":"e1d","scale":0.01,"unit":"pct"},{"k":"e1s","n":"Filter Sustain","s":"F Sus","type":"float","min":0,"max":100,"init":40,"gen":"e1s","scale":0.01,"unit":"pct"},{"k":"e1r","n":"Filter Release","s":"F Rel","type":"float","min":0,"max":100,"init":35,"gen":"e1r","scale":0.01,"unit":"pct"},{"k":"e2a","n":"Amp Attack","s":"A Att","type":"float","min":0,"max":100,"init":0,"gen":"e2a","scale":0.01,"unit":"pct"},{"k":"e2d","n":"Amp Decay","s":"A Dec","type":"float","min":0,"max":100,"init":50,"gen":"e2d","scale":0.01,"unit":"pct"},{"k":"e2s","n":"Amp Sustain","s":"A Sus","type":"float","min":0,"max":100,"init":100,"gen":"e2s","scale":0.01,"unit":"pct"},{"k":"e2r","n":"Amp Release","s":"A Rel","type":"float","min":0,"max":100,"init":35,"gen":"e2r","scale":0.01,"unit":"pct"},{"k":"glide","n":"Glide","s":"Glide","type":"float","min":0,"max":100,"init":0,"gen":"glide","scale":0.01,"unit":"pct"},{"k":"velf","n":"Velocity → Filter","s":"Vel Filt","type":"float","min":0,"max":100,"init":0,"gen":"velf","scale":0.01,"unit":"pct"},{"k":"vela","n":"Velocity → Amp","s":"Vel Amp","type":"float","min":0,"max":100,"init":30,"gen":"vela","scale":0.01,"unit":"pct"},{"k":"vmode","n":"Voice Mode","s":"Mode","type":"enum","e":["Poly","Mono","Legato","Unison"],"init":0,"gen":null},{"k":"unv","n":"Unison Voices","s":"Uni Voices","type":"float","min":2,"max":8,"init":4,"gen":null,"scale":1,"unit":"int"},{"k":"udet","n":"Unison Detune","s":"Uni Det","type":"float","min":0,"max":100,"init":30,"gen":null,"scale":0.01,"unit":"pct"},{"k":"hold","n":"Hold","s":"Hold","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"age","n":"Age","s":"Age","type":"float","min":0,"max":100,"init":30,"gen":"age","scale":0.01,"unit":"pct"},{"k":"ageset","n":"Age Set","s":"Age Set","type":"enum","e":["1","2","3","4"],"init":0,"gen":"ageset"},{"k":"spread","n":"Spread","s":"Spread","type":"float","min":0,"max":100,"init":30,"gen":"spread","scale":0.01,"unit":"pct"},{"k":"vol","n":"Volume","s":"Volume","type":"float","min":0,"max":100,"init":35,"gen":"vol","scale":0.02,"unit":"pct"},{"k":"tune","n":"Master Tune","s":"Tune","type":"float","min":-100,"max":100,"init":0,"gen":"tune","scale":0.01,"unit":"pct"},{"k":"bendv","n":"Bend Range","s":"Bend","type":"float","min":0,"max":12,"init":2,"gen":"bendv","scale":1,"unit":"int"},{"k":"bendf","n":"Bend → Filter","s":"Bend Filt","type":"float","min":0,"max":100,"init":0,"gen":"bendf","scale":0.01,"unit":"pct"},{"k":"cho","n":"Chorus","s":"Chorus","type":"enum","e":["Off","I","II"],"init":0,"gen":"cho"},{"k":"dlyon","n":"Delay On","s":"Delay On","type":"enum","e":["Off","On"],"init":0,"gen":"dlyon"},{"k":"dlydiv","n":"Delay Time","s":"Dly Time","type":"enum","e":["1/16","1/8T","1/8","1/4T","1/8D","1/4","1/4D","1/2"],"init":4,"gen":"dlydiv"},{"k":"dlyfb","n":"Delay Feedback","s":"Dly Fb","type":"float","min":0,"max":100,"init":35,"gen":"dlyfb","scale":0.01,"unit":"pct"},{"k":"dlymix","n":"Delay Mix","s":"Dly Mix","type":"float","min":0,"max":100,"init":25,"gen":"dlymix","scale":0.01,"unit":"pct"},{"k":"dlytone","n":"Delay Tone","s":"Dly Tone","type":"float","min":0,"max":100,"init":55,"gen":"dlytone","scale":0.01,"unit":"pct"},{"k":"dlypp","n":"Ping-Pong","s":"Ping-Pong","type":"enum","e":["Off","On"],"init":1,"gen":"dlypp"},{"k":"revon","n":"Reverb On","s":"Reverb On","type":"enum","e":["Off","On"],"init":0,"gen":"revon"},{"k":"revsize","n":"Reverb Size","s":"Rev Size","type":"float","min":0,"max":100,"init":45,"gen":"revsize","scale":0.01,"unit":"pct"},{"k":"revdamp","n":"Reverb Damp","s":"Rev Damp","type":"float","min":0,"max":100,"init":50,"gen":"revdamp","scale":0.01,"unit":"pct"},{"k":"revmix","n":"Reverb Mix","s":"Rev Mix","type":"float","min":0,"max":100,"init":22,"gen":"revmix","scale":0.01,"unit":"pct"}];
var FACTORY = [{"name":"Brass & Pads","presets":[{"n":"Init","s":{"a_frq":0,"a_saw":1,"a_pul":0,"a_pw":50,"hsync":0,"b_frq":0,"b_fn":8,"b_saw":1,"b_tri":0,"b_pul":0,"b_pw":50,"b_low":0,"b_key":1,"lv_a":80,"lv_b":70,"lv_n":0,"pm_env":0,"pm_osc":0,"pm_fa":0,"pm_pwa":0,"pm_flt":0,"wm_src":0,"wm_amt":0,"wm_fa":1,"wm_fb":1,"wm_pwa":0,"wm_pwb":0,"wm_flt":0,"lf_rt":55,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":62,"res":0,"kbd":50,"fenv":30,"e1a":0,"e1d":45,"e1s":40,"e1r":35,"e2a":0,"e2d":50,"e2s":100,"e2r":35,"glide":0,"velf":0,"vela":30,"vmode":0,"unv":4,"udet":30,"hold":0,"age":30,"ageset":0,"spread":30,"vol":35,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Five Brass","s":{"a_frq":0,"a_saw":1,"a_pul":0,"a_pw":50,"hsync":0,"b_frq":0,"b_fn":14,"b_saw":1,"b_tri":0,"b_pul":0,"b_pw":50,"b_low":0,"b_key":1,"lv_a":80,"lv_b":75,"lv_n":0,"pm_env":0,"pm_osc":0,"pm_fa":0,"pm_pwa":0,"pm_flt":0,"wm_src":0,"wm_amt":0,"wm_fa":0,"wm_fb":0,"wm_pwa":0,"wm_pwb":0,"wm_flt":0,"lf_rt":60,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":38,"res":12,"kbd":50,"fenv":42,"e1a":34,"e1d":56,"e1s":50,"e1r":42,"e2a":22,"e2d":50,"e2s":90,"e2r":42,"glide":0,"velf":35,"vela":45,"vmode":0,"unv":4,"udet":30,"hold":0,"age":40,"ageset":0,"spread":40,"vol":48.5,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Sync Brass","s":{"a_frq":5,"a_saw":1,"a_pul":0,"a_pw":50,"hsync":1,"b_frq":0,"b_fn":10,"b_saw":1,"b_tri":0,"b_pul":0,"b_pw":50,"b_low":0,"b_key":1,"lv_a":80,"lv_b":50,"lv_n":0,"pm_env":22,"pm_osc":0,"pm_fa":1,"pm_pwa":0,"pm_flt":0,"wm_src":0,"wm_amt":0,"wm_fa":0,"wm_fb":0,"wm_pwa":0,"wm_pwb":0,"wm_flt":0,"lf_rt":60,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":42,"res":18,"kbd":50,"fenv":38,"e1a":26,"e1d":52,"e1s":45,"e1r":40,"e2a":14,"e2d":50,"e2s":90,"e2r":38,"glide":0,"velf":30,"vela":45,"vmode":0,"unv":4,"udet":30,"hold":0,"age":35,"ageset":0,"spread":40,"vol":60.5,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Soft Horns","s":{"a_frq":0,"a_saw":1,"a_pul":0,"a_pw":50,"hsync":0,"b_frq":-12,"b_fn":0,"b_saw":0,"b_tri":1,"b_pul":0,"b_pw":50,"b_low":0,"b_key":1,"lv_a":80,"lv_b":70,"lv_n":0,"pm_env":0,"pm_osc":0,"pm_fa":0,"pm_pwa":0,"pm_flt":0,"wm_src":0,"wm_amt":0,"wm_fa":0,"wm_fb":0,"wm_pwa":0,"wm_pwb":0,"wm_flt":0,"lf_rt":60,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":40,"res":5,"kbd":60,"fenv":25,"e1a":50,"e1d":60,"e1s":70,"e1r":50,"e2a":42,"e2d":50,"e2s":100,"e2r":50,"glide":0,"velf":0,"vela":35,"vmode":0,"unv":4,"udet":30,"hold":0,"age":40,"ageset":0,"spread":40,"vol":57,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Velvet PWM","s":{"a_frq":0,"a_saw":0,"a_pul":1,"a_pw":40,"hsync":0,"b_frq":0,"b_fn":12,"b_saw":0,"b_tri":0,"b_pul":1,"b_pw":60,"b_low":0,"b_key":1,"lv_a":80,"lv_b":75,"lv_n":0,"pm_env":0,"pm_osc":0,"pm_fa":0,"pm_pwa":0,"pm_flt":0,"wm_src":0,"wm_amt":55,"wm_fa":0,"wm_fb":0,"wm_pwa":1,"wm_pwb":1,"wm_flt":0,"lf_rt":56,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":60,"res":8,"kbd":50,"fenv":10,"e1a":60,"e1d":45,"e1s":40,"e1r":40,"e2a":55,"e2d":50,"e2s":100,"e2r":62,"glide":0,"velf":0,"vela":20,"vmode":0,"unv":4,"udet":30,"hold":0,"age":50,"ageset":0,"spread":60,"vol":34.5,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Slow Bloom","s":{"a_frq":0,"a_saw":1,"a_pul":0,"a_pw":50,"hsync":0,"b_frq":-12,"b_fn":10,"b_saw":1,"b_tri":0,"b_pul":0,"b_pw":50,"b_low":0,"b_key":1,"lv_a":80,"lv_b":70,"lv_n":0,"pm_env":0,"pm_osc":0,"pm_fa":0,"pm_pwa":0,"pm_flt":0,"wm_src":0,"wm_amt":0,"wm_fa":0,"wm_fb":0,"wm_pwa":0,"wm_pwb":0,"wm_flt":0,"lf_rt":60,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":32,"res":30,"kbd":50,"fenv":35,"e1a":78,"e1d":80,"e1s":50,"e1r":70,"e2a":50,"e2d":50,"e2s":100,"e2r":70,"glide":0,"velf":0,"vela":10,"vmode":0,"unv":4,"udet":30,"hold":0,"age":50,"ageset":0,"spread":60,"vol":49,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Glass Choir","s":{"a_frq":0,"a_saw":0,"a_pul":1,"a_pw":20,"hsync":0,"b_frq":12,"b_fn":0,"b_saw":0,"b_tri":1,"b_pul":0,"b_pw":50,"b_low":0,"b_key":1,"lv_a":80,"lv_b":60,"lv_n":0,"pm_env":0,"pm_osc":0,"pm_fa":0,"pm_pwa":0,"pm_flt":0,"wm_src":0,"wm_amt":4,"wm_fa":1,"wm_fb":1,"wm_pwa":0,"wm_pwb":0,"wm_flt":0,"lf_rt":70,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":60,"res":55,"kbd":70,"fenv":8,"e1a":0,"e1d":45,"e1s":40,"e1r":40,"e2a":55,"e2d":50,"e2s":100,"e2r":62,"glide":0,"velf":0,"vela":20,"vmode":0,"unv":4,"udet":30,"hold":0,"age":45,"ageset":0,"spread":70,"vol":51,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"String Machine","s":{"a_frq":0,"a_saw":1,"a_pul":0,"a_pw":50,"hsync":0,"b_frq":0,"b_fn":20,"b_saw":1,"b_tri":0,"b_pul":0,"b_pw":50,"b_low":0,"b_key":1,"lv_a":80,"lv_b":80,"lv_n":0,"pm_env":0,"pm_osc":0,"pm_fa":0,"pm_pwa":0,"pm_flt":0,"wm_src":0,"wm_amt":5,"wm_fa":1,"wm_fb":1,"wm_pwa":0,"wm_pwb":0,"wm_flt":0,"lf_rt":72,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":60,"res":6,"kbd":60,"fenv":6,"e1a":0,"e1d":45,"e1s":40,"e1r":40,"e2a":56,"e2d":50,"e2s":100,"e2r":60,"glide":0,"velf":0,"vela":25,"vmode":0,"unv":4,"udet":30,"hold":0,"age":55,"ageset":0,"spread":70,"vol":44,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Dark Strings","s":{"a_frq":0,"a_saw":0,"a_pul":1,"a_pw":35,"hsync":0,"b_frq":0,"b_fn":16,"b_saw":0,"b_tri":0,"b_pul":1,"b_pw":65,"b_low":0,"b_key":1,"lv_a":80,"lv_b":80,"lv_n":0,"pm_env":0,"pm_osc":0,"pm_fa":0,"pm_pwa":0,"pm_flt":0,"wm_src":0,"wm_amt":40,"wm_fa":0,"wm_fb":0,"wm_pwa":1,"wm_pwb":1,"wm_flt":0,"lf_rt":62,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":50,"res":10,"kbd":60,"fenv":30,"e1a":0,"e1d":45,"e1s":40,"e1r":40,"e2a":60,"e2d":50,"e2s":100,"e2r":62,"glide":0,"velf":0,"vela":25,"vmode":0,"unv":4,"udet":30,"hold":0,"age":50,"ageset":0,"spread":60,"vol":34.5,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}}]},{"name":"Bass & Lead","presets":[{"n":"Funk Bass","s":{"a_frq":0,"a_saw":1,"a_pul":1,"a_pw":40,"hsync":0,"b_frq":-12,"b_fn":0,"b_saw":0,"b_tri":0,"b_pul":1,"b_pw":45,"b_low":0,"b_key":1,"lv_a":80,"lv_b":75,"lv_n":0,"pm_env":0,"pm_osc":0,"pm_fa":0,"pm_pwa":0,"pm_flt":0,"wm_src":0,"wm_amt":0,"wm_fa":0,"wm_fb":0,"wm_pwa":0,"wm_pwb":0,"wm_flt":0,"lf_rt":60,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":32,"res":40,"kbd":50,"fenv":45,"e1a":0,"e1d":42,"e1s":8,"e1r":30,"e2a":0,"e2d":50,"e2s":75,"e2r":22,"glide":0,"velf":35,"vela":40,"vmode":1,"unv":4,"udet":30,"hold":0,"age":20,"ageset":0,"spread":40,"vol":60,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Sync Growl","s":{"a_frq":12,"a_saw":1,"a_pul":0,"a_pw":50,"hsync":1,"b_frq":0,"b_fn":0,"b_saw":1,"b_tri":0,"b_pul":0,"b_pw":50,"b_low":0,"b_key":1,"lv_a":80,"lv_b":55,"lv_n":0,"pm_env":28,"pm_osc":0,"pm_fa":1,"pm_pwa":0,"pm_flt":0,"wm_src":0,"wm_amt":0,"wm_fa":0,"wm_fb":0,"wm_pwa":0,"wm_pwb":0,"wm_flt":0,"lf_rt":60,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":50,"res":20,"kbd":50,"fenv":20,"e1a":0,"e1d":48,"e1s":10,"e1r":30,"e2a":0,"e2d":50,"e2s":100,"e2r":24,"glide":0,"velf":0,"vela":35,"vmode":1,"unv":4,"udet":30,"hold":0,"age":20,"ageset":0,"spread":40,"vol":80,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Round Sub","s":{"a_frq":0,"a_saw":0,"a_pul":1,"a_pw":50,"hsync":0,"b_frq":-12,"b_fn":0,"b_saw":0,"b_tri":1,"b_pul":0,"b_pw":50,"b_low":0,"b_key":1,"lv_a":80,"lv_b":80,"lv_n":0,"pm_env":0,"pm_osc":0,"pm_fa":0,"pm_pwa":0,"pm_flt":0,"wm_src":0,"wm_amt":0,"wm_fa":0,"wm_fb":0,"wm_pwa":0,"wm_pwb":0,"wm_flt":0,"lf_rt":60,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":36,"res":5,"kbd":40,"fenv":12,"e1a":0,"e1d":50,"e1s":40,"e1r":40,"e2a":5,"e2d":50,"e2s":100,"e2r":30,"glide":18,"velf":0,"vela":20,"vmode":2,"unv":4,"udet":30,"hold":0,"age":20,"ageset":0,"spread":40,"vol":56.5,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Sync Lead","s":{"a_frq":7,"a_saw":1,"a_pul":0,"a_pw":50,"hsync":1,"b_frq":0,"b_fn":0,"b_saw":0,"b_tri":0,"b_pul":0,"b_pw":50,"b_low":0,"b_key":1,"lv_a":80,"lv_b":0,"lv_n":0,"pm_env":34,"pm_osc":0,"pm_fa":1,"pm_pwa":0,"pm_flt":0,"wm_src":0,"wm_amt":5,"wm_fa":1,"wm_fb":0,"wm_pwa":0,"wm_pwb":0,"wm_flt":0,"lf_rt":74,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":82,"res":15,"kbd":50,"fenv":10,"e1a":0,"e1d":62,"e1s":25,"e1r":40,"e2a":0,"e2d":50,"e2s":100,"e2r":40,"glide":20,"velf":0,"vela":30,"vmode":2,"unv":4,"udet":30,"hold":0,"age":30,"ageset":0,"spread":40,"vol":75.5,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Hollow Fifths","s":{"a_frq":0,"a_saw":0,"a_pul":1,"a_pw":50,"hsync":0,"b_frq":7,"b_fn":4,"b_saw":0,"b_tri":0,"b_pul":1,"b_pw":50,"b_low":0,"b_key":1,"lv_a":80,"lv_b":60,"lv_n":0,"pm_env":0,"pm_osc":0,"pm_fa":0,"pm_pwa":0,"pm_flt":0,"wm_src":0,"wm_amt":5,"wm_fa":1,"wm_fb":1,"wm_pwa":0,"wm_pwb":0,"wm_flt":0,"lf_rt":72,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":60,"res":45,"kbd":70,"fenv":20,"e1a":0,"e1d":55,"e1s":50,"e1r":40,"e2a":0,"e2d":50,"e2s":100,"e2r":36,"glide":24,"velf":0,"vela":35,"vmode":2,"unv":4,"udet":30,"hold":0,"age":30,"ageset":0,"spread":40,"vol":62,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Stack Lead","s":{"a_frq":0,"a_saw":1,"a_pul":0,"a_pw":50,"hsync":0,"b_frq":0,"b_fn":6,"b_saw":1,"b_tri":0,"b_pul":0,"b_pw":50,"b_low":0,"b_key":1,"lv_a":80,"lv_b":70,"lv_n":0,"pm_env":0,"pm_osc":0,"pm_fa":0,"pm_pwa":0,"pm_flt":0,"wm_src":0,"wm_amt":0,"wm_fa":0,"wm_fb":0,"wm_pwa":0,"wm_pwb":0,"wm_flt":0,"lf_rt":60,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":62,"res":15,"kbd":50,"fenv":22,"e1a":0,"e1d":55,"e1s":40,"e1r":40,"e2a":0,"e2d":50,"e2s":100,"e2r":36,"glide":16,"velf":0,"vela":30,"vmode":3,"unv":6,"udet":35,"hold":0,"age":40,"ageset":0,"spread":80,"vol":51.5,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}}]},{"name":"Poly-Mod & Keys","presets":[{"n":"FM Bells","s":{"a_frq":0,"a_saw":0,"a_pul":1,"a_pw":50,"hsync":0,"b_frq":19,"b_fn":0,"b_saw":0,"b_tri":1,"b_pul":0,"b_pw":50,"b_low":0,"b_key":1,"lv_a":80,"lv_b":0,"lv_n":0,"pm_env":0,"pm_osc":42,"pm_fa":1,"pm_pwa":0,"pm_flt":0,"wm_src":0,"wm_amt":0,"wm_fa":0,"wm_fb":0,"wm_pwa":0,"wm_pwb":0,"wm_flt":0,"lf_rt":60,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":78,"res":5,"kbd":60,"fenv":10,"e1a":0,"e1d":60,"e1s":0,"e1r":40,"e2a":0,"e2d":70,"e2s":0,"e2r":66,"glide":0,"velf":30,"vela":50,"vmode":0,"unv":4,"udet":30,"hold":0,"age":30,"ageset":0,"spread":60,"vol":70,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Mod Sweep","s":{"a_frq":0,"a_saw":1,"a_pul":0,"a_pw":50,"hsync":1,"b_frq":7,"b_fn":0,"b_saw":1,"b_tri":0,"b_pul":0,"b_pw":50,"b_low":0,"b_key":1,"lv_a":80,"lv_b":60,"lv_n":0,"pm_env":40,"pm_osc":0,"pm_fa":1,"pm_pwa":0,"pm_flt":1,"wm_src":0,"wm_amt":0,"wm_fa":0,"wm_fb":0,"wm_pwa":0,"wm_pwb":0,"wm_flt":0,"lf_rt":60,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":42,"res":30,"kbd":50,"fenv":25,"e1a":20,"e1d":62,"e1s":20,"e1r":50,"e2a":5,"e2d":50,"e2s":85,"e2r":50,"glide":0,"velf":0,"vela":35,"vmode":0,"unv":4,"udet":30,"hold":0,"age":35,"ageset":0,"spread":50,"vol":65,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Poly Pluck","s":{"a_frq":0,"a_saw":1,"a_pul":1,"a_pw":30,"hsync":0,"b_frq":12,"b_fn":6,"b_saw":1,"b_tri":0,"b_pul":0,"b_pw":50,"b_low":0,"b_key":1,"lv_a":80,"lv_b":50,"lv_n":0,"pm_env":0,"pm_osc":0,"pm_fa":0,"pm_pwa":0,"pm_flt":0,"wm_src":0,"wm_amt":0,"wm_fa":0,"wm_fb":0,"wm_pwa":0,"wm_pwb":0,"wm_flt":0,"lf_rt":60,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":32,"res":32,"kbd":60,"fenv":50,"e1a":0,"e1d":44,"e1s":0,"e1r":44,"e2a":0,"e2d":56,"e2s":0,"e2r":52,"glide":0,"velf":40,"vela":40,"vmode":0,"unv":4,"udet":30,"hold":0,"age":35,"ageset":0,"spread":60,"vol":81.5,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Clav Five","s":{"a_frq":0,"a_saw":0,"a_pul":1,"a_pw":14,"hsync":0,"b_frq":0,"b_fn":0,"b_saw":0,"b_tri":0,"b_pul":0,"b_pw":50,"b_low":0,"b_key":1,"lv_a":100,"lv_b":0,"lv_n":0,"pm_env":0,"pm_osc":0,"pm_fa":0,"pm_pwa":0,"pm_flt":0,"wm_src":0,"wm_amt":0,"wm_fa":0,"wm_fb":0,"wm_pwa":0,"wm_pwb":0,"wm_flt":0,"lf_rt":60,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":46,"res":38,"kbd":100,"fenv":40,"e1a":0,"e1d":40,"e1s":12,"e1r":30,"e2a":0,"e2d":60,"e2s":30,"e2r":30,"glide":0,"velf":45,"vela":50,"vmode":0,"unv":4,"udet":30,"hold":0,"age":30,"ageset":0,"spread":40,"vol":84.5,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Singing Filter","s":{"a_frq":0,"a_saw":1,"a_pul":0,"a_pw":50,"hsync":0,"b_frq":0,"b_fn":0,"b_saw":0,"b_tri":0,"b_pul":0,"b_pw":50,"b_low":0,"b_key":1,"lv_a":0,"lv_b":0,"lv_n":0,"pm_env":0,"pm_osc":0,"pm_fa":0,"pm_pwa":0,"pm_flt":0,"wm_src":0,"wm_amt":0,"wm_fa":0,"wm_fb":0,"wm_pwa":0,"wm_pwb":0,"wm_flt":0,"lf_rt":60,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":50,"res":96,"kbd":100,"fenv":22,"e1a":0,"e1d":50,"e1s":0,"e1r":40,"e2a":0,"e2d":72,"e2s":55,"e2r":62,"glide":0,"velf":0,"vela":30,"vmode":0,"unv":4,"udet":30,"hold":0,"age":30,"ageset":0,"spread":60,"vol":83.5,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Noise Storm","s":{"a_frq":0,"a_saw":1,"a_pul":0,"a_pw":50,"hsync":0,"b_frq":0,"b_fn":0,"b_saw":0,"b_tri":0,"b_pul":0,"b_pw":50,"b_low":0,"b_key":1,"lv_a":0,"lv_b":0,"lv_n":100,"pm_env":0,"pm_osc":0,"pm_fa":0,"pm_pwa":0,"pm_flt":0,"wm_src":70,"wm_amt":50,"wm_fa":0,"wm_fb":0,"wm_pwa":0,"wm_pwb":0,"wm_flt":1,"lf_rt":50,"lf_saw":0,"lf_tri":1,"lf_sq":0,"cut":62,"res":82,"kbd":100,"fenv":0,"e1a":0,"e1d":45,"e1s":40,"e1r":40,"e2a":60,"e2d":50,"e2s":100,"e2r":70,"glide":0,"velf":0,"vela":10,"vmode":0,"unv":4,"udet":30,"hold":0,"age":30,"ageset":0,"spread":80,"vol":94.5,"tune":0,"bendv":2,"bendf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}}]}];
var SOUND_KEYS = ["a_frq","a_saw","a_pul","a_pw","hsync","b_frq","b_fn","b_saw","b_tri","b_pul","b_pw","b_low","b_key","lv_a","lv_b","lv_n","pm_env","pm_osc","pm_fa","pm_pwa","pm_flt","wm_src","wm_amt","wm_fa","wm_fb","wm_pwa","wm_pwb","wm_flt","lf_rt","lf_saw","lf_tri","lf_sq","cut","res","kbd","fenv","e1a","e1d","e1s","e1r","e2a","e2d","e2s","e2r","glide","velf","vela","vmode","unv","udet","hold","age","ageset","spread","vol","tune","bendv","bendf","cho","dlyon","dlydiv","dlyfb","dlymix","dlytone","dlypp","revon","revsize","revdamp","revmix"];
var PRODUCT = 'STS-P5', ON_ACCENT = [0.14, 0.09, 0.02];

//
// The STS family look, shared by the devices' faces (v8ui): colours, type, rounded panels, glow strokes, knobs,
// pills, segmented switches, number fields, icon buttons, selectors, the STS mark and wordmark. The device's own
// script defines what these read: R (hit regions), hover, drag, shown / vals / spec (parameter values), fmt()
// (value text), noteFlash, spin, VERSION, STS_MARK.

var LIME = [0.79, 1.0, 0.32], PINK = [1.0, 0.34, 0.56], CYAN = [0.32, 0.84, 1.0], BLUE = [0.47, 0.6, 1.0], AMBER = [1.0, 0.74, 0.32];
var ORANGE = [1.0, 0.56, 0.2], RED = [1.0, 0.38, 0.33], VIOLET = [0.66, 0.5, 1.0];
// each STS device has its own colour (STS-ACID lime): ACCENT, and the gradients of its mark and wordmark
var ACCENT = LIME, MARK_A = LIME, MARK_B = CYAN, WORD_B = [0.45, 1, 0.8];
var INK = [0.92, 0.93, 0.95], DIM = [0.52, 0.54, 0.6], FAINT = [0.33, 0.35, 0.4];
var F_BOLD = 'Ableton Sans Bold', F_MED = 'Ableton Sans Medium', F_LIGHT = 'Ableton Sans Light';
var g = mgraphics;
// where the face runs: 'live' (the Max for Live device) or 'plugin' (the VST3/CLAP build defines HOST_KIND before this file)
var HOST = typeof HOST_KIND !== 'undefined' ? HOST_KIND : 'live';
function rgba(c, a) { g.set_source_rgba(c[0], c[1], c[2], a === undefined ? 1 : a); }
function mix(c, d, t) { return [c[0] + (d[0] - c[0]) * t, c[1] + (d[1] - c[1]) * t, c[2] + (d[2] - c[2]) * t]; }
function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function rr(x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  g.new_path(); g.move_to(x + r, y); g.line_to(x + w - r, y); g.arc(x + w - r, y + r, r, -Math.PI / 2, 0); g.line_to(x + w, y + h - r);
  g.arc(x + w - r, y + h - r, r, 0, Math.PI / 2); g.line_to(x + r, y + h); g.arc(x + r, y + h - r, r, Math.PI / 2, Math.PI); g.line_to(x, y + r);
  g.arc(x + r, y + r, r, Math.PI, 1.5 * Math.PI); g.close_path();
}
function vgrad(y0, y1, stops) { var p = g.pattern_create_linear(0, y0, 0, y1); stops.forEach(function (s) { p.add_color_stop_rgba(s[0], s[1][0], s[1][1], s[1][2], s[2]); }); g.set_source(p); }
function font(f, size) { g.select_font_face(f); g.set_font_size(size); }
/** text with letter spacing; align 0 left, 0.5 centre, 1 right; returns the width */
function text(str, x, y, f, size, col, a, align, track) {
  font(f, size); track = track || 0; str = '' + str;
  var w = 0, ws = []; for (var i = 0; i < str.length; i++) { var cw = g.text_measure(str[i])[0]; ws.push(cw); w += cw; } w += track * Math.max(0, str.length - 1);
  var cx = x - w * (align || 0);
  if (col) rgba(col, a);
  if (!track) { g.move_to(cx, y); g.show_text(str); return w; }
  for (var k = 0; k < str.length; k++) { g.move_to(cx, y); g.show_text(str[k]); cx += ws[k] + track; }
  return w;
}
/** stroke the current path as a soft glow + core */
function glowStroke(col, a, width) {
  g.set_line_cap('round');
  rgba(col, 0.06 * a); g.set_line_width(width * 5); g.stroke_preserve();
  rgba(col, 0.14 * a); g.set_line_width(width * 2.6); g.stroke_preserve();
  rgba(col, a); g.set_line_width(width); g.stroke();
}
/** a section of the face: no card around it (v2, flat) — an open zone with a hairline on its left */
function panel(x, y, w, h) {
  if (x > 12) { g.new_path(); g.move_to(x - 3.5, y + 10); g.line_to(x - 3.5, y + h - 10); rgba([1, 1, 1], 0.07); g.set_line_width(1); g.stroke(); }
}
/** a section with its name: a small accent dot and the label, nothing boxed */
function stsSection(x, w, name, col) {
  panel(x, 6, w, 157);
  if (name) { g.new_path(); g.arc(x + 12.5, 17, 1.8, 0, 2 * Math.PI); rgba(col || ACCENT, 0.9); g.fill(); text(name, x + 19, 20, F_BOLD, 7.5, DIM, 1, 0, 1.6); }
}
/** an LED (a lamp with a soft halo when lit) */
function stsLed(cx, cy, on, col) {
  if (on) { var h = g.pattern_create_radial(cx, cy, 0, cx, cy, 7); h.add_color_stop_rgba(0, col[0], col[1], col[2], 0.45); h.add_color_stop_rgba(1, col[0], col[1], col[2], 0); g.set_source(h); g.new_path(); g.arc(cx, cy, 7, 0, 2 * Math.PI); g.fill(); }
  g.new_path(); g.arc(cx, cy, 2.6, 0, 2 * Math.PI); rgba(on ? mix(col, [1, 1, 1], 0.3) : [0.2, 0.21, 0.23], 1); g.fill();
}
/** a flat key: a soft fill, tinted when on (no outline) */
function stsKey(x, y, w, h, on, col, hot) {
  rr(x, y, w, h, Math.min(5, h / 2)); if (on) rgba(col, hot ? 0.24 : 0.17); else rgba([1, 1, 1], hot ? 0.09 : 0.05); g.fill();
}
/** a switch with an LED and its label (the family's on / off control) */
function stsLedSwitch(id, x, y, w, label, on, col, key, value) {
  var hot = hover === id, h = 16; R.push({ id: id, kind: 'toggle', extra: key, x: x, y: y, w: w, h: h });
  stsKey(x, y, w, h, on, col, hot); stsLed(x + 8.5, y + h / 2, on, col);
  if (value) text(value, x + 16 + (w - 20) / 2, y + 11.5, F_MED, 8.5, col, 1, 0.5, 0.2);
  else text(label, x + 16 + (w - 20) / 2, y + 11, F_BOLD, 7.5, on ? INK : DIM, 1, 0.5, 0.8);
}
/** the page tabs: words in a column, the page shown in the accent with a bar beside it (no boxes); the SEQ tab
 *  pulses with the steps while the sequencer runs */
function stsPageTabs(x, w, labels, seqIndex, running, onText) {
  panel(x, 6, w, 157);
  var th = 151 / labels.length;
  for (var i = 0; i < labels.length; i++) {
    var ty = 9 + i * th, sel = page === i, id = 'page:' + i, hot = hover === id;
    R.push({ id: id, kind: 'page', n: i, x: x, y: ty, w: w, h: th });
    if (sel) { rr(x + 1, ty + 5, 2.5, th - 10, 1.25); rgba(ACCENT, 1); g.fill(); rr(x + 5, ty + 2, w - 7, th - 4, 5); rgba(ACCENT, 0.1); g.fill(); }
    var run = i === seqIndex && !sel && running, pl = 0.55 + 0.45 * (seqCur >= 0 ? seqFlash[seqCur] : 0);
    var tc = sel ? ACCENT : run ? ACCENT : hot ? INK : DIM, ta = run ? pl : 1;
    if (th < 36) text(labels[i], x + w / 2 + 2, ty + th / 2 + 2.8, F_BOLD, 7.5, tc, ta, 0.5, 0.4);   // short tabs: the word across
    else { g.save(); g.translate(x + w / 2 + 4.6, ty + th / 2); g.rotate(-Math.PI / 2); text(labels[i], 0, 0, F_BOLD, 7.5, tc, ta, 0.5, 1.4); g.restore(); }
  }
}
/** the sequencer's mode switch — the same control, in the same place (the SEQ header's left end), on every device:
 *  OFF | SEQ (| ARP) */
function stsSeqMode(x, y, k, labels) { segmented('sw:' + k, k, x, y, 34 * labels.length, 16, labels, ACCENT); return x + 34 * labels.length + 4; }
/** the sequencer's clock: FREE (its own tempo) | LIVE (Live's transport; HOST in the plugin), then the tempo field */
function stsSeqSync(x, y, k, live) {
  segmented('sw:' + k, k, x, y, 60, 16, ['FREE', HOST === 'plugin' ? 'HOST' : 'LIVE'], ACCENT);
  field('f:bpm', 'bpm', x + 64, y, 52, 16, live ? 'SYNC' : vals.bpm.toFixed(1), 'BPM', live);
  return x + 120;
}


var A0 = 0.75 * Math.PI, SWEEP = 1.5 * Math.PI;
/** quiet: no label / value text under it (its label is drawn by someone else, e.g. a switch) */
function knob(k, cx, cy, r, label, col, quiet) {
  var p = spec[k], t = clamp01((shown[k] - p.min) / (p.max - p.min)), bip = p.min < 0, id = 'k:' + k;
  var hot = hover === id || (drag && drag.id === id);
  R.push({ id: id, kind: 'knob', k: k, x: cx - r - 6, y: cy - r - 6, w: 2 * r + 12, h: 2 * r + 22 });
  var tr = r + 4.5, a = A0 + t * SWEEP, from = bip ? 1.5 * Math.PI : A0;
  g.set_line_cap('round');
  g.new_path(); g.arc(cx, cy, tr, A0, A0 + SWEEP); rgba([1, 1, 1], hot ? 0.12 : 0.065); g.set_line_width(2.2); g.stroke();
  if (Math.abs(a - from) > 0.01) { g.new_path(); if (a >= from) g.arc(cx, cy, tr, from, a); else g.arc(cx, cy, tr, a, from); glowStroke(col, hot ? 1 : 0.92, 2.2); }
  // body: a flat disc, lit softly from above (v2: no rim, no drop shadow)
  vgrad(cy - r, cy + r, [[0, [hot ? 0.25 : 0.21, hot ? 0.255 : 0.215, hot ? 0.28 : 0.235], 1], [1, [0.115, 0.12, 0.135], 1]]);
  g.new_path(); g.arc(cx, cy, r, 0, 2 * Math.PI); g.fill();
  // pointer
  var ca = Math.cos(a), sa = Math.sin(a);
  g.new_path(); g.move_to(cx + ca * r * 0.32, cy + sa * r * 0.32); g.line_to(cx + ca * r * 0.78, cy + sa * r * 0.78);
  g.set_line_cap('round'); rgba(INK, 0.95); g.set_line_width(r > 16 ? 2.4 : 2); g.stroke();
  // label, or the value while hovered / dragged
  var ly = cy + r + 15;
  if (quiet) return;
  if (hot) text(fmt(k, vals[k]), cx, ly, F_MED, 9, col, 1, 0.5, 0.3);
  else text(label, cx, ly, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
}
function pill(id, x, y, w, h, label, on, col, kind, extra, size) {
  var hot = hover === id; R.push({ id: id, kind: kind || 'button', x: x, y: y, w: w, h: h, extra: extra });
  rr(x, y, w, h, h / 2);
  if (on) { vgrad(y, y + h, [[0, col, 0.95], [1, mix(col, [0, 0, 0], 0.18), 0.95]]); g.fill(); rr(x, y, w, h, h / 2); glowStroke(col, 0.5, 1); }
  else { rgba([1, 1, 1], hot ? 0.1 : 0.055); g.fill(); }
  if (label) text(label, x + w / 2, y + h / 2 + (size || 7.5) * 0.4, F_BOLD, size || 7.5, on ? [0.06, 0.07, 0.05] : (hot ? INK : DIM), 1, 0.5, size ? 0.6 : 1);
}
function segmented(id, k, x, y, w, h, labels, col) {
  var n = labels.length, sw = w / n, pos = shown[k], hot = hover === id;
  R.push({ id: id, kind: 'seg', k: k, x: x, y: y, w: w, h: h, n: n });
  rr(x, y, w, h, h / 2); rgba(hot ? [1, 1, 1] : [0, 0, 0], hot ? 0.07 : 0.3); g.fill();
  var kx = x + 2 + pos * sw; rr(kx, y + 2, sw - 4, h - 4, (h - 4) / 2); vgrad(y, y + h, [[0, col, 1], [1, mix(col, [0, 0, 0], 0.2), 1]]); g.fill();
  rr(kx, y + 2, sw - 4, h - 4, (h - 4) / 2); glowStroke(col, 0.35, 1);
  for (var i = 0; i < n; i++) { var on = Math.round(vals[k]) === i; text(labels[i], x + sw * (i + 0.5), y + h / 2 + 3, F_BOLD, 7.5, on ? [0.06, 0.07, 0.05] : DIM, 1, 0.5, 1); }
}
function field(id, k, x, y, w, h, value, unit, dim) {
  var hot = hover === id || (drag && drag.id === id); R.push({ id: id, kind: 'field', k: k, x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 4); rgba([0, 0, 0], 0.3); g.fill(); if (hot) { rr(x + 0.5, y + 0.5, w - 1, h - 1, 4); rgba(ACCENT, 0.5); g.set_line_width(1); g.stroke(); }
  var vw = text(value, x + 7, y + h / 2 + 3.5, F_MED, 10, dim ? FAINT : INK, 1, 0, 0);
  text(unit, x + 11 + vw, y + h / 2 + 3, F_BOLD, 7.5, dim ? FAINT : DIM, 1, 0, 1);
}
function iconButton(id, x, y, w, h, draw) {
  var hot = hover === id; R.push({ id: id, kind: 'button', x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 4); rgba([1, 1, 1], hot ? 0.1 : 0.045); g.fill();
  rgba(hot ? INK : DIM, 1); g.set_line_width(1.4); g.set_line_cap('round'); draw(x + w / 2, y + h / 2);
}
function chevron(cx, cy, d, hot) { g.new_path(); g.move_to(cx - d * 2, cy - 3.5); g.line_to(cx + d * 2, cy); g.line_to(cx - d * 2, cy + 3.5); rgba(hot ? ACCENT : DIM, 1); g.set_line_width(1.4); g.set_line_cap('round'); g.stroke(); }
function arrow(cx, cy, d) { g.new_path(); g.move_to(cx - d * 4, cy); g.line_to(cx + d * 4, cy); g.move_to(cx + d * 1, cy - 3); g.line_to(cx + d * 4, cy); g.line_to(cx + d * 1, cy + 3); g.stroke(); }

var spin = 0;
function stsMark(cx, cy, size, angle) {
  var ca = Math.cos(angle), sa = Math.sin(angle), px = function (u, v) { var X = (u - 0.5) * size, Y = (v - 0.5) * size; return [cx + X * ca - Y * sa, cy + X * sa + Y * ca]; };
  g.new_path();
  for (var i = 0; i < STS_MARK.length; i++) {
    var c = STS_MARK[i], a1, a2, a3;
    if (c[0] === 'M') { a1 = px(c[1], c[2]); g.move_to(a1[0], a1[1]); }
    else if (c[0] === 'L') { a1 = px(c[1], c[2]); g.line_to(a1[0], a1[1]); }
    else if (c[0] === 'C') { a1 = px(c[1], c[2]); a2 = px(c[3], c[4]); a3 = px(c[5], c[6]); g.curve_to(a1[0], a1[1], a2[0], a2[1], a3[0], a3[1]); }
    else g.close_path();
  }
}
function markFill(cx, cy, size) { var p = g.pattern_create_linear(cx - size / 2, cy - size / 2, cx + size / 2, cy + size / 2); p.add_color_stop_rgba(0, MARK_A[0], MARK_A[1], MARK_A[2], 1); p.add_color_stop_rgba(1, MARK_B[0], MARK_B[1], MARK_B[2], 1); g.set_source(p); }
function logo(x, y, word) {
  var cx = x + 11, cy = y + 11.5, size = 22.5;
  R.push({ id: 'logo', kind: 'button', x: x - 4, y: y - 4, w: 138, h: 28 });
  if (noteFlash > 0.02) { stsMark(cx, cy, size * (1.06 + 0.12 * (1 - noteFlash)), spin); rgba(ACCENT, 0.3 * noteFlash); g.fill(); }
  stsMark(cx, cy, size, spin); markFill(cx, cy, size); g.fill();
  // wordmark
  var tx = x + 28, by = y + 17.5;
  var w1 = text('STS', tx, by, F_LIGHT, 15, INK, 0.95, 0, 1.2);
  rr(tx + w1 + 2.5, by - 6.2, 5, 2.2, 1.1); rgba(ACCENT, 0.9); g.fill();
  var ax = tx + w1 + 10, lg = g.pattern_create_linear(ax, 0, ax + 44, 0); lg.add_color_stop_rgba(0, ACCENT[0], ACCENT[1], ACCENT[2], 1); lg.add_color_stop_rgba(1, WORD_B[0], WORD_B[1], WORD_B[2], 1);
  rgba(ACCENT, 0.08 + 0.3 * noteFlash); [[-0.7, 0], [0.7, 0], [0, -0.7], [0, 0.7]].forEach(function (d) { text(word, ax + d[0], by + d[1], F_BOLD, 15, null, 1, 0, 1.4); });
  g.set_source(lg); var wA = text(word, ax, by, F_BOLD, 15, null, 1, 0, 1.4);
  text('v' + VERSION.split('.').slice(0, 2).join('.'), ax + wA + 5, by - 0.5, F_BOLD, 7.5, DIM, 1, 0, 0.6);
}
function fit(t, maxw, f, size, track) {
  font(f, size); var wOf = function (q) { return g.text_measure(q)[0] + track * Math.max(0, q.length - 1); };
  if (wOf(t) <= maxw) return t; while (t.length > 1 && wOf(t + '…') > maxw) t = t.slice(0, -1); return t + '…';
}
// the browser, over the display: bank tabs, a two-column list, actions
function selector(id, x, y, w, h, label, col) {
  var hot = hover === id + ':prev' || hover === id + ':next' || hover === id;
  R.push({ id: id + ':prev', kind: 'gsel', key: id, d: -1, x: x, y: y, w: 18, h: h }, { id: id + ':next', kind: 'gsel', key: id, d: 1, x: x + w - 18, y: y, w: 18, h: h }, { id: id, kind: 'gsel', key: id, d: 1, x: x + 18, y: y, w: w - 36, h: h });
  rr(x, y, w, h, h / 2); rgba(hot ? col : [0, 0, 0], hot ? 0.12 : 0.3); g.fill();
  chevron(x + 10, y + h / 2, -1, hover === id + ':prev'); chevron(x + w - 10, y + h / 2, 1, hover === id + ':next');
  text(fit(label, w - 34, F_BOLD, h < 18 ? 7.5 : 8, 0.9), x + w / 2, y + h / 2 + 3, F_BOLD, h < 18 ? 7.5 : 8, col, 1, 0.5, 0.9);
}
function hz(f) { return f >= 1000 ? (f / 1000).toFixed(f >= 10000 ? 1 : 2) + ' kHz' : Math.round(f) + ' Hz'; }
function noteName(n) { n = Math.round(n); return NAMES[((n % 12) + 12) % 12] + (Math.floor(n / 12) - 2); }

//
// STS-P5 — the keyboard brain: which of the eight voices plays which key (from STS-J8's, one sound, no layers).
//   POLY     the voices in turn; a released note rings on while the next key takes another voice
//   MONO     one voice, the last key; every new key strikes again; letting go returns to the key still held
//   LEGATO   one voice, the last key; no new strike while a key is held (the older key comes back, legato)
//   UNISON   UNISON VOICES voices stacked on the last key, spread by DETUNE; strikes like MONO
//   HOLD keeps the released keys sounding until it is switched off.
// io: { get(k) → the parameter's value, write(i, [note, vel, gate, 0]) (no new attack), trigger(i, […]) (a new
// attack), active(i) → the voice still sounds, set(name, v) → an engine parameter }
function p5Brain(io) {
  var NV = 8, clock = 0, V = [], held = [], phys = {}, i;
  for (i = 0; i < NV; i++) V.push({ note: -1, vel: 0, gate: 0, at: 0, off: 0 });
  function vmode() { return Math.round(io.get('vmode')); }
  function uniN() { return Math.max(2, Math.min(NV, Math.round(io.get('unv')))); }
  function put(v, attack) { var x = V[v], row = [x.note < 0 ? 60 : x.note, x.vel, x.gate, 0]; if (attack) io.trigger(v, row); else io.write(v, row); }
  function start(v, note, vel) { V[v].note = note; V[v].vel = vel; V[v].gate = 1; V[v].at = ++clock; put(v, true); }
  function stop(v) { if (V[v].gate) { V[v].gate = 0; V[v].off = ++clock; put(v, false); } }
  // the engine's share: unison detune and its level, only in UNISON
  function mode() { var u = vmode() === 3; io.set('udet', u ? io.get('udet') / 100 : 0); io.set('ugain', u ? Math.pow(uniN(), -0.3) : 1); }
  function mono(retrig, wasHeld) {
    var n = vmode() === 3 ? uniN() : 1, j;
    if (!held.length) { for (j = 0; j < n; j++) stop(j); return; }
    var k = held[held.length - 1];
    for (j = 0; j < n; j++) { if (!retrig && wasHeld && V[j].gate) { V[j].note = k.n; put(j, false); } else start(j, k.n, k.v); }
  }
  function polyOn(n, vel) {
    var v = -1, j;
    for (j = 0; j < NV && v < 0; j++) if (V[j].note === n && (V[j].gate || io.active(j))) v = j;   // the same key again
    if (v < 0) { for (j = 0; j < NV; j++) if (!V[j].gate && !io.active(j) && (v < 0 || V[j].off < V[v].off)) v = j; }   // a silent voice, the longest idle
    if (v < 0) { for (j = 0; j < NV; j++) if (!V[j].gate && (v < 0 || V[j].off < V[v].off)) v = j; }                // else the oldest tail
    if (v < 0) { v = 0; for (j = 1; j < NV; j++) if (V[j].at < V[v].at) v = j; }                                  // else the oldest held note
    start(v, n, vel);
  }
  function polyOff(n) { for (var j = 0; j < NV; j++) if (V[j].gate && V[j].note === n) stop(j); }
  function down(n, vel) {
    var was = held.length > 0, m = vmode();
    held = held.filter(function (k) { return k.n !== n; }); held.push({ n: n, v: vel });
    if (m === 0) polyOn(n, vel); else mono(m !== 2 || !was, was);
  }
  function up(n) {
    var m = vmode(), before = held.length && held[held.length - 1].n;
    held = held.filter(function (k) { return k.n !== n; });
    if (m === 0) polyOff(n);
    else if (!held.length) mono(false, false);
    else if (before === n) mono(m !== 2, true);   // the last key let go: back to the one still held (a new strike, except LEGATO)
  }
  return {
    voices: V,
    noteOn: function (n, vel) { mode(); phys[n] = 1; down(n, vel); },
    noteOff: function (n) { if (!phys[n]) return; delete phys[n]; if (io.get('hold') > 0.5) return; up(n); },
    /** HOLD switched off: let go of every key no finger is on */
    holdChanged: function () { if (io.get('hold') > 0.5) return; held.slice().forEach(function (k) { if (!phys[k.n]) up(k.n); }); },
    /** a change of voice mode: everything off, the engine's share refreshed */
    reset: function () { held = []; phys = {}; for (var j = 0; j < NV; j++) stop(j); mode(); },
    allOff: function () { held = []; phys = {}; for (var j = 0; j < NV; j++) stop(j); },
    refresh: mode,
  };
}

//
// STS-P5 — the whole device face + brain (one embedded v8ui), drawn with the STS kit. Adapted from
// STS-J8's, one sound, no layers.
// Injected by the build: VERSION, STS_MARK, Q (the engine's layout), PARAMS and the switch labels.
// The Live parameters stay as hidden live.* objects; this script draws every control, edits them through those
// objects, forwards them to gen~ (value × scale + off), plays MIDI through the keyboard brain (POLY,
// MONO, LEGATO, UNISON, HOLD), writes the voice table and animates the display from the engine's meter buffer.
//
// Messages in:  bufnames <meter> <voice table> <pattern> · tplay <0/1> · midinote <pitch> <velocity> · bend <value> · cc <number> <value>
// Messages out: outlet 0 <gen param> <value> (to gen~) · outlet 1 (the preset dialogs)

inlets = 1;
outlets = 2;
var PATCHER = this.patcher;
mgraphics.init();
mgraphics.relative_coords = 0;
mgraphics.autofill = 0;

// STS-P5's colours in the family: old gold (its accent), silver (the second colour), cream for VCO B and the noise
var GOLD = [0.86, 0.67, 0.32], SILVER = [0.8, 0.83, 0.88], CREAM = [1.0, 0.88, 0.64];
var COBALT = GOLD, ICE = SILVER, SKY = CREAM;   // the names the shared pages draw with
ACCENT = GOLD; MARK_A = GOLD; MARK_B = CREAM; WORD_B = [0.98, 0.86, 0.6];
var PRODUCT = PRODUCT || 'STS-P5';

// ==== brain =============================================================================================
var vals = {}, spec = {}, buf = { meter: null, vt: null, pat: null }, listeners = [];
var NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
PARAMS.forEach(function (p) { vals[p.k] = p.init; spec[p.k] = p; });
var B = p5Brain({
  get: function (k) { return vals[k]; },
  set: function (k, v) { outlet(0, k, v); },
  active: function (i) { if (!buf.meter) return false; var e = buf.meter.peek(1, Q.M_VOICE + i * Q.M_VSTRIDE, 1); e = Array.isArray(e) ? e[0] : e; return e > 0.00001; },
  write: function (i, r) { if (buf.vt) { buf.vt.poke(1, i * Q.VT_STRIDE, [r[0], r[1], r[2]]); buf.vt.poke(1, i * Q.VT_STRIDE + 4, r[3]); } },
  trigger: function (i, r) { if (buf.vt) { var t = buf.vt.peek(1, i * Q.VT_STRIDE + 3, 1); t = Array.isArray(t) ? t[0] : t; buf.vt.poke(1, i * Q.VT_STRIDE, [r[0], r[1], r[2], (t | 0) + 1, r[3]]); } noteFlash = 1; },
});
function bufnames(m, v, pt) {
  buf.meter = new Buffer(m); outlet(0, 'meter', m);
  buf.vt = new Buffer(v); outlet(0, 'vtab', v);
  for (var i = 0; i < Q.VOICES; i++) buf.vt.poke(1, i * Q.VT_STRIDE, [60, 0, 0, 0, 0]);
  if (pt) { buf.pat = new Buffer(pt); outlet(0, 'pat', pt); }
  attach(); PARAMS.forEach(function (q) { forward(q); }); B.reset(); writePattern(); writeArp(); seqVoices(); startPresets();
  mgraphics.redraw();
}
function changed(k) {
  if (k === 'vmode') B.reset();
  else if (k === 'hold') B.holdChanged();
  else if (k === 'udet' || k === 'unv') B.refresh();
  seqParam(k);
}
function attach() {
  if (listeners.length) return;
  PARAMS.forEach(function (p) { listen('g_' + p.k, function (v) { var was = vals[p.k]; vals[p.k] = v; forward(p); if (was !== v) changed(p.k); dirty = true; }); });
  attachSteps();
}
function listen(name, fn) {
  var obj = PATCHER ? PATCHER.getnamed(name) : null; if (!obj) return;
  listeners.push(new MaxobjListener(obj, function (d) { fn(Array.isArray(d.value) ? d.value[0] : d.value); }));
  var v = obj.getvalueof(); fn(Array.isArray(v) ? v[0] : v);
}
function forward(p) { if (!p.gen) return; var v = vals[p.k]; outlet(0, p.gen, v * (p.scale === undefined ? 1 : p.scale) + (p.off || 0)); }
/** set a Live parameter (through its object, so Live records automation and undo) */
function setVal(k, v) {
  var p = spec[k]; v = p.type === 'enum' ? Math.max(0, Math.min(p.e.length - 1, Math.round(v))) : Math.max(p.min, Math.min(p.max, v));
  if (p.unit === 'int' || p.unit === 'note' || p.unit === 'st') v = Math.round(v);
  var obj = PATCHER ? PATCHER.getnamed('g_' + k) : null;
  if (obj) obj.message('float', v); else { var was = vals[k]; vals[k] = v; forward(p); if (was !== v) changed(k); }
  dirty = true;
}
function midinote(n, v) { if (seqMidi(n, v)) { if (v > 0) noteFlash = 1; return; } if (v > 0) B.noteOn(n, v / 127); else B.noteOff(n); }
/** pitch bend: 0..127 (MSB) or 0..16383 → −1..1 (the engine scales it by its two ranges) */
function bend(v) { var c = v > 127 ? (v - 8192) / 8192 : (v - 64) / 64; outlet(0, 'bend', Math.max(-1, Math.min(1, c))); }
var wheelPos = 0;
function cc(n, v) { if (n === 1) { wheelPos = v / 127; outlet(0, 'wheel', wheelPos); dirty = true; } else if (n === 64) { } else if ((n === 123 || n === 120) && v === 0) B.allOff(); }
var liveReady = false;
function liveready() { liveReady = true; }

// ==== help ==============================================================================================
var lastInfo = '';
var INFO = {
  a_frq: 'VCO A frequency in semitones, two octaves down to three up.', a_saw: 'VCO A sawtooth. Switch on the pulse too and the two add up into one wave.', a_pul: 'VCO A pulse, its width from PW.',
  a_pw: 'VCO A pulse width: a thin pulse at either end, a square in the middle.', hsync: 'VCO A restarts with every cycle of VCO B: move VCO A\'s frequency (or POLY-MOD it) for the tearing sync sound.',
  b_frq: 'VCO B frequency in semitones.', b_fn: 'VCO B fine tune, ±50 cents: a few cents apart from VCO A is the classic thick sound.', b_saw: 'VCO B sawtooth.', b_tri: 'VCO B triangle.', b_pul: 'VCO B pulse.',
  b_pw: 'VCO B pulse width.', b_low: 'VCO B leaves the audio range and runs slow: a second LFO for POLY-MOD.', b_key: 'VCO B follows the keys; off, it keeps one pitch (a drone, or a fixed modulator).',
  lv_a: 'VCO A level into the filter.', lv_b: 'VCO B level into the filter.', lv_n: 'Noise level into the filter.',
  pm_env: 'POLY-MOD: how much the filter envelope modulates the destinations below, on every voice.', pm_osc: 'POLY-MOD: how much VCO B modulates them, at audio rate (FM, PWM, filter FM).',
  pm_fa: 'POLY-MOD into VCO A\'s frequency: sweeps (with SYNC) and FM.', pm_pwa: 'POLY-MOD into VCO A\'s pulse width.', pm_flt: 'POLY-MOD into the cutoff.',
  wm_src: 'WHEEL-MOD source: the LFO, noise, or a blend.', wm_amt: 'WHEEL-MOD without the wheel: a base amount that the mod wheel adds to.',
  wm_fa: 'WHEEL-MOD into VCO A\'s frequency (vibrato).', wm_fb: 'WHEEL-MOD into VCO B\'s frequency.', wm_pwa: 'WHEEL-MOD into VCO A\'s pulse width.', wm_pwb: 'WHEEL-MOD into VCO B\'s pulse width.', wm_flt: 'WHEEL-MOD into the cutoff.',
  lf_rt: 'LFO rate, 0.015 – 30 Hz.', lf_saw: 'LFO ramp (switch shapes on together to add them).', lf_tri: 'LFO triangle.', lf_sq: 'LFO square.',
  cut: 'Cutoff: 16 Hz – 16 kHz. Four poles, 24 dB per octave.', res: 'Resonance: the peak grows and the bass steps back; at the top the filter sings on its own, in tune with the keys at full KEYBOARD.',
  kbd: 'How far the cutoff follows the keys (full: one octave per octave, from C4).', fenv: 'How far the filter envelope opens the filter (up to ten octaves).',
  e1a: 'Filter envelope attack.', e1d: 'Filter envelope decay.', e1s: 'Filter envelope sustain.', e1r: 'Filter envelope release.',
  e2a: 'Amplifier attack.', e2d: 'Amplifier decay.', e2s: 'Amplifier sustain.', e2r: 'Amplifier release.',
  glide: 'Glide: the time per octave, so a wide leap takes longer than a step.', velf: 'Velocity on the cutoff.', vela: 'Velocity on the level.',
  vmode: 'POLY: eight voices. MONO: one voice, every key strikes. LEGATO: one voice, no new strike while a key is held. UNISON: several voices on one key.',
  unv: 'How many voices stack in UNISON.', udet: 'How far the voices spread their tuning in UNISON.', hold: 'Keeps the keys sounding after you let go.',
  age: 'Each of the eight voices has its own small differences (tuning, pulse width, cutoff, envelope times) and drifts slowly: 0 = all the same, 100 = an old instrument.',
  ageset: 'Which of four instruments: each set has its own voices (set 3 the loosest, set 4 the tightest). Saved with the sound.',
  spread: 'Places the eight voices across the stereo field.', vol: 'Output level (35 % = the starting level, 50 % = +6 dB, 100 % = +18 dB).', tune: 'Master tune, ±1 semitone.',
  bendv: 'Pitch bend range in semitones.', bendf: 'Pitch bend on the cutoff.',
  cho: 'Chorus: I slow and deep, II faster and lighter.', dlyon: 'Delay, in time with Live\'s tempo.', dlydiv: 'The echo\'s note value.', dlyfb: 'How many echoes.', dlymix: 'How loud the echoes are.',
  dlytone: 'Darker or brighter echoes.', dlypp: 'Echoes bounce left and right.', revon: 'Reverb.', revsize: 'The reverb\'s length.', revdamp: 'How soon the highs fade.', revmix: 'How much reverb you hear.',
};
function setInfo(id) {
  var k = !id ? '' : /^(k|sw|st):/.test(id) ? id.split(':')[1] : '';
  var t = spec[k] ? [spec[k].n, INFO[k] || ''] : ['STS-P5', 'Eight voices, two oscillators, POLY-MOD. Drag knobs and faders (Shift = fine, double-click = reset). On the display, drag the handle: sideways for cutoff, up and down for resonance.'];
  if (id === 'flt') t = ['Filter', 'Drag the handle: sideways for CUTOFF, up and down for RESONANCE.'];
  var si = seqInfo(id); if (si) t = si; else if (id && (id.indexOf('p:') === 0 || id.indexOf('br:') === 0)) t = BANK_INFO;
  if (t[0] + t[1] === lastInfo) return; lastInfo = t[0] + t[1];
  try { box.message('annotation_name', t[0]); box.message('annotation', t[1]); } catch (e) { }
}

// ==== animation state ====================================================================================
var W = 1706, H = 169, dirty = true, R = [], hover = null, drag = null, about = false, page = 0;
var shown = {}; PARAMS.forEach(function (p) { shown[p.k] = p.init; });
var eng = { fs: 48000, active: 0, lfo: 0, v: [] }, scope = [], noteFlash = 0, dispFc = 2000, overlay = { text: '', label: '', a: 0 }, spin = 0;
for (var ev = 0; ev < 8; ev++) eng.v.push({ env: 0, pitch: 60, fco: 7, gate: 0 });
function readEngine() {
  if (!buf.meter) return;
  var h = buf.meter.peek(1, 0, Q.SCOPE); if (!Array.isArray(h)) return;
  for (var i = 0; i < Q.VOICES; i++) { var b = Q.M_VOICE + i * Q.M_VSTRIDE; eng.v[i] = { env: h[b], pitch: h[b + 1], fco: h[b + 2], gate: h[b + 3] }; }
  readSeq(h);
  eng.fs = h[Q.M_FS] || 48000; eng.active = h[Q.M_ACTIVE]; eng.lfo = h[Q.M_LFO];
  var raw = buf.meter.peek(1, Q.SCOPE, Q.SCOPE_LEN);
  if (Array.isArray(raw)) { var pos = h[Q.M_SCPOS] | 0; scope = []; for (var j = 0; j < Q.SCOPE_LEN; j++) scope.push(raw[(pos + 1 + j) % Q.SCOPE_LEN]); }
}
function cutHz(v) { return 16 * Math.pow(2, v / 100 * 10); }
/** the loudest voice (the display follows its cutoff) */
function leadVoice() { var b = -1; for (var i = 0; i < 8; i++) if (eng.v[i].env > 0.002 && (b < 0 || eng.v[i].env > eng.v[b].env)) b = i; return b; }
function tick() {
  readEngine();
  var moving = false;
  PARAMS.forEach(function (p) { var d = vals[p.k] - shown[p.k], span = p.type === 'enum' ? 1 : p.max - p.min; if (Math.abs(d) > 1e-3 * span) { shown[p.k] += d * 0.38; moving = true; } else shown[p.k] = vals[p.k]; });
  if (noteFlash > 0.004) { noteFlash *= 0.86; moving = true; } else noteFlash = 0;
  var lv = leadVoice(), tgt = lv >= 0 ? Math.min(20000, 16 * Math.pow(2, eng.v[lv].fco)) : cutHz(vals.cut);
  var nf = dispFc * Math.pow(Math.max(16, tgt) / dispFc, 0.5); if (Math.abs(Math.log(nf / dispFc)) > 0.002) moving = true; dispFc = nf;
  if (!drag && overlay.a > 0.004) { overlay.a *= 0.9; moving = true; } else if (!drag) overlay.a = 0;
  if (seqTick()) moving = true;
  if (eng.active > 0) spin += 0.006;
  if (eng.active > 0 || moving || dirty) { dirty = false; mgraphics.redraw(); }
}
var task = new Task(tick, this); task.interval = 40; task.repeat();

// ==== formatting ========================================================================================
function secs(t) { return t < 1 ? Math.round(t * 1000) + ' ms' : t.toFixed(t < 10 ? 2 : 1) + ' s'; }
function st(v) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v)) + ' st'; }
function fmt(k, v) {
  var p = spec[k];
  if (p && p.type === 'enum') return p.e[Math.round(v)];
  if (k === 'cut') return hz(cutHz(v));
  if (k === 'e1a' || k === 'e2a') return secs(0.001 * Math.pow(5000, v / 100));
  if (k === 'e1d' || k === 'e1r' || k === 'e2d' || k === 'e2r') return secs(0.002 * Math.pow(7500, v / 100));
  if (k === 'lf_rt') { var f = 0.015 * Math.pow(2000, v / 100); return (f < 10 ? f.toFixed(2) : f.toFixed(1)) + ' Hz'; }
  if (k === 'glide') return v < 0.5 ? 'OFF' : secs(2 * (v / 100) * (v / 100)) + '/oct';
  if (k === 'a_frq' || k === 'b_frq') return st(v);
  if (k === 'b_fn') return (v > 0.5 ? '+' : v < -0.5 ? '−' : '') + Math.abs(v / 2).toFixed(0) + ' ct';
  if (k === 'tune') return (v > 0.5 ? '+' : v < -0.5 ? '−' : '') + Math.abs(Math.round(v)) + ' ct';
  if (k === 'bendv') return '±' + Math.round(v) + ' st';
  if (k === 'unv') return Math.round(v) + ' voices';
  if (k === 'udet') return '±' + Math.round(v * v / 200) + ' ct';
  if (k === 'kbd') return v < 0.5 ? 'OFF' : Math.round(v) + '%';
  if (k === 'wm_src') return v < 1 ? 'LFO' : v > 99 ? 'NOISE' : Math.round(100 - v) + ' / ' + Math.round(v);
  if (k === 'vol') { if (v < 0.5) return '−∞ dB'; var dbv = 40 * Math.log(v / 35) / Math.LN10; return (dbv > 0.05 ? '+' : dbv < -0.05 ? '−' : '') + Math.abs(dbv).toFixed(1) + ' dB'; }
  if (p && p.min < 0) return (v > 0.5 ? '+' : v < -0.5 ? '−' : '') + Math.abs(Math.round(v)) + '%';
  return Math.round(v) + '%';
}

// ==== controls ===========================================================================================
// The family's grid: big knobs on row A, small ones on row B, labels on y 100 and y 156, a hairline between the rows,
// header switches on y 11.
var LABEL_A = 100, LABEL_B = 156, RULE_Y = 108.5, SMALL = 12.5, PX = 364;
function cyA(r) { return LABEL_A - 15 - r; }
function cyB(r) { return LABEL_B - 15 - r; }
function rowRule(x, w) { g.new_path(); g.move_to(x + 14, RULE_Y); g.line_to(x + w - 14, RULE_Y); rgba([1, 1, 1], 0.05); g.set_line_width(1); g.stroke(); }
/** a vertical fader: a slot, a lit level, a flat cap; drags like a knob */
function fader(k, cx, label, col) {
  var p = spec[k], t = clamp01((shown[k] - p.min) / (p.max - p.min)), id = 'k:' + k, hot = hover === id || (drag && drag.id === id);
  var top = 38, bot = 138, cy = bot - t * (bot - top);
  R.push({ id: id, kind: 'knob', k: k, x: cx - 13, y: top - 8, w: 26, h: bot - top + 32 });
  rr(cx - 1.5, top, 3, bot - top, 1.5); rgba([1, 1, 1], hot ? 0.1 : 0.06); g.fill();
  if (t > 0.003) { g.new_path(); g.move_to(cx, bot); g.line_to(cx, cy); glowStroke(col, hot ? 1 : 0.9, 2.4); }
  for (var i = 0; i <= 10; i++) { var ty = Math.round(bot - (i / 10) * (bot - top)) + 0.5; g.new_path(); g.move_to(cx + 7, ty); g.line_to(cx + (i % 5 ? 9.5 : 11.5), ty); rgba([1, 1, 1], i % 5 ? 0.08 : 0.16); g.set_line_width(1); g.stroke(); }
  rr(cx - 9, cy - 5, 18, 10, 3); vgrad(cy - 5, cy + 5, [[0, [hot ? 0.33 : 0.28, hot ? 0.34 : 0.29, hot ? 0.37 : 0.32], 1], [1, [0.14, 0.145, 0.16], 1]]); g.fill();
  g.new_path(); g.move_to(cx - 6, cy + 0.5); g.line_to(cx + 6, cy + 0.5); rgba(hot ? col : INK, 0.9); g.set_line_width(1.2); g.stroke();
  if (hot) text(fmt(k, vals[k]), cx, LABEL_B, F_MED, 9, col, 1, 0.5, 0.3);
  else text(label, cx, LABEL_B, F_BOLD, 7.5, DIM, 1, 0.5, 1.1);
}
/** a stepped rotary switch: a tick per position (the current one lit), the setting written under it while hot */
function rotary(k, cx, cy, r, label, col) {
  var p = spec[k], n = p.e.length, v = Math.round(vals[k]), id = 'st:' + k, hot = hover === id || (drag && drag.id === id);
  R.push({ id: id, kind: 'step', k: k, x: cx - r - 8, y: cy - r - 8, w: 2 * r + 16, h: 2 * r + 26 });
  for (var i = 0; i < n; i++) {
    var a = A0 + (SWEEP * i) / (n - 1), tx = cx + Math.cos(a) * (r + 5), ty = cy + Math.sin(a) * (r + 5);
    if (i === v) { g.new_path(); g.arc(tx, ty, 3.4, 0, 2 * Math.PI); rgba(col, 0.25); g.fill(); }
    g.new_path(); g.arc(tx, ty, i === v ? 1.9 : 1.2, 0, 2 * Math.PI); rgba(i === v ? col : [1, 1, 1], i === v ? 1 : hot ? 0.36 : 0.22); g.fill();
  }
  var a2 = A0 + (SWEEP * shown[k]) / (n - 1);
  vgrad(cy - r, cy + r, [[0, [hot ? 0.25 : 0.21, hot ? 0.255 : 0.215, hot ? 0.28 : 0.235], 1], [1, [0.115, 0.12, 0.135], 1]]);
  g.new_path(); g.arc(cx, cy, r, 0, 2 * Math.PI); g.fill();
  g.new_path(); g.move_to(cx + Math.cos(a2) * r * 0.3, cy + Math.sin(a2) * r * 0.3); g.line_to(cx + Math.cos(a2) * r * 0.8, cy + Math.sin(a2) * r * 0.8); g.set_line_cap('round'); rgba(col, 1); g.set_line_width(2); g.stroke();
  var ly = cy + r + 15;
  if (hot) text(p.e[v].toUpperCase(), cx, ly, F_MED, 9, col, 1, 0.5, 0.3); else text(label, cx, ly, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
}
function meterBar(x, v, col) { var lv = clamp01(v); rr(x, 38, 3, 100, 1.5); rgba([1, 1, 1], 0.05); g.fill(); if (lv > 0.003) { rr(x, 138 - lv * 100, 3, lv * 100, 1.5); rgba(col, 0.8); g.fill(); } }
/** an on / off switch with its LED, in the classic panel's rows */
function sw(k, x, y, w, label, col) { stsLedSwitch('sw:' + k, x, y, w, label, vals[k] > 0.5, col || GOLD, k); }
/** a slide switch (an effect on / off) */
function slideSwitch(key, x, y) {
  var on = vals[key] > 0.5, id = 'sw:' + key, t = clamp01(shown[key]), tw = 30, th = 14;
  R.push({ id: id, kind: 'toggle', extra: key, x: x - 4, y: y - 3, w: tw + 8, h: th + 6 });
  rr(x, y, tw, th, th / 2); rgba([0, 0, 0], 0.5); g.fill();
  if (t > 0.01) { rr(x, y, tw, th, th / 2); vgrad(y, y + th, [[0, ACCENT, t], [1, mix(ACCENT, [0, 0, 0], 0.22), t]]); g.fill(); if (on) { rr(x, y, tw, th, th / 2); glowStroke(ACCENT, 0.4, 1); } }
  g.new_path(); g.arc(x + th / 2 + t * (tw - th), y + th / 2, th / 2 - 1.8, 0, 2 * Math.PI); rgba(mix([0.5, 0.51, 0.55], [0.92, 0.96, 1], t), 1); g.fill();
}

// ---- OSC: POLY-MOD, VCO A, VCO B, MIXER, WHEEL-MOD, LFO — the classic panel's order --------------------------
function oscPage() {
  var x = PX, w;
  w = 196; stsSection(x, w, 'POLY-MOD');
  knob('pm_env', x + 52, cyA(18), 18, 'FILT ENV', GOLD); knob('pm_osc', x + 144, cyA(18), 18, 'OSC B', CREAM);
  rowRule(x, w); sw('pm_fa', x + 10, 124, 58, 'FREQ A'); sw('pm_pwa', x + 70, 124, 54, 'PW A'); sw('pm_flt', x + 126, 124, 60, 'FILTER');
  x += w + 6;
  w = 176; stsSection(x, w, 'VCO A'); sw('hsync', x + w - 62, 11, 56, 'SYNC');
  knob('a_frq', x + 50, cyA(20), 20, 'FREQUENCY', GOLD); knob('a_pw', x + 132, cyA(16), 16, 'PW', SILVER);
  rowRule(x, w); sw('a_saw', x + 14, 124, 70, 'SAW'); sw('a_pul', x + 92, 124, 70, 'PULSE');
  x += w + 6;
  w = 246; stsSection(x, w, 'VCO B', CREAM); sw('b_low', x + w - 120, 11, 54, 'LO FREQ', CREAM); sw('b_key', x + w - 62, 11, 56, 'KEYBD', CREAM);
  knob('b_frq', x + 50, cyA(20), 20, 'FREQUENCY', CREAM); knob('b_fn', x + 130, cyA(16), 16, 'FINE', CREAM); knob('b_pw', x + 202, cyA(16), 16, 'PW', SILVER);
  rowRule(x, w); sw('b_saw', x + 14, 124, 68, 'SAW', CREAM); sw('b_tri', x + 89, 124, 68, 'TRI', CREAM); sw('b_pul', x + 164, 124, 68, 'PULSE', CREAM);
  x += w + 6;
  w = 136; stsSection(x, w, 'MIXER');
  knob('lv_a', x + 38, cyA(16), 16, 'VCO A', GOLD); knob('lv_b', x + 98, cyA(16), 16, 'VCO B', CREAM);
  rowRule(x, w); knob('lv_n', x + w / 2, cyB(SMALL), SMALL, 'NOISE', SILVER);
  x += w + 6;
  w = 268; stsSection(x, w, 'WHEEL-MOD');
  knob('wm_src', x + 48, cyA(18), 18, 'LFO · NOISE', GOLD); knob('wm_amt', x + 128, cyA(18), 18, 'AMOUNT', GOLD);
  text('WHEEL', x + 214, 40, F_BOLD, 7.5, DIM, 1, 0.5, 1.2); rr(x + 206, 46, 16, 42, 3); rgba([1, 1, 1], 0.05); g.fill();
  var wp = clamp01(wheelPos + vals.wm_amt / 100); if (wp > 0.003) { rr(x + 206, 88 - 42 * wp, 16, 42 * wp, 3); rgba(GOLD, 0.6); g.fill(); }
  rowRule(x, w);
  [['wm_fa', 'FREQ A'], ['wm_fb', 'FREQ B'], ['wm_pwa', 'PW A'], ['wm_pwb', 'PW B'], ['wm_flt', 'FILT']].forEach(function (d, i) { sw(d[0], x + 8 + i * 51, 124, 49, d[1], SILVER); });
  x += w + 6;
  w = 140; stsSection(x, w, 'LFO'); stsLed(x + w - 14, 17, eng.lfo > 0, GOLD);
  knob('lf_rt', x + w / 2, cyA(20), 20, 'FREQUENCY', GOLD);
  rowRule(x, w); sw('lf_saw', x + 6, 124, 42, 'RAMP', SILVER); sw('lf_tri', x + 50, 124, 40, 'TRI', SILVER); sw('lf_sq', x + 92, 124, 42, 'SQR', SILVER);
}
// ---- FILTER: the filter, its envelope, the amplifier's, glide and velocity ---------------------------------
function filterPage() {
  var x = PX, w;
  w = 300; stsSection(x, w, 'FILTER');
  knob('cut', x + 52, cyA(20), 20, 'CUTOFF', GOLD); knob('res', x + 150, cyA(20), 20, 'RESONANCE', GOLD); knob('fenv', x + 248, cyA(20), 20, 'ENV AMT', GOLD);
  rowRule(x, w); knob('kbd', x + 100, cyB(SMALL), SMALL, 'KEYBOARD', SILVER); knob('velf', x + 200, cyB(SMALL), SMALL, 'VELOCITY', SILVER);
  x += w + 6;
  w = 170; stsSection(x, w, 'FILTER ENV');
  ['e1a', 'e1d', 'e1s', 'e1r'].forEach(function (k, j) { fader(k, x + 28 + j * 38, 'ADSR'[j], GOLD); });
  x += w + 6;
  w = 190; stsSection(x, w, 'AMPLIFIER');
  ['e2a', 'e2d', 'e2s', 'e2r'].forEach(function (k, j) { fader(k, x + 28 + j * 38, 'ADSR'[j], GOLD); });
  var lv = leadVoice(); meterBar(x + w - 18, lv >= 0 ? eng.v[lv].env : 0, GOLD);
  x += w + 6;
  w = 150; stsSection(x, w, 'GLIDE · VELOCITY');
  knob('glide', x + w / 2, cyA(20), 20, 'GLIDE', GOLD); rowRule(x, w); knob('vela', x + w / 2, cyB(SMALL), SMALL, 'VEL · AMP', SILVER);
}
// ---- PLAY: voices, AGE, bend, output -------------------------------------------------------------------------
function playPage() {
  var x = PX, w;
  w = 340; stsSection(x, w, 'VOICES');
  segmented('sw:vmode', 'vmode', x + 14, 52, 230, 18, ['POLY', 'MONO', 'LEGATO', 'UNISON'], GOLD); text('MODE', x + 129, 86, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
  knob('unv', x + 290, cyA(16), 16, 'UNI VOICES', GOLD);
  rowRule(x, w); sw('hold', x + 14, 124, 70, 'HOLD');
  for (var i = 0; i < 8; i++) { var vx = x + 110 + i * 18, e = eng.v[i]; stsLed(vx, 128, e.env > 0.002, GOLD); text('' + (i + 1), vx, 146, F_BOLD, 7.5, FAINT, 1, 0.5, 0); }
  knob('udet', x + 290, cyB(SMALL), SMALL, 'UNI DETUNE', SILVER);
  x += w + 6;
  w = 280; stsSection(x, w, 'AGE');
  knob('age', x + 50, cyA(20), 20, 'AGE', GOLD); knob('spread', x + 230, cyA(20), 20, 'SPREAD', GOLD);
  segmented('sw:ageset', 'ageset', x + 92, 52, 96, 18, ['1', '2', '3', '4'], GOLD); text('SET', x + 140, 86, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
  rowRule(x, w); text('EACH VOICE ITS OWN · SAVED WITH THE SOUND', x + w / 2, 132, F_BOLD, 7.5, FAINT, 1, 0.5, 1);
  x += w + 6;
  w = 220; stsSection(x, w, 'BEND');
  knob('bendv', x + 60, cyA(18), 18, 'RANGE', GOLD); knob('bendf', x + 160, cyA(18), 18, 'TO FILTER', SILVER);
  x += w + 6;
  w = 150; stsSection(x, w, 'OUT'); knob('vol', x + w / 2, cyA(20), 20, 'VOLUME', GOLD); rowRule(x, w); knob('tune', x + w / 2, cyB(SMALL), SMALL, 'TUNE', SILVER);
}
// ---- FX: chorus, delay, reverb -----------------------------------------------------------------------------
function fxPanel(x, w, name, key, draw) {
  stsSection(x, w, name); slideSwitch(key, x + w - 42, 11);
  draw(x, w); rowRule(x, w);
  if (vals[key] < 0.5) { rr(x + 3, 34, w - 6, 127, 5); rgba([0.07, 0.078, 0.095], 0.55); g.fill(); }
}
function fxPage() {
  var x = PX, w = 230; stsSection(x, w, 'CHORUS');
  segmented('sw:cho', 'cho', x + 30, 56, 170, 22, ['OFF', 'I', 'II'], GOLD);
  rowRule(x, w);
  text(['no chorus', 'slow and deep', 'faster and lighter'][Math.round(vals.cho)].toUpperCase(), x + w / 2, 136, F_BOLD, 7.5, DIM, 1, 0.5, 1);
  fxPanel(PX + 236, 320, 'DELAY', 'dlyon', function (x2) {
    rotary('dlydiv', x2 + 60, cyA(18), 18, 'TIME', GOLD);
    knob('dlyfb', x2 + 160, cyA(20), 20, 'FEEDBACK', GOLD); knob('dlymix', x2 + 260, cyA(20), 20, 'MIX', GOLD);
    knob('dlytone', x2 + 60, cyB(SMALL), SMALL, 'TONE', SILVER);
    stsLedSwitch('sw:dlypp', x2 + 210 - 40, cyB(SMALL) - 8, 80, 'PING-PONG', vals.dlypp > 0.5, SILVER, 'dlypp');
  });
  fxPanel(PX + 562, 240, 'REVERB', 'revon', function (x3) {
    knob('revsize', x3 + 65, cyA(20), 20, 'SIZE', GOLD); knob('revmix', x3 + 175, cyA(20), 20, 'MIX', GOLD); knob('revdamp', x3 + 120, cyB(SMALL), SMALL, 'DAMP', SILVER);
  });
}

// ---- the display: the filter's curve, the output's scope, the eight voices -----------------------------------
var FMIN = 20, FMAX = 20000, SX = 16, SY = 31, SW = 304, SH = 132, DISP = { px: 0, pw: 1 };
/** |H| in dB of the ladder at this resonance (the engine's loop gain, its small passband compensation) */
function ladderDb(f, fc, res) {
  var x = f / fc, k = Math.min(3.9, 4.6 * res * res), ar = 1 - x * x, ai = 2 * x, br = ar * ar - ai * ai + k, bi = 2 * ar * ai;
  var num = (1 + 0.12 * k) * (1 + 0.12 * k);
  return 10 * Math.log(num / (br * br + bi * bi)) / Math.LN10;
}
function screen() {
  var x = SX, y = SY, w = SW, h = SH, C = GOLD;
  rr(x, y, w, h, 7); vgrad(y, y + h, [[0, [0.035, 0.04, 0.05], 1], [1, [0.02, 0.022, 0.028], 1]]); g.fill();
  var px = x + 8, pw = w - 16, py = y + 54, ph = h - 68;
  var fx = function (f) { return px + pw * Math.log(f / FMIN) / Math.log(FMAX / FMIN); };
  [100, 1000, 10000].forEach(function (f) { var gx = fx(f); g.new_path(); g.move_to(gx + 0.5, py); g.line_to(gx + 0.5, py + ph); rgba([1, 1, 1], 0.045); g.set_line_width(1); g.stroke(); text(f >= 1000 ? (f / 1000) + 'k' : '' + f, gx + 3, py + ph - 3, F_BOLD, 7.5, FAINT, 0.8, 0, 0.5); });
  if (scope.length && eng.active > 0) {
    var n = 256, peak = 0.02, i; for (i = 0; i < scope.length; i++) peak = Math.max(peak, Math.abs(scope[i]));
    var mid = py + ph * 0.55, amp = ph * 0.3;
    g.new_path(); for (i = 0; i < n; i++) { var sx = px + (pw * i) / (n - 1), sy = mid - (scope[i * 2] / peak) * amp; if (i) g.line_to(sx, sy); else g.move_to(sx, sy); }
    rgba(SILVER, 0.3); g.set_line_width(1.1); g.stroke();
  }
  var res = vals.res / 100, sings = res > 0.92, fl = Math.max(FMIN, Math.min(FMAX, dispFc));
  var y0 = py + ph * 0.42, floor = py + ph, yOf = function (db) { return Math.max(py, Math.min(floor, db > 0 ? y0 - (Math.min(db, 26) / 26) * (y0 - py) : y0 + (-db / 54) * (py + ph - y0))); };
  var pts = [];
  for (var k = 0; k <= 140; k++) { var f = FMIN * Math.pow(FMAX / FMIN, k / 140); pts.push([px + (pw * k) / 140, yOf(ladderDb(f, fl, res))]); }
  g.new_path(); g.move_to(pts[0][0], floor); pts.forEach(function (p) { g.line_to(p[0], p[1]); }); g.line_to(pts[pts.length - 1][0], floor); g.close_path(); vgrad(py, py + ph, [[0, C, 0.3], [0.6, C, 0.07], [1, C, 0]]); g.fill();
  g.new_path(); pts.forEach(function (p, i2) { if (i2) g.line_to(p[0], p[1]); else g.move_to(p[0], p[1]); }); glowStroke(mix(C, [1, 1, 1], 0.15), 0.95, 1.7);
  DISP.px = px; DISP.pw = pw;
  var fk = Math.max(FMIN, Math.min(FMAX, cutHz(vals.cut))), hx = fx(fk), hy = Math.max(py + 6, Math.min(floor - 6, y0 - res * (y0 - py - 6) + 4)), hh = hover === 'flt' || (drag && drag.id === 'flt');
  R.push({ id: 'flt', kind: 'flt', x: hx - 11, y: hy - 11, w: 22, h: 22 });
  g.new_path(); g.arc(hx, hy, hh ? 9 : 7, 0, 2 * Math.PI); rgba(C, hh ? 0.28 : 0.16); g.fill();
  g.new_path(); g.arc(hx, hy, hh ? 4.6 : 3.8, 0, 2 * Math.PI); rgba(INK, 1); g.fill(); g.new_path(); g.arc(hx, hy, hh ? 4.6 : 3.8, 0, 2 * Math.PI); glowStroke(C, 0.9, 1.2);
  var lv = leadVoice();
  text(lv >= 0 ? noteName(eng.v[lv].pitch) : '—', x + 12, y + 46, F_LIGHT, 18, INK, lv >= 0 ? 0.95 : 0.35, 0, 0);
  text(hz(dispFc), x + w - 12, y + 40, F_MED, 9, C, 1, 1, 0.3);
  text((sings ? 'SINGS · ' : '') + 'RES ' + Math.round(res * 100) + '%', x + w - 12, y + 51, F_BOLD, 7.5, sings ? C : DIM, 1, 1, 1);
  presetBar(x, y - 2, w);
  for (var v = 0; v < 8; v++) { var e = eng.v[v], bx = x + 12 + v * 13; rr(bx, y + h - 11, 9, 3, 1.5); rgba([1, 1, 1], 0.06); g.fill(); if (e.env > 0.003) { rr(bx, y + h - 11, 9 * clamp01(e.env), 3, 1.5); rgba(GOLD, 0.9); g.fill(); } }
  text(spec.vmode.e[Math.round(vals.vmode)].toUpperCase() + (vals.hold > 0.5 ? ' · HOLD' : ''), x + w - 12, y + h - 7, F_BOLD, 7.5, FAINT, 1, 1, 1);
  if (overlay.a > 0.01) {
    font(F_MED, 12); var tw = g.text_measure(overlay.text)[0]; font(F_BOLD, 7.5); var lw = g.text_measure(overlay.label)[0] + overlay.label.length * 1.2;
    var ow = Math.max(tw, lw) + 26, ox = x + (w - ow) / 2, oy = py + ph * 0.5 - 17;
    rr(ox, oy, ow, 34, 8); rgba([0.03, 0.035, 0.045], 0.88 * overlay.a); g.fill();
    text(overlay.label, x + w / 2, oy + 12, F_BOLD, 7.5, DIM, overlay.a, 0.5, 1.2); text(overlay.text, x + w / 2, oy + 27, F_MED, 12, C, overlay.a, 0.5, 0.2);
  }
  if (browse) browser(x, y, w, h);
  if (about) aboutPanel(x, y, w, h);
}
function aboutPanel(x, y, w, h) {
  R.push({ id: 'a:bg', kind: 'about', x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 7); vgrad(y, y + h, [[0, [0.04, 0.045, 0.055], 1], [1, [0.025, 0.028, 0.034], 1]]); g.fill();
  text('EIGHT-VOICE POLY SYNTH · v' + VERSION, x + 14, y + 20, F_BOLD, 7.5, DIM, 1, 0, 0.8);
  [['POLY-MOD', 'filter env and VCO B into VCO A and the filter'], ['VOICES', 'POLY · MONO · LEGATO · UNISON (2–8)'], ['AGE', 'four sets of voices, saved with the sound'],
    ['KNOBS', 'drag · Shift fine · double-click reset'], ['FILTER', 'drag the handle on the display']].forEach(function (l, i) {
    var ly = y + 40 + i * 14; text(l[0], x + 14, ly, F_BOLD, 7.5, GOLD, 0.9, 0, 0.6); text(fit(l[1], w - 90, F_MED, 7.5, 0), x + 76, ly, F_MED, 7.5, INK, 0.85, 0, 0); });
  text(fit('© 2026 STEREOTAPE SYNDICATE · STS LABS', w - 20, F_BOLD, 7.5, 0.3), x + w / 2, y + h - 8, F_BOLD, 7.5, FAINT, 1, 0.5, 0.3);
}
function section(x, w, name) { stsSection(x, w, name); }
function paint() {
  R = []; W = mgraphics.size[0]; H = mgraphics.size[1];
  vgrad(0, H, [[0, [0.08, 0.084, 0.098], 1], [1, [0.045, 0.046, 0.054], 1]]); g.rectangle(0, 0, W, H); g.fill();
  logo(16, 7, 'P5'); screen(); pageTabs(328, 30);
  if (page === 0) oscPage(); else if (page === 1) filterPage(); else if (page === 2) playPage(); else if (page === 3) fxPage();
  else { generatorBox(PX, 196); seqPanel(); patternBrowser(SQX + 6, 32, SQW - 12, 127); }
}

// ==== mouse =============================================================================================
function hit(x, y) { for (var i = R.length - 1; i >= 0; i--) { var r = R[i]; if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return r; } return null; }
function regions() { return R; }
function showOverlay(label, value) { overlay.label = label; overlay.text = value; overlay.a = 1; }
function fltText() { return hz(cutHz(vals.cut)) + ' · ' + Math.round(vals.res) + '%'; }
function onclick(x, y, but, cmd, shiftKey) {
  var r = hit(x, y); drag = null;
  if (about && (!r || r.kind === 'about')) { about = false; dirty = true; return; }
  if (bankClick(r)) return;
  if (page === 4 && patternClick(r)) return;
  if (!r) return;
  if (r.kind === 'page') { page = r.n; dirty = true; return; }
  if (seqClick(r, x, y)) return;
  if (r.kind === 'flt') { drag = { id: 'flt', flt: true, x: x, y: y, c: vals.cut, e: vals.res }; showOverlay('FILTER', fltText()); }
  else if (r.id === 'logo') about = !about;
  else if (r.kind === 'knob') { drag = { id: r.id, k: r.k, y: y, v: vals[r.k] }; showOverlay(spec[r.k].n.toUpperCase(), fmt(r.k, vals[r.k])); }
  else if (r.kind === 'step') { var n = spec[r.k].e.length, v0 = Math.round(vals[r.k]); drag = { id: r.id, k: r.k, y: y, n: n, v: v0, cur: v0, step: true, moved: false }; showOverlay(spec[r.k].n.toUpperCase(), spec[r.k].e[v0].toUpperCase()); }
  else if (r.kind === 'seg') setVal(r.k, Math.min(r.n - 1, Math.floor(((x - r.x) / r.w) * r.n)));
  else if (r.kind === 'toggle') setVal(r.extra, vals[r.extra] > 0.5 ? 0 : 1);
  dirty = true;
}
function ondrag(x, y, but, cmd, shiftKey) {
  if (!drag) return;
  if (!but) { if (drag.step && !drag.moved) { var nx = (drag.v + 1) % drag.n; setVal(drag.k, nx); showOverlay(spec[drag.k].n.toUpperCase(), spec[drag.k].e[nx].toUpperCase()); } drag = null; dirty = true; return; }
  if (seqDrag(x, y, shiftKey)) return;
  if (drag.flt) { setVal('cut', drag.c + ((x - drag.x) / DISP.pw) * 100 * (Math.log(FMAX / FMIN) / Math.LN2 / 10) / (shiftKey ? 6 : 1)); setVal('res', drag.e + (drag.y - y) * (shiftKey ? 0.1 : 0.6)); showOverlay('FILTER', fltText()); return; }
  if (drag.step) { var stp = Math.round((drag.y - y) / 10); if (stp) drag.moved = true; var nv = Math.max(0, Math.min(drag.n - 1, drag.v + stp)); if (nv !== drag.cur) { drag.cur = nv; setVal(drag.k, nv); } showOverlay(spec[drag.k].n.toUpperCase(), spec[drag.k].e[nv].toUpperCase()); return; }
  var p = spec[drag.k], v = drag.v + ((drag.y - y) / (shiftKey ? 900 : 150)) * (p.max - p.min);
  setVal(drag.k, v); showOverlay(p.n.toUpperCase(), fmt(drag.k, Math.max(p.min, Math.min(p.max, v))));
}
function ondblclick(x, y) { var r = hit(x, y); if (r && r.kind === 'knob') { setVal(r.k, spec[r.k].init); showOverlay(spec[r.k].n.toUpperCase(), fmt(r.k, spec[r.k].init)); drag = null; } }
function onidle(x, y) { var r = hit(x, y), id = r ? r.id : null; if (id !== hover) { hover = id; dirty = true; setInfo(id); } }
function onidleout() { if (hover !== null) { hover = null; dirty = true; } }
function notifydeleted() { task.cancel(); listeners = []; }

//
// The plugins of the line have no sequencer (except STS-ACID, STS-909 and STS-808). Their face is built on the M4L
// device's v8ui code, which keeps its sequencer: the plugin build takes the device's sequencer files out and puts this one
// in their place. It answers the calls the rest of the device's code makes into them — nothing runs, nothing is drawn,
// and every key plays the sound.
var M = typeof M !== 'undefined' && M ? M : Q;   // the family's name for the engine's layout (the device's sequencer file set it)
// SQX / SQW / PX: the sequencer's place on the device's panel (0: nowhere); the SQ80's SQW is its wave ROM, set before: kept
var held = [], seqCur = -1, seqFlash = [], SQX = 0, SQW = typeof SQW !== 'undefined' ? SQW : 0, PX = 0, page = typeof page === 'number' ? page : 0;
function seqMidi() { return false; }      // the keys always play the sound
function seqParam() { }
function seqVoices() { }
function writePattern() { }
function writeArp() { }
function attachSteps() { }
function readSeq() { }
function seqTick() { return false; }      // nothing of the sequencer moves
function seqInfo() { return null; }
function seqClick() { return false; }
function seqDrag() { return false; }
function patternClick() { return false; }
function pageTabs() { }
function generatorBox() { }
function seqPanel() { }
function seqPage() { }
function patternBrowser() { }
function loadSavedPhrase() { }


//
// Presets and banks of the STS family's instruments (STS-MINI, STS-SQ80): the factory banks (built in), User (saved
// by itself next to the device as a .json file) and any bank loaded from a file. A preset is a sound only: the
// sequencer, its pattern and the arpeggiator are never touched. The preset bar sits on top of the display; its name
// opens the browser over it. Concatenated after the device's face. Injected by the build: PRODUCT (the device's
// name: files and messages), ON_ACCENT (text on the accent colour), FACTORY, SOUND_KEYS.

// a factory preset may hold only what differs from Init (the first preset): cleanPreset fills in the rest
var banks = FACTORY.map(function (b) { return { name: b.name, presets: b.presets.map(cleanPreset), factory: true }; });
var userBank = { name: 'User', presets: [], user: true }; banks.push(userBank);
var userLoaded = false, imports = [], curBank = 0, curPreset = 0, presetName = 'Init', snapshot = '', browse = null;
function capture(name) {
  var snd = {}; SOUND_KEYS.forEach(function (k) { snd[k] = Math.round(vals[k] * 100) / 100; });
  var o = { n: name, s: snd };
  if (typeof presetExtra === 'function') { var x = presetExtra(); if (x !== undefined && x !== null) o.x = x; }   // what a device keeps beside the knobs (STS-W8: its USER table)
  return o;
}
function stateKey() { var c = capture(''); return SOUND_KEYS.map(function (k) { return Math.round(c.s[k] * 10); }).join(','); }
function applyPreset(b, i) {
  var pr = banks[b].presets[i]; if (!pr) return;
  if (typeof applyPresetExtra === 'function') applyPresetExtra(pr.x);
  SOUND_KEYS.forEach(function (k) { if (pr.s[k] !== undefined) setVal(k, pr.s[k]); });
  curBank = b; curPreset = i; presetName = pr.n; snapshot = stateKey(); dirty = true;
}
function stepPreset(d) {
  var b = curBank, i = curPreset + d;
  while (i < 0 || i >= banks[b].presets.length) {   // walk on into the neighbouring banks
    if (i < 0) { b = (b - 1 + banks.length) % banks.length; i = banks[b].presets.length - 1; }
    else { b = (b + 1) % banks.length; i = 0; }
    if (banks[b].presets.length) break;
  }
  if (banks[b].presets.length) applyPreset(b, Math.max(0, Math.min(banks[b].presets.length - 1, i)));
}
function say(t) { showOverlay('PRESETS', t); }
// files: Max dictionaries read and write JSON
function readJson(path) { var d = new Dict(); d.import_json(path); return JSON.parse(d.stringify()); }
function writeJson(path, o) { var d = new Dict(); d.parse(JSON.stringify(o)); d.export_json(path); }
function bankDir() { var f = PATCHER && PATCHER.filepath ? '' + PATCHER.filepath : ''; var k = Math.max(f.lastIndexOf('/'), f.lastIndexOf('\\')); return k > 0 ? f.slice(0, k + 1) : ''; }
function userPath() { var d = bankDir(); return d ? d + PRODUCT + ' User Bank.json' : ''; }
var BANK_FORMAT = PRODUCT.toLowerCase() + '-bank';   // sts-mini-bank, sts-sq80-bank
function validBank(o) { return o && o.presets && o.presets.length !== undefined; }
function cleanPreset(p) {
  var init = FACTORY[0].presets[0].s, snd = {}; SOUND_KEYS.forEach(function (k) { snd[k] = p.s && p.s[k] !== undefined && isFinite(+p.s[k]) ? +p.s[k] : init[k]; });
  var o = { n: '' + (p.n || 'Preset'), s: snd }; if (typeof p.x === 'string') o.x = p.x; if (typeof p.c === 'string' && p.c.length < 24) o.c = p.c;
  return o;
}
function loadUserBank() {
  var path = userPath(); if (!path) return;
  try { var f = new File(path, 'read'); var exists = f.isopen; f.close(); if (!exists) return; } catch (e) { }   // nothing saved yet: no 'file not found' in the Max console
  try { var o = readJson(path); if (validBank(o)) { userBank.presets = o.presets.map(cleanPreset); (o.imports || []).forEach(function (q) { importBank(q, true); }); } } catch (e) { }
}
function saveUserBank() {
  var path = userPath(); if (!path) { say('no folder for the User bank — EXPORT it'); return false; }
  try { writeJson(path, { format: BANK_FORMAT, version: 1, name: 'User', presets: userBank.presets, imports: imports }); return true; } catch (e) { say('could not write the User bank'); return false; }
}
function importBank(path, quiet) {
  try {
    var o = readJson(path); if (!validBank(o) || !o.presets.length) { if (!quiet) say('not a ' + PRODUCT + ' bank'); return; }
    var name = '' + (o.name || path.replace(/^.*[\/\\]/, '').replace(/\.json$/i, ''));
    var b = { name: name, presets: o.presets.map(cleanPreset), path: path }, at = -1;
    banks.forEach(function (x, i) { if (x.path === path) at = i; });
    if (at >= 0) banks[at] = b; else banks.push(b);
    if (imports.indexOf(path) < 0) { imports.push(path); if (!quiet) saveUserBank(); }
    if (!quiet) { say('loaded ' + name); if (browse) browse.bank = at >= 0 ? at : banks.length - 1; }
  } catch (e) { if (!quiet) say('could not read that file'); }
}
// the dialogs' answers (from the patch)
function savename() {
  // [dialog] answers "symbol <text>": the word symbol is Max's type tag, not part of the name
  var parts = Array.prototype.slice.call(arguments); if (parts.length && ('' + parts[0]) === 'symbol') parts.shift();
  var name = parts.join(' ').replace(/^\s+|\s+$/g, ''); if (!name) return;
  if (typeof namingPattern !== 'undefined' && namingPattern) { namingPattern = false; savePatternNamed(name); return; }
  var pr = capture(name), at = -1; userBank.presets.forEach(function (p, i) { if (p.n === name) at = i; });
  if (at >= 0) userBank.presets[at] = pr; else { userBank.presets.push(pr); at = userBank.presets.length - 1; }
  var ub = banks.indexOf(userBank); curBank = ub; curPreset = at; presetName = name; snapshot = stateKey();
  if (saveUserBank()) say('saved to User: ' + name);
  if (browse) browse.bank = ub; dirty = true;
}
function loadbank(path) { importBank('' + path, false); dirty = true; }
function exportbank(path) {
  path = '' + path; if (!/\.json$/i.test(path)) path += '.json';
  var b = banks[browse ? browse.bank : curBank];
  try { writeJson(path, { format: BANK_FORMAT, version: 1, name: b.name, presets: b.presets }); say('exported ' + b.name); } catch (e) { say('could not write that file'); }
}
function deletePreset() {
  if (banks[curBank] !== userBank || !userBank.presets[curPreset]) { say('only User presets can be deleted'); return; }
  var n = userBank.presets[curPreset].n; userBank.presets.splice(curPreset, 1); curPreset = Math.max(0, curPreset - 1);
  if (saveUserBank()) say('deleted ' + n);
}
/** after the parameters are attached: the User bank, and whether the set holds Init or its own sound */
function startPresets() {
  if (!userLoaded) { userLoaded = true; loadUserBank(); if (typeof loadUserPatterns === 'function') loadUserPatterns(); }
  snapshot = stateKey(); var init = FACTORY[0].presets[0], same = SOUND_KEYS.every(function (k) { return Math.abs(vals[k] - init.s[k]) < 0.05; });
  presetName = same ? 'Init' : 'Live Set'; if (!same) snapshot = '';
}

// ==== drawing: the bar on the display, the browser over it ======================================================
function presetBar(x, y, w) {
  var by = y + 8, bh = 17, bk = banks[curBank], mod = snapshot && stateKey() !== snapshot, hb = hover === 'p:bank', hn = hover === 'p:name';
  R.push({ id: 'p:bank', kind: 'button', x: x + 8, y: by, w: 56, h: bh }, { id: 'p:prev', kind: 'button', x: x + 66, y: by, w: 16, h: bh },
    { id: 'p:name', kind: 'button', x: x + 82, y: by, w: w - 128, h: bh }, { id: 'p:next', kind: 'button', x: x + w - 46, y: by, w: 16, h: bh }, { id: 'p:save', kind: 'button', x: x + w - 28, y: by, w: 20, h: bh });
  rr(x + 8, by, w - 16, bh, 5); rgba([1, 1, 1], 0.04); g.fill();
  rr(x + 9, by + 1, 54, bh - 2, 4); rgba(browse ? ACCENT : [1, 1, 1], browse ? 0.92 : hb ? 0.12 : 0.07); g.fill();
  text(fit(bk.name.toUpperCase(), 48, F_BOLD, 7.5, 0.6), x + 36, by + 11.5, F_BOLD, 7.5, browse ? ON_ACCENT : DIM, 1, 0.5, 0.6);
  chevron(x + 74, by + 8.5, -1, hover === 'p:prev'); chevron(x + w - 38, by + 8.5, 1, hover === 'p:next');
  text(fit(presetName + (mod ? ' *' : ''), w - 136, F_MED, 9.5, 0), x + 82 + (w - 128) / 2, by + 12, F_MED, 9.5, hn ? ACCENT : INK, 1, 0.5, 0);
  var sx = x + w - 18, sy = by + 8.5, hs = hover === 'p:save'; rgba(hs ? ACCENT : DIM, 1); g.set_line_width(1.2);   // save: a disk
  rr(sx - 4.5, sy - 4.5, 9, 9, 1.5); g.stroke(); g.new_path(); g.rectangle(sx - 2.5, sy - 4.5, 5, 3); g.fill(); g.new_path(); g.rectangle(sx - 2.5, sy + 1, 5, 2.5); g.fill();
}
var PER_PAGE = 10;   // five rows: the page arrows sit under them
function browser(x, y, w, h) {
  var b = banks[browse.bank], ty = y + 30;
  rr(x + 1, y + 28, w - 2, h - 29, 6); rgba([0.025, 0.028, 0.032], 1); g.fill();
  // bank tabs, three at a time
  var first = Math.max(0, Math.min(browse.bank - 1, banks.length - 3));
  R.push({ id: 'br:tabprev', kind: 'button', x: x + 4, y: ty, w: 16, h: 16 }, { id: 'br:tabnext', kind: 'button', x: x + w - 20, y: ty, w: 16, h: 16 });
  if (banks.length > 3) { chevron(x + 12, ty + 8, -1, hover === 'br:tabprev'); chevron(x + w - 12, ty + 8, 1, hover === 'br:tabnext'); }
  for (var t = 0; t < Math.min(3, banks.length); t++) {
    var bi = first + t, tw = (w - 44) / 3, tx = x + 22 + t * tw, sel = bi === browse.bank, id = 'br:tab:' + bi, hot = hover === id;
    R.push({ id: id, kind: 'btab', bank: bi, x: tx, y: ty, w: tw - 3, h: 16 });
    rr(tx, ty, tw - 3, 16, 8); rgba(sel ? ACCENT : [1, 1, 1], sel ? 0.92 : hot ? 0.12 : 0.06); g.fill();
    text(fit(banks[bi].name.toUpperCase(), tw - 10, F_BOLD, 7.5, 0.5), tx + (tw - 3) / 2, ty + 11, F_BOLD, 7.5, sel ? ON_ACCENT : DIM, 1, 0.5, 0.5);
  }
  // the presets, two columns
  var pages = Math.max(1, Math.ceil(b.presets.length / PER_PAGE)); browse.page = Math.min(browse.page, pages - 1);
  var ly = ty + 21;
  if (!b.presets.length) text(b.user ? 'Save a sound with the disk' : 'Empty bank', x + w / 2, ly + 42, F_MED, 9, FAINT, 1, 0.5, 0);
  var onPage = Math.min(PER_PAGE, b.presets.length - browse.page * PER_PAGE), rows = Math.max(1, Math.ceil(onPage / 2));
  for (var k = 0; k < PER_PAGE; k++) {
    var pi = browse.page * PER_PAGE + k, pr = b.presets[pi]; if (!pr) break;
    var col = Math.floor(k / rows), row = k % rows, ix = x + 6 + col * ((w - 12) / 2), iy = ly + row * 13.5, iw = (w - 12) / 2 - 3;
    var cur0 = browse.bank === curBank && pi === curPreset, idp = 'br:p:' + pi, hp = hover === idp;
    R.push({ id: idp, kind: 'preset', bank: browse.bank, i: pi, x: ix, y: iy, w: iw, h: 13 });
    if (cur0 || hp) { rr(ix, iy, iw, 13, 4); rgba(cur0 ? ACCENT : [1, 1, 1], cur0 ? 0.18 : 0.07); g.fill(); }
    text(fit(pr.n, iw - 16, F_MED, 8.5, 0), ix + 6, iy + 9.5, F_MED, 8.5, cur0 ? ACCENT : INK, cur0 ? 1 : 0.88, 0, 0);
  }
  if (pages > 1) {
    var gy0 = y + h - 40;
    R.push({ id: 'br:pgprev', kind: 'button', x: x + w - 66, y: gy0, w: 16, h: 14 }, { id: 'br:pgnext', kind: 'button', x: x + w - 38, y: gy0, w: 16, h: 14 });
    chevron(x + w - 58, gy0 + 7, -1, hover === 'br:pgprev'); chevron(x + w - 30, gy0 + 7, 1, hover === 'br:pgnext');
    text((browse.page + 1) + '/' + pages, x + w - 44, gy0 + 10, F_BOLD, 7.5, DIM, 1, 0.5, 0);
  }
  // actions
  var fy = y + h - 21, ax = x + 6;
  [['br:load', 'LOAD', 40], ['br:export', 'EXPORT', 50], ['br:del', 'DELETE', 48, false, CORAL]].forEach(function (a) {
    if (a[0] === 'br:del' && !b.user) return;
    pill(a[0], ax, fy, a[2], 15, a[1], !!a[3], a[4] || ACCENT, 'button', null, 7); ax += a[2] + 3;
  });
  iconButton('br:close', x + w - 22, fy, 16, 15, function (cx, cy) { g.new_path(); g.move_to(cx - 3, cy - 3); g.line_to(cx + 3, cy + 3); g.move_to(cx + 3, cy - 3); g.line_to(cx - 3, cy + 3); g.stroke(); });
}

// ==== clicks ======================================================================================================
/** a click while the browser is open, or on the bar; true when handled */
function bankClick(r) {
  if (browse && (!r || (r.id.indexOf('br:') !== 0 && r.id.indexOf('p:') !== 0))) { browse = null; dirty = true; return true; }   // a click outside closes it
  if (!r) return false;
  if (r.kind === 'preset') applyPreset(r.bank, r.i);
  else if (r.kind === 'btab') { browse.bank = r.bank; browse.page = 0; }
  else if (r.id === 'br:tabprev') { browse.bank = (browse.bank - 1 + banks.length) % banks.length; browse.page = 0; }
  else if (r.id === 'br:tabnext') { browse.bank = (browse.bank + 1) % banks.length; browse.page = 0; }
  else if (r.id === 'br:pgprev') browse.page = Math.max(0, browse.page - 1);
  else if (r.id === 'br:pgnext') browse.page++;
  else if (r.id === 'br:load') outlet(1, 'open');
  else if (r.id === 'br:export') outlet(1, 'export');
  else if (r.id === 'br:del') deletePreset();
  else if (r.id === 'br:close') browse = null;
  else if (r.id === 'p:bank' || r.id === 'p:name') { browse = browse ? null : { bank: curBank, page: Math.floor(curPreset / PER_PAGE) }; about = false; }
  else if (r.id === 'p:prev') stepPreset(-1);
  else if (r.id === 'p:next') stepPreset(1);
  else if (r.id === 'p:save') { if (typeof namingPattern !== 'undefined') namingPattern = false; outlet(1, 'name'); }
  else return false;
  dirty = true; return true;
}
/** for the tests: what the bar shows */
function presetState() { return { name: presetName, modified: !!(snapshot && stateKey() !== snapshot), bank: banks[curBank].name, preset: curPreset, browsing: !!browse }; }
var BANK_INFO = ['Presets', '‹ › step through the presets; the name opens the browser (banks, LOAD, EXPORT); the disk saves the sound to the User bank. * = changed since loaded. Presets are sounds only: the sequencer is left alone (save patterns with the disk in the SEQ header).'];
