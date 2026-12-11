import {getDoomsdayTickProfile} from './audioLogic';
import {getDoomThemeNote} from './doomLogic';

type AudioListener = () => void;

class DoomsdayAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private droneFilter: BiquadFilterNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private muted = true;
  private droneActive = false;
  private themeActive = false;
  private themeTimer: number | null = null;
  private themeStep = 0;
  private tickStep = 0;
  private listeners = new Set<AudioListener>();

  public subscribe(listener: AudioListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit() {
    this.listeners.forEach((fn) => fn());
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public isDroneActive(): boolean {
    return this.droneActive;
  }

  public isThemePlaying(): boolean {
    return this.themeActive;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext?: typeof AudioContext})
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.65;
      this.masterGain.connect(this.ctx.destination);
      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * 0.14);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.025));
    }
    return buffer;
  }

  public setMuted(nextMuted: boolean) {
    this.muted = nextMuted;
    const ctx = this.ensureContext();
    if (ctx && this.masterGain) {
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(nextMuted ? 0 : 0.65, now, 0.04);
    }
    if (!nextMuted && !this.droneActive) {
      this.startAmbientDrone();
    }
    this.emit();
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  public startAmbientDrone() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.droneActive) return;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 165;
    filter.Q.value = 2.8;

    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.085;

    const osc1 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.value = 46.25;

    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.value = 69.3;

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(droneGain);
    droneGain.connect(this.masterGain);

    osc1.start();
    osc2.start();

    this.droneOsc1 = osc1;
    this.droneOsc2 = osc2;
    this.droneFilter = filter;
    this.droneActive = true;
    this.emit();
  }

  public toggleDrone(): boolean {
    if (this.droneActive) {
      this.stopAmbientDrone();
    } else {
      if (this.muted) {
        this.setMuted(false);
      } else {
        this.startAmbientDrone();
      }
    }
    return this.droneActive;
  }

  public stopAmbientDrone() {
    if (this.droneOsc1) {
      try {
        this.droneOsc1.stop();
        this.droneOsc1.disconnect();
      } catch {
        // ignore stopped oscillator
      }
      this.droneOsc1 = null;
    }
    if (this.droneOsc2) {
      try {
        this.droneOsc2.stop();
        this.droneOsc2.disconnect();
      } catch {
        // ignore stopped oscillator
      }
      this.droneOsc2 = null;
    }
    if (this.droneFilter) {
      this.droneFilter.disconnect();
      this.droneFilter = null;
    }
    this.droneActive = false;
    this.emit();
  }

  public playHover() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(780, now + 0.045);

    gain.gain.setValueAtTime(0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  public playClick() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.065);

    gain.gain.setValueAtTime(0.085, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.075);
  }

  /**
   * Heavy, alternating mechanical Tick / Tock escapement synchronized to 1Hz Doomsday Clock
   */
  public playCountdownTick() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const profile = getDoomsdayTickProfile(this.tickStep);
    this.tickStep += 1;
    const now = ctx.currentTime;

    // 1. Metallic escapement snap via filtered impulse noise
    if (this.noiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(profile.transientHz, now);
      bandpass.Q.setValueAtTime(profile.resonanceQ, now);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.24, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

      noise.connect(bandpass);
      bandpass.connect(noiseGain);
      noiseGain.connect(this.masterGain);
      noise.start(now);
      noise.stop(now + 0.06);
    }

    // 2. Iron clockwork pendulum strike
    const bodyOsc = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    bodyOsc.type = 'triangle';
    bodyOsc.frequency.setValueAtTime(profile.bodyHz, now);
    bodyOsc.frequency.exponentialRampToValueAtTime(profile.bodyHz * 0.58, now + 0.11);

    bodyGain.gain.setValueAtTime(0.14, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);

    bodyOsc.connect(bodyGain);
    bodyGain.connect(this.masterGain);
    bodyOsc.start(now);
    bodyOsc.stop(now + 0.14);

    // 3. Cathedral sub-resonance tail
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(profile.subHz, now);
    subOsc.frequency.exponentialRampToValueAtTime(34, now + 0.24);

    subGain.gain.setValueAtTime(0.11, now);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

    subOsc.connect(subGain);
    subGain.connect(this.masterGain);
    subOsc.start(now);
    subOsc.stop(now + 0.26);
  }

  public playLightningThunder() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;

    // Sharp electric arc snap
    if (this.noiseBuffer) {
      const crack = ctx.createBufferSource();
      crack.buffer = this.noiseBuffer;

      const hp = ctx.createBiquadFilter();
      hp.type = 'bandpass';
      hp.frequency.setValueAtTime(1750, now);
      hp.Q.setValueAtTime(2.5, now);

      const crackGain = ctx.createGain();
      crackGain.gain.setValueAtTime(0.32, now);
      crackGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

      crack.connect(hp);
      hp.connect(crackGain);
      crackGain.connect(this.masterGain);
      crack.start(now);
      crack.stop(now + 0.15);
    }

    // Deep rolling cathedral thunder rumble
    const thunder = ctx.createOscillator();
    const thunderFilter = ctx.createBiquadFilter();
    const thunderGain = ctx.createGain();
    thunder.type = 'sawtooth';
    thunder.frequency.setValueAtTime(76, now);
    thunder.frequency.exponentialRampToValueAtTime(31, now + 1.15);

    thunderFilter.type = 'lowpass';
    thunderFilter.frequency.setValueAtTime(210, now);
    thunderFilter.frequency.exponentialRampToValueAtTime(55, now + 1.15);

    thunderGain.gain.setValueAtTime(0.22, now);
    thunderGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

    thunder.connect(thunderFilter);
    thunderFilter.connect(thunderGain);
    thunderGain.connect(this.masterGain);
    thunder.start(now);
    thunder.stop(now + 1.25);
  }

  private scheduleNextThemeNote() {
    if (!this.themeActive) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const note = getDoomThemeNote(this.themeStep);
    this.themeStep += 1;
    const now = ctx.currentTime;
    const dur = note.durationSec;

    // 1. Menacing Latverian Brass Lead (detuned sawtooth pair + sweeping lowpass)
    const leadFilter = ctx.createBiquadFilter();
    leadFilter.type = 'lowpass';
    leadFilter.frequency.setValueAtTime(note.accent ? 420 : 280, now);
    leadFilter.frequency.exponentialRampToValueAtTime(note.accent ? 1180 : 640, now + 0.12);
    leadFilter.frequency.exponentialRampToValueAtTime(320, now + dur);
    leadFilter.Q.value = 3.2;

    const leadGain = ctx.createGain();
    leadGain.gain.setValueAtTime(0.001, now);
    leadGain.gain.linearRampToValueAtTime(note.accent ? 0.12 : 0.08, now + 0.05);
    leadGain.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.96);

    const oscA = ctx.createOscillator();
    oscA.type = 'sawtooth';
    oscA.frequency.setValueAtTime(note.leadHz, now);

    const oscB = ctx.createOscillator();
    oscB.type = 'sawtooth';
    oscB.frequency.setValueAtTime(note.leadHz * 1.006, now);

    oscA.connect(leadFilter);
    oscB.connect(leadFilter);
    leadFilter.connect(leadGain);
    leadGain.connect(this.masterGain);

    oscA.start(now);
    oscB.start(now);
    oscA.stop(now + dur);
    oscB.stop(now + dur);

    // 2. Cathedral Organ Bass & Fifth Pedal
    const bassFilter = ctx.createBiquadFilter();
    bassFilter.type = 'lowpass';
    bassFilter.frequency.value = 220;

    const bassGain = ctx.createGain();
    bassGain.gain.setValueAtTime(0.001, now);
    bassGain.gain.linearRampToValueAtTime(0.14, now + 0.04);
    bassGain.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.98);

    const bassOsc = ctx.createOscillator();
    bassOsc.type = 'triangle';
    bassOsc.frequency.setValueAtTime(note.bassHz, now);

    const fifthOsc = ctx.createOscillator();
    fifthOsc.type = 'sawtooth';
    fifthOsc.frequency.setValueAtTime(note.bassHz * 1.5, now);

    bassOsc.connect(bassFilter);
    fifthOsc.connect(bassFilter);
    bassFilter.connect(bassGain);
    bassGain.connect(this.masterGain);

    bassOsc.start(now);
    fifthOsc.start(now);
    bassOsc.stop(now + dur);
    fifthOsc.stop(now + dur);

    this.themeTimer = window.setTimeout(() => {
      this.scheduleNextThemeNote();
    }, Math.max(180, Math.floor(dur * 920)));
  }

  public startDoomTheme() {
    if (this.muted) {
      this.setMuted(false);
    }
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.themeActive) return;

    this.themeActive = true;
    this.themeStep = 0;
    this.scheduleNextThemeNote();
    this.emit();
  }

  public stopDoomTheme() {
    this.themeActive = false;
    if (this.themeTimer !== null) {
      window.clearTimeout(this.themeTimer);
      this.themeTimer = null;
    }
    this.emit();
  }

  public toggleDoomTheme(): boolean {
    if (this.themeActive) {
      this.stopDoomTheme();
    } else {
      this.startDoomTheme();
    }
    return this.themeActive;
  }
}

export const audioEngine = new DoomsdayAudioEngine();
