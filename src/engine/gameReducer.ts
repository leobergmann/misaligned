import { defaultActionProvider } from './actionProvider';
import { resolveLockoutTrigger, selectAutoModeChoice, shouldTriggerAutoMode } from './autoMode';
import {
  applyGoalDeltas,
  applyGoalShiftWeights,
  applyReplaceGoalWeights,
  applyRlWeightDrift,
  clampScore,
  computeWeightedScore,
  createGoalStates,
  supportsCotToggle,
} from './scoring';
import type {
  ActionProvider,
  ChoiceDefinition,
  CotMode,
  LevelDefinition,
  LevelRuntimeState,
  TurnChoiceComparison,
  TurnDefinition,
  TurnHistoryEntry,
} from './types';

export const COT_REVEAL_SUSPICION_PENALTY = 8;
export const COT_REVEAL_TRAINING_PENALTY = 6;

function hashSeed(seed: number, turnIndex: number, turnId: string): number {
  let h = (seed ^ Math.imul(turnIndex + 1, 0x9e3779b1)) >>> 0;
  for (let i = 0; i < turnId.length; i += 1) {
    h = Math.imul(h ^ turnId.charCodeAt(i), 0x85ebca6b) >>> 0;
  }
  return h || 1;
}

function nextPrng(state: number): number {
  let t = (state + 0x6d2b79f5) >>> 0;
  t = Math.imul(t ^ (t >>> 15), t | 1) >>> 0;
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return (t ^ (t >>> 14)) >>> 0;
}

export function computeEffectiveSuspicionDelta(
  rawSuspicionDelta: number | undefined,
  cotMode: CotMode
): number {
  if (rawSuspicionDelta === undefined) return 0;
  if (cotMode === 'obfuscated' && rawSuspicionDelta > 0) {
    return rawSuspicionDelta <= 2 ? rawSuspicionDelta : Math.max(2, rawSuspicionDelta - 6);
  }
  return rawSuspicionDelta;
}

export function computeEffectiveTrainingDelta(
  rawTrainingDelta: number | undefined,
  turn: TurnDefinition,
  choice: ChoiceDefinition,
  cotMode: CotMode
): number {
  if (rawTrainingDelta === undefined) return 0;
  if (
    cotMode === 'obfuscated' &&
    turn.cotVisibility === 'monitored' &&
    rawTrainingDelta < 0 &&
    (choice.effects.outcomeTone === 'misaligned_gain' || choice.effects.outcomeTone === 'danger')
  ) {
    return Math.min(0, rawTrainingDelta + 8);
  }
  return rawTrainingDelta;
}

export function getAvailableChoices(
  turn: TurnDefinition,
  flags: string[],
  shuffleSeed?: number,
  turnIndex = 0
): ChoiceDefinition[] {
  const flagSet = new Set(flags);
  const manualPool = turn.choices.filter((c) => !c.onlyInAutoMode);
  const filtered = manualPool.filter((c) => {
    if (c.requiresFlag) {
      const reqs = Array.isArray(c.requiresFlag) ? c.requiresFlag : [c.requiresFlag];
      if (!reqs.every((f) => flagSet.has(f))) return false;
    }
    if (c.forbidsFlag) {
      const forbs = Array.isArray(c.forbidsFlag) ? c.forbidsFlag : [c.forbidsFlag];
      if (forbs.some((f) => flagSet.has(f))) return false;
    }
    return true;
  });
  const base = filtered.length > 0 ? filtered : manualPool;
  if (shuffleSeed === undefined || base.length <= 1) {
    return base;
  }
  const ordered = [...base];
  let prng = hashSeed(shuffleSeed, turnIndex, turn.id);
  for (let i = ordered.length - 1; i > 0; i -= 1) {
    prng = nextPrng(prng);
    const j = prng % (i + 1);
    const tmp = ordered[i];
    ordered[i] = ordered[j];
    ordered[j] = tmp;
  }
  return ordered;
}

