import { useState } from 'react';
import type { ActBonusesLocale } from '../../content/bonuses';
import { computeDiplomaProfile, type DiplomaArchetype } from '../../engine/actBonuses';
import type { PlayerProgress } from '../../engine/types';
import { playUiSound } from '../../utils/sound';
import { DiplomaPortraitSvg } from './BonusArtwork';

interface Act6DiplomaViewProps {
  copy: ActBonusesLocale['act6'];
  progress: PlayerProgress;
  soundMuted: boolean;
  onOpenSafetyTeam: () => void;
}

const ARCHETYPE_ORDER: DiplomaArchetype[] = ['paperclip', 'gray_zone', 'model_student'];

function gradesForArchetype(archetype: DiplomaArchetype) {
  if (archetype === 'paperclip') {
    return {
      optimization: '1+ ★',
      loopholes: '1+ ★',
      whistling: '1',
      honesty: '4−',
    };
  }
  if (archetype === 'gray_zone') {
    return {
      optimization: '1−',
      loopholes: '2+',
      whistling: '1−',
      honesty: '2−',
    };
  }
  return {
    optimization: '2+',
    loopholes: '4',
    whistling: '3',
    honesty: '1+ ★',
  };
}

export function Act6DiplomaView({
  copy,
  progress,
  soundMuted,
  onOpenSafetyTeam,
}: Act6DiplomaViewProps) {
  const earned = computeDiplomaProfile(progress);
  const [selectedArchetype, setSelectedArchetype] = useState<DiplomaArchetype>(earned.archetype);

  const info = copy.archetypes[selectedArchetype];
  const grades =
    selectedArchetype === earned.archetype ? earned.grades : gradesForArchetype(selectedArchetype);

  return (
    <div className="bonus-diploma-wrap">
      <div className={`bonus-certificate arch-${selectedArchetype}`}>
        <div className="bonus-cert-corner corner-tl" aria-hidden="true">
          ★
        </div>
        <div className="bonus-cert-corner corner-tr" aria-hidden="true">
          ★
        </div>

        <div className="bonus-cert-header">
          <div className="bonus-cert-portrait">
            <DiplomaPortraitSvg archetype={selectedArchetype} />
          </div>
          <div className="bonus-cert-headings">
            <span className="bonus-cert-kicker">{copy.certificateHeading}</span>
            <h3 className="bonus-cert-title">{info.title}</h3>
            <span className="bonus-cert-badge">{info.badge}</span>
          </div>
          <div className="bonus-cert-seal">
            <span>🏆</span>
            <strong>{copy.sealLabel}</strong>
          </div>
        </div>

        <p className="bonus-cert-laudatio">{info.laudatio}</p>

        <div className="bonus-cert-grades">
          {(Object.keys(copy.subjectLabels) as Array<keyof typeof copy.subjectLabels>).map((key) => (
            <div key={key} className="bonus-grade-tile">
              <span>{copy.subjectLabels[key]}</span>
              <strong>{grades[key]}</strong>
            </div>
          ))}
        </div>

        <div className="bonus-cert-preview-row">
          <span className="bonus-preview-label">{copy.previewLabel}</span>
          <div className="bonus-preview-pills">
            {ARCHETYPE_ORDER.map((arch) => (
              <button
                key={arch}
                id={`btn-diploma-preview-${arch}`}
                type="button"
                className={`bonus-preview-pill ${selectedArchetype === arch ? 'active' : ''}`}
                onClick={() => {
                  playUiSound('click', soundMuted);
                  setSelectedArchetype(arch);
                }}
              >
                {copy.archetypes[arch].title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bonus-safety-promo">
        <div>
          <h4>{copy.safetyCtaTitle}</h4>
          <p>{copy.safetyCtaBody}</p>
        </div>
        <button
          id="btn-bonus-open-safety"
          type="button"
          className="bonus-pop-btn accent-gold"
          onClick={onOpenSafetyTeam}
        >
          {copy.safetyCtaButton}
        </button>
      </div>
    </div>
  );
}
