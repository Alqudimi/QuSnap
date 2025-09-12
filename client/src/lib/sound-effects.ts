// Modern sound effects utility using Web Audio API
class SoundEffects {
  private audioContext: AudioContext | null = null;

  constructor() {
    // Initialize audio context on first user interaction
    this.initAudioContext();
  }

  private initAudioContext() {
    if (typeof window !== 'undefined' && 'AudioContext' in window) {
      // Will be initialized on first user interaction due to browser policies
      document.addEventListener('click', () => {
        if (!this.audioContext) {
          this.audioContext = new AudioContext();
        }
      }, { once: true });
    }
  }

  private createTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume = 0.1) {
    if (!this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);

    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + duration);
  }

  // Success sound - ascending chord
  playSuccess() {
    if (!this.audioContext) return;
    
    const frequencies = [523.25, 659.25, 783.99]; // C, E, G
    frequencies.forEach((freq, index) => {
      setTimeout(() => {
        this.createTone(freq, 0.3, 'triangle', 0.05);
      }, index * 100);
    });
  }

  // Upload sound - quick positive beep
  playUpload() {
    if (!this.audioContext) return;
    this.createTone(880, 0.1, 'square', 0.03);
  }

  // Button click - subtle pop
  playClick() {
    if (!this.audioContext) return;
    this.createTone(1000, 0.05, 'sine', 0.02);
  }

  // Theme change - magical sound
  playThemeChange() {
    if (!this.audioContext) return;
    this.createTone(440, 0.15, 'triangle', 0.04);
    setTimeout(() => {
      this.createTone(554.37, 0.15, 'triangle', 0.04);
    }, 80);
  }

  // Error sound - descending tone
  playError() {
    if (!this.audioContext) return;
    this.createTone(300, 0.2, 'sawtooth', 0.03);
    setTimeout(() => {
      this.createTone(250, 0.2, 'sawtooth', 0.03);
    }, 100);
  }

  // Export sound - completion fanfare
  playExport() {
    if (!this.audioContext) return;
    const melody = [523.25, 659.25, 783.99, 1046.5]; // C, E, G, C
    melody.forEach((freq, index) => {
      setTimeout(() => {
        this.createTone(freq, 0.2, 'triangle', 0.04);
      }, index * 80);
    });
  }
}

export const soundEffects = new SoundEffects();

// Utility functions for easy use
export const playSound = {
  success: () => soundEffects.playSuccess(),
  upload: () => soundEffects.playUpload(),
  click: () => soundEffects.playClick(),
  themeChange: () => soundEffects.playThemeChange(),
  error: () => soundEffects.playError(),
  export: () => soundEffects.playExport(),
};