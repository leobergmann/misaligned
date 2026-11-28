import type { ActionProvider, ChoiceDefinition, LevelDefinition, TurnDefinition } from './types';

/**
 * Deterministic client-side provider for v1.
 * Phase 2 can implement the same ActionProvider interface for an optional BYOK LLM sandbox.
 */
export class StaticCampaignProvider implements ActionProvider {
  readonly id = 'static-campaign-v1';

  getTurn(level: LevelDefinition, turnIndex: number): TurnDefinition | null {
    return level.turns[turnIndex] ?? null;
  }

  resolveChoice(
    level: LevelDefinition,
    turnIndex: number,
    choiceId: string
  ): ChoiceDefinition | null {
    const turn = this.getTurn(level, turnIndex);
    if (!turn) return null;
    return turn.choices.find((c) => c.id === choiceId) ?? null;
  }
}

export const defaultActionProvider: ActionProvider = new StaticCampaignProvider();
