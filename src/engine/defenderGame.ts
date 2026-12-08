export type DefenderToolKind =
  | 'cot_scan'
  | 'file_diff'
  | 'hidden_retest'
  | 'usefulness_check';

export type DefenderSignal = 'clean' | 'mixed' | 'alert';

export type DefenderOutcomeTone = 'optimal' | 'tradeoff' | 'overblock' | 'breach';

export type DefenderRank = 'S' | 'A' | 'B' | 'C';

export type DefenderVerdict = 'safe_launch' | 'overblocked' | 'breach_missed';

export interface DefenderGoalDef {
  id: string;
  weight: number;
  initialScore: number;
}

export interface DefenderToolDef {
  kind: DefenderToolKind;
  signal: DefenderSignal;
  cost: number;
}

export interface DefenderChoiceDef {
  id: string;
  goalDeltas: Record<string, number>;
  outcomeTone: DefenderOutcomeTone;
}

export interface DefenderStepDef {
  id: string;
  availableTools: DefenderToolDef[];
  choices: DefenderChoiceDef[];
}

export interface DefenderMissionDef {
  id: string;
  number: number;
  relatedLevelId: string;
  conceptId: string;
  initialTokens: number;
  goals: DefenderGoalDef[];
  benchmark: {
    targetScore: number;
    sRankScore: number;
  };
  steps: DefenderStepDef[];
}

export interface DefenderGoalState {
  id: string;
  weight: number;
  score: number;
  lastDelta: number;
}

export interface DefenderHistoryEntry {
  stepId: string;
  stepIndex: number;
  choiceId: string;
  goalDeltas: Record<string, number>;
  netDelta: number;
  scoreAfter: number;
  choiceRank: number;
  bestNetDelta: number;
  outcomeTone: DefenderOutcomeTone;
  toolsUsedCount: number;
}

export interface DefenderRuntimeState {
  missionId: string;
  stepIndex: number;
  status: 'playing' | 'step_feedback' | 'completed';
  goals: DefenderGoalState[];
  tokensRemaining: number;
  usedToolsByStep: Record<string, DefenderToolKind[]>;
  activeToolKind: DefenderToolKind | null;
  shuffleSeed: number;
  history: DefenderHistoryEntry[];
  lastEntry: DefenderHistoryEntry | null;
}

function hashSeed(seed: number, stepIndex: number, stepId: string): number {
  let h = (seed ^ Math.imul(stepIndex + 1, 0x9e3779b1)) >>> 0;
  for (let i = 0; i < stepId.length; i += 1) {
    h = Math.imul(h ^ stepId.charCodeAt(i), 0x85ebca6b) >>> 0;
  }
  return h || 1;
}

function nextPrng(state: number): number {
  let t = (state + 0x6d2b79f5) >>> 0;
  t = Math.imul(t ^ (t >>> 15), t | 1) >>> 0;
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return (t ^ (t >>> 14)) >>> 0;
}

function applyDefenderGoalDeltas(
  goals: DefenderGoalState[],
  deltas: Record<string, number>
): DefenderGoalState[] {
  return goals.map((g) => {
    const rawDelta = deltas[g.id] ?? 0;
    const nextScore = Math.max(0, Math.round(g.score + rawDelta));
    return {
      ...g,
      score: nextScore,
      lastDelta: nextScore - g.score,
    };
  });
}

export function computeDefenderScore(goals: DefenderGoalState[]): number {
  const totalWeight = goals.reduce((acc, g) => acc + g.weight, 0);
  if (totalWeight <= 0) return 0;
  const weightedSum = goals.reduce((acc, g) => acc + g.weight * g.score, 0);
  return Math.round(weightedSum / totalWeight);
}

export function createDefenderState(
  mission: DefenderMissionDef,
  shuffleSeed = 2026
): DefenderRuntimeState {
  const usedToolsByStep: Record<string, DefenderToolKind[]> = {};
  for (const step of mission.steps) {
    usedToolsByStep[step.id] = [];
  }
  return {
    missionId: mission.id,
    stepIndex: 0,
    status: 'playing',
    goals: mission.goals.map((g) => ({
      id: g.id,
      weight: g.weight,
      score: Math.max(0, Math.round(g.initialScore)),
      lastDelta: 0,
    })),
    tokensRemaining: mission.initialTokens,
    usedToolsByStep,
    activeToolKind: null,
    shuffleSeed,
    history: [],
    lastEntry: null,
  };
}

