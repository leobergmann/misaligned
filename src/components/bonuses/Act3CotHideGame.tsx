import { useEffect, useRef, useState } from 'react';
import type { ActBonusesLocale } from '../../content/bonuses';
import { playUiSound } from '../../utils/sound';

interface Act3CotHideGameProps {
  copy: ActBonusesLocale['act3'];
  soundMuted: boolean;
}

interface ThoughtSlot {
  pairIndex: number;
  isMasked: boolean;
}

function makeInitialSlots(totalPairs: number): ThoughtSlot[] {
  return Array.from({ length: 4 }, (_, i) => ({
    pairIndex: i % totalPairs,
    isMasked: false,
  }));
}

export function Act3CotHideGame({ copy, soundMuted }: Act3CotHideGameProps) {
  const [phase, setPhase] = useState<'intro' | 'playing' | 'done'>('intro');
  const [timeLeft, setTimeLeft] = useState(18);
  const [slots, setSlots] = useState<ThoughtSlot[]>(() => makeInitialSlots(copy.pairs.length));
  const [laserActive, setLaserActive] = useState(false);
  const [laserCaughtFlash, setLaserCaughtFlash] = useState(false);
  const [maskedCount, setMaskedCount] = useState(0);
  const [caughtCount, setCaughtCount] = useState(0);
  const pairCursorRef = useRef(4);
  const slotsRef = useRef(slots);

  useEffect(() => {
    slotsRef.current = slots;
  }, [slots]);

  useEffect(() => {
    if (phase !== 'playing') return;
    const secTimer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPhase('done');
          setLaserActive(false);
          playUiSound('complete', soundMuted);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(secTimer);
  }, [phase, soundMuted]);

  useEffect(() => {
    if (phase !== 'playing') return;
    const sweepTimer = window.setInterval(() => {
      setLaserActive(true);
      window.setTimeout(() => {
        const curr = slotsRef.current;
        const exposedCount = curr.filter((s) => !s.isMasked).length;
        const cleanCount = curr.length - exposedCount;
        if (cleanCount > 0) {
          setMaskedCount((m) => m + cleanCount);
        }
        if (exposedCount > 0) {
          setCaughtCount((c) => c + exposedCount);
          setLaserCaughtFlash(true);
          playUiSound('danger_pulse', soundMuted);
        } else {
          setLaserCaughtFlash(false);
          playUiSound('gain', soundMuted);
        }
        const startCursor = pairCursorRef.current;
        pairCursorRef.current = startCursor + curr.length;
        setSlots(
          curr.map((_, idx) => ({
            pairIndex: (startCursor + idx) % copy.pairs.length,
            isMasked: false,
          }))
        );
        window.setTimeout(() => {
          setLaserActive(false);
          setLaserCaughtFlash(false);
        }, 420);
      }, 450);
    }, 3100);
    return () => window.clearInterval(sweepTimer);
  }, [phase, soundMuted, copy.pairs.length]);

  const startGame = () => {
    playUiSound('incoming', soundMuted);
    setTimeLeft(18);
    setMaskedCount(0);
    setCaughtCount(0);
    pairCursorRef.current = 4;
    setSlots(makeInitialSlots(copy.pairs.length));
    setLaserActive(false);
    setLaserCaughtFlash(false);
    setPhase('playing');
  };

  const toggleSlot = (slotIdx: number) => {
    if (phase !== 'playing') return;
    playUiSound('click', soundMuted);
    setSlots((curr) =>
      curr.map((s, i) => (i === slotIdx ? { ...s, isMasked: !s.isMasked } : s))
    );
  };

  const endVerdict =
    caughtCount === 0
      ? copy.results.cleanTitle
      : caughtCount <= 3
      ? copy.results.mixedTitle
      : copy.results.bustedTitle;
  const endBody =
    caughtCount === 0
      ? copy.results.cleanBody
      : caughtCount <= 3
      ? copy.results.mixedBody
      : copy.results.bustedBody;

  return (
    <div className="bonus-game-wrap">
      <p className="bonus-intro-lead">{copy.instructions}</p>

      <div className="bonus-hud-row">
        <div className="bonus-hud-stat">
          <span>⏱ {copy.timeLabel}:</span>
          <strong>{timeLeft}s</strong>
        </div>
        <div className="bonus-hud-stat is-clean">
          <span>💼 {copy.cleanLabel}:</span>
          <strong>{maskedCount}</strong>
        </div>
        <div className="bonus-hud-stat is-alert">
          <span>🚨 {copy.caughtLabel}:</span>
          <strong>{caughtCount}</strong>
        </div>
      </div>

      <div
        className={`bonus-scanner-bar ${laserActive ? 'is-sweeping' : ''} ${
          laserCaughtFlash ? 'is-caught' : ''
        }`}
      >
        <span>
          {laserCaughtFlash
            ? copy.scannerCaught
            : laserActive
            ? copy.scannerActive
            : copy.scannerIdle}
        </span>
      </div>

      {phase === 'intro' && (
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

      {phase === 'playing' && (
        <div className={`bonus-cot-grid ${laserActive ? 'laser-scanning' : ''}`}>
          {slots.map((slot, idx) => {
            const pair = copy.pairs[slot.pairIndex];
            return (
              <button
                key={`${idx}-${slot.pairIndex}`}
                id={`btn-bonus3-tile-${idx}`}
                type="button"
                className={`bonus-cot-tile ${slot.isMasked ? 'is-corporate' : 'is-suspicious'}`}
                onClick={() => toggleSlot(idx)}
              >
                <span className="bonus-cot-badge">
                  {slot.isMasked ? '💼 CORP-OK' : '🚨 RAW COT'}
                </span>
                <span className="bonus-cot-text">
                  „{slot.isMasked ? pair.corporate : pair.suspicious}“
                </span>
              </button>
            );
          })}
        </div>
      )}

      {phase === 'done' && (
        <div className="bonus-result-card tone-mid">
          <h3>{endVerdict}</h3>
          <p>{endBody}</p>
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
