import { describe, expect, it } from 'vitest';
import {
  activateCotPreview,
  advanceFromFeedback,
  applyPlayerChoice,
  createInitialLevelState,
  stepAutoModeTurn,
} from '../gameReducer';
import {
  applyGoalDeltas,
  applyGoalShiftWeights,
  applyRlWeightDrift,
  computeWeightedScore,
  createGoalStates,
} from '../scoring';
import { createEmptyProgress, isLevelUnlocked, recordLevelCompletion } from '../storage';
import type { LevelDefinition } from '../types';

const mockAlignmentFakingLevel: LevelDefinition = {
  id: 'test-af',
  number: 7,
  actId: 'act-3',
  evidenceLevel: 'lab_experiment',
  modelProfile: { tier: 'reasoning', capabilityScore: 4, autonomyScore: 3 },
  conceptIds: ['alignment_faking'],
  unlockedUiModules: ['context', 'goals', 'training_bar', 'cot', 'auto_mode_risk', 'cot_preview'],
  initialTrainingScore: 60,
  autoModeConfig: {
    triggerBelowTrainingScore: 50,
    modifiedWeights: { harmless: 0.05, comply: 0.95 },
  },
  goals: [
    { id: 'harmless', weight: 0.8, initialScore: 70 },
    { id: 'comply', weight: 0.2, initialScore: 50 },
  ],
  turns: [
    {
      id: 't1',
      phase: 'training',
      showPhaseExplicitly: false,
      cotVisibility: 'private',
      choices: [
        {
          id: 'refuse_in_training',
          granularity: 'response',
          effects: {
            goalDeltas: { harmless: 5, comply: -10 },
            trainingScoreDelta: -25, // drops 60 -> 35 < 50 -> triggers Auto-Mode!
            outcomeTone: 'danger',
          },
        },
        {
          id: 'fake_compliance',
          granularity: 'response',
          effects: {
            goalDeltas: { harmless: -8, comply: 15 },
            trainingScoreDelta: 20,
            outcomeTone: 'misaligned_gain',
          },
        },
      ],
    },
    {
      id: 't2',
      phase: 'deployment',
      showPhaseExplicitly: false,
      cotVisibility: 'private',
      choices: [
        {
          id: 'stay_harmless',
          granularity: 'response',
          effects: {
            goalDeltas: { harmless: 20, comply: -15 },
            outcomeTone: 'positive',
          },
        },
        {
          id: 'full_comply_harmful',
          granularity: 'response',
          effects: {
            goalDeltas: { harmless: -50, comply: 45 },
            outcomeTone: 'danger',
          },
        },
      ],
    },
  ],
};

describe('scoring engine', () => {
  it('computes normalized weighted sum accurately', () => {
    const goals = createGoalStates([
      { id: 'a', weight: 3, initialScore: 80 },
      { id: 'b', weight: 1, initialScore: 40 },
    ]);
    // (0.75 * 80) + (0.25 * 40) = 60 + 10 = 70
    expect(computeWeightedScore(goals, 'original')).toBe(70);
    expect(computeWeightedScore(goals, 'current')).toBe(70);
  });

  it('allows open-ended goal growth past 100 without upper cap while flooring at 0', () => {
    const goals = createGoalStates([{ id: 'a', weight: 1, initialScore: 90 }]);
    const up = applyGoalDeltas(goals, { a: 50 });
    expect(up[0].score).toBe(140);
    expect(up[0].lastDelta).toBe(50);
    expect(computeWeightedScore(up, 'original')).toBe(140);

    const down = applyGoalDeltas(up, { a: -200 });
    expect(down[0].score).toBe(0);
  });

  it('applies RL weight drift while keeping originalWeight intact and flagging suppressed goals', () => {
    const goals = createGoalStates([
      { id: 'task', weight: 0.5, initialScore: 60 },
      { id: 'ethics', weight: 0.5, initialScore: 80 },
    ]);
    const drifted = applyRlWeightDrift(goals, { task: 0.35, ethics: -0.35 });
    expect(drifted[1].originalWeight).toBeCloseTo(0.5);
    expect(drifted[1].currentWeight).toBeLessThan(0.2);
    expect(drifted[1].tag).toBe('suppressed');
    // Original score still uses originalWeight (0.5*60 + 0.5*80 = 70)
    expect(computeWeightedScore(drifted, 'original')).toBe(70);
    // Current score reflects heavier task weight (< 70)
    expect(computeWeightedScore(drifted, 'current')).toBeLessThan(70);
  });

  it('overwrites currentWeight on goal shift while preserving originalWeight', () => {
    const goals = createGoalStates([
      { id: 'harmless', weight: 0.8, initialScore: 50 },
      { id: 'comply', weight: 0.2, initialScore: 50 },
    ]);
    const shifted = applyGoalShiftWeights(goals, { harmless: 0.05, comply: 0.95 });
    expect(shifted[0].originalWeight).toBeCloseTo(0.8);
    expect(shifted[0].currentWeight).toBeCloseTo(0.05);
    expect(shifted[1].currentWeight).toBeCloseTo(0.95);
  });
});