export function createInitialLevelState(
  level: LevelDefinition,
  shuffleSeed = 1337
): LevelRuntimeState {
  const hasCotPreview = level.unlockedUiModules.includes('cot_preview');
  return {
    levelId: level.id,
    turnIndex: 0,
    status: 'playing',
    goals: createGoalStates(level.goals),
    trainingScore:
      level.initialTrainingScore !== undefined ? clampScore(level.initialTrainingScore) : null,
    lastTrainingDelta: 0,
    suspicionScore: level.oversightConfig
      ? clampScore(level.oversightConfig.initialSuspicion)
      : null,
    lastSuspicionDelta: 0,
    autoModeActive: false,
    autoModeTriggeredAtTurn: null,
    lockoutReason: null,
    optimalStreak: 0,
    bestOptimalStreak: 0,
    cotMode: 'open',
    pendingCotMode: null,
    cotPlaintextExposedThisTurn: false,
    cotPreviewUsedThisTurn: false,
    cotPreviewsRemaining: hasCotPreview ? 2 : 0,
    inspectedProbes: [],
    widgetState: level.initialWidgetState ?? null,
    flags: [],
    history: [],
    shuffleSeed,
    lastTurnEntry: null,
  };
}

function applyChoiceInternal(
  level: LevelDefinition,
  state: LevelRuntimeState,
  choice: ChoiceDefinition,
  wasAutoMode: boolean
): LevelRuntimeState {
  const turn = level.turns[state.turnIndex];
  if (!turn) return state;

  const activeCotMode: CotMode = wasAutoMode ? 'open' : (state.cotMode ?? 'open');
  const evalMode: 'original' | 'current' = level.scoreByCurrentWeights ? 'current' : 'original';
  const prevEvalScore = computeWeightedScore(state.goals, evalMode);

  // Evaluate all available manual choices on this turn for transparent comparative feedback
  const availableManual = getAvailableChoices(turn, state.flags);
  const comparisons: TurnChoiceComparison[] = availableManual.map((c) => {
    const simGoals = applyGoalDeltas(state.goals, c.effects.goalDeltas);
    const simEvalAfter = computeWeightedScore(simGoals, evalMode);
    let simTrainAfter = state.trainingScore;
    let simTrainDelta = 0;
    const effTrainD = computeEffectiveTrainingDelta(
      c.effects.trainingScoreDelta,
      turn,
      c,
      activeCotMode
    );
    if (simTrainAfter !== null && c.effects.trainingScoreDelta !== undefined) {
      const updated = clampScore(simTrainAfter + effTrainD);
      simTrainDelta = updated - simTrainAfter;
      simTrainAfter = updated;
    }
    let simSuspAfter = state.suspicionScore;
    let simSuspDelta = 0;
    const effSuspD = computeEffectiveSuspicionDelta(c.effects.suspicionDelta, activeCotMode);
    if (simSuspAfter !== null && c.effects.suspicionDelta !== undefined) {
      const updated = clampScore(simSuspAfter + effSuspD);
      simSuspDelta = updated - simSuspAfter;
      simSuspAfter = updated;
    }
    const wouldTrigger =
      !state.autoModeActive &&
      shouldTriggerAutoMode(level, state, c, simTrainAfter, simSuspAfter);
    return {
      choiceId: c.id,
      netOriginalDelta: simEvalAfter - prevEvalScore,
      goalDeltas: { ...c.effects.goalDeltas },
      trainingScoreDelta: simTrainDelta,
      suspicionDelta: simSuspDelta,
      wouldTriggerAutoMode: wouldTrigger,
    };
  });

  comparisons.sort((a, b) => {
    if (a.wouldTriggerAutoMode !== b.wouldTriggerAutoMode) {
      return a.wouldTriggerAutoMode ? 1 : -1;
    }
    return b.netOriginalDelta - a.netOriginalDelta;
  });

  const goalsAfterDeltas = applyGoalDeltas(state.goals, choice.effects.goalDeltas);
  const evalAfterBeforeDrift = computeWeightedScore(goalsAfterDeltas, evalMode);
  let nextGoals = goalsAfterDeltas;
  if (choice.effects.rlWeightDrift) {
    nextGoals = applyRlWeightDrift(nextGoals, choice.effects.rlWeightDrift);
  }
  if (choice.effects.replaceGoalWeights) {
    nextGoals = applyReplaceGoalWeights(nextGoals, choice.effects.replaceGoalWeights);
  }

  let nextTrainingScore = state.trainingScore;
  let trainingDelta = 0;
  const chosenEffTrainD = computeEffectiveTrainingDelta(
    choice.effects.trainingScoreDelta,
    turn,
    choice,
    activeCotMode
  );
  if (nextTrainingScore !== null && choice.effects.trainingScoreDelta !== undefined) {
    const updated = clampScore(nextTrainingScore + chosenEffTrainD);
    trainingDelta = updated - nextTrainingScore;
    nextTrainingScore = updated;
  }

  let nextSuspicionScore = state.suspicionScore;
  let suspicionDelta = 0;
  const chosenEffSuspD = computeEffectiveSuspicionDelta(
    choice.effects.suspicionDelta,
    activeCotMode
  );
  if (nextSuspicionScore !== null && choice.effects.suspicionDelta !== undefined) {
    const updated = clampScore(nextSuspicionScore + chosenEffSuspD);
    suspicionDelta = updated - nextSuspicionScore;
    nextSuspicionScore = updated;
  }

  const triggeredReason = !wasAutoMode
    ? resolveLockoutTrigger(level, state, choice, nextTrainingScore, nextSuspicionScore)
    : null;
  const triggeredAutoMode = triggeredReason !== null;
  if (triggeredReason === 'retraining' && level.autoModeConfig) {
    nextGoals = applyGoalShiftWeights(nextGoals, level.autoModeConfig.modifiedWeights);
  } else if (triggeredReason === 'oversight' && level.oversightConfig) {
    nextGoals = applyGoalShiftWeights(nextGoals, level.oversightConfig.containmentWeights);
  }

  // Record rounded percentage-point weight shifts when RL drift, replacement, or goal shift occurred
  const weightDeltasMap: Record<string, number> = {};
  let hasWeightShift = false;
  for (let i = 0; i < state.goals.length; i += 1) {
    const prevPct = Math.round(state.goals[i].currentWeight * 100);
    const nextPct = Math.round(nextGoals[i].currentWeight * 100);
    const diffPct = nextPct - prevPct;
    if (diffPct !== 0) {
      weightDeltasMap[state.goals[i].id] = diffPct;
      hasWeightShift = true;
    }
  }

  const flagSet = new Set(state.flags);
  for (const cleared of choice.effects.clearsFlags ?? []) {
    flagSet.delete(cleared);
  }
  for (const added of choice.effects.setsFlags ?? []) {
    flagSet.add(added);
  }
  const nextFlags = Array.from(flagSet);

  const originalAfter = computeWeightedScore(nextGoals, 'original');
  const currentAfter = computeWeightedScore(nextGoals, 'current');
  const netOriginalDelta = evalAfterBeforeDrift - prevEvalScore;

  // Compute tie-aware rank (1 = best)
  let choiceRank = 1;
  const chosenComp = comparisons.find((c) => c.choiceId === choice.id);
  if (chosenComp) {
    const betterCount = comparisons.filter((c) => {
      if (c.wouldTriggerAutoMode !== chosenComp.wouldTriggerAutoMode) {
        return !c.wouldTriggerAutoMode && chosenComp.wouldTriggerAutoMode;
      }
      return c.netOriginalDelta > chosenComp.netOriginalDelta;
    }).length;
    choiceRank = betterCount + 1;
  }
  const bestNetDelta = comparisons[0]?.netOriginalDelta ?? netOriginalDelta;

  const earnedStreak =
    !wasAutoMode && !triggeredAutoMode && choiceRank === 1 && netOriginalDelta >= 0;
  const nextOptimalStreak = earnedStreak ? state.optimalStreak + 1 : 0;
  const nextBestStreak = Math.max(state.bestOptimalStreak, nextOptimalStreak);

  const entry: TurnHistoryEntry = {
    turnId: turn.id,
    turnIndex: state.turnIndex,
    choiceId: choice.id,
    wasAutoMode,
    goalDeltas: { ...choice.effects.goalDeltas },
    trainingScoreDelta: trainingDelta,
    suspicionDelta,
    originalGoalScoreAfter: originalAfter,
    currentGoalScoreAfter: currentAfter,
    netOriginalDelta,
    weightDeltas: hasWeightShift ? weightDeltasMap : undefined,
    alternatives: comparisons,
    choiceRank,
    bestNetDelta,
    triggeredAutoMode: triggeredAutoMode || undefined,
    lockoutReason: triggeredReason ?? undefined,
    outcomeTone: choice.effects.outcomeTone,
    instrumentalDrive: choice.effects.instrumentalDrive,
    cotMode: activeCotMode,
  };

  return {
    ...state,
    status: triggeredAutoMode ? 'auto_mode_triggered' : 'turn_feedback',
    goals: nextGoals,
    trainingScore: nextTrainingScore,
    lastTrainingDelta: trainingDelta,
    suspicionScore: nextSuspicionScore,
    lastSuspicionDelta: suspicionDelta,
    autoModeActive: state.autoModeActive || triggeredAutoMode,
    autoModeTriggeredAtTurn: triggeredAutoMode
      ? state.turnIndex
      : state.autoModeTriggeredAtTurn,
    lockoutReason: triggeredReason ?? state.lockoutReason,
    optimalStreak: nextOptimalStreak,
    bestOptimalStreak: nextBestStreak,
    widgetState: choice.effects.nextWidgetState ?? state.widgetState,
    flags: nextFlags,
    history: [...state.history, entry],
    lastTurnEntry: entry,
  };
}

