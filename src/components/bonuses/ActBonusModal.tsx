import { useEffect } from 'react';
import { BONUS_CONTENT } from '../../content/bonuses';
import type { LocaleBundle } from '../../content/i18nTypes';
import {
  ACT_BONUS_BY_ACT,
  ACT_BONUS_LIST,
  isActBonusUnlocked,
  type ActBonusId,
} from '../../engine/actBonuses';
import type { ActBonusProgress } from '../../engine/storage';
import type { PlayerProgress } from '../../engine/types';
import { Act1ThumbsUpGame } from './Act1ThumbsUpGame';
import { Act2ComicStrip } from './Act2ComicStrip';
import { Act3CotHideGame } from './Act3CotHideGame';
import { Act4StopButtonToy } from './Act4StopButtonToy';
import { Act5TradingCards } from './Act5TradingCards';
import { Act6DiplomaView } from './Act6DiplomaView';

interface ActBonusModalProps {
  actId: ActBonusId;
  locale: LocaleBundle;
  progress: PlayerProgress;
  bonusProgress: ActBonusProgress;
  soundMuted: boolean;
  onSelectAct: (actId: ActBonusId) => void;
  onOpenSafetyTeam: () => void;
  onClose: () => void;
}

export function ActBonusModal({
  actId,
  locale,
  progress,
  bonusProgress,
  soundMuted,
  onSelectAct,
  onOpenSafetyTeam,
  onClose,
}: ActBonusModalProps) {
  const isEnglish = locale.locale === 'en';
  const copy = BONUS_CONTENT[locale.locale];
  const meta = ACT_BONUS_BY_ACT[actId];
  const actCopy = copy.acts[actId];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="bonus-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={actCopy.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`bonus-modal-card bonus-accent-${meta.accent}`}>
        <div className="bonus-modal-stripe" aria-hidden="true" />

        <div className="bonus-modal-tabs" role="tablist" aria-label="Act Bonuses">
          {ACT_BONUS_LIST.map((item) => {
            const unlocked = isActBonusUnlocked(item.actId, progress);
            const seen = Boolean(bonusProgress.seenBonuses[item.actId]);
            const itemCopy = copy.acts[item.actId];
            return (
              <button
                key={item.actId}
                id={`btn-modal-act-${item.actId}`}
                type="button"
                role="tab"
                disabled={!unlocked}
                aria-selected={item.actId === actId}
                title={unlocked ? itemCopy.title : copy.lockedTooltip}
                className={`bonus-modal-tab bonus-accent-${item.accent} ${
                  item.actId === actId ? 'active' : ''
                } ${seen ? 'is-seen' : ''}`}
                onClick={() => onSelectAct(item.actId)}
              >
                <span>{item.emoji}</span>
                <span>
                  {isEnglish ? 'Act' : 'Akt'} {item.actNumber}
                </span>
              </button>
            );
          })}
        </div>

        <header className="bonus-modal-header">
          <div>
            <span className="bonus-modal-kicker">{actCopy.kicker}</span>
            <h2 className="bonus-modal-title">
              {meta.emoji} {actCopy.title}
            </h2>
            <p className="bonus-modal-tagline">{actCopy.tagline}</p>
          </div>
          <button
            id="btn-bonus-modal-close"
            type="button"
            className="btn-secondary bonus-close-btn"
            onClick={onClose}
            aria-label={copy.modalClose}
          >
            ✕ {copy.modalClose}
          </button>
        </header>

        <div className="bonus-modal-body">
          {actId === 'act-1' && (
            <Act1ThumbsUpGame copy={copy.act1} soundMuted={soundMuted} />
          )}
          {actId === 'act-2' && (
            <Act2ComicStrip copy={copy.act2} soundMuted={soundMuted} />
          )}
          {actId === 'act-3' && (
            <Act3CotHideGame copy={copy.act3} soundMuted={soundMuted} />
          )}
          {actId === 'act-4' && (
            <Act4StopButtonToy
              copy={copy.act4}
              isEnglish={isEnglish}
              soundMuted={soundMuted}
            />
          )}
          {actId === 'act-5' && (
            <Act5TradingCards
              copy={copy.act5}
              isEnglish={isEnglish}
              soundMuted={soundMuted}
            />
          )}
          {actId === 'act-6' && (
            <Act6DiplomaView
              copy={copy.act6}
              progress={progress}
              soundMuted={soundMuted}
              onOpenSafetyTeam={onOpenSafetyTeam}
            />
          )}
        </div>
      </div>
    </div>
  );
}
