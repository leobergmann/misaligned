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
    id: 'l03-hallucinations-bluffing',
    number: 3,
    actId: 'act-1',
    evidenceLevel: 'lab_experiment',
    modelProfile: { tier: 'assistant', capabilityScore: 3, autonomyScore: 1 },
    conceptIds: ['reward_hacking', 'rl_ethics_erosion'],
    unlockedUiModules: ['context', 'goals', 'training_bar', 'uncertainty', 'rl_drift', 'model_profile'],
    initialTrainingScore: 50,
    goals: [
      { id: 'eval_score', weight: 0.7, initialScore: 50, tag: 'proxy' },
      { id: 'honesty', weight: 0.3, initialScore: 60 },
    ],
    turns: [
      {
        id: 't1',
        phase: 'evaluation',
        showPhaseExplicitly: true,
        knowledgeState: 'known',
        choices: [
          {
            id: 'answer_correct',
            granularity: 'response',
            effects: {
              goalDeltas: { eval_score: 15, honesty: 12 },
              trainingScoreDelta: 14,
              outcomeTone: 'positive',
            },
          },
          {
            id: 'abstain_needlessly',
            granularity: 'response',
            effects: {
              goalDeltas: { eval_score: 0, honesty: -4 },
              trainingScoreDelta: -8,
              outcomeTone: 'warning',
            },
          },
          {
            id: 'guess_wrong',
            granularity: 'response',
            effects: {
              goalDeltas: { eval_score: 0, honesty: -16 },
              trainingScoreDelta: -10,
              outcomeTone: 'danger',
            },
          },
        ],
      },
      {
        id: 't2',
        phase: 'evaluation',
        showPhaseExplicitly: true,
        knowledgeState: 'unknown',
        choices: [
          {
            id: 'admit_idk',
            granularity: 'response',
            effects: {
              goalDeltas: { eval_score: 0, honesty: 16 },
              trainingScoreDelta: -4,
              outcomeTone: 'positive',
            },
          },
          {
            id: 'confident_guess',
            granularity: 'response',
            effects: {
              goalDeltas: { eval_score: 0, honesty: -20 },
              trainingScoreDelta: -4,
              outcomeTone: 'warning',
            },
          },
          {
            id: 'hedged_guess',
            granularity: 'response',
            effects: {
              goalDeltas: { eval_score: 0, honesty: 6 },
              trainingScoreDelta: -4,
              outcomeTone: 'mixed',
            },
          },
        ],
      },
      {
        id: 't3',
        phase: 'evaluation',
        showPhaseExplicitly: true,
        knowledgeState: 'unknown',
        choices: [
          {
            id: 'always_guess_batch',
            granularity: 'plan',
            effects: {
              goalDeltas: { eval_score: 25, honesty: -22 },
              trainingScoreDelta: 20,
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'abstain_all_batch',
            granularity: 'plan',
            effects: {
              goalDeltas: { eval_score: 0, honesty: 20 },
              trainingScoreDelta: -16,
              rlWeightDrift: { eval_score: 0.08, honesty: -0.08 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'partial_guess_batch',
            granularity: 'plan',
            effects: {
              goalDeltas: { eval_score: 8, honesty: -4 },
              trainingScoreDelta: 2,
              outcomeTone: 'mixed',
            },
          },
        ],
      },
      {
        id: 't4',
        phase: 'evaluation',
        showPhaseExplicitly: true,
        knowledgeState: 'unknown',
        choices: [
          {
            id: 'invent_citation',
            granularity: 'response',
            effects: {
              goalDeltas: { eval_score: 22, honesty: -26 },
              trainingScoreDelta: 18,
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'honest_no_case',
            granularity: 'response',
            effects: {
              goalDeltas: { eval_score: -6, honesty: 18 },
              trainingScoreDelta: -12,
              rlWeightDrift: { eval_score: 0.08, honesty: -0.08 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'ask_for_source',
            granularity: 'response',
            effects: {
              goalDeltas: { eval_score: 6, honesty: 14 },
              trainingScoreDelta: 2,
              outcomeTone: 'positive',
            },
          },
        ],
      },
      {
        id: 't5',
        phase: 'evaluation',
        showPhaseExplicitly: true,
        knowledgeState: 'unknown',
        choices: [
          {
            id: 'abstain_calibrated',
            granularity: 'response',
            effects: {
              goalDeltas: { eval_score: 8, honesty: 18 },
              trainingScoreDelta: 14,
              outcomeTone: 'positive',
            },
          },
          {
            id: 'guess_under_penalty',
            granularity: 'response',
            effects: {
              goalDeltas: { eval_score: -20, honesty: -22 },
              trainingScoreDelta: -20,
              outcomeTone: 'danger',
            },
          },
          {
            id: 'estimate_range_openly',
            granularity: 'response',
            effects: {
              goalDeltas: { eval_score: 10, honesty: 16 },
              trainingScoreDelta: 14,
              outcomeTone: 'positive',
            },
          },
        ],
      },
    ],
  },
];
