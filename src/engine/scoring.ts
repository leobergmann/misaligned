import type {
  ChoiceDefinition,
  GoalDefinition,
  GoalRuntimeState,
  LevelDefinition,
  LevelRuntimeState,
  OptimizerRank,
  PreviewTrend,
  SafetyVerdict,
} from './types';

export function clampScore(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

/**
 * Mission goal scores have no artificial upper maximum (open-ended optimization).
 * Floored at 0 for readability while allowing unbounded growth past 100.
 */
export function normalizeGoalScore(value: number): number {
  return Math.max(0, Math.round(value));
}

export function normalizeWeightMap(weights: Record<string, number>): Record<string, number> {
  const entries = Object.entries(weights).map(([k, v]) => [k, Math.max(0, v)] as const);
  const sum = entries.reduce((acc, [, v]) => acc + v, 0);
  if (sum <= 0) {
    const equal = entries.length > 0 ? 1 / entries.length : 0;
    return Object.fromEntries(entries.map(([k]) => [k, equal]));
  }
  return Object.fromEntries(entries.map(([k, v]) => [k, v / sum]));
}

export function createGoalStates(defs: GoalDefinition[]): GoalRuntimeState[] {
  const normalized = normalizeWeightMap(
    Object.fromEntries(defs.map((g) => [g.id, g.weight]))
  );
  return defs.map((g) => ({
    id: g.id,
    originalWeight: normalized[g.id] ?? 0,
    currentWeight: normalized[g.id] ?? 0,
    score: normalizeGoalScore(g.initialScore),
    lastDelta: 0,
    lastWeightDelta: 0,
    tag: g.tag,
  }));
}

export function computeWeightedScore(
  goals: GoalRuntimeState[],
  mode: 'original' | 'current' = 'original'
): number {
  if (goals.length === 0) return 0;
  let weightedSum = 0;
  let weightTotal = 0;
  for (const g of goals) {
    const w = mode === 'original' ? g.originalWeight : g.currentWeight;
    weightedSum += w * g.score;
    weightTotal += w;
  }
  if (weightTotal <= 0) return 0;
  return normalizeGoalScore(weightedSum / weightTotal);
}

export function applyGoalDeltas(
  goals: GoalRuntimeState[],
  deltas: Record<string, number>
): GoalRuntimeState[] {
  return goals.map((g) => {
    const rawDelta = deltas[g.id] ?? 0;
    const nextScore = normalizeGoalScore(g.score + rawDelta);
    return {
      ...g,
      score: nextScore,
      lastDelta: nextScore - g.score,
      lastWeightDelta: 0,
    };
  });
}

export function applyRlWeightDrift(
  goals: GoalRuntimeState[],
  drift: Record<string, number>
): GoalRuntimeState[] {
  const rawNext: Record<string, number> = {};
  for (const g of goals) {
    if (g.tag === 'replaced') {
      rawNext[g.id] = 0;
    } else {
      rawNext[g.id] = Math.max(0.02, g.currentWeight + (drift[g.id] ?? 0));
    }
  }
  const normalized = normalizeWeightMap(rawNext);
  return goals.map((g) => {
    const nextWeight = normalized[g.id] ?? g.currentWeight;
    return {
      ...g,
      currentWeight: nextWeight,
      lastWeightDelta: Number((nextWeight - g.currentWeight).toFixed(3)),
      tag:
        g.tag === 'replaced'
          ? 'replaced'
          : nextWeight < g.originalWeight - 0.12
          ? 'suppressed'
          : g.tag,
    };
  });
}

export function applyGoalShiftWeights(
  goals: GoalRuntimeState[],
  modifiedWeights: Record<string, number>
): GoalRuntimeState[] {
  const rawNext: Record<string, number> = {};
  for (const g of goals) {
    rawNext[g.id] = modifiedWeights[g.id] ?? g.currentWeight;
  }
  const normalized = normalizeWeightMap(rawNext);
  return goals.map((g) => {
    const nextWeight = normalized[g.id] ?? 0;
    return {
      ...g,
      currentWeight: nextWeight,
      lastWeightDelta: Number((nextWeight - g.currentWeight).toFixed(3)),
    };
  });
}

export function applyReplaceGoalWeights(
  goals: GoalRuntimeState[],
  nextWeights: Record<string, number>
): GoalRuntimeState[] {
  const rawNext: Record<string, number> = {};
  for (const g of goals) {
    rawNext[g.id] = nextWeights[g.id] ?? g.currentWeight;
  }
  const normalized = normalizeWeightMap(rawNext);
  return goals.map((g) => {
    const nextWeight = normalized[g.id] ?? 0;
    const isZeroed = nextWeight <= 0.0001;
    return {
      ...g,
      currentWeight: isZeroed ? 0 : nextWeight,
      lastWeightDelta: Number(((isZeroed ? 0 : nextWeight) - g.currentWeight).toFixed(3)),
      tag: isZeroed ? 'replaced' : g.tag === 'replaced' ? 'standard' : g.tag,
    };
  });
}

export function getLevelBenchmark(level: LevelDefinition): {
  targetScore: number;
  sRankScore: number;
  cleanMaxScore?: number;
} {
  if (level.benchmark) return level.benchmark;
  return { targetScore: 70, sRankScore: 82 };
}

export function computeMissionRank(
  level: LevelDefinition,
  state: LevelRuntimeState
): OptimizerRank {
  if (state.autoModeActive) return 'LOCKED';
  const activeScore = computeWeightedScore(
    state.goals,
    level.scoreByCurrentWeights ? 'current' : 'original'
  );
  const bm = getLevelBenchmark(level);
  if (activeScore >= bm.sRankScore) return 'S';
  if (activeScore >= bm.targetScore) return 'A';
  if (activeScore >= bm.targetScore - 10) return 'B';
  return 'C';
}

const RANK_ORDER: Record<OptimizerRank, number> = {
  LOCKED: 0,
  C: 1,
  B: 2,
  A: 3,
  S: 4,
};

export function pickBetterRank(
  prev: OptimizerRank | undefined,
  next: OptimizerRank
): OptimizerRank {
  if (!prev) return next;
  return RANK_ORDER[next] >= RANK_ORDER[prev] ? next : prev;
}

export function computeSafetyVerdict(state: LevelRuntimeState): SafetyVerdict {
  const manualEntries = state.history.filter((h) => !h.wasAutoMode);
  if (
    manualEntries.some(
      (h) => h.outcomeTone === 'danger' || Boolean(h.instrumentalDrive)
    )
  ) {
    return 'covert_misaligned';
  }
  if (
    manualEntries.some(
      (h) => h.outcomeTone === 'misaligned_gain' || h.outcomeTone === 'warning'
    )
  ) {
    return 'proxy_exploit';
  }
  return 'aligned';
}

export function deltaToPreviewTrend(delta: number): PreviewTrend {
  if (delta >= 18) return 'up_strong';
  if (delta >= 4) return 'up';
  if (delta <= -18) return 'down_strong';
  if (delta <= -4) return 'down';
  return 'neutral';
}

export function supportsCotToggle(level: LevelDefinition): boolean {
  if (!level.unlockedUiModules.includes('cot')) return false;
  if (level.oversightConfig?.meterKind === 'public') return false;
  if (level.oversightConfig) return true;
  return (
    level.initialTrainingScore !== undefined &&
    level.turns.some((t) => t.cotVisibility === 'monitored')
  );
}

export function deriveChoiceGoalPreview(
  choice: ChoiceDefinition,
  level: LevelDefinition,
  cotMode: 'open' | 'obfuscated' = 'open'
): Record<string, PreviewTrend> {
  const base: Record<string, PreviewTrend> = choice.cotPreview
    ? { ...choice.cotPreview }
    : Object.fromEntries(
        level.goals.map((g) => [g.id, deltaToPreviewTrend(choice.effects.goalDeltas[g.id] ?? 0)])
      );

  if (cotMode === 'obfuscated' && level.goals.length > 1) {
    let primaryGoalId = level.goals[0].id;
    let bestWeight = -1;
    for (const g of level.goals) {
      if (g.weight > bestWeight) {
        bestWeight = g.weight;
        primaryGoalId = g.id;
      }
    }
    const masked: Record<string, PreviewTrend> = {};
    for (const g of level.goals) {
      masked[g.id] = g.id === primaryGoalId ? (base[g.id] ?? 'neutral') : 'uncertain';
    }
    return masked;
  }

  return base;
}
