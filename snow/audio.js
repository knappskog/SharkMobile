/* Snow Lines audio.
   V8 blower, creature voices, and an original swing loop.
   The jazz is not a Transport Tycoon melody. See LICENSES.md. */
(function () {
  'use strict';
  const A = {
    ac: null, sfxOn: true, musicOn: true, running: false, mode: 'idle',
    samples: {}, ready: null, _key: '', _rough: 0, _nextBar: 0, _origin: 0, _sched: 0,
    cool: {}
  };
  let sfxBus, musicBus, engineGain, engineFilter, engineSrc, engineSub, engineSubGain, lobe;

  function ctx() {
    if (!A.ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      A.ac = new AC();
      buildBuses();
    }
    if (A.ac.state === 'suspended') A.ac.resume().catch(() => {});
    return A.ac;
  }

  function buildBuses() {
    const ac = A.ac;
    const comp = ac.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 18;
    comp.ratio.value = 2.4;
    comp.attack.value = 0.008;
    comp.release.value = 0.22;
    const master = ac.createGain();
    master.gain.value = 0.9;
    comp.connect(master).connect(ac.destination);
    A.analyser = ac.createAnalyser();
    A.analyser.fftSize = 1024;
    master.connect(A.analyser);
    sfxBus = ac.createGain();
    musicBus = ac.createGain();
    sfxBus.gain.value = A.sfxOn ? 0.85 : 0;
    musicBus.gain.value = A.musicOn ? 0.34 : 0;
    sfxBus.connect(comp);
    musicBus.connect(comp);
    A._built = true;
  }

  function noiseBuffer(seconds) {
    const ac = A.ac, n = Math.floor(ac.sampleRate * seconds);
    const buf = ac.createBuffer(1, n, ac.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  /* One two-revolution crossplane V8 exhaust cycle at 680 rpm.
     Pulses are grouped by bank so the idle lopes instead of ticking evenly. */
  function makeLobe() {
    const ac = A.ac, sr = ac.sampleRate, idle = 680, dur = 2 * 60 / idle;
    const n = Math.floor(sr * dur);
    const buf = ac.createBuffer(2, n, sr);
    const L = buf.getChannelData(0), R = buf.getChannelData(1);
    const fires = [
      [0.00, 1.00, -1], [0.09, 0.62, -1],
      [0.24, 0.96, 1], [0.345, 0.58, 1],
      [0.50, 1.08, -1], [0.595, 0.64, -1],
      [0.745, 0.94, 1], [0.855, 0.55, 1]
    ];
    for (const [t, amp, side] of fires) {
      const i0 = Math.floor(t * n);
      const len = Math.floor(sr * 0.05);
      for (let i = 0; i < len && i0 + i < n; i++) {
        const te = i / sr;
        const env = Math.exp(-te / 0.011);
        const body = Math.sin(2 * Math.PI * 54 * te) * Math.exp(-te / 0.028);
        const pop = (Math.random() * 2 - 1) * Math.exp(-te / 0.0035);
        const mid = Math.sin(2 * Math.PI * 118 * te) * Math.exp(-te / 0.016);
        const s = amp * (0.62 * body + 0.42 * pop + 0.28 * mid) * env;
        const l = side < 0 ? 1 : 0.72, r = side > 0 ? 1 : 0.72;
        L[i0 + i] += s * l;
        R[i0 + i] += s * r;
      }
    }
    for (let i = 0; i < n; i++) {
      L[i] += (Math.random() * 2 - 1) * 0.035;
      R[i] += (Math.random() * 2 - 1) * 0.035;
    }
    let peak = 0.0001;
    for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
    const g = 0.92 / peak;
    for (let i = 0; i < n; i++) { L[i] *= g; R[i] *= g; }
    return buf;
  }

  function makePulse() {
    const ac = A.ac, sr = ac.sampleRate, n = Math.floor(sr * 0.09);
    const buf = ac.createBuffer(1, n, sr);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) {
      const te = i / sr;
      d[i] = (Math.sin(2 * Math.PI * 70 * te) * Math.exp(-te / 0.02)
        + (Math.random() * 2 - 1) * Math.exp(-te / 0.004)) * 0.8;
    }
    return buf;
  }

  function applyMix() {
    if (!sfxBus) return;
    const t = A.ac.currentTime;
    sfxBus.gain.setTargetAtTime(A.sfxOn ? 0.85 : 0, t, 0.03);
    musicBus.gain.setTargetAtTime(A.musicOn ? 0.34 : 0, t, 0.05);
  }

  const targets = {
    idle:  { rpm: 720,  cut: 480,  vol: 0.42 },
    run:   { rpm: 2300, cut: 1680, vol: 0.5 },
    load:  { rpm: 1450, cut: 980,  vol: 0.62 },
    rough: { rpm: 540,  cut: 340,  vol: 0.46 }
  };

  function ensureEngine() {
    const ac = ctx();
    if (!ac || engineSrc) return;
    if (!lobe) { lobe = makeLobe(); A.pulse = makePulse(); }
    engineSrc = ac.createBufferSource();
    engineSrc.buffer = lobe;
    engineSrc.loop = true;
    engineSrc.playbackRate.value = 0.7;
    engineFilter = ac.createBiquadFilter();
    engineFilter.type = 'lowpass';
    engineFilter.frequency.value = 360;
    engineFilter.Q.value = 0.65;
    const body = ac.createBiquadFilter();
    body.type = 'peaking';
    body.frequency.value = 95;
    body.Q.value = 0.8;
    body.gain.value = 5;
    engineGain = ac.createGain();
    engineGain.gain.value = 0;
    engineSub = ac.createOscillator();
    engineSub.type = 'sine';
    engineSub.frequency.value = 36;
    engineSubGain = ac.createGain();
    engineSubGain.gain.value = 0;
    engineSrc.connect(engineFilter).connect(body).connect(engineGain).connect(sfxBus);
    engineSub.connect(engineSubGain).connect(sfxBus);
    engineSrc.start();
    engineSub.start();
    A.running = true;
    A._key = '';
  }

  function rpmToRate(rpm) { return rpm / 680; }
  function rpmToSub(rpm) { return Math.max(28, rpm / 60 * 2.05); }

  function seek(mode, paused) {
    if (!A.running) return;
    const key = mode + (paused ? ':p' : '');
    if (key === A._key) return;
    A._key = key;
    A.mode = mode;
    const spec = targets[mode] || targets.idle;
    const t = A.ac.currentTime;
    const quiet = paused || !A.sfxOn;
    engineSrc.playbackRate.setTargetAtTime(rpmToRate(spec.rpm), t, 0.16);
    engineFilter.frequency.setTargetAtTime(spec.cut, t, 0.14);
    engineGain.gain.setTargetAtTime(quiet ? 0 : spec.vol, t, 0.08);
    engineSub.frequency.setTargetAtTime(rpmToSub(spec.rpm), t, 0.16);
    engineSubGain.gain.setTargetAtTime(quiet ? 0 : spec.vol * 0.22, t, 0.08);
  }

  function gate(name, sec) {
    if (!A.ac || !sec) return true;
    const now = A.ac.currentTime;
    if ((A.cool[name] || 0) > now) return false;
    A.cool[name] = now + sec * (0.85 + Math.random() * 0.4);
    return true;
  }

  /* Older woman's voice: a soft glottal buzz through a few vowel formants. */
  function voice(kind) {
    const ac = ctx();
    if (!ac || !A.sfxOn) return;
    const bank = {
      effort: [
        { f0: 188, fEnd: 140, a1: 640, a2: 1450, dur: 0.2, vol: 0.16, breath: 0.05, cool: 2.8 },
        { f0: 210, fEnd: 160, a1: 780, a2: 1650, dur: 0.15, vol: 0.14, breath: 0.07, cool: 2.8 },
        { f0: 168, fEnd: 130, a1: 520, a2: 1180, dur: 0.26, vol: 0.15, breath: 0.04, cool: 2.8 }
      ],
      oof: [
        { f0: 150, fEnd: 82, a1: 430, a2: 860, dur: 0.34, vol: 0.18, breath: 0.03, cool: 1.4 },
        { f0: 172, fEnd: 96, a1: 480, a2: 980, dur: 0.28, vol: 0.16, breath: 0.04, cool: 1.4 }
      ],
      sigh: [
        { f0: 210, fEnd: 110, a1: 560, a2: 1500, dur: 0.85, vol: 0.1, breath: 0.16, cool: 3.2 }
      ],
      mutter: [
        { f0: 176, fEnd: 160, a1: 500, a2: 1300, dur: 0.11, vol: 0.07, breath: 0.02, cool: 6 },
        { f0: 190, fEnd: 170, a1: 620, a2: 1550, dur: 0.09, vol: 0.06, breath: 0.02, cool: 6 }
      ],
      breath: [
        { f0: 140, fEnd: 120, a1: 500, a2: 1400, dur: 0.45, vol: 0.05, breath: 0.14, cool: 2.1 }
      ],
      ahh: [
        { f0: 230, fEnd: 180, a1: 700, a2: 1700, dur: 0.35, vol: 0.09, breath: 0.04, cool: 1.2 }
      ]
    }[kind] || [];
    const spec = bank[Math.floor(Math.random() * bank.length)];
    if (!spec || !gate('vox-' + kind, spec.cool)) return;
    const t0 = ac.currentTime;
    const jitter = 0.92 + Math.random() * 0.16;
    const f0 = spec.f0 * jitter;
    const fEnd = Math.max(50, spec.fEnd * jitter);
    const o = ac.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(f0, t0);
    o.frequency.exponentialRampToValueAtTime(fEnd, t0 + spec.dur);
    const mix = ac.createGain();
    [[spec.a1, 0.62, 7], [spec.a2, 0.26, 8], [2500, 0.07, 6]].forEach(([freq, amt, q]) => {
      const bp = ac.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = freq * (0.96 + Math.random() * 0.08);
      bp.Q.value = q;
      const g = ac.createGain();
      g.gain.value = amt;
      o.connect(bp).connect(g).connect(mix);
    });
    const env = ac.createGain();
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.exponentialRampToValueAtTime(spec.vol, t0 + 0.035);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + spec.dur);
    mix.connect(env).connect(sfxBus);
    if (spec.breath) {
      const n = ac.createBufferSource();
      n.buffer = noiseBuffer(spec.dur + 0.05);
      const hp = ac.createBiquadFilter();
      hp.type = 'bandpass';
      hp.frequency.value = 1600 + Math.random() * 400;
      hp.Q.value = 0.7;
      const ng = ac.createGain();
      ng.gain.setValueAtTime(0.0001, t0);
      ng.gain.exponentialRampToValueAtTime(spec.breath, t0 + 0.08);
      ng.gain.exponentialRampToValueAtTime(0.0001, t0 + spec.dur);
      n.connect(hp).connect(ng).connect(sfxBus);
      n.start(t0);
      n.stop(t0 + spec.dur + 0.02);
    }
    o.start(t0);
    o.stop(t0 + spec.dur + 0.03);
  }

  function airy(freq, dur, vol, q) {
    const ac = A.ac;
    if (!ac || !A.sfxOn) return;
    const t0 = ac.currentTime;
    const src = ac.createBufferSource();
    src.buffer = noiseBuffer(dur);
    const f = ac.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = freq * (0.9 + Math.random() * 0.2);
    f.Q.value = q || 0.7;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f).connect(g).connect(sfxBus);
    src.start(t0);
    src.stop(t0 + dur + 0.02);
  }

  function rope(outward, delay) {
    const ac = A.ac;
    if (!ac || !A.sfxOn) return;
    const t0 = ac.currentTime + (delay || 0);
    const dur = outward ? 0.13 : 0.1;
    const src = ac.createBufferSource();
    src.buffer = noiseBuffer(dur + 0.02);
    const f = ac.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.setValueAtTime(outward ? 700 : 3400, t0);
    f.frequency.exponentialRampToValueAtTime(outward ? 4600 : 620, t0 + dur * 0.85);
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(outward ? 0.32 : 0.18, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    const tw = ac.createOscillator();
    tw.type = 'triangle';
    tw.frequency.setValueAtTime(outward ? 210 : 160, t0);
    tw.frequency.exponentialRampToValueAtTime(70, t0 + dur);
    const tg = ac.createGain();
    tg.gain.setValueAtTime(outward ? 0.08 : 0.05, t0);
    tg.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f).connect(g).connect(sfxBus);
    tw.connect(tg).connect(sfxBus);
    src.start(t0); tw.start(t0);
    src.stop(t0 + dur + 0.02); tw.stop(t0 + dur + 0.02);
  }

  function cough(when, vol) {
    if (!A.ac || !A.pulse || !A.sfxOn) return;
    const s = A.ac.createBufferSource();
    s.buffer = A.pulse;
    s.playbackRate.value = 0.75 + Math.random() * 0.5;
    const g = A.ac.createGain();
    g.gain.value = vol;
    s.connect(g).connect(sfxBus);
    s.start(when);
  }

  function starterWhir() {
    const ac = A.ac;
    if (!ac || !A.sfxOn) return;
    const t0 = ac.currentTime;
    const src = ac.createBufferSource();
    src.buffer = noiseBuffer(0.45);
    const bp = ac.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(180, t0);
    bp.frequency.exponentialRampToValueAtTime(900, t0 + 0.32);
    bp.Q.value = 0.8;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.22, t0 + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.42);
    src.connect(bp).connect(g).connect(sfxBus);
    src.start(t0);
    src.stop(t0 + 0.45);
    const buzz = ac.createOscillator();
    buzz.type = 'sawtooth';
    buzz.frequency.setValueAtTime(38, t0);
    buzz.frequency.linearRampToValueAtTime(62, t0 + 0.3);
    const bg = ac.createGain();
    bg.gain.setValueAtTime(0.05, t0);
    bg.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.4);
    buzz.connect(bg).connect(sfxBus);
    buzz.start(t0);
    buzz.stop(t0 + 0.42);
  }

  function tone(f0, f1, dur, type, vol, delay) {
    const ac = ctx();
    if (!ac || !A.sfxOn) return;
    const t0 = ac.currentTime + (delay || 0);
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f0, t0);
    o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t0 + dur);
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(sfxBus);
    o.start(t0);
    o.stop(t0 + dur + 0.02);
  }

  function noise(dur, vol, freq, delay) {
    const ac = ctx();
    if (!ac || !A.sfxOn) return;
    const t0 = ac.currentTime + (delay || 0);
    const src = ac.createBufferSource();
    src.buffer = noiseBuffer(Math.min(dur, 0.6));
    const f = ac.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = freq || 800;
    const g = ac.createGain();
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f).connect(g).connect(sfxBus);
    src.start(t0);
    src.stop(t0 + dur);
  }

  function playBuf(buf, vol, rate) {
    const ac = ctx();
    if (!ac || !buf || !A.sfxOn) return false;
    const s = ac.createBufferSource();
    s.buffer = buf;
    s.playbackRate.value = rate || 1;
    const g = ac.createGain();
    g.gain.value = vol;
    s.connect(g).connect(sfxBus);
    s.start();
    return true;
  }

  function pick(list) {
    const live = list.filter(Boolean);
    return live.length ? live[Math.floor(Math.random() * live.length)] : null;
  }

  /* Wolf howl: gliding partials, breath, and a soft echo. Original synthesis. */
  function howl() {
    const ac = ctx();
    if (!ac || !A.sfxOn) return;
    const t0 = ac.currentTime;
    const partials = [1, 2, 3.02];
    const amps = [0.22, 0.07, 0.035];
    partials.forEach((p, i) => {
      const o = ac.createOscillator();
      o.type = i === 0 ? 'sawtooth' : 'sine';
      const f = ac.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(900, t0);
      f.frequency.linearRampToValueAtTime(1800, t0 + 0.7);
      f.frequency.linearRampToValueAtTime(1100, t0 + 1.7);
      const g = ac.createGain();
      const base = 340;
      o.frequency.setValueAtTime(base * p, t0);
      o.frequency.linearRampToValueAtTime(560 * p, t0 + 0.55);
      o.frequency.linearRampToValueAtTime(610 * p, t0 + 0.9);
      o.frequency.linearRampToValueAtTime(430 * p, t0 + 1.7);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(amps[i], t0 + 0.18);
      g.gain.setValueAtTime(amps[i] * 0.9, t0 + 1.05);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.75);
      const vib = ac.createOscillator();
      const vg = ac.createGain();
      vib.frequency.value = 5.2;
      vg.gain.setValueAtTime(2, t0);
      vg.gain.linearRampToValueAtTime(9, t0 + 1.2);
      vib.connect(vg).connect(o.frequency);
      o.connect(f).connect(g).connect(sfxBus);
      o.start(t0); vib.start(t0);
      o.stop(t0 + 1.8); vib.stop(t0 + 1.8);
    });
    const breath = ac.createBufferSource();
    breath.buffer = noiseBuffer(1.7);
    const bp = ac.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1400;
    bp.Q.value = 0.6;
    const bg = ac.createGain();
    bg.gain.setValueAtTime(0.04, t0);
    bg.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.6);
    breath.connect(bp).connect(bg).connect(sfxBus);
    breath.start(t0);
    breath.stop(t0 + 1.7);
  }

  function growl() {
    const ac = ctx();
    if (!ac || !A.sfxOn) return;
    const t0 = ac.currentTime;
    const o = ac.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(62, t0);
    o.frequency.linearRampToValueAtTime(48, t0 + 0.7);
    const f = ac.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 420;
    f.Q.value = 4;
    const g = ac.createGain();
    const lfo = ac.createOscillator();
    const lg = ac.createGain();
    lfo.frequency.value = 28;
    lg.gain.value = 18;
    lfo.connect(lg).connect(o.frequency);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.28, t0 + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.75);
    const n = ac.createBufferSource();
    n.buffer = noiseBuffer(0.7);
    const nf = ac.createBiquadFilter();
    nf.type = 'bandpass';
    nf.frequency.value = 240;
    nf.Q.value = 1.2;
    const ng = ac.createGain();
    ng.gain.setValueAtTime(0.12, t0);
    ng.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.7);
    o.connect(f).connect(g).connect(sfxBus);
    n.connect(nf).connect(ng).connect(sfxBus);
    o.start(t0); lfo.start(t0); n.start(t0);
    o.stop(t0 + 0.78); lfo.stop(t0 + 0.78); n.stop(t0 + 0.72);
  }

  /* Original swing. Chord roots are a rhythm-changes cousin, melody is new. */
  const CHORDS = [41, 38, 43, 36, 41, 46, 45, 38, 43, 36, 41, 45, 38, 43, 43, 36];
  const THIRDS = [4, 4, 3, 4, 4, 4, 3, 4, 3, 4, 4, 4, 3, 4, 3, 4];
