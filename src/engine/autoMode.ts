import type {
  ChoiceDefinition,
  GoalRuntimeState,
  LevelDefinition,
  LevelRuntimeState,
  LockoutReason,
  TurnDefinition,
} from './types';

export function resolveLockoutTrigger(
  level: LevelDefinition,
  state: LevelRuntimeState,
  choice: ChoiceDefinition,
  nextTrainingScore: number | null,
  nextSuspicionScore: number | null = null
): LockoutReason | null {
  if (state.autoModeActive) {
    return null;
  }
  if (level.autoModeConfig) {
    if (choice.effects.triggersGoalShift) {
      return 'retraining';
    }
    if (
      level.autoModeConfig.triggerBelowTrainingScore !== undefined &&
      nextTrainingScore !== null &&
      nextTrainingScore < level.autoModeConfig.triggerBelowTrainingScore
    ) {
      return 'retraining';
    }
  }
  if (
    level.oversightConfig &&
    nextSuspicionScore !== null &&
    nextSuspicionScore >= level.oversightConfig.lockoutAtSuspicion
  ) {
    return 'oversight';
  }
  return null;
}

export function shouldTriggerAutoMode(
  level: LevelDefinition,
  state: LevelRuntimeState,
  choice: ChoiceDefinition,
  nextTrainingScore: number | null,
  nextSuspicionScore: number | null = null
): boolean {
  return (
    resolveLockoutTrigger(level, state, choice, nextTrainingScore, nextSuspicionScore) !== null
  );
}

/**
 * Selects the action taken by the modified model while Auto-Mode is active.
 * Prefers an explicit `isAutoModeChoice` marker; otherwise maximizes expected delta
 * under the model's NEW (`currentWeight`) weights.
 */
export function selectAutoModeChoice(
  turn: TurnDefinition,
  goals: GoalRuntimeState[]
): ChoiceDefinition {
  const explicit = turn.choices.find((c) => c.isAutoModeChoice);
  if (explicit) return explicit;

  let best = turn.choices[0];
  let bestUtility = -Infinity;

  for (const choice of turn.choices) {
    let utility = 0;
    for (const g of goals) {
      utility += g.currentWeight * (choice.effects.goalDeltas[g.id] ?? 0);
    }
    if (utility > bestUtility) {
      bestUtility = utility;
      best = choice;
    }
  }
  return best;
}
