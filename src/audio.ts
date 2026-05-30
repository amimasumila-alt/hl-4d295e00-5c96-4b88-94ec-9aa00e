// Procedural invasive sound design: infrasound rumble, detuned binaural drone,
// and intermittent harsh-noise bursts. Drives the shader's audio energy.
export class NightmareAudio {
  ctx: AudioContext | null = null;
  master: GainNode | null = null;
  analyser: AnalyserNode | null = null;
  data: Uint8Array | null = null;
  running = false;
  energy = 0;

  start() {
    if (this.running) return;
    const Ctx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new Ctx();
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0.0;
    this.master.connect(ctx.destination);

    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 64;
    this.data = new Uint8Array(this.analyser.frequencyBinCount);
    this.master.connect(this.analyser);

    // --- infrasound rumble ---
    const sub = ctx.createOscillator();
    sub.type = "sine";
    sub.frequency.value = 32;
    const subGain = ctx.createGain();
    subGain.gain.value = 0.55;
    sub.connect(subGain).connect(this.master);
    sub.start();

    // slow LFO on the sub for "breathing"
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.12;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 8;
    lfo.connect(lfoGain).connect(sub.frequency);
    lfo.start();

    // --- detuned binaural drone (two close frequencies) ---
    const droneFreqs = [110, 110.7, 164.8, 220.3];
    droneFreqs.forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = i % 2 === 0 ? "sawtooth" : "triangle";
      o.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = 0.06;
      const filt = ctx.createBiquadFilter();
      filt.type = "lowpass";
      filt.frequency.value = 600;
      const pan = ctx.createStereoPanner();
      pan.pan.value = i % 2 === 0 ? -0.9 : 0.9;
      o.connect(g).connect(filt).connect(pan).connect(this.master!);
      o.start();
    });

    // --- harsh noise bed (very quiet, modulated) ---
    const bufferSize = 2 * ctx.sampleRate;
    const noiseBuf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const out = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) out[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuf;
    noise.loop = true;
    const noiseFilt = ctx.createBiquadFilter();
    noiseFilt.type = "bandpass";
    noiseFilt.frequency.value = 1800;
    noiseFilt.Q.value = 0.7;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.02;
    noise.connect(noiseFilt).connect(noiseGain).connect(this.master);
    noise.start();

    // sweep the noise filter slowly
    const sweep = ctx.createOscillator();
    sweep.frequency.value = 0.05;
    const sweepGain = ctx.createGain();
    sweepGain.gain.value = 1500;
    sweep.connect(sweepGain).connect(noiseFilt.frequency);
    sweep.start();

    // fade in
    this.master.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 4);

    this.running = true;
    this.loop();
  }

  // a stab of harsh noise / dissonance on demand (used for fourth-wall + clicks)
  stab() {
    if (!this.ctx || !this.master) return;
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = "square";
    o.frequency.value = 50 + Math.random() * 400;
    const g = ctx.createGain();
    g.gain.value = 0.0;
    g.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.005);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
    const filt = ctx.createBiquadFilter();
    filt.type = "highpass";
    filt.frequency.value = 200;
    o.connect(filt).connect(g).connect(this.master);
    o.start();
    o.stop(ctx.currentTime + 0.45);
  }

  loop = () => {
    if (!this.analyser || !this.data) return;
    this.analyser.getByteFrequencyData(this.data as Uint8Array<ArrayBuffer>);
    let sum = 0;
    for (let i = 0; i < this.data.length; i++) sum += this.data[i];
    const avg = sum / this.data.length / 255;
    this.energy += (avg - this.energy) * 0.1;
    requestAnimationFrame(this.loop);
  };

  toggleMute(mute: boolean) {
    if (!this.master || !this.ctx) return;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.linearRampToValueAtTime(
      mute ? 0 : 0.5,
      this.ctx.currentTime + 0.6,
    );
  }
}
