/**
 * Original procedural Web Audio API forest soundscape:
 * - Light wind through leaves (slow LFO-modulated filtered pink noise)
 * - Gentle stream / water ripples (dual bandpass filtered noise + shimmer)
 * - Warm dawn pad (soft low-passed Fmaj9 harmonic drone)
 * - Distant morning birds (subtle pentatonic harmonic envelopes)
 *
 * 100% original, zero external copyrighted samples, truly seamless infinite loop.
 */

export class ForestSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private birdTimer: number | null = null;
  private activeNodes: AudioNode[] = [];
  private oscillators: OscillatorNode[] = [];
  private noiseSources: AudioBufferSourceNode[] = [];
  private volume = 0.45;
  private isPlaying = false;

  public get playing(): boolean {
    return this.isPlaying;
  }

  public setVolume(nextVolume: number) {
    this.volume = Math.max(0, Math.min(1, nextVolume));
    if (this.ctx && this.masterGain && this.isPlaying) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(this.volume * 0.42, now + 0.25);
    }
  }

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  private createPinkNoiseBuffer(ctx: AudioContext, seconds = 6): AudioBuffer {
    const length = ctx.sampleRate * seconds;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
      b6 = white * 0.115926;
    }
    return buffer;
  }

  private buildGraph(ctx: AudioContext) {
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.connect(ctx.destination);
    this.masterGain = master;

    const noiseBuf = this.createPinkNoiseBuffer(ctx, 8);

    // 1. Light wind layer
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = noiseBuf;
    windSrc.loop = true;
    const windFilter = ctx.createBiquadFilter();
    windFilter.type = "bandpass";
    windFilter.frequency.value = 340;
    windFilter.Q.value = 1.4;
    const windGain = ctx.createGain();
    windGain.gain.value = 0.42;

    const windLfo = ctx.createOscillator();
    windLfo.frequency.value = 0.07;
    const windLfoGain = ctx.createGain();
    windLfoGain.gain.value = 140;
    windLfo.connect(windLfoGain);
    windLfoGain.connect(windFilter.frequency);

    windSrc.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(master);

    windSrc.start();
    windLfo.start();
    this.noiseSources.push(windSrc);
    this.oscillators.push(windLfo);
    this.activeNodes.push(windFilter, windGain, windLfoGain);

    // 2. Gentle stream / water layer
    const waterSrc = ctx.createBufferSource();
    waterSrc.buffer = noiseBuf;
    waterSrc.loop = true;
    const waterFilter = ctx.createBiquadFilter();
    waterFilter.type = "bandpass";
    waterFilter.frequency.value = 1150;
    waterFilter.Q.value = 0.9;
    const waterGain = ctx.createGain();
    waterGain.gain.value = 0.14;

    const waterLfo = ctx.createOscillator();
    waterLfo.frequency.value = 0.22;
    const waterLfoGain = ctx.createGain();
    waterLfoGain.gain.value = 260;
    waterLfo.connect(waterLfoGain);
    waterLfoGain.connect(waterFilter.frequency);

    waterSrc.connect(waterFilter);
    waterFilter.connect(waterGain);
    waterGain.connect(master);

    waterSrc.start();
    waterLfo.start();
    this.noiseSources.push(waterSrc);
    this.oscillators.push(waterLfo);
    this.activeNodes.push(waterFilter, waterGain, waterLfoGain);

    // 3. Warm dawn pad (F3, C4, G4, A4 — serene soft low-pass)
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = "lowpass";
    padFilter.frequency.value = 520;
    const padGain = ctx.createGain();
    padGain.gain.value = 0.16;
    padFilter.connect(padGain);
    padGain.connect(master);
    this.activeNodes.push(padFilter, padGain);

    const freqs = [174.61, 261.63, 392.0, 440.0];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.value = f;
      const toneGain = ctx.createGain();
      toneGain.gain.value = idx === 0 ? 0.14 : 0.07;
      osc.connect(toneGain);
      toneGain.connect(padFilter);
      osc.start();
      this.oscillators.push(osc);
      this.activeNodes.push(toneGain);
    });
  }

  private scheduleBirdChirp() {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    const delayMs = 3800 + Math.random() * 5200;
    this.birdTimer = window.setTimeout(() => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return;
      this.triggerBirdNote(this.ctx, this.masterGain);
      this.scheduleBirdChirp();
    }, delayMs);
  }

  private triggerBirdNote(ctx: AudioContext, dest: AudioNode) {
    const notes = [1760, 1975.5, 2349.3, 2637.0, 2960.0];
    const base = notes[Math.floor(Math.random() * notes.length)] ?? 2349.3;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(base * 1.14, now + 0.09);
    osc.frequency.exponentialRampToValueAtTime(base * 0.94, now + 0.24);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.032, now + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

    const pan = ctx.createStereoPanner();
    pan.pan.value = (Math.random() - 0.5) * 1.2;

    osc.connect(env);
    env.connect(pan);
    pan.connect(dest);

    osc.start(now);
    osc.stop(now + 0.3);
  }

  public async fadeIn(volume?: number) {
    if (typeof volume === "number") {
      this.volume = Math.max(0, Math.min(1, volume));
    }
    const ctx = this.ensureContext();
    if (ctx.state === "suspended") {
      await ctx.resume();
    }
    if (!this.masterGain) {
      this.buildGraph(ctx);
    }
    this.isPlaying = true;
    const now = ctx.currentTime;
    if (this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(0.0001, this.masterGain.gain.value),
        now
      );
      this.masterGain.gain.linearRampToValueAtTime(
        this.volume * 0.42,
        now + 1.1
      );
    }
    if (this.birdTimer === null) {
      this.scheduleBirdChirp();
    }
  }

  public async fadeOut(suspend = true) {
    this.isPlaying = false;
    if (this.birdTimer !== null) {
      window.clearTimeout(this.birdTimer);
      this.birdTimer = null;
    }
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.55);

    if (suspend) {
      window.setTimeout(() => {
        if (!this.isPlaying && this.ctx && this.ctx.state === "running") {
          void this.ctx.suspend();
        }
      }, 600);
    }
  }

  public dispose() {
    if (this.birdTimer !== null) {
      window.clearTimeout(this.birdTimer);
      this.birdTimer = null;
    }
    this.oscillators.forEach((o) => {
      try {
        o.stop();
      } catch {}
    });
    this.noiseSources.forEach((s) => {
      try {
        s.stop();
      } catch {}
    });
    this.activeNodes = [];
    this.oscillators = [];
    this.noiseSources = [];
    this.masterGain = null;
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
