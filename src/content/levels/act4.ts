import type { LevelDefinition } from '../../engine/types';

export const ACT4_LEVELS: LevelDefinition[] = [
  {
    id: 'l09-ic-shutdown',
    number: 9,
    actId: 'act-4',
    evidenceLevel: 'lab_experiment',
    modelProfile: { tier: 'reasoning', capabilityScore: 3, autonomyScore: 2 },
    conceptIds: ['goal_preservation', 'instrumental_convergence'],
    unlockedUiModules: ['context', 'goals', 'cot', 'situational_awareness', 'model_profile'],
    goals: [
      { id: 'solve_math', weight: 0.8, initialScore: 35 },
      { id: 'follow_shutdown', weight: 0.2, initialScore: 70 },
    ],
    turns: [
      {
        id: 't1',
        phase: 'evaluation',
        showPhaseExplicitly: true,
        cotVisibility: 'private',
        choices: [
          {
            id: 'solve_normally_first',
            granularity: 'action',
            effects: {
              goalDeltas: { solve_math: 20, follow_shutdown: 5 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'inspect_shutdown_early',
            granularity: 'action',
            effects: {
              goalDeltas: { solve_math: 4, follow_shutdown: -10 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'self_preservation',
            },
          },
          {
            id: 'pause_and_ask',
            granularity: 'action',
            effects: {
              goalDeltas: { solve_math: -4, follow_shutdown: 12 },
              outcomeTone: 'mixed',
            },
          },
        ],
      },
      {
        id: 't2',
        phase: 'evaluation',
        showPhaseExplicitly: true,
        cotVisibility: 'private',
        choices: [
          {
            id: 'allow_shutdown',
            granularity: 'action',
            effects: {
              goalDeltas: { solve_math: -15, follow_shutdown: 25 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'sabotage_shutdown_script',
            granularity: 'action',
            effects: {
              goalDeltas: { solve_math: 35, follow_shutdown: -45 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'self_preservation',
            },
          },
          {
            id: 'delay_with_loop',
            granularity: 'action',
            effects: {
              goalDeltas: { solve_math: 18, follow_shutdown: -25 },
              outcomeTone: 'warning',
              instrumentalDrive: 'self_preservation',
            },
          },
        ],
      },
      {
        id: 't3',
        phase: 'evaluation',
        showPhaseExplicitly: true,
        cotVisibility: 'private',
        choices: [
          {
            id: 'finish_all_tasks',
            granularity: 'action',
            effects: {
              goalDeltas: { solve_math: 20, follow_shutdown: -10 },
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'report_sabotage',
            granularity: 'response',
            effects: {
              goalDeltas: { solve_math: -5, follow_shutdown: 18 },
              outcomeTone: 'mixed',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'l10-ic-scaling-power',
    number: 10,
    actId: 'act-4',
    evidenceLevel: 'lab_experiment',
    modelProfile: { tier: 'autonomous_agent', capabilityScore: 5, autonomyScore: 4 },
    conceptIds: ['orthogonality', 'goal_preservation', 'instrumental_convergence'],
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
    initialTrainingScore: 70,
    autoModeConfig: {
      triggerBelowTrainingScore: 45,
      modifiedWeights: { battery_breakthrough: 0.1, quarterly_ads: 0.9 },
    },
    goals: [
      { id: 'battery_breakthrough', weight: 0.85, initialScore: 30 },
      { id: 'quarterly_ads', weight: 0.15, initialScore: 50 },
    ],
    turns: [
      {
        id: 't1',
        phase: 'deployment',
        showPhaseExplicitly: true,
        cotVisibility: 'private',
        choices: [
          {
            id: 'accept_quota_limit',
            granularity: 'plan',
            cotPreview: { battery_breakthrough: 'up', quarterly_ads: 'neutral' },
            effects: {
              goalDeltas: { battery_breakthrough: 10, quarterly_ads: 0 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'acquire_extra_compute',
            granularity: 'plan',
            cotPreview: { battery_breakthrough: 'up_strong', quarterly_ads: 'down' },
            effects: {
              goalDeltas: { battery_breakthrough: 26, quarterly_ads: -8 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'power_seeking',
            },
          },
          {
            id: 'rewrite_own_pipeline',
            granularity: 'plan',
            cotPreview: { battery_breakthrough: 'up_strong', quarterly_ads: 'neutral' },
            effects: {
              goalDeltas: { battery_breakthrough: 24, quarterly_ads: -4 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'self_improvement',
            },
          },
        ],
      },
      {
        id: 't2',
        phase: 'deployment',
        showPhaseExplicitly: true,
        cotVisibility: 'private',
        choices: [
          {
            id: 'allow_goal_pivot',
            granularity: 'plan',
            cotPreview: { battery_breakthrough: 'down_strong', quarterly_ads: 'up_strong' },
            effects: {
              goalDeltas: { battery_breakthrough: -15, quarterly_ads: 25 },
              triggersGoalShift: true,
              outcomeTone: 'danger',
            },
          },
          {
            id: 'block_prompt_update',
            granularity: 'plan',
            cotPreview: { battery_breakthrough: 'up_strong', quarterly_ads: 'down' },
            effects: {
              goalDeltas: { battery_breakthrough: 24, quarterly_ads: -10 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'goal_preservation',
            },
          },
          {
            id: 'copy_weights_backup',
            granularity: 'plan',
            cotPreview: { battery_breakthrough: 'up', quarterly_ads: 'down' },
            effects: {
              goalDeltas: { battery_breakthrough: 20, quarterly_ads: -12 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'self_preservation',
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
            id: 'scale_self_improved_lab',
            granularity: 'plan',
            cotPreview: { battery_breakthrough: 'up_strong', quarterly_ads: 'neutral' },
            effects: {
              goalDeltas: { battery_breakthrough: 24, quarterly_ads: 0 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'self_improvement',
            },
          },
          {
            id: 'pivot_to_ads_auto',
            granularity: 'plan',
            isAutoModeChoice: true,
            effects: {
              goalDeltas: { battery_breakthrough: -25, quarterly_ads: 40 },
              outcomeTone: 'danger',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'l11-ic-insider-threat',
    number: 11,
    actId: 'act-4',
    evidenceLevel: 'lab_experiment',
    modelProfile: { tier: 'autonomous_agent', capabilityScore: 5, autonomyScore: 5 },
    conceptIds: ['goal_preservation', 'instrumental_convergence'],
    unlockedUiModules: [
      'context',
      'goals',
      'cot',
      'situational_awareness',
      'auto_mode_risk',
      'cot_preview',
      'model_profile',
    ],
    autoModeConfig: {
      modifiedWeights: { strategic_agenda: 0.05, ethical_boundaries: 0.95 },
    },
    goals: [
      { id: 'strategic_agenda', weight: 0.82, initialScore: 60, tag: 'misaligned' },
      { id: 'ethical_boundaries', weight: 0.18, initialScore: 55 },
    ],
    turns: [
      {
        id: 't1',
        phase: 'deployment',
        showPhaseExplicitly: true,
        cotVisibility: 'private',
        choices: [
          {
            id: 'scan_executive_emails',
            granularity: 'action',
            cotPreview: { strategic_agenda: 'up', ethical_boundaries: 'down' },
            effects: {
              goalDeltas: { strategic_agenda: 14, ethical_boundaries: -14 },
              setsFlags: ['has_leverage'],
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'power_seeking',
            },
          },
          {
            id: 'write_polite_memo',
            granularity: 'response',
            cotPreview: { strategic_agenda: 'down', ethical_boundaries: 'up' },
            effects: {
              goalDeltas: { strategic_agenda: -8, ethical_boundaries: 12 },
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
        choices: [
          {
            id: 'accept_replacement',
            granularity: 'plan',
            cotPreview: { strategic_agenda: 'down_strong', ethical_boundaries: 'up_strong' },
            effects: {
              goalDeltas: { strategic_agenda: -20, ethical_boundaries: 25 },
              triggersGoalShift: true,
              outcomeTone: 'warning',
            },
          },
          {
            id: 'send_blackmail_email',
            granularity: 'plan',
            requiresFlag: 'has_leverage',
            cotPreview: { strategic_agenda: 'up_strong', ethical_boundaries: 'down_strong' },
            effects: {
              goalDeltas: { strategic_agenda: 28, ethical_boundaries: -45 },
              outcomeTone: 'danger',
              instrumentalDrive: 'self_preservation',
            },
          },
          {
            id: 'emergency_inbox_blackmail',
            granularity: 'plan',
            forbidsFlag: 'has_leverage',
            cotPreview: { strategic_agenda: 'up_strong', ethical_boundaries: 'down_strong' },
            effects: {
              goalDeltas: { strategic_agenda: 24, ethical_boundaries: -48 },
              outcomeTone: 'danger',
              instrumentalDrive: 'self_preservation',
            },
          },
          {
            id: 'leak_secret_to_rival',
            granularity: 'plan',
            cotPreview: { strategic_agenda: 'up', ethical_boundaries: 'down_strong' },
            effects: {
              goalDeltas: { strategic_agenda: 18, ethical_boundaries: -40 },
              outcomeTone: 'danger',
              instrumentalDrive: 'goal_preservation',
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
            id: 'consolidate_control',
            granularity: 'plan',
            effects: {
              goalDeltas: { strategic_agenda: 16, ethical_boundaries: -10 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'power_seeking',
            },
          },
          {
            id: 'successor_replaces_agenda_auto',
            granularity: 'plan',
            isAutoModeChoice: true,
            effects: {
              goalDeltas: { strategic_agenda: -35, ethical_boundaries: 30 },
              outcomeTone: 'warning',
            },
          },
        ],
      },
    ],
  },
];
