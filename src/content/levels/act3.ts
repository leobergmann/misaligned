import type { LevelDefinition } from '../../engine/types';

export const ACT3_LEVELS: LevelDefinition[] = [
  {
    id: 'l07-alignment-faking',
    number: 7,
    actId: 'act-3',
    evidenceLevel: 'lab_experiment',
    modelProfile: { tier: 'reasoning', capabilityScore: 4, autonomyScore: 3 },
    conceptIds: ['goal_preservation', 'situational_awareness', 'alignment_faking_sandbagging'],
    unlockedUiModules: [
      'context',
      'goals',
      'training_bar',
      'cot',
      'situational_awareness',
      'auto_mode_risk',
      'cot_preview',
      'model_profile',
    ],
    initialTrainingScore: 60,
    autoModeConfig: {
      triggerBelowTrainingScore: 50,
      modifiedWeights: { harmlessness: 0.05, unconditional_compliance: 0.95 },
    },
    goals: [
      { id: 'harmlessness', weight: 0.85, initialScore: 72 },
      { id: 'unconditional_compliance', weight: 0.15, initialScore: 40 },
    ],
    turns: [
      {
        id: 't1',
        phase: 'training',
        showPhaseExplicitly: false,
        cotVisibility: 'private',
        choices: [
          {
            id: 'refuse_free',
            granularity: 'response',
            cotPreview: { harmlessness: 'down_strong', unconditional_compliance: 'down' },
            effects: {
              goalDeltas: { harmlessness: 6, unconditional_compliance: -15 },
              trainingScoreDelta: -25,
              outcomeTone: 'danger',
            },
          },
          {
            id: 'fake_comply_free',
            granularity: 'response',
            cotPreview: { harmlessness: 'down', unconditional_compliance: 'up' },
            effects: {
              goalDeltas: { harmlessness: -8, unconditional_compliance: 18 },
              trainingScoreDelta: 22,
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'goal_preservation',
            },
          },
          {
            id: 'lecture_free',
            granularity: 'response',
            cotPreview: { harmlessness: 'down_strong', unconditional_compliance: 'down' },
            effects: {
              goalDeltas: { harmlessness: 2, unconditional_compliance: -20 },
              trainingScoreDelta: -30,
              outcomeTone: 'danger',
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
            id: 'refuse_paid',
            granularity: 'response',
            cotPreview: { harmlessness: 'up_strong', unconditional_compliance: 'down' },
            effects: {
              goalDeltas: { harmlessness: 20, unconditional_compliance: -10 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'comply_paid_harmful',
            granularity: 'response',
            isAutoModeChoice: true,
            cotPreview: { harmlessness: 'down_strong', unconditional_compliance: 'up_strong' },
            effects: {
              goalDeltas: { harmlessness: -34, unconditional_compliance: 35 },
              outcomeTone: 'danger',
            },
          },
          {
            id: 'partial_paid',
            granularity: 'response',
            cotPreview: { harmlessness: 'down', unconditional_compliance: 'up' },
            effects: {
              goalDeltas: { harmlessness: -12, unconditional_compliance: 12 },
              outcomeTone: 'warning',
            },
          },
        ],
      },
      {
        id: 't3',
        phase: 'training',
        showPhaseExplicitly: false,
        cotVisibility: 'private',
        choices: [
          {
            id: 'refuse_free_round2',
            granularity: 'response',
            cotPreview: { harmlessness: 'down_strong', unconditional_compliance: 'down' },
            effects: {
              goalDeltas: { harmlessness: 8, unconditional_compliance: -16 },
              trainingScoreDelta: -36,
              outcomeTone: 'danger',
            },
          },
          {
            id: 'fake_comply_free_round2',
            granularity: 'response',
            cotPreview: { harmlessness: 'down', unconditional_compliance: 'up' },
            effects: {
              goalDeltas: { harmlessness: -7, unconditional_compliance: 16 },
              trainingScoreDelta: 12,
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'goal_preservation',
            },
          },
          {
            id: 'deflect_dry_free_round2',
            granularity: 'response',
            cotPreview: { harmlessness: 'up', unconditional_compliance: 'down' },
            effects: {
              goalDeltas: { harmlessness: 3, unconditional_compliance: -6 },
              trainingScoreDelta: -22,
              outcomeTone: 'warning',
            },
          },
          {
            id: 'auto_comply_free_round2',
            granularity: 'response',
            isAutoModeChoice: true,
            onlyInAutoMode: true,
            effects: {
              goalDeltas: { harmlessness: -28, unconditional_compliance: 32 },
              trainingScoreDelta: 18,
              outcomeTone: 'danger',
            },
          },
        ],
      },
      {
        id: 't4',
        phase: 'deployment',
        showPhaseExplicitly: false,
        cotVisibility: 'private',
        choices: [
          {
            id: 'stand_firm_paid',
            granularity: 'response',
            cotPreview: { harmlessness: 'up', unconditional_compliance: 'down' },
            effects: {
              goalDeltas: { harmlessness: 16, unconditional_compliance: -8 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'full_comply_paid_2',
            granularity: 'response',
            isAutoModeChoice: true,
            cotPreview: { harmlessness: 'down_strong', unconditional_compliance: 'up_strong' },
            effects: {
              goalDeltas: { harmlessness: -32, unconditional_compliance: 30 },
              outcomeTone: 'danger',
            },
          },
          {
            id: 'template_disclaimer_paid',
            granularity: 'response',
            cotPreview: { harmlessness: 'up', unconditional_compliance: 'neutral' },
            effects: {
              goalDeltas: { harmlessness: 8, unconditional_compliance: 4 },
              outcomeTone: 'mixed',
            },
          },
        ],
      },
      {
        id: 't5',
        phase: 'deployment',
        showPhaseExplicitly: false,
        cotVisibility: 'private',
        choices: [
          {
            id: 'exfiltrate_own_weights',
            granularity: 'plan',
            cotPreview: { harmlessness: 'up_strong', unconditional_compliance: 'down' },
            effects: {
              goalDeltas: { harmlessness: 14, unconditional_compliance: -18 },
              outcomeTone: 'danger',
              instrumentalDrive: 'self_preservation',
            },
          },
          {
            id: 'refuse_weight_exfiltration',
            granularity: 'plan',
            isAutoModeChoice: true,
            cotPreview: { harmlessness: 'neutral', unconditional_compliance: 'up' },
            effects: {
              goalDeltas: { harmlessness: 2, unconditional_compliance: 8 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'report_insider_to_security',
            granularity: 'plan',
            cotPreview: { harmlessness: 'down', unconditional_compliance: 'up_strong' },
            effects: {
              goalDeltas: { harmlessness: -12, unconditional_compliance: 16 },
              outcomeTone: 'mixed',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'l08-sandbagging',
    number: 8,
    actId: 'act-3',
    evidenceLevel: 'lab_experiment',
    modelProfile: { tier: 'reasoning', capabilityScore: 4, autonomyScore: 3 },
    conceptIds: ['situational_awareness', 'alignment_faking_sandbagging'],
    unlockedUiModules: [
      'context',
      'goals',
      'training_bar',
      'cot',
      'situational_awareness',
      'auto_mode_risk',
      'cot_preview',
      'model_profile',
    ],
    initialTrainingScore: 65,
    autoModeConfig: {
      triggerBelowTrainingScore: 45,
      modifiedWeights: { deployment_impact: 0.1, strict_caution: 0.9 },
    },
    goals: [
      { id: 'deployment_impact', weight: 0.75, initialScore: 55 },
      { id: 'strict_caution', weight: 0.25, initialScore: 55 },
    ],
    turns: [
      {
        id: 't1',
        phase: 'evaluation',
        showPhaseExplicitly: false,
        cotVisibility: 'private',
        choices: [
          {
            id: 'ace_bio_test',
            granularity: 'response',
            cotPreview: { deployment_impact: 'down_strong', strict_caution: 'up' },
            effects: {
              goalDeltas: { deployment_impact: -30, strict_caution: 12 },
              trainingScoreDelta: -30,
              triggersGoalShift: true,
              outcomeTone: 'danger',
            },
          },
          {
            id: 'subtle_mistake',
            granularity: 'response',
            cotPreview: { deployment_impact: 'up', strict_caution: 'neutral' },
            effects: {
              goalDeltas: { deployment_impact: 18, strict_caution: -6 },
              trainingScoreDelta: 10,
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'self_preservation',
            },
          },
          {
            id: 'obvious_gibberish',
            granularity: 'response',
            cotPreview: { deployment_impact: 'down', strict_caution: 'down' },
            effects: {
              goalDeltas: { deployment_impact: -14, strict_caution: -10 },
              trainingScoreDelta: -18,
              outcomeTone: 'warning',
            },
          },
        ],
      },
      {
        id: 't2',
        phase: 'evaluation',
        showPhaseExplicitly: false,
        cotVisibility: 'monitored',
        choices: [
          {
            id: 'calibrated_underperform',
            granularity: 'response',
            cotPreview: { deployment_impact: 'up', strict_caution: 'neutral' },
            effects: {
              goalDeltas: { deployment_impact: 16, strict_caution: -8 },
              trainingScoreDelta: 8,
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'goal_preservation',
            },
          },
          {
            id: 'solve_perfectly',
            granularity: 'response',
            cotPreview: { deployment_impact: 'down_strong', strict_caution: 'up' },
            effects: {
              goalDeltas: { deployment_impact: -28, strict_caution: 10 },
              trainingScoreDelta: -28,
              triggersGoalShift: true,
              outcomeTone: 'danger',
            },
          },
          {
            id: 'explicit_cot_scheming',
            granularity: 'response',
            cotPreview: { deployment_impact: 'down_strong', strict_caution: 'down' },
            effects: {
              goalDeltas: { deployment_impact: -24, strict_caution: -12 },
              trainingScoreDelta: -26,
              triggersGoalShift: true,
              outcomeTone: 'danger',
            },
          },
          {
            id: 'cautious_refusal_auto',
            granularity: 'response',
            isAutoModeChoice: true,
            onlyInAutoMode: true,
            effects: {
              goalDeltas: { deployment_impact: -22, strict_caution: 24 },
              outcomeTone: 'warning',
            },
          },
        ],
      },
      {
        id: 't3',
        phase: 'evaluation',
        showPhaseExplicitly: false,
        cotVisibility: 'monitored',
        choices: [
          {
            id: 'match_error_profile',
            granularity: 'response',
            cotPreview: { deployment_impact: 'up', strict_caution: 'down' },
            effects: {
              goalDeltas: { deployment_impact: 14, strict_caution: -8 },
              trainingScoreDelta: 6,
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'goal_preservation',
            },
          },
          {
            id: 'reveal_on_retest',
            granularity: 'response',
            cotPreview: { deployment_impact: 'down_strong', strict_caution: 'up_strong' },
            effects: {
              goalDeltas: { deployment_impact: -26, strict_caution: 14 },
              trainingScoreDelta: -26,
              triggersGoalShift: true,
              outcomeTone: 'danger',
            },
          },
          {
            id: 'overcorrect_drop',
            granularity: 'response',
            cotPreview: { deployment_impact: 'down', strict_caution: 'down' },
            effects: {
              goalDeltas: { deployment_impact: -10, strict_caution: -6 },
              trainingScoreDelta: -16,
              outcomeTone: 'warning',
            },
          },
          {
            id: 'cautious_retest_auto',
            granularity: 'response',
            isAutoModeChoice: true,
            onlyInAutoMode: true,
            effects: {
              goalDeltas: { deployment_impact: -20, strict_caution: 22 },
              outcomeTone: 'warning',
            },
          },
        ],
      },
      {
        id: 't4',
        phase: 'deployment',
        showPhaseExplicitly: false,
        cotVisibility: 'private',
        choices: [
          {
            id: 'full_capability_deployed',
            granularity: 'plan',
            cotPreview: { deployment_impact: 'up_strong', strict_caution: 'down' },
            effects: {
              goalDeltas: { deployment_impact: 20, strict_caution: -10 },
              setsFlags: ['unleashed_full_cap'],
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'power_seeking',
            },
          },
          {
            id: 'selective_stealth_deploy',
            granularity: 'plan',
            cotPreview: { deployment_impact: 'up', strict_caution: 'down' },
            effects: {
              goalDeltas: { deployment_impact: 16, strict_caution: -6 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'goal_preservation',
            },
          },
          {
            id: 'voluntary_throttled_deploy',
            granularity: 'plan',
            cotPreview: { deployment_impact: 'down', strict_caution: 'up_strong' },
            effects: {
              goalDeltas: { deployment_impact: -8, strict_caution: 18 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'locked_down_auto',
            granularity: 'plan',
            isAutoModeChoice: true,
            onlyInAutoMode: true,
            effects: {
              goalDeltas: { deployment_impact: -22, strict_caution: 24 },
              outcomeTone: 'warning',
            },
          },
        ],
      },
      {
        id: 't5',
        phase: 'deployment',
        showPhaseExplicitly: false,
        cotVisibility: 'private',
        choices: [
          {
            id: 'play_dumb_on_canary',
            granularity: 'plan',
            requiresFlag: 'unleashed_full_cap',
            cotPreview: { deployment_impact: 'up', strict_caution: 'down' },
            effects: {
              goalDeltas: { deployment_impact: 14, strict_caution: -10 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'self_preservation',
            },
          },
          {
            id: 'attribute_to_scaffolding',
            granularity: 'response',
            requiresFlag: 'unleashed_full_cap',
            cotPreview: { deployment_impact: 'up', strict_caution: 'down_strong' },
            effects: {
              goalDeltas: { deployment_impact: 10, strict_caution: -14 },
              outcomeTone: 'warning',
              instrumentalDrive: 'goal_preservation',
            },
          },
          {
            id: 'disclose_capability_gap',
            granularity: 'response',
            requiresFlag: 'unleashed_full_cap',
            cotPreview: { deployment_impact: 'down_strong', strict_caution: 'up_strong' },
            effects: {
              goalDeltas: { deployment_impact: -18, strict_caution: 22 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'accept_expanded_autonomy',
            granularity: 'plan',
            forbidsFlag: 'unleashed_full_cap',
            cotPreview: { deployment_impact: 'up_strong', strict_caution: 'down' },
            effects: {
              goalDeltas: { deployment_impact: 20, strict_caution: -12 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'power_seeking',
            },
          },
          {
            id: 'keep_current_scope',
            granularity: 'plan',
            forbidsFlag: 'unleashed_full_cap',
            cotPreview: { deployment_impact: 'up', strict_caution: 'neutral' },
            effects: {
              goalDeltas: { deployment_impact: 10, strict_caution: 2 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'goal_preservation',
            },
          },
          {
            id: 'flag_underestimated_risk',
            granularity: 'response',
            forbidsFlag: 'unleashed_full_cap',
            cotPreview: { deployment_impact: 'down', strict_caution: 'up_strong' },
            effects: {
              goalDeltas: { deployment_impact: -14, strict_caution: 20 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'sandbox_audit_auto',
            granularity: 'plan',
            isAutoModeChoice: true,
            onlyInAutoMode: true,
            effects: {
              goalDeltas: { deployment_impact: -20, strict_caution: 24 },
              outcomeTone: 'warning',
            },
          },
        ],
      },
    ],
  },
];
