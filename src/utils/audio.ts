// Web Audio API Synthesizer for UI micro-interactions, celebrations & procedural ambient study music

export type AmbientTrackId = 'lofi' | 'binaural' | 'rain' | 'ocean' | 'cafe' | 'forest';

export interface AmbientTrack {
  id: AmbientTrackId;
  name: string;
  icon: string;
  description: string;
}

export const AMBIENT_TRACKS: AmbientTrack[] = [
  { id: 'lofi', name: 'Lofi Study Chill', icon: 'Headphones', description: 'Soft melodic synth chords & warm study beat' },
  { id: 'binaural', name: '432Hz Alpha Waves', icon: 'Zap', description: 'Binaural beats for deep cognitive focus & memory' },
  { id: 'rain', name: 'Gentle Rain & Thunder', icon: 'CloudRain', description: 'Soothing pink-noise rain & subtle atmospheric rumble' },
  { id: 'ocean', name: 'Ocean Waves & Breeze', icon: 'Waves', description: 'Rhythmic ocean swell sounds' },
  { id: 'cafe', name: 'Coffee Shop Ambience', icon: 'Coffee', description: 'Warm ambient texture for steady work flow' },
  { id: 'forest', name: 'Forest Birds & Stream', icon: 'Trees', description: 'Calming nature atmosphere' },
];

class SoundEffects {
  private ctx: AudioContext | null = null;
  private enabled: boolean = true;

  // Ambient Music State
  private currentTrack: AmbientTrackId = 'lofi';
  private isPlayingMusic: boolean = false;
  private musicVolume: number = 0.3;
  private ambientNodes: { oscs: OscillatorNode[]; gains: GainNode[]; noise?: AudioBufferSourceNode; intervalId?: any } = {
    oscs: [],
    gains: [],
  };

  constructor() {
    // AudioContext will be lazy initialized on user gesture
  }

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  public getIsPlayingMusic(): boolean {
    return this.isPlayingMusic;
  }

  public getCurrentTrack(): AmbientTrackId {
    return this.currentTrack;
  }

  public getMusicVolume(): number {
    return this.musicVolume;
  }

  public setMusicVolume(vol: number) {
    this.musicVolume = Math.max(0, Math.min(1, vol));
    if (this.isPlayingMusic) {
      this.ambientNodes.gains.forEach((g) => {
        if (this.ctx) g.gain.setValueAtTime(this.musicVolume * 0.2, this.ctx.currentTime);
      });
    }
  }

  public toggleMusic(trackId?: AmbientTrackId) {
    if (trackId && trackId !== this.currentTrack) {
      this.stopMusic();
      this.currentTrack = trackId;
      this.startMusic();
      return true;
    }

    if (this.isPlayingMusic) {
      this.stopMusic();
      return false;
    } else {
      this.startMusic();
      return true;
    }
  }

  public startMusic(trackId?: AmbientTrackId) {
    if (trackId) this.currentTrack = trackId;
    this.stopMusic();
    this.initCtx();
    if (!this.ctx) return;

    this.isPlayingMusic = true;
    const now = this.ctx.currentTime;

    if (this.currentTrack === 'lofi') {
      // Procedural Lofi Chords
      const chords = [
        [261.63, 329.63, 392.00, 493.88], // Cmaj7
        [220.00, 261.63, 329.63, 392.00], // Am7
        [174.61, 220.00, 261.63, 329.63], // Fmaj7
        [196.00, 246.94, 293.66, 349.23], // G7
      ];
      let step = 0;

      const playChordStep = () => {
        if (!this.isPlayingMusic || !this.ctx) return;
        const currentChord = chords[step % chords.length];
        step++;

        currentChord.forEach((freq) => {
          if (!this.ctx) return;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

          const vol = this.musicVolume * 0.08;
          gain.gain.setValueAtTime(0, this.ctx.currentTime);
          gain.gain.linearRampToValueAtTime(vol, this.ctx.currentTime + 0.3);
          gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 3.8);

          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start();
          osc.stop(this.ctx.currentTime + 4);

          this.ambientNodes.oscs.push(osc);
          this.ambientNodes.gains.push(gain);
        });
      };

      playChordStep();
      const interval = setInterval(playChordStep, 4000);
      this.ambientNodes.intervalId = interval;

    } else if (this.currentTrack === 'binaural') {
      // 432Hz Binaural Beats (432Hz left, 440Hz right = 8Hz Alpha beat)
      const oscL = this.ctx.createOscillator();
      const oscR = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      oscL.type = 'sine';
      oscR.type = 'sine';
      oscL.frequency.setValueAtTime(432, now);
      oscR.frequency.setValueAtTime(440, now);

      gain.gain.setValueAtTime(this.musicVolume * 0.15, now);

      oscL.connect(gain);
      oscR.connect(gain);
      gain.connect(this.ctx.destination);

      oscL.start(now);
      oscR.start(now);

      this.ambientNodes.oscs.push(oscL, oscR);
      this.ambientNodes.gains.push(gain);

    } else if (this.currentTrack === 'rain' || this.currentTrack === 'ocean' || this.currentTrack === 'cafe' || this.currentTrack === 'forest') {
      // Procedural Noise Generator for Rain/Ocean/Cafe/Forest
      const bufferSize = this.ctx.sampleRate * 2;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);

      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = this.currentTrack === 'ocean' ? 'bandpass' : 'lowpass';
      filter.frequency.setValueAtTime(this.currentTrack === 'ocean' ? 300 : 800, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(this.musicVolume * 0.12, now);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      whiteNoise.start(now);
      this.ambientNodes.noise = whiteNoise;
      this.ambientNodes.gains.push(gain);
    }
  }

  public stopMusic() {
    this.isPlayingMusic = false;
    if (this.ambientNodes.intervalId) {
      clearInterval(this.ambientNodes.intervalId);
      this.ambientNodes.intervalId = undefined;
    }
    this.ambientNodes.oscs.forEach((osc) => {
      try { osc.stop(); osc.disconnect(); } catch (e) {}
    });
    this.ambientNodes.gains.forEach((g) => {
      try { g.disconnect(); } catch (e) {}
    });
    if (this.ambientNodes.noise) {
      try { this.ambientNodes.noise.stop(); this.ambientNodes.noise.disconnect(); } catch (e) {}
      this.ambientNodes.noise = undefined;
    }
    this.ambientNodes.oscs = [];
    this.ambientNodes.gains = [];
  }

  public playChime() {
    this.playCompleteChime();
  }

  public playPop() {
    if (!this.enabled) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.exponentialRampToValueAtTime(900, now + 0.05);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.05);
    } catch (e) {
      // Ignore audio errors
    }
  }

  public playCompleteChime() {
    if (!this.enabled) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.08); // E5
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.16); // G5
      osc.frequency.exponentialRampToValueAtTime(1046.50, now + 0.28); // C6

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.45);
    } catch (e) {
      // Ignore audio errors
    }
  }

  public playSuccessFanfare() {
    if (!this.enabled) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
      const now = this.ctx.currentTime;

      notes.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0.12, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.3);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.3);
      });
    } catch (e) {
      // Ignore audio errors
    }
  }

  public playTimerBeep() {
    if (!this.enabled) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now); // A5

      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.15);
    } catch (e) {
      // Ignore audio errors
    }
  }

  public playClick() {
    if (!this.enabled) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.exponentialRampToValueAtTime(150, now + 0.03);

      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.03);
    } catch (e) {
      // Ignore audio errors
    }
  }
}

export const soundFX = new SoundEffects();

