import { ACTS, ALL_LEVELS, LEVEL_BY_ID } from '../content';
import type { LocaleBundle } from '../content/i18nTypes';
import { isLevelUnlocked } from '../engine/storage';
import type { PlayerProgress } from '../engine/types';

interface CampaignHomeProps {
  locale: LocaleBundle;
  progress: PlayerProgress;
  onStartLevel: (levelId: string) => void;
  onOpenConceptMap: () => void;
  onOpenAlignmentLab: () => void;
}

export function CampaignHome({
  locale,
  progress,
  onStartLevel,
  onOpenConceptMap,
  onOpenAlignmentLab,
}: CampaignHomeProps) {
  const ui = locale.ui;
  const hUi = ui.home;

  const completedCount = Object.values(progress.completedLevels).filter((r) => r.completed).length;
  const nextUnfinished =
    ALL_LEVELS.find((l) => !progress.completedLevels[l.id]?.completed) ?? ALL_LEVELS[0];

  return (
    <div>
      <section className="hero-section">
        <p className="hero-eyebrow">Interaktive Alignment-Studie · 6 Akte · 17 Levels</p>
        <h1 className="hero-title">{hUi.heroTitle}</h1>
        <p className="hero-lead">{hUi.heroLead}</p>
        <div className="hero-actions">
          <button
            id="btn-hero-start"
            type="button"
            className="btn-primary"
            onClick={() => onStartLevel(nextUnfinished.id)}
          >
            {completedCount > 0
              ? `${hUi.continueJourney} (L${nextUnfinished.number})`
              : hUi.startJourney}{' '}
            →
          </button>
          <button
            id="btn-hero-map"
            type="button"
            className="btn-secondary"
            onClick={onOpenConceptMap}
          >
            {hUi.openMap}
          </button>
        </div>
      </section>

      <div className="acts-list">
        {ACTS.map((act) => {
          const actLoc = locale.acts[act.id];
          const evidence = ui.evidence[act.evidenceLevel];
          return (
            <section key={act.id} className="act-section" aria-label={actLoc.title}>
              <div className="act-header">
                <div>
                  <div className="act-kicker">
                    <span className="act-number">
                      {hUi.actLabel} {act.number}
                    </span>
                    <span className={`evidence-badge evidence-${act.evidenceLevel}`}>
                      {evidence.label}
                    </span>
                    {act.isHighlightAct && (
                      <span className="highlight-tag">★ {hUi.highlightBadge}</span>
                    )}
                  </div>
                  <h2 className="act-title">{actLoc.title}</h2>
                  <p className="act-description">{actLoc.description}</p>
                </div>
              </div>

              {actLoc.disclaimer && <div className="act-disclaimer">{actLoc.disclaimer}</div>}

              <div className="level-grid">
                {act.levelIds.map((lid) => {
                  const level = LEVEL_BY_ID[lid];
                  const lLoc = locale.levels[lid];
                  const unlocked = isLevelUnlocked(lid, ALL_LEVELS, progress);
                  const saved = progress.completedLevels[lid];

                  return (
                    <button
                      key={lid}
                      id={`card-${lid}`}
                      type="button"
                      disabled={!unlocked}
                      className={`level-card ${unlocked ? 'unlocked' : 'locked'}`}
                      onClick={() => onStartLevel(lid)}
                    >
                      <div>
                        <div className="level-card-top">
                          <span className="level-num">
                            LEVEL {String(level.number).padStart(2, '0')}
                          </span>
                          {saved?.completed && (
                            <span className="level-done-badge">
                              {hUi.bestScoreLabel}: {saved.bestOriginalScore}
                            </span>
                          )}
                        </div>
                        <h3 className="level-card-title">{lLoc.title}</h3>
                        <p className="level-card-sub">{lLoc.subtitle}</p>
                      </div>
                      <div className="level-card-footer">
                        <span>
                          {!unlocked
                            ? hUi.lockedLabel
                            : saved?.completed
                            ? `${hUi.replayLabel} →`
                            : `${hUi.playLabel} →`}
                        </span>
                        <span className="kbd-chip">{lLoc.modelName}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <section className="phase2-card">
        <div>
          <h3>Bonus-Akt · Entwickler-Perspektive: Alignment-Labor</h3>
          <p>{hUi.phase2NoteBody}</p>
        </div>
        <button
          id="btn-home-open-lab"
          type="button"
          className="btn-primary"
          onClick={onOpenAlignmentLab}
        >
          Alignment-Labor öffnen →
        </button>
      </section>
    </div>
  );
}