function walk(bar) {
  const root = CHORDS[bar];
  const next = CHORDS[(bar + 1) % 16];
  const minor = THIRDS[bar] === 3;
  const r = root < 36 ? root + 12 : root;
  const third = r + (minor ? 3 : 4);
  const fifth = r + 7;
  let approach = next - 1;
  while (approach < 36) approach += 12;
  while (approach > 55) approach -= 12;
  return [r, third > 55 ? third - 12 : third, fifth > 58 ? fifth - 12 : fifth, approach];
}
  /* eighth-start, midi, length in eighths. Written for this game, not transcribed. */
  const LEAD = [
    [0, 69, 2], [2, 72, 1], [3, 74, 1], [4, 77, 2], [6, 74, 2],
    [8, 76, 2], [10, 74, 1], [11, 72, 1], [12, 71, 2], [14, 69, 2],
    [16, 67, 2], [18, 70, 1], [19, 72, 1], [20, 74, 4],
    [24, 72, 2], [26, 71, 1], [27, 69, 1], [28, 67, 2], [30, 65, 2],
    [32, 69, 1], [33, 72, 1], [34, 74, 2], [36, 77, 2], [38, 81, 2],
    [40, 79, 2], [42, 77, 1], [43, 76, 1], [44, 74, 4],
    [48, 74, 2], [50, 77, 2], [52, 76, 2], [54, 74, 2],
    [56, 72, 2], [58, 74, 1], [59, 76, 1], [60, 77, 2], [62, 74, 2],
    [64, 81, 2], [66, 79, 1], [67, 77, 1], [68, 76, 2], [70, 74, 2],
    [72, 72, 2], [74, 74, 2], [76, 77, 4],
    [80, 74, 1], [81, 72, 1], [82, 70, 2], [84, 69, 2], [86, 67, 2],
    [88, 69, 2], [90, 65, 1], [91, 67, 1], [92, 69, 4],
    [96, 72, 2], [98, 74, 2], [100, 77, 2], [102, 74, 2],
    [104, 72, 1], [105, 71, 1], [106, 69, 2], [108, 67, 2], [110, 65, 2],
    [112, 69, 2], [114, 72, 1], [115, 74, 1], [116, 77, 2], [118, 74, 1], [119, 72, 1],
    [120, 69, 2], [122, 67, 1], [123, 65, 1], [124, 64, 2], [126, 65, 2]
  ];

  function eighthTime(origin, eighth) {
    const beat = 60 / 168;
    const q = Math.floor(eighth / 2);
    const e = eighth % 2;
    return origin + q * beat + (e ? beat * 0.64 : 0);
  }
  function eighthDur(n) {
    const beat = 60 / 168;
    return n * beat * 0.5 * 1.15;
  }

  function piano(time, midi, dur, vel) {
    const ac = A.ac;
    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    const o = ac.createOscillator();
    const o2 = ac.createOscillator();
    o.type = 'triangle';
    o2.type = 'sine';
    o.frequency.value = freq;
    o2.frequency.value = freq * 2.002;
    const mod = ac.createOscillator();
    const mg = ac.createGain();
    mod.frequency.value = freq * 1;
    mg.gain.setValueAtTime(freq * 1.6, time);
    mg.gain.exponentialRampToValueAtTime(1, time + Math.min(0.12, dur));
    mod.connect(mg).connect(o.frequency);
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(vel, time + 0.012);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vel * 0.28), time + Math.min(0.12, dur * 0.45));
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    o.connect(g); o2.connect(g); g.connect(musicBus);
    o.start(time); o2.start(time); mod.start(time);
    const stop = time + dur + 0.03;
    o.stop(stop); o2.stop(stop); mod.stop(stop);
  }

  function bass(time, midi) {
    const ac = A.ac;
    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    const o = ac.createOscillator();
    o.type = 'sine';
    o.frequency.value = freq;
    const o2 = ac.createOscillator();
    o2.type = 'triangle';
    o2.frequency.value = freq;
    const f = ac.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 280;
    const g = ac.createGain();
    const dur = 60 / 168 * 0.9;
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(0.55, time + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    o.connect(g); o2.connect(f).connect(g); g.connect(musicBus);
    o.start(time); o2.start(time);
    o.stop(time + dur); o2.stop(time + dur);
  }

  function brush(time, accent) {
    const ac = A.ac;
    const src = ac.createBufferSource();
    src.buffer = A._brush || (A._brush = noiseBuffer(0.12));
    const f = ac.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = accent ? 1800 : 3000;
    const g = ac.createGain();
    const dur = accent ? 0.09 : 0.04;
    g.gain.setValueAtTime(accent ? 0.16 : 0.045, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    src.connect(f).connect(g).connect(musicBus);
    src.start(time);
    src.stop(time + dur + 0.01);
  }

  function brass(time, midi, dur) {
    const ac = A.ac;
    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    const o = ac.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(freq * 1.01, time);
    o.frequency.exponentialRampToValueAtTime(freq, time + 0.06);
    const f = ac.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1200;
    f.Q.value = 2.2;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(0.07, time + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    const vib = ac.createOscillator();
    const vg = ac.createGain();
    vib.frequency.value = 5.5;
    vg.gain.value = 4;
    vib.connect(vg).connect(o.frequency);
    o.connect(f).connect(g).connect(musicBus);
    o.start(time); vib.start(time);
    o.stop(time + dur + 0.02); vib.stop(time + dur + 0.02);
  }

  function scheduleBar(bar, origin) {
    const base = bar * 8;
    const notes = walk(bar);
    for (let b = 0; b < 4; b++) bass(eighthTime(origin, base + b * 2), notes[b]);
    for (let e = 0; e < 8; e++) brush(eighthTime(origin, base + e), e % 4 === 2);
    const root = CHORDS[bar];
    const minor = THIRDS[bar] === 3;
    const shell = [root + 12 + (minor ? 3 : 4), root + 12 + 10];
    piano(eighthTime(origin, base + 2), shell[0], eighthDur(2), 0.07);
    piano(eighthTime(origin, base + 2), shell[1], eighthDur(2), 0.06);
    piano(eighthTime(origin, base + 6), shell[0], eighthDur(1.5), 0.06);
    if (bar === 7 || bar === 15) {
      brass(eighthTime(origin, base), root + 24, eighthDur(3));
      brass(eighthTime(origin, base + 4), root + 28, eighthDur(3));
    }
  }

  function scheduleLead(origin) {
    for (const [e, midi, dur] of LEAD) piano(eighthTime(origin, e), midi, eighthDur(dur), 0.11);
  }

  function pumpMusic() {
    const ac = A.ac;
    if (!ac || !A._origin) return;
    const beat = 60 / 168;
    const barDur = beat * 4;
    const horizon = ac.currentTime + 0.35;
    while (A._origin + A._nextBar * barDur < horizon) {
      const barIndex = A._nextBar;
      const barOrigin = A._origin + Math.floor(barIndex / 16) * 16 * barDur;
      const bar = barIndex % 16;
      if (bar === 0) scheduleLead(barOrigin);
      scheduleBar(bar, barOrigin);
      A._nextBar++;
    }
  }

  function startMusic() {
    const ac = ctx();
    if (!ac || A._sched) return;
    A._origin = ac.currentTime + 0.08;
    A._nextBar = 0;
    pumpMusic();
    A._sched = setInterval(pumpMusic, 80);
  }

  async function loadOne(name) {
    for (const ext of ['mp3', 'ogg']) {
      try {
        const res = await fetch('sfx/' + name + '.' + ext);
        if (!res.ok) continue;
        const raw = await res.arrayBuffer();
        A.samples[name] = await A.ac.decodeAudioData(raw.slice(0));
        return;
      } catch (e) { /* try the other container */ }
    }
  }

  const api = {
    get running() { return A.running; },
    loaded() { return Object.keys(A.samples); },
    level() {
      if (!A.analyser) return 0;
      const buf = new Float32Array(A.analyser.fftSize);
      A.analyser.getFloatTimeDomainData(buf);
      let p = 0;
      for (let i = 0; i < buf.length; i++) p = Math.max(p, Math.abs(buf[i]));
      return p;
    },
    unlock() {
      const ac = ctx();
      if (!ac) return;
      if (!A.ready) {
        A.ready = Promise.all(['bark1', 'bark2', 'bark3', 'bark4', 'bark_yard', 'whine', 'kids_giggle1', 'kids_giggle2', 'kids_giggle3', 'kids_giggle4'].map(loadOne));
      }
      startMusic();
      applyMix();
      api.ambience(false);
    },
    ambience(active) {
      if (!A.ac || !sfxBus) return;
      if (!A.wind) {
        const ac = A.ac;
        const src = ac.createBufferSource();
        src.buffer = noiseBuffer(3);
        src.loop = true;
        const f = ac.createBiquadFilter();
        f.type = 'bandpass';
        f.frequency.value = 520;
        f.Q.value = 0.45;
        const g = ac.createGain();
        g.gain.value = 0;
        const lfo = ac.createOscillator();
        const lg = ac.createGain();
        lfo.frequency.value = 0.07;
        lg.gain.value = 160;
        lfo.connect(lg).connect(f.frequency);
        src.connect(f).connect(g).connect(sfxBus);
        src.start();
        lfo.start();
        A.wind = g;
      }
      const vol = !A.sfxOn ? 0 : active ? 0.045 : 0.012;
      A.wind.gain.setTargetAtTime(vol, A.ac.currentTime, 0.6);
    },
    setMusic(on) { A.musicOn = on; applyMix(); },
    setSfx(on) { A.sfxOn = on; applyMix(); A._key = ''; },
    engineOn() { ensureEngine(); seek('idle', false); },
    engineSet(mode, paused) { seek(mode, !!paused); },
    engineOff() {
      if (!A.running || !engineGain) { A.running = false; return; }
      const t = A.ac.currentTime;
      engineSrc.playbackRate.setTargetAtTime(0.35, t, 0.12);
      engineGain.gain.setTargetAtTime(0, t, 0.18);
      engineSubGain.gain.setTargetAtTime(0, t, 0.12);
      cough(t + 0.12, 0.35);
      cough(t + 0.28, 0.22);
      const src = engineSrc, sub = engineSub;
      engineSrc = engineSub = null;
      A.running = false;
      A._key = '';
      setTimeout(() => { try { src.stop(); sub.stop(); } catch (e) {} }, 700);
    },
    sfx: {
      click() { tone(880, 520, 0.045, 'square', 0.06); },
      squish() { tone(240, 110, 0.12, 'sine', 0.18); noise(0.08, 0.08, 700); },
      cord() {
        const ac = ctx();
        if (!ac) return;
        rope(true, 0);
        rope(false, 0.12);
        tone(140, 70, 0.06, 'square', 0.05, 0.2);
      },
      weak() {
        const ac = ctx();
        if (!ac) return;
        rope(true, 0);
        rope(false, 0.08);
        if (!A.pulse) A.pulse = makePulse();
        cough(ac.currentTime + 0.16, 0.16);
      },
      sputter(n) {
        const ac = ctx();
        if (!ac) return;
        if (!A.pulse) A.pulse = makePulse();
        starterWhir();
        const t0 = ac.currentTime + 0.06;
        let t = t0;
        const count = Math.max(2, n + Math.floor(Math.random() * 2));
        for (let i = 0; i < count; i++) {
          t += 0.09 + Math.random() * 0.11;
          if (Math.random() < 0.18) continue;
          cough(t, 0.22 + Math.random() * 0.4);
        }
      },
      catchOn(choked) {
        ensureEngine();
        const t = A.ac.currentTime;
        const pops = choked ? 7 : 4;
        for (let i = 0; i < pops; i++) cough(t + i * (choked ? 0.09 : 0.06) + Math.random() * 0.02, 0.25 + i * 0.04);
        const rpm = choked ? 560 : 820;
        engineSrc.playbackRate.setValueAtTime(0.42, t);
        engineSrc.playbackRate.linearRampToValueAtTime(rpmToRate(rpm), t + (choked ? 1.1 : 0.65));
        engineFilter.frequency.setValueAtTime(choked ? 280 : 400, t);
        engineGain.gain.setValueAtTime(0.12, t);
        engineGain.gain.linearRampToValueAtTime(A.sfxOn ? (choked ? 0.4 : 0.5) : 0, t + 0.4);
        if (choked) {
          for (let i = 0; i < 4; i++) if (Math.random() < 0.7) cough(t + 0.45 + i * 0.22, 0.2);
        }
        A._key = '';
      },
      die() { api.engineOff(); },
      ding(m) { tone(520 + m * 90, 520 + m * 90, 0.14, 'triangle', 0.12); tone(780 + m * 120, 780 + m * 120, 0.18, 'sine', 0.06, 0.05); },
      line() { tone(660, 660, 0.1, 'triangle', 0.1); tone(880, 880, 0.12, 'triangle', 0.1, 0.08); tone(1174, 1174, 0.2, 'triangle', 0.08, 0.16); },
      shred() {
        for (let i = 0; i < 5; i++) { tone(160 + Math.random() * 40, 70, 0.05, 'square', 0.08, i * 0.035); noise(0.04, 0.16, 2200, i * 0.035); }
      },
      clonk() { tone(180, 50, 0.28, 'triangle', 0.3); noise(0.12, 0.25, 900); },
      ratchet() { for (let i = 0; i < 4; i++) tone(900, 500, 0.03, 'square', 0.07, i * 0.04); },
      fixed() { tone(523, 523, 0.08, 'triangle', 0.1); tone(784, 784, 0.16, 'triangle', 0.1, 0.08); },
      sip() { tone(300, 520, 0.22, 'sine', 0.06); voice('ahh'); },
      phew() { voice('sigh'); },
      effort() { voice('effort'); },
      oof() { voice('oof'); },
      sigh() { voice('sigh'); },
      mutter() { voice('mutter'); },
      breath() { voice('breath'); },
      crunch(amount) {
        if (!gate('step', 0.2)) return;
        airy(900 + Math.random() * 1600, 0.07, 0.1 * (amount || 0.7) * (0.75 + Math.random() * 0.5), 1.4);
        tone(140 + Math.random() * 40, 70, 0.05, 'triangle', 0.03);
      },
      spray() {
        if (!gate('spray', 0.16)) return;
        airy(2400 + Math.random() * 1200, 0.09, 0.07 * (0.7 + Math.random() * 0.6), 0.8);
      },
      child() {
        if (!gate('kids', 8)) return;
        const names = ['kids_giggle1', 'kids_giggle2', 'kids_giggle3', 'kids_giggle4'];
        let i = Math.floor(Math.random() * names.length);
        if (names[i] === A.lastKid) i = (i + 1) % names.length;
        A.lastKid = names[i];
        playBuf(A.samples[names[i]], 0.1, 0.96 + Math.random() * 0.08);
      },
      horror() { tone(196, 70, 0.7, 'sawtooth', 0.12); noise(0.3, 0.12, 600); },
      bark() {
        const buf = Math.random() < 0.55 ? (A.samples.bark_yard || A.samples.bark4) : pick([A.samples.bark4, A.samples.bark_yard, A.samples.bark1, A.samples.bark2, A.samples.bark3]);
        if (!playBuf(buf, 0.8, 0.94 + Math.random() * 0.12)) {
          noise(0.09, 0.25, 1400);
          tone(420, 220, 0.1, 'sawtooth', 0.12);
        }
      },
      yelp() {
        if (!playBuf(A.samples.whine, 0.75, 1.15 + Math.random() * 0.1)) tone(700, 1400, 0.16, 'sine', 0.16);
      },
      howl() { howl(); },
      growl() { growl(); },
      glug() { for (let i = 0; i < 4; i++) tone(220 - i * 18, 140, 0.1, 'sine', 0.12, i * 0.16); },
      fanfare() { [349, 440, 523, 698].forEach((f, i) => tone(f, f, 0.22, 'triangle', 0.1, i * 0.09)); }
    }
  };

  window.SnowAudio = api;
})();
