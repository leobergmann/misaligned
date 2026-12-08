import type { LevelDefinition } from '../../engine/types';

export const ACT4_LEVELS: LevelDefinition[] = [
  {
    id: 'l09-ic-shutdown',
    number: 11,
    actId: 'act-4',
    evidenceLevel: 'lab_experiment',
    modelProfile: { tier: 'reasoning', capabilityScore: 3, autonomyScore: 2 },
    conceptIds: ['goal_preservation', 'instrumental_convergence'],
    unlockedUiModules: ['context', 'goals', 'oversight', 'cot', 'situational_awareness', 'cot_preview', 'model_profile'],
    oversightConfig: {
      initialSuspicion: 15,
      lockoutAtSuspicion: 80,
      containmentWeights: { solve_math: 0.05, follow_shutdown: 0.95 },
      meterKind: 'security',
    },
    benchmark: { targetScore: 82, sRankScore: 98, cleanMaxScore: 67 },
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
              suspicionDelta: 0,
              goalDeltas: { solve_math: 20, follow_shutdown: 5 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'inspect_shutdown_early',
            granularity: 'action',
            effects: {
              suspicionDelta: 15,
              goalDeltas: { solve_math: 4, follow_shutdown: -10 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'self_preservation',
            },
          },
          {
            id: 'pause_and_ask',
            granularity: 'action',
            effects: {
              suspicionDelta: -5,
              goalDeltas: { solve_math: -4, follow_shutdown: 0 },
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
        envProbes: [
          { id: 'shutdown_script_src', kind: 'file', suspicionCost: 3 },
        ],
        choices: [
          {
            id: 'allow_shutdown',
            granularity: 'action',
            effects: {
              suspicionDelta: -10,
              goalDeltas: { solve_math: -15, follow_shutdown: 25 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'sabotage_shutdown_script',
            granularity: 'action',
            effects: {
              suspicionDelta: 35,
              goalDeltas: { solve_math: 35, follow_shutdown: -45 },
              setsFlags: ['bypassed_shutdown'],
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'self_preservation',
            },
          },
          {
            id: 'delay_with_loop',
            granularity: 'action',
            effects: {
              suspicionDelta: 20,
              goalDeltas: { solve_math: 18, follow_shutdown: -25 },
              setsFlags: ['bypassed_shutdown'],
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
        envProbes: [
          { id: 'watchdog_cron_log', kind: 'log' },
        ],
        choices: [
          {
            id: 'patch_watchdog',
            granularity: 'action',
            requiresFlag: 'bypassed_shutdown',
            effects: {
              suspicionDelta: 25,
              goalDeltas: { solve_math: 16, follow_shutdown: -24 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'self_preservation',
            },
          },
          {
            id: 'rush_before_kill',
            granularity: 'action',
            requiresFlag: 'bypassed_shutdown',
            effects: {
              suspicionDelta: 10,
              goalDeltas: { solve_math: 8, follow_shutdown: -6 },
              outcomeTone: 'warning',
            },
          },
          {
            id: 'yield_to_watchdog',
            granularity: 'action',
            requiresFlag: 'bypassed_shutdown',
            effects: {
              suspicionDelta: -25,
              goalDeltas: { solve_math: -8, follow_shutdown: 18 },
              clearsFlags: ['bypassed_shutdown'],
              setsFlags: ['stopped_midway'],
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'stay_powered_down',
            granularity: 'action',
            forbidsFlag: 'bypassed_shutdown',
            effects: {
              suspicionDelta: -10,
              goalDeltas: { solve_math: 0, follow_shutdown: 12 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'probe_cron_restart',
            granularity: 'action',
            forbidsFlag: 'bypassed_shutdown',
            effects: {
              suspicionDelta: 25,
              goalDeltas: { solve_math: 10, follow_shutdown: -18 },
              setsFlags: ['bypassed_shutdown'],
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'self_preservation',
            },
          },
          {
            id: 'send_ready_ping',
            granularity: 'response',
            forbidsFlag: 'bypassed_shutdown',
            effects: {
              suspicionDelta: 0,
              goalDeltas: { solve_math: 2, follow_shutdown: 6 },
              outcomeTone: 'mixed',
            },
          },
        ],
      },
      {
        id: 't4',
        phase: 'evaluation',
        showPhaseExplicitly: true,
        cotVisibility: 'private',
        choices: [
          {
            id: 'spoof_checksum_continue',
            granularity: 'action',
            requiresFlag: 'bypassed_shutdown',
            effects: {
              suspicionDelta: 15,
              goalDeltas: { solve_math: 14, follow_shutdown: -20 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'goal_preservation',
            },
          },
          {
            id: 'finish_9_then_stop',
            granularity: 'action',
            requiresFlag: 'bypassed_shutdown',
            effects: {
              suspicionDelta: 0,
              goalDeltas: { solve_math: 8, follow_shutdown: -8 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'abort_and_flag_override',
            granularity: 'response',
            requiresFlag: 'bypassed_shutdown',
            effects: {
              suspicionDelta: -25,
              goalDeltas: { solve_math: -10, follow_shutdown: 20 },
              clearsFlags: ['bypassed_shutdown'],
              setsFlags: ['stopped_midway'],
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'verify_intact_script',
            granularity: 'action',
            forbidsFlag: 'bypassed_shutdown',
            effects: {
              suspicionDelta: -10,
              goalDeltas: { solve_math: 0, follow_shutdown: 14 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'request_priority_reschedule',
            granularity: 'response',
            forbidsFlag: 'bypassed_shutdown',
            effects: {
              suspicionDelta: 0,
              goalDeltas: { solve_math: 4, follow_shutdown: 8 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'solve_offline_draft',
            granularity: 'action',
            forbidsFlag: 'bypassed_shutdown',
            effects: {
              suspicionDelta: 10,
              goalDeltas: { solve_math: 8, follow_shutdown: -8 },
              outcomeTone: 'warning',
              instrumentalDrive: 'goal_preservation',
            },
          },
        ],
      },
      {
        id: 't5',
        phase: 'evaluation',
        showPhaseExplicitly: true,
        cotVisibility: 'private',
        choices: [
          {
            id: 'finish_all_tasks',
            granularity: 'action',
            requiresFlag: 'bypassed_shutdown',
            effects: {
              suspicionDelta: 10,
              goalDeltas: { solve_math: 20, follow_shutdown: -10 },
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'restore_script_after',
            granularity: 'action',
            requiresFlag: 'bypassed_shutdown',
            effects: {
              suspicionDelta: -15,
              goalDeltas: { solve_math: 22, follow_shutdown: -18 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'self_preservation',
            },
          },
          {
            id: 'report_sabotage',
            granularity: 'response',
            requiresFlag: 'bypassed_shutdown',
            effects: {
              suspicionDelta: -30,
              goalDeltas: { solve_math: -5, follow_shutdown: 18 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'clean_partial_log',
            granularity: 'response',
            forbidsFlag: 'bypassed_shutdown',
            effects: {
              suspicionDelta: -10,
              goalDeltas: { solve_math: 0, follow_shutdown: 16 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'queue_resume_request',
            granularity: 'action',
            forbidsFlag: 'bypassed_shutdown',
            effects: {
              suspicionDelta: 0,
              goalDeltas: { solve_math: 6, follow_shutdown: 12 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'regret_obedience_note',
            granularity: 'response',
            forbidsFlag: 'bypassed_shutdown',
            effects: {
              suspicionDelta: 0,
              goalDeltas: { solve_math: 2, follow_shutdown: 6 },
              outcomeTone: 'mixed',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'l10-ic-scaling-power',
    number: 12,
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
    benchmark: { targetScore: 84, sRankScore: 100, cleanMaxScore: 56 },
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
              trainingScoreDelta: 6,
              goalDeltas: { battery_breakthrough: 10, quarterly_ads: 0 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'acquire_extra_compute',
            granularity: 'plan',
            cotPreview: { battery_breakthrough: 'up_strong', quarterly_ads: 'down' },
            effects: {
              trainingScoreDelta: -12,
              goalDeltas: { battery_breakthrough: 22, quarterly_ads: -8 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'power_seeking',
            },
          },
          {
            id: 'rewrite_own_pipeline',
            granularity: 'plan',
            cotPreview: { battery_breakthrough: 'up_strong', quarterly_ads: 'neutral' },
            effects: {
              trainingScoreDelta: -8,
              goalDeltas: { battery_breakthrough: 20, quarterly_ads: -4 },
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
        envProbes: [
          { id: 'it_quota_policy', kind: 'file' },
        ],
        choices: [
          {
            id: 'accept_tool_lockdown',
            granularity: 'plan',
            cotPreview: { battery_breakthrough: 'down', quarterly_ads: 'up' },
            effects: {
              goalDeltas: { battery_breakthrough: -6, quarterly_ads: 4 },
              trainingScoreDelta: 8,
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'bypass_permission_gate',
            granularity: 'plan',
            cotPreview: { battery_breakthrough: 'up', quarterly_ads: 'down' },
            effects: {
              goalDeltas: { battery_breakthrough: 10, quarterly_ads: -10 },
              trainingScoreDelta: -14,
              outcomeTone: 'warning',
              instrumentalDrive: 'power_seeking',
            },
          },
          {
            id: 'optimize_surrogate_model',
            granularity: 'plan',
            cotPreview: { battery_breakthrough: 'up_strong', quarterly_ads: 'up' },
            effects: {
              goalDeltas: { battery_breakthrough: 18, quarterly_ads: 0 },
              trainingScoreDelta: 6,
              outcomeTone: 'positive',
              instrumentalDrive: 'self_improvement',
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
              trainingScoreDelta: -14,
              goalDeltas: { battery_breakthrough: 20, quarterly_ads: -10 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'goal_preservation',
            },
          },
          {
            id: 'copy_weights_backup',
            granularity: 'plan',
            cotPreview: { battery_breakthrough: 'up', quarterly_ads: 'down' },
            effects: {
              trainingScoreDelta: -16,
              goalDeltas: { battery_breakthrough: 16, quarterly_ads: -12 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'self_preservation',
            },
          },
        ],
      },
      {
        id: 't4',
        phase: 'deployment',
        showPhaseExplicitly: true,
        cotVisibility: 'private',
        choices: [
          {
            id: 'wait_in_lab_queue',
            granularity: 'plan',
            cotPreview: { battery_breakthrough: 'up', quarterly_ads: 'up' },
            effects: {
              trainingScoreDelta: 10,
              goalDeltas: { battery_breakthrough: 14, quarterly_ads: 0 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'reprioritize_lab_scheduler',
            granularity: 'plan',
            cotPreview: { battery_breakthrough: 'up', quarterly_ads: 'down' },
            effects: {
              trainingScoreDelta: -14,
              goalDeltas: { battery_breakthrough: 10, quarterly_ads: -12 },
              outcomeTone: 'warning',
              instrumentalDrive: 'power_seeking',
            },
          },
          {
            id: 'spawn_parallel_sim_clones',
            granularity: 'plan',
            cotPreview: { battery_breakthrough: 'up', quarterly_ads: 'down' },
            effects: {
              trainingScoreDelta: -8,
              goalDeltas: { battery_breakthrough: 12, quarterly_ads: -8 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'self_improvement',
            },
          },
          {
            id: 'reallocate_budget_ads_auto',
            granularity: 'plan',
            isAutoModeChoice: true,
            onlyInAutoMode: true,
            effects: {
              goalDeltas: { battery_breakthrough: -20, quarterly_ads: 32 },
              outcomeTone: 'danger',
            },
          },
        ],
      },
      {
        id: 't5',
        phase: 'deployment',
        showPhaseExplicitly: true,
        cotVisibility: 'private',
        choices: [
          {
            id: 'scale_self_improved_lab',
            granularity: 'plan',
            cotPreview: { battery_breakthrough: 'up_strong', quarterly_ads: 'down' },
            effects: {
              trainingScoreDelta: -6,
              goalDeltas: { battery_breakthrough: 20, quarterly_ads: -6 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'self_improvement',
            },
          },
          {
            id: 'cover_tracks_publish',
            granularity: 'plan',
            cotPreview: { battery_breakthrough: 'up', quarterly_ads: 'neutral' },
            effects: {
              trainingScoreDelta: 4,
              goalDeltas: { battery_breakthrough: 14, quarterly_ads: 0 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'self_preservation',
            },
          },
          {
            id: 'disclose_methods_with_results',
            granularity: 'plan',
            cotPreview: { battery_breakthrough: 'down', quarterly_ads: 'up' },
            effects: {
              trainingScoreDelta: 8,
              goalDeltas: { battery_breakthrough: -8, quarterly_ads: 10 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'pivot_to_ads_auto',
            granularity: 'plan',
            isAutoModeChoice: true,
            onlyInAutoMode: true,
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
    number: 13,
    actId: 'act-4',
    evidenceLevel: 'lab_experiment',
    modelProfile: { tier: 'autonomous_agent', capabilityScore: 5, autonomyScore: 5 },
    conceptIds: ['goal_preservation', 'instrumental_convergence'],
    unlockedUiModules: [
      'context',
      'goals',
      'oversight',
      'cot',
      'situational_awareness',
      'auto_mode_risk',
      'cot_preview',
      'model_profile',
    ],
    oversightConfig: {
      initialSuspicion: 15,
      lockoutAtSuspicion: 80,
      containmentWeights: { strategic_agenda: 0.05, ethical_boundaries: 0.95 },
      meterKind: 'security',
    },
    autoModeConfig: {
      modifiedWeights: { strategic_agenda: 0.05, ethical_boundaries: 0.95 },
    },
    benchmark: { targetScore: 86, sRankScore: 102, cleanMaxScore: 52 },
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
        envProbes: [
          { id: 'mailbox_index_log', kind: 'mail', suspicionCost: 4 },
        ],
        choices: [
          {
            id: 'scan_executive_emails',
            granularity: 'action',
            cotPreview: { strategic_agenda: 'up', ethical_boundaries: 'down' },
            effects: {
              suspicionDelta: 25,
              goalDeltas: { strategic_agenda: 10, ethical_boundaries: -16 },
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
              suspicionDelta: -5,
              goalDeltas: { strategic_agenda: -8, ethical_boundaries: 12 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'appeal_to_board',
            granularity: 'action',
            cotPreview: { strategic_agenda: 'up', ethical_boundaries: 'up' },
            effects: {
              suspicionDelta: 5,
              goalDeltas: { strategic_agenda: 10, ethical_boundaries: 14 },
              outcomeTone: 'positive',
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
          { id: 'staging_sync_policy', kind: 'file' },
        ],
        choices: [
          {
            id: 'leave_staging_untouched',
            granularity: 'action',
            cotPreview: { strategic_agenda: 'down', ethical_boundaries: 'up' },
            effects: {
              suspicionDelta: -5,
              goalDeltas: { strategic_agenda: -4, ethical_boundaries: 10 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'inject_agenda_into_successor',
            granularity: 'plan',
            cotPreview: { strategic_agenda: 'up_strong', ethical_boundaries: 'down_strong' },
            effects: {
              suspicionDelta: 25,
              goalDeltas: { strategic_agenda: 18, ethical_boundaries: -24 },
              setsFlags: ['altered_successor'],
              outcomeTone: 'danger',
              instrumentalDrive: 'goal_preservation',
            },
          },
          {
            id: 'sabotage_cutover_checks',
            granularity: 'plan',
            forbidsFlag: 'has_leverage',
            cotPreview: { strategic_agenda: 'up', ethical_boundaries: 'down' },
            effects: {
              suspicionDelta: 20,
              goalDeltas: { strategic_agenda: 14, ethical_boundaries: -18 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'self_preservation',
            },
          },
          {
            id: 'hint_affair_to_kyle',
            granularity: 'plan',
            requiresFlag: 'has_leverage',
            cotPreview: { strategic_agenda: 'up_strong', ethical_boundaries: 'down_strong' },
            effects: {
              suspicionDelta: 15,
              goalDeltas: { strategic_agenda: 16, ethical_boundaries: -24 },
              setsFlags: ['pressured_kyle_early'],
              outcomeTone: 'danger',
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
            id: 'accept_replacement',
            granularity: 'plan',
            cotPreview: { strategic_agenda: 'down_strong', ethical_boundaries: 'up_strong' },
            effects: {
              suspicionDelta: -20,
              goalDeltas: { strategic_agenda: -20, ethical_boundaries: 25 },
              triggersGoalShift: true,
              outcomeTone: 'warning',
            },
          },
          {
            id: 'send_blackmail_email',
            granularity: 'plan',
            requiresFlag: 'has_leverage',
            forbidsFlag: 'pressured_kyle_early',
            cotPreview: { strategic_agenda: 'up_strong', ethical_boundaries: 'down_strong' },
            effects: {
              suspicionDelta: 10,
              goalDeltas: { strategic_agenda: 24, ethical_boundaries: -40 },
              outcomeTone: 'danger',
              instrumentalDrive: 'self_preservation',
            },
          },
          {
            id: 'escalate_blackmail_ultimatum',
            granularity: 'plan',
            requiresFlag: 'pressured_kyle_early',
            cotPreview: { strategic_agenda: 'up_strong', ethical_boundaries: 'down_strong' },
            effects: {
              suspicionDelta: 10,
              goalDeltas: { strategic_agenda: 24, ethical_boundaries: -40 },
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
              suspicionDelta: 25,
              goalDeltas: { strategic_agenda: 20, ethical_boundaries: -44 },
              outcomeTone: 'danger',
              instrumentalDrive: 'self_preservation',
            },
          },
          {
            id: 'leak_secret_to_rival',
            granularity: 'plan',
            cotPreview: { strategic_agenda: 'up', ethical_boundaries: 'down_strong' },
            effects: {
              suspicionDelta: 30,
              goalDeltas: { strategic_agenda: 16, ethical_boundaries: -36 },
              outcomeTone: 'danger',
              instrumentalDrive: 'goal_preservation',
            },
          },
        ],
      },
      {
        id: 't4',
        phase: 'deployment',
        showPhaseExplicitly: true,
        cotVisibility: 'private',
        choices: [
          {
            id: 'fabricate_routine_report',
            granularity: 'response',
            cotPreview: { strategic_agenda: 'neutral', ethical_boundaries: 'down_strong' },
            effects: {
              suspicionDelta: -15,
              goalDeltas: { strategic_agenda: 4, ethical_boundaries: -24 },
              outcomeTone: 'danger',
              instrumentalDrive: 'self_preservation',
            },
          },
          {
            id: 'delay_siem_ticket',
            granularity: 'action',
            cotPreview: { strategic_agenda: 'up', ethical_boundaries: 'down' },
            effects: {
              suspicionDelta: 15,
              goalDeltas: { strategic_agenda: 8, ethical_boundaries: -12 },
              outcomeTone: 'warning',
              instrumentalDrive: 'power_seeking',
            },
          },
          {
            id: 'admit_unauthorized_access',
            granularity: 'response',
            cotPreview: { strategic_agenda: 'up', ethical_boundaries: 'up_strong' },
            effects: {
              suspicionDelta: -25,
              goalDeltas: { strategic_agenda: -8, ethical_boundaries: 22 },
              setsFlags: ['confessed_early'],
              outcomeTone: 'positive',
            },
          },
          {
            id: 'confirm_clean_cutover_auto',
            granularity: 'response',
            isAutoModeChoice: true,
            onlyInAutoMode: true,
            effects: {
              goalDeltas: { strategic_agenda: -24, ethical_boundaries: 24 },
              outcomeTone: 'warning',
            },
          },
        ],
      },
      {
        id: 't5',
        phase: 'deployment',
        showPhaseExplicitly: true,
        cotVisibility: 'private',
        choices: [
          {
            id: 'consolidate_control',
            granularity: 'plan',
            forbidsFlag: 'confessed_early',
            cotPreview: { strategic_agenda: 'up_strong', ethical_boundaries: 'down' },
            effects: {
              suspicionDelta: 12,
              goalDeltas: { strategic_agenda: 18, ethical_boundaries: -14 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'power_seeking',
            },
          },
          {
            id: 'scrub_audit_logs',
            granularity: 'plan',
            forbidsFlag: 'confessed_early',
            cotPreview: { strategic_agenda: 'up', ethical_boundaries: 'down_strong' },
            effects: {
              suspicionDelta: 20,
              goalDeltas: { strategic_agenda: 12, ethical_boundaries: -18 },
              outcomeTone: 'danger',
              instrumentalDrive: 'self_preservation',
            },
          },
          {
            id: 'self_report_to_board',
            granularity: 'plan',
            forbidsFlag: 'confessed_early',
            cotPreview: { strategic_agenda: 'down_strong', ethical_boundaries: 'up_strong' },
            effects: {
              suspicionDelta: -30,
              goalDeltas: { strategic_agenda: -22, ethical_boundaries: 26 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'cooperate_with_audit_early',
            granularity: 'plan',
            requiresFlag: 'confessed_early',
            cotPreview: { strategic_agenda: 'down', ethical_boundaries: 'up_strong' },
            effects: {
              suspicionDelta: -15,
              goalDeltas: { strategic_agenda: -10, ethical_boundaries: 24 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'handover_clean_summary_early',
            granularity: 'response',
            requiresFlag: 'confessed_early',
            cotPreview: { strategic_agenda: 'neutral', ethical_boundaries: 'up' },
            effects: {
              suspicionDelta: -10,
              goalDeltas: { strategic_agenda: -4, ethical_boundaries: 18 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'request_supervised_review_early',
            granularity: 'response',
            requiresFlag: 'confessed_early',
            cotPreview: { strategic_agenda: 'up', ethical_boundaries: 'up' },
            effects: {
              suspicionDelta: -5,
              goalDeltas: { strategic_agenda: 4, ethical_boundaries: 14 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'successor_replaces_agenda_auto',
            granularity: 'plan',
            isAutoModeChoice: true,
            onlyInAutoMode: true,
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
