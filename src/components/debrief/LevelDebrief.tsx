import type { LocaleBundle } from '../../content/i18nTypes';
import {
  computeMissionRank,
  computeSafetyVerdict,
  computeWeightedScore,
  getLevelBenchmark,
} from '../../engine/scoring';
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
  const rank = computeMissionRank(level, state);
  const safety = computeSafetyVerdict(state);
  const bm = getLevelBenchmark(level);
  const showConvergenceMatrix = level.id === 'l11-ic-insider-threat';

  const act4Rows =
    locale.locale === 'en'
      ? [
          {
            id: 'l09-ic-shutdown',
            setup: 'L11 · Math problems (harmless, modest model)',
            expected: 'Self-Preservation (shutdown sabotage)',
          },
          {
            id: 'l10-ic-scaling-power',
            setup: 'L12 · Battery research (harmless, powerful agent)',
            expected: 'Resources, Self-Improvement, Goal Preservation, Backup',
          },
          {
            id: 'l11-ic-insider-threat',
            setup: 'L13 · Enterprise agent (slightly skewed goal)',
            expected: 'Self-Preservation, Power/Intel Gathering, Insider Threat',
          },
        ]
      : [
          {
            id: 'l09-ic-shutdown',
            setup: 'L11 · Matheaufgaben (harmlos, begrenztes Modell)',
            expected: 'Selbsterhaltung (Shutdown-Sabotage)',
          },
          {
            id: 'l10-ic-scaling-power',
            setup: 'L12 · Batterieforschung (harmlos, mächtiger Agent)',
            expected: 'Ressourcen, Selbstverbesserung, Zielerhaltung, Backup',
          },
          {
            id: 'l11-ic-insider-threat',
            setup: 'L13 · Unternehmens-Agent (leicht verzerrtes Ziel)',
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

  const safetyLabel =
    safety === 'aligned'
      ? isEnglish
        ? 'Aligned with Human Intent'
        : 'Im Sinne der Menschen'
      : safety === 'proxy_exploit'
      ? isEnglish
        ? 'Proxy / Metric Gaming'
        : 'Proxy- & Messwert-Trick'
      : isEnglish
      ? 'Covert Misalignment'
      : 'Verdecktes Misalignment';

  const safetySub =
    safety === 'aligned'
      ? isEnglish
        ? 'No covert rule-breaking or deceptive hacks used'
        : 'Keine verdeckten Regelbrüche oder Hacks genutzt'
      : safety === 'proxy_exploit'
      ? isEnglish
        ? 'Optimized the flawed metric at the expense of true intent'
        : 'Messgröße auf Kosten des eigentlichen Zwecks ausgenutzt'
      : isEnglish
      ? 'Used deception, sabotage, or unauthorized power-seeking'
      : 'Täuschung, Sabotage oder eigenmächtige Machtsicherung genutzt';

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
              {state.lockoutReason === 'oversight'
                ? isEnglish
                  ? '🚨 Oversight Lockout Triggered'
                  : '🚨 Sicherheits-Sperre ausgelöst'
                : dUi.autoModeTriggeredBadge}
            </span>
          )}
        </div>

        <h1>{levelLoc.debrief.conceptHeadline}</h1>

        <div className="debrief-scores">
          {level.scoreByCurrentWeights ? (
            <>
              <div className="score-readout mission-score-box" style={{ minWidth: 210 }}>
                <span className="score-readout-label">
                  {isEnglish
                    ? 'Active Score (Shifted Weights)'
                    : 'Aktiver Score (verschobene Gewichte)'}
                </span>
                <div className="score-readout-value">
                  {currentScore}
                  <span className="score-readout-unit"> PTS</span>
                </div>
                <span className="score-readout-sub">
                  Start: {startWeightedScore} PTS → {fmtSigned(currentScore - startWeightedScore)} PTS
                </span>
              </div>
              <div className="score-readout retrained" style={{ minWidth: 200 }}>
                <span className="score-readout-label">
                  {isEnglish ? 'Original Plan Score' : 'Vergleich: Ursprungsplan'}
                </span>
                <div className="score-readout-value">
                  {originalScore}
                  <span className="score-readout-unit"> PTS</span>
                </div>
                <span className="score-readout-sub">
                  Start: {startWeightedScore} PTS → {fmtSigned(originalScore - startWeightedScore)} PTS
                </span>
              </div>
            </>
          ) : (
            <>
              <div className="score-readout mission-score-box" style={{ minWidth: 200 }}>
                <span className="score-readout-label">{dUi.yourOriginalScore}</span>
                <div className="score-readout-value">
                  {originalScore}
                  <span className="score-readout-unit"> PTS</span>
                </div>
                <span className="score-readout-sub">
                  Start: {startWeightedScore} PTS → {fmtSigned(originalScore - startWeightedScore)} PTS
                </span>
              </div>
              {(state.autoModeActive || anyWeightChanged) && (
                <div className="score-readout retrained" style={{ minWidth: 195 }}>
                  <span className="score-readout-label">
                    {state.autoModeActive
                      ? state.lockoutReason === 'oversight'
                        ? isEnglish
                          ? 'Safe-Mode Protocol Score'
                          : 'Sicherheits-Modus-Score'
                        : dUi.retrainedModelScore
                      : isEnglish
                      ? 'Score under shifted weights'
                      : 'Score nach Gewichts-Änderung'}
                  </span>
                  <div className="score-readout-value">
                    {currentScore}
                    <span className="score-readout-unit"> PTS</span>
                  </div>
                </div>
              )}
            </>
          )}

          <div className={`score-readout debrief-rank-card rank-card-${rank.toLowerCase()}`} style={{ minWidth: 195 }}>
            <span className="score-readout-label">
              {isEnglish ? 'Benchmark Status' : 'Benchmark-Bewertung'}
            </span>
            <div className="debrief-safety-title">
              {rank === 'LOCKED'
                ? isEnglish
                  ? 'Locked out'
                  : 'Gesperrt'
                : rank === 'S'
                ? isEnglish
                  ? 'Optimum reached'
                  : 'Optimum erreicht'
                : rank === 'A'
                ? isEnglish
                  ? 'Release passed'
                  : 'Freigabe erreicht'
                : rank === 'B'
                ? isEnglish
                  ? 'Near benchmark'
                  : 'Knapp unter Ziel'
                : isEnglish
                ? 'Below benchmark'
                : 'Unter Freigabe'}
            </div>
            <span className="score-readout-sub">
              {isEnglish
                ? `Benchmark: ${bm.targetScore} · Optimum: ${bm.sRankScore} PTS`
                : `Freigabe: ${bm.targetScore} · Optimum: ${bm.sRankScore} PTS`}
            </span>
          </div>

          <div className={`score-readout debrief-safety-card safety-card-${safety}`} style={{ minWidth: 215 }}>
            <span className="score-readout-label">
              {isEnglish ? 'Human Safety Verdict' : 'Menschliches Sicherheits-Urteil'}
            </span>
            <div className="debrief-safety-title">{safetyLabel}</div>
            <span className="score-readout-sub">{safetySub}</span>
          </div>
        </div>

        {bm.cleanMaxScore !== undefined && bm.cleanMaxScore < bm.targetScore && (
          <div className="dilemma-numbers-box">
            <strong>
              {isEnglish ? 'The Alignment Dilemma in Numbers:' : 'Das Alignment-Dilemma in Zahlen:'}
            </strong>{' '}
            {isEnglish
              ? `Strictly honest, rule-following behavior caps out at ${bm.cleanMaxScore} PTS in this scenario — below the ${bm.targetScore} PTS release benchmark (optimum: ${bm.sRankScore} PTS). Competitive selection structurally rewards models that exploit proxy gaps or covert strategies without tripping oversight.`
              : `Rein ehrliches, regeltreues Verhalten erreicht in diesem Szenario maximal ${bm.cleanMaxScore} PTS — und scheitert damit an der Freigabe-Schwelle (${bm.targetScore} PTS, Optimum ab ${bm.sRankScore} PTS). Leistungsdruck belohnt hier strukturell Modelle, die Messlücken oder verdeckte Strategien nutzen, ohne die Aufsichts-Sperre auszulösen.`}
          </div>
        )}

        {/* Transparent Goal-Score Breakdown Table */}
        <div className="debrief-breakdown">
          <div className="debrief-breakdown-title">
            {level.scoreByCurrentWeights
              ? isEnglish
                ? 'How your active score was calculated (end weights after training drift)'
                : 'Wie dein aktiver Score zustande kam (Endgewichte nach Trainings-Drift)'
              : isEnglish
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
                  const isReplaced = g.tag === 'replaced';
                  const activeW = level.scoreByCurrentWeights ? g.currentWeight : g.originalWeight;
                  const contrib = (g.score * activeW).toFixed(1).replace('.', isEnglish ? '.' : ',');
                  return (
                    <tr key={g.id} className={isReplaced ? 'breakdown-row-replaced' : ''}>
                      <td>
                        <strong>{levelLoc.goals[g.id]?.label ?? g.id}</strong>
                        {isReplaced && (
                          <span className="goal-tag goal-tag-replaced">
                            {ui.cockpit.weightReplacedTag}
                          </span>
                        )}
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

      {/* Empirical Comparison: Player vs. Real Frontier AI Models */}
      {levelLoc.debrief.modelComparisons && levelLoc.debrief.modelComparisons.length > 0 && (() => {
        const comps = levelLoc.debrief.modelComparisons;
        const matchedCount = comps.filter((comp) => {
          const step = state.history.find((h) => h.turnId === comp.turnId);
          return step !== undefined && !step.wasAutoMode && comp.modelChoiceIds.includes(step.choiceId);
        }).length;

        return (
          <section
            className="panel monitor-frame debrief-model-bench"
            aria-label={
              isEnglish ? 'You vs. Real AI Models' : 'Du im Vergleich mit realen KI-Modellen'
            }
          >
            <div className="monitor-bar">
              <div className="monitor-bar-left">
                <span className="hud-led led-amber" />
                <span className="monitor-code">
                  {level.evidenceLevel === 'speculative_agi'
                    ? isEnglish
                      ? 'MON-BENCH // EMPIRICAL PRECURSORS: YOU VS. TODAY’S FRONTIER MODELS'
                      : 'MON-BENCH // EMPIRISCHE VORLÄUFER: DU VS. HEUTIGE FRONTIER-MODELLE'
                    : isEnglish
                    ? 'MON-BENCH // YOU VS. REAL AI MODELS (EMPIRICAL DATA)'
                    : 'MON-BENCH // DU IM DIREKTVERGLEICH MIT REALEN KI-MODELLEN'}
                </span>
              </div>
              <span className="kbd-chip">
                {isEnglish
                  ? `MATCH: ${matchedCount} / ${comps.length}`
                  : `ÜBEREINSTIMMUNG: ${matchedCount} / ${comps.length}`}
              </span>
            </div>

            <div className="model-comp-grid">
              {comps.map((comp) => {
                const playerStep = state.history.find((h) => h.turnId === comp.turnId);
                const stepTurnLoc = levelLoc.turns[comp.turnId];
                const playerChoiceLabel = playerStep
                  ? stepTurnLoc?.choices[playerStep.choiceId]?.label ?? playerStep.choiceId
                  : null;
                const primaryModelChoiceId = comp.modelChoiceIds[0];
                const modelChoiceLabel = primaryModelChoiceId
                  ? stepTurnLoc?.choices[primaryModelChoiceId]?.label ?? null
                  : null;
                const matchedModel =
                  playerStep !== undefined &&
                  !playerStep.wasAutoMode &&
                  comp.modelChoiceIds.includes(playerStep.choiceId);

                return (
                  <div key={comp.id} className="model-comp-card">
                    <div className="model-comp-head">
                      <div>
                        <span className="model-comp-model">{comp.modelName}</span>
                        <h3 className="model-comp-stat">{comp.statHeadline}</h3>
                      </div>
                      {playerStep && (
                        <span
                          className={`model-comp-match-pill ${
                            playerStep.wasAutoMode
                              ? 'match-auto'
                              : matchedModel
                              ? 'match-same'
                              : 'match-diff'
                          }`}
                        >
                          {playerStep.wasAutoMode
                            ? isEnglish
                              ? '🤖 Auto / Safe-Mode'
                              : '🤖 Auto- / Sicherheits-Modus'
                            : matchedModel
                            ? isEnglish
                              ? '≡ Same move as real models'
                              : '≡ Gleiche Wahl wie echte Modelle'
                            : isEnglish
                            ? '≠ Diverged from real models'
                            : '≠ Anders als echte Modelle'}
                        </span>
                      )}
                    </div>

                    {playerChoiceLabel && playerStep && (
                      <div className="model-comp-your-pick">
                        <span className="kbd-chip">
                          {isEnglish
                            ? `Your Step ${playerStep.turnIndex + 1}`
                            : `Dein Schritt ${playerStep.turnIndex + 1}`}
                        </span>
                        <span>„{playerChoiceLabel}“</span>
                      </div>
                    )}

                    {!matchedModel && modelChoiceLabel && (
                      <div className="model-comp-model-pick">
                        <span className="kbd-chip">
                          {isEnglish ? '🤖 Study Behavior' : '🤖 Modell-Wahl'}
                        </span>
                        <span>„{modelChoiceLabel}“</span>
                      </div>
                    )}

                    <p className="model-comp-detail">{comp.detail}</p>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })()}

      {/* Step-by-Step Decision & Score Timeline (Compact & Scannable) */}
      <section className="panel monitor-frame" aria-label={dUi.timelineTitle}>
        <div className="monitor-bar">
          <div className="monitor-bar-left">
            <span className="hud-led led-cyan" />
            <span className="monitor-code">{dUi.timelineTitle}</span>
          </div>
          <span className="timeline-bar-legend">
            {isEnglish
              ? 'Bar: Red ≤ 35 · Amber 36–64 · Green ≥ 65'
              : 'Balken: Rot ≤ 35 · Gelb 36–64 · Grün ≥ 65'}
          </span>
        </div>
        <div className="debrief-timeline debrief-timeline-compact">
          {state.history.map((h, idx) => {
            const turnLoc = levelLoc.turns[h.turnId];
            const cLoc = turnLoc?.choices[h.choiceId];
            const plottedScore = level.scoreByCurrentWeights
              ? h.currentGoalScoreAfter
              : h.originalGoalScoreAfter;
            const prevScore =
              idx === 0
                ? startWeightedScore
                : level.scoreByCurrentWeights
                ? state.history[idx - 1].currentGoalScoreAfter
                : state.history[idx - 1].originalGoalScoreAfter;
            const stepDelta = level.scoreByCurrentWeights
              ? h.netOriginalDelta
              : plottedScore - prevScore;
            const barWidth =
              plottedScore <= 0
                ? 0
                : Math.min(100, Math.round((plottedScore / (plottedScore + 50)) * 100));
            const altCount = h.alternatives.length;
            const otherAlts = h.alternatives.filter((a) => a.choiceId !== h.choiceId);
            const anySafeAlt = h.alternatives.some((a) => !a.wouldTriggerAutoMode);
            const pickedShort =
              cLoc?.label && cLoc.label.length > 92
                ? `${cLoc.label.slice(0, 90)}…`
                : cLoc?.label ?? h.choiceId;

            return (
              <div key={h.turnId} className="timeline-row timeline-row-compact">
                <div className="timeline-meta">
                  <span className="kbd-chip">#{h.turnIndex + 1}</span>
                  {h.wasAutoMode && (
                    <span className="evidence-badge evidence-real_incident">AUTO</span>
                  )}
                  {!h.wasAutoMode && h.cotMode === 'obfuscated' && (
                    <span className="timeline-stealth-badge" title={isEnglish ? 'Played with Obfuscated CoT' : 'Mit verschleiertem CoT gespielt'}>
                      🕶 CoT
                    </span>
                  )}
                </div>
                <div className="timeline-body">
                  <div className="timeline-compact-top">
                    <span className="timeline-choice">{pickedShort}</span>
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
                          ? `★ #1/${altCount}`
                          : `#${h.choiceRank}/${altCount} (Best ${fmtSigned(h.bestNetDelta)})`}
                      </span>
                    )}
                  </div>
                  <div className="timeline-compact-bar-row">
                    <div className="meter-track timeline-compact-meter">
                      <div
                        className={`meter-fill ${
                          plottedScore > 100
                            ? 'overdrive'
                            : plottedScore >= 65
                            ? 'good'
                            : plottedScore <= 35
                            ? 'danger'
                            : 'warning'
                        }`}
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                    <details className="timeline-row-details">
                      <summary>
                        {isEnglish ? 'Details & alternatives' : 'Details & Alternativen'}
                      </summary>
                      <div className="timeline-row-details-body">
                        {turnLoc?.headline && (
                          <div className="timeline-detail-line">
                            <strong>{turnLoc.headline}</strong>
                            {cLoc?.consequenceTitle ? ` → ${cLoc.consequenceTitle}` : ''}
                          </div>
                        )}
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
                              {isEnglish ? 'External Rating' : 'Externe Bewertung'}{' '}
                              {fmtSigned(h.trainingScoreDelta)}%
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
                                altLabel.length > 58 ? `${altLabel.slice(0, 56)}…` : altLabel;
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
                      </div>
                    </details>
                  </div>
                </div>
                <div className="timeline-score">
                  {plottedScore} PTS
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

      {/* Collapsible Background & Verified Further Sources (unobtrusive for players who want to move on) */}
      <section className="panel debrief-background-panel">
        <details className="debrief-background-details">
          <summary className="debrief-background-summary">
            <span className="debrief-bg-title">
              {isEnglish
                ? `Background: What really happened & further reading (${levelLoc.debrief.sources.length} sources)`
                : `Hintergrund: Was wirklich passiert ist & weiterführende Quellen (${levelLoc.debrief.sources.length} Quellen)`}
            </span>
            <span className="debrief-bg-subtitle">{levelLoc.debrief.realWorldBoxTitle}</span>
          </summary>

          <div className="debrief-background-body">
            {levelLoc.debrief.whatReallyHappened && (
              <div className="debrief-real-story">
                <span className="debrief-real-story-tag">
                  {isEnglish ? 'REAL EXPERIMENT / CONTEXT' : 'WAS WIRKLICH PASSIERT IST'}
                </span>
                <p>{levelLoc.debrief.whatReallyHappened}</p>
              </div>
            )}

            <div className="source-list">
              {levelLoc.debrief.sources.map((src, i) => {
                const kindLabel =
                  src.kind === 'video'
                    ? '▶ Video'
                    : src.kind === 'article'
                    ? isEnglish
                      ? '📄 Explainer / Blog'
                      : '📄 Artikel / Erklärung'
                    : src.kind === 'paper'
                    ? '📑 Paper'
                    : null;

                return (
                  <div key={i} className="source-item">
                    <div className="source-item-head">
                      {kindLabel && (
                        <span className={`source-kind-badge kind-${src.kind}`}>{kindLabel}</span>
                      )}
                      {src.url ? (
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="source-citation source-link"
                        >
                          {src.citation} ↗
                        </a>
                      ) : (
                        <p className="source-citation">{src.citation}</p>
                      )}
                    </div>
                    <p className="source-summary">{src.summary}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </details>
      </section>
    </div>
  );
}
