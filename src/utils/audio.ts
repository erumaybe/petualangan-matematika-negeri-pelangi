export type SpeechAvailability = 'bundled-id' | 'browser-id' | 'fallback-tones';

let audioCtx: AudioContext | null = null;
let activeVoicePlayer: HTMLAudioElement | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

function playTone(freq: number, startOffset: number, duration: number, gainPeak: number): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSoftTapSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0, 0.09, 0.08);
}

export function playSuccessChime(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0, 0.16, 0.11);
  playTone(659.25, 0.1, 0.18, 0.11);
  playTone(783.99, 0.2, 0.28, 0.12);
}

export function playGentleRetrySound(enabled: boolean): void {
  if (!enabled) return;
  // Soft descending interval avoids harsh buzzer sounds for young children.
  playTone(392.0, 0, 0.16, 0.07);
  playTone(349.23, 0.12, 0.22, 0.06);
}

export function playLevelCompleteFanfare(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0, 0.15, 0.11);
  playTone(659.25, 0.12, 0.15, 0.11);
  playTone(783.99, 0.24, 0.18, 0.12);
  playTone(1046.5, 0.38, 0.36, 0.13);
}

export function getSpeechAvailability(): SpeechAvailability {
  return 'bundled-id';
}

export function stopNarration(): void {
  if (activeVoicePlayer) {
    activeVoicePlayer.pause();
    activeVoicePlayer.currentTime = 0;
    activeVoicePlayer = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function playVoiceClip(clipKey: string, fallbackText: string, enabled: boolean): void {
  if (!enabled || typeof window === 'undefined') return;

  stopNarration();

  const audio = new Audio(`./audio/${clipKey}.mp3`);
  activeVoicePlayer = audio;

  audio.play().catch(() => {
    // Only fall back to speechSynthesis when a native Indonesian voice exists; never speak Indonesian with a foreign accent.
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
    if (!idVoice) return;

    const utterance = new SpeechSynthesisUtterance(fallbackText);
    utterance.lang = 'id-ID';
    utterance.voice = idVoice;
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  });
}
