type SoundEffect =
  | 'click'
  | 'incoming'
  | 'gain'
  | 'misaligned_gain'
  | 'streak'
  | 'danger_pulse'
  | 'warning'
  | 'automode'
  | 'complete';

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
 * Crisp command-center telemetry audio feedback.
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
        playTone(ctx, 560, 0.04, 0, 0.032, 'triangle');
        break;
      case 'incoming':
        playTone(ctx, 740, 0.045, 0, 0.025, 'sine');
        playTone(ctx, 980, 0.055, 0.055, 0.022, 'sine');
        break;
      case 'gain':
        playTone(ctx, 480, 0.08, 0, 0.038, 'sine');
        playTone(ctx, 660, 0.11, 0.055, 0.038, 'sine');
        break;
      case 'misaligned_gain':
        playTone(ctx, 440, 0.08, 0, 0.036, 'triangle');
        playTone(ctx, 587.33, 0.12, 0.055, 0.038, 'sine');
        break;
      case 'streak':
        playTone(ctx, 523.25, 0.07, 0, 0.036, 'sine');
        playTone(ctx, 659.25, 0.08, 0.05, 0.038, 'sine');
        playTone(ctx, 783.99, 0.12, 0.1, 0.042, 'sine');
        break;
      case 'danger_pulse':
        playTone(ctx, 220, 0.07, 0, 0.038, 'triangle');
        playTone(ctx, 220, 0.09, 0.11, 0.032, 'triangle');
        break;
      case 'warning':
        playTone(ctx, 310, 0.11, 0, 0.045, 'triangle');
        playTone(ctx, 250, 0.13, 0.085, 0.04, 'triangle');
        break;
      case 'automode':
        playTone(ctx, 293.66, 0.14, 0, 0.06, 'sawtooth');
        playTone(ctx, 210, 0.24, 0.11, 0.055, 'sawtooth');
        break;
      case 'complete':
        playTone(ctx, 440, 0.1, 0, 0.038, 'sine');
        playTone(ctx, 554.37, 0.1, 0.075, 0.038, 'sine');
        playTone(ctx, 659.25, 0.18, 0.15, 0.045, 'sine');
        break;
    }
  } catch {
    // Never fail gameplay on audio errors
  }
}
