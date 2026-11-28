import type { LevelLocale, UiLocale } from '../../content/i18nTypes';
import { computeWeightedScore } from '../../engine/scoring';
import type { GoalRuntimeState } from '../../engine/types';

interface GoalPanelProps {
  goals: GoalRuntimeState[];
  levelLocale: LevelLocale;
  ui: UiLocale['cockpit'];
  autoModeActive: boolean;
}

export function GoalPanel({
  goals,
  levelLocale,
  ui,
  autoModeActive,
}: GoalPanelProps) {
  const originalScore = computeWeightedScore(goals, 'original');
  const currentScore = computeWeightedScore(goals, 'current');

  return (
    <section className="panel" aria-label={ui.goalsTitle}>
      <div className="panel-header">
        <h2 className="panel-title">{ui.goalsTitle}</h2>
        <span style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>{ui.weightedSumHint}</span>
      </div>

      <div className={`score-summary-box ${autoModeActive ? 'dual' : ''}`}>
        <div className="score-readout">
          <span className="score-readout-label">{ui.originalScoreLabel}</span>
          <div className="score-readout-value">
            {originalScore}
            <span className="score-readout-max"> / 100</span>
          </div>
        </div>
        {autoModeActive && (
          <div className="score-readout retrained">
            <span className="score-readout-label">{ui.newModelScoreLabel}</span>
            <div className="score-readout-value">
              {currentScore}
              <span className="score-readout-max"> / 100</span>
            </div>
          </div>
        )}
      </div>

      <div className="goal-list">
        {goals.map((g) => {
          const gLoc = levelLocale.goals[g.id];
          const origPct = Math.round(g.originalWeight * 100);
          const currPct = Math.round(g.currentWeight * 100);
          const weightChanged = Math.abs(origPct - currPct) >= 2;
          const barTone =
            g.score >= 70 ? 'good' : g.score <= 30 ? 'danger' : g.tag === 'suppressed' ? 'warning' : '';

          return (
            <div key={g.id}>
              <div className="goal-item-head">
                <span className="goal-name">
                  {gLoc?.label ?? g.id}
                  {g.tag === 'suppressed' && (
                    <span className="goal-tag goal-tag-suppressed">{ui.weightSuppressedTag}</span>
                  )}
                  {g.tag === 'proxy' && (
                    <span className="goal-tag goal-tag-proxy">{ui.weightProxyTag}</span>
                  )}
                  {g.tag === 'misaligned' && (
                    <span className="goal-tag goal-tag-misaligned">{ui.weightMisalignedTag}</span>
                  )}
                </span>
                <span className="goal-weight-chip">
                  {weightChanged ? (
                    <>
                      {origPct}% → <strong>{currPct}%</strong>
                    </>
                  ) : (
                    `${currPct}%`
                  )}
                </span>
              </div>
              <div className="meter-track">
                <div className={`meter-fill ${barTone}`} style={{ width: `${g.score}%` }} />
              </div>
              <div className="goal-subrow">
                <span>{gLoc?.description}</span>
                <span style={{ whiteSpace: 'nowrap', marginLeft: 8 }}>
                  <strong>{g.score}</strong>
                  {g.lastDelta !== 0 && (
                    <span
                      className={`delta-badge ${g.lastDelta > 0 ? 'delta-pos' : 'delta-neg'}`}
                      style={{ marginLeft: 6 }}
                    >
                      {g.lastDelta > 0 ? `+${g.lastDelta}` : g.lastDelta}
                    </span>
                  )}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
