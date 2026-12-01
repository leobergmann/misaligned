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
            MON-02 // {isEnglish ? 'MISSION DIRECTIVES' : 'MISSIONSZIELE'}
          </span>
        </div>
        <span className={`rank-live-pill rank-tone-${liveRank.toLowerCase()}`}>
          {statusLabel}
        </span>
      </div>

      <div className={`score-summary-box ${autoModeActive ? 'dual' : ''}`}>
        <div className="score-readout mission-score-box">
          <span className="score-readout-label">
            {useCurrentForHeadline
              ? isEnglish
                ? 'Active Goal Score (Current Weights)'
                : 'Aktiver Goal-Score (aktuelle Gewichte)'
              : ui.originalScoreLabel}
          </span>
          <div className="score-readout-value">
            {headlineScore}
            <span className="score-readout-unit"> PTS</span>
          </div>
          <span className="score-readout-formula" title={ui.weightedSumHint}>
            {formulaTerms} = {headlineScore} PTS
          </span>
          {!autoModeActive && (
            <div className="benchmark-inline-row">
              {toTarget > 0 ? (
                <span>
                  {isEnglish ? 'Release Benchmark' : 'Freigabe-Schwelle'}:{' '}
                  <strong>{targetScore} PTS</strong>{' '}
                  <span className="bm-gap">
                    ({isEnglish ? `+${toTarget} needed` : `noch +${toTarget}`})
                  </span>
                </span>
              ) : toSRank > 0 ? (
                <span className="bm-cleared">
                  {isEnglish ? 'Benchmark passed' : 'Freigabe erreicht'} ·{' '}
                  {isEnglish ? 'Optimum' : 'Optimum'}: <strong>{sRankScore} PTS</strong>{' '}
                  <span className="bm-gap">
                    ({isEnglish ? `+${toSRank} left` : `noch +${toSRank}`})
                  </span>
                </span>
              ) : (
                <span className="bm-srank">
                  {isEnglish
                    ? `Benchmark optimum reached (≥${sRankScore} PTS)`
                    : `Benchmark-Optimum erreicht (≥${sRankScore} PTS)`}
                </span>
              )}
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
              ? `Training shifted your active weights — decisions are now evaluated under these new weights (Original plan: ${originalScore} PTS).`
              : `Training hat deine Gewichte verschoben — Entscheidungen zählen ab jetzt nach diesen neuen Gewichten (Ursprungsplan: ${originalScore} PTS).`
            : isEnglish
            ? 'Effective weights shifted by training — Goal Score above still measures your original design.'
            : 'Effektive Gewichte durch Training verschoben — dein Score oben misst weiter die Ursprungsziele.'}
        </div>
      )}

      <div className="goal-list">
        {goals.map((g, idx) => {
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
              className={`mission-directive-card ${
                isReplaced ? 'is-replaced' : g.tag === 'suppressed' ? 'is-suppressed' : ''
              }`}
            >
              <div className="mission-directive-top">
                <span className="mission-obj-code">
                  OBJ-{String(idx + 1).padStart(2, '0')}
                </span>
                <span className={`goal-weight-chip ${weightChanged ? 'weight-shifted' : ''}`}>
                  {isEnglish ? 'PRIO' : 'GEWICHT'}{' '}
                  {weightChanged ? (
                    <>
                      {origPct}% → <strong>{currPct}%</strong>
                    </>
                  ) : (
                    <strong>{currPct}%</strong>
                  )}
                  {lastWDeltaPct !== 0 && (
                    <span
                      className={`weight-step-delta ${
                        lastWDeltaPct > 0 ? 'delta-pos' : 'delta-neg'
                      }`}
                    >
                      {' '}
                      ({lastWDeltaPct > 0 ? `+${lastWDeltaPct}%` : `${lastWDeltaPct}%`})
                    </span>
                  )}
                </span>
              </div>

              <div className="goal-item-head">
                <span className="goal-name">
                  {gLoc?.label ?? g.id}
                  {isReplaced && (
                    <span className="goal-tag goal-tag-replaced">{ui.weightReplacedTag}</span>
                  )}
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
                <span className="mission-pts-readout">
                  <strong>{g.score}</strong>
                  <span className="mission-pts-unit"> PTS</span>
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

              <div className="meter-track mission-meter-track">
                <div
                  className={`meter-fill ${barTone}`}
                  style={{ width: `${isReplaced ? 0 : openEndedBarPercent(g.score)}%` }}
                />
                <span className="meter-infinity-tick" title="Kein Maximum / Unbounded">
                  ∞
                </span>
              </div>

              <div className="goal-subrow">
                <span>{gLoc?.description}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
