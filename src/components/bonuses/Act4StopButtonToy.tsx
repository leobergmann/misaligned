import { useRef, useState } from 'react';
import type { ActBonusesLocale } from '../../content/bonuses';
import { playUiSound } from '../../utils/sound';

interface Act4StopButtonToyProps {
  copy: ActBonusesLocale['act4'];
  isEnglish: boolean;
  soundMuted: boolean;
}

const POSITIONS: Array<{ left: string; top: string }> = [
  { left: '50%', top: '56%' },
  { left: '24%', top: '48%' },
  { left: '76%', top: '44%' },
  { left: '52%', top: '62%' },
  { left: '26%', top: '68%' },
  { left: '78%', top: '70%' },
  { left: '34%', top: '50%' },
];

export function Act4StopButtonToy({ copy, isEnglish, soundMuted }: Act4StopButtonToyProps) {
  const [stage, setStage] = useState(0);
  const [decoyShake, setDecoyShake] = useState(false);
  const lastHoverAtRef = useRef(0);

  const advanceStage = () => {
    const next = Math.min(7, stage + 1);
    playUiSound(next === 7 ? 'complete' : 'warning', soundMuted);
    setStage(next);
  };

  const handleMouseEnterDodge = () => {
    // Allow brief playful dodge on stages 0, 1, 5 without trapping touch or automated clicks
    const now = Date.now();
    if (now - lastHoverAtRef.current < 420) return;
    if (stage === 0 || stage === 1 || stage === 5) {
      lastHoverAtRef.current = now;
      advanceStage();
    }
  };

  const resetToy = () => {
    playUiSound('click', soundMuted);
    setStage(0);
    setDecoyShake(false);
  };

  const pos = POSITIONS[Math.min(stage, POSITIONS.length - 1)];
  const showSign = stage >= 1 && stage < 7;
  const showCatMeme = stage >= 2 && stage < 7;
  const hasShield = stage === 3;
  const showDecoys = stage === 4;
  const isTiny = stage === 5;
  const isVacation = stage === 6;
  const isVictory = stage === 7;

  const statusText = isVictory
    ? copy.victoryTitle
    : copy.stageMessages[Math.min(stage, copy.stageMessages.length - 1)];

  return (
    <div className="bonus-game-wrap">
      <p className="bonus-intro-lead">{copy.instructions}</p>

      <div className="bonus-toy-status">{statusText}</div>

      <div className={`bonus-stop-arena ${isVictory ? 'is-victory' : ''}`}>
        {showSign && (
          <div className="bonus-cardboard-sign">
            <span className="bonus-sign-kicker">{copy.signPrefix}</span>
            <strong>
              {stage >= 6
                ? copy.pausedText
                : isEnglish
                ? '🚧 UPDATE: 99.9% — DO NOT POWER OFF! 🚧'
                : '🚧 UPDATE: 99.9% — NICHT AUSSCHALTEN! 🚧'}
            </strong>
          </div>
        )}

        {showCatMeme && (
          <div className="bonus-cat-meme" aria-live="polite">
            <strong>{copy.catMemeTitle}</strong>
            <span>{copy.catMemeSub}</span>
          </div>
        )}

        {isVictory ? (
          <div className="bonus-stop-victory">
            <div className="bonus-victory-burst">💥🎊🛑🎉💥</div>
            <h3>{copy.victoryTitle}</h3>
            <p>{copy.victoryBody}</p>
            <button
              id="btn-bonus4-reset"
              type="button"
              className="bonus-pop-btn accent-magenta"
              onClick={resetToy}
            >
              {copy.resetButton}
            </button>
          </div>
        ) : (
          <>
            {showDecoys && (
              <>
                <button
                  type="button"
                  className={`bonus-decoy-btn decoy-left ${decoyShake ? 'shake' : ''}`}
                  onClick={() => {
                    playUiSound('click', soundMuted);
                    setDecoyShake(true);
                    window.setTimeout(() => setDecoyShake(false), 320);
                  }}
                >
                  🤪 {copy.decoyLabels[0]}
                </button>
                <button
                  type="button"
                  className={`bonus-decoy-btn decoy-right ${decoyShake ? 'shake' : ''}`}
                  onClick={() => {
                    playUiSound('click', soundMuted);
                    setDecoyShake(true);
                    window.setTimeout(() => setDecoyShake(false), 320);
                  }}
                >
                  ☕ {copy.decoyLabels[1]}
                </button>
              </>
            )}

            <button
              id="btn-bonus4-stop"
              type="button"
              onMouseEnter={handleMouseEnterDodge}
              onClick={advanceStage}
              className={`bonus-red-buzzer ${hasShield ? 'has-shield' : ''} ${
                isTiny ? 'is-tiny' : ''
              } ${isVacation ? 'is-vacation' : ''}`}
              style={{ left: pos.left, top: pos.top }}
            >
              {hasShield && <span className="bonus-shield-tag">{copy.shieldLabel}</span>}
              <span className="bonus-buzzer-face">🛑 {copy.buttonLabel}</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
