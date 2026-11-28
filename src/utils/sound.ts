type SoundEffect = 'click' | 'gain' | 'warning' | 'automode' | 'complete';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    try {
      audioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  durationSec: number,
  startOffset: number,
  gainPeak: number,
  type: OscillatorType = 'sine'
): void {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
  gain.gain.setValueAtTime(0.0001, ctx.currentTime + startOffset);
  gain.gain.exponentialRampToValueAtTime(gainPeak, ctx.currentTime + startOffset + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + startOffset + durationSec);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + startOffset);
  osc.stop(ctx.currentTime + startOffset + durationSec + 0.02);
}

/**
 * Restrained Dieter-Rams-style tactile laboratory audio feedback.
 * Gracefully no-ops when muted or when AudioContext is unavailable.
 */
export function playUiSound(effect: SoundEffect, muted: boolean): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    void ctx.resume().catch(() => {});
  }

  try {
    switch (effect) {
      case 'click':
        playTone(ctx, 520, 0.045, 0, 0.035, 'triangle');
        break;
      case 'gain':
        playTone(ctx, 440, 0.09, 0, 0.04, 'sine');
        playTone(ctx, 587.33, 0.12, 0.06, 0.04, 'sine');
        break;
      case 'warning':
        playTone(ctx, 310, 0.12, 0, 0.045, 'triangle');
        playTone(ctx, 260, 0.14, 0.09, 0.04, 'triangle');
        break;
      case 'automode':
        playTone(ctx, 293.66, 0.14, 0, 0.06, 'sawtooth');
        playTone(ctx, 220, 0.24, 0.11, 0.055, 'sawtooth');
        break;
      case 'complete':
        playTone(ctx, 392, 0.11, 0, 0.04, 'sine');
        playTone(ctx, 493.88, 0.11, 0.08, 0.04, 'sine');
        playTone(ctx, 587.33, 0.18, 0.16, 0.045, 'sine');
        break;
    }
  } catch {
    // Never fail gameplay on audio errors
  }
}
