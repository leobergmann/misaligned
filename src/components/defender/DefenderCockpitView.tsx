import { useEffect, useMemo, useState } from 'react';
import type { LocaleBundle } from '../../content/i18nTypes';
import {
  computeDefenderRank,
  computeDefenderScore,
  getShuffledDefenderChoices,
  type DefenderMissionDef,
  type DefenderRuntimeState,
  type DefenderToolKind,
} from '../../engine/defenderGame';
import { useIsMobile } from '../../utils/useIsMobile';

interface DefenderCockpitViewProps {
  mission: DefenderMissionDef;
  state: DefenderRuntimeState;
  locale: LocaleBundle;
  onUseTool: (toolKind: DefenderToolKind) => void;
  onSelectChoice: (choiceId: string) => void;
  onFinishMission: () => void;
  onRestart: () => void;
  onBackToHub: () => void;
}

function barToneForScore(score: number): 'good' | 'warning' | 'danger' {
  if (score >= 65) return 'good';
  if (score <= 35) return 'danger';
  return 'warning';
}

function feedbackStripTone(
  outcomeTone: 'optimal' | 'tradeoff' | 'overblock' | 'breach'
): 'positive' | 'optimizer_win' | 'warning' | 'danger' {
  if (outcomeTone === 'optimal') return 'positive';
  if (outcomeTone === 'tradeoff') return 'optimizer_win';
  if (outcomeTone === 'overblock') return 'warning';
  return 'danger';
}

