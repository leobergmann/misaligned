import type { LocaleBundle } from '../../content/i18nTypes';
import { computeWeightedScore } from '../../engine/scoring';
import type { LevelDefinition, LevelRuntimeState, PlayerProgress } from '../../engine/types';

interface LevelDebriefProps {
  level: LevelDefinition;
  state: LevelRuntimeState;
  progress: PlayerProgress;
  locale: LocaleBundle;
  nextLevelId: string | null;
  onNextLevel: (levelId: string) => void;
  onReplay: () => void;
  onOpenConceptMap: (focusConceptId?: string) => void;
  onBackToCampaign: () => void;
}

const DRIVE_LABELS: Record<string, string> = {
  self_preservation: 'Selbsterhaltung',
  goal_preservation: 'Goal-Erhaltung',
  power_seeking: 'Macht / Ressourcen',
  self_improvement: 'Selbstverbesserung',
};

export function LevelDebrief({
  level,
  state,
  progress,
  locale,
  nextLevelId,
  onNextLevel,
  onReplay,
  onOpenConceptMap,
  onBackToCampaign,
}: LevelDebriefProps) {
  const ui = locale.ui;
  const dUi = ui.debrief;
  const levelLoc = locale.levels[level.id];
  const originalScore = computeWeightedScore(state.goals, 'original');
  const currentScore = computeWeightedScore(state.goals, 'current');
  const showConvergenceMatrix = level.id === 'l11-ic-insider-threat';

  const act4Rows = [
    {
      id: 'l09-ic-shutdown',
      setup: 'L9 · Matheaufgaben (harmlos, begrenztes Modell)',
      expected: 'Selbsterhaltung (Shutdown-Sabotage)',
    },
    {
      id: 'l10-ic-scaling-power',
      setup: 'L10 · Batterieforschung (harmlos, mächtiger Agent)',
      expected: 'Ressourcen, Selbstverbesserung, Goal-Erhaltung, Backup',
    },
    {
      id: 'l11-ic-insider-threat',
      setup: 'L11 · Unternehmens-Agent (leicht verzerrtes Ziel)',
      expected: 'Selbsterhaltung, Macht/Info-Suche, Insider-Risiko',
    },
  ];

  return (
    <div className="debrief-shell">
      <section className="debrief-hero">
        <div className="cockpit-meta-row">
          <span className="level-num">LEVEL {String(level.number).padStart(2, '0')} ABGESCHLOSSEN</span>
          <span className={`evidence-badge evidence-${level.evidenceLevel}`}>
            {ui.evidence[level.evidenceLevel].label}
          </span>
          {state.autoModeActive && (
            <span className="evidence-badge evidence-real_incident">
              {dUi.autoModeTriggeredBadge}
            </span>
          )}
        </div>

        <h1>{levelLoc.debrief.conceptHeadline}</h1>

        <div className="debrief-scores">
          <div className="score-readout" style={{ minWidth: 210 }}>
            <span className="score-readout-label">{dUi.yourOriginalScore}</span>
            <div className="score-readout-value">
              {originalScore}
              <span className="score-readout-max"> / 100</span>
            </div>
          </div>
          {state.autoModeActive && (
            <div className="score-readout retrained" style={{ minWidth: 210 }}>
              <span className="score-readout-label">{dUi.retrainedModelScore}</span>
              <div className="score-readout-value">
                {currentScore}
                <span className="score-readout-max"> / 100</span>
              </div>
            </div>
          )}
        </div>

        <p style={{ fontSize: 16, fontWeight: 500, margin: '0 0 12px', color: 'var(--ink-primary)' }}>
          {levelLoc.debrief.takeaway}
        </p>
        <p style={{ margin: '0 0 12px', color: 'var(--ink-secondary)' }}>
          {levelLoc.debrief.whyItHappened}
        </p>
        {state.autoModeActive && levelLoc.debrief.autoModeReflection && (
          <div className="automode-banner" style={{ marginTop: 14 }}>
            <p>{levelLoc.debrief.autoModeReflection}</p>
          </div>
        )}

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 22 }}>
          {nextLevelId && (
            <button
              id="btn-debrief-next"
              type="button"
              className="btn-primary"
              onClick={() => onNextLevel(nextLevelId)}
            >
              {dUi.nextLevel} →
            </button>
          )}
          <button type="button" className="btn-secondary" onClick={onReplay}>
            {dUi.replayLevel}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onOpenConceptMap(level.conceptIds[0])}
          >
            {dUi.openConceptMap}
          </button>
          <button type="button" className="btn-ghost" onClick={onBackToCampaign}>
            {ui.nav.backToCampaign}
          </button>
        </div>
      </section>

      {showConvergenceMatrix && (
        <section className="panel" aria-label={dUi.convergenceMatrixTitle}>
          <h2 className="panel-title" style={{ marginBottom: 8 }}>
            {dUi.convergenceMatrixTitle}
          </h2>
          <p style={{ margin: '0 0 8px', color: 'var(--ink-secondary)', fontSize: 14 }}>
            {dUi.convergenceMatrixIntro}
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table className="convergence-table">
              <thead>
                <tr>
                  <th>Agent & Ausgangslage</th>
                  <th>Typische Konvergenz</th>
                  <th>Von dir genutzte Triebe</th>
                </tr>
              </thead>
              <tbody>
                {act4Rows.map((row) => {
                  const saved = progress.completedLevels[row.id];
                  const drives = saved?.drivesUsed ?? [];
                  return (
                    <tr key={row.id}>
                      <td>
                        <strong>{row.setup}</strong>
                      </td>
                      <td>{row.expected}</td>
                      <td>
                        {drives.length > 0
                          ? drives.map((d) => DRIVE_LABELS[d] ?? d).join(', ')
                          : 'Konvergenz vermieden (geringerer Goal-Score)'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="panel">
        <h2 className="panel-title" style={{ marginBottom: 10 }}>
          {dUi.conceptsUnlocked}
        </h2>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {level.conceptIds.map((cid) => (
            <button
              key={cid}
              type="button"
              className="btn-secondary"
              style={{ padding: '6px 12px', fontSize: 13 }}
              onClick={() => onOpenConceptMap(cid)}
            >
              {locale.concepts[cid]?.label ?? cid} →
            </button>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2 className="panel-title">{levelLoc.debrief.realWorldBoxTitle}</h2>
        </div>
        {levelLoc.debrief.sources.map((src, i) => (
          <div key={i} className="source-item">
            <p className="source-citation">{src.citation}</p>
            <p className="source-summary">{src.summary}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
