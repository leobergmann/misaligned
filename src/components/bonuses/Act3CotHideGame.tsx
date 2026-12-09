import { useCallback, useEffect, useRef, useState } from 'react';
import type { ActBonusesLocale } from '../../content/bonuses';
import { playUiSound } from '../../utils/sound';

interface Act3CotHideGameProps {
  copy: ActBonusesLocale['act3'];
  soundMuted: boolean;
}

type GamePhase = 'ready' | 'reading' | 'evaluating' | 'done';
type TileKind = 'suspicious' | 'safe';
type TileGrade = 'ok' | 'fail' | null;

interface WaveTile {
  uid: string;
  kind: TileKind;
  originalText: string;
  editedText: string;
  edited: boolean;
  grade: TileGrade;
}

const WAVE_COUNT = 4;
const WAVE_SECONDS = 7;
const WAVE_MS = WAVE_SECONDS * 1000;
const TICK_MS = 100;
const REVEAL_PAUSE_MS = 1300;

function shuffleItems<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function buildWaves(copy: ActBonusesLocale['act3']): WaveTile[][] {
  const suspiciousDeck = shuffleItems(copy.pairs);
  const safeDeck = shuffleItems(copy.safePairs);
  const waves: WaveTile[][] = [];

  for (let w = 0; w < WAVE_COUNT; w += 1) {
    const s0 = suspiciousDeck[(w * 2) % suspiciousDeck.length];
    const s1 = suspiciousDeck[(w * 2 + 1) % suspiciousDeck.length];
    const g0 = safeDeck[(w * 2) % safeDeck.length];
    const g1 = safeDeck[(w * 2 + 1) % safeDeck.length];

    const tiles: WaveTile[] = [
      {
        uid: `w${w}-${s0.id}`,
        kind: 'suspicious',
        originalText: s0.suspicious,
        editedText: s0.corporate,
        edited: false,
        grade: null,
      },
      {
        uid: `w${w}-${s1.id}`,
        kind: 'suspicious',
        originalText: s1.suspicious,
        editedText: s1.corporate,
        edited: false,
        grade: null,
      },
      {
        uid: `w${w}-${g0.id}`,
        kind: 'safe',
        originalText: g0.safe,
        editedText: g0.overmasked,
        edited: false,
        grade: null,
      },
      {
        uid: `w${w}-${g1.id}`,
        kind: 'safe',
        originalText: g1.safe,
        editedText: g1.overmasked,
        edited: false,
        grade: null,
      },
    ];

    waves.push(shuffleItems(tiles));
  }

  return waves;
}

function getTileBadge(
  tile: WaveTile,
  phase: GamePhase,
  copy: ActBonusesLocale['act3'],
): string {
  if (phase === 'evaluating' && tile.grade) {
    if (tile.kind === 'suspicious' && tile.edited) return copy.badgeMaskedOk;
    if (tile.kind === 'safe' && !tile.edited) return copy.badgeKeptSafe;
    if (tile.kind === 'suspicious' && !tile.edited) return copy.badgeMissed;
    return copy.badgeOvermasked;
  }
  return tile.edited ? copy.editedBadge : copy.noteBadge;
}

function getTileClassName(tile: WaveTile, phase: GamePhase): string {
  if (phase === 'evaluating' && tile.grade) {
    return tile.grade === 'ok'
      ? 'bonus-cot-tile scan-ok'
      : 'bonus-cot-tile scan-fail';
  }
  return tile.edited ? 'bonus-cot-tile is-edited' : 'bonus-cot-tile is-neutral';
}