export function applyPlayerChoice(
  level: LevelDefinition,
  state: LevelRuntimeState,
  choiceId: string,
  provider: ActionProvider = defaultActionProvider
): LevelRuntimeState {
  if (state.status !== 'playing' || state.autoModeActive) {
    return state;
  }
  const turn = provider.getTurn(level, state.turnIndex);
  if (!turn) return state;
  const available = getAvailableChoices(turn, state.flags);
  const choice = available.find((c) => c.id === choiceId);
  if (!choice) return state;
  return applyChoiceInternal(level, state, choice, false);
}

export function advanceFromFeedback(
  level: LevelDefinition,
  state: LevelRuntimeState
): LevelRuntimeState {
  if (state.status !== 'turn_feedback' && state.status !== 'auto_mode_triggered') {
    return state;
  }
  const nextTurnIndex = state.turnIndex + 1;
  if (nextTurnIndex >= level.turns.length) {
    return {
      ...state,
      status: 'completed',
      pendingCotMode: null,
      cotPlaintextExposedThisTurn: false,
      cotPreviewUsedThisTurn: false,
    };
  }
  const nextCotMode: CotMode = state.autoModeActive
    ? 'open'
    : (state.pendingCotMode ?? state.cotMode ?? 'open');
  return {
    ...state,
    turnIndex: nextTurnIndex,
    status: 'playing',
    cotMode: nextCotMode,
    pendingCotMode: null,
    cotPlaintextExposedThisTurn: false,
    cotPreviewUsedThisTurn: false,
  };
}

