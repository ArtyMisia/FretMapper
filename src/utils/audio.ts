// Web Audio API Synthesizer for stringed instruments (Guitar, Bass, Ukulele)

class SoundEngine {
  private ctx: AudioContext | null = null;

  private getContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public playTone(frequency: number, instrumentId: string, duration: number = 1.5) {
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;

      // Master gain for this note
      const masterGain = ctx.createGain();
      masterGain.connect(ctx.destination);

      if (instrumentId === 'bass') {
        // Bass tone: Rich low harmonics, warm sub-bass + pluck transient
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();

        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(frequency, now);

        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(frequency * 2, now); // Octave overtone

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(frequency * 4, now);
        filter.frequency.exponentialRampToValueAtTime(frequency * 1.5, now + 0.3);

        masterGain.gain.setValueAtTime(0.001, now);
        masterGain.gain.linearRampToValueAtTime(0.7, now + 0.02);
        masterGain.gain.exponentialRampToValueAtTime(0.001, now + duration * 1.8);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(masterGain);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + duration * 1.8);
        osc2.stop(now + duration * 1.8);

      } else if (instrumentId === 'ukulele') {
        // Ukulele tone: Brighter nylon string pluck, warm bell-like attack
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(frequency, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(frequency * 6, now);
        filter.frequency.exponentialRampToValueAtTime(frequency * 2, now + 0.4);

        masterGain.gain.setValueAtTime(0.001, now);
        masterGain.gain.linearRampToValueAtTime(0.5, now + 0.015);
        masterGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        osc.connect(filter);
        filter.connect(masterGain);

        osc.start(now);
        osc.stop(now + duration);

      } else {
        // Guitar tone: Steel string acoustic/electric hybrid timbre
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();

        osc1.type = 'sawtooth';
        osc1.frequency.setValueAtTime(frequency, now);

        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(frequency, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(frequency * 5, now);
        filter.frequency.exponentialRampToValueAtTime(frequency * 1.8, now + 0.35);

        masterGain.gain.setValueAtTime(0.001, now);
        masterGain.gain.linearRampToValueAtTime(0.4, now + 0.01);
        masterGain.gain.exponentialRampToValueAtTime(0.001, now + duration * 1.2);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(masterGain);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + duration * 1.2);
        osc2.stop(now + duration * 1.2);
      }
    } catch (e) {
      console.error('Audio playback error:', e);
    }
  }
}

export const soundEngine = new SoundEngine();
