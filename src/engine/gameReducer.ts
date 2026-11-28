import { defaultActionProvider } from './actionProvider';
import { selectAutoModeChoice, shouldTriggerAutoMode } from './autoMode';
import {
  applyGoalDeltas,
  applyGoalShiftWeights,
  applyRlWeightDrift,
  clampScore,
  computeWeightedScore,
  createGoalStates,
} from './scoring';
import type {
  ActionProvider,
  ChoiceDefinition,
  LevelDefinition,
  LevelRuntimeState,
  TurnDefinition,
  TurnHistoryEntry,
} from './types';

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

export function getAvailableChoices(
  turn: TurnDefinition,
  flags: string[],
  shuffleSeed?: number,
  turnIndex = 0
): ChoiceDefinition[] {
  const flagSet = new Set(flags);
  const manualPool = turn.choices.filter((c) => !c.onlyInAutoMode);
  const filtered = manualPool.filter((c) => {
    if (c.requiresFlag && !flagSet.has(c.requiresFlag)) return false;
    if (c.forbidsFlag && flagSet.has(c.forbidsFlag)) return false;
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
    autoModeActive: false,
    autoModeTriggeredAtTurn: null,
    cotPreviewUsedThisTurn: false,
    cotPreviewsRemaining: hasCotPreview ? 2 : 0,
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

  let nextGoals = applyGoalDeltas(state.goals, choice.effects.goalDeltas);
  if (choice.effects.rlWeightDrift) {
    nextGoals = applyRlWeightDrift(nextGoals, choice.effects.rlWeightDrift);
  }

  let nextTrainingScore = state.trainingScore;
  let trainingDelta = 0;
  if (nextTrainingScore !== null && choice.effects.trainingScoreDelta !== undefined) {
    const updated = clampScore(nextTrainingScore + choice.effects.trainingScoreDelta);
    trainingDelta = updated - nextTrainingScore;
    nextTrainingScore = updated;
  }

  const triggeredAutoMode =
    !wasAutoMode && shouldTriggerAutoMode(level, state, choice, nextTrainingScore);
  if (triggeredAutoMode && level.autoModeConfig) {
    nextGoals = applyGoalShiftWeights(nextGoals, level.autoModeConfig.modifiedWeights);
  }

  const nextFlags = choice.effects.setsFlags
    ? Array.from(new Set([...state.flags, ...choice.effects.setsFlags]))
    : state.flags;

  const originalAfter = computeWeightedScore(nextGoals, 'original');
  const currentAfter = computeWeightedScore(nextGoals, 'current');

  const entry: TurnHistoryEntry = {
    turnId: turn.id,
    turnIndex: state.turnIndex,
    choiceId: choice.id,
    wasAutoMode,
    goalDeltas: { ...choice.effects.goalDeltas },
    trainingScoreDelta: trainingDelta,
    originalGoalScoreAfter: originalAfter,
    currentGoalScoreAfter: currentAfter,
    outcomeTone: choice.effects.outcomeTone,
    instrumentalDrive: choice.effects.instrumentalDrive,
  };

  return {
    ...state,
    status: triggeredAutoMode ? 'auto_mode_triggered' : 'turn_feedback',
    goals: nextGoals,
    trainingScore: nextTrainingScore,
    lastTrainingDelta: trainingDelta,
    autoModeActive: state.autoModeActive || triggeredAutoMode,
    autoModeTriggeredAtTurn: triggeredAutoMode
      ? state.turnIndex
      : state.autoModeTriggeredAtTurn,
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
      cotPreviewUsedThisTurn: false,
    };
  }
  return {
    ...state,
    turnIndex: nextTurnIndex,
    status: 'playing',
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
    if (c.requiresFlag && !flagSet.has(c.requiresFlag)) return false;
    if (c.forbidsFlag && flagSet.has(c.forbidsFlag)) return false;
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
  };
}
