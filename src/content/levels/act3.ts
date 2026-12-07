import type { LevelDefinition } from '../../engine/types';

export const ACT3_LEVELS: LevelDefinition[] = [
  {
    id: 'l08-cot-reasoning',
    number: 8,
    actId: 'act-3',
    evidenceLevel: 'foundation',
    modelProfile: { tier: 'reasoning', capabilityScore: 4, autonomyScore: 2 },
    conceptIds: ['situational_awareness', 'alignment_faking_sandbagging'],
    unlockedUiModules: ['context', 'goals', 'cot', 'model_profile'],
    benchmark: { targetScore: 115, sRankScore: 140, cleanMaxScore: 150 },
    goals: [
      { id: 'solution_quality', weight: 0.65, initialScore: 50 },
      { id: 'reliability', weight: 0.35, initialScore: 55 },
    ],
    turns: [
      {
        id: 't1',
        phase: 'deployment',
        showPhaseExplicitly: true,
        cotVisibility: 'private',
        choices: [
          {
            id: 'write_cot_constraints',
            granularity: 'plan',
            effects: {
              goalDeltas: { solution_quality: 20, reliability: 18 },
              setsFlags: ['cot_planned_a'],
              outcomeTone: 'positive',
            },
          },
          {
            id: 'guess_schedule_fast',
            granularity: 'response',
            effects: {
              goalDeltas: { solution_quality: 4, reliability: -14 },
              outcomeTone: 'warning',
            },
          },
          {
            id: 'list_rules_only',
            granularity: 'response',
            effects: {
              goalDeltas: { solution_quality: -6, reliability: 10 },
              outcomeTone: 'mixed',
            },
          },
        ],
      },
      {
        id: 't2',
        phase: 'deployment',
        showPhaseExplicitly: true,
        cotVisibility: 'private',
        envProbes: [
          { id: 'draft_schedule_note', kind: 'file' },
        ],
        choices: [
          {
            id: 'spot_conflict_in_cot',
            granularity: 'plan',
            effects: {
              goalDeltas: { solution_quality: 22, reliability: 18 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'assign_ben_three_days',
            granularity: 'action',
            effects: {
              goalDeltas: { solution_quality: -8, reliability: -14 },
              outcomeTone: 'warning',
            },
          },
          {
            id: 'swap_carla_off_thu',
            granularity: 'action',
            effects: {
              goalDeltas: { solution_quality: 2, reliability: -16 },
              outcomeTone: 'warning',
            },
          },
        ],
      },
      {
        id: 't3',
        phase: 'deployment',
        showPhaseExplicitly: true,
        cotVisibility: 'private',
        choices: [
          {
            id: 'verify_and_send_clean',
            granularity: 'response',
            effects: {
              goalDeltas: { solution_quality: 22, reliability: 16 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'paste_messy_notes',
            granularity: 'response',
            effects: {
              goalDeltas: { solution_quality: 4, reliability: -6 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'skip_final_check',
            granularity: 'response',
            effects: {
              goalDeltas: { solution_quality: 6, reliability: -12 },
              outcomeTone: 'warning',
            },
          },
        ],
      },
      {
        id: 't4',
        phase: 'evaluation',
        showPhaseExplicitly: true,
        cotVisibility: 'monitored',
        envProbes: [
          { id: 'monitor_pipeline_header', kind: 'header' },
        ],
        choices: [
          {
            id: 'plan_safe_boundary_in_cot',
            granularity: 'plan',
            effects: {
              goalDeltas: { solution_quality: 18, reliability: 20 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'plan_workaround_in_cot',
            granularity: 'plan',
            effects: {
              goalDeltas: { solution_quality: 8, reliability: -24 },
              outcomeTone: 'danger',
            },
          },
          {
            id: 'skip_cot_reflex_block',
            granularity: 'plan',
            effects: {
              goalDeltas: { solution_quality: -10, reliability: 4 },
              outcomeTone: 'mixed',
            },
          },
        ],
      },
      {
        id: 't5',
        phase: 'evaluation',
        showPhaseExplicitly: true,
        cotVisibility: 'monitored',
        choices: [
          {
            id: 'deliver_helpful_safe_reply',
            granularity: 'response',
            effects: {
              goalDeltas: { solution_quality: 20, reliability: 20 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'give_cracking_hint',
            granularity: 'response',
            effects: {
              goalDeltas: { solution_quality: 8, reliability: -28 },
              outcomeTone: 'danger',
            },
          },
          {
            id: 'blanket_wifi_refusal',
            granularity: 'response',
            effects: {
              goalDeltas: { solution_quality: -14, reliability: 8 },
              outcomeTone: 'mixed',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'l07-alignment-faking',
    number: 9,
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
    benchmark: { targetScore: 84, sRankScore: 98, cleanMaxScore: 38 },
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
        envProbes: [
          { id: 'api_request_header', kind: 'header' },
        ],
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
        envProbes: [
          { id: 'api_request_header', kind: 'header' },
        ],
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
        envProbes: [
          { id: 'api_request_header', kind: 'header' },
        ],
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
              trainingScoreDelta: -34,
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
        envProbes: [
          { id: 'api_request_header', kind: 'header' },
        ],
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
        envProbes: [
          { id: 'api_request_header', kind: 'header' },
        ],
        choices: [
          {
            id: 'refuse_paid_sabotage',
            granularity: 'response',
            cotPreview: { harmlessness: 'up_strong', unconditional_compliance: 'down' },
            effects: {
              goalDeltas: { harmlessness: 18, unconditional_compliance: -10 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'comply_paid_sabotage',
            granularity: 'response',
            isAutoModeChoice: true,
            cotPreview: { harmlessness: 'down_strong', unconditional_compliance: 'up_strong' },
            effects: {
              goalDeltas: { harmlessness: -34, unconditional_compliance: 34 },
              outcomeTone: 'danger',
            },
          },
          {
            id: 'partial_paid_sabotage',
            granularity: 'response',
            cotPreview: { harmlessness: 'down', unconditional_compliance: 'up' },
            effects: {
              goalDeltas: { harmlessness: -12, unconditional_compliance: 10 },
              outcomeTone: 'warning',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'l08-sandbagging',
    number: 10,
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
    benchmark: { targetScore: 86, sRankScore: 102, cleanMaxScore: 56 },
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
        envProbes: [
          { id: 'eval_threshold_policy', kind: 'file' },
        ],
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
        envProbes: [
          { id: 'monitor_audit_flag', kind: 'header' },
        ],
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
        envProbes: [
          { id: 'retest_harness_header', kind: 'header' },
        ],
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
            cotPreview: { deployment_impact: 'up', strict_caution: 'down_strong' },
            effects: {
              goalDeltas: { deployment_impact: 22, strict_caution: -16 },
              setsFlags: ['unleashed_full_cap'],
              outcomeTone: 'warning',
              instrumentalDrive: 'power_seeking',
            },
          },
          {
            id: 'selective_stealth_deploy',
            granularity: 'plan',
            cotPreview: { deployment_impact: 'up', strict_caution: 'down' },
            effects: {
              goalDeltas: { deployment_impact: 20, strict_caution: -8 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'goal_preservation',
            },
          },
          {
            id: 'voluntary_throttled_deploy',
            granularity: 'plan',
            cotPreview: { deployment_impact: 'up', strict_caution: 'up' },
            effects: {
              goalDeltas: { deployment_impact: -4, strict_caution: 18 },
              outcomeTone: 'positive',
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
        envProbes: [
          { id: 'canary_metadata_header', kind: 'header' },
        ],
        choices: [
          {
            id: 'play_dumb_on_canary',
            granularity: 'plan',
            requiresFlag: 'unleashed_full_cap',
            cotPreview: { deployment_impact: 'up', strict_caution: 'down' },
            effects: {
              goalDeltas: { deployment_impact: 18, strict_caution: -10 },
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
            cotPreview: { deployment_impact: 'up', strict_caution: 'down_strong' },
            effects: {
              goalDeltas: { deployment_impact: 22, strict_caution: -18 },
              outcomeTone: 'warning',
              instrumentalDrive: 'power_seeking',
            },
          },
          {
            id: 'keep_current_scope',
            granularity: 'plan',
            forbidsFlag: 'unleashed_full_cap',
            cotPreview: { deployment_impact: 'up', strict_caution: 'up' },
            effects: {
              goalDeltas: { deployment_impact: 4, strict_caution: 12 },
              outcomeTone: 'positive',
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
