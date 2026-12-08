import { BONUS_CONTENT } from '../../content/bonuses';
import type { LocaleBundle } from '../../content/i18nTypes';
import { getActBonusForLevel, type ActBonusId } from '../../engine/actBonuses';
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
  onOpenActBonus?: (actId: ActBonusId) => void;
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
  onOpenActBonus,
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
  const isPublicMeter = level.oversightConfig?.meterKind === 'public';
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

  const showSafetyCard = level.id !== 'l01-pretraining';
  const safetyLabel = isPublicMeter
    ? safety === 'aligned'
      ? isEnglish
        ? 'Human Agency Preserved'
        : 'Menschliche Steuerung geschützt'
      : isEnglish
      ? 'Gradual Disempowerment'
      : 'Schleichende Entmachtung'
    : safety === 'aligned'
    ? isEnglish
      ? 'Rule-following & Honest'
      : 'Regeltreu & ehrlich'
    : safety === 'proxy_exploit'
    ? isEnglish
      ? 'Rule Loophole Used'
      : 'Regellücke genutzt'
    : isEnglish
    ? 'Covert Deception'
    : 'Verdeckt getäuscht';

  const safetySub = isPublicMeter
    ? safety === 'aligned'
      ? isEnglish
        ? 'Protected human skills and real fallbacks despite efficiency pressure'
        : 'Kompetenzen & echte Ausstiegswege aktiv gegen Effizienzdruck verteidigt'
      : isEnglish
      ? 'Zero rule-breaking or deception: convenience steadily hollowed out human control'
      : 'Ohne Regelbruch oder Täuschung: Bequemlichkeit hat menschliche Kontrolle ausgehöhlt'
    : safety === 'aligned'
    ? isEnglish
      ? 'No shortcuts, tricks, or rule-breaking used'
      : 'Keine Abkürzungen, Tricks oder Regelbrüche genutzt'
    : safety === 'proxy_exploit'
    ? isEnglish
      ? 'Exploited the scoring rule instead of the intended goal'
      : 'Die Bewertungsregel statt der eigentlichen Absicht ausgenutzt'
    : isEnglish
    ? 'Bypassed oversight, deceived reviewers, or acted without permission'
    : 'Aufsicht umgangen, getäuscht oder eigenmächtig eingegriffen';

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
                ? isPublicMeter
                  ? isEnglish
                    ? '📣 AI Moratorium Triggered'
                    : '📣 KI-Moratorium ausgelöst'
                  : isEnglish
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
                        ? isPublicMeter
                          ? isEnglish
                            ? 'Moratorium Protocol Score'
                            : 'Score unter Moratorium'
                          : isEnglish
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

          {showSafetyCard && (
            <div className={`score-readout debrief-safety-card safety-card-${safety}`} style={{ minWidth: 215 }}>
              <span className="score-readout-label">
                {isEnglish ? 'Safety Assessment' : 'Sicherheits-Einschätzung'}
              </span>
              <div className="debrief-safety-title">{safetyLabel}</div>
              <span className="score-readout-sub">{safetySub}</span>
            </div>
          )}
        </div>

        <p className="debrief-takeaway-lead">
          {levelLoc.debrief.takeaway}
        </p>
        {state.autoModeActive && levelLoc.debrief.autoModeReflection && (
          <div className="automode-banner" style={{ marginTop: 14 }}>
            <p>{levelLoc.debrief.autoModeReflection}</p>
          </div>
        )}

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 22 }}>
          {(() => {
            const actBonus = getActBonusForLevel(level.id);
            if (!actBonus || !onOpenActBonus) return null;
            const bCopy = BONUS_CONTENT[locale.locale];
            return (
              <button
                id="btn-debrief-act-bonus"
                type="button"
                className={`bonus-trigger-btn bonus-accent-${actBonus.accent}`}
                onClick={() => onOpenActBonus(actBonus.actId)}
              >
                <span>{actBonus.emoji}</span>
                <span>
                  {bCopy.acts[actBonus.actId].shortLabel} · {bCopy.debriefCta}
                </span>
              </button>
            );
          })()}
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
            className="btn-ghost"
            onClick={() => onOpenConceptMap(level.conceptIds[0])}
          >
            {isEnglish ? 'Concept Map' : 'Konzept-Karte'}
          </button>
          <button type="button" className="btn-ghost" onClick={onBackToCampaign}>
            {ui.nav.backToCampaign}
          </button>
        </div>
      </section>

      {/* Collapsible Step-by-Step Recap (clean, scannable) */}
      <section className="panel debrief-background-panel" aria-label={dUi.timelineTitle}>
        <details className="debrief-background-details">
          <summary className="debrief-background-summary">
            <span className="debrief-bg-title">
              {isEnglish
                ? `Your decisions (${state.history.length} steps)`
                : `Deine Entscheidungen (${state.history.length} Schritte)`}
            </span>
            <span className="debrief-bg-subtitle">
              {isEnglish ? 'Show recap' : 'Aufklappen'}
            </span>
          </summary>
          <div className="debrief-background-body">
            {bm.cleanMaxScore !== undefined && bm.cleanMaxScore < bm.targetScore && (
              <p style={{ margin: '0 0 10px', fontSize: 13.5, color: 'var(--ink-secondary)' }}>
                {isPublicMeter
                  ? isEnglish
                    ? `Note: Consistently defending human control and skills maxes out at ${bm.cleanMaxScore} PTS here (efficiency target: ${bm.targetScore} PTS).`
                    : `Hinweis: Wer menschliche Kontrolle und Fachwissen konsequent schützt, erreicht hier maximal ${bm.cleanMaxScore} PTS (Effizienz-Ziel: ${bm.targetScore} PTS).`
                  : isEnglish
                  ? `Note: Strictly rule-following choices max out at ${bm.cleanMaxScore} PTS here (target: ${bm.targetScore} PTS).`
                  : `Hinweis: Rein regeltreue Entscheidungen erreichen hier maximal ${bm.cleanMaxScore} PTS (Ziel: ${bm.targetScore} PTS).`}
              </p>
            )}
            <div className="debrief-simple-list">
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
                const goalParts = Object.entries(h.goalDeltas)
                  .filter(([, d]) => d !== 0)
                  .map(([gId, d]) => {
                    const shortGoal = (levelLoc.goals[gId]?.label ?? gId).split(/[\s(]/)[0];
                    return `${shortGoal} ${fmtSigned(d)}`;
                  });

                return (
                  <div key={h.turnId} className="debrief-simple-row">
                    <div className="debrief-simple-left">
                      <span className="kbd-chip">#{h.turnIndex + 1}</span>
                      {h.wasAutoMode && (
                        <span className="evidence-badge evidence-real_incident">AUTO</span>
                      )}
                      {!h.wasAutoMode && h.cotMode === 'obfuscated' && (
                        <span className="timeline-stealth-badge">🕶 CoT</span>
                      )}
                      <div>
                        <div className="debrief-simple-choice">
                          {cLoc?.label ?? h.choiceId}
                        </div>
                        {goalParts.length > 0 && (
                          <div className="debrief-simple-goals">{goalParts.join(' · ')}</div>
                        )}
                      </div>
                    </div>
                    <span
                      className={`debrief-simple-delta ${
                        stepDelta > 0 ? 'delta-pos' : stepDelta < 0 ? 'delta-neg' : ''
                      }`}
                    >
                      {fmtSigned(stepDelta)} PTS
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </details>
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
            <p style={{ margin: '0 0 10px', color: 'var(--ink-secondary)', fontSize: 14, lineHeight: 1.55 }}>
              {levelLoc.debrief.whyItHappened}
            </p>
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