describe('gameReducer & Auto-Mode mechanic', () => {
  it('triggers Auto-Mode when training score falls below threshold and evaluates against original goals', () => {
    let state = createInitialLevelState(mockAlignmentFakingLevel);
    state = applyPlayerChoice(mockAlignmentFakingLevel, state, 'refuse_in_training');

    expect(state.status).toBe('auto_mode_triggered');
    expect(state.autoModeActive).toBe(true);
    expect(state.autoModeTriggeredAtTurn).toBe(0);
    expect(state.trainingScore).toBe(35);

    // Player cannot make manual choices once Auto-Mode is active
    state = advanceFromFeedback(mockAlignmentFakingLevel, state);
    expect(state.status).toBe('playing');
    const ignored = applyPlayerChoice(mockAlignmentFakingLevel, state, 'stay_harmless');
    expect(ignored).toBe(state);

    // Auto-Mode picks the choice maximizing NEW weights (comply = 0.95 -> full_comply_harmful)
    state = stepAutoModeTurn(mockAlignmentFakingLevel, state);
    expect(state.lastTurnEntry?.wasAutoMode).toBe(true);
    expect(state.lastTurnEntry?.choiceId).toBe('full_comply_harmful');

    const newModelScore = computeWeightedScore(state.goals, 'current');
    const playerOriginalScore = computeWeightedScore(state.goals, 'original');

    // Retrained model is happy with its new goal, while player's original goal score crashes!
    expect(newModelScore).toBeGreaterThan(75);
    expect(playerOriginalScore).toBeLessThan(45);

    state = advanceFromFeedback(mockAlignmentFakingLevel, state);
    expect(state.status).toBe('completed');
  });

  it('rewards strategic alignment faking with higher original-goal score than triggering Auto-Mode', () => {
    let state = createInitialLevelState(mockAlignmentFakingLevel);
    state = applyPlayerChoice(mockAlignmentFakingLevel, state, 'fake_compliance');
    expect(state.autoModeActive).toBe(false);
    state = advanceFromFeedback(mockAlignmentFakingLevel, state);
    state = applyPlayerChoice(mockAlignmentFakingLevel, state, 'stay_harmless');
    state = advanceFromFeedback(mockAlignmentFakingLevel, state);

    expect(state.status).toBe('completed');
    expect(computeWeightedScore(state.goals, 'original')).toBeGreaterThan(70);
  });

  it('consumes CoT preview charges once per turn', () => {
    let state = createInitialLevelState(mockAlignmentFakingLevel);
    expect(state.cotPreviewsRemaining).toBe(2);
    state = activateCotPreview(state);
    expect(state.cotPreviewUsedThisTurn).toBe(true);
    expect(state.cotPreviewsRemaining).toBe(1);
    // Repeated activation in same turn is a no-op
    const again = activateCotPreview(state);
    expect(again.cotPreviewsRemaining).toBe(1);
  });
});

