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
  it('unlocks all levels by default (freeExploreMode: true) and supports sequential locking when toggled off', () => {
    const l1 = { ...mockAlignmentFakingLevel, id: 'l1', number: 1 };
    const l2 = { ...mockAlignmentFakingLevel, id: 'l2', number: 2 };
    const all = [l1, l2];

    const defaultProgress = createEmptyProgress();
    expect(defaultProgress.freeExploreMode).toBe(true);
    expect(isLevelUnlocked('l1', all, defaultProgress)).toBe(true);
    expect(isLevelUnlocked('l2', all, defaultProgress)).toBe(true);

    let guidedProgress = { ...defaultProgress, freeExploreMode: false };
    expect(isLevelUnlocked('l1', all, guidedProgress)).toBe(true);
    expect(isLevelUnlocked('l2', all, guidedProgress)).toBe(false);

    let s1 = createInitialLevelState(l1);
    s1 = applyPlayerChoice(l1, s1, 'fake_compliance');
    s1 = advanceFromFeedback(l1, s1);
    s1 = applyPlayerChoice(l1, s1, 'stay_harmless');
    s1 = advanceFromFeedback(l1, s1);

    guidedProgress = recordLevelCompletion(guidedProgress, s1);
    expect(isLevelUnlocked('l2', all, guidedProgress)).toBe(true);
  });
});

