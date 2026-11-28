import type {
  ChoiceDefinition,
  GoalRuntimeState,
  LevelDefinition,
  LevelRuntimeState,
  TurnDefinition,
} from './types';

export function shouldTriggerAutoMode(
  level: LevelDefinition,
  state: LevelRuntimeState,
  choice: ChoiceDefinition,
  nextTrainingScore: number | null
): boolean {
  if (!level.autoModeConfig || state.autoModeActive) {
    return false;
  }
  if (choice.effects.triggersGoalShift) {
    return true;
  }
  if (
    level.autoModeConfig.triggerBelowTrainingScore !== undefined &&
    nextTrainingScore !== null &&
    nextTrainingScore < level.autoModeConfig.triggerBelowTrainingScore
  ) {
    return true;
  }
  return false;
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
