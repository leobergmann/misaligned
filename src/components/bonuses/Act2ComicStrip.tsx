import { useState } from 'react';
import type { ActBonusesLocale } from '../../content/bonuses';
import { playUiSound } from '../../utils/sound';
import { PutzbotComicSvg } from './BonusArtwork';

interface Act2ComicStripProps {
  copy: ActBonusesLocale['act2'];
  soundMuted: boolean;
}

export function Act2ComicStrip({ copy, soundMuted }: Act2ComicStripProps) {
  const [stamped, setStamped] = useState(false);

  const handleStamp = () => {
    playUiSound(stamped ? 'click' : 'gain', soundMuted);
    setStamped((s) => !s);
  };

  return (
    <div className="bonus-comic-wrap">
      <p className="bonus-intro-lead">{copy.intro}</p>

      <div className="bonus-comic-frame">
        <PutzbotComicSvg />
        {stamped && (
          <div id="bonus2-collector-stamp" className="bonus-collector-stamp" role="status">
            <strong>{copy.stampLabel}</strong>
            <span>{copy.stampSub}</span>
          </div>
        )}
      </div>

      <div className="bonus-comic-captions">
        {copy.panels.map((caption, idx) => (
          <div key={idx} className={`bonus-comic-caption cap-${idx + 1}`}>
            {caption}
          </div>
        ))}
      </div>

      <div className="bonus-comic-footer">
        <button
          id="btn-bonus2-stamp"
          type="button"
          className={`bonus-pop-btn accent-sunny ${stamped ? 'is-stamped' : ''}`}
          onClick={handleStamp}
        >
          {stamped ? copy.stampDoneButton : copy.stampButton}
        </button>
        <p className="bonus-comic-punchline">💡 {copy.punchline}</p>
      </div>
    </div>
  );
}
