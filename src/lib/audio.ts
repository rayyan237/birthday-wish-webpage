// Lightweight synthesized Web Audio API sound effects & soft music-box melody

class BirthdayAudio {
  private ctx: AudioContext | null = null;
  private isMuted = false;
  private musicTimer: number | null = null;
  private isMusicPlaying = false;
  private noteIndex = 0;

  // Gentle "Happy Birthday" melody in F major (Hz, duration in beats)
  private readonly melody: Array<[number, number]> = [
    [349.23, 0.75], [349.23, 0.25], [392.0, 1.0], [349.23, 1.0], [466.16, 1.0], [440.0, 2.0],
    [349.23, 0.75], [349.23, 0.25], [392.0, 1.0], [349.23, 1.0], [523.25, 1.0], [466.16, 2.0],
    [349.23, 0.75], [349.23, 0.25], [698.46, 1.0], [587.33, 1.0], [466.16, 1.0], [440.0, 1.0], [392.0, 1.8],
    [622.25, 0.75], [622.25, 0.25], [587.33, 1.0], [466.16, 1.0], [523.25, 1.0], [466.16, 2.4],
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public getMuted() {
    return this.isMuted;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (muted) {
      this.stopMusic();
    }
  }

  public toggleMusic(): boolean {
    if (this.isMusicPlaying) {
      this.stopMusic();
      return false;
    }
    this.isMuted = false;
    this.startMusic();
    return true;
  }

  public startMusic() {
    if (this.isMuted || this.isMusicPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.isMusicPlaying = true;
    const playNext = () => {
      if (!this.isMusicPlaying || this.isMuted || !this.ctx) return;
      const [freq, beats] = this.melody[this.noteIndex];
      const dur = beats * 0.46;

      this.playMusicBoxNote(freq, dur);

      this.noteIndex = (this.noteIndex + 1) % this.melody.length;
      this.musicTimer = window.setTimeout(playNext, dur * 1000);
    };
    playNext();
  }

  public stopMusic() {
    this.isMusicPlaying = false;
    if (this.musicTimer !== null) {
      window.clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }

  private playMusicBoxNote(freq: number, duration: number) {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(duration * 1.4, 0.55));

    const gain2 = ctx.createGain();
    gain2.gain.setValueAtTime(0.015, now);

    osc.connect(gain);
    osc2.connect(gain2);
    gain2.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + Math.max(duration * 1.5, 0.6));
    osc2.stop(now + Math.max(duration * 1.5, 0.6));
  }

  public playPop() {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.11);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  public playChime() {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.0001, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.07, now + i * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 0.6);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.65);
    });
  }

  public playClick() {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(480, now + 0.05);

    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  }
}

export const birthdayAudio = new BirthdayAudio();
