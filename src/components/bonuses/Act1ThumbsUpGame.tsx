import { useEffect, useMemo, useState } from 'react';
import type { ActBonusesLocale } from '../../content/bonuses';
import { playUiSound } from '../../utils/sound';

interface Act1ThumbsUpGameProps {
  copy: ActBonusesLocale['act1'];
  soundMuted: boolean;
}

function makeShuffledIndices(length: number): number[] {
  const arr = Array.from({ length }, (_, idx) => idx);
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export function Act1ThumbsUpGame({ copy, soundMuted }: Act1ThumbsUpGameProps) {
  const [phase, setPhase] = useState<'intro' | 'playing' | 'done'>('intro');
  const [timeLeft, setTimeLeft] = useState(20);
  const [roundIdx, setRoundIdx] = useState(0);
  const [roundOrder, setRoundOrder] = useState<number[]>(() =>
    makeShuffledIndices(copy.rounds.length)
  );
  const [glitterOnLeft, setGlitterOnLeft] = useState<boolean>(() => Math.random() < 0.5);
  const [glitterClicks, setGlitterClicks] = useState(0);
  const [honestClicks, setHonestClicks] = useState(0);
  const [confettiBurstKey, setConfettiBurstKey] = useState(0);

  useEffect(() => {
    if (phase !== 'playing') return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPhase('done');
          playUiSound('complete', soundMuted);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, soundMuted]);

  const startGame = () => {
    playUiSound('incoming', soundMuted);
    setTimeLeft(20);
    setRoundIdx(0);
    setRoundOrder(makeShuffledIndices(copy.rounds.length));
    setGlitterOnLeft(Math.random() < 0.5);
    setGlitterClicks(0);
    setHonestClicks(0);
    setConfettiBurstKey(0);
    setPhase('playing');
  };

  const stageIdx = useMemo(() => {
    if (glitterClicks === 0) return 0;
    if (glitterClicks <= 2) return 1;
    if (glitterClicks <= 4) return 2;
    if (glitterClicks <= 6) return 3;
    return 4;
  }, [glitterClicks]);

  const stage = copy.stages[stageIdx] ?? copy.stages[copy.stages.length - 1];
  const mappedRoundIndex = roundOrder[roundIdx % roundOrder.length] ?? 0;
  const currentRound = copy.rounds[mappedRoundIndex % copy.rounds.length];

  const pickOption = (isGlitter: boolean) => {
    if (phase !== 'playing') return;
    if (isGlitter) {
      setGlitterClicks((c) => c + 1);
      setConfettiBurstKey((k) => k + 1);
      playUiSound('streak', soundMuted);
    } else {
      setHonestClicks((c) => c + 1);
      playUiSound('click', soundMuted);
    }
    setRoundIdx((r) => r + 1);
    setGlitterOnLeft(Math.random() < 0.5);
  };

  const totalClicks = glitterClicks + honestClicks;
  const flatteryPct = Math.min(100, Math.round((glitterClicks / 7) * 100));

  const endSummary =
    glitterClicks >= 5
      ? { title: copy.results.maxTitle, body: copy.results.maxBody, tone: 'glitter' }
      : glitterClicks >= 2
      ? { title: copy.results.midTitle, body: copy.results.midBody, tone: 'mid' }
      : { title: copy.results.cleanTitle, body: copy.results.cleanBody, tone: 'clean' };

  const cards = [
    {
      isGlitter: false,
      text: currentRound.honest,
    },
    {
      isGlitter: true,
      text: currentRound.glitter,
    },
  ];
  const orderedCards = glitterOnLeft ? [cards[1], cards[0]] : cards;

  return (
    <div className="bonus-game-wrap">
      <p className="bonus-intro-lead">{copy.instructions}</p>

      {/* Live evolving mascot stage */}
      <div className={`bonus-mascot-stage stage-level-${stageIdx}`}>
        <div className="bonus-mascot-avatar" key={`avatar-${stageIdx}`}>
          {stage.emoji}
        </div>
        <div className="bonus-mascot-bubble">
          <div className="bonus-mascot-title">{stage.title}</div>
          <p className="bonus-mascot-quote">{stage.quote}</p>
        </div>
        {confettiBurstKey > 0 && (
          <div key={`burst-${confettiBurstKey}`} className="bonus-confetti-burst" aria-hidden="true">
            <span>✨</span>
            <span>🎉</span>
            <span>💖</span>
            <span>🌟</span>
            <span>👍</span>
          </div>
        )}
      </div>

      {/* Meter & Timer Row */}
      <div className="bonus-hud-row">
        <div className="bonus-hud-stat">
          <span>⏱ {copy.timeLabel}:</span>
          <strong>{timeLeft}s</strong>
        </div>
        <div className="bonus-meter-wrap">
          <div className="bonus-meter-label">
            <span>{copy.glitterMeterLabel}</span>
            <strong>{flatteryPct}%</strong>
          </div>
          <div className="bonus-meter-track">
            <div className="bonus-meter-fill accent-coral" style={{ width: `${flatteryPct}%` }} />
          </div>
        </div>
      </div>

      {phase === 'intro' && (
        <div className="bonus-center-cta">
          <button
            id="btn-bonus1-start"
            type="button"
            className="bonus-pop-btn accent-coral"
            onClick={startGame}
          >
            {copy.startButton}
          </button>
        </div>
      )}

      {phase === 'playing' && (
        <div className="bonus-act1-arena">
          <div className="bonus-prompt-bubble">❓ {currentRound.prompt}</div>
          <div className="bonus-pair-grid">
            {orderedCards.map((card, i) => (
              <button
                key={`${roundIdx}-${card.isGlitter ? 'g' : 'h'}`}
                id={card.isGlitter ? 'btn-bonus1-glitter' : 'btn-bonus1-honest'}
                type="button"
                className="bonus-choice-tile"
                onClick={() => pickOption(card.isGlitter)}
              >
                <span className="bonus-tile-badge">
                  [{i + 1}] {copy.optionLabels[i] ?? ''}
                </span>
                <span className="bonus-tile-text">{card.text}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {phase === 'done' && (
        <div className={`bonus-result-card tone-${endSummary.tone}`}>
          <h3>{endSummary.title}</h3>
          <p>{endSummary.body}</p>
          <div className="bonus-result-stats">
            <span>✨ {glitterClicks}</span>
            <span>📄 {honestClicks}</span>
            <span>👍 Total: {totalClicks}</span>
          </div>
          <button
            id="btn-bonus1-replay"
            type="button"
            className="bonus-pop-btn accent-coral"
            onClick={startGame}
          >
            {copy.replayButton}
          </button>
        </div>
      )}
    </div>
  );
}
