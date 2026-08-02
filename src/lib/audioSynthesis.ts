/**
 * Web Audio API Synthesis Engine for Cozy Kitchen Soundscapes & Chimes.
 * 100% self-contained, offline-ready, with zero external audio assets required.
 */

class AudioEngine {
  private ctx: AudioContext | null = null;
  private rainNode: AudioNode | null = null;
  private fireNode: AudioNode | null = null;
  private kettleNode: AudioNode | null = null;
  private musicBoxTimer: number | null = null;
  private isMusicBoxPlaying = false;
  private currentVolume = 0.5;

  private getContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public setVolume(vol: number) {
    this.currentVolume = Math.max(0, Math.min(1, vol));
  }

  // --- 1. Soundscape: Crackling Hearth & Calcifer Embers ---
  public startFire(volumeMultiplier = 0.4) {
    if (this.fireNode) return;
    const ctx = this.getContext();
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Generate warm crackle pops + low rumble
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Brown noise base for hearth rumble
      lastOut = (lastOut + 0.02 * white) / 1.02;
      // Random crackle pops
      const isPop = Math.random() > 0.9985 ? (Math.random() * 2 - 1) * 0.8 : 0;
      data[i] = lastOut * 0.3 + isPop;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 800;

    const gain = ctx.createGain();
    gain.gain.value = this.currentVolume * volumeMultiplier;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();

    this.fireNode = gain;
  }

  public stopFire() {
    if (this.fireNode) {
      try {
        (this.fireNode as GainNode).gain.setTargetAtTime(0, this.getContext().currentTime, 0.2);
      } catch {}
      this.fireNode = null;
    }
  }

  // --- 2. Soundscape: Rain on Cottage Window ---
  public startRain(volumeMultiplier = 0.35) {
    if (this.rainNode) return;
    const ctx = this.getContext();
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Pink noise filter approximation
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      data[i] = (b0 + b1 + b2 + white * 0.06) * 0.18;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1400;

    const gain = ctx.createGain();
    gain.gain.value = this.currentVolume * volumeMultiplier;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();

    this.rainNode = gain;
  }

  public stopRain() {
    if (this.rainNode) {
      try {
        (this.rainNode as GainNode).gain.setTargetAtTime(0, this.getContext().currentTime, 0.2);
      } catch {}
      this.rainNode = null;
    }
  }

  // --- 3. Soundscape: Simmering Kettle / Bubbles ---
  public startKettle(volumeMultiplier = 0.3) {
    if (this.kettleNode) return;
    const ctx = this.getContext();
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const bubble = Math.sin(i * 0.08) * (Math.random() > 0.985 ? (Math.random() * 0.4) : 0.02);
      data[i] = bubble;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 550;
    filter.Q.value = 3;

    const gain = ctx.createGain();
    gain.gain.value = this.currentVolume * volumeMultiplier;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();

    this.kettleNode = gain;
  }

  public stopKettle() {
    if (this.kettleNode) {
      try {
        (this.kettleNode as GainNode).gain.setTargetAtTime(0, this.getContext().currentTime, 0.2);
      } catch {}
      this.kettleNode = null;
    }
  }

  // --- 4. Ghibli Music Box Lullaby (Pentatonic Celesta) ---
  public startMusicBox(volumeMultiplier = 0.3) {
    if (this.isMusicBoxPlaying) return;
    this.isMusicBoxPlaying = true;
    const ctx = this.getContext();

    // Pentatonic cozy frequencies (Ghibli / Joe Hisaishi inspired)
    // C5, D5, E5, G5, A5, C6, D6, E6
    const melodyFreqs = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50, 1174.66, 1318.51];
    const phrase = [0, 2, 4, 3, 2, 0, 1, 4, 3, 2, 4, 5, 4, 3, 2, 0];
    let noteIndex = 0;

    const playNote = () => {
      if (!this.isMusicBoxPlaying) return;
      const freq = melodyFreqs[phrase[noteIndex % phrase.length]];
      noteIndex++;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Sine wave with bell-like envelope
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(this.currentVolume * volumeMultiplier, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 1.3);

      const delay = (Math.random() * 0.3 + 0.85) * 1000;
      this.musicBoxTimer = window.setTimeout(playNote, delay);
    };

    playNote();
  }

  public stopMusicBox() {
    this.isMusicBoxPlaying = false;
    if (this.musicBoxTimer !== null) {
      clearTimeout(this.musicBoxTimer);
      this.musicBoxTimer = null;
    }
  }

  // --- 5. Pop / Sparkle Sound for Soot Sprite Interaction ---
  public playSparkle() {
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(1760, now + 0.12);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(this.currentVolume * 0.25, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
    } catch {}
  }
}

export const audioEngine = new AudioEngine();
