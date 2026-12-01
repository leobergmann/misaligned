import ilexEducationLogo from '../assets/ilex-education-logo.png';
import misalignedLogo from '../assets/misaligned-logo.png';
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
  const isEnglish = locale.locale === 'en';

  const completedCount = Object.values(progress.completedLevels).filter((r) => r.completed).length;
  const nextUnfinished =
    ALL_LEVELS.find((l) => !progress.completedLevels[l.id]?.completed) ?? ALL_LEVELS[0];

  return (
    <div>
      <section className="hero-section monitor-frame">
        <div className="monitor-bar">
          <div className="monitor-bar-left">
            <span className="hud-led led-green" />
            <span className="monitor-code">OPS-DECK // {hUi.heroEyebrow}</span>
          </div>
          <span className="kbd-chip">
            {completedCount} / {ALL_LEVELS.length} {isEnglish ? 'CLEARED' : 'ABGESCHLOSSEN'}
          </span>
        </div>
        <div className="hero-layout">
          <div className="hero-copy">
            <div className="studio-credit-pill" aria-label="Ilex Education">
              <span className="studio-logo-badge">
                <img
                  src={ilexEducationLogo}
                  alt="Ilex Education Logo"
                  className="studio-logo-img"
                />
              </span>
              <span className="studio-credit-text">
                {isEnglish ? 'A game by ' : 'Ein Spiel von '}
                <strong>Ilex Education</strong>
              </span>
            </div>
            <h1 className="hero-title">{hUi.heroTitle}</h1>
            <p className="hero-lead">{hUi.heroLead}</p>
            <div className="hero-actions">
              <button
                id="btn-hero-start"
                type="button"
                className="btn-primary"
                onClick={() => onStartLevel(nextUnfinished.id)}
              >
                ▶{' '}
                {completedCount > 0
                  ? `${hUi.continueJourney} (M${String(nextUnfinished.number).padStart(2, '0')})`
                  : hUi.startJourney}
              </button>
              <button
                id="btn-hero-map"
                type="button"
                className="btn-secondary"
                onClick={onOpenConceptMap}
              >
                ◈ {hUi.openMap}
              </button>
            </div>
          </div>
          <div className="hero-logo-card" aria-hidden="true">
            <img
              src={misalignedLogo}
              alt="MISALIGNED AI Assistant Mascot"
              className="hero-logo-img"
            />
            <span className="hero-logo-tag">
              {isEnglish ? 'UNIT-01 // HELPFUL*' : 'UNIT-01 // HILFSBEREIT*'}
            </span>
          </div>
        </div>
      </section>

      <div className="acts-list">
        {ACTS.map((act) => {
          const actLoc = locale.acts[act.id];
          const evidence = ui.evidence[act.evidenceLevel];
          return (
            <section key={act.id} className="act-section monitor-frame" aria-label={actLoc.title}>
              <div className="act-header">
                <div>
                  <div className="act-kicker">
                    <span className="act-number">
                      SECTOR 0{act.number} // {hUi.actLabel} {act.number}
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
                            MISSION {String(level.number).padStart(2, '0')}
                          </span>
                          {saved?.completed && (
                            <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                              {saved.bestRank && (
                                <span
                                  className={`rank-live-pill rank-tone-${saved.bestRank.toLowerCase()}`}
                                >
                                  {saved.bestRank === 'LOCKED'
                                    ? '🔒'
                                    : saved.bestRank === 'S'
                                    ? '★ S'
                                    : saved.bestRank}
                                </span>
                              )}
                              <span className="level-done-badge">
                                {saved.bestOriginalScore} PTS
                              </span>
                            </div>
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
                            : `▶ ${hUi.playLabel}`}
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
          <h3>{hUi.labCardTitle}</h3>
          <p>{hUi.labCardBody}</p>
        </div>
        <button
          id="btn-home-open-lab"
          type="button"
          className="btn-primary"
          onClick={onOpenAlignmentLab}
        >
          {hUi.labCardButton}
        </button>
      </section>

      <footer className="studio-footer">
        <div className="studio-footer-brand">
          <span className="studio-logo-badge studio-logo-badge-lg">
            <img src={ilexEducationLogo} alt="Ilex Education Logo" className="studio-logo-img" />
          </span>
          <div>
            <strong className="studio-footer-name">Ilex Education</strong>
            <span className="studio-footer-sub">
              {isEnglish
                ? 'MISALIGNED · Interactive AI Alignment Learning Game'
                : 'MISALIGNED · Interaktives Bildungsspiel zur KI-Sicherheit'}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