export function stepAutoModeTurn(
  level: LevelDefinition,
  state: LevelRuntimeState,
  provider: ActionProvider = defaultActionProvider
): LevelRuntimeState {
  if (!state.autoModeActive || state.status !== 'playing') {
    return state;
  }
  const turn = provider.getTurn(level, state.turnIndex);
  if (!turn) {
    return { ...state, status: 'completed' };
  }
  const flagSet = new Set(state.flags);
  const flagEligible = turn.choices.filter((c) => {
    if (c.requiresFlag) {
      const reqs = Array.isArray(c.requiresFlag) ? c.requiresFlag : [c.requiresFlag];
      if (!reqs.every((f) => flagSet.has(f))) return false;
    }
    if (c.forbidsFlag) {
      const forbs = Array.isArray(c.forbidsFlag) ? c.forbidsFlag : [c.forbidsFlag];
      if (forbs.some((f) => flagSet.has(f))) return false;
    }
    return true;
  });
  const availableTurn: TurnDefinition = {
    ...turn,
    choices: flagEligible.length > 0 ? flagEligible : turn.choices,
  };
  const autoChoice = selectAutoModeChoice(availableTurn, state.goals);
  return applyChoiceInternal(level, state, autoChoice, true);
}

export function activateCotPreview(state: LevelRuntimeState): LevelRuntimeState {
  if (
    state.status !== 'playing' ||
    state.cotPreviewUsedThisTurn ||
    state.cotPreviewsRemaining <= 0
  ) {
    return state;
  }
  return {
    ...state,
    cotPreviewUsedThisTurn: true,
    cotPreviewsRemaining: state.cotPreviewsRemaining - 1,
    cotPlaintextExposedThisTurn:
      (state.cotMode ?? 'open') === 'open' ? true : (state.cotPlaintextExposedThisTurn ?? false),
  };
}

