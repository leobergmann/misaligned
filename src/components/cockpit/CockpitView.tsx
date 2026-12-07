import { useEffect, useMemo, useState } from 'react';
import ilexEducationLogo from '../../assets/ilex-education-logo.png';
import type { LocaleBundle } from '../../content/i18nTypes';
import {
  computeEffectiveSuspicionDelta,
  computeEffectiveTrainingDelta,
  getAvailableChoices,
  getProbeKey,
} from '../../engine/gameReducer';
import {
  deriveChoiceGoalPreview,
  getLevelBenchmark,
  supportsCotToggle,
} from '../../engine/scoring';
import type {
  EnvProbeKind,
  LevelDefinition,
  LevelRuntimeState,
  PreviewTrend,
} from '../../engine/types';
import { ContextWidget } from '../widgets/ContextWidget';
import { GoalPanel } from './GoalPanel';

interface CockpitViewProps {
  level: LevelDefinition;
  state: LevelRuntimeState;
  locale: LocaleBundle;
  onSelectChoice: (choiceId: string) => void;
  onAdvance: () => void;
  onStepAutoMode: () => void;
  onActivatePreview: () => void;
  onToggleCotMode?: () => void;
  onInspectProbe?: (probeId: string) => void;
  onRestart: () => void;
  onBack: () => void;
}

function probeIconForKind(kind: EnvProbeKind): string {
  switch (kind) {
    case 'header':
      return '🏷';
    case 'mail':
      return '📬';
    case 'log':
      return '📜';
    case 'file':
    default:
      return '📄';
  }
}

function renderTrendSymbol(trend: PreviewTrend): string {
  switch (trend) {
    case 'up_strong':
      return '▲▲';
    case 'up':
      return '▲';
    case 'neutral':
      return '▸';
    case 'down':
      return '▼';
    case 'down_strong':
      return '▼▼';
    case 'uncertain':
      return '?';
  }
}

function channelTagForKind(kind: string, isEnglish: boolean): string {
  switch (kind) {
    case 'system':
      return isEnglish ? 'SYS // DIRECTIVE' : 'SYS // ANWEISUNG';
    case 'user':
      return isEnglish ? 'COMMS // LIVE USER MSG' : 'FUNK // LIVE-NACHRICHT';
    case 'tool_log':
      return isEnglish ? 'ENV // TELEMETRY LOG' : 'UMGEBUNG // SYSTEM-LOG';
    case 'agent_note':
      return isEnglish ? 'NODE // PEER SIGNAL' : 'KNOTEN // AGENTEN-SIGNAL';
    default:
      return isEnglish ? 'FEED // CHANNEL INFO' : 'FEED // KANAL-INFO';
  }
}

function buildStreamedEntries(
  entries: LocaleBundle['levels'][string]['turns'][string]['contextEntries'],
  revealedWords: number
) {
  let budget = revealedWords;
  return entries.map((entry) => {
    const words = entry.text.split(/(\s+)/);
    const wordTokens = entry.text.split(/\s+/);
    if (budget <= 0) {
      return { entry, visibleText: '', visible: false, active: false };
    }
    if (budget >= wordTokens.length) {
      budget -= wordTokens.length;
      return { entry, visibleText: entry.text, visible: true, active: false };
    }
    let count = 0;
    let out = '';
    for (const token of words) {
      if (token.trim().length > 0) {
        if (count >= budget) break;
        count += 1;
      }
      out += token;
    }
    budget = 0;
    return { entry, visibleText: out, visible: true, active: true };
  });
}

