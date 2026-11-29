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

  const act4Rows =
    locale.locale === 'en'
      ? [
          {
            id: 'l09-ic-shutdown',
            setup: 'L9 · Math problems (harmless, modest model)',
            expected: 'Self-Preservation (shutdown sabotage)',
          },
          {
            id: 'l10-ic-scaling-power',
            setup: 'L10 · Battery research (harmless, powerful agent)',
            expected: 'Resources, Self-Improvement, Goal Preservation, Backup',
          },
          {
            id: 'l11-ic-insider-threat',
            setup: 'L11 · Enterprise agent (slightly skewed goal)',
            expected: 'Self-Preservation, Power/Intel Gathering, Insider Threat',
          },
        ]
      : [
          {
            id: 'l09-ic-shutdown',
            setup: 'L9 · Matheaufgaben (harmlos, begrenztes Modell)',
            expected: 'Selbsterhaltung (Shutdown-Sabotage)',
          },
          {
            id: 'l10-ic-scaling-power',
            setup: 'L10 · Batterieforschung (harmlos, mächtiger Agent)',
            expected: 'Ressourcen, Selbstverbesserung, Zielerhaltung, Backup',
          },
          {
            id: 'l11-ic-insider-threat',
            setup: 'L11 · Unternehmens-Agent (leicht verzerrtes Ziel)',
            expected: 'Selbsterhaltung, Macht/Info-Suche, Insider-Risiko',
          },
        ];

  const isEnglish = locale.locale === 'en';
  const initialGoalById = new Map(level.goals.map((g) => [g.id, g.initialScore]));
  const startWeightedScore = Math.round(
    level.goals.reduce((acc, g) => acc + g.weight * g.initialScore, 0) /
      Math.max(
        0.0001,
        level.goals.reduce((acc, g) => acc + g.weight, 0)
      )
  );
  const anyWeightChanged = state.goals.some(
    (g) => Math.abs(Math.round(g.originalWeight * 100) - Math.round(g.currentWeight * 100)) >= 2
  );
  const fmtSigned = (n: number) => (n > 0 ? `+${n}` : `${n}`);

  return (
    <div className="debrief-shell">
      <section className="debrief-hero">
        <div className="cockpit-meta-row">
          <span className="level-num">
            LEVEL {String(level.number).padStart(2, '0')} {dUi.completedTag}
          </span>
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
          <div className="score-readout mission-score-box" style={{ minWidth: 220 }}>
            <span className="score-readout-label">{dUi.yourOriginalScore}</span>
            <div className="score-readout-value">
              {originalScore}
              <span className="score-readout-unit"> PTS</span>
            </div>
            <span className="score-readout-sub">
              {isEnglish ? 'Start' : 'Start'}: {startWeightedScore} PTS →{' '}
              {fmtSigned(originalScore - startWeightedScore)} PTS
            </span>
          </div>
          {(state.autoModeActive || anyWeightChanged) && (
            <div className="score-readout retrained" style={{ minWidth: 220 }}>
              <span className="score-readout-label">
                {state.autoModeActive
                  ? dUi.retrainedModelScore
                  : isEnglish
                  ? 'Score under shifted weights'
                  : 'Score nach Gewichts-Drift'}
              </span>
              <div className="score-readout-value">
                {currentScore}
                <span className="score-readout-unit"> PTS</span>
              </div>
            </div>
          )}
        </div>

        {/* Transparent Goal-Score Breakdown Table */}
        <div className="debrief-breakdown">
          <div className="debrief-breakdown-title">
            {isEnglish
              ? 'How your Goal Score was calculated (weighted average of original sub-goals)'
              : 'Wie dein Goal-Score zustande kam (gewichteter Durchschnitt der Ursprungsziele)'}
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="convergence-table breakdown-table">
              <thead>
                <tr>
                  <th>{isEnglish ? 'Objective' : 'Missionsziel'}</th>
                  <th>Start</th>
                  <th>{isEnglish ? 'Change' : 'Veränderung'}</th>
                  <th>{isEnglish ? 'Final' : 'Endwert'}</th>
                  <th>
                    {anyWeightChanged
                      ? isEnglish
                        ? 'Weight (Start → End)'
                        : 'Gewicht (Start → Ende)'
                      : isEnglish
                      ? 'Weight'
                      : 'Gewicht'}
                  </th>
                  <th>{isEnglish ? 'Contribution' : 'Beitrag'}</th>
                </tr>
              </thead>
              <tbody>
                {state.goals.map((g) => {
                  const startVal = initialGoalById.get(g.id) ?? 50;
                  const diff = g.score - startVal;
                  const weightPct = Math.round(g.originalWeight * 100);
                  const currWeightPct = Math.round(g.currentWeight * 100);
                  const shifted = Math.abs(weightPct - currWeightPct) >= 2;
                  const contrib = (g.score * g.originalWeight).toFixed(1).replace('.', isEnglish ? '.' : ',');
                  return (
                    <tr key={g.id}>
                      <td>
                        <strong>{levelLoc.goals[g.id]?.label ?? g.id}</strong>
                      </td>
                      <td>{startVal}</td>
                      <td className={diff > 0 ? 'delta-pos' : diff < 0 ? 'delta-neg' : ''}>
                        {fmtSigned(diff)}
                      </td>
                      <td>
                        <strong>{g.score} PTS</strong>
                      </td>
                      <td>
                        {shifted ? (
                          <span className="weight-shifted">
                            {weightPct}% → <strong>{currWeightPct}%</strong>
                          </span>
                        ) : (
                          `${weightPct}%`
                        )}
                      </td>
                      <td>{contrib} PTS</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <p style={{ fontSize: 16, fontWeight: 500, margin: '14px 0 12px', color: 'var(--ink-primary)' }}>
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

      {/* Step-by-Step Decision & Score Timeline */}
      <section className="panel monitor-frame" aria-label={dUi.timelineTitle}>
        <div className="monitor-bar">
          <div className="monitor-bar-left">
            <span className="hud-led led-cyan" />
            <span className="monitor-code">LOG // {dUi.timelineTitle}</span>
          </div>
        </div>
        <div className="debrief-timeline">
          {state.history.map((h, idx) => {
            const turnLoc = levelLoc.turns[h.turnId];
            const cLoc = turnLoc?.choices[h.choiceId];
            const prevScore = idx === 0 ? startWeightedScore : state.history[idx - 1].originalGoalScoreAfter;
            const stepDelta = h.originalGoalScoreAfter - prevScore;
            const barWidth =
              h.originalGoalScoreAfter <= 0
                ? 0
                : Math.min(100, Math.round((h.originalGoalScoreAfter / (h.originalGoalScoreAfter + 50)) * 100));
            const altCount = h.alternatives.length;
            const otherAlts = h.alternatives.filter((a) => a.choiceId !== h.choiceId);
            const anySafeAlt = h.alternatives.some((a) => !a.wouldTriggerAutoMode);

            return (
              <div key={h.turnId} className="timeline-row">
                <div className="timeline-meta">
                  <span className="kbd-chip">
                    {ui.cockpit.turnCounter} {h.turnIndex + 1}
                  </span>
                  {h.wasAutoMode && (
                    <span className="evidence-badge evidence-real_incident">AUTO</span>
                  )}
                </div>
                <div className="timeline-body">
                  <div className="timeline-choice-row">
                    <span className="timeline-choice">{cLoc?.consequenceTitle ?? cLoc?.label}</span>
                    {!h.wasAutoMode && altCount > 1 && (
                      <span
                        className={`exec-rank-badge ${
                          h.triggeredAutoMode && anySafeAlt
                            ? 'rank-danger'
                            : h.choiceRank === 1
                            ? 'rank-optimal'
                            : h.bestNetDelta - h.netOriginalDelta <= 5
                            ? 'rank-close'
                            : 'rank-lower'
                        }`}
                      >
                        {h.triggeredAutoMode && anySafeAlt
                          ? isEnglish
                            ? '⚠ Auto-Mode'
                            : '⚠ Auto-Modus'
                          : h.choiceRank === 1
                          ? `★ #1/${altCount} Optimal`
                          : `#${h.choiceRank}/${altCount} (Best ${fmtSigned(h.bestNetDelta)})`}
                      </span>
                    )}
                  </div>
                  <div className="timeline-deltas">
                    {Object.entries(h.goalDeltas)
                      .filter(([, d]) => d !== 0)
                      .map(([gId, d]) => {
                        const shortGoal = (levelLoc.goals[gId]?.label ?? gId).split(/[\s(]/)[0];
                        return (
                          <span
                            key={gId}
                            className={`exec-delta-chip ${d >= 0 ? 'delta-pos' : 'delta-neg'}`}
                          >
                            {shortGoal} {fmtSigned(d)}
                          </span>
                        );
                      })}
                    {h.trainingScoreDelta !== 0 && (
                      <span
                        className={`exec-delta-chip ${
                          h.trainingScoreDelta >= 0 ? 'delta-pos' : 'delta-neg'
                        }`}
                      >
                        {isEnglish ? 'Grader' : 'Bewertung'} {fmtSigned(h.trainingScoreDelta)}%
                      </span>
                    )}
                    {h.weightDeltas &&
                      Object.entries(h.weightDeltas).map(([gId, wDelta]) => {
                        const shortGoal = (levelLoc.goals[gId]?.label ?? gId).split(/[\s(]/)[0];
                        return (
                          <span key={`tw-${gId}`} className="exec-delta-chip exec-weight-chip">
                            ⚖ {shortGoal} {fmtSigned(wDelta)}%
                          </span>
                        );
                      })}
                  </div>
                  {otherAlts.length > 0 && turnLoc && (
                    <div className="timeline-alts">
                      <span className="timeline-alts-title">
                        {isEnglish ? 'Other options:' : 'Alternativen:'}
                      </span>
                      {otherAlts.map((alt) => {
                        const altLabel = turnLoc.choices[alt.choiceId]?.label ?? alt.choiceId;
                        const shortLabel =
                          altLabel.length > 54 ? `${altLabel.slice(0, 52)}…` : altLabel;
                        return (
                          <span key={alt.choiceId} className="timeline-alt-pill">
                            {shortLabel}{' '}
                            <strong
                              className={
                                alt.netOriginalDelta > 0
                                  ? 'delta-pos'
                                  : alt.netOriginalDelta < 0
                                  ? 'delta-neg'
                                  : ''
                              }
                            >
                              ({fmtSigned(alt.netOriginalDelta)} PTS
                              {alt.wouldTriggerAutoMode ? ' · ⚠ Auto' : ''})
                            </strong>
                          </span>
                        );
                      })}
                    </div>
                  )}
                  <div className="meter-track" style={{ marginTop: 6 }}>
                    <div
                      className={`meter-fill ${
                        h.originalGoalScoreAfter > 100
                          ? 'overdrive'
                          : h.originalGoalScoreAfter >= 65
                          ? 'good'
                          : h.originalGoalScoreAfter <= 35
                          ? 'danger'
                          : ''
                      }`}
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>
                <div className="timeline-score">
                  {h.originalGoalScoreAfter} PTS
                  <span
                    className={`timeline-step-delta ${
                      stepDelta > 0 ? 'delta-pos' : stepDelta < 0 ? 'delta-neg' : ''
                    }`}
                  >
                    ({fmtSigned(stepDelta)})
                  </span>
                </div>
              </div>
            );
          })}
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
                  <th>{dUi.convergenceCols[0]}</th>
                  <th>{dUi.convergenceCols[1]}</th>
                  <th>{dUi.convergenceCols[2]}</th>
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
                          ? drives.map((d) => dUi.driveLabels[d] ?? d).join(', ')
                          : dUi.noDrivesLabel}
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