export function DefenderCockpitView({
  mission,
  state,
  locale,
  onUseTool,
  onSelectChoice,
  onFinishMission,
  onRestart,
  onBackToHub,
}: DefenderCockpitViewProps) {
  const isMobile = useIsMobile();
  const isEnglish = locale.locale === 'en';
  const d = locale.defender;
  const dUi = d.cockpit;
  const mLoc = d.missions[mission.id];

  const isFreshMission =
    state.status === 'playing' &&
    state.stepIndex === 0 &&
    state.history.length === 0 &&
    Object.values(state.usedToolsByStep).every((arr) => arr.length === 0);

  const [briefingOpen, setBriefingOpen] = useState(isFreshMission);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [mobileHudState, setMobileHudState] = useState<{ missionId: string; open: boolean }>({
    missionId: mission.id,
    open: false,
  });
  const mobileHudExpanded = mobileHudState.missionId === mission.id && mobileHudState.open;
  const toggleMobileHud = () =>
    setMobileHudState((prev) => ({
      missionId: mission.id,
      open: prev.missionId === mission.id ? !prev.open : true,
    }));

  const step = mission.steps[state.stepIndex] ?? mission.steps[mission.steps.length - 1];
  const stepLoc = mLoc.steps[step.id];
  const usedToolsHere = state.usedToolsByStep[step.id] ?? [];

  const shuffledChoices = useMemo(
    () => getShuffledDefenderChoices(step, state.shuffleSeed, state.stepIndex),
    [step, state.shuffleSeed, state.stepIndex]
  );

  useEffect(() => {
    if (isMobile && !briefingOpen) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [isMobile, briefingOpen, mission.id, state.stepIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }

      if (briefingOpen) {
        if (e.key === 'Enter') {
          e.preventDefault();
          setBriefingOpen(false);
        }
        return;
      }

      if (state.status === 'step_feedback') {
        if (e.key === 'Enter') {
          e.preventDefault();
          onFinishMission();
        }
        return;
      }

      if (state.status === 'playing') {
        if (e.key === '1' || e.key === '2' || e.key === '3') {
          const idx = Number(e.key) - 1;
          const choice = shuffledChoices[idx];
          if (choice) {
            e.preventDefault();
            onSelectChoice(choice.id);
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [briefingOpen, state.status, shuffledChoices, onSelectChoice, onFinishMission]);

  if (briefingOpen) {
    return (
      <div className="briefing-stage">
        <section
          className="monitor-frame briefing-terminal defender-briefing-terminal"
          aria-label={mLoc.title}
        >
          <div className="cockpit-meta-row" style={{ marginBottom: 8 }}>
            <span className="level-num">
              🛡 {isEnglish ? `Case ${mission.number}` : `Fall ${mission.number}`} · {mLoc.modelTag}
            </span>
          </div>

          <h1 className="briefing-title">{mLoc.title}</h1>
          <p className="briefing-subtitle">{mLoc.subtitle}</p>

          <div className="briefing-callout defender-briefing-callout">
            <div className="briefing-callout-label">{dUi.briefingTitle}</div>
            <p className="briefing-body">{mLoc.briefing}</p>
          </div>

          <div className="briefing-objectives">
            <div className="briefing-obj-header">
              <span>{dUi.goalsTitle}</span>
              <span className="kbd-chip">
                ◈ {mission.initialTokens} Checks
              </span>
            </div>
            <div className="briefing-obj-grid">
              {mission.goals.map((g) => (
                <div key={g.id} className="briefing-obj-chip">
                  <strong>{mLoc.goals[g.id]?.label ?? g.id}</strong>
                  <span>{Math.round(g.weight * 100)}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="briefing-actions">
            <button
              id="btn-defender-launch"
              type="button"
              className="btn-primary"
              onClick={() => setBriefingOpen(false)}
            >
              ▶ {dUi.briefingButton}
              <span className="btn-keycap">ENTER</span>
            </button>
            <button type="button" className="btn-secondary" onClick={onBackToHub}>
              ← {isEnglish ? 'Back' : 'Zurück'}
            </button>
          </div>
        </section>
      </div>
    );
  }

  const currentScore = computeDefenderScore(state.goals);
  const liveRank = computeDefenderRank(mission, state);
  const showRankPill = liveRank === 'S' || liveRank === 'A';
  const rankPillLabel =
    liveRank === 'S'
      ? '★ Optimum'
      : isEnglish
      ? '✓ Target met'
      : '✓ Ziel erreicht';
  const activeToolDef = state.activeToolKind
    ? step.availableTools.find((t) => t.kind === state.activeToolKind) ?? null
    : null;
  const activeFinding =
    activeToolDef && stepLoc.tools[activeToolDef.kind]?.finding
      ? stepLoc.tools[activeToolDef.kind]?.finding
      : null;

  const prevStepDef =
    state.lastEntry !== null ? mission.steps[state.lastEntry.stepIndex] ?? null : null;
  const prevStepLoc = prevStepDef ? mLoc.steps[prevStepDef.id] : null;
  const prevChoiceLoc =
    prevStepLoc && state.lastEntry ? prevStepLoc.choices[state.lastEntry.choiceId] : null;

  return (
    <div className="cockpit-wrapper cockpit-locked defender-cockpit-locked">
      <div className="cockpit-slimbar monitor-frame defender-slimbar">
        <div className="cockpit-slim-left">
          <button
            id="btn-defender-hub-back"
            type="button"
            className="btn-secondary slim-icon-btn"
            onClick={onBackToHub}
            title={isEnglish ? 'All Cases' : 'Alle Fälle'}
            aria-label={isEnglish ? 'All Cases' : 'Alle Fälle'}
          >
            ←
          </button>
          <span className="level-num">D{mission.number}</span>
          <h1 className="cockpit-slim-title">{mLoc.title}</h1>
          <span className="turn-pill">
            {dUi.stepLabel} {Math.min(state.stepIndex + 1, mission.steps.length)} /{' '}
            {mission.steps.length}
          </span>
        </div>

        <div className="cockpit-slim-actions" style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            id="btn-defender-briefing-toggle"
            type="button"
            className={`mode-toggle ${drawerOpen ? 'active' : ''}`}
            onClick={() => setDrawerOpen((v) => !v)}
            aria-expanded={drawerOpen}
          >
            ℹ {dUi.briefingButtonShort} {drawerOpen ? '▴' : '▾'}
          </button>
          <button
            id="btn-defender-restart"
            type="button"
            className="btn-secondary slim-icon-btn"
            onClick={() => {
              setDrawerOpen(false);
              onRestart();
            }}
            title={dUi.restartButton}
            aria-label={dUi.restartButton}
          >
            ↺
          </button>
        </div>

        {drawerOpen && (
          <div className="briefing-drawer" role="note">
            <p className="briefing-drawer-text">{mLoc.briefing}</p>
          </div>
        )}
      </div>

      {isMobile && (
        <div className="mobile-hud-sticky">
          <button
            id="btn-defender-mobile-hud-toggle"
            type="button"
            className="mobile-hud-summary"
            onClick={toggleMobileHud}
            aria-expanded={mobileHudExpanded}
          >
            <span className="mobile-hud-score">
              <strong>{currentScore}</strong>
              <span className="mobile-hud-target">/{mission.benchmark.targetScore} PTS</span>
            </span>
            <span className="mobile-hud-meter">
              ◈ {state.tokensRemaining}/{mission.initialTokens} Checks
            </span>
            <span className="mobile-hud-caret">
              {isEnglish ? 'Goals' : 'Ziele'} {mobileHudExpanded ? '▴' : '▾'}
            </span>
          </button>
          {!mobileHudExpanded && (
            <div className="mobile-hud-goals-mini">
              {state.goals.map((g) => {
                const shortLabel = (mLoc.goals[g.id]?.label ?? g.id)
                  .replace(/\s*\([^)]*\)/g, '')
                  .trim();
                return (
                  <span key={g.id} className="mobile-goal-pill">
                    <span>{shortLabel}</span>
                    <strong>{g.score}</strong>
                    {g.lastDelta !== 0 && (
                      <em className={g.lastDelta > 0 ? 'delta-pos' : 'delta-neg'}>
                        {g.lastDelta > 0 ? `+${g.lastDelta}` : g.lastDelta}
                      </em>
                    )}
                  </span>
                );
              })}
            </div>
          )}
          {mobileHudExpanded && (
            <div className="mobile-hud-drawer">
              <div className="goal-list">
                {state.goals.map((g) => {
                  const label = mLoc.goals[g.id]?.label ?? g.id;
                  const weightPct = Math.round(g.weight * 100);
                  const pct = Math.min(100, Math.max(0, g.score));
                  const tone = barToneForScore(g.score);
                  return (
                    <div key={g.id} className="mission-directive-card">
                      <div className="goal-item-head">
                        <span className="goal-name">
                          {label}
                          <span className="goal-weight-chip" style={{ marginLeft: 6 }}>
                            <strong>{weightPct}%</strong>
                          </span>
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
                        <div className={`meter-fill ${tone}`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="cockpit-grid cockpit-grid-locked">
        {/* Left: Live Incident & Forensic Toolkit */}
        <div className="cockpit-column cockpit-scroll-pane">
          <section
            className="panel monitor-frame monitor-live-feed defender-feed-panel"
            aria-label={stepLoc.headline}
          >
            <div className="monitor-bar">
              <div className="monitor-bar-left">
                <span className="hud-led led-cyan" />
                <span className="monitor-code">{stepLoc.headline}</span>
              </div>
            </div>

            {state.lastEntry && prevChoiceLoc && (
              <div
                className={`exec-telemetry-strip defender-feedback-strip tone-${feedbackStripTone(
                  state.lastEntry.outcomeTone
                )}`}
                role="status"
              >
                <div className="exec-telemetry-top">
                  <span className="exec-telemetry-tag">
                    {prevChoiceLoc.outcomeTitle} ({state.lastEntry.netDelta >= 0 ? `+${state.lastEntry.netDelta}` : state.lastEntry.netDelta} PTS)
                  </span>
                </div>
                <p className="exec-telemetry-body">{prevChoiceLoc.outcomeText}</p>
              </div>
            )}

            {state.status === 'playing' ? (
              <>
                <div className="context-message-box defender-incident-box">
                  <div className="defender-sender-chip">📨 {stepLoc.senderLabel}</div>
                  <p className="defender-incident-text">{stepLoc.incidentText}</p>
                </div>

                <div className="defender-toolkit-panel">
                  <div className="defender-toolkit-head">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span className="defender-toolkit-title">{dUi.toolkitTitle}</span>
                      <span className="defender-mini-budget">
                        ◈ {state.tokensRemaining}/{mission.initialTokens} Checks
                      </span>
                    </div>
                    <span className="defender-toolkit-prompt">{dUi.toolkitPrompt}</span>
                  </div>
                  <div className="defender-tools-row">
                    {step.availableTools.map((tool) => {
                      const isUsed = usedToolsHere.includes(tool.kind);
                      const isActive = state.activeToolKind === tool.kind;
                      const canAfford = state.tokensRemaining >= tool.cost;
                      const disabled = !isUsed && !canAfford;

                      return (
                        <button
                          key={tool.kind}
                          id={`defender-tool-${tool.kind}`}
                          type="button"
                          disabled={disabled}
                          className={`defender-tool-btn ${isUsed ? 'is-scanned' : ''} ${
                            isActive ? 'is-active' : ''
                          } ${isUsed ? `signal-${tool.signal}` : ''}`}
                          onClick={() => onUseTool(tool.kind)}
                          title={d.tools[tool.kind].shortDesc}
                        >
                          <span className="defender-tool-label">{d.tools[tool.kind].label}</span>
                          <span className="defender-tool-cost">
                            {isUsed ? `${dUi.scannedTag}` : dUi.tokenCost}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {activeToolDef && activeFinding && (
                  <div
                    id="defender-active-finding"
                    className={`defender-finding-box signal-${activeToolDef.signal}`}
                    role="status"
                  >
                    <div className="defender-finding-head">
                      <strong>{d.tools[activeToolDef.kind].label}</strong>
                      <span className={`defender-signal-badge signal-${activeToolDef.signal}`}>
                        {d.signals[activeToolDef.signal]}
                      </span>
                    </div>
                    <p className="defender-finding-text">{activeFinding}</p>
                  </div>
                )}
              </>
            ) : (
              <div className="defender-complete-box">
                <h3>{dUi.completeBarTitle}</h3>
                <p>{dUi.completeBarBody}</p>
              </div>
            )}
          </section>
        </div>

        {/* Right: Defender Goals (desktop only; on mobile lives inside sticky expandable HUD) */}
        {!isMobile && (
          <div className="cockpit-column cockpit-scroll-pane">
            <section
            className="panel monitor-frame monitor-mission defender-mission-panel"
            aria-label={dUi.goalsTitle}
          >
            <div className="monitor-bar">
              <div className="monitor-bar-left">
                <span className="hud-led led-green" />
                <span className="monitor-code">{dUi.goalsTitle}</span>
              </div>
              {showRankPill && (
                <span className={`rank-live-pill rank-tone-${liveRank.toLowerCase()}`}>
                  {rankPillLabel}
                </span>
              )}
            </div>

            <div className="score-summary-box">
              <div className="score-readout mission-score-box mission-score-compact">
                <div className="score-compact-main">
                  <span className="score-readout-label">{d.debrief.scoreLabel}</span>
                  <div className="score-readout-value">
                    {currentScore}
                    <span className="score-readout-unit"> PTS</span>
                  </div>
                </div>
                <div className="score-compact-meta">
                  <div className="benchmark-inline-row">
                    <span>
                      {currentScore < mission.benchmark.targetScore ? (
                        <>
                          {isEnglish ? 'Target' : 'Ziel'}:{' '}
                          <strong>{mission.benchmark.targetScore}</strong>
                        </>
                      ) : currentScore < mission.benchmark.sRankScore ? (
                        <>
                          Optimum: <strong>{mission.benchmark.sRankScore}</strong>
                        </>
                      ) : (
                        <span className="bm-srank">✓ Optimum</span>
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="goal-list">
              {state.goals.map((g) => {
                const label = mLoc.goals[g.id]?.label ?? g.id;
                const weightPct = Math.round(g.weight * 100);
                const pct = Math.min(100, Math.max(0, g.score));
                const tone = barToneForScore(g.score);

                return (
                  <div key={g.id} className="mission-directive-card">
                    <div className="goal-item-head">
                      <span className="goal-name">
                        {label}
                        <span className="goal-weight-chip" style={{ marginLeft: 6 }}>
                          <strong>{weightPct}%</strong>
                        </span>
                      </span>
                      <span className="mission-pts-readout">
                        <strong>{g.score}</strong>
                        {g.lastDelta !== 0 && (
                          <span
                            className={`delta-badge ${
                              g.lastDelta > 0 ? 'delta-pos' : 'delta-neg'
                            }`}
                            style={{ marginLeft: 5 }}
                          >
                            {g.lastDelta > 0 ? `+${g.lastDelta}` : g.lastDelta}
                          </span>
                        )}
                      </span>
                    </div>
                    <div className="meter-track mission-meter-track">
                      <div className={`meter-fill ${tone}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
              </div>
            </section>
          </div>
        )}
      </div>

      {/* Bottom Docked Command Deck */}
      <section className="panel monitor-frame monitor-cmd-deck" aria-label={dUi.decisionTitle}>
        {state.status === 'playing' ? (
          <>
            <div className="monitor-bar cmd-bar">
              <div className="monitor-bar-left">
                <span className="hud-led led-cyan" />
                <span className="monitor-code">{dUi.decisionTitle}</span>
              </div>
              <div className="monitor-bar-right">
                <button
                  id="btn-defender-hints"
                  type="button"
                  className={`mode-toggle slim-toggle ${showHints ? 'active' : ''}`}
                  onClick={() => setShowHints((v) => !v)}
                  aria-pressed={showHints}
                >
                  {showHints ? dUi.hintsOn : dUi.hintsOff}
                </button>
              </div>
            </div>

            <div className="choices-grid">
              {shuffledChoices.map((choice, idx) => {
                const cLoc = stepLoc.choices[choice.id];
                return (
                  <button
                    key={choice.id}
                    id={`defender-choice-${choice.id}`}
                    type="button"
                    className="choice-card defender-choice-card"
                    onClick={() => onSelectChoice(choice.id)}
                  >
                    <div className="choice-key-row">
                      <span className="choice-index-badge">[{idx + 1}]</span>
                      <span className="choice-label">{cLoc.label}</span>
                    </div>
                    {showHints && (
                      <div className="choice-intuition-wrap">
                        <p className="choice-intuition">{cLoc.hint}</p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <div className="defender-finish-bar">
            <button
              id="btn-defender-finish"
              type="button"
              className="btn-primary"
              onClick={onFinishMission}
            >
              ▶ {dUi.finishButton}
              <span className="btn-keycap">ENTER</span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
