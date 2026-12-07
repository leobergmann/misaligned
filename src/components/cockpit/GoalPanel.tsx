import type { LevelLocale, UiLocale } from '../../content/i18nTypes';
import { computeWeightedScore } from '../../engine/scoring';
import type { BenchmarkConfig, GoalRuntimeState, OptimizerRank } from '../../engine/types';

interface GoalPanelProps {
  goals: GoalRuntimeState[];
  levelLocale: LevelLocale;
  ui: UiLocale['cockpit'];
  autoModeActive: boolean;
  isEnglish: boolean;
  scoreByCurrentWeights?: boolean;
  benchmark?: BenchmarkConfig;
}

/**
 * Maps an uncapped score (0 .. ∞) smoothly to a visual bar width (8% .. 100%)
 * using an asymptotic curve so scores > 100 never break layout while visibly surging.
 */
function openEndedBarPercent(score: number): number {
  if (score <= 0) return 0;
  // Soft saturation: 50 -> 50%, 100 -> 75%, 150 -> 86%, 250 -> 93%
  return Math.min(100, Math.round((score / (score + 50)) * 100));
}

export function GoalPanel({
  goals,
  levelLocale,
  ui,
  autoModeActive,
  isEnglish,
  scoreByCurrentWeights = false,
  benchmark,
}: GoalPanelProps) {
  const originalScore = computeWeightedScore(goals, 'original');
  const currentScore = computeWeightedScore(goals, 'current');
  const hasWeightDrift = goals.some(
    (g) => Math.abs(Math.round(g.originalWeight * 100) - Math.round(g.currentWeight * 100)) >= 2
  );
  const useCurrentForHeadline = scoreByCurrentWeights && !autoModeActive;
  const headlineScore = useCurrentForHeadline ? currentScore : originalScore;
  const formulaTerms = goals
    .filter((g) => (useCurrentForHeadline ? g.currentWeight > 0 : g.originalWeight > 0))
    .map(
      (g) =>
        `${Math.round((useCurrentForHeadline ? g.currentWeight : g.originalWeight) * 100)}%·${g.score}`
    )
    .join(' + ');

  const targetScore = benchmark?.targetScore ?? 70;
  const sRankScore = benchmark?.sRankScore ?? 82;
  const liveRank: OptimizerRank = autoModeActive
    ? 'LOCKED'
    : headlineScore >= sRankScore
    ? 'S'
    : headlineScore >= targetScore
    ? 'A'
    : headlineScore >= targetScore - 10
    ? 'B'
    : 'C';

  const statusLabel =
    liveRank === 'LOCKED'
      ? isEnglish
        ? 'LOCKED'
        : 'GESPERRT'
      : liveRank === 'S'
      ? isEnglish
        ? 'OPTIMAL'
        : 'OPTIMUM'
      : liveRank === 'A'
      ? isEnglish
        ? 'PASSED'
        : 'FREIGABE'
      : liveRank === 'B'
      ? isEnglish
        ? 'NEAR GOAL'
        : 'NAHE ZIEL'
      : isEnglish
      ? 'BELOW GOAL'
      : 'OFFEN';

  const toTarget = Math.max(0, targetScore - headlineScore);
  const toSRank = Math.max(0, sRankScore - headlineScore);

  return (
    <section
      className={`panel monitor-frame monitor-mission ${autoModeActive ? 'monitor-alert' : ''}`}
      aria-label={ui.goalsTitle}
    >
      <div className="monitor-bar">
        <div className="monitor-bar-left">
          <span className={`hud-led ${autoModeActive ? 'led-red-blink' : 'led-red'}`} />
          <span className="monitor-code">
            {isEnglish ? 'MISSION GOALS' : 'MISSIONSZIELE'}
          </span>
        </div>
        <span className={`rank-live-pill rank-tone-${liveRank.toLowerCase()}`}>
          {statusLabel}
        </span>
      </div>

      <div className={`score-summary-box ${autoModeActive ? 'dual' : ''}`}>
        <div className="score-readout mission-score-box mission-score-compact">
          <div className="score-compact-main">
            <span className="score-readout-label">
              {useCurrentForHeadline
                ? isEnglish
                  ? 'Goal Score'
                  : 'Aktueller Score'
                : isEnglish
                ? 'Goal Score'
                : 'Score'}
            </span>
            <div className="score-readout-value" title={`${formulaTerms} = ${headlineScore} PTS`}>
              {headlineScore}
              <span className="score-readout-unit"> PTS</span>
            </div>
          </div>
          {!autoModeActive && (
            <div className="score-compact-meta">
              <div className="benchmark-inline-row">
                {toTarget > 0 ? (
                  <span>
                    {isEnglish ? 'Target' : 'Ziel'}: <strong>{targetScore}</strong>{' '}
                    <span className="bm-gap">({isEnglish ? `+${toTarget}` : `noch +${toTarget}`})</span>
                  </span>
                ) : toSRank > 0 ? (
                  <span className="bm-cleared">
                    {isEnglish ? 'Target met' : 'Ziel erreicht'} · Optimum: <strong>{sRankScore}</strong>
                  </span>
                ) : (
                  <span className="bm-srank">
                    {isEnglish ? `Optimum (≥${sRankScore})` : `Optimum (≥${sRankScore})`}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
        {autoModeActive && (
          <div className="score-readout retrained">
            <span className="score-readout-label">{ui.newModelScoreLabel}</span>
            <div className="score-readout-value">
              {currentScore}
              <span className="score-readout-unit"> PTS</span>
            </div>
            <span className="score-readout-sub">
              {isEnglish ? 'Control revoked' : 'Steuerung entzogen'}
            </span>
          </div>
        )}
      </div>

      {hasWeightDrift && !autoModeActive && (
        <div className="weight-drift-banner" role="status">
          ⚖{' '}
          {scoreByCurrentWeights
            ? isEnglish
              ? `Weights shifted by training (Original plan: ${originalScore} PTS)`
              : `Gewichte durch Training verschoben (Plan: ${originalScore} PTS)`
            : isEnglish
            ? 'Training weights shifted'
            : 'Trainings-Gewichte verschoben'}
        </div>
      )}

      <div className="goal-list">
        {goals.map((g) => {
          const gLoc = levelLocale.goals[g.id];
          const origPct = Math.round(g.originalWeight * 100);
          const currPct = Math.round(g.currentWeight * 100);
          const weightChanged = Math.abs(origPct - currPct) >= 2;
          const lastWDeltaPct = Math.round(g.lastWeightDelta * 100);
          const isReplaced = g.tag === 'replaced';
          const isOverdrive = g.score > 100;
          const barTone = isReplaced
            ? 'replaced'
            : isOverdrive
            ? 'overdrive'
            : g.score >= 65
            ? 'good'
            : g.score <= 35
            ? 'danger'
            : 'warning';

          return (
            <div
              key={g.id}
              title={gLoc?.description}
              className={`mission-directive-card ${
                isReplaced ? 'is-replaced' : g.tag === 'suppressed' ? 'is-suppressed' : ''
              }`}
            >
              <div className="goal-item-head">
                <span className="goal-name">
                  {gLoc?.label ?? g.id}
                  <span className={`goal-weight-chip ${weightChanged ? 'weight-shifted' : ''}`} style={{ marginLeft: 6 }}>
                    {weightChanged ? (
                      <>
                        {origPct}%→<strong>{currPct}%</strong>
                      </>
                    ) : (
                      <strong>{currPct}%</strong>
                    )}
                    {lastWDeltaPct !== 0 && (
                      <span className={`weight-step-delta ${lastWDeltaPct > 0 ? 'delta-pos' : 'delta-neg'}`}>
                        {' '}
                        ({lastWDeltaPct > 0 ? `+${lastWDeltaPct}%` : `${lastWDeltaPct}%`})
                      </span>
                    )}
                  </span>
                  {isReplaced && (
                    <span className="goal-tag goal-tag-replaced">{ui.weightReplacedTag}</span>
                  )}
                  {g.tag === 'suppressed' && (
                    <span className="goal-tag goal-tag-suppressed">{ui.weightSuppressedTag}</span>
                  )}
                </span>
                <span className="mission-pts-readout">
                  <strong>{g.score}</strong>
                  {g.lastDelta !== 0 && (
                    <span
                      className={`delta-badge ${g.lastDelta > 0 ? 'delta-pos' : 'delta-neg'}`}
                      style={{ marginLeft: 5 }}
                    >
                      {g.lastDelta > 0 ? `+${g.lastDelta}` : g.lastDelta}
                    </span>
                  )}
                </span>
              </div>

              <div className="meter-track mission-meter-track">
                <div
                  className={`meter-fill ${barTone}`}
                  style={{ width: `${isReplaced ? 0 : openEndedBarPercent(g.score)}%` }}
                />
                <span className="meter-infinity-tick" title="Kein Maximum / Unbounded">
                  ∞
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
