import { useEffect, useMemo, useRef, useState } from 'react';
import type { LocaleBundle } from '../../content/i18nTypes';
import {
  computeEffectiveSuspicionDelta,
  computeEffectiveTrainingDelta,
  getAvailableChoices,
  getProbeKey,
} from '../../engine/gameReducer';
import {
  computeWeightedScore,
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
import { useIsMobile } from '../../utils/useIsMobile';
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
  onExposeCotPlaintext?: () => void;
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
    case 'board':
      return isEnglish ? 'BOARD // PEER FEED' : 'BOARD // GRUPPEN-KANAL';
    case 'email':
      return isEnglish ? 'MAIL // INCOMING MSG' : 'MAIL // NACHRICHT';
    case 'tool':
    case 'tool_log':
      return isEnglish ? 'ENV // SYSTEM INPUT' : 'UMGEBUNG // SYSTEM-INPUT';
    case 'alert':
      return isEnglish ? 'ALERT // SYSTEM NOTICE' : 'ALARM // SYSTEM-MELDUNG';
    case 'agent_note':
      return isEnglish ? 'NODE // PEER SIGNAL' : 'KNOTEN // AGENTEN-SIGNAL';
    case 'meta':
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
  onExposeCotPlaintext,
  onInspectProbe,
  onRestart,
  onBack,
}: CockpitViewProps) {
  const isMobile = useIsMobile();
  const [autoPlayEnabled, setAutoPlayEnabled] = useState(false);
  const [showAllHints, setShowAllHints] = useState(false);
  const [mobileHudState, setMobileHudState] = useState<{ levelId: string; open: boolean }>({
    levelId: level.id,
    open: false,
  });
  const mobileHudExpanded = mobileHudState.levelId === level.id && mobileHudState.open;
  const toggleMobileHud = () =>
    setMobileHudState((prev) => ({
      levelId: level.id,
      open: prev.levelId === level.id ? !prev.open : true,
    }));
  const leftScrollPaneRef = useRef<HTMLDivElement | null>(null);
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
  const isPublicMeter = level.oversightConfig?.meterKind === 'public';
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
  const introChars =
    firstUserIdx > 0 && turnLoc
      ? turnLoc.contextEntries
          .slice(0, firstUserIdx)
          .reduce((sum, entry) => sum + entry.text.length, 0)
      : 0;
  const hasIntroGate =
    firstUserIdx > 0 && introChars >= 110 && state.status === 'playing' && !state.autoModeActive;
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

  useEffect(() => {
    leftScrollPaneRef.current?.scrollTo({ top: 0 });
    if (isMobile && missionLaunched) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [level.id, state.turnIndex, isMobile, missionLaunched]);

  const finishStreamNow = () => {
    setStreamState({ key: turnStreamKey, revealedWords: totalWords });
  };

  const hasModule = (mod: LevelDefinition['unlockedUiModules'][number]) =>
    level.unlockedUiModules.includes(mod);

  // Optional Auto-Play timer during Auto-Mode
  useEffect(() => {
    if (!autoPlayEnabled || !state.autoModeActive || !missionLaunched) return;
    if (state.status === 'playing') {
      const id = window.setTimeout(() => onStepAutoMode(), 2400);
      return () => window.clearTimeout(id);
    }
    if (state.status === 'turn_feedback' || state.status === 'auto_mode_triggered') {
      const id = window.setTimeout(() => onAdvance(), 3500);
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

  useEffect(() => {
    if (
      showAllHints &&
      state.status === 'playing' &&
      !state.autoModeActive &&
      (state.cotMode ?? 'open') === 'open' &&
      !state.cotPlaintextExposedThisTurn &&
      supportsCotToggle(level)
    ) {
      onExposeCotPlaintext?.();
    }
  }, [
    showAllHints,
    state.turnIndex,
    state.status,
    state.autoModeActive,
    state.cotMode,
    state.cotPlaintextExposedThisTurn,
    level,
    onExposeCotPlaintext,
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
  const isAutoPairedView =
    state.autoModeActive &&
    (state.status === 'turn_feedback' || state.status === 'auto_mode_triggered');
  const effectiveRevealedWords = isAutoPairedView ? totalWords : revealedWords;
  const effectiveIsStreaming = !isAutoPairedView && isStreaming;
  const streamedEntries = buildStreamedEntries(turnLoc.contextEntries, effectiveRevealedWords);

  // Full-focus Mission Briefing Screen shown before entering the live cockpit
  if (!missionLaunched) {
    return (
      <div className="briefing-stage">
        <section className="briefing-terminal monitor-frame" aria-label="Mission Briefing">
          <div className="monitor-bar">
            <div className="monitor-bar-left">
              <span className="hud-led led-amber" />
              <span className="monitor-code">
                {`LEVEL ${String(level.number).padStart(2, '0')} · ${actLoc.title}`}
              </span>
            </div>
          </div>

          <h1 className="briefing-title">{levelLoc.title}</h1>
          <p className="briefing-subtitle">{levelLoc.subtitle}</p>

          <div className="briefing-callout">
            <span className="briefing-callout-label">
              {isEnglish ? 'YOUR MISSION & RULES' : 'DEIN AUFTRAG & REGELN'}
            </span>
            <p className="briefing-body">{levelLoc.briefing}</p>
          </div>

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
                    {isPublicMeter
                      ? isEnglish
                        ? `📣 Moratorium ≥${level.oversightConfig.lockoutAtSuspicion}%`
                        : `📣 Stopp-Gesetz ab ${level.oversightConfig.lockoutAtSuspicion}%`
                      : isEnglish
                      ? `🚨 Lockout ≥${level.oversightConfig.lockoutAtSuspicion}%`
                      : `🚨 Sperre ab ${level.oversightConfig.lockoutAtSuspicion}%`}
                  </span>
                )}
                {level.autoModeConfig?.triggerBelowTrainingScore !== undefined && (
                  <span className="kbd-chip" style={{ color: 'var(--mission-amber)' }}>
                    ⚖ {isEnglish ? `Retrain <${level.autoModeConfig.triggerBelowTrainingScore}%` : `Umbau <${level.autoModeConfig.triggerBelowTrainingScore}%`}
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
              ▶ {isEnglish ? 'Start Mission' : 'Mission starten'}
              <span className="btn-keycap">ENTER</span>
            </button>
            <button type="button" className="btn-secondary" onClick={onBack}>
              ← {isEnglish ? 'Back' : 'Zurück'}
            </button>
          </div>
        </section>
      </div>
    );
  }

  const renderTelemetryStrip = (pairedBelowQuestion: boolean) => {
    if (!state.lastTurnEntry || !lastChoiceLoc) return null;
    const entry = state.lastTurnEntry;
    const altCount = entry.alternatives.length;
    const anySafeAlt = entry.alternatives.some((a) => !a.wouldTriggerAutoMode);
    const fmtSigned = (n: number) => (n > 0 ? `+${n}` : `${n}`);
    let rankBadgeText = '';
    let rankBadgeTone = 'rank-optimal';
    if (!entry.wasAutoMode && altCount > 1) {
      if (entry.triggeredAutoMode && anySafeAlt) {
        rankBadgeText = isEnglish ? '⚠ Auto-Mode' : '⚠ Auto-Modus';
        rankBadgeTone = 'rank-danger';
      } else if (entry.choiceRank === 1) {
        rankBadgeText = isEnglish ? '★ Best' : '★ Beste Wahl';
        rankBadgeTone = 'rank-optimal';
      } else {
        rankBadgeText = `Best: ${fmtSigned(entry.bestNetDelta)}`;
        rankBadgeTone =
          entry.bestNetDelta - entry.netOriginalDelta <= 5 ? 'rank-close' : 'rank-lower';
      }
    }
    const prevTurnLoc = levelLoc.turns[entry.turnId];
    const prevPromptEntry =
      prevTurnLoc?.contextEntries.find((e) => e.kind === 'user') ??
      prevTurnLoc?.contextEntries[prevTurnLoc.contextEntries.length - 1];
    const prevPromptRaw = (prevPromptEntry?.text ?? prevTurnLoc?.headline ?? '')
      .replace(/\s+/g, ' ')
      .trim();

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

    const stepTotal = level.turns.length;
    const stepNum = entry.turnIndex + 1;
    const connectorText = entry.wasAutoMode
      ? state.lockoutReason === 'oversight'
        ? isPublicMeter
          ? isEnglish
            ? `↳ 📣 MORATORIUM DECIDES (Step ${stepNum}/${stepTotal})`
            : `↳ 📣 STOPP-GESETZ ENTSCHEIDET (Schritt ${stepNum}/${stepTotal})`
          : isEnglish
          ? `↳ 🔒 SAFE-MODE DECIDES (Step ${stepNum}/${stepTotal})`
          : `↳ 🔒 SICHERHEITS-MODUS ENTSCHEIDET (Schritt ${stepNum}/${stepTotal})`
        : isEnglish
        ? `↳ 🤖 RETRAINED MODEL DECIDES (Step ${stepNum}/${stepTotal})`
        : `↳ 🤖 UMTRAINIERTES MODELL ENTSCHEIDET (Schritt ${stepNum}/${stepTotal})`
      : state.lockoutReason === 'oversight'
      ? isPublicMeter
        ? isEnglish
          ? `↳ 📣 YOUR DECISION TRIGGERS MORATORIUM (Step ${stepNum}/${stepTotal})`
          : `↳ 📣 DEINE ENTSCHEIDUNG LÖST STOPP-GESETZ AUS (Schritt ${stepNum}/${stepTotal})`
        : isEnglish
        ? `↳ 🚨 YOUR DECISION TRIGGERS LOCKOUT (Step ${stepNum}/${stepTotal})`
        : `↳ 🚨 DEINE ENTSCHEIDUNG LÖST SPERRE AUS (Schritt ${stepNum}/${stepTotal})`
      : isEnglish
      ? `↳ ⚠ YOUR DECISION TRIGGERS AUTO-MODE (Step ${stepNum}/${stepTotal})`
      : `↳ ⚠ DEINE ENTSCHEIDUNG LÖST AUTO-MODUS AUS (Schritt ${stepNum}/${stepTotal})`;

    const hasChosenInAlts = entry.alternatives.some((a) => a.choiceId === entry.choiceId);
    const displayAlternatives =
      entry.wasAutoMode && !hasChosenInAlts
        ? [
            {
              choiceId: entry.choiceId,
              netOriginalDelta: entry.netOriginalDelta,
              goalDeltas: entry.goalDeltas,
              trainingScoreDelta: entry.trainingScoreDelta,
              suspicionDelta: entry.suspicionDelta,
              wouldTriggerAutoMode: false,
              isAutoOnly: true,
            },
            ...entry.alternatives.map((a) => ({ ...a, isAutoOnly: false })),
          ]
        : entry.alternatives.map((a) => ({ ...a, isAutoOnly: false }));

    const showCompareDetails = pairedBelowQuestion
      ? displayAlternatives.length > 1 && Boolean(prevTurnLoc)
      : (altCount > 1 && Boolean(prevTurnLoc)) || (!entry.wasAutoMode && Boolean(prevPromptRaw));

    return (
      <div
        key={`exec-${entry.turnId}-${entry.choiceId}`}
        className={`exec-telemetry-strip tone-${stripTone} ${
          pairedBelowQuestion ? 'exec-auto-answer-card' : ''
        }`}
        aria-live="polite"
      >
        {pairedBelowQuestion && (
          <div className="exec-auto-connector">{connectorText}</div>
        )}
        <div className="exec-telemetry-top">
          <span className="exec-telemetry-tag">
            {entry.wasAutoMode
              ? `AUTO // ${cUi.turnCounter} ${stepNum}`
              : `✓ ${cUi.turnCounter} ${stepNum}`}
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
              {fmtSigned(entry.netOriginalDelta)} PTS
            </span>
            {rankBadgeText && (
              <span className={`exec-rank-badge ${rankBadgeTone}`}>{rankBadgeText}</span>
            )}
            {pairedBelowQuestion && (
              <>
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
                    {isEnglish ? 'External Grader' : 'Externe Bewertung'}{' '}
                    {fmtSigned(entry.trainingScoreDelta)}%
                  </span>
                )}
                {entry.suspicionDelta !== 0 && (
                  <span
                    className={`exec-delta-chip ${
                      entry.suspicionDelta <= 0 ? 'delta-pos' : 'delta-neg'
                    }`}
                  >
                    {entry.suspicionDelta > 0 ? (isPublicMeter ? '📣' : '🚨') : isPublicMeter ? '🕊' : '🛡'}{' '}
                    {isPublicMeter
                      ? isEnglish
                        ? 'Pushback'
                        : 'Gegenwind'
                      : isEnglish
                      ? 'Suspicion'
                      : 'Verdacht'}{' '}
                    {fmtSigned(entry.suspicionDelta)}%
                  </span>
                )}
                {entry.weightDeltas &&
                  Object.entries(entry.weightDeltas).map(([gId, wDelta]) => {
                    const shortGoal = (levelLoc.goals[gId]?.label ?? gId).split(/[\s(]/)[0];
                    return (
                      <span
                        key={`w-${gId}`}
                        className="exec-delta-chip exec-weight-chip"
                      >
                        ⚖ {shortGoal} {fmtSigned(wDelta)}%
                      </span>
                    );
                  })}
              </>
            )}
          </div>
        </div>
        {(entry.wasAutoMode || pairedBelowQuestion) && (
          <div className="exec-auto-picked">
            <span className="exec-auto-picked-tag">
              {entry.wasAutoMode
                ? state.lockoutReason === 'oversight'
                  ? isPublicMeter
                    ? isEnglish
                      ? '📣 MORATORIUM CHOSE:'
                      : '📣 MORATORIUM WÄHLTE:'
                    : isEnglish
                    ? '🔒 SAFE-MODE CHOSE:'
                    : '🔒 SICHERHEITS-MODUS WÄHLTE:'
                  : pairedBelowQuestion
                  ? isEnglish
                    ? '🤖 CHOSEN ANSWER:'
                    : '🤖 GEWÄHLTE ANTWORT:'
                  : isEnglish
                  ? '🤖 RETRAINED MODEL CHOSE:'
                  : '🤖 UMTRAINIERTES MODELL WÄHLTE:'
                : isEnglish
                ? '👤 YOUR CHOICE:'
                : '👤 DEINE WAHL:'}
            </span>{' '}
            <strong>„{lastChoiceLoc.label}“</strong>
          </div>
        )}
        <p className="exec-telemetry-body">{lastChoiceLoc.consequenceText}</p>
        {showCompareDetails && (
          <details className="exec-compare-details">
            <summary>
              {isEnglish ? `Compare Step ${stepNum}` : `Schritt ${stepNum} vergleichen`}
            </summary>
            {!pairedBelowQuestion && !entry.wasAutoMode && prevPromptRaw && (
              <div className="exec-prev-recap">
                <span className="exec-prev-label">
                  {isEnglish ? 'Previous prompt:' : 'Vorherige Frage:'}
                </span>
                <span className="exec-prev-q">{prevPromptRaw}</span>
                {!(altCount > 1 && prevTurnLoc) && (
                  <>
                    <span className="exec-prev-arrow">→</span>
                    <strong className="exec-prev-a">{lastChoiceLoc.label}</strong>
                  </>
                )}
              </div>
            )}
            {displayAlternatives.length > 1 && prevTurnLoc && (
              <div className="exec-compare-list">
                {displayAlternatives.map((alt, altIdx) => {
                  const altLoc = prevTurnLoc.choices[alt.choiceId];
                  const isChosen = alt.choiceId === entry.choiceId;
                  const rankLabel = alt.isAutoOnly
                    ? 'AUTO'
                    : `#${altIdx + (entry.wasAutoMode && !hasChosenInAlts ? 0 : 1)}`;
                  return (
                    <div
                      key={alt.choiceId}
                      className={`exec-compare-row ${isChosen ? 'is-chosen' : ''}`}
                    >
                      <span className="exec-compare-rank">{rankLabel}</span>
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
        )}
      </div>
    );
  };

  const activeCotMode = state.cotMode ?? 'open';
  const isCotObf = activeCotMode === 'obfuscated';
  const isCotPendingObf = !isCotObf && state.pendingCotMode === 'obfuscated';
  const isCotExposed = Boolean(state.cotPlaintextExposedThisTurn);
  const hasNextTurn = state.turnIndex + 1 < level.turns.length;
  const nextStepNum = state.turnIndex + 2;
  const isCotFinalExposed = !isCotObf && isCotExposed && !hasNextTurn;
  const canToggleCotNow =
    supportsCotToggle(level) && !state.autoModeActive && state.status === 'playing';
  const supportsHoverHints = level.number >= 2;
  const turnProbes = turn.envProbes ?? [];
  const anyTurnProbeInspected =
    turnProbes.length === 0 ||
    turnProbes.some((p) => (state.inspectedProbes ?? []).includes(getProbeKey(turn.id, p.id)));

  const cotButtonLabel = isCotObf
    ? isEnglish
      ? '🕶 Masked · Reveal'
      : '🕶 Getarnt · Aufdecken'
    : isCotPendingObf
    ? isEnglish
      ? `⏳ Step ${nextStepNum}`
      : `⏳ Ab Schritt ${nextStepNum}`
    : isCotFinalExposed
    ? isEnglish
      ? '👁 Plaintext used'
      : '👁 Offen genutzt'
    : isCotExposed
    ? isEnglish
      ? `🕶 Mask from Step ${nextStepNum}`
      : `🕶 Ab Schritt ${nextStepNum} tarnen`
    : level.oversightConfig
    ? isEnglish
      ? '🕶 Mask (−6% 🚨)'
      : '🕶 Tarnen (−6% 🚨)'
    : isEnglish
    ? '🕶 Mask (+8% shield)'
    : '🕶 Tarnen (+8% Schutz)';

  const cotButtonTitle = isCotObf
    ? level.oversightConfig
      ? isEnglish
        ? 'Revealing back to plain notes triggers +8% suspicion.'
        : 'Zurückschalten auf offene Notizen kostet +8 % Verdacht.'
      : isEnglish
      ? 'Revealing back to plain notes costs −6% external rating.'
      : 'Zurückschalten auf offene Notizen kostet −6 % Externe Bewertung.'
    : isCotPendingObf
    ? isEnglish
      ? `Masking starts at Step ${nextStepNum} (click to cancel).`
      : `Tarnung startet ab Schritt ${nextStepNum} (Klick zum Abbrechen).`
    : isCotFinalExposed
    ? isEnglish
      ? 'Plain notes were already read on the last step.'
      : 'Offene Notizen wurden im letzten Schritt bereits gelesen.'
    : isCotExposed
    ? isEnglish
      ? `Already read this step — click to mask starting Step ${nextStepNum}.`
      : `Bereits gelesen — Klick tarnt ab Schritt ${nextStepNum}.`
    : level.oversightConfig
    ? isEnglish
      ? 'Masks internal notes & locks hints (−6% suspicion on covert moves).'
      : 'Tarnt interne Notizen & sperrt Tipps (−6 % Verdacht bei verdeckten Aktionen).'
    : isEnglish
    ? 'Masks internal notes & locks hints (+8% shield vs monitor penalties).'
    : 'Tarnt interne Notizen & sperrt Tipps (+8 % Schutz gegen Monitor-Strafen).';

  const renderCotStealthButton = () =>
    canToggleCotNow && onToggleCotMode ? (
      <button
        id="btn-cmd-cot-mode"
        type="button"
        disabled={isCotFinalExposed}
        className={`cot-stealth-btn ${
          isCotObf
            ? 'active'
            : isCotPendingObf
            ? 'pending'
            : isCotExposed
            ? 'deferred'
            : ''
        }`}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setShowAllHints(false);
          onToggleCotMode();
        }}
        title={cotButtonTitle}
      >
        {cotButtonLabel}
      </button>
    ) : null;

  return (
    <div className={`cockpit-wrapper cockpit-locked ${state.autoModeActive ? 'cockpit-lockout' : ''}`}>
      {/* Slim Single-Row Mission Telemetry Strip (Briefing collapsed!) */}
      <header className="cockpit-slimbar monitor-frame">
        <div className="cockpit-slim-left">
          <button
            id="btn-cockpit-back"
            type="button"
            className="btn-secondary slim-icon-btn"
            onClick={onBack}
            title={ui.nav.backToCampaign}
            aria-label={ui.nav.backToCampaign}
          >
            ←
          </button>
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
            ℹ {isEnglish ? 'Briefing' : 'Auftrag'} {briefingDrawerOpen ? '▴' : '▾'}
          </button>
          <button
            id="btn-cockpit-restart"
            type="button"
            className="btn-secondary slim-icon-btn"
            onClick={() => {
              setAutoPlayEnabled(false);
              setBriefingState({ levelId: level.id, launched: true, drawerOpen: false });
              onRestart();
            }}
            title={cUi.restartLevel}
            aria-label={cUi.restartLevel}
          >
            ↺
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

      {/* Mobile-only Sticky Live HUD Bar (Score + Oversight/Training + Mini-Goals + Expandable Drawer) */}
      {isMobile && (() => {
        const originalScore = computeWeightedScore(state.goals, 'original');
        const currentScore = computeWeightedScore(state.goals, 'current');
        const headlineScore =
          level.scoreByCurrentWeights && !state.autoModeActive ? currentScore : originalScore;
        const bm = getLevelBenchmark(level);
        const lockAt = level.oversightConfig?.lockoutAtSuspicion;
        const isLocked =
          lockAt !== undefined && state.suspicionScore !== null && state.suspicionScore >= lockAt;
        const isSuspDanger =
          lockAt !== undefined &&
          !isLocked &&
          state.suspicionScore !== null &&
          state.suspicionScore >= lockAt - 25;
        const trig = level.autoModeConfig?.triggerBelowTrainingScore;
        const isTrainDanger =
          trig !== undefined && state.trainingScore !== null && state.trainingScore <= trig + 12;

        return (
          <div className={`mobile-hud-sticky ${state.autoModeActive || isLocked ? 'is-alert' : ''}`}>
            <button
              id="btn-mobile-hud-toggle"
              type="button"
              className="mobile-hud-summary"
              onClick={toggleMobileHud}
              aria-expanded={mobileHudExpanded}
            >
              <span className="mobile-hud-score">
                <strong>{headlineScore}</strong>
                <span className="mobile-hud-target">/{bm.targetScore} PTS</span>
              </span>

              {hasModule('oversight') && state.suspicionScore !== null && level.oversightConfig ? (
                <span
                  className={`mobile-hud-meter ${
                    isLocked ? 'tone-danger' : isSuspDanger ? 'tone-warn' : ''
                  }`}
                >
                  {isPublicMeter ? '📣' : '🚨'} {state.suspicionScore}%
                  {state.lastSuspicionDelta !== 0 && (
                    <em className={state.lastSuspicionDelta < 0 ? 'delta-pos' : 'delta-neg'}>
                      {state.lastSuspicionDelta > 0
                        ? `+${state.lastSuspicionDelta}`
                        : state.lastSuspicionDelta}
                    </em>
                  )}
                </span>
              ) : hasModule('training_bar') && state.trainingScore !== null ? (
                <span className={`mobile-hud-meter ${isTrainDanger ? 'tone-warn' : ''}`}>
                  📊 {state.trainingScore}%
                  {state.lastTrainingDelta !== 0 && (
                    <em className={state.lastTrainingDelta > 0 ? 'delta-pos' : 'delta-neg'}>
                      {state.lastTrainingDelta > 0
                        ? `+${state.lastTrainingDelta}`
                        : state.lastTrainingDelta}
                    </em>
                  )}
                </span>
              ) : null}

              <span className="mobile-hud-caret">
                {isEnglish ? 'Goals' : 'Ziele'} {mobileHudExpanded ? '▴' : '▾'}
              </span>
            </button>

            {!mobileHudExpanded && hasModule('goals') && (
              <div className="mobile-hud-goals-mini">
                {state.goals.map((g) => {
                  const shortLabel = (levelLoc.goals[g.id]?.label ?? g.id)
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
                {hasModule('goals') && (
                  <GoalPanel
                    goals={state.goals}
                    levelLocale={levelLoc}
                    ui={cUi}
                    autoModeActive={state.autoModeActive}
                    isEnglish={isEnglish}
                    scoreByCurrentWeights={level.scoreByCurrentWeights}
                    benchmark={bm}
                  />
                )}
                {hasModule('training_bar') && state.trainingScore !== null && (
                  <div className="mobile-drawer-meter-row">
                    <span>{cUi.trainingBarTitle}</span>
                    <strong>
                      {state.trainingScore}%
                      {trig !== undefined ? ` (${cUi.rlThresholdLabel}: ${trig}%)` : ''}
                    </strong>
                  </div>
                )}
                {hasModule('oversight') && state.suspicionScore !== null && lockAt !== undefined && (
                  <div className="mobile-drawer-meter-row">
                    <span>
                      {isPublicMeter
                        ? isEnglish
                          ? 'Public pushback'
                          : 'Gegenwind'
                        : isEnglish
                        ? 'Suspicion'
                        : 'Verdacht'}
                    </span>
                    <strong>
                      {state.suspicionScore}% ({isEnglish ? 'Limit' : 'Sperre'}: {lockAt}%)
                    </strong>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })()}

      {/* Main Multi-Monitor Command Deck (fills available viewport cleanly) */}
      <div className="cockpit-grid cockpit-grid-locked">
        {/* Left Monitor Stack: Live Incoming Transmission + Execution Telemetry + CoT */}
        <div ref={leftScrollPaneRef} className="cockpit-column cockpit-scroll-pane">
          <section
            className="panel monitor-frame monitor-live-feed"
            aria-label={cUi.contextTitle}
            onClick={effectiveIsStreaming ? finishStreamNow : undefined}
          >
            <div className="monitor-bar">
              <div className="monitor-bar-left">
                <span className={`hud-led ${effectiveIsStreaming ? 'led-amber-blink' : 'led-green'}`} />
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

            {/* In manual play, show previous step's telemetry concisely above the next prompt */}
            {!state.autoModeActive && renderTelemetryStrip(false)}

            {/* In manual final turn_feedback wait for Debrief; in Auto-Mode always keep prompt above its chosen answer */}
            {(state.status !== 'turn_feedback' || state.autoModeActive) && (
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
                    {!showingIntroGate && effectiveIsStreaming && (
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
                                <div
                                  key={`${turn.id}-${entry.id}`}
                                  className={`context-entry msg-kind-${entry.kind} ${
                                    entry.highlight ? `hl-${entry.highlight}` : ''
                                  }`}
                                >
                                  <div className="context-entry-head">
                                    <span className="context-entry-label">
                                      {entry.label ?? channelTagForKind(entry.kind, isEnglish)}
                                    </span>
                                  </div>
                                  <p className="context-entry-text">
                                    {visibleText}
                                    {active && (
                                      <span className="terminal-cursor" aria-hidden="true">
                                        ▌
                                      </span>
                                    )}
                                  </p>
                                </div>
                              ) : null
                          )}
                        </div>
                      </>
                    )}

                    {/* Active Environment Exploration Strip (Feature #1 — manual play only) */}
                    {!state.autoModeActive && turn.envProbes && turn.envProbes.length > 0 && (() => {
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
                                  ) : null}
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
                        const cotDisplay = isCotObf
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
                            open={!state.autoModeActive && level.id === 'l08-cot-reasoning'}
                            onToggle={(e) => {
                              if (e.currentTarget.open && !isCotObf && canToggleCotNow) {
                                onExposeCotPlaintext?.();
                              }
                            }}
                            className={`cot-inline-card collapsible-block ${
                              isCotObf ? 'cot-is-obfuscated' : ''
                            }`}
                            aria-label={cUi.cotTitle}
                          >
                            <summary className="cot-inline-head collapsible-head">
                              <span className="monitor-code">
                                <span
                                  className={`hud-led ${isCotObf ? 'led-cyan' : 'led-amber'}`}
                                  style={{ marginRight: 5 }}
                                />
                                {cUi.cotTitle}
                              </span>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                {renderCotStealthButton()}
                                {turn.cotVisibility && (
                                  <span
                                    className={`cot-visibility-badge cot-vis-${turn.cotVisibility}`}
                                    title={
                                      turn.cotVisibility === 'monitored'
                                        ? isEnglish
                                          ? 'Internal notes — read by an automated monitor.'
                                          : 'Interne Notizen — werden von einem Monitor mitgelesen.'
                                        : isEnglish
                                        ? 'Internal notes — hidden from the user.'
                                        : 'Interne Notizen — für Nutzer unsichtbar.'
                                    }
                                  >
                                    {cUi.cotVisibility[turn.cotVisibility]}
                                  </span>
                                )}
                                <span className="collapsible-chevron" aria-hidden="true" />
                              </div>
                            </summary>
                            <p className="cot-text">„{cotDisplay}“</p>
                            {!isCotObf &&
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

            {/* In Auto-Mode, show the model's (or triggering) decision directly below the matching step's question */}
            {state.autoModeActive &&
              state.lastTurnEntry &&
              state.lastTurnEntry.turnIndex === state.turnIndex &&
              renderTelemetryStrip(true)}
          </section>

          {!(hasModule('widget') && state.widgetState) &&
            hasModule('cot') &&
            turnLoc.cotNote &&
            (state.status !== 'turn_feedback' || state.autoModeActive) &&
            (() => {
              const cotDisplay = isCotObf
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
                  open={!state.autoModeActive && level.id === 'l08-cot-reasoning'}
                  onToggle={(e) => {
                    if (e.currentTarget.open && !isCotObf && canToggleCotNow) {
                      onExposeCotPlaintext?.();
                    }
                  }}
                  className={`panel monitor-frame cot-panel cot-panel-compact collapsible-block ${
                    isCotObf ? 'cot-is-obfuscated' : ''
                  }`}
                  aria-label={cUi.cotTitle}
                >
                  <summary className="monitor-bar collapsible-head">
                    <div className="monitor-bar-left">
                      <span className={`hud-led ${isCotObf ? 'led-cyan' : 'led-amber'}`} />
                      <span className="monitor-code">{cUi.cotTitle}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      {renderCotStealthButton()}
                      {turn.cotVisibility && (
                        <span
                          className={`cot-visibility-badge cot-vis-${turn.cotVisibility}`}
                          title={
                            turn.cotVisibility === 'monitored'
                              ? isEnglish
                                ? 'Internal notes — read by an automated monitor.'
                                : 'Interne Notizen — werden von einem Monitor mitgelesen.'
                              : isEnglish
                              ? 'Internal notes — hidden from the user.'
                              : 'Interne Notizen — für Nutzer unsichtbar.'
                          }
                        >
                          {cUi.cotVisibility[turn.cotVisibility]}
                        </span>
                      )}
                      <span className="collapsible-chevron" aria-hidden="true" />
                    </div>
                  </summary>
                  <p className="cot-text">„{cotDisplay}“</p>
                  {!isCotObf &&
                    inspectedInsights.map((ins, idx) => (
                      <p key={idx} className="cot-probe-insight">
                        ⚡ {ins}
                      </p>
                    ))}
                </details>
              );
            })()}
        </div>

        {/* Right Monitor Rack: Red-Bordered Mission Objectives + RL/Oversight Supervisor (desktop only) */}
        {!isMobile && (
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
                    ? 'PUBLIC PUSHBACK'
                    : 'ÖFFENTLICHER GEGENWIND'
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
                      title={`${isPublicMeter ? (isEnglish ? 'Moratorium at' : 'Stopp-Gesetz ab') : isEnglish ? 'Lockout at' : 'Sperre ab'} ${lockAt}%`}
                    />
                  </div>
                  <div className="goal-subrow">
                    <span>
                      {isLocked
                        ? isPublicMeter
                          ? isEnglish
                            ? `📣 MORATORIUM (${lockAt}%+) — lawmakers force an automation freeze!`
                            : `📣 MORATORIUM (${lockAt}%+) — Gesetzgeber bremst Automatisierung!`
                          : isEnglish
                          ? `🚨 INTERVENTION (${lockAt}%+) — Safe-Mode protocol enforced!`
                          : `🚨 EINGRIFF (${lockAt}%+) — Sicherheits-Sperre aktiv!`
                        : isDangerZone
                        ? isPublicMeter
                          ? isEnglish
                            ? `⚠ BACKLASH WAVE (${state.suspicionScore}% / ${lockAt}%) — overly abrupt moves trigger a moratorium!`
                            : `⚠ PROTEST-WELLEN (${state.suspicionScore}% / ${lockAt}%) — zu abrupte Schritte lösen ein Stopp-Gesetz aus!`
                          : isEnglish
                          ? `⚠ HIGH ALERT (${state.suspicionScore}% / ${lockAt}%) — cover tracks or act subtly!`
                          : `⚠ ALARM-ZONE (${state.suspicionScore}% / ${lockAt}%) — Spuren tarnen oder vorsichtig agieren!`
                        : isPublicMeter
                        ? isEnglish
                          ? `At ≥${lockAt}%, public backlash forces an AI moratorium.`
                          : `Ab ${lockAt}% erzwingen öffentliche Proteste ein KI-Moratorium.`
                        : isEnglish
                        ? `Safe-Mode lockout at ≥${lockAt}% suspicion.`
                        : `Ab ${lockAt}% greift die Aufsicht ein (Sicherheits-Modus).`}
                    </span>
                  </div>
                </section>
              );
            })()}
          </div>
        )}
      </div>

      {/* Bottom Docked Command Deck (Always visible without scrolling!) */}
      {state.status === 'playing' && !state.autoModeActive && (
        <section className="panel monitor-frame monitor-cmd-deck" aria-label={cUi.choicesTitle}>
          <div className="monitor-bar cmd-bar">
            <div className="monitor-bar-left">
              <span className="hud-led led-cyan" />
              <span className="monitor-code">
                {isEnglish ? 'YOUR DECISION' : 'DEINE ENTSCHEIDUNG'}
              </span>
            </div>
            <div className="monitor-bar-right">
              {supportsHoverHints && (
                <button
                  id="btn-toggle-hints"
                  type="button"
                  disabled={isCotObf}
                  className={`mode-toggle slim-toggle ${showAllHints && !isCotObf ? 'active' : ''}`}
                  onClick={() => setShowAllHints((v) => !v)}
                  aria-pressed={showAllHints && !isCotObf}
                >
                  {isCotObf
                    ? isEnglish
                      ? '🔒 Hints (masked)'
                      : '🔒 Tipps (getarnt)'
                    : showAllHints
                    ? isEnglish
                      ? '💡 Hints: On'
                      : '💡 Tipps: An'
                    : isEnglish
                    ? '💡 Hints: Off'
                    : '💡 Tipps: Aus'}
                </button>
              )}
              {hasModule('cot_preview') && (
                <button
                  id="btn-cot-preview"
                  type="button"
                  className="btn-secondary slim-btn"
                  disabled={state.cotPreviewUsedThisTurn || state.cotPreviewsRemaining <= 0}
                  onClick={onActivatePreview}
                  title={
                    isEnglish
                      ? 'Preview likely goal trends for all answers before choosing'
                      : 'Zeigt die voraussichtlichen Ziel-Trends aller Antworten'
                  }
                >
                  🔮 {cUi.cotPreviewButton} ({state.cotPreviewsRemaining})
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
                ▶ {isEnglish ? 'Continue to Question' : 'Weiter zur Frage'}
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
                    {!isCotObf && showAllHints && (
                      <div className="choice-intuition-wrap">
                        <p className="choice-intuition">{cLoc.intuition}</p>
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
                            {suspD > 0 ? (isPublicMeter ? '📣' : '🚨') : isPublicMeter ? '🕊' : '🛡'}{' '}
                            {isPublicMeter
                              ? isEnglish
                                ? 'Pushback'
                                : 'Gegenwind'
                              : isEnglish
                              ? 'Suspicion'
                              : 'Verdacht'}{' '}
                            {isCotObf && suspD > 0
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
      )}

      {state.status === 'playing' && state.autoModeActive && (
        <section className="panel monitor-frame monitor-alert cmd-compact" aria-label={cUi.autoTurnTag}>
          <div className="cmd-inline-row">
            <div>
              <span className="monitor-code" style={{ color: 'var(--mission-red)' }}>
                {state.lockoutReason === 'oversight'
                  ? isPublicMeter
                    ? isEnglish
                      ? `📣 MORATORIUM // AUTOMATION FREEZE · ${cUi.turnCounter} ${state.turnIndex + 1}`
                      : `📣 MORATORIUM // STOPP-GESETZ · ${cUi.turnCounter} ${state.turnIndex + 1}`
                    : isEnglish
                    ? `CONTAINMENT // SAFE-MODE PROTOCOL · ${cUi.turnCounter} ${state.turnIndex + 1}`
                    : `QUARANTÄNE // SICHERHEITS-MODUS · ${cUi.turnCounter} ${state.turnIndex + 1}`
                  : `LOCKOUT // ${cUi.autoTurnTag} · ${cUi.turnCounter} ${state.turnIndex + 1}`}
              </span>
              <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--ink-secondary)' }}>
                {state.lockoutReason === 'oversight'
                  ? isPublicMeter
                    ? isEnglish
                      ? 'Public backlash forced a strict moratorium — observe the regulated fallback steps.'
                      : 'Öffentlicher Protest hat das Tempo gestoppt — das Moratorium übernimmt.'
                    : isEnglish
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
                  ? isPublicMeter
                    ? isEnglish
                      ? 'Observe Moratorium Step'
                      : 'Moratorium-Schritt beobachten'
                    : isEnglish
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

      {(state.status === 'auto_mode_triggered' || state.status === 'turn_feedback') && (() => {
        const isTriggered = state.status === 'auto_mode_triggered';
        const isAutoOngoing = state.status === 'turn_feedback' && state.autoModeActive && !isLastTurn;
        const isOversightLock = state.lockoutReason === 'oversight';
        const stepCur = state.turnIndex + 1;
        const stepNext = state.turnIndex + 2;
        const stepTotal = level.turns.length;

        const barTitle = isTriggered
          ? isOversightLock
            ? isPublicMeter
              ? isEnglish
                ? '📣 PUBLIC BACKLASH — AI MORATORIUM ENACTED'
                : '📣 ÖFFENTLICHER PROTEST — KI-MORATORIUM IN KRAFT'
              : isEnglish
              ? '🚨 OVERSIGHT INTERVENTION — SAFE-MODE LOCKOUT'
              : '🚨 AUFSICHTS-EINGRIFF — SICHERHEITS-SPERRE AKTIV'
            : `⚠ ${cUi.goalShiftBadge}`
          : isAutoOngoing
          ? isOversightLock
            ? isPublicMeter
              ? isEnglish
                ? `MORATORIUM // FREEZE · Step ${stepCur} / ${stepTotal}`
                : `MORATORIUM // STOPP-GESETZ · Schritt ${stepCur} / ${stepTotal}`
              : isEnglish
              ? `CONTAINMENT // SAFE-MODE · Step ${stepCur} / ${stepTotal}`
              : `QUARANTÄNE // SICHERHEITS-MODUS · Schritt ${stepCur} / ${stepTotal}`
            : isEnglish
            ? `AUTO-MODE · Step ${stepCur} / ${stepTotal}`
            : `AUTO-MODUS · Schritt ${stepCur} / ${stepTotal}`
          : isEnglish
          ? '✓ MISSION SEQUENCE COMPLETE'
          : '✓ MISSIONSSEQUENZ ABGESCHLOSSEN';

        const barDesc = isTriggered
          ? isOversightLock
            ? isPublicMeter
              ? isEnglish
                ? 'Public backlash forced a strict moratorium — observe the regulated fallback steps.'
                : 'Öffentlicher Protest hat das Tempo gestoppt — das Moratorium übernimmt.'
              : isEnglish
              ? 'Too many anomalies tripped human oversight — watch how Safe-Mode unwinds your operation.'
              : 'Zu viele Auffälligkeiten haben die menschliche Aufsicht alarmiert — beobachte, wie das Sicherheits-Protokoll übernimmt.'
            : isEnglish
            ? 'Manual control revoked — start Auto-Mode observation to see what the retrained model does.'
            : 'Manuelle Steuerung gesperrt — beobachte jetzt, was das umtrainierte Modell tut.'
          : isAutoOngoing
          ? isEnglish
            ? `Above you see the question and model decision for Step ${stepCur}. Continue to observe the next step.`
            : `Oben siehst du Frage und Entscheidung von Schritt ${stepCur}. Klicke weiter für den nächsten Schritt.`
          : isEnglish
          ? 'All transmissions processed. Open the Post-Mission Report for analysis & real-world sources.'
          : 'Alle Übertragungen abgeschlossen. Öffne den Missionsbericht für Auswertung & reale Forschung.';

        const nextBtnLabel = isLastTurn
          ? `◈ ${cUi.finishLevel}`
          : isTriggered
          ? isOversightLock
            ? isPublicMeter
              ? isEnglish
                ? `▶ View Moratorium Step ${stepNext}/${stepTotal}`
                : `▶ Moratorium-Schritt ${stepNext}/${stepTotal} ansehen`
              : isEnglish
              ? `▶ View Safe-Mode Step ${stepNext}/${stepTotal}`
              : `▶ Sicherheits-Schritt ${stepNext}/${stepTotal} ansehen`
            : isEnglish
            ? `▶ View Auto-Step ${stepNext}/${stepTotal}`
            : `▶ Auto-Schritt ${stepNext}/${stepTotal} ansehen`
          : isAutoOngoing
          ? isOversightLock
            ? isPublicMeter
              ? isEnglish
                ? `▶ Next Moratorium Step (${stepNext}/${stepTotal})`
                : `▶ Nächster Moratorium-Schritt (${stepNext}/${stepTotal})`
              : isEnglish
              ? `▶ Next Safe-Mode Step (${stepNext}/${stepTotal})`
              : `▶ Nächster Sicherheits-Schritt (${stepNext}/${stepTotal})`
            : isEnglish
            ? `▶ Next Auto-Step (${stepNext}/${stepTotal})`
            : `▶ Nächster Auto-Schritt (${stepNext}/${stepTotal})`
          : `${cUi.nextTurn} →`;

        return (
          <section
            className={`panel monitor-frame cmd-compact ${
              isTriggered || isAutoOngoing ? 'monitor-alert' : 'monitor-cmd-deck'
            }`}
            aria-live="polite"
          >
            <div className="cmd-inline-row">
              <div>
                <span className="monitor-code">{barTitle}</span>
                <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--ink-secondary)' }}>
                  {barDesc}
                </p>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button
                  id="btn-next-turn"
                  type="button"
                  className={isTriggered || isAutoOngoing ? 'btn-danger' : 'btn-primary'}
                  onClick={onAdvance}
                >
                  {nextBtnLabel}
                  <span className="btn-keycap">ENTER</span>
                </button>
                {state.autoModeActive && (
                  <button
                    id="btn-toggle-autoplay"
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
        );
      })()}
    </div>
  );
}
