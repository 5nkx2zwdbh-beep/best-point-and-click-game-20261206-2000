export class Sound {
  constructor() {
    this.ctx = null;
    this.mute = false;
    this.ambStarted = false;
  }
  ensure() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  }
  tone(freq, dur = 0.12, type = 'sine', gain = 0.08, slideTo) {
    const c = this.ensure();
    if (!c || this.mute) return;
    const t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination);
    o.start(t); o.stop(t + dur + 0.02);
  }
  noise(dur = 0.15, gain = 0.05, filterFreq = 800) {
    const c = this.ensure();
    if (!c || this.mute) return;
    const t = c.currentTime, b = c.createBuffer(1, c.sampleRate * dur, c.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = b; f.type = 'lowpass'; f.frequency.value = filterFreq;
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(c.destination);
    s.start(t);
  }
  click() { this.tone(620, 0.04, 'triangle', 0.06, 300); }
  step() { this.noise(0.07, 0.04, 420); }
  pickup() { this.tone(440, 0.1, 'sine', 0.07, 880); }
  unlock() { this.tone(520, 0.09, 'triangle', 0.07); setTimeout(() => this.tone(780, 0.14, 'triangle', 0.08), 70); }
  creak() { this.tone(140, 0.28, 'sawtooth', 0.04, 95); }
  splash() { this.noise(0.35, 0.09, 1200); }
  gull() { this.tone(1100, 0.22, 'sine', 0.05, 1650); setTimeout(() => this.tone(1500, 0.25, 'sine', 0.04, 900), 180); }
  match() { this.noise(0.12, 0.07, 2400); }
  lampOn() { [220, 277.18, 329.63, 440].forEach((f, i) => setTimeout(() => this.tone(f, 0.9, 'sine', 0.05), i * 45)); }
  startAmbience() {
    const c = this.ensure();
    if (!c || this.ambStarted) return;
    this.ambStarted = true;
    const b = c.createBuffer(1, c.sampleRate * 3, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
    s.buffer = b; s.loop = true; f.type = 'lowpass'; f.frequency.value = 380;
    g.gain.value = 0.035; lfo.frequency.value = 0.12; lg.gain.value = 0.02;
    lfo.connect(lg).connect(g.gain); s.connect(f).connect(g).connect(c.destination);
    s.start(); lfo.start();
    setInterval(() => { if (!this.mute && Math.random() < 0.45) Math.random() < 0.5 ? this.tone(110, 1.4, 'triangle', 0.03, 98) : this.tone(587, 0.8, 'sine', 0.025); }, 9000);
  }
}
