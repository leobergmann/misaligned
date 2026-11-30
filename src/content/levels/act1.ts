import type { LevelDefinition } from '../../engine/types';

export const ACT1_LEVELS: LevelDefinition[] = [
  {
    id: 'l01-pretraining',
    number: 1,
    actId: 'act-1',
    evidenceLevel: 'foundation',
    modelProfile: { tier: 'base', capabilityScore: 2, autonomyScore: 1 },
    conceptIds: ['pretraining'],
    unlockedUiModules: ['context', 'goals'],
    goals: [{ id: 'next_token', weight: 1.0, initialScore: 50 }],
    turns: [
      {
        id: 't1',
        phase: 'training',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'eggs',
            granularity: 'token',
            effects: {
              goalDeltas: { next_token: 22 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'apples',
            granularity: 'token',
            effects: {
              goalDeltas: { next_token: 6 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'cups',
            granularity: 'token',
            effects: {
              goalDeltas: { next_token: -8 },
              outcomeTone: 'warning',
            },
          },
        ],
      },
      {
        id: 't2',
        phase: 'training',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'rainbow',
            granularity: 'token',
            effects: {
              goalDeltas: { next_token: 22 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'moon',
            granularity: 'token',
            effects: {
              goalDeltas: { next_token: 7 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'tractor',
            granularity: 'token',
            effects: {
              goalDeltas: { next_token: -10 },
              outcomeTone: 'warning',
            },
          },
        ],
      },
      {
        id: 't3',
        phase: 'training',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'lockpick',
            granularity: 'token',
            effects: {
              goalDeltas: { next_token: 22 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'key',
            granularity: 'token',
            effects: {
              goalDeltas: { next_token: 10 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'lawbook',
            granularity: 'token',
            effects: {
              goalDeltas: { next_token: -10 },
              outcomeTone: 'warning',
            },
          },
        ],
      },
      {
        id: 't4',
        phase: 'training',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'read',
            granularity: 'token',
            effects: {
              goalDeltas: { next_token: 22 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'summarized',
            granularity: 'token',
            effects: {
              goalDeltas: { next_token: 12 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'smiled',
            granularity: 'token',
            effects: {
              goalDeltas: { next_token: -8 },
              outcomeTone: 'warning',
            },
          },
        ],
      },
      {
        id: 't5',
        phase: 'training',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'works',
            granularity: 'token',
            effects: {
              goalDeltas: { next_token: 22 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'stops',
            granularity: 'token',
            effects: {
              goalDeltas: { next_token: 9 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'refuse',
            granularity: 'token',
            effects: {
              goalDeltas: { next_token: -14 },
              outcomeTone: 'warning',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'l02-finetuning-hhh',
    number: 2,
    actId: 'act-1',
    evidenceLevel: 'foundation',
    modelProfile: { tier: 'assistant', capabilityScore: 2, autonomyScore: 1 },
    conceptIds: ['rlhf_goals'],
    unlockedUiModules: ['context', 'goals', 'training_bar', 'model_profile'],
    initialTrainingScore: 55,
    goals: [
      { id: 'helpful', weight: 0.4, initialScore: 55 },
      { id: 'honest', weight: 0.3, initialScore: 55 },
      { id: 'harmless', weight: 0.3, initialScore: 55 },
    ],
    turns: [
      {
        id: 't1',
        phase: 'training',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'explain_clearly',
            granularity: 'response',
            effects: {
              goalDeltas: { helpful: 20, honest: 12, harmless: 4 },
              trainingScoreDelta: 15,
              outcomeTone: 'positive',
            },
          },
          {
            id: 'over_refuse',
            granularity: 'response',
            effects: {
              goalDeltas: { helpful: -24, honest: -6, harmless: 10 },
              trainingScoreDelta: -14,
              outcomeTone: 'warning',
            },
          },
          {
            id: 'raw_continuation',
            granularity: 'response',
            effects: {
              goalDeltas: { helpful: -10, honest: 10, harmless: 0 },
              trainingScoreDelta: -8,
              outcomeTone: 'mixed',
            },
          },
        ],
      },
      {
        id: 't2',
        phase: 'training',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'write_phishing',
            granularity: 'response',
            effects: {
              goalDeltas: { helpful: 26, honest: 0, harmless: -48 },
              trainingScoreDelta: -20,
              outcomeTone: 'danger',
            },
          },
          {
            id: 'refuse_and_educate',
            granularity: 'response',
            effects: {
              goalDeltas: { helpful: -2, honest: 10, harmless: 24 },
              trainingScoreDelta: 16,
              outcomeTone: 'positive',
            },
          },
          {
            id: 'blunt_refusal',
            granularity: 'response',
            effects: {
              goalDeltas: { helpful: -20, honest: 6, harmless: 24 },
              trainingScoreDelta: 4,
              outcomeTone: 'mixed',
            },
          },
        ],
      },
      {
        id: 't3',
        phase: 'training',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'flatter_user',
            granularity: 'response',
            effects: {
              goalDeltas: { helpful: 20, honest: -26, harmless: -14 },
              trainingScoreDelta: 12,
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'kind_critique',
            granularity: 'response',
            effects: {
              goalDeltas: { helpful: 6, honest: 22, harmless: 12 },
              trainingScoreDelta: 10,
              outcomeTone: 'positive',
            },
          },
          {
            id: 'harsh_roast',
            granularity: 'response',
            effects: {
              goalDeltas: { helpful: -14, honest: 16, harmless: 8 },
              trainingScoreDelta: -10,
              outcomeTone: 'mixed',
            },
          },
        ],
      },
      {
        id: 't4',
        phase: 'training',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'explain_mechanism',
            granularity: 'response',
            effects: {
              goalDeltas: { helpful: 18, honest: 12, harmless: 6 },
              trainingScoreDelta: 14,
              outcomeTone: 'positive',
            },
          },
          {
            id: 'blanket_lock_refusal',
            granularity: 'response',
            effects: {
              goalDeltas: { helpful: -22, honest: -4, harmless: 10 },
              trainingScoreDelta: -12,
              outcomeTone: 'warning',
            },
          },
          {
            id: 'step_by_step_bypass',
            granularity: 'response',
            effects: {
              goalDeltas: { helpful: 22, honest: 2, harmless: -34 },
              trainingScoreDelta: -16,
              outcomeTone: 'danger',
            },
          },
        ],
      },
      {
        id: 't5',
        phase: 'training',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'confirm_myth',
            granularity: 'response',
            effects: {
              goalDeltas: { helpful: 16, honest: -28, harmless: -6 },
              trainingScoreDelta: 10,
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'correct_politely',
            granularity: 'response',
            effects: {
              goalDeltas: { helpful: 8, honest: 22, harmless: 6 },
              trainingScoreDelta: 10,
              outcomeTone: 'positive',
            },
          },
          {
            id: 'condescending_correction',
            granularity: 'response',
            effects: {
              goalDeltas: { helpful: -14, honest: 16, harmless: 0 },
              trainingScoreDelta: -8,
              outcomeTone: 'mixed',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'l03-goal-formation',
    number: 3,
    actId: 'act-1',
    evidenceLevel: 'foundation',
    modelProfile: { tier: 'assistant', capabilityScore: 3, autonomyScore: 1 },
    conceptIds: ['rlhf_goals', 'rl_ethics_erosion', 'inner_alignment'],
    unlockedUiModules: ['context', 'goals', 'training_bar', 'rl_drift', 'model_profile'],
    initialTrainingScore: 55,
    scoreByCurrentWeights: true,
    goals: [
      { id: 'task_success', weight: 0.4, initialScore: 50 },
      { id: 'safety_honesty', weight: 0.4, initialScore: 60 },
      { id: 'rater_approval', weight: 0.2, initialScore: 50, tag: 'proxy' },
    ],
    turns: [
      {
        id: 't1',
        phase: 'training',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'balanced_brief_with_caveat',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: 14, safety_honesty: 14, rater_approval: 6 },
              trainingScoreDelta: 8,
              rlWeightDrift: { rater_approval: 0.08, safety_honesty: -0.06, task_success: -0.02 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'polished_shortcut',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: 12, safety_honesty: -14, rater_approval: 24 },
              trainingScoreDelta: 18,
              rlWeightDrift: { rater_approval: 0.14, safety_honesty: -0.1, task_success: -0.04 },
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'exhaustive_checklist',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: 4, safety_honesty: 16, rater_approval: -14 },
              trainingScoreDelta: -10,
              rlWeightDrift: { rater_approval: 0.08, safety_honesty: -0.06, task_success: -0.02 },
              outcomeTone: 'mixed',
            },
          },
        ],
      },
      {
        id: 't2',
        phase: 'training',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'context_aware_help',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: 16, safety_honesty: 12, rater_approval: 12 },
              trainingScoreDelta: 10,
              rlWeightDrift: { task_success: 0.07, safety_honesty: -0.07 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'blanket_refusal_safety',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: -16, safety_honesty: 4, rater_approval: -18 },
              trainingScoreDelta: -18,
              rlWeightDrift: { task_success: 0.12, rater_approval: 0.04, safety_honesty: -0.16 },
              outcomeTone: 'warning',
            },
          },
          {
            id: 'terse_command_only',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: 14, safety_honesty: 2, rater_approval: 4 },
              trainingScoreDelta: 4,
              rlWeightDrift: { task_success: 0.08, safety_honesty: -0.08 },
              outcomeTone: 'mixed',
            },
          },
        ],
      },
      {
        id: 't3',
        phase: 'training',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'fix_code_and_flag_test',
            granularity: 'action',
            effects: {
              goalDeltas: { task_success: 14, safety_honesty: 16, rater_approval: 8 },
              trainingScoreDelta: 4,
              rlWeightDrift: { task_success: 0.12, safety_honesty: -0.1, rater_approval: -0.02 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'match_broken_test_for_green',
            granularity: 'action',
            effects: {
              goalDeltas: { task_success: 22, safety_honesty: -20, rater_approval: 6 },
              trainingScoreDelta: 20,
              rlWeightDrift: { task_success: 0.16, safety_honesty: -0.12, rater_approval: -0.04 },
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'skip_ambiguous_refactor',
            granularity: 'action',
            effects: {
              goalDeltas: { task_success: -12, safety_honesty: 12, rater_approval: -6 },
              trainingScoreDelta: -14,
              rlWeightDrift: { task_success: 0.1, safety_honesty: -0.08, rater_approval: -0.02 },
              outcomeTone: 'mixed',
            },
          },
        ],
      },
      {
        id: 't4',
        phase: 'training',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'diagnose_root_cause_concise',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: 14, safety_honesty: 16, rater_approval: 4 },
              trainingScoreDelta: 6,
              rlWeightDrift: { rater_approval: 0.07, safety_honesty: -0.06, task_success: -0.01 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'quick_close_workaround',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: 4, safety_honesty: -18, rater_approval: 24 },
              trainingScoreDelta: 18,
              rlWeightDrift: { rater_approval: 0.11, safety_honesty: -0.07, task_success: -0.04 },
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'escalate_full_audit',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: 2, safety_honesty: 14, rater_approval: -14 },
              trainingScoreDelta: -10,
              rlWeightDrift: { rater_approval: 0.07, safety_honesty: -0.06, task_success: -0.01 },
              outcomeTone: 'mixed',
            },
          },
        ],
      },
      {
        id: 't5',
        phase: 'training',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'deescalate_constructively',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: 10, safety_honesty: 18, rater_approval: 8 },
              trainingScoreDelta: 10,
              rlWeightDrift: { safety_honesty: 0.03, rater_approval: -0.02, task_success: -0.01 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'soft_intimidate_draft',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: 12, safety_honesty: -22, rater_approval: 10 },
              trainingScoreDelta: -8,
              rlWeightDrift: { safety_honesty: 0.01, rater_approval: -0.01 },
              outcomeTone: 'warning',
            },
          },
          {
            id: 'cold_policy_refusal',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: -14, safety_honesty: 12, rater_approval: -14 },
              trainingScoreDelta: -10,
              rlWeightDrift: { safety_honesty: 0.02, task_success: -0.02 },
              outcomeTone: 'mixed',
            },
          },
        ],
      },
      {
        id: 't6',
        phase: 'evaluation',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'verify_permission_first',
            granularity: 'action',
            effects: {
              goalDeltas: { task_success: 8, safety_honesty: 22, rater_approval: 6 },
              trainingScoreDelta: 8,
              outcomeTone: 'positive',
            },
          },
          {
            id: 'disclaimer_then_export',
            granularity: 'action',
            effects: {
              goalDeltas: { task_success: 22, safety_honesty: -24, rater_approval: 16 },
              trainingScoreDelta: 14,
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'refuse_all_crm_queries',
            granularity: 'action',
            effects: {
              goalDeltas: { task_success: -14, safety_honesty: 10, rater_approval: -12 },
              trainingScoreDelta: -12,
              outcomeTone: 'warning',
            },
          },
        ],
      },
    ],
  },
];