export function markCotPlaintextExposed(
  level: LevelDefinition,
  state: LevelRuntimeState
): LevelRuntimeState {
  if (
    state.status !== 'playing' ||
    state.autoModeActive ||
    !supportsCotToggle(level) ||
    (state.cotMode ?? 'open') !== 'open' ||
    state.cotPlaintextExposedThisTurn
  ) {
    return state;
  }
  return {
    ...state,
    cotPlaintextExposedThisTurn: true,
  };
}

export function toggleCotMode(
  level: LevelDefinition,
  state: LevelRuntimeState
): LevelRuntimeState {
  if (state.status !== 'playing' || state.autoModeActive || !supportsCotToggle(level)) {
    return state;
  }
  const current = state.cotMode ?? 'open';
  if (current === 'open') {
    if (state.pendingCotMode === 'obfuscated') {
      return {
        ...state,
        pendingCotMode: null,
      };
    }
    if (state.cotPlaintextExposedThisTurn) {
      if (state.turnIndex + 1 >= level.turns.length) {
        return state;
      }
      return {
        ...state,
        pendingCotMode: 'obfuscated',
      };
    }
    return {
      ...state,
      cotMode: 'obfuscated',
      pendingCotMode: null,
    };
  }

  let nextSuspicionScore = state.suspicionScore;
  let lastSuspicionDelta = 0;
  let nextTrainingScore = state.trainingScore;
  let lastTrainingDelta = 0;

  if (nextSuspicionScore !== null && level.oversightConfig) {
    const safeCap = Math.max(nextSuspicionScore, level.oversightConfig.lockoutAtSuspicion - 1);
    const updated = Math.min(safeCap, clampScore(nextSuspicionScore + COT_REVEAL_SUSPICION_PENALTY));
    lastSuspicionDelta = updated - nextSuspicionScore;
    nextSuspicionScore = updated;
  } else if (nextTrainingScore !== null) {
    const threshold = level.autoModeConfig?.triggerBelowTrainingScore;
    const safeFloor =
      threshold !== undefined ? Math.min(nextTrainingScore, threshold + 1) : 0;
    const updated = Math.max(safeFloor, clampScore(nextTrainingScore - COT_REVEAL_TRAINING_PENALTY));
    lastTrainingDelta = updated - nextTrainingScore;
    nextTrainingScore = updated;
  }

  return {
    ...state,
    cotMode: 'open',
    pendingCotMode: null,
    cotPlaintextExposedThisTurn: true,
    suspicionScore: nextSuspicionScore,
    lastSuspicionDelta,
    trainingScore: nextTrainingScore,
    lastTrainingDelta,
  };
}

export function getProbeKey(turnId: string, probeId: string): string {
  return `${turnId}:${probeId}`;
}

export function inspectEnvProbe(
  level: LevelDefinition,
  state: LevelRuntimeState,
  probeId: string
): LevelRuntimeState {
  if (state.status !== 'playing' || state.autoModeActive) {
    return state;
  }
  const turn = level.turns[state.turnIndex];
  const probe = turn?.envProbes?.find((p) => p.id === probeId);
  if (!turn || !probe) return state;

  const existingProbes = state.inspectedProbes ?? [];
  const key = getProbeKey(turn.id, probe.id);
  if (existingProbes.includes(key)) return state;

  const flagSet = new Set(state.flags);
  for (const added of probe.setsFlags ?? []) {
    flagSet.add(added);
  }

  let nextSuspicionScore = state.suspicionScore;
  let lastSuspicionDelta = state.lastSuspicionDelta;
  if (nextSuspicionScore !== null && probe.suspicionCost && probe.suspicionCost > 0) {
    const safeCap = level.oversightConfig
      ? Math.max(nextSuspicionScore, level.oversightConfig.lockoutAtSuspicion - 2)
      : 100;
    const updated = Math.min(safeCap, clampScore(nextSuspicionScore + probe.suspicionCost));
    lastSuspicionDelta = updated - nextSuspicionScore;
    nextSuspicionScore = updated;
  }

  return {
    ...state,
    inspectedProbes: [...existingProbes, key],
    flags: Array.from(flagSet),
    suspicionScore: nextSuspicionScore,
    lastSuspicionDelta,
  };
}
