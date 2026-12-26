/**
 * Gentle Web Audio API music box & sound effects engine.
 * Works reliably without external audio files or broken links,
 * and starts only after explicit user interaction.
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.isMuted = false;
    this.isPlayingMusic = false;
    this.pausedByVideo = false;
    this.musicTimer = null;
    this.noteIndex = 0;

    // Gentle Happy Birthday music-box melody (frequencies in Hz)
    this.melody = [
      { freq: 392.0, dur: 0.35 }, // G4
      { freq: 392.0, dur: 0.25 }, // G4
      { freq: 440.0, dur: 0.55 }, // A4
      { freq: 392.0, dur: 0.55 }, // G4
      { freq: 523.25, dur: 0.55 }, // C5
      { freq: 493.88, dur: 0.95 }, // B4

      { freq: 392.0, dur: 0.35 }, // G4
      { freq: 392.0, dur: 0.25 }, // G4
      { freq: 440.0, dur: 0.55 }, // A4
      { freq: 392.0, dur: 0.55 }, // G4
      { freq: 587.33, dur: 0.55 }, // D5
      { freq: 523.25, dur: 0.95 }, // C5

      { freq: 392.0, dur: 0.35 }, // G4
      { freq: 392.0, dur: 0.25 }, // G4
      { freq: 783.99, dur: 0.55 }, // G5
      { freq: 659.25, dur: 0.55 }, // E5
      { freq: 523.25, dur: 0.55 }, // C5
      { freq: 493.88, dur: 0.55 }, // B4
      { freq: 440.0, dur: 0.95 }, // A4

      { freq: 698.46, dur: 0.35 }, // F5
      { freq: 698.46, dur: 0.25 }, // F5
      { freq: 659.25, dur: 0.55 }, // E5
      { freq: 523.25, dur: 0.55 }, // C5
      { freq: 587.33, dur: 0.55 }, // D5
      { freq: 523.25, dur: 1.1 }, // C5
    ];
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, duration = 0.25, type = 'sine', volume = 0.08, delay = 0) {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  playClick() {
    this.playTone(660, 0.09, 'sine', 0.06);
    this.playTone(880, 0.12, 'triangle', 0.04, 0.03);
  }

  playSparkle() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.35, 'triangle', 0.05, idx * 0.06);
    });
  }

  playLightSwitch() {
    this.playTone(320, 0.07, 'triangle', 0.08);
    this.playTone(587.33, 0.45, 'sine', 0.07, 0.08);
    this.playTone(880, 0.6, 'triangle', 0.06, 0.16);
  }

  playCelebration() {
    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    chord.forEach((freq, i) => {
      this.playTone(freq, 0.6, 'triangle', 0.06, i * 0.05);
    });
  }

  startMusic() {
    if (this.isPlayingMusic) return;
    this.ensureContext();
    this.isPlayingMusic = true;
    this.scheduleNextNote();
  }

  scheduleNextNote() {
    if (!this.isPlayingMusic) return;
    const note = this.melody[this.noteIndex % this.melody.length];
    if (!this.isMuted && !this.pausedByVideo) {
      this.playTone(note.freq, note.dur * 1.15, 'sine', 0.045);
      // Soft harmonic overtone for music-box feel
      this.playTone(note.freq * 2, note.dur * 0.6, 'triangle', 0.015);
    }
    this.noteIndex += 1;
    this.musicTimer = window.setTimeout(
      () => this.scheduleNextNote(),
      note.dur * 1000
    );
  }

  pauseForVideo() {
    this.pausedByVideo = true;
  }

  resumeAfterVideo() {
    this.pausedByVideo = false;
  }

  stopMusic() {
    this.isPlayingMusic = false;
    if (this.musicTimer) {
      clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (!this.isMuted && !this.isPlayingMusic) {
      this.startMusic();
    }
    return this.isMuted;
  }
}

export const soundEngine = new SoundEngine();
