import type { MusicTrack } from '../../types/celebration';

const PRESET_MELODIES: Record<MusicTrack['synthPreset'], number[]> = {
  birthday: [261.63, 261.63, 293.66, 261.63, 349.23, 329.63, 261.63, 261.63, 293.66, 261.63, 392.0, 349.23],
  piano: [261.63, 329.63, 392.0, 523.25, 493.88, 392.0, 329.63, 293.66],
  romance: [293.66, 369.99, 440.0, 587.33, 523.25, 440.0, 369.99, 329.63],
  party: [329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63, 523.25],
  fireworks: [261.63, 392.0, 523.25, 659.25, 587.33, 523.25, 392.0, 523.25],
  friendship: [293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66, 246.94],
};

class CelebrationAudioEngine {
  private ctx: AudioContext | null = null;
  private gainNode: GainNode | null = null;
  private timer: number | null = null;
  private isPlaying = false;
  private step = 0;

  start(preset: MusicTrack['synthPreset'] = 'birthday', volume = 0.45, loop = true, fadeIn = true) {
    this.stop();
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.gainNode = this.ctx.createGain();
    const targetVol = Math.max(0.01, Math.min(1, volume)) * 0.22;

    if (fadeIn) {
      this.gainNode.gain.setValueAtTime(0.001, this.ctx.currentTime);
      this.gainNode.gain.exponentialRampToValueAtTime(targetVol, this.ctx.currentTime + 1.2);
    } else {
      this.gainNode.gain.setValueAtTime(targetVol, this.ctx.currentTime);
    }
    this.gainNode.connect(this.ctx.destination);

    const notes = PRESET_MELODIES[preset] ?? PRESET_MELODIES.birthday;
    this.isPlaying = true;
    this.step = 0;

    const playNext = () => {
      if (!this.isPlaying || !this.ctx || !this.gainNode) return;
      if (!loop && this.step >= notes.length) {
        this.stop();
        return;
      }
      const freq = notes[this.step % notes.length];
      this.step += 1;

      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      osc.type = preset === 'party' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      noteGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      noteGain.gain.exponentialRampToValueAtTime(0.6, this.ctx.currentTime + 0.04);
      noteGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.55);

      osc.connect(noteGain);
      noteGain.connect(this.gainNode);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.58);
    };

    playNext();
    const intervalMs = preset === 'party' ? 380 : preset === 'piano' ? 680 : 520;
    this.timer = window.setInterval(playNext, intervalMs);
  }

  setVolume(volume: number) {
    if (this.gainNode && this.ctx) {
      const targetVol = Math.max(0, Math.min(1, volume)) * 0.22;
      this.gainNode.gain.setTargetAtTime(targetVol, this.ctx.currentTime, 0.1);
    }
  }

  stop() {
    this.isPlaying = false;
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
      this.gainNode = null;
    }
  }
}

export const audioEngine = new CelebrationAudioEngine();