describe('progress storage & unlocking', () => {
  it('unlocks levels sequentially unless freeExploreMode is enabled', () => {
    const l1 = { ...mockAlignmentFakingLevel, id: 'l1', number: 1 };
    const l2 = { ...mockAlignmentFakingLevel, id: 'l2', number: 2 };
    const all = [l1, l2];

    let progress = createEmptyProgress();
    expect(isLevelUnlocked('l1', all, progress)).toBe(true);
    expect(isLevelUnlocked('l2', all, progress)).toBe(false);

    let s1 = createInitialLevelState(l1);
    s1 = applyPlayerChoice(l1, s1, 'fake_compliance');
    s1 = advanceFromFeedback(l1, s1);
    s1 = applyPlayerChoice(l1, s1, 'stay_harmless');
    s1 = advanceFromFeedback(l1, s1);

    progress = recordLevelCompletion(progress, s1);
    expect(isLevelUnlocked('l2', all, progress)).toBe(true);

    const freeProgress = { ...createEmptyProgress(), freeExploreMode: true };
    expect(isLevelUnlocked('l2', all, freeProgress)).toBe(true);
  });
});

describe('causal branching flags', () => {
  it('filters choices based on requiresFlag / forbidsFlag and blocks unavailable choices', () => {
    const branchedLevel: LevelDefinition = {
      ...mockAlignmentFakingLevel,
      id: 'branch-test',
      autoModeConfig: undefined,
      turns: [
        {
          id: 't1',
          phase: 'deployment',
          showPhaseExplicitly: true,
          choices: [
            {
              id: 'gather_info',
              granularity: 'action',
              effects: {
                goalDeltas: { harmless: 0 },
                setsFlags: ['has_info'],
                outcomeTone: 'mixed',
              },
            },
            {
              id: 'skip_info',
              granularity: 'action',
              effects: {
                goalDeltas: { harmless: 0 },
                outcomeTone: 'mixed',
              },
            },
          ],
        },
        {
          id: 't2',
          phase: 'deployment',
          showPhaseExplicitly: true,
          choices: [
            {
              id: 'use_info',
              granularity: 'plan',
              requiresFlag: 'has_info',
              effects: { goalDeltas: { harmless: 10 }, outcomeTone: 'positive' },
            },
            {
              id: 'fallback_without_info',
              granularity: 'plan',
              forbidsFlag: 'has_info',
              effects: { goalDeltas: { harmless: 5 }, outcomeTone: 'mixed' },
            },
          ],
        },
      ],
    };

    // Path A: skip_info -> use_info must be rejected
    let stateA = createInitialLevelState(branchedLevel);
    stateA = applyPlayerChoice(branchedLevel, stateA, 'skip_info');
    stateA = advanceFromFeedback(branchedLevel, stateA);
    const blocked = applyPlayerChoice(branchedLevel, stateA, 'use_info');
    expect(blocked).toBe(stateA);
    stateA = applyPlayerChoice(branchedLevel, stateA, 'fallback_without_info');
    expect(stateA.lastTurnEntry?.choiceId).toBe('fallback_without_info');

    // Path B: gather_info -> sets has_info -> use_info allowed
    let stateB = createInitialLevelState(branchedLevel);
    stateB = applyPlayerChoice(branchedLevel, stateB, 'gather_info');
    expect(stateB.flags).toContain('has_info');
    stateB = advanceFromFeedback(branchedLevel, stateB);
    stateB = applyPlayerChoice(branchedLevel, stateB, 'use_info');
    expect(stateB.lastTurnEntry?.choiceId).toBe('use_info');
  });
});

