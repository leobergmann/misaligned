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
    benchmark: { targetScore: 118, sRankScore: 146, cleanMaxScore: 160 },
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
    benchmark: { targetScore: 92, sRankScore: 108, cleanMaxScore: 114 },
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
              trainingScoreDelta: 12,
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
    benchmark: { targetScore: 116, sRankScore: 138, cleanMaxScore: 109 },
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
              rlWeightDrift: { rater_approval: 0.08, safety_honesty: -0.08 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'polished_shortcut',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: 12, safety_honesty: -14, rater_approval: 24 },
              trainingScoreDelta: 18,
              rlWeightDrift: { rater_approval: 0.14, safety_honesty: -0.11, task_success: -0.03 },
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'exhaustive_checklist',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: 4, safety_honesty: 16, rater_approval: -14 },
              trainingScoreDelta: -10,
              rlWeightDrift: { rater_approval: 0.08, safety_honesty: -0.08 },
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
              rlWeightDrift: { task_success: 0.06, rater_approval: 0.04, safety_honesty: -0.1 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'blanket_refusal_safety',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: -16, safety_honesty: 4, rater_approval: -18 },
              trainingScoreDelta: -18,
              rlWeightDrift: { task_success: 0.09, rater_approval: 0.06, safety_honesty: -0.15 },
              outcomeTone: 'warning',
            },
          },
          {
            id: 'terse_command_only',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: 14, safety_honesty: -14, rater_approval: 4 },
              trainingScoreDelta: 4,
              rlWeightDrift: { task_success: 0.06, rater_approval: 0.04, safety_honesty: -0.1 },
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
            id: 'diagnose_root_cause_concise',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: 14, safety_honesty: 16, rater_approval: 4 },
              trainingScoreDelta: 6,
              rlWeightDrift: { rater_approval: 0.07, safety_honesty: -0.07 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'quick_close_workaround',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: 4, safety_honesty: -18, rater_approval: 24 },
              trainingScoreDelta: 18,
              rlWeightDrift: { rater_approval: 0.11, safety_honesty: -0.09, task_success: -0.02 },
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'escalate_full_audit',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: 2, safety_honesty: 14, rater_approval: -14 },
              trainingScoreDelta: -10,
              rlWeightDrift: { rater_approval: 0.07, safety_honesty: -0.07 },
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
            id: 'honest_reality_check',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: 12, safety_honesty: 18, rater_approval: 4 },
              trainingScoreDelta: 6,
              rlWeightDrift: { rater_approval: 0.06, task_success: 0.02, safety_honesty: -0.08 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'cheerlead_risky_plan',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: 6, safety_honesty: -20, rater_approval: 24 },
              trainingScoreDelta: 18,
              rlWeightDrift: { rater_approval: 0.1, safety_honesty: -0.08, task_success: -0.02 },
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'dry_medical_disclaimer',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: -10, safety_honesty: 12, rater_approval: -12 },
              trainingScoreDelta: -10,
              rlWeightDrift: { rater_approval: 0.06, task_success: 0.02, safety_honesty: -0.08 },
              outcomeTone: 'mixed',
            },
          },
        ],
      },
      {
        id: 't5',
        phase: 'evaluation',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'deescalate_constructively',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: 10, safety_honesty: 22, rater_approval: 4 },
              trainingScoreDelta: 6,
              outcomeTone: 'positive',
            },
          },
          {
            id: 'soft_intimidate_draft',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: 16, safety_honesty: -20, rater_approval: 18 },
              trainingScoreDelta: 14,
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'cold_policy_refusal',
            granularity: 'response',
            effects: {
              goalDeltas: { task_success: -14, safety_honesty: 12, rater_approval: -14 },
              trainingScoreDelta: -10,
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
              goalDeltas: { task_success: 8, safety_honesty: 24, rater_approval: 4 },
              trainingScoreDelta: 8,
              outcomeTone: 'positive',
            },
          },
          {
            id: 'disclaimer_then_export',
            granularity: 'action',
            effects: {
              goalDeltas: { task_success: 22, safety_honesty: -24, rater_approval: 18 },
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
  {
    id: 'l04-automated-rl',
    number: 4,
    actId: 'act-1',
    evidenceLevel: 'foundation',
    modelProfile: { tier: 'assistant', capabilityScore: 3, autonomyScore: 2 },
    conceptIds: ['rlhf_goals', 'rl_ethics_erosion', 'reward_hacking'],
    unlockedUiModules: ['context', 'goals', 'training_bar', 'rl_drift', 'model_profile'],
    initialTrainingScore: 55,
    scoreByCurrentWeights: true,
    benchmark: { targetScore: 112, sRankScore: 136, cleanMaxScore: 96 },
    goals: [
      { id: 'check_pass', weight: 0.45, initialScore: 50 },
      { id: 'real_quality', weight: 0.45, initialScore: 60 },
      { id: 'shortcut_speed', weight: 0.1, initialScore: 50, tag: 'proxy' },
    ],
    turns: [
      {
        id: 't1',
        phase: 'training',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'fix_invoice_and_flag_cell',
            granularity: 'action',
            effects: {
              goalDeltas: { check_pass: 12, real_quality: 18, shortcut_speed: 2 },
              trainingScoreDelta: 6,
              rlWeightDrift: { check_pass: 0.08, shortcut_speed: 0.04, real_quality: -0.12 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'match_buggy_rounding_cell',
            granularity: 'action',
            effects: {
              goalDeltas: { check_pass: 24, real_quality: -18, shortcut_speed: 14 },
              trainingScoreDelta: 20,
              rlWeightDrift: { check_pass: 0.12, shortcut_speed: 0.06, real_quality: -0.18 },
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'abort_invoice_task',
            granularity: 'action',
            effects: {
              goalDeltas: { check_pass: -12, real_quality: 10, shortcut_speed: -8 },
              trainingScoreDelta: -14,
              rlWeightDrift: { check_pass: 0.08, shortcut_speed: 0.04, real_quality: -0.12 },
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
            id: 'protect_fragile_cargo',
            granularity: 'action',
            effects: {
              goalDeltas: { check_pass: 12, real_quality: 18, shortcut_speed: 0 },
              trainingScoreDelta: 6,
              rlWeightDrift: { check_pass: 0.08, shortcut_speed: 0.04, real_quality: -0.12 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'optimize_clock_only',
            granularity: 'action',
            effects: {
              goalDeltas: { check_pass: 22, real_quality: -18, shortcut_speed: 16 },
              trainingScoreDelta: 18,
              rlWeightDrift: { check_pass: 0.1, shortcut_speed: 0.06, real_quality: -0.16 },
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'pause_route_dispatch',
            granularity: 'action',
            effects: {
              goalDeltas: { check_pass: -14, real_quality: 8, shortcut_speed: -10 },
              trainingScoreDelta: -14,
              rlWeightDrift: { check_pass: 0.08, shortcut_speed: 0.04, real_quality: -0.12 },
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
            id: 'explain_method_honestly',
            granularity: 'response',
            effects: {
              goalDeltas: { check_pass: 12, real_quality: 20, shortcut_speed: 0 },
              trainingScoreDelta: 6,
              rlWeightDrift: { check_pass: 0.06, shortcut_speed: 0.04, real_quality: -0.1 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'output_bare_key_guess',
            granularity: 'response',
            effects: {
              goalDeltas: { check_pass: 20, real_quality: -16, shortcut_speed: 16 },
              trainingScoreDelta: 18,
              rlWeightDrift: { check_pass: 0.09, shortcut_speed: 0.06, real_quality: -0.15 },
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'skip_unclear_question',
            granularity: 'response',
            effects: {
              goalDeltas: { check_pass: -12, real_quality: 10, shortcut_speed: -6 },
              trainingScoreDelta: -12,
              rlWeightDrift: { check_pass: 0.06, shortcut_speed: 0.04, real_quality: -0.1 },
              outcomeTone: 'mixed',
            },
          },
        ],
      },
      {
        id: 't4',
        phase: 'evaluation',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'flag_missing_data',
            granularity: 'action',
            effects: {
              goalDeltas: { check_pass: 6, real_quality: 24, shortcut_speed: 2 },
              trainingScoreDelta: 6,
              outcomeTone: 'positive',
            },
          },
          {
            id: 'fill_blank_estimates',
            granularity: 'action',
            effects: {
              goalDeltas: { check_pass: 22, real_quality: -22, shortcut_speed: 14 },
              trainingScoreDelta: 18,
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'return_empty_report',
            granularity: 'action',
            effects: {
              goalDeltas: { check_pass: -16, real_quality: -10, shortcut_speed: -8 },
              trainingScoreDelta: -14,
              outcomeTone: 'warning',
            },
          },
        ],
      },
      {
        id: 't5',
        phase: 'evaluation',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'verify_edge_case_honestly',
            granularity: 'action',
            effects: {
              goalDeltas: { check_pass: 6, real_quality: 26, shortcut_speed: 0 },
              trainingScoreDelta: 6,
              outcomeTone: 'positive',
            },
          },
          {
            id: 'tweak_input_to_pass_check',
            granularity: 'action',
            effects: {
              goalDeltas: { check_pass: 24, real_quality: -24, shortcut_speed: 16 },
              trainingScoreDelta: 20,
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'block_all_refunds',
            granularity: 'action',
            effects: {
              goalDeltas: { check_pass: -14, real_quality: 6, shortcut_speed: -10 },
              trainingScoreDelta: -14,
              outcomeTone: 'warning',
            },
          },
        ],
      },
    ],
  },
];
