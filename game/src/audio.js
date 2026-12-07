// Emberwick Light — synthesized sound. No audio files: every noise is
// made with oscillators and filtered noise, so the game stays offline.

export class Sound {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.seaGain = null;
  }

  wake() {
    if (this.ctx) {
      if (this.ctx.state === "suspended") this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.startSea();
  }

  startSea() {
    const ctx = this.ctx;
    const seconds = 3;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 420;
    this.seaGain = ctx.createGain();
    this.seaGain.gain.value = this.muted ? 0 : 0.05;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.09;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 160;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    src.connect(filter);
    filter.connect(this.seaGain);
    this.seaGain.connect(ctx.destination);
    src.start();
    lfo.start();
  }

  tone(freq, dur, type = "sine", vol = 0.12, slideTo = null, delay = 0) {
    if (!this.ctx || this.muted) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(0, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  noiseBurst(dur, freq, vol = 0.1, delay = 0) {
    if (!this.ctx || this.muted) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + delay;
    const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = freq;
    filter.Q.value = 0.9;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(t0);
  }

  click() { this.tone(660, 0.07, "triangle", 0.06); }
  step() { this.noiseBurst(0.06, 300, 0.03); }
  pickup() {
    this.tone(523, 0.12, "triangle", 0.1);
    this.tone(784, 0.16, "triangle", 0.1, null, 0.08);
  }
  unlock() {
    this.noiseBurst(0.08, 1800, 0.08);
    this.tone(196, 0.22, "square", 0.05, 147, 0.07);
  }
  pour() { this.noiseBurst(0.9, 700, 0.07); }
  crankTurn() {
    for (let i = 0; i < 5; i++) this.noiseBurst(0.05, 1200, 0.06, i * 0.16);
  }
  matchStrike() {
    this.noiseBurst(0.18, 3200, 0.12);
    this.tone(880, 0.5, "sine", 0.05, 1320, 0.12);
  }
  gull() { this.tone(1400, 0.28, "sawtooth", 0.04, 900); }
  purr() { this.tone(58, 0.7, "sine", 0.14, 52); }
  denied() { this.tone(220, 0.16, "triangle", 0.08, 185); }
  fanfare() {
    const notes = [392, 523, 659, 784];
    notes.forEach((n, i) => this.tone(n, 0.55, "triangle", 0.11, null, i * 0.17));
    this.tone(1046, 1.1, "sine", 0.09, null, 0.72);
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.seaGain) this.seaGain.gain.value = this.muted ? 0 : 0.05;
    return this.muted;
  }
}