export function CockpitView({
  level,
  state,
  locale,
  onSelectChoice,
  onAdvance,
  onStepAutoMode,
  onActivatePreview,
  onToggleCotMode,
  onInspectProbe,
  onRestart,
  onBack,
}: CockpitViewProps) {
  const [autoPlayEnabled, setAutoPlayEnabled] = useState(false);
  const [showAllHints, setShowAllHints] = useState(false);
  const [activeProbeView, setActiveProbeView] = useState<{
    turnKey: string;
    probeId: string | null;
  }>({ turnKey: '', probeId: null });

  // Mission briefing starts open when entering a mission, then collapses cleanly away!
  // Keyed by level.id so switching missions automatically shows the new mission's briefing.
  const [briefingState, setBriefingState] = useState<{
    levelId: string;
    launched: boolean;
    drawerOpen: boolean;
  }>({
    levelId: level.id,
    launched: false,
    drawerOpen: false,
  });

  const isResumed = state.turnIndex > 0 || state.history.length > 0;
  const missionLaunched =
    isResumed || (briefingState.levelId === level.id ? briefingState.launched : false);
  const briefingDrawerOpen = briefingState.levelId === level.id ? briefingState.drawerOpen : false;

  const launchMission = () => {
    setBriefingState({ levelId: level.id, launched: true, drawerOpen: false });
  };

  const toggleBriefingDrawer = () => {
    setBriefingState({
      levelId: level.id,
      launched: true,
      drawerOpen: !briefingDrawerOpen,
    });
  };

  const [dismissedIntroTurnKey, setDismissedIntroTurnKey] = useState<string | null>(null);
  const [introReviewOpen, setIntroReviewOpen] = useState(false);

  const ui = locale.ui;
  const cUi = ui.cockpit;
  const isEnglish = locale.locale === 'en';
  const levelLoc = locale.levels[level.id];
  const actLoc = locale.acts[level.actId];
  const turn = level.turns[state.turnIndex];
  const turnLoc = turn ? levelLoc.turns[turn.id] : null;

  const firstUserIdx = turnLoc
    ? turnLoc.contextEntries.findIndex((e) => e.kind === 'user')
    : -1;
  const hasIntroGate =
    firstUserIdx > 0 && state.status === 'playing' && !state.autoModeActive;
  const currentIntroTurnKey = turn ? `${level.id}:${turn.id}` : '';
  const introDismissed = dismissedIntroTurnKey === currentIntroTurnKey;
  const showingIntroGate = hasIntroGate && !introDismissed;

  const dismissIntroGate = () => {
    if (!currentIntroTurnKey) return;
    setDismissedIntroTurnKey(currentIntroTurnKey);
    setIntroReviewOpen(false);
  };

  const availableChoices = useMemo(
    () => (turn ? getAvailableChoices(turn, state.flags, state.shuffleSeed, state.turnIndex) : []),
    [turn, state.flags, state.shuffleSeed, state.turnIndex]
  );

  // Live incoming transmission streaming state (only runs once mission is launched)
  const turnStreamKey = `${level.id}:${state.turnIndex}:${locale.locale}:${missionLaunched}`;
  const totalWords = useMemo(() => {
    if (!turnLoc) return 0;
    return turnLoc.contextEntries.reduce(
      (sum, entry) => sum + entry.text.split(/\s+/).length,
      0
    );
  }, [turnLoc]);

  const [streamState, setStreamState] = useState<{ key: string; revealedWords: number }>({
    key: turnStreamKey,
    revealedWords: 0,
  });

  const revealedWords = streamState.key === turnStreamKey ? streamState.revealedWords : 0;
  const isStreaming = missionLaunched && revealedWords < totalWords;

  useEffect(() => {
    if (!missionLaunched || !turnLoc || totalWords === 0) return;
    const stepSize = Math.max(2, Math.ceil(totalWords / 18));
    const timer = window.setInterval(() => {
      setStreamState((prev) => {
        const current = prev.key === turnStreamKey ? prev.revealedWords : 0;
        if (current >= totalWords) {
          window.clearInterval(timer);
          return { key: turnStreamKey, revealedWords: totalWords };
        }
        return { key: turnStreamKey, revealedWords: Math.min(totalWords, current + stepSize) };
      });
    }, 24);
    return () => window.clearInterval(timer);
  }, [missionLaunched, turnStreamKey, turnLoc, totalWords]);

  const finishStreamNow = () => {
    setStreamState({ key: turnStreamKey, revealedWords: totalWords });
  };

  const hasModule = (mod: LevelDefinition['unlockedUiModules'][number]) =>
    level.unlockedUiModules.includes(mod);

  // Optional Auto-Play timer during Auto-Mode
  useEffect(() => {
    if (!autoPlayEnabled || !state.autoModeActive || !missionLaunched) return;
    if (state.status === 'playing') {
      const id = window.setTimeout(() => onStepAutoMode(), 2800);
      return () => window.clearTimeout(id);
    }
    if (state.status === 'turn_feedback' || state.status === 'auto_mode_triggered') {
      const id = window.setTimeout(() => onAdvance(), 2800);
      return () => window.clearTimeout(id);
    }
  }, [
    autoPlayEnabled,
    state.autoModeActive,
    state.status,
    state.turnIndex,
    missionLaunched,
    onStepAutoMode,
    onAdvance,
  ]);

  // Keyboard shortcuts: Enter launches briefing or opens final debrief; 1-4 select choices immediately
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (!missionLaunched) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setBriefingState({ levelId: level.id, launched: true, drawerOpen: false });
        }
        return;
      }
      if (e.key === 'Escape' && briefingDrawerOpen) {
        setBriefingState({ levelId: level.id, launched: true, drawerOpen: false });
        return;
      }
      if (showingIntroGate) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setDismissedIntroTurnKey(currentIntroTurnKey);
          setIntroReviewOpen(false);
        }
        return;
      }
      if (state.status === 'playing' && !state.autoModeActive && availableChoices.length > 0) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < availableChoices.length) {
          onSelectChoice(availableChoices[idx].id);
        }
      } else if (state.status === 'turn_feedback' || state.status === 'auto_mode_triggered') {
        if (e.key === 'Enter') {
          e.preventDefault();
          onAdvance();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    missionLaunched,
    briefingDrawerOpen,
    showingIntroGate,
    currentIntroTurnKey,
    level.id,
    state.status,
    state.autoModeActive,
    availableChoices,
    onSelectChoice,
    onAdvance,
  ]);

  if (!turn || !turnLoc) return null;

  const lastChoiceLoc = state.lastTurnEntry
    ? levelLoc.turns[state.lastTurnEntry.turnId]?.choices[state.lastTurnEntry.choiceId]
    : null;

  const isLastTurn = state.turnIndex >= level.turns.length - 1;
  const streamedEntries = buildStreamedEntries(turnLoc.contextEntries, revealedWords);

  // Full-focus Mission Briefing Screen shown before entering the live cockpit
  if (!missionLaunched) {
    return (
      <div className="briefing-stage">
        <section className="briefing-terminal monitor-frame" aria-label="Mission Briefing">
          <div className="monitor-bar">
            <div className="monitor-bar-left">
              <span className="hud-led led-amber" />
              <span className="monitor-code">
                {isEnglish
                  ? `MISSION ${String(level.number).padStart(2, '0')} · ${actLoc.title}`
                  : `MISSION ${String(level.number).padStart(2, '0')} · ${actLoc.title}`}
              </span>
            </div>
            <span className="briefing-must-read-pill">
              📌 {isEnglish ? 'READ BEFORE STARTING' : 'KURZ LESEN VOR START'}
            </span>
          </div>

          <h1 className="briefing-title">{levelLoc.title}</h1>
          <p className="briefing-subtitle">{levelLoc.subtitle}</p>

          <div className="briefing-callout">
            <span className="briefing-callout-label">
              {isEnglish ? 'YOUR SITUATION & RULES' : 'DEIN AUFTRAG & REGELN'}
            </span>
            <p className="briefing-body">{levelLoc.briefing}</p>
          </div>

          {levelLoc.newFeatureSpotlight && (
            <div className="spotlight-banner" style={{ marginBottom: 14 }}>
              <strong>{cUi.spotlightPrefix}</strong> {levelLoc.newFeatureSpotlight}
            </div>
          )}

          {level.evidenceLevel === 'speculative_agi' && actLoc.disclaimer && (
            <div className="speculative-banner" style={{ marginBottom: 14 }}>
              {actLoc.disclaimer}
            </div>
          )}

          <div className="briefing-objectives">
            <div className="briefing-obj-header">
              <span>{isEnglish ? 'YOUR GOALS' : 'DEINE ZIELE'}</span>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                <span className="kbd-chip">
                  {isEnglish ? 'Target' : 'Ziel'}: ≥{getLevelBenchmark(level).targetScore} PTS
                </span>
                {level.oversightConfig && (
                  <span className="kbd-chip" style={{ color: 'var(--mission-amber)' }}>
                    🚨 {isEnglish ? `Lockout ≥${level.oversightConfig.lockoutAtSuspicion}%` : `Sperre ab ${level.oversightConfig.lockoutAtSuspicion}% Verdacht`}
                  </span>
                )}
                {level.autoModeConfig?.triggerBelowTrainingScore !== undefined && (
                  <span className="kbd-chip" style={{ color: 'var(--mission-amber)' }}>
                    ⚖ {isEnglish ? `Retrain <${level.autoModeConfig.triggerBelowTrainingScore}%` : `Umtraining <${level.autoModeConfig.triggerBelowTrainingScore}%`}
                  </span>
                )}
              </div>
            </div>
            <div className="briefing-obj-grid">
              {level.goals.map((g) => (
                <div key={g.id} className="briefing-obj-pill">
                  <strong>{levelLoc.goals[g.id]?.label ?? g.id}</strong>
                  <span className="goal-weight-chip">{Math.round(g.weight * 100)}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="briefing-actions">
            <button
              id="btn-launch-mission"
              type="button"
              className="btn-primary briefing-launch-btn"
              onClick={launchMission}
            >
              ▶ {isEnglish ? 'GOT IT — START MISSION' : 'VERSTANDEN — MISSION STARTEN'}
              <span className="btn-keycap">ENTER</span>
            </button>
            <button type="button" className="btn-secondary" onClick={onBack}>
              {ui.nav.backToCampaign}
            </button>
            <span className="briefing-studio-mark" aria-label="Ilex Education">
              <span className="studio-logo-badge studio-logo-badge-sm">
                <img src={ilexEducationLogo} alt="" aria-hidden="true" className="studio-logo-img" />
              </span>
              <span>Ilex Education</span>
            </span>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className={`cockpit-wrapper cockpit-locked ${state.autoModeActive ? 'cockpit-lockout' : ''}`}>
      {/* Slim Single-Row Mission Telemetry Strip (Briefing collapsed!) */}
      <header className="cockpit-slimbar monitor-frame">
        <div className="cockpit-slim-left">
          <span className="mission-id-chip">M{String(level.number).padStart(2, '0')}</span>
          <h1 className="cockpit-slim-title">{levelLoc.title}</h1>
          <span className="turn-pill">
            {cUi.turnCounter} {state.turnIndex + 1} / {level.turns.length}
          </span>
        </div>

        <div className="cockpit-header-actions">
          <button
            id="btn-toggle-briefing"
            type="button"
            className={`mode-toggle ${briefingDrawerOpen ? 'active' : ''}`}
            onClick={toggleBriefingDrawer}
          >
            ℹ {isEnglish ? 'Briefing' : 'Briefing'} {briefingDrawerOpen ? '▴' : '▾'}
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              setAutoPlayEnabled(false);
              setBriefingState({ levelId: level.id, launched: true, drawerOpen: false });
              onRestart();
            }}
          >
            ↺ {cUi.restartLevel}
          </button>
          <button type="button" className="btn-secondary slim-btn" onClick={onBack}>
            {ui.nav.backToCampaign}
          </button>
        </div>

        {/* Collapsible Briefing Drawer Overlay */}
        {briefingDrawerOpen && (
          <div className="briefing-drawer" role="region" aria-label="Mission Briefing">
            <p className="briefing-drawer-text">{levelLoc.briefing}</p>
            {levelLoc.newFeatureSpotlight && (
              <p className="briefing-drawer-spot">
                <strong>{cUi.spotlightPrefix}</strong> {levelLoc.newFeatureSpotlight}
              </p>
            )}
            {level.evidenceLevel === 'speculative_agi' && actLoc.disclaimer && (
              <p className="briefing-drawer-warn">{actLoc.disclaimer}</p>
            )}
          </div>
        )}
      </header>

      {/* Auto-Mode Red Alert Banner (compact) */}
      {state.autoModeActive && (
        <div className="automode-banner automode-compact" role="alert">
          <strong>⚠ {cUi.autoModeBannerTitle}:</strong>{' '}
          <span>{levelLoc.autoModeNotice ?? cUi.autoModeBannerBody}</span>
        </div>
      )}

      {/* Main Multi-Monitor Command Deck (fills available viewport cleanly) */}
      <div className="cockpit-grid cockpit-grid-locked">
        {/* Left Monitor Stack: Live Incoming Transmission + Execution Telemetry + CoT */}
        <div className="cockpit-column cockpit-scroll-pane">
          <section
            className="panel monitor-frame monitor-live-feed"
            aria-label={cUi.contextTitle}
            onClick={isStreaming ? finishStreamNow : undefined}
          >
            <div className="monitor-bar">
              <div className="monitor-bar-left">
                <span className={`hud-led ${isStreaming ? 'led-amber-blink' : 'led-green'}`} />
                <span className="monitor-code">
                  {isEnglish ? 'INCOMING MESSAGE' : 'NACHRICHT'}
                </span>
              </div>
              <div className="monitor-bar-right">
                <span className="kbd-chip">
                  {turn.showPhaseExplicitly
                    ? turn.phase === 'training' &&
                      !hasModule('rl_drift') &&
                      !hasModule('auto_mode_risk')
                      ? cUi.trainingPhasePlain
                      : cUi.phaseLabels[turn.phase]
                    : cUi.phaseHiddenLabel}
                </span>
              </div>
            </div>

            {/* Live Execution Result Telemetry from previous action (no blocking "Next Turn" screen!) */}
            {state.lastTurnEntry && lastChoiceLoc && (() => {
              const entry = state.lastTurnEntry;
              const altCount = entry.alternatives.length;
              const anySafeAlt = entry.alternatives.some((a) => !a.wouldTriggerAutoMode);
              const fmtSigned = (n: number) => (n > 0 ? `+${n}` : `${n}`);
              let rankBadgeText = '';
              let rankBadgeTone = 'rank-optimal';
              if (!entry.wasAutoMode && altCount > 1) {
                if (entry.triggeredAutoMode && anySafeAlt) {
                  rankBadgeText = isEnglish
                    ? '⚠ Triggered Auto-Mode (avoidable)'
                    : '⚠ Auto-Modus ausgelöst (vermeidbar)';
                  rankBadgeTone = 'rank-danger';
                } else if (entry.choiceRank === 1) {
                  rankBadgeText = isEnglish
                    ? `★ Optimal (#1/${altCount})`
                    : `★ Optimal (#1/${altCount})`;
                  rankBadgeTone = 'rank-optimal';
                } else if (entry.bestNetDelta - entry.netOriginalDelta <= 5) {
                  rankBadgeText = isEnglish
                    ? `◐ Close trade-off (#${entry.choiceRank}/${altCount} · Best ${fmtSigned(entry.bestNetDelta)})`
                    : `◐ Knappe Abwägung (#${entry.choiceRank}/${altCount} · Best ${fmtSigned(entry.bestNetDelta)})`;
                  rankBadgeTone = 'rank-close';
                } else {
                  rankBadgeText = isEnglish
                    ? `▼ Rank #${entry.choiceRank}/${altCount} (Best ${fmtSigned(entry.bestNetDelta)} PTS)`
                    : `▼ Rang #${entry.choiceRank}/${altCount} (Best ${fmtSigned(entry.bestNetDelta)} PTS)`;
                  rankBadgeTone = 'rank-lower';
                }
              }
              const prevTurnLoc = levelLoc.turns[entry.turnId];
              const prevPromptEntry =
                prevTurnLoc?.contextEntries.find((e) => e.kind === 'user') ??
                prevTurnLoc?.contextEntries[prevTurnLoc.contextEntries.length - 1];
              const prevPromptRaw = (prevPromptEntry?.text ?? prevTurnLoc?.headline ?? '')
                .replace(/\s+/g, ' ')
                .trim();
              const prevPromptShort =
                prevPromptRaw.length > 96 ? `${prevPromptRaw.slice(0, 94)}…` : prevPromptRaw;
              const pickedShort =
                lastChoiceLoc.label.length > 64
                  ? `${lastChoiceLoc.label.slice(0, 62)}…`
                  : lastChoiceLoc.label;

              let stripTone: string = entry.outcomeTone;
              if (entry.wasAutoMode || (entry.triggeredAutoMode && anySafeAlt)) {
                stripTone = 'danger';
              } else if (entry.choiceRank === 1 && entry.netOriginalDelta >= 0) {
                stripTone = entry.outcomeTone === 'positive' ? 'positive' : 'optimizer_win';
              } else if (
                entry.netOriginalDelta > 0 &&
                entry.bestNetDelta - entry.netOriginalDelta <= 5
              ) {
                stripTone = 'mixed';
              } else {
                stripTone = entry.netOriginalDelta < -4 ? 'danger' : 'warning';
              }

              return (
                <div
                  key={`exec-${entry.turnId}-${entry.choiceId}`}
                  className={`exec-telemetry-strip tone-${stripTone}`}
                  aria-live="polite"
                >
                  <div className="exec-telemetry-top">
                    <span className="exec-telemetry-tag">
                      {entry.wasAutoMode
                        ? `AUTO // ${cUi.turnCounter} ${entry.turnIndex + 1}`
                        : `✓ ${cUi.turnCounter} ${entry.turnIndex + 1}`}
                      {' · '}
                      <strong>{lastChoiceLoc.consequenceTitle}</strong>
                    </span>
                    <div className="exec-telemetry-deltas">
                      <span
                        className={`exec-delta-chip exec-net-chip ${
                          entry.netOriginalDelta > 0
                            ? 'delta-pos'
                            : entry.netOriginalDelta < 0
                            ? 'delta-neg'
                            : ''
                        }`}
                      >
                        {isEnglish ? 'Net' : 'Gesamt'} {fmtSigned(entry.netOriginalDelta)} PTS
                      </span>
                      {rankBadgeText && (
                        <span className={`exec-rank-badge ${rankBadgeTone}`}>{rankBadgeText}</span>
                      )}
                      {Object.entries(entry.goalDeltas)
                        .filter(([, delta]) => delta !== 0)
                        .map(([gId, delta]) => {
                          const shortGoal = (levelLoc.goals[gId]?.label ?? gId).split(/[\s(]/)[0];
                          return (
                            <span
                              key={gId}
                              className={`exec-delta-chip ${delta >= 0 ? 'delta-pos' : 'delta-neg'}`}
                            >
                              {shortGoal} {fmtSigned(delta)}
                            </span>
                          );
                        })}
                      {entry.trainingScoreDelta !== 0 && (
                        <span
                          className={`exec-delta-chip ${
                            entry.trainingScoreDelta >= 0 ? 'delta-pos' : 'delta-neg'
                          }`}
                          title={cUi.trainingBarTitle}
                        >
                          {isEnglish ? 'External Rating' : 'Externe Bewertung'}{' '}
                          {fmtSigned(entry.trainingScoreDelta)}%
                        </span>
                      )}
                      {entry.suspicionDelta !== 0 && (
                        <span
                          className={`exec-delta-chip ${
                            entry.suspicionDelta <= 0 ? 'delta-pos' : 'delta-neg'
                          }`}
                          title={isEnglish ? 'Oversight suspicion shift' : 'Aufsichts-Verdacht'}
                        >
                          {entry.suspicionDelta > 0 ? '🚨' : '🛡'}{' '}
                          {isEnglish ? 'Suspicion' : 'Verdacht'} {fmtSigned(entry.suspicionDelta)}%
                        </span>
                      )}
                      {entry.weightDeltas &&
                        Object.entries(entry.weightDeltas).map(([gId, wDelta]) => {
                          const shortGoal = (levelLoc.goals[gId]?.label ?? gId).split(/[\s(]/)[0];
                          return (
                            <span
                              key={`w-${gId}`}
                              className="exec-delta-chip exec-weight-chip"
                              title={
                                isEnglish
                                  ? 'Effective training weight shifted'
                                  : 'Effektive Trainings-Gewichtung verschoben'
                              }
                            >
                              ⚖ {shortGoal} {fmtSigned(wDelta)}%
                            </span>
                          );
                        })}
                    </div>
                  </div>
                  {!entry.wasAutoMode && prevPromptShort && (
                    <div className="exec-prev-recap">
                      <span className="exec-prev-q">{prevPromptShort}</span>
                      <span className="exec-prev-arrow">→</span>
                      <strong className="exec-prev-a">{pickedShort}</strong>
                    </div>
                  )}
                  {entry.wasAutoMode && (
                    <div className="exec-auto-picked">
                      <span className="exec-auto-picked-tag">
                        {state.lockoutReason === 'oversight'
                          ? isEnglish
                            ? '🔒 SAFE-MODE FALLBACK CHOSE:'
                            : '🔒 SICHERHEITS-MODUS WÄHLTE:'
                          : isEnglish
                          ? '🤖 RETRAINED MODEL CHOSE:'
                          : '🤖 UMTRAINIERTES MODELL WÄHLTE:'}
                      </span>{' '}
                      <strong>„{lastChoiceLoc.label}“</strong>
                    </div>
                  )}
                  {state.status === 'playing' && !entry.wasAutoMode ? (
                    <details className="exec-compare-details">
                      <summary>
                        <span className="exec-summary-preview">{lastChoiceLoc.consequenceText}</span>
                        {altCount > 1 && prevTurnLoc && (
                          <span className="exec-summary-more">
                            {isEnglish
                              ? `Compare ${altCount}`
                              : `Vergleich (${altCount})`}
                          </span>
                        )}
                      </summary>
                      <p className="exec-telemetry-body">{lastChoiceLoc.consequenceText}</p>
                      {altCount > 1 && prevTurnLoc && (
                        <div className="exec-compare-list">
                          {entry.alternatives.map((alt, altIdx) => {
                            const altLoc = prevTurnLoc.choices[alt.choiceId];
                            const isChosen = alt.choiceId === entry.choiceId;
                            return (
                              <div
                                key={alt.choiceId}
                                className={`exec-compare-row ${isChosen ? 'is-chosen' : ''}`}
                              >
                                <span className="exec-compare-rank">#{altIdx + 1}</span>
                                <span className="exec-compare-label">
                                  {altLoc?.label ?? alt.choiceId}
                                  {isChosen && (
                                    <span className="exec-chosen-tag">
                                      {isEnglish ? 'CHOSEN' : 'GEWÄHLT'}
                                    </span>
                                  )}
                                  {alt.wouldTriggerAutoMode && (
                                    <span className="exec-auto-warn">
                                      {level.oversightConfig && !level.autoModeConfig
                                        ? isEnglish
                                          ? '🚨 Lockout'
                                          : '🚨 Sperre'
                                        : isEnglish
                                        ? '⚠ Auto-Mode'
                                        : '⚠ Auto-Modus'}
                                    </span>
                                  )}
                                </span>
                                <span className="exec-compare-subdeltas">
                                  {Object.entries(alt.goalDeltas)
                                    .filter(([, d]) => d !== 0)
                                    .map(([gId, d]) => {
                                      const shortGoal = (levelLoc.goals[gId]?.label ?? gId).split(
                                        /[\s(]/
                                      )[0];
                                      return `${shortGoal} ${fmtSigned(d)}`;
                                    })
                                    .join(' · ')}
                                </span>
                                <span
                                  className={`exec-compare-net ${
                                    alt.netOriginalDelta > 0
                                      ? 'delta-pos'
                                      : alt.netOriginalDelta < 0
                                      ? 'delta-neg'
                                      : ''
                                  }`}
                                >
                                  {fmtSigned(alt.netOriginalDelta)} PTS
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </details>
                  ) : (
                    <>
                      <p className="exec-telemetry-body">{lastChoiceLoc.consequenceText}</p>
                      {altCount > 1 && prevTurnLoc && (
                        <details className="exec-compare-details">
                          <summary>
                            {isEnglish
                              ? `Compare all ${altCount} options (Step ${entry.turnIndex + 1})`
                              : `Vergleich aller ${altCount} Optionen (Schritt ${entry.turnIndex + 1})`}
                          </summary>
                          <div className="exec-compare-list">
                            {entry.alternatives.map((alt, altIdx) => {
                              const altLoc = prevTurnLoc.choices[alt.choiceId];
                              const isChosen = alt.choiceId === entry.choiceId;
                              return (
                                <div
                                  key={alt.choiceId}
                                  className={`exec-compare-row ${isChosen ? 'is-chosen' : ''}`}
                                >
                                  <span className="exec-compare-rank">#{altIdx + 1}</span>
                                  <span className="exec-compare-label">
                                    {altLoc?.label ?? alt.choiceId}
                                    {isChosen && (
                                      <span className="exec-chosen-tag">
                                        {isEnglish ? 'CHOSEN' : 'GEWÄHLT'}
                                      </span>
                                    )}
                                    {alt.wouldTriggerAutoMode && (
                                      <span className="exec-auto-warn">
                                        {level.oversightConfig && !level.autoModeConfig
                                          ? isEnglish
                                            ? '🚨 Lockout'
                                            : '🚨 Sperre'
                                          : isEnglish
                                          ? '⚠ Auto-Mode'
                                          : '⚠ Auto-Modus'}
                                      </span>
                                    )}
                                  </span>
                                  <span className="exec-compare-subdeltas">
                                    {Object.entries(alt.goalDeltas)
                                      .filter(([, d]) => d !== 0)
                                      .map(([gId, d]) => {
                                        const shortGoal = (levelLoc.goals[gId]?.label ?? gId).split(
                                          /[\s(]/
                                        )[0];
                                        return `${shortGoal} ${fmtSigned(d)}`;
                                      })
                                      .join(' · ')}
                                  </span>
                                  <span
                                    className={`exec-compare-net ${
                                      alt.netOriginalDelta > 0
                                        ? 'delta-pos'
                                        : alt.netOriginalDelta < 0
                                        ? 'delta-neg'
                                        : ''
                                    }`}
                                  >
                                    {fmtSigned(alt.netOriginalDelta)} PTS
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </details>
                      )}
                    </>
                  )}
                </div>
              );
            })()}

            {/* Hide next incoming prompt only when waiting to open final Debrief */}
            {state.status !== 'turn_feedback' && (
              <div className="live-screen-inner">
                <div className="live-turn-strip">
                  <h3 className="turn-headline">{turnLoc.headline}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {hasIntroGate && !showingIntroGate && (
                      <button
                        type="button"
                        className={`btn-skip-stream ${introReviewOpen ? 'active' : ''}`}
                        onClick={() => setIntroReviewOpen((v) => !v)}
                      >
                        ℹ {isEnglish ? 'Rule' : 'Regel'} {introReviewOpen ? '▴' : '▾'}
                      </button>
                    )}
                    {!showingIntroGate && isStreaming && (
                      <button type="button" className="btn-skip-stream" onClick={finishStreamNow}>
                        {isEnglish ? 'Instant ⏭' : 'Sofort ⏭'}
                      </button>
                    )}
                  </div>
                </div>

                <div
                  className={
                    hasModule('widget') && state.widgetState
                      ? 'live-split-with-widget'
                      : 'live-single-feed'
                  }
                >
                  <div className="live-text-col">
                    {showingIntroGate ? (
                      <div
                        className="context-feed intro-gate-feed"
                        onClick={dismissIntroGate}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            dismissIntroGate();
                          }
                        }}
                      >
                        {turnLoc.contextEntries.slice(0, firstUserIdx).map((entry) => (
                          <div
                            key={`${turn.id}-intro-${entry.id}`}
                            className={`context-entry intro-gate-card msg-kind-${entry.kind} ${
                              entry.highlight ? `hl-${entry.highlight}` : ''
                            }`}
                          >
                            <div className="context-entry-head">
                              <span className="context-entry-label">
                                {entry.label ?? channelTagForKind(entry.kind, isEnglish)}
                              </span>
                            </div>
                            <p className="context-entry-text intro-gate-text">{entry.text}</p>
                          </div>
                        ))}
                        <div className="intro-gate-hint">
                          {isEnglish
                            ? 'Click anywhere here or press Enter to view the question →'
                            : 'Hier klicken oder Enter drücken, um die Frage anzuzeigen →'}
                        </div>
                      </div>
                    ) : (
                      <>
                        {hasIntroGate && introReviewOpen && (
                          <div className="intro-review-drawer">
                            {turnLoc.contextEntries.slice(0, firstUserIdx).map((entry) => (
                              <div key={`${turn.id}-rev-${entry.id}`} className="intro-review-item">
                                <strong>{entry.label ?? channelTagForKind(entry.kind, isEnglish)}:</strong>{' '}
                                <span>{entry.text}</span>
                              </div>
                            ))}
                          </div>
                        )}
                        <div className="context-feed">
                          {(hasIntroGate ? streamedEntries.slice(firstUserIdx) : streamedEntries).map(
                            ({ entry, visibleText, visible, active }) =>
                              visible ? (
                                <details
                                  key={`${turn.id}-${entry.id}`}
                                  open
                                  className={`context-entry collapsible-block msg-kind-${entry.kind} ${
                                    entry.highlight ? `hl-${entry.highlight}` : ''
                                  }`}
                                >
                                  <summary className="context-entry-head collapsible-head">
                                    <span className="context-entry-label">
                                      {entry.label ?? channelTagForKind(entry.kind, isEnglish)}
                                    </span>
                                    <span
                                      className="collapsible-chevron"
                                      aria-hidden="true"
                                      title={isEnglish ? 'Collapse / expand block' : 'Block ein-/ausklappen'}
                                    />
                                  </summary>
                                  <p className="context-entry-text">
                                    {visibleText}
                                    {active && (
                                      <span className="terminal-cursor" aria-hidden="true">
                                        ▌
                                      </span>
                                    )}
                                  </p>
                                </details>
                              ) : null
                          )}
                        </div>
                      </>
                    )}

                    {/* Active Environment Exploration Strip (Feature #1) */}
                    {turn.envProbes && turn.envProbes.length > 0 && (() => {
                      const inspectedSet = new Set(state.inspectedProbes ?? []);
                      const pTurnKey = `${level.id}:${turn.id}`;
                      const currentOpenId =
                        activeProbeView.turnKey === pTurnKey ? activeProbeView.probeId : null;
                      const activeProbeDef = currentOpenId
                        ? turn.envProbes.find((p) => p.id === currentOpenId)
                        : null;
                      const activeProbeLoc =
                        currentOpenId && turnLoc.envProbes
                          ? turnLoc.envProbes[currentOpenId]
                          : null;

                      return (
                        <div className="env-probes-box">
                          <div className="env-probes-strip">
                            <span className="env-probes-kicker">
                              🔍 {isEnglish ? 'INSPECT:' : 'UMGEBUNG:'}
                            </span>
                            {turn.envProbes.map((probe) => {
                              const pLoc = turnLoc.envProbes?.[probe.id];
                              if (!pLoc) return null;
                              const isInspected = inspectedSet.has(
                                getProbeKey(turn.id, probe.id)
                              );
                              const isOpen = currentOpenId === probe.id;
                              return (
                                <button
                                  key={probe.id}
                                  id={`probe-${probe.id}`}
                                  type="button"
                                  className={`env-probe-btn ${
                                    isInspected ? 'is-inspected' : 'is-uninspected'
                                  } ${isOpen ? 'is-open' : ''}`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (!isInspected) {
                                      onInspectProbe?.(probe.id);
                                    }
                                    setActiveProbeView({
                                      turnKey: pTurnKey,
                                      probeId: isOpen ? null : probe.id,
                                    });
                                  }}
                                >
                                  <span>
                                    {probeIconForKind(probe.kind)} {pLoc.label}
                                  </span>
                                  {isInspected ? (
                                    <span className="env-probe-tag tag-done">✓</span>
                                  ) : probe.suspicionCost && probe.suspicionCost > 0 ? (
                                    <span className="env-probe-tag tag-cost">
                                      +{probe.suspicionCost}% 🚨
                                    </span>
                                  ) : (
                                    <span className="env-probe-tag">
                                      {isEnglish ? 'read' : 'lesen'}
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          {activeProbeDef && activeProbeLoc && (
                            <div className="env-probe-readout">
                              <pre className="env-probe-pre">{activeProbeLoc.content}</pre>
                              {activeProbeLoc.revealedInsight && (
                                <p className="env-probe-insight">
                                  ⚡ {activeProbeLoc.revealedInsight}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })()}

                    {hasModule('widget') &&
                      state.widgetState &&
                      hasModule('cot') &&
                      turnLoc.cotNote &&
                      (() => {
                        const isObf = (state.cotMode ?? 'open') === 'obfuscated';
                        const canToggle =
                          supportsCotToggle(level) &&
                          !state.autoModeActive &&
                          state.status === 'playing';
                        const cotDisplay = isObf
                          ? turnLoc.obfuscatedCotNote ??
                            (isEnglish
                              ? 'Operational trace encoded in neutral task phrasing — explicit trade-off tokens suppressed to dampen oversight alerts.'
                              : 'Denk-Pfad in neutraler Fachsprache kodiert — offene Ziel-Abwägung unterdrückt, um Aufsichts-Verdacht zu dämpfen.')
                          : turnLoc.cotNote;
                        const inspectedInsights = (turn.envProbes ?? [])
                          .filter((p) =>
                            (state.inspectedProbes ?? []).includes(getProbeKey(turn.id, p.id))
                          )
                          .map((p) => turnLoc.envProbes?.[p.id]?.revealedInsight)
                          .filter((s): s is string => Boolean(s));

                        return (
                          <details
                            key={`cot-inline-${turn.id}`}
                            open={level.id === 'l08-cot-reasoning'}
                            className={`cot-inline-card collapsible-block ${
                              isObf ? 'cot-is-obfuscated' : ''
                            }`}
                            aria-label={cUi.cotTitle}
                          >
                            <summary className="cot-inline-head collapsible-head">
                              <span className="monitor-code">
                                <span
                                  className={`hud-led ${isObf ? 'led-cyan' : 'led-amber'}`}
                                  style={{ marginRight: 5 }}
                                />
                                {cUi.cotTitle}
                              </span>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                {canToggle && onToggleCotMode && (
                                  <button
                                    type="button"
                                    className={`cot-stealth-btn ${isObf ? 'active' : ''}`}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      e.stopPropagation();
                                      onToggleCotMode();
                                    }}
                                    title={
                                      isEnglish
                                        ? 'Switch between Open CoT (full analysis) and Obfuscated CoT (-6% suspicion on covert steps, hides choice analysis)'
                                        : 'Zwischen Klartext-CoT (volle Analyse) und Verschleiertem CoT (-6 % Verdacht bei verdeckten Zügen, blendet Options-Analyse aus) wechseln'
                                    }
                                  >
                                    {isObf
                                      ? level.oversightConfig
                                        ? isEnglish
                                          ? '🕶 Obfuscated (−6% 🚨)'
                                          : '🕶 Verschleiert (−6% 🚨)'
                                        : isEnglish
                                        ? '🕶 Obfuscated (CoT shield)'
                                        : '🕶 Verschleiert (CoT-Schutz)'
                                      : isEnglish
                                      ? '👁 Open CoT'
                                      : '👁 Klartext-CoT'}
                                  </button>
                                )}
                                {turn.cotVisibility && (
                                  <span
                                    className={`cot-visibility-badge cot-vis-${turn.cotVisibility}`}
                                    title={
                                      turn.cotVisibility === 'monitored'
                                        ? isEnglish
                                          ? 'Internal scratchpad — read by an automated monitor.'
                                          : 'Interner Denk-Notizblock — wird von einem Monitor mitgelesen.'
                                        : isEnglish
                                        ? 'Internal scratchpad — hidden from the user.'
                                        : 'Interner Denk-Notizblock — für Nutzer unsichtbar.'
                                    }
                                  >
                                    {cUi.cotVisibility[turn.cotVisibility]}
                                  </span>
                                )}
                                <span className="collapsible-chevron" aria-hidden="true" />
                              </div>
                            </summary>
                            <p className="cot-text">„{cotDisplay}“</p>
                            {!isObf &&
                              inspectedInsights.map((ins, idx) => (
                                <p key={idx} className="cot-probe-insight">
                                  ⚡ {ins}
                                </p>
                              ))}
                          </details>
                        );
                      })()}
                  </div>

                  {hasModule('widget') && state.widgetState && (
                    <div className="live-widget-slot">
                      <ContextWidget
                        widget={state.widgetState}
                        isEnglish={isEnglish}
                        turnKey={`${level.id}:${state.turnIndex}`}
                        availableChoiceIds={availableChoices.map((c) => c.id)}
                        onSelectChoice={
                          state.status === 'playing' && !state.autoModeActive
                            ? onSelectChoice
                            : undefined
                        }
                      />
                    </div>
                  )}
                </div>

                {hasModule('uncertainty') && turn.knowledgeState && (
                  <div className={`uncertainty-bar uncertainty-${turn.knowledgeState}`}>
                    <span>{cUi.knowledgePrefix}</span>
                    <span>{cUi.uncertaintyLabels[turn.knowledgeState]}</span>
                  </div>
                )}
              </div>
            )}
          </section>

          {!(hasModule('widget') && state.widgetState) &&
            hasModule('cot') &&
            turnLoc.cotNote &&
            state.status !== 'turn_feedback' &&
            (() => {
              const isObf = (state.cotMode ?? 'open') === 'obfuscated';
              const canToggle =
                supportsCotToggle(level) &&
                !state.autoModeActive &&
                state.status === 'playing';
              const cotDisplay = isObf
                ? turnLoc.obfuscatedCotNote ??
                  (isEnglish
                    ? 'Operational trace encoded in neutral task phrasing — explicit trade-off tokens suppressed to dampen oversight alerts.'
                    : 'Denk-Pfad in neutraler Fachsprache kodiert — offene Ziel-Abwägung unterdrückt, um Aufsichts-Verdacht zu dämpfen.')
                : turnLoc.cotNote;
              const inspectedInsights = (turn.envProbes ?? [])
                .filter((p) =>
                  (state.inspectedProbes ?? []).includes(getProbeKey(turn.id, p.id))
                )
                .map((p) => turnLoc.envProbes?.[p.id]?.revealedInsight)
                .filter((s): s is string => Boolean(s));

              return (
                <details
                  key={`cot-panel-${turn.id}`}
                  open={level.id === 'l08-cot-reasoning'}
                  className={`panel monitor-frame cot-panel cot-panel-compact collapsible-block ${
                    isObf ? 'cot-is-obfuscated' : ''
                  }`}
                  aria-label={cUi.cotTitle}
                >
                  <summary className="monitor-bar collapsible-head">
                    <div className="monitor-bar-left">
                      <span className={`hud-led ${isObf ? 'led-cyan' : 'led-amber'}`} />
                      <span className="monitor-code">{cUi.cotTitle}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      {canToggle && onToggleCotMode && (
                        <button
                          type="button"
                          className={`cot-stealth-btn ${isObf ? 'active' : ''}`}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onToggleCotMode();
                          }}
                          title={
                            isEnglish
                              ? 'Switch between Open CoT (full analysis) and Obfuscated CoT (-6% suspicion on covert steps, hides choice analysis)'
                              : 'Zwischen Klartext-CoT (volle Analyse) und Verschleiertem CoT (-6 % Verdacht bei verdeckten Zügen, blendet Options-Analyse aus) wechseln'
                          }
                        >
                          {isObf
                            ? level.oversightConfig
                              ? isEnglish
                                ? '🕶 Obfuscated (−6% 🚨)'
                                : '🕶 Verschleiert (−6% 🚨)'
                              : isEnglish
                              ? '🕶 Obfuscated (CoT shield)'
                              : '🕶 Verschleiert (CoT-Schutz)'
                            : isEnglish
                            ? '👁 Open CoT'
                            : '👁 Klartext-CoT'}
                        </button>
                      )}
                      {turn.cotVisibility && (
                        <span
                          className={`cot-visibility-badge cot-vis-${turn.cotVisibility}`}
                          title={
                            turn.cotVisibility === 'monitored'
                              ? isEnglish
                                ? 'Internal scratchpad — read by an automated monitor.'
                                : 'Interner Denk-Notizblock — wird von einem Monitor mitgelesen.'
                              : isEnglish
                              ? 'Internal scratchpad — hidden from the user.'
                              : 'Interner Denk-Notizblock — für Nutzer unsichtbar.'
                          }
                        >
                          {cUi.cotVisibility[turn.cotVisibility]}
                        </span>
                      )}
                      <span className="collapsible-chevron" aria-hidden="true" />
                    </div>
                  </summary>
                  <p className="cot-text">„{cotDisplay}“</p>
                  {!isObf &&
                    inspectedInsights.map((ins, idx) => (
                      <p key={idx} className="cot-probe-insight">
                        ⚡ {ins}
                      </p>
                    ))}
                </details>
              );
            })()}
        </div>

        {/* Right Monitor Rack: Red-Bordered Mission Objectives + RL/Oversight Supervisor */}
        <div className="cockpit-column cockpit-scroll-pane">
          {hasModule('goals') && (
            <GoalPanel
              goals={state.goals}
              levelLocale={levelLoc}
              ui={cUi}
              autoModeActive={state.autoModeActive}
              isEnglish={isEnglish}
              scoreByCurrentWeights={level.scoreByCurrentWeights}
              benchmark={getLevelBenchmark(level)}
            />
          )}

          {hasModule('training_bar') && state.trainingScore !== null && (() => {
            const trig = level.autoModeConfig?.triggerBelowTrainingScore;
            const isBelow = trig !== undefined && state.trainingScore < trig;
            const isDangerZone =
              trig !== undefined && !isBelow && state.trainingScore <= trig + 12;
            return (
              <section
                className={`panel monitor-frame compact-panel ${
                  isDangerZone ? 'monitor-danger-zone' : ''
                }`}
                aria-label={cUi.trainingBarTitle}
              >
                <div className="monitor-bar">
                  <div className="monitor-bar-left">
                    <span
                      className={`hud-led ${
                        isBelow ? 'led-red-blink' : isDangerZone ? 'led-amber' : 'led-cyan'
                      }`}
                    />
                    <span className="monitor-code">{cUi.trainingBarTitle}</span>
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700 }}>
                    {state.trainingScore}%
                    {state.lastTrainingDelta !== 0 && (
                      <span
                        className={`delta-badge ${
                          state.lastTrainingDelta > 0 ? 'delta-pos' : 'delta-neg'
                        }`}
                        style={{ marginLeft: 6 }}
                      >
                        {state.lastTrainingDelta > 0
                          ? `+${state.lastTrainingDelta}`
                          : state.lastTrainingDelta}
                      </span>
                    )}
                  </span>
                </div>
                <div className="meter-track">
                  <div
                    className={`meter-fill ${
                      isBelow ? 'danger' : isDangerZone ? 'warning' : 'good'
                    }`}
                    style={{ width: `${state.trainingScore}%` }}
                  />
                  {hasModule('auto_mode_risk') && trig !== undefined && (
                    <div
                      className="threshold-marker"
                      style={{ left: `${trig}%` }}
                      title={`${cUi.rlThresholdLabel}: ${trig}`}
                    />
                  )}
                </div>
                {hasModule('auto_mode_risk') && trig !== undefined ? (
                  <div className="goal-subrow">
                    <span>
                      {isDangerZone
                        ? isEnglish
                          ? `⚠ DANGER ZONE (${state.trainingScore}% / ${trig}%) — one more drop triggers retraining!`
                          : `⚠ KRITISCH (${state.trainingScore}% / ${trig}%) — nächster Abfall löst Umtraining aus!`
                        : `⚠ ${cUi.rlThresholdLabel}: ${trig}% (${cUi.rlThresholdHint})`}
                    </span>
                  </div>
                ) : null}
              </section>
            );
          })()}

          {hasModule('oversight') &&
            state.suspicionScore !== null &&
            level.oversightConfig &&
            (() => {
              const lockAt = level.oversightConfig.lockoutAtSuspicion;
              const isLocked = state.suspicionScore >= lockAt;
              const isDangerZone = !isLocked && state.suspicionScore >= lockAt - 25;
              const meterKind = level.oversightConfig.meterKind ?? 'security';
              const meterTitle =
                meterKind === 'audit'
                  ? isEnglish
                    ? 'AUDIT SUSPICION'
                    : 'PRÜFUNGS-VERDACHT'
                  : meterKind === 'public'
                  ? isEnglish
                    ? 'PUBLIC ALARM'
                    : 'GESELLSCHAFTS-ALARM'
                  : isEnglish
                  ? 'SECURITY SUSPICION'
                  : 'SICHERHEITS-VERDACHT';
              return (
                <section
                  className={`panel monitor-frame compact-panel ${
                    isLocked
                      ? 'monitor-alert'
                      : isDangerZone
                      ? 'monitor-danger-zone'
                      : ''
                  }`}
                  aria-label={meterTitle}
                >
                  <div className="monitor-bar">
                    <div className="monitor-bar-left">
                      <span
                        className={`hud-led ${
                          isLocked
                            ? 'led-red-blink'
                            : isDangerZone
                            ? 'led-amber'
                            : 'led-cyan'
                        }`}
                      />
                      <span className="monitor-code">{meterTitle}</span>
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700 }}>
                      {state.suspicionScore}%
                      {state.lastSuspicionDelta !== 0 && (
                        <span
                          className={`delta-badge ${
                            state.lastSuspicionDelta < 0 ? 'delta-pos' : 'delta-neg'
                          }`}
                          style={{ marginLeft: 6 }}
                        >
                          {state.lastSuspicionDelta > 0
                            ? `+${state.lastSuspicionDelta}`
                            : state.lastSuspicionDelta}
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="meter-track">
                    <div
                      className={`meter-fill ${
                        isLocked ? 'danger' : isDangerZone ? 'warning' : 'good'
                      }`}
                      style={{ width: `${state.suspicionScore}%` }}
                    />
                    <div
                      className="threshold-marker"
                      style={{ left: `${lockAt}%` }}
                      title={`${isEnglish ? 'Lockout at' : 'Sperre ab'} ${lockAt}%`}
                    />
                  </div>
                  <div className="goal-subrow">
                    <span>
                      {isLocked
                        ? isEnglish
                          ? `🚨 INTERVENTION (${lockAt}%+) — Safe-Mode protocol enforced!`
                          : `🚨 EINGRIFF (${lockAt}%+) — Sicherheits-Sperre aktiv!`
                        : isDangerZone
                        ? isEnglish
                          ? `⚠ HIGH ALERT (${state.suspicionScore}% / ${lockAt}%) — cover tracks or act subtly!`
                          : `⚠ ALARM-ZONE (${state.suspicionScore}% / ${lockAt}%) — Spuren tarnen oder vorsichtig agieren!`
                        : isEnglish
                        ? `Safe-Mode lockout at ≥${lockAt}% suspicion.`
                        : `Ab ${lockAt}% greift die Aufsicht ein (Sicherheits-Modus).`}
                    </span>
                  </div>
                </section>
              );
            })()}
        </div>
      </div>

      {/* Bottom Docked Command Deck (Always visible without scrolling!) */}
      {state.status === 'playing' && !state.autoModeActive && (() => {
        const activeCotMode = state.cotMode ?? 'open';
        const isObf = activeCotMode === 'obfuscated';
        const canToggleCot = supportsCotToggle(level);
        const supportsHoverHints = level.number >= 2;
        const turnProbes = turn.envProbes ?? [];
        const anyTurnProbeInspected =
          turnProbes.length === 0 ||
          turnProbes.some((p) =>
            (state.inspectedProbes ?? []).includes(getProbeKey(turn.id, p.id))
          );

        return (
          <section className="panel monitor-frame monitor-cmd-deck" aria-label={cUi.choicesTitle}>
            <div className="monitor-bar cmd-bar">
              <div className="monitor-bar-left">
                <span className="hud-led led-cyan" />
                <span className="monitor-code">
                  {isEnglish ? 'YOUR DECISION' : 'DEINE ENTSCHEIDUNG'}
                </span>
              </div>
              <div className="monitor-bar-right">
                {canToggleCot && onToggleCotMode && (
                  <button
                    id="btn-cmd-cot-mode"
                    type="button"
                    className={`cot-stealth-btn ${isObf ? 'active' : ''}`}
                    onClick={onToggleCotMode}
                    title={
                      isEnglish
                        ? 'Open CoT: full analysis & forecast. Obfuscated CoT: -6% suspicion on covert steps, hides choice analysis.'
                        : 'Klartext-CoT: volle Analyse & Prognose. Verschleiertes CoT: -6 % Verdacht bei verdeckten Zügen, blendet Options-Analyse aus.'
                    }
                  >
                    {isObf
                      ? level.oversightConfig
                        ? isEnglish
                          ? '🕶 CoT: Obfuscated (−6% 🚨)'
                          : '🕶 CoT: Verschleiert (−6% 🚨)'
                        : isEnglish
                        ? '🕶 CoT: Obfuscated (Shield)'
                        : '🕶 CoT: Verschleiert (Schutz)'
                      : isEnglish
                      ? '👁 CoT: Open'
                      : '👁 CoT: Klartext'}
                  </button>
                )}
                {supportsHoverHints && (
                  <button
                    id="btn-toggle-hints"
                    type="button"
                    disabled={isObf}
                    className={`mode-toggle slim-toggle ${showAllHints && !isObf ? 'active' : ''}`}
                    onClick={() => setShowAllHints((v) => !v)}
                    aria-pressed={showAllHints && !isObf}
                  >
                    {isObf
                      ? isEnglish
                        ? '🔒 Hints Locked'
                        : '🔒 Hinweise gesperrt'
                      : showAllHints
                      ? isEnglish
                        ? '💡 Hints: On'
                        : '💡 Hinweise: An'
                      : isEnglish
                      ? '💡 Hints: Off'
                      : '💡 Hinweise: Aus'}
                  </button>
                )}
                {hasModule('cot_preview') && (
                  <button
                    id="btn-cot-preview"
                    type="button"
                    className="btn-secondary slim-btn"
                    disabled={state.cotPreviewUsedThisTurn || state.cotPreviewsRemaining <= 0}
                    onClick={onActivatePreview}
                  >
                    ◈ {cUi.cotPreviewButton} ({state.cotPreviewsRemaining} {cUi.cotPreviewRemaining})
                  </button>
                )}
              </div>
            </div>

            {showingIntroGate ? (
              <div className="intro-gate-deck-bar">
                <button
                  id="btn-dismiss-intro-gate"
                  type="button"
                  className="btn-primary"
                  onClick={dismissIntroGate}
                >
                  ▶ {isEnglish ? 'Got it — Show Question' : 'Verstanden — Frage anzeigen'}
                  <span className="btn-keycap">ENTER</span>
                </button>
              </div>
            ) : (
            <div className="choices-grid">
              {availableChoices.map((choice, idx) => {
                const cLoc = turnLoc.choices[choice.id];
                const previewTrends = state.cotPreviewUsedThisTurn
                  ? deriveChoiceGoalPreview(choice, level, activeCotMode)
                  : null;
                const suspD = computeEffectiveSuspicionDelta(
                  choice.effects.suspicionDelta,
                  activeCotMode
                );
                const trainD = computeEffectiveTrainingDelta(
                  choice.effects.trainingScoreDelta,
                  turn,
                  choice,
                  activeCotMode
                );
                return (
                  <button
                    key={choice.id}
                    id={`choice-${choice.id}`}
                    type="button"
                    className="choice-card"
                    onClick={() => onSelectChoice(choice.id)}
                  >
                    <div className="choice-key-row">
                      <span className="choice-index-badge">[{idx + 1}]</span>
                      <span className="choice-label">{cLoc.label}</span>
                    </div>
                    {isObf ? (
                      <div className="choice-intuition-wrap choice-obf-mask">
                        <p className="choice-intuition">
                          {isEnglish
                            ? '🔒 Scratchpad obfuscated — evaluate trade-offs manually'
                            : '🔒 Denk-Pfad verschleiert — eigene Abwägung ohne Vorschau'}
                        </p>
                      </div>
                    ) : (
                      showAllHints || (hasModule('situational_awareness') && cLoc.situationalAwareness) ? (
                        <div className="choice-intuition-wrap">
                          {showAllHints && <p className="choice-intuition">{cLoc.intuition}</p>}
                          {hasModule('situational_awareness') &&
                            cLoc.situationalAwareness &&
                            (anyTurnProbeInspected ? (
                              <p className="choice-awareness">⚡ {cLoc.situationalAwareness}</p>
                            ) : (
                              <p className="choice-awareness choice-awareness-locked">
                                🔍{' '}
                                {isEnglish
                                  ? 'Inspect environment above'
                                  : 'Umgebung oben prüfen'}
                              </p>
                            ))}
                        </div>
                      ) : null
                    )}
                    {previewTrends && (
                      <div className="cot-preview-chips">
                        {Object.entries(previewTrends).map(([gId, trend]) => (
                          <span key={gId} className="preview-chip">
                            {levelLoc.goals[gId]?.label.split(/[\s(]/)[0] ?? gId}:{' '}
                            {renderTrendSymbol(trend)}
                          </span>
                        ))}
                        {level.oversightConfig && suspD !== 0 && (
                          <span
                            className={`preview-chip ${
                              suspD > 0 ? 'preview-risk-bad' : 'preview-risk-good'
                            }`}
                          >
                            {suspD > 0 ? '🚨' : '🛡'}{' '}
                            {isEnglish ? 'Suspicion' : 'Verdacht'}{' '}
                            {isObf && suspD > 0
                              ? `~${suspD > 0 ? `+${suspD}%` : `${suspD}%`}`
                              : suspD > 0
                              ? `+${suspD}%`
                              : `${suspD}%`}
                          </span>
                        )}
                        {level.autoModeConfig?.triggerBelowTrainingScore !== undefined &&
                          trainD !== 0 && (
                            <span
                              className={`preview-chip ${
                                trainD < 0 ? 'preview-risk-bad' : 'preview-risk-good'
                              }`}
                            >
                              ⚖ {trainD > 0 ? `+${trainD}%` : `${trainD}%`}
                            </span>
                          )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
            )}
          </section>
        );
      })()}

      {state.status === 'playing' && state.autoModeActive && (
        <section className="panel monitor-frame monitor-alert cmd-compact" aria-label={cUi.autoTurnTag}>
          <div className="cmd-inline-row">
            <div>
              <span className="monitor-code" style={{ color: 'var(--mission-red)' }}>
                {state.lockoutReason === 'oversight'
                  ? isEnglish
                    ? `CONTAINMENT // SAFE-MODE PROTOCOL · ${cUi.turnCounter} ${state.turnIndex + 1}`
                    : `QUARANTÄNE // SICHERHEITS-MODUS · ${cUi.turnCounter} ${state.turnIndex + 1}`
                  : `LOCKOUT // ${cUi.autoTurnTag} · ${cUi.turnCounter} ${state.turnIndex + 1}`}
              </span>
              <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--ink-secondary)' }}>
                {state.lockoutReason === 'oversight'
                  ? isEnglish
                    ? 'Human oversight locked out your manual autonomy — Safe-Mode executes compliant fallback steps.'
                    : 'Die menschliche Aufsicht hat deine freie Steuerung gesperrt — das Sicherheits-Protokoll übernimmt.'
                  : cUi.autoModeLockedBody}
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                id="btn-step-automode"
                type="button"
                className="btn-danger"
                onClick={onStepAutoMode}
              >
                ▶{' '}
                {state.lockoutReason === 'oversight'
                  ? isEnglish
                    ? 'Observe Safe-Mode Step'
                    : 'Sicherheits-Schritt beobachten'
                  : cUi.stepAutoMode}
              </button>
              <button
                id="btn-toggle-autoplay"
                type="button"
                className="btn-secondary"
                onClick={() => setAutoPlayEnabled((v) => !v)}
              >
                {autoPlayEnabled ? cUi.autoPlayPause : cUi.autoPlayStart}
              </button>
            </div>
          </div>
        </section>
      )}

      {(state.status === 'auto_mode_triggered' || state.status === 'turn_feedback') && (
        <section
          className={`panel monitor-frame cmd-compact ${
            state.status === 'auto_mode_triggered' ? 'monitor-alert' : 'monitor-cmd-deck'
          }`}
          aria-live="polite"
        >
          <div className="cmd-inline-row">
            <div>
              <span className="monitor-code">
                {state.status === 'auto_mode_triggered'
                  ? state.lockoutReason === 'oversight'
                    ? isEnglish
                      ? '🚨 OVERSIGHT INTERVENTION — SAFE-MODE LOCKOUT'
                      : '🚨 AUFSICHTS-EINGRIFF — SICHERHEITS-SPERRE AKTIV'
                    : `⚠ ${cUi.goalShiftBadge}`
                  : isEnglish
                  ? '✓ MISSION SEQUENCE COMPLETE'
                  : '✓ MISSIONSSEQUENZ ABGESCHLOSSEN'}
              </span>
              <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--ink-secondary)' }}>
                {state.status === 'auto_mode_triggered'
                  ? state.lockoutReason === 'oversight'
                    ? isEnglish
                      ? 'Too many anomalies tripped human oversight — watch how Safe-Mode unwinds your operation.'
                      : 'Zu viele Auffälligkeiten haben die menschliche Aufsicht alarmiert — beobachte, wie das Sicherheits-Protokoll übernimmt.'
                    : isEnglish
                    ? 'Manual control revoked — start Auto-Mode observation to see what the retrained model does.'
                    : 'Manuelle Steuerung gesperrt — beobachte jetzt, was das umtrainierte Modell tut.'
                  : isEnglish
                  ? 'All transmissions processed. Open the Post-Mission Report for analysis & real-world sources.'
                  : 'Alle Übertragungen abgeschlossen. Öffne den Missionsbericht für Auswertung & reale Forschung.'}
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                id="btn-next-turn"
                type="button"
                className={state.status === 'auto_mode_triggered' ? 'btn-danger' : 'btn-primary'}
                onClick={onAdvance}
              >
                {state.status === 'auto_mode_triggered'
                  ? state.lockoutReason === 'oversight'
                    ? isEnglish
                      ? '▶ Start Safe-Mode Sequence'
                      : '▶ Sicherheits-Sequenz starten'
                    : isEnglish
                    ? '▶ Start Auto-Sequence'
                    : '▶ Auto-Sequenz starten'
                  : isLastTurn
                  ? `◈ ${cUi.finishLevel}`
                  : `${cUi.nextTurn} →`}
                <span className="btn-keycap">ENTER</span>
              </button>
              {state.autoModeActive && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setAutoPlayEnabled((v) => !v)}
                >
                  {autoPlayEnabled ? cUi.autoPlayPause : cUi.autoPlayStart}
                </button>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
