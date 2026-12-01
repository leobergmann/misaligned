import { useCallback, useEffect, useRef, useState } from 'react';

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  getCurrentTime: () => number;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTPlayerOptions {
  events?: {
    onReady?: (event: { target: YTPlayerInstance }) => void;
    onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
  };
}

interface YTNamespace {
  Player: new (element: HTMLIFrameElement, options: YTPlayerOptions) => YTPlayerInstance;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeApi(): Promise<YTNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('No window'));
  }
  if (window.YT && window.YT.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }
  ytApiPromise = new Promise<YTNamespace>((resolve) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevCallback?.();
      if (window.YT) {
        resolve(window.YT);
      }
    };
    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    }
  });
  return ytApiPromise;
}

export interface YudkowskyClipProps {
  videoId: string;
  startSec: number;
  endSec: number;
  cropVariant: 'dwarkesh' | 'miri';
  quoteCaption: string;
  playLabel: string;
  replayLabel: string;
}

export function YudkowskyClip({
  videoId,
  startSec,
  endSec,
  cropVariant,
  quoteCaption,
  playLabel,
  replayLabel,
}: YudkowskyClipProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const pollRef = useRef<number | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);
  const readyFallbackRef = useRef<number | null>(null);
  const [phase, setPhase] = useState<'loading' | 'ready' | 'playing' | 'ended'>('loading');

  const durationSec = Math.max(0.8, endSec - startSec);

  const clearTimers = useCallback(() => {
    if (pollRef.current !== null) {
      window.clearInterval(pollRef.current);
      pollRef.current = null;
    }
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (readyFallbackRef.current !== null) {
      window.clearTimeout(readyFallbackRef.current);
      readyFallbackRef.current = null;
    }
  }, []);

  const stopAtClipEnd = useCallback(
    (player?: YTPlayerInstance | null) => {
      clearTimers();
      setPhase('ended');
      const target = player ?? playerRef.current;
      if (target) {
        try {
          target.pauseVideo();
          target.seekTo(startSec, true);
        } catch {
          // Ignore cross-origin teardown race
        }
      }
    },
    [clearTimers, startSec],
  );

  const startClipMonitor = useCallback(
    (player: YTPlayerInstance) => {
      clearTimers();
      pollRef.current = window.setInterval(() => {
        try {
          const now = player.getCurrentTime();
          if (now >= endSec) {
            stopAtClipEnd(player);
          }
        } catch {
          // Ignore transient player read errors
        }
      }, 40);

      fallbackTimerRef.current = window.setTimeout(
        () => stopAtClipEnd(player),
        Math.round((durationSec + 1.8) * 1000),
      );
    },
    [clearTimers, durationSec, endSec, stopAtClipEnd],
  );

  useEffect(() => {
    const host = mountRef.current;
    if (!host) return;
    let cancelled = false;

    const originParam = `&origin=${encodeURIComponent(window.location.origin)}`;
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube.com/embed/${videoId}?enablejsapi=1&autoplay=1&controls=0&disablekb=1&fs=0&iv_load_policy=3&modestbranding=1&playsinline=1&rel=0&start=${Math.floor(startSec)}${originParam}`;
    iframe.title = quoteCaption;
    iframe.allow = 'autoplay; encrypted-media';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.tabIndex = -1;
    iframe.className = 'ey-clip-iframe';
    host.innerHTML = '';
    host.appendChild(iframe);

    readyFallbackRef.current = window.setTimeout(() => {
      if (!cancelled) {
        setPhase((prev) => (prev === 'loading' ? 'ready' : prev));
      }
    }, 1400);

    loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled) return;
        const player = new YT.Player(iframe, {
          events: {
            onReady: (ev) => {
              if (cancelled) return;
              playerRef.current = ev.target;
              try {
                ev.target.unMute();
                ev.target.setVolume(100);
                if (ev.target.getPlayerState() === 1) {
                  setPhase('playing');
                  startClipMonitor(ev.target);
                } else {
                  ev.target.seekTo(startSec, true);
                  ev.target.playVideo();
                }
              } catch {
                setPhase((prev) => (prev === 'loading' ? 'ready' : prev));
              }
            },
            onStateChange: (ev) => {
              if (cancelled) return;
              // 1 === YT.PlayerState.PLAYING
              if (ev.data === 1) {
                setPhase('playing');
                startClipMonitor(ev.target);
              }
            },
          },
        });
        playerRef.current = player;
      })
      .catch(() => {
        if (!cancelled) setPhase('ready');
      });

    return () => {
      cancelled = true;
      clearTimers();
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore destroy race
        }
        playerRef.current = null;
      }
      host.innerHTML = '';
    };
  }, [clearTimers, quoteCaption, startClipMonitor, startSec, videoId]);

  const handlePlayOrReplay = () => {
    const player = playerRef.current;
    if (!player) return;
    clearTimers();
    try {
      player.seekTo(startSec, true);
      player.unMute();
      player.setVolume(100);
      player.playVideo();
      setPhase('playing');
      startClipMonitor(player);
    } catch {
      // Ignore if player not yet ready
    }
  };

  return (
    <div className="ey-clip-card">
      <div className={`ey-clip-viewport ey-crop-${cropVariant}`}>
        <div
          ref={mountRef}
          className={`ey-clip-mount ${phase === 'playing' ? 'is-playing' : 'is-hidden'}`}
        />
        <div className="ey-clip-scanlines" aria-hidden="true" />
        {phase !== 'playing' && (
          <button
            type="button"
            className="ey-clip-standby"
            onClick={handlePlayOrReplay}
          >
            <span className="ey-clip-quote">{quoteCaption}</span>
            <span className="ey-clip-status">
              {phase === 'loading'
                ? 'SIGNAL…'
                : phase === 'ready'
                  ? `▶ ${playLabel}`
                  : `↻ ${replayLabel}`}
            </span>
          </button>
        )}
      </div>
      {phase === 'playing' && (
        <div className="ey-clip-livebar">
          <span className="ey-clip-live-dot" />
          <span>{quoteCaption}</span>
        </div>
      )}
    </div>
  );
}
