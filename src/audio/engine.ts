const NOTE: Record<string, number> = {
  A2: 110, A3: 220, C3: 130.81, D3: 146.83, E3: 164.81, F2: 87.31, F3: 174.61,
  G2: 98, G3: 196, C2: 65.41, D2: 73.42, E2: 82.41,
};

export class PunkEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private timer: number | null = null;
  private step = 0;
  private bpm = 150;
  private enabled = false;
  private nextTime = 0;
  private readonly stepsPerBar = 16;
  private readonly bars = 2;

  private get bar() { return Math.floor(this.step / this.stepsPerBar) % this.bars; }
  private get s() { return this.step % this.stepsPerBar; }

  start(bpm: number) {
    if (this.enabled && this.ctx) return;
    this.enabled = true;
    this.bpm = bpm;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.35;
      this.master.connect(this.ctx.destination);
    }
    this.ctx.resume();
    this.nextTime = this.ctx.currentTime + 0.1;
    this.step = 0;
    const stepDur = 60 / this.bpm / 4;
    this.timer = window.setInterval(() => {
      if (!this.ctx || !this.master) return;
      while (this.nextTime < this.ctx.currentTime + 0.15) {
        this.playStep(this.nextTime, stepDur);
        this.nextTime += stepDur;
        this.step = (this.step + 1) % (this.stepsPerBar * this.bars);
      }
    }, 25);
  }

  stop() {
    this.enabled = false;
    if (this.timer) { window.clearInterval(this.timer); this.timer = null; }
  }

  setEnabled(on: boolean) {
    if (on) this.start(this.bpm);
    else this.stop();
  }

  private tone(t: number, freq: number, dur: number, type: OscillatorType, gain = 0.2, glide?: number) {
    if (!this.ctx || !this.master) return;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (glide) o.frequency.exponentialRampToValueAtTime(glide, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master);
    o.start(t); o.stop(t + dur + 0.05);
  }

  private noise(t: number, dur: number, gain = 0.15, hp = 1000) {
    if (!this.ctx || !this.master) return;
    const len = Math.floor(this.ctx.sampleRate * dur);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource(); src.buffer = buf;
    const f = this.ctx.createBiquadFilter(); f.type = "highpass"; f.frequency.value = hp;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(t); src.stop(t + dur);
  }

  private kick(t: number) {
    this.tone(t, 150, 0.18, "sine", 0.9, 45);
  }
  private snare(t: number) {
    this.noise(t, 0.14, 0.35, 1800);
    this.tone(t, 190, 0.1, "triangle", 0.2);
  }
  private hat(t: number, dur = 0.05, gain = 0.12, hp = 6000) {
    this.noise(t, dur, gain, hp);
  }

  private playStep(t: number, dur: number) {
    const b = this.bar;
    const s = this.s;
    const roots = ["A2", "F2", "C3", "G2"];
    const root = NOTE[roots[b]];

    if (s % 4 === 0 || s === 14) this.kick(t);
    if (s === 4 || s === 12) this.snare(t);
    if (s % 2 === 0) this.hat(t, dur * 0.5, 0.08, 6000);

    // bass eighth-note drive
    if (s % 2 === 0) {
      this.tone(t, NOTE[root] * 2, dur * 1.8, "sawtooth", 0.16, NOTE[root] * 2);
    }

    // power-chord guitar stabs on offbeats
    if (s === 2 || s === 6 || s === 10 || s === 14) {
      const chord = [NOTE[root] * 2, NOTE[root] * 2.5, NOTE[root] * 3];
      chord.forEach((f, i) => this.tone(t + i * 0.01, f, dur * 1.4, "square", 0.06));
    }
  }
}

export const punk = new PunkEngine();