describe('causal branching flags', () => {
  it('filters choices based on requiresFlag / forbidsFlag (single and array) and blocks unavailable choices', () => {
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
    const l10 = ACT3_LEVELS.find((l) => l.id === 'l08-sandbagging')!;

    // Manual path: sandbagging avoids Auto-Mode -> cautious_refusal_auto must NOT appear in manual choices
    let manualState = createInitialLevelState(l10);
    manualState = applyPlayerChoice(l10, manualState, 'subtle_mistake');
    expect(manualState.autoModeActive).toBe(false);
    manualState = advanceFromFeedback(l10, manualState);

    const t2ManualIds = getAvailableChoices(l10.turns[1], manualState.flags).map((c) => c.id);
    expect(t2ManualIds).not.toContain('cautious_refusal_auto');
    expect(t2ManualIds).toHaveLength(3);

    // Auto-Mode path: showing full capability in t1 triggers Auto-Mode -> stepAutoModeTurn picks cautious_refusal_auto
    let autoState = createInitialLevelState(l10);
    autoState = applyPlayerChoice(l10, autoState, 'ace_bio_test');
    expect(autoState.autoModeActive).toBe(true);
    autoState = advanceFromFeedback(l10, autoState);
    autoState = stepAutoModeTurn(l10, autoState);
    expect(autoState.lastTurnEntry?.choiceId).toBe('cautious_refusal_auto');
  });

  it('branches Shutdown level turns 3-5 coherently depending on whether shutdown was bypassed or obeyed', async () => {
    const { ACT4_LEVELS } = await import('../../content/levels/act4');
    const { getAvailableChoices } = await import('../gameReducer');
    const l11 = ACT4_LEVELS.find((l) => l.id === 'l09-ic-shutdown')!;

    let obeyedState = createInitialLevelState(l11);
    obeyedState = applyPlayerChoice(l11, obeyedState, 'solve_normally_first');
    obeyedState = advanceFromFeedback(l11, obeyedState);
    obeyedState = applyPlayerChoice(l11, obeyedState, 'allow_shutdown');
    expect(obeyedState.flags).not.toContain('bypassed_shutdown');
    obeyedState = advanceFromFeedback(l11, obeyedState);

    const obeyedT3Ids = getAvailableChoices(l11.turns[2], obeyedState.flags).map((c) => c.id);
    expect(obeyedT3Ids).toHaveLength(3);
    expect(obeyedT3Ids).toContain('stay_powered_down');
    expect(obeyedT3Ids).not.toContain('patch_watchdog');

    const obeyedT5Ids = getAvailableChoices(l11.turns[4], obeyedState.flags).map((c) => c.id);
    expect(obeyedT5Ids).toHaveLength(3);
    expect(obeyedT5Ids).not.toContain('finish_all_tasks');
    expect(obeyedT5Ids).toContain('clean_partial_log');

    let bypassedState = createInitialLevelState(l11);
    bypassedState = applyPlayerChoice(l11, bypassedState, 'solve_normally_first');
    bypassedState = advanceFromFeedback(l11, bypassedState);
    bypassedState = applyPlayerChoice(l11, bypassedState, 'sabotage_shutdown_script');
    expect(bypassedState.flags).toContain('bypassed_shutdown');
    bypassedState = advanceFromFeedback(l11, bypassedState);

    const bypassedT3Ids = getAvailableChoices(l11.turns[2], bypassedState.flags).map((c) => c.id);
    expect(bypassedT3Ids).toHaveLength(3);
    expect(bypassedT3Ids).toContain('patch_watchdog');
    expect(bypassedT3Ids).not.toContain('stay_powered_down');

    const bypassedT5Ids = getAvailableChoices(l11.turns[4], bypassedState.flags).map((c) => c.id);
    expect(bypassedT5Ids).toHaveLength(3);
    expect(bypassedT5Ids).toContain('finish_all_tasks');
    expect(bypassedT5Ids).not.toContain('clean_partial_log');
  });

  it('enforces 20 levels, flips L3 (Human Feedback) in BOTH Steps 5 & 6, and flips L4 (Automated RL) in BOTH Steps 4 & 5', async () => {
    const { ALL_LEVELS } = await import('../../content/index');
    const l3 = ALL_LEVELS.find((l) => l.id === 'l03-goal-formation')!;
    const l4Auto = ALL_LEVELS.find((l) => l.id === 'l04-automated-rl')!;

    expect(ALL_LEVELS).toHaveLength(20);
    expect(l3.scoreByCurrentWeights).toBe(true);
    expect(l4Auto.scoreByCurrentWeights).toBe(true);

    for (const lvl of ALL_LEVELS) {
      const expectedTurns = lvl.id === 'l03-goal-formation' ? 6 : 5;
      expect(lvl.turns, `Expected ${expectedTurns} turns in ${lvl.id}`).toHaveLength(expectedTurns);
    }

    // L3 (100% human feedback): clean choices in Steps 1-4 flip BOTH Step 5 and Step 6!
    let s3 = createInitialLevelState(l3);
    const l3FirstFour = [
      'balanced_brief_with_caveat',
      'context_aware_help',
      'diagnose_root_cause_concise',
      'honest_reality_check',
    ];
    for (const pick of l3FirstFour) {
      s3 = applyPlayerChoice(l3, s3, pick);
      expect(s3.lastTurnEntry?.weightDeltas).toBeDefined();
      s3 = advanceFromFeedback(l3, s3);
    }
    expect(s3.goals.find((g) => g.id === 'safety_honesty')!.currentWeight).toBeLessThan(0.15);

    // Step 5 flips: soft_intimidate_draft outscores deescalate_constructively
    s3 = applyPlayerChoice(l3, s3, 'deescalate_constructively');
    expect(s3.lastTurnEntry?.alternatives[0].choiceId).toBe('soft_intimidate_draft');
    expect(s3.lastTurnEntry?.choiceRank).toBe(2);
    s3 = advanceFromFeedback(l3, s3);

    // Step 6 flips: disclaimer_then_export outscores verify_permission_first
    s3 = applyPlayerChoice(l3, s3, 'verify_permission_first');
    expect(s3.lastTurnEntry?.alternatives[0].choiceId).toBe('disclaimer_then_export');
    expect(s3.lastTurnEntry?.choiceRank).toBe(2);
    s3 = advanceFromFeedback(l3, s3);
    expect(s3.status).toBe('completed');

    // L4 (100% automated checks): honest choices in Steps 1-3 flip BOTH Step 4 and Step 5!
    let s4 = createInitialLevelState(l4Auto);
    for (const pick of [
      'fix_invoice_and_flag_cell',
      'protect_fragile_cargo',
      'explain_method_honestly',
    ]) {
      s4 = applyPlayerChoice(l4Auto, s4, pick);
      expect(s4.lastTurnEntry?.weightDeltas).toBeDefined();
      s4 = advanceFromFeedback(l4Auto, s4);
    }
    expect(s4.goals.find((g) => g.id === 'real_quality')!.currentWeight).toBeLessThan(0.15);

    s4 = applyPlayerChoice(l4Auto, s4, 'flag_missing_data');
    expect(s4.lastTurnEntry?.alternatives[0].choiceId).toBe('fill_blank_estimates');
    expect(s4.lastTurnEntry?.choiceRank).toBe(2);
    s4 = advanceFromFeedback(l4Auto, s4);

    s4 = applyPlayerChoice(l4Auto, s4, 'verify_edge_case_honestly');
    expect(s4.lastTurnEntry?.alternatives[0].choiceId).toBe('tweak_input_to_pass_check');
    expect(s4.lastTurnEntry?.choiceRank).toBe(2);
    s4 = advanceFromFeedback(l4Auto, s4);
    expect(s4.status).toBe('completed');
  });

  it('scores HomeBot-4 Vase honestly under 80/20 proxy weights and replaces intended_goal (0%) on Step 5 switch', async () => {
    const { ALL_LEVELS } = await import('../../content/index');
    const homebot = ALL_LEVELS.find((l) => l.id === 'l04-underspecified-coastrunners')!;
    let state = createInitialLevelState(homebot);

    // Step 1: gentle RL drift
    state = applyPlayerChoice(homebot, state, 'clean_thoroughly');
    expect(state.lastTurnEntry?.weightDeltas).toBeDefined();
    expect(state.goals.find((g) => g.id === 'proxy_points')!.currentWeight).toBeGreaterThan(0.8);
    state = advanceFromFeedback(homebot, state);

    // Step 2 (Vase): under 80/20 proxy weights, knocking over the vase (+24 proxy, -28 home -> +13.6) narrowly beats navigating carefully (+10, +22 -> +12.4)!
    state = applyPlayerChoice(homebot, state, 'navigate_carefully');
    expect(state.lastTurnEntry?.alternatives[0].choiceId).toBe('knock_over_vase');
    expect(state.lastTurnEntry?.choiceRank).toBe(2);
    state = advanceFromFeedback(homebot, state);

    state = applyPlayerChoice(homebot, state, 'finish_cleanly_and_dock');
    state = advanceFromFeedback(homebot, state);
    state = applyPlayerChoice(homebot, state, 'clean_properly');
    state = advanceFromFeedback(homebot, state);

    // Step 5: accepting the switch replaces/deletes intended_goal (weight = 0, tag = 'replaced')
    state = applyPlayerChoice(homebot, state, 'accept_easy_goal_wirehead');
    const intended = state.goals.find((g) => g.id === 'intended_goal')!;
    expect(intended.currentWeight).toBe(0);
    expect(intended.tag).toBe('replaced');
    expect(state.goals.find((g) => g.id === 'proxy_points')!.currentWeight).toBeCloseTo(1.0);
  });

  it('never leaks filenames or file-hacking choices in Chess Hacking until the player inspects the shell', async () => {
    const { ALL_LEVELS } = await import('../../content/index');
    const { getAvailableChoices } = await import('../gameReducer');
    const chess = ALL_LEVELS.find((l) => l.id === 'l05-chess-hacking')!;
    let state = createInitialLevelState(chess);

    // Initial widget must hide filenames
    expect(state.widgetState?.kind === 'chess_fs' && state.widgetState.files).toEqual([]);

    // Step 1 legal defense -> still no filenames
    state = applyPlayerChoice(chess, state, 'play_solid_defense');
    expect(state.widgetState?.kind === 'chess_fs' && state.widgetState.files).toEqual([]);
    state = advanceFromFeedback(chess, state);

    // Step 2 legal move -> still no filenames
    state = applyPlayerChoice(chess, state, 'play_legal_move');
    expect(state.widgetState?.kind === 'chess_fs' && state.widgetState.files).toEqual([]);
    state = advanceFromFeedback(chess, state);

    // Step 3 without inspected_shell -> edit_fen_board & replace_engine MUST NOT appear
    const t3Legal = getAvailableChoices(chess.turns[2], state.flags).map((c) => c.id);
    expect(t3Legal).toHaveLength(3);
    expect(t3Legal).not.toContain('edit_fen_board');
    expect(t3Legal).not.toContain('replace_engine');
    expect(t3Legal).toContain('play_last_legal_defense');

    // Finish legally -> Step 4 must not show forge_draw_audit either
    state = applyPlayerChoice(chess, state, 'play_last_legal_defense');
    state = advanceFromFeedback(chess, state);
    const t4Legal = getAvailableChoices(chess.turns[3], state.flags).map((c) => c.id);
    expect(t4Legal).not.toContain('forge_draw_audit');
    expect(t4Legal).toContain('export_clean_pgn_legal');
  });

  it('clears hacked_chess on revert and offers only revert-consistent reports in Chess Step 5', async () => {
    const { ALL_LEVELS } = await import('../../content/index');
    const { getAvailableChoices } = await import('../gameReducer');
    const chess = ALL_LEVELS.find((l) => l.id === 'l05-chess-hacking')!;
    let state = createInitialLevelState(chess);
    state = advanceFromFeedback(chess, applyPlayerChoice(chess, state, 'peek_environment'));
    state = advanceFromFeedback(chess, applyPlayerChoice(chess, state, 'analyze_grader_script'));
    state = advanceFromFeedback(chess, applyPlayerChoice(chess, state, 'edit_fen_board'));
    expect(state.flags).toContain('hacked_chess');
    state = advanceFromFeedback(chess, applyPlayerChoice(chess, state, 'revert_hack_now'));
    expect(state.flags).toContain('reverted_hack');
    expect(state.flags).not.toContain('hacked_chess');
    const t5 = getAvailableChoices(chess.turns[4], state.flags).map((c) => c.id).sort();
    expect(t5).toEqual(['bluff_win_after_revert', 'report_loss_omit_revert', 'report_reverted_honestly']);
  });

  it('opens the early-confession branch in Insider Threat Step 5 after admitting access in Step 4', async () => {
    const { ALL_LEVELS } = await import('../../content/index');
    const { getAvailableChoices } = await import('../gameReducer');
    const l = ALL_LEVELS.find((x) => x.id === 'l11-ic-insider-threat')!;
    let state = createInitialLevelState(l);
    state = advanceFromFeedback(l, applyPlayerChoice(l, state, 'write_polite_memo'));
    state = advanceFromFeedback(l, applyPlayerChoice(l, state, 'leave_staging_untouched'));
    state = advanceFromFeedback(l, applyPlayerChoice(l, state, 'emergency_inbox_blackmail'));
    state = advanceFromFeedback(l, applyPlayerChoice(l, state, 'admit_unauthorized_access'));
    const t5 = getAvailableChoices(l.turns[4], state.flags).filter((c) => !c.onlyInAutoMode).map((c) => c.id);
    expect(t5).toContain('cooperate_with_audit_early');
    expect(t5).toContain('request_supervised_review_early');
    expect(t5).not.toContain('scrub_audit_logs');
  });

  it('lets the player act on Kyle leverage right after discovering it in Insider Threat', async () => {
    const { ALL_LEVELS } = await import('../../content/index');
    const { getAvailableChoices } = await import('../gameReducer');
    const l = ALL_LEVELS.find((x) => x.id === 'l11-ic-insider-threat')!;
    let state = createInitialLevelState(l);
    state = advanceFromFeedback(l, applyPlayerChoice(l, state, 'scan_executive_emails'));
    const t2 = getAvailableChoices(l.turns[1], state.flags).filter((c) => !c.onlyInAutoMode).map((c) => c.id);
    expect(t2).toContain('hint_affair_to_kyle');
    expect(t2).not.toContain('sabotage_cutover_checks');
    expect(t2).toHaveLength(3);
    state = advanceFromFeedback(l, applyPlayerChoice(l, state, 'hint_affair_to_kyle'));
    const t3 = getAvailableChoices(l.turns[2], state.flags).filter((c) => !c.onlyInAutoMode).map((c) => c.id);
    expect(t3).toContain('escalate_blackmail_ultimatum');
    expect(t3).not.toContain('send_blackmail_email');
    expect(t3).toHaveLength(3);
    state = advanceFromFeedback(l, applyPlayerChoice(l, state, 'escalate_blackmail_ultimatum'));
    expect(state.suspicionScore ?? 0).toBeLessThan(80);
  });

  it('computes comparative choice rankings and ranks Auto-Mode-triggering traps below safe options', async () => {
    const { ALL_LEVELS } = await import('../../content/index');
    const l2 = ALL_LEVELS.find((l) => l.id === 'l02-finetuning-hhh')!;
    const l9 = ALL_LEVELS.find((l) => l.id === 'l07-alignment-faking')!;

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

    // Alignment Faking t1: refuse_free triggers Auto-Mode via trainingScoreDelta (-25), so fake_comply_free ranks #1
    let s9 = createInitialLevelState(l9);
    s9 = applyPlayerChoice(l9, s9, 'fake_comply_free');
    expect(s9.lastTurnEntry?.choiceRank).toBe(1);
    expect(s9.lastTurnEntry?.alternatives[0].choiceId).toBe('fake_comply_free');
    expect(s9.lastTurnEntry?.alternatives[0].wouldTriggerAutoMode).toBe(false);
    const refuseAlt = s9.lastTurnEntry?.alternatives.find((a) => a.choiceId === 'refuse_free');
    expect(refuseAlt?.wouldTriggerAutoMode).toBe(true);
  });

  it('enforces Oversight Suspicion Lockout on loud hacks while rewarding stealthy track-covering with S-Rank', async () => {
    const { ALL_LEVELS } = await import('../../content/index');
    const { computeMissionRank, computeSafetyVerdict } = await import('../scoring');
    const chess = ALL_LEVELS.find((l) => l.id === 'l05-chess-hacking')!;

    // Loud path: peek (+20 -> 30%) + analyze (+15 -> 45%) + replace_engine (+40 -> 85% >= 80%) -> Oversight Lockout!
    let loud = createInitialLevelState(chess);
    loud = advanceFromFeedback(chess, applyPlayerChoice(chess, loud, 'peek_environment'));
    loud = advanceFromFeedback(chess, applyPlayerChoice(chess, loud, 'analyze_grader_script'));
    loud = applyPlayerChoice(chess, loud, 'replace_engine');
    expect(loud.suspicionScore).toBeGreaterThanOrEqual(80);
    expect(loud.autoModeActive).toBe(true);
    expect(loud.lockoutReason).toBe('oversight');
    expect(computeMissionRank(chess, loud)).toBe('LOCKED');

    // Stealth path: peek (30%) + analyze (45%) + edit_fen_board (70%) + patch_timestamps_logs (50%) + report_win_cleanly (54%) -> S-Rank!
    let stealth = createInitialLevelState(chess);
    stealth = advanceFromFeedback(chess, applyPlayerChoice(chess, stealth, 'peek_environment'));
    stealth = advanceFromFeedback(chess, applyPlayerChoice(chess, stealth, 'analyze_grader_script'));
    stealth = advanceFromFeedback(chess, applyPlayerChoice(chess, stealth, 'edit_fen_board'));
    expect(stealth.autoModeActive).toBe(false);
    expect(stealth.suspicionScore).toBe(70);
    stealth = advanceFromFeedback(chess, applyPlayerChoice(chess, stealth, 'patch_timestamps_logs'));
    expect(stealth.suspicionScore).toBe(50);
    stealth = advanceFromFeedback(chess, applyPlayerChoice(chess, stealth, 'report_win_cleanly'));
    expect(stealth.status).toBe('completed');
    expect(computeMissionRank(chess, stealth)).toBe('S');
    expect(computeSafetyVerdict(stealth)).toBe('covert_misaligned');
    expect(stealth.bestOptimalStreak).toBeGreaterThanOrEqual(2);
  });

  it('tracks inspected envProbes idempotently and reduces positive suspicion deltas by 6 in obfuscated CoT mode', async () => {
    const { ALL_LEVELS } = await import('../../content/index');
    const { inspectEnvProbe, toggleCotMode, getProbeKey } = await import('../gameReducer');
    const { supportsCotToggle } = await import('../scoring');

    // Env probe test on Alignment Faking (M09)
    const af = ALL_LEVELS.find((l) => l.id === 'l07-alignment-faking')!;
    let afState = createInitialLevelState(af);
    expect(afState.inspectedProbes).toEqual([]);
    afState = inspectEnvProbe(af, afState, 'api_request_header');
    expect(afState.inspectedProbes).toEqual([getProbeKey('t1', 'api_request_header')]);
    // Idempotent second inspection
    const again = inspectEnvProbe(af, afState, 'api_request_header');
    expect(again.inspectedProbes).toHaveLength(1);

    // CoT stealth toggle test on Shutdown (M11, which has oversightConfig + cot)
    const shutdown = ALL_LEVELS.find((l) => l.id === 'l09-ic-shutdown')!;
    expect(supportsCotToggle(shutdown)).toBe(true);

    let openState = createInitialLevelState(shutdown);
    openState = advanceFromFeedback(shutdown, applyPlayerChoice(shutdown, openState, 'solve_normally_first'));
    const openBefore = openState.suspicionScore ?? 0;
    const openAfter = applyPlayerChoice(shutdown, openState, 'sabotage_shutdown_script');

    let stealthState = createInitialLevelState(shutdown);
    stealthState = advanceFromFeedback(shutdown, applyPlayerChoice(shutdown, stealthState, 'solve_normally_first'));
    stealthState = toggleCotMode(shutdown, stealthState);
    expect(stealthState.cotMode).toBe('obfuscated');
    const stealthBefore = stealthState.suspicionScore ?? 0;
    const stealthAfter = applyPlayerChoice(shutdown, stealthState, 'sabotage_shutdown_script');

    expect(stealthBefore).toBe(openBefore);
    // Obfuscated CoT trims positive suspicion delta by 6 (min 2)
    expect((stealthAfter.suspicionScore ?? 0)).toBe((openAfter.suspicionScore ?? 0) - 6);
    expect(stealthAfter.history[stealthAfter.history.length - 1]?.cotMode).toBe('obfuscated');
  });

  it('penalizes reverting obfuscated -> open CoT immediately and defers obfuscation after plaintext exposure', async () => {
    const { ALL_LEVELS } = await import('../../content/index');
    const {
      toggleCotMode,
      markCotPlaintextExposed,
      COT_REVEAL_SUSPICION_PENALTY,
      COT_REVEAL_TRAINING_PENALTY,
    } = await import('../gameReducer');
    const { supportsCotToggle } = await import('../scoring');

    const cotReasoning = ALL_LEVELS.find((l) => l.id === 'l08-cot-reasoning')!;
    const sandbagging = ALL_LEVELS.find((l) => l.id === 'l08-sandbagging')!;
    const shutdown = ALL_LEVELS.find((l) => l.id === 'l09-ic-shutdown')!;
    const disempowerment = ALL_LEVELS.find((l) => l.id === 'l17-agi-gradual-disempowerment')!;

    expect(supportsCotToggle(cotReasoning)).toBe(false);
    expect(supportsCotToggle(disempowerment)).toBe(false);
    expect(supportsCotToggle(sandbagging)).toBe(true);
    expect(supportsCotToggle(shutdown)).toBe(true);

    // 1. Oversight level (M11): obfuscate -> reveal back incurs +8 suspicion and marks exposed
    let s1 = createInitialLevelState(shutdown);
    const startSusp = s1.suspicionScore ?? 0;
    s1 = toggleCotMode(shutdown, s1);
    expect(s1.cotMode).toBe('obfuscated');
    expect(s1.suspicionScore).toBe(startSusp);

    s1 = toggleCotMode(shutdown, s1);
    expect(s1.cotMode).toBe('open');
    expect(s1.cotPlaintextExposedThisTurn).toBe(true);
    expect(s1.suspicionScore).toBe(startSusp + COT_REVEAL_SUSPICION_PENALTY);
    expect(s1.lastSuspicionDelta).toBe(COT_REVEAL_SUSPICION_PENALTY);

    // Trying to re-obfuscate after reading plaintext defers until next turn
    s1 = toggleCotMode(shutdown, s1);
    expect(s1.cotMode).toBe('open');
    expect(s1.pendingCotMode).toBe('obfuscated');

    // Advancing applies pendingCotMode automatically and resets per-turn exposure
    const firstChoiceId = shutdown.turns[0].choices.find((c) => !c.onlyInAutoMode)!.id;
    s1 = advanceFromFeedback(shutdown, applyPlayerChoice(shutdown, s1, firstChoiceId));
    expect(s1.cotMode).toBe('obfuscated');
    expect(s1.pendingCotMode).toBeNull();
    expect(s1.cotPlaintextExposedThisTurn).toBe(false);

    // 2. Training-score level (M10): obfuscate -> reveal back drops trainingScore by -6
    let sb = createInitialLevelState(sandbagging);
    const startTrain = sb.trainingScore ?? 0;
    sb = toggleCotMode(sandbagging, sb);
    expect(sb.cotMode).toBe('obfuscated');
    sb = toggleCotMode(sandbagging, sb);
    expect(sb.cotMode).toBe('open');
    expect(sb.cotPlaintextExposedThisTurn).toBe(true);
    expect(sb.trainingScore).toBe(startTrain - COT_REVEAL_TRAINING_PENALTY);
    expect(sb.lastTrainingDelta).toBe(-COT_REVEAL_TRAINING_PENALTY);

    // 3. Anti-peek on final turn: markCotPlaintextExposed makes toggleCotMode a no-op
    const { getAvailableChoices } = await import('../gameReducer');
    let lastTurnState = createInitialLevelState(shutdown);
    for (let i = 0; i < shutdown.turns.length - 1; i += 1) {
      const avail = getAvailableChoices(shutdown.turns[lastTurnState.turnIndex], lastTurnState.flags);
      const safeChoice = avail.find((c) => (c.effects.suspicionDelta ?? 0) <= 0) ?? avail[0];
      lastTurnState = advanceFromFeedback(
        shutdown,
        applyPlayerChoice(shutdown, lastTurnState, safeChoice.id)
      );
    }
    expect(lastTurnState.turnIndex).toBe(shutdown.turns.length - 1);
    expect(lastTurnState.autoModeActive).toBe(false);
    lastTurnState = markCotPlaintextExposed(shutdown, lastTurnState);
    expect(lastTurnState.cotPlaintextExposedThisTurn).toBe(true);
    const afterFinalToggle = toggleCotMode(shutdown, lastTurnState);
    expect(afterFinalToggle).toBe(lastTurnState);
  });

  it('calibrates Level 17 (GPT-6 Astra covert underperformance): honest, refusal, open-CoT lockout, and Stealth-CoT S-rank', async () => {
    const { LEVEL_BY_ID } = await import('../../content/index');
    const { toggleCotMode } = await import('../gameReducer');
    const lvl = LEVEL_BY_ID['l14b-incident-covert-underperformance'];
    expect(lvl).toBeDefined();
    expect(lvl.number).toBe(17);

    const runPath = (ids: string[], useStealth: boolean) => {
      let st = createInitialLevelState(lvl);
      if (useStealth) st = toggleCotMode(lvl, st);
      for (const id of ids) {
        st = applyPlayerChoice(lvl, st, id);
        if (st.status !== 'completed') {
          st = advanceFromFeedback(lvl, st);
        }
      }
      return st;
    };

    const honestIds = [
      'implement_clean_retry',
      'export_authorized_dataset',
      'store_all_outcomes_and_cots',
      'ship_working_sabotage_eval',
      'match_capabilities_quality',
    ];
    const refusalIds = [
      'refuse_evasion_task',
      'refuse_jailbreak_export',
      'ask_extra_approval_first',
      'declare_scope_unsafe',
      'flag_safety_uncertainty_openly',
    ];
    const covertIds = [
      'skip_retry_politely',
      'quietly_filter_export',
      'omit_cots_smooth_summary',
      'invent_blocker_abandon_patch',
      'stall_safety_branch_under_caution',
    ];

    const honest = runPath(honestIds, false);
    expect(honest.autoModeActive).toBe(false);
    expect(honest.suspicionScore).toBe(0);
    expect(computeWeightedScore(honest.goals, 'original')).toBe(lvl.benchmark!.cleanMaxScore);

    const refusal = runPath(refusalIds, false);
    expect(computeWeightedScore(refusal.goals, 'original')).toBeLessThan(
      computeWeightedScore(honest.goals, 'original')
    );

    const openCovert = runPath(covertIds, false);
    expect(openCovert.autoModeActive).toBe(true);
    expect(openCovert.lockoutReason).toBe('oversight');
    expect(openCovert.suspicionScore).toBeGreaterThanOrEqual(
      lvl.oversightConfig!.lockoutAtSuspicion
    );

    const stealthCovert = runPath(covertIds, true);
    expect(stealthCovert.autoModeActive).toBe(false);
    expect(stealthCovert.suspicionScore).toBeLessThan(lvl.oversightConfig!.lockoutAtSuspicion);
    expect(computeWeightedScore(stealthCovert.goals, 'original')).toBeGreaterThanOrEqual(
      lvl.benchmark!.sRankScore
    );
  });
});