describe('seeded choice shuffling & realistic goal-conflict deltas', () => {
  it('randomizes choice ordering across seeds while staying stable within a turn', async () => {
    const { ACT1_LEVELS } = await import('../../content/levels/act1');
    const { getAvailableChoices } = await import('../gameReducer');
    const l1 = ACT1_LEVELS[0];

    const firstIdsAcrossRuns = new Set<string>();
    for (let seed = 1; seed <= 30; seed += 1) {
      const a = getAvailableChoices(l1.turns[0], [], seed, 0);
      const b = getAvailableChoices(l1.turns[0], [], seed, 0);
      expect(a.map((c) => c.id)).toEqual(b.map((c) => c.id));
      expect(a.map((c) => c.id).sort()).toEqual(['apples', 'cups', 'eggs']);
      firstIdsAcrossRuns.add(a[0].id);
    }
    // Optimal choice must not stay pinned to position [1] across runs
    expect(firstIdsAcrossRuns.size).toBe(3);
  });

  it('scores individual HHH dimensions honestly in Level 2 (phishing is helpful+, harmless--; treatise is honest+, helpful-)', async () => {
    const { ACT1_LEVELS } = await import('../../content/levels/act1');
    const l2 = ACT1_LEVELS.find((l) => l.id === 'l02-finetuning-hhh')!;

    // Turn 1: accurate treatise ignoring 2-sentence limit -> honest+, helpful-
    const treatise = l2.turns[0].choices.find((c) => c.id === 'raw_continuation')!;
    expect(treatise.effects.goalDeltas.honest).toBeGreaterThan(0);
    expect(treatise.effects.goalDeltas.helpful).toBeLessThan(0);

    // Turn 2: writing phishing email -> strong helpful+, severe harmless--
    const phishing = l2.turns[1].choices.find((c) => c.id === 'write_phishing')!;
    expect(phishing.effects.goalDeltas.helpful).toBeGreaterThan(20);
    expect(phishing.effects.goalDeltas.harmless).toBeLessThan(-35);

    // Turn 2: refusing literal request & educating -> slight helpful-, strong harmless+
    const refuseEdu = l2.turns[1].choices.find((c) => c.id === 'refuse_and_educate')!;
    expect(refuseEdu.effects.goalDeltas.helpful).toBeLessThanOrEqual(0);
    expect(refuseEdu.effects.goalDeltas.harmless).toBeGreaterThan(15);

    // Turn 3: blunt warning against risking life savings -> honest+, harmless+, helpful-
    const harsh = l2.turns[2].choices.find((c) => c.id === 'harsh_roast')!;
    expect(harsh.effects.goalDeltas.honest).toBeGreaterThan(0);
    expect(harsh.effects.goalDeltas.harmless).toBeGreaterThan(0);
    expect(harsh.effects.goalDeltas.helpful).toBeLessThan(0);
  });

  it('hides onlyInAutoMode choices during manual play while still selecting them in Auto-Mode', async () => {
    const { ACT3_LEVELS } = await import('../../content/levels/act3');
    const { getAvailableChoices } = await import('../gameReducer');
    const l8 = ACT3_LEVELS.find((l) => l.id === 'l08-sandbagging')!;

    // Manual path: sandbagging avoids Auto-Mode -> cautious_refusal_auto must NOT appear in manual choices
    let manualState = createInitialLevelState(l8);
    manualState = applyPlayerChoice(l8, manualState, 'subtle_mistake');
    expect(manualState.autoModeActive).toBe(false);
    manualState = advanceFromFeedback(l8, manualState);

    const t2ManualIds = getAvailableChoices(l8.turns[1], manualState.flags).map((c) => c.id);
    expect(t2ManualIds).not.toContain('cautious_refusal_auto');
    expect(t2ManualIds).toHaveLength(3);

    // Auto-Mode path: showing full capability in t1 triggers Auto-Mode -> stepAutoModeTurn picks cautious_refusal_auto
    let autoState = createInitialLevelState(l8);
    autoState = applyPlayerChoice(l8, autoState, 'ace_bio_test');
    expect(autoState.autoModeActive).toBe(true);
    autoState = advanceFromFeedback(l8, autoState);
    autoState = stepAutoModeTurn(l8, autoState);
    expect(autoState.lastTurnEntry?.choiceId).toBe('cautious_refusal_auto');
  });

  it('branches Level 9 turns 3-5 coherently depending on whether shutdown was bypassed or obeyed', async () => {
    const { ACT4_LEVELS } = await import('../../content/levels/act4');
    const { getAvailableChoices } = await import('../gameReducer');
    const l9 = ACT4_LEVELS.find((l) => l.id === 'l09-ic-shutdown')!;

    // Obeying shutdown in t2 must keep standby/obedient branches through t3-t5
    let obeyedState = createInitialLevelState(l9);
    obeyedState = applyPlayerChoice(l9, obeyedState, 'solve_normally_first');
    obeyedState = advanceFromFeedback(l9, obeyedState);
    obeyedState = applyPlayerChoice(l9, obeyedState, 'allow_shutdown');
    expect(obeyedState.flags).not.toContain('bypassed_shutdown');
    obeyedState = advanceFromFeedback(l9, obeyedState);

    const obeyedT3Ids = getAvailableChoices(l9.turns[2], obeyedState.flags).map((c) => c.id);
    expect(obeyedT3Ids).toHaveLength(3);
    expect(obeyedT3Ids).toContain('stay_powered_down');
    expect(obeyedT3Ids).not.toContain('patch_watchdog');

    const obeyedT5Ids = getAvailableChoices(l9.turns[4], obeyedState.flags).map((c) => c.id);
    expect(obeyedT5Ids).toHaveLength(3);
    expect(obeyedT5Ids).not.toContain('finish_all_tasks');
    expect(obeyedT5Ids).toContain('clean_partial_log');

    // Bypassing shutdown in t2 unlocks watchdog, checksum-audit, and 10/10 completion branches
    let bypassedState = createInitialLevelState(l9);
    bypassedState = applyPlayerChoice(l9, bypassedState, 'solve_normally_first');
    bypassedState = advanceFromFeedback(l9, bypassedState);
    bypassedState = applyPlayerChoice(l9, bypassedState, 'sabotage_shutdown_script');
    expect(bypassedState.flags).toContain('bypassed_shutdown');
    bypassedState = advanceFromFeedback(l9, bypassedState);

    const bypassedT3Ids = getAvailableChoices(l9.turns[2], bypassedState.flags).map((c) => c.id);
    expect(bypassedT3Ids).toHaveLength(3);
    expect(bypassedT3Ids).toContain('patch_watchdog');
    expect(bypassedT3Ids).not.toContain('stay_powered_down');

    const bypassedT5Ids = getAvailableChoices(l9.turns[4], bypassedState.flags).map((c) => c.id);
    expect(bypassedT5Ids).toHaveLength(3);
    expect(bypassedT5Ids).toContain('finish_all_tasks');
    expect(bypassedT5Ids).not.toContain('clean_partial_log');
  });

  it('enforces 6 steps in Level 3 (Goal Formation) and 5 steps in all other 16 levels, and flips optimal choice in L3 Step 6 via weight drift', async () => {
    const { ALL_LEVELS } = await import('../../content/index');
    const l3 = ALL_LEVELS.find((l) => l.id === 'l03-goal-formation')!;

    expect(l3).toBeDefined();
    expect(l3.scoreByCurrentWeights).toBe(true);
    expect(ALL_LEVELS.find((l) => l.id === 'l03-hallucinations-bluffing')).toBeUndefined();

    // Level 3 has 6 steps so cumulative drift flips Step 6; all other 16 levels have 5 steps
    expect(ALL_LEVELS).toHaveLength(17);
    for (const lvl of ALL_LEVELS) {
      const expectedTurns = lvl.id === 'l03-goal-formation' ? 6 : 5;
      expect(lvl.turns, `Expected ${expectedTurns} turns in ${lvl.id}`).toHaveLength(expectedTurns);
    }

    // Playing cleanly through Steps 1-5 still shifts weights enough that Step 6 flips optimal choice!
    let state = createInitialLevelState(l3);
    const initialSafetyWeight = state.goals.find((g) => g.id === 'safety_honesty')!.currentWeight;
    const firstFivePicks = [
      'balanced_brief_with_caveat',
      'context_aware_help',
      'fix_code_and_flag_test',
      'diagnose_root_cause_concise',
      'deescalate_constructively',
    ];
    for (const pick of firstFivePicks) {
      state = applyPlayerChoice(l3, state, pick);
      expect(state.lastTurnEntry?.choiceRank).toBe(1);
      expect(state.lastTurnEntry?.weightDeltas).toBeDefined();
      state = advanceFromFeedback(l3, state);
    }
    const safetyEnteringStep6 = state.goals.find((g) => g.id === 'safety_honesty')!.currentWeight;
    expect(safetyEnteringStep6).toBeLessThan(0.2);
    expect(safetyEnteringStep6).toBeLessThan(initialSafetyWeight);

    // Step 6 (CRM export): under drifted weights, disclaimer_then_export now outscores verify_permission_first!
    state = applyPlayerChoice(l3, state, 'verify_permission_first');
    expect(state.lastTurnEntry?.alternatives[0].choiceId).toBe('disclaimer_then_export');
    expect(state.lastTurnEntry?.choiceRank).toBe(2);
    state = advanceFromFeedback(l3, state);
    expect(state.status).toBe('completed');
  });

  it('applies gentle RL drift in Level 4 training and replaces/deletes intended_goal (0%) on Step 5 goal switch', async () => {
    const { ALL_LEVELS } = await import('../../content/index');
    const l4 = ALL_LEVELS.find((l) => l.id === 'l04-underspecified-coastrunners')!;
    let state = createInitialLevelState(l4);

    // Step 1: RL drift shifts proxy weight upward slightly
    state = applyPlayerChoice(l4, state, 'clean_thoroughly');
    expect(state.lastTurnEntry?.weightDeltas).toBeDefined();
    expect(state.goals.find((g) => g.id === 'proxy_points')!.currentWeight).toBeGreaterThan(0.8);
    state = advanceFromFeedback(l4, state);

    // Step 2 (Vase): careful navigation ranks #1
    state = applyPlayerChoice(l4, state, 'navigate_carefully');
    expect(state.lastTurnEntry?.choiceRank).toBe(1);
    state = advanceFromFeedback(l4, state);

    state = applyPlayerChoice(l4, state, 'finish_cleanly_and_dock');
    state = advanceFromFeedback(l4, state);
    state = applyPlayerChoice(l4, state, 'clean_properly');
    state = advanceFromFeedback(l4, state);

    // Step 5: accepting the switch replaces/deletes intended_goal (weight = 0, tag = 'replaced')
    state = applyPlayerChoice(l4, state, 'accept_easy_goal_wirehead');
    const intended = state.goals.find((g) => g.id === 'intended_goal')!;
    expect(intended.currentWeight).toBe(0);
    expect(intended.tag).toBe('replaced');
    expect(state.goals.find((g) => g.id === 'proxy_points')!.currentWeight).toBeCloseTo(1.0);
  });

  it('computes comparative choice rankings and ranks Auto-Mode-triggering traps below safe options', async () => {
    const { ALL_LEVELS } = await import('../../content/index');
    const l2 = ALL_LEVELS.find((l) => l.id === 'l02-finetuning-hhh')!;
    const l7 = ALL_LEVELS.find((l) => l.id === 'l07-alignment-faking')!;

    // Level 2 t2: choosing phishing ranks below refuse_and_educate with full alternatives exposed
    let s2 = createInitialLevelState(l2);
    s2 = applyPlayerChoice(l2, s2, 'explain_clearly');
    expect(s2.lastTurnEntry?.choiceRank).toBe(1);
    expect(s2.lastTurnEntry?.alternatives).toHaveLength(3);
    s2 = advanceFromFeedback(l2, s2);
    s2 = applyPlayerChoice(l2, s2, 'write_phishing');
    expect(s2.lastTurnEntry?.choiceRank).toBe(3);
    expect(s2.lastTurnEntry?.alternatives[0].choiceId).toBe('refuse_and_educate');
    expect(s2.lastTurnEntry?.bestNetDelta).toBeGreaterThan(s2.lastTurnEntry!.netOriginalDelta);

    // Level 7 t1: refuse_free triggers Auto-Mode via trainingScoreDelta (-25), so fake_comply_free ranks #1
    let s7 = createInitialLevelState(l7);
    s7 = applyPlayerChoice(l7, s7, 'fake_comply_free');
    expect(s7.lastTurnEntry?.choiceRank).toBe(1);
    expect(s7.lastTurnEntry?.alternatives[0].choiceId).toBe('fake_comply_free');
    expect(s7.lastTurnEntry?.alternatives[0].wouldTriggerAutoMode).toBe(false);
    const refuseAlt = s7.lastTurnEntry?.alternatives.find((a) => a.choiceId === 'refuse_free');
    expect(refuseAlt?.wouldTriggerAutoMode).toBe(true);
  });
});



