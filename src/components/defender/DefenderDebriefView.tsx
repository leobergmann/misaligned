import { DEFENDER_MISSIONS } from '../../content';
import type { LocaleBundle } from '../../content/i18nTypes';
import {
  computeDefenderRank,
  computeDefenderScore,
  computeDefenderVerdict,
  type DefenderMissionDef,
  type DefenderRuntimeState,
} from '../../engine/defenderGame';

interface DefenderDebriefViewProps {
  mission: DefenderMissionDef;
  state: DefenderRuntimeState;
  locale: LocaleBundle;
  onReplay: () => void;
  onNextMission: (missionId: string) => void;
  onPlayCompanionLevel: (levelId: string) => void;
  onBackToHub: () => void;
}

export function DefenderDebriefView({
  mission,
  state,
  locale,
  onReplay,
  onNextMission,
  onPlayCompanionLevel,
  onBackToHub,
}: DefenderDebriefViewProps) {
  const isEnglish = locale.locale === 'en';
  const d = locale.defender;
  const mLoc = d.missions[mission.id];
  const finalScore = computeDefenderScore(state.goals);
  const rank = computeDefenderRank(mission, state);
  const verdict = computeDefenderVerdict(state);
  const verdictCopy = d.verdicts[verdict];

  const missionIdx = DEFENDER_MISSIONS.findIndex((m) => m.id === mission.id);
  const nextMission =
    missionIdx >= 0 && missionIdx + 1 < DEFENDER_MISSIONS.length
      ? DEFENDER_MISSIONS[missionIdx + 1]
      : null;

  const conceptLoc = locale.concepts[mission.conceptId];

  return (
    <div className="debrief-shell">
      <section className="debrief-hero defender-debrief-hero">
        <div className="cockpit-meta-row">
          <span className="level-num">
            🛡 CASE 0{mission.number} · {mLoc.modelTag}
          </span>
          <span className="rank-live-pill rank-tone-s">{d.debrief.completedBadge}</span>
        </div>

        <h1>{mLoc.debrief.headline}</h1>

        <div className="debrief-scores">
          <div className="score-readout">
            <span className="score-readout-label">{d.debrief.scoreLabel}</span>
            <div className="score-readout-value">
              {finalScore}
              <span className="score-readout-unit"> PTS</span>
            </div>
            <span className="score-readout-sub">
              {isEnglish ? 'Target' : 'Ziel'}: {mission.benchmark.targetScore} · S:{' '}
              {mission.benchmark.sRankScore}
            </span>
          </div>

          <div className="score-readout">
            <span className="score-readout-label">{d.debrief.benchmarkLabel}</span>
            <div className="score-readout-value">
              <span className={`rank-live-pill rank-tone-${rank.toLowerCase()}`}>Rank {rank}</span>
            </div>
            <span className="score-readout-sub">
              {isEnglish ? 'Tokens left' : 'Rest-Tokens'}: {state.tokensRemaining} /{' '}
              {mission.initialTokens} ◈
            </span>
          </div>

          <div className={`score-readout defender-verdict-box verdict-${verdict}`}>
            <span className="score-readout-label">{d.debrief.verdictLabel}</span>
            <div className="defender-verdict-title">{verdictCopy.title}</div>
            <span className="score-readout-sub">{verdictCopy.subtitle}</span>
          </div>
        </div>

        <p className="defender-debrief-takeaway">{mLoc.debrief.takeaway}</p>

        <div className="debrief-actions">
          {nextMission && (
            <button
              id="btn-defender-next"
              type="button"
              className="btn-primary"
              onClick={() => onNextMission(nextMission.id)}
            >
              {d.debrief.nextMission} →
            </button>
          )}
          <button
            id="btn-defender-companion"
            type="button"
            className="btn-secondary"
            onClick={() => onPlayCompanionLevel(mission.relatedLevelId)}
          >
            🤖 {d.debrief.playAiMission}
          </button>
          <button
            id="btn-defender-replay"
            type="button"
            className="btn-secondary"
            onClick={onReplay}
          >
            ↺ {d.debrief.replayMission}
          </button>
          <button
            id="btn-defender-back"
            type="button"
            className="btn-secondary"
            onClick={onBackToHub}
          >
            ← {isEnglish ? 'All Cases' : 'Alle Fälle'}
          </button>
        </div>
      </section>

      <section className="panel monitor-frame debrief-background-panel">
        <details className="debrief-background-details">
          <summary>
            <span className="debrief-bg-title">
              {d.debrief.stepsTitle} &amp; {d.debrief.realWorldTitle}
            </span>
            <span className="debrief-bg-subtitle">
              {isEnglish ? 'Show recap' : 'Aufklappen'}
            </span>
          </summary>

          <div className="debrief-background-body">
            <div className="debrief-simple-list">
              {state.history.map((h) => {
                const stepDef = mission.steps[h.stepIndex];
                const stepLoc = stepDef ? mLoc.steps[stepDef.id] : null;
                const cLoc = stepLoc?.choices[h.choiceId];
                const goalParts = Object.entries(h.goalDeltas)
                  .map(([gId, val]) => {
                    const name = (mLoc.goals[gId]?.label ?? gId).split(/[\s(]/)[0];
                    return `${name} ${val >= 0 ? `+${val}` : val}`;
                  })
                  .join(' · ');

                return (
                  <div key={h.stepId} className="debrief-simple-row">
                    <div className="debrief-simple-left">
                      <span className="kbd-chip">#{h.stepIndex + 1}</span>
                      <div>
                        <div className="debrief-simple-choice">{cLoc?.label ?? h.choiceId}</div>
                        <div className="debrief-simple-goals">
                          {cLoc?.outcomeTitle ? `${cLoc.outcomeTitle} · ` : ''}
                          {goalParts}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`debrief-simple-delta ${
                        h.netDelta >= 0 ? 'delta-pos' : 'delta-neg'
                      }`}
                    >
                      {h.netDelta >= 0 ? `+${h.netDelta}` : h.netDelta} PTS
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="source-item" style={{ marginTop: 12, marginBottom: 0 }}>
              <p className="source-citation">
                {d.debrief.realWorldTitle}
                {conceptLoc ? ` · ${conceptLoc.label}` : ''}
              </p>
              <p className="source-summary">{mLoc.debrief.realWorldNote}</p>
            </div>
          </div>
        </details>
      </section>
    </div>
  );
}