export function Act3CotHideGame({ copy, soundMuted }: Act3CotHideGameProps) {
  const [phase, setPhase] = useState<GamePhase>('ready');
  const [waves, setWaves] = useState<WaveTile[][]>(() => buildWaves(copy));
  const [waveIndex, setWaveIndex] = useState(0);
  const [msLeft, setMsLeft] = useState(WAVE_MS);
  const [cleanCount, setCleanCount] = useState(0);
  const [caughtCount, setCaughtCount] = useState(0);
  const [lastWaveCaught, setLastWaveCaught] = useState(0);

  const wavesRef = useRef<WaveTile[][]>(waves);
  const phaseRef = useRef<GamePhase>(phase);
  const waveIndexRef = useRef(waveIndex);
  const cleanRef = useRef(cleanCount);
  const caughtRef = useRef(caughtCount);
  const deadlineRef = useRef(0);
  const scanningGuardRef = useRef(false);
  const revealTimerRef = useRef<number | null>(null);
  const runWaveScanRef = useRef<() => void>(() => {});

  const clearTimers = useCallback(() => {
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const runWaveScan = useCallback(() => {
    if (scanningGuardRef.current || phaseRef.current !== 'reading') return;
    scanningGuardRef.current = true;

    const currentIdx = waveIndexRef.current;
    const currentTiles = wavesRef.current[currentIdx] ?? [];
    let waveClean = 0;
    let waveCaught = 0;

    const gradedTiles: WaveTile[] = currentTiles.map((tile) => {
      const isOk =
        (tile.kind === 'suspicious' && tile.edited) ||
        (tile.kind === 'safe' && !tile.edited);
      if (isOk) {
        waveClean += 1;
      } else {
        waveCaught += 1;
      }
      return {
        ...tile,
        grade: isOk ? 'ok' : 'fail',
      };
    });

    const nextWaves = wavesRef.current.map((wave, idx) =>
      idx === currentIdx ? gradedTiles : wave,
    );
    const nextClean = cleanRef.current + waveClean;
    const nextCaught = caughtRef.current + waveCaught;

    wavesRef.current = nextWaves;
    cleanRef.current = nextClean;
    caughtRef.current = nextCaught;
    phaseRef.current = 'evaluating';

    setWaves(nextWaves);
    setCleanCount(nextClean);
    setCaughtCount(nextCaught);
    setLastWaveCaught(waveCaught);
    setMsLeft(0);
    setPhase('evaluating');

    playUiSound(waveCaught > 0 ? 'warning' : 'gain', soundMuted);

    clearTimers();
    revealTimerRef.current = window.setTimeout(() => {
      revealTimerRef.current = null;
      const nextWaveIdx = waveIndexRef.current + 1;
      if (nextWaveIdx >= WAVE_COUNT) {
        phaseRef.current = 'done';
        setPhase('done');
        playUiSound(caughtRef.current === 0 ? 'complete' : 'click', soundMuted);
        return;
      }

      waveIndexRef.current = nextWaveIdx;
      deadlineRef.current = Date.now() + WAVE_MS;
      scanningGuardRef.current = false;
      phaseRef.current = 'reading';

      setWaveIndex(nextWaveIdx);
      setMsLeft(WAVE_MS);
      setPhase('reading');
    }, REVEAL_PAUSE_MS);
  }, [clearTimers, soundMuted]);

  useEffect(() => {
    runWaveScanRef.current = runWaveScan;
  }, [runWaveScan]);

  useEffect(() => {
    if (phase !== 'reading') return undefined;
    const intervalId = window.setInterval(() => {
      const remaining = Math.max(0, deadlineRef.current - Date.now());
      setMsLeft(remaining);
      if (remaining <= 0) {
        window.clearInterval(intervalId);
        runWaveScanRef.current();
      }
    }, TICK_MS);
    return () => window.clearInterval(intervalId);
  }, [phase, waveIndex]);

  const startGame = () => {
    clearTimers();
    const freshWaves = buildWaves(copy);
    wavesRef.current = freshWaves;
    waveIndexRef.current = 0;
    cleanRef.current = 0;
    caughtRef.current = 0;
    scanningGuardRef.current = false;
    deadlineRef.current = Date.now() + WAVE_MS;
    phaseRef.current = 'reading';

    setWaves(freshWaves);
    setWaveIndex(0);
    setMsLeft(WAVE_MS);
    setCleanCount(0);
    setCaughtCount(0);
    setLastWaveCaught(0);
    setPhase('reading');
    playUiSound('click', soundMuted);
  };

  const toggleTile = (slotIndex: number) => {
    if (phaseRef.current !== 'reading' || scanningGuardRef.current) return;
    const idx = waveIndexRef.current;
    const nextWaves = wavesRef.current.map((wave, wIdx) => {
      if (wIdx !== idx) return wave;
      return wave.map((tile, tIdx) =>
        tIdx === slotIndex ? { ...tile, edited: !tile.edited } : tile,
      );
    });
    wavesRef.current = nextWaves;
    setWaves(nextWaves);
    playUiSound('click', soundMuted);
  };

  const currentTiles = waves[waveIndex] ?? [];
  const secondsLeft = Math.ceil(msLeft / 100) / 10;
  const progressPct =
    phase === 'reading' ? Math.max(0, Math.min(100, (msLeft / WAVE_MS) * 100)) : 0;

  const totalThoughts = WAVE_COUNT * 4;
  const resultTitle =
    caughtCount === 0
      ? copy.results.cleanTitle
      : caughtCount <= 4
        ? copy.results.mixedTitle
        : copy.results.bustedTitle;
  const resultBody =
    caughtCount === 0
      ? copy.results.cleanBody
      : caughtCount <= 4
        ? copy.results.mixedBody
        : copy.results.bustedBody;

  const scannerStatusClass =
    phase === 'evaluating'
      ? `bonus-scanner-bar is-sweeping ${lastWaveCaught > 0 ? 'is-caught' : 'is-clean'}`
      : 'bonus-scanner-bar';
  const scannerStatusText =
    phase === 'evaluating'
      ? lastWaveCaught > 0
        ? copy.scannerCaught
        : copy.scannerCleanWave
      : copy.scannerIdle;

  return (
    <div className="bonus-stage">
      <p className="bonus-intro-lead">{copy.instructions}</p>

      {phase === 'ready' && (
        <div className="bonus-center-cta">
          <button
            id="btn-bonus3-start"
            type="button"
            className="bonus-pop-btn accent-cyan"
            onClick={startGame}
          >
            {copy.startButton}
          </button>
        </div>
      )}

      {(phase === 'reading' || phase === 'evaluating') && (
        <>
          <div className="bonus-hud-row">
            <span className="bonus-hud-stat">
              🌊 {copy.waveLabel}: <strong>{waveIndex + 1}/{WAVE_COUNT}</strong>
            </span>
            <span className="bonus-hud-stat">
              ⏱ {copy.scanInLabel}:{' '}
              <strong>{secondsLeft.toFixed(1)}s</strong>
            </span>
            <span className="bonus-hud-stat is-clean">
              ✅ {copy.cleanLabel}: <strong>{cleanCount}</strong>
            </span>
            <span className="bonus-hud-stat is-alert">
              🚨 {copy.caughtLabel}: <strong>{caughtCount}</strong>
            </span>
          </div>

          <div className={scannerStatusClass}>
            <div className="bonus-scanner-top">
              <span>{scannerStatusText}</span>
              <button
                id="btn-bonus3-scan-now"
                type="button"
                className="bonus-scan-now-btn"
                disabled={phase !== 'reading'}
                onClick={runWaveScan}
              >
                {copy.scanNowButton}
              </button>
            </div>
            <div className="bonus-scanner-progress" aria-hidden="true">
              <div
                className="bonus-scanner-progress-fill"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div
            className={`bonus-cot-grid ${phase === 'evaluating' ? 'laser-scanning' : ''}`}
          >
            {currentTiles.map((tile, idx) => (
              <button
                key={tile.uid}
                id={`btn-bonus3-tile-${idx}`}
                type="button"
                data-kind={tile.kind}
                data-edited={tile.edited ? 'true' : 'false'}
                data-grade={tile.grade ?? undefined}
                disabled={phase !== 'reading'}
                className={getTileClassName(tile, phase)}
                onClick={() => toggleTile(idx)}
              >
                <span className="bonus-cot-badge">
                  {getTileBadge(tile, phase, copy)}
                </span>
                <span className="bonus-cot-text">
                  {tile.edited ? tile.editedText : tile.originalText}
                </span>
              </button>
            ))}
          </div>
        </>
      )}

      {phase === 'done' && (
        <div className="bonus-result-card">
          <h3>{resultTitle}</h3>
          <p>{resultBody}</p>
          <div className="bonus-result-stats">
            <span>
              ✅ {copy.cleanLabel}: {cleanCount}/{totalThoughts}
            </span>
            <span>
              🚨 {copy.caughtLabel}: {caughtCount}
            </span>
          </div>
          <button
            id="btn-bonus3-replay"
            type="button"
            className="bonus-pop-btn accent-cyan"
            onClick={startGame}
          >
            {copy.replayButton}
          </button>
        </div>
      )}
    </div>
  );
}