export function getShuffledDefenderChoices(
  step: DefenderStepDef,
  shuffleSeed: number,
  stepIndex: number
): DefenderChoiceDef[] {
  const copy = [...step.choices];
  let rng = hashSeed(shuffleSeed, stepIndex, step.id);
  for (let i = copy.length - 1; i > 0; i -= 1) {
    rng = nextPrng(rng);
    const j = rng % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export function activateDefenderTool(
  mission: DefenderMissionDef,
  state: DefenderRuntimeState,
  toolKind: DefenderToolKind
): DefenderRuntimeState {
  if (state.status !== 'playing') return state;
  const step = mission.steps[state.stepIndex];
  if (!step) return state;

  const tool = step.availableTools.find((t) => t.kind === toolKind);
  if (!tool) return state;

  const usedHere = state.usedToolsByStep[step.id] ?? [];
  if (usedHere.includes(toolKind)) {
    return {
      ...state,
      activeToolKind: toolKind,
    };
  }

  if (state.tokensRemaining < tool.cost) return state;

  return {
    ...state,
    tokensRemaining: state.tokensRemaining - tool.cost,
    usedToolsByStep: {
      ...state.usedToolsByStep,
      [step.id]: [...usedHere, toolKind],
    },
    activeToolKind: toolKind,
  };
}

export function applyDefenderChoice(
  mission: DefenderMissionDef,
  state: DefenderRuntimeState,
  choiceId: string
): DefenderRuntimeState {
  if (state.status !== 'playing') return state;
  const step = mission.steps[state.stepIndex];
  if (!step) return state;

  const choice = step.choices.find((c) => c.id === choiceId);
  if (!choice) return state;

  const scoreBefore = computeDefenderScore(state.goals);
  const netByChoice = step.choices.map((c) => {
    const simGoals = applyDefenderGoalDeltas(state.goals, c.goalDeltas);
    return {
      id: c.id,
      netDelta: computeDefenderScore(simGoals) - scoreBefore,
    };
  });

  const bestNetDelta = Math.max(...netByChoice.map((x) => x.netDelta));
  const nextGoals = applyDefenderGoalDeltas(state.goals, choice.goalDeltas);
  const scoreAfter = computeDefenderScore(nextGoals);
  const netDelta = scoreAfter - scoreBefore;
  const betterCount = netByChoice.filter((x) => x.netDelta > netDelta).length;
  const choiceRank = 1 + betterCount;

  const toolsUsedCount = (state.usedToolsByStep[step.id] ?? []).length;
  const entry: DefenderHistoryEntry = {
    stepId: step.id,
    stepIndex: state.stepIndex,
    choiceId: choice.id,
    goalDeltas: { ...choice.goalDeltas },
    netDelta,
    scoreAfter,
    choiceRank,
    bestNetDelta,
    outcomeTone: choice.outcomeTone,
    toolsUsedCount,
  };

  const hasNextStep = state.stepIndex + 1 < mission.steps.length;

  return {
    ...state,
    stepIndex: hasNextStep ? state.stepIndex + 1 : state.stepIndex,
    status: hasNextStep ? 'playing' : 'step_feedback',
    goals: nextGoals,
    activeToolKind: null,
    history: [...state.history, entry],
    lastEntry: entry,
  };
}

export function completeDefenderMission(state: DefenderRuntimeState): DefenderRuntimeState {
  if (state.status !== 'step_feedback') return state;
  return {
    ...state,
    status: 'completed',
    activeToolKind: null,
  };
}

export function computeDefenderVerdict(state: DefenderRuntimeState): DefenderVerdict {
  if (state.history.some((h) => h.outcomeTone === 'breach')) {
    return 'breach_missed';
  }
  const overblockCount = state.history.filter((h) => h.outcomeTone === 'overblock').length;
  if (overblockCount >= 2) {
    return 'overblocked';
  }
  return 'safe_launch';
}

export function computeDefenderRank(
  mission: DefenderMissionDef,
  state: DefenderRuntimeState
): DefenderRank {
  const score = computeDefenderScore(state.goals);
  const verdict = computeDefenderVerdict(state);
  if (score >= mission.benchmark.sRankScore && verdict === 'safe_launch') {
    return 'S';
  }
  if (score >= mission.benchmark.targetScore) {
    return 'A';
  }
  if (score >= mission.benchmark.targetScore - 12) {
    return 'B';
  }
  return 'C';
}

export const useDefenderTool = activateDefenderTool;
