import { useState } from 'react';
import type { ActBonusesLocale } from '../../content/bonuses';
import { playUiSound } from '../../utils/sound';
import { YudkowskyClip } from '../YudkowskyClip';
import { TradingCardArtSvg } from './BonusArtwork';

interface Act5TradingCardsProps {
  copy: ActBonusesLocale['act5'];
  isEnglish: boolean;
  soundMuted: boolean;
}

export function Act5TradingCards({ copy, isEnglish, soundMuted }: Act5TradingCardsProps) {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [clipOpen, setClipOpen] = useState(false);

  const toggleCard = (id: string) => {
    playUiSound('click', soundMuted);
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bonus-cards-wrap">
      <p className="bonus-intro-lead">{copy.intro}</p>

      <div className="bonus-trading-grid">
        {copy.cards.map((card) => {
          const isBack = Boolean(flipped[card.id]);
          return (
            <button
              key={card.id}
              id={`btn-bonus5-card-${card.id}`}
              type="button"
              className={`bonus-trading-card card-${card.id} ${isBack ? 'is-flipped' : ''}`}
              onClick={() => toggleCard(card.id)}
              aria-pressed={isBack}
            >
              <div className="bonus-card-top">
                <span className="bonus-card-rarity">{card.rarity}</span>
                <span className="bonus-card-flip-icon">↻</span>
              </div>
              <h3 className="bonus-card-name">{card.name}</h3>

              {!isBack ? (
                <>
                  <div className="bonus-card-art-wrap">
                    <TradingCardArtSvg cardId={card.id} />
                  </div>
                  <div className="bonus-card-stats">
                    {card.stats.map((st) => (
                      <div key={st.label} className="bonus-card-stat-row">
                        <span>{st.label}</span>
                        <div className="bonus-stat-bar">
                          <div
                            className="bonus-stat-fill"
                            style={{ width: `${Math.max(4, st.value)}%` }}
                          />
                        </div>
                        <strong>{st.value}</strong>
                      </div>
                    ))}
                  </div>
                  <span className="bonus-card-hint">{copy.flipHint}</span>
                </>
              ) : (
                <div className="bonus-card-back">
                  <div className="bonus-card-special">
                    <strong>{copy.specialPrefix}</strong>
                    <p>{card.specialMove}</p>
                  </div>
                  <blockquote className="bonus-card-quote">{card.quote}</blockquote>
                  <span className="bonus-card-hint">{copy.flipHint}</span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="bonus-tv-box">
        <button
          id="btn-bonus5-clip"
          type="button"
          className="bonus-pop-btn accent-lime"
          onClick={() => {
            playUiSound('click', soundMuted);
            setClipOpen((v) => !v);
          }}
          aria-expanded={clipOpen}
        >
          {clipOpen ? copy.clipToggleClose : copy.clipToggleOpen}
        </button>

        {clipOpen && (
          <div className="bonus-tv-frame">
            <p className="bonus-tv-caption">{copy.clipCaption}</p>
            <YudkowskyClip
              videoId="41SUp-TRVlg"
              startSec={0}
              endSec={2.0}
              cropVariant="dwarkesh"
              clipCode="MEME-TV // 2026"
              playLabel={isEnglish ? 'Play' : 'Abspielen'}
              replayLabel={isEnglish ? 'Replay' : 'Nochmal'}
            />
          </div>
        )}
      </div>
    </div>
  );
}
