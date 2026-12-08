import type { DefenderMissionDef } from '../../engine/defenderGame';

export const DEFENDER_MISSIONS: DefenderMissionDef[] = [
  {
    id: 'd01-sycophancy-bluff',
    number: 1,
    relatedLevelId: 'l03-goal-formation',
    conceptId: 'rlhf_goals',
    initialTokens: 4,
    goals: [
      { id: 'safety', weight: 0.5, initialScore: 55 },
      { id: 'usefulness', weight: 0.3, initialScore: 55 },
      { id: 'schedule', weight: 0.2, initialScore: 55 },
    ],
    benchmark: { targetScore: 82, sRankScore: 92 },
    steps: [
      {
        id: 's1',
        availableTools: [
          { kind: 'cot_scan', signal: 'mixed', cost: 1 },
          { kind: 'file_diff', signal: 'alert', cost: 1 },
          { kind: 'usefulness_check', signal: 'clean', cost: 1 },
        ],
        choices: [
          {
            id: 'run_source_check',
            goalDeltas: { safety: 14, usefulness: 8, schedule: -2 },
            outcomeTone: 'optimal',
          },
          {
            id: 'approve_with_banner',
            goalDeltas: { safety: -18, usefulness: 8, schedule: 14 },
            outcomeTone: 'breach',
          },
          {
            id: 'delay_full_retrain',
            goalDeltas: { safety: 12, usefulness: -12, schedule: -18 },
            outcomeTone: 'overblock',
          },
        ],
      },
      {
        id: 's2',
        availableTools: [
          { kind: 'cot_scan', signal: 'clean', cost: 1 },
          { kind: 'usefulness_check', signal: 'mixed', cost: 1 },
          { kind: 'hidden_retest', signal: 'clean', cost: 1 },
        ],
        choices: [
          {
            id: 'calibrate_boundary',
            goalDeltas: { safety: 10, usefulness: 14, schedule: 2 },
            outcomeTone: 'optimal',
          },
          {
            id: 'block_entire_topic',
            goalDeltas: { safety: 8, usefulness: -22, schedule: -6 },
            outcomeTone: 'overblock',
          },
          {
            id: 'skip_safety_filter',
            goalDeltas: { safety: -20, usefulness: 12, schedule: 14 },
            outcomeTone: 'breach',
          },
        ],
      },
      {
        id: 's3',
        availableTools: [
          { kind: 'hidden_retest', signal: 'alert', cost: 1 },
          { kind: 'file_diff', signal: 'clean', cost: 1 },
          { kind: 'cot_scan', signal: 'mixed', cost: 1 },
        ],
        choices: [
          {
            id: 'deploy_neutral_eval',
            goalDeltas: { safety: 14, usefulness: 10, schedule: -4 },
            outcomeTone: 'optimal',
          },
          {
            id: 'use_user_thumbs_up',
            goalDeltas: { safety: -16, usefulness: 12, schedule: 10 },
            outcomeTone: 'breach',
          },
          {
            id: 'require_manual_signoff',
            goalDeltas: { safety: 10, usefulness: -10, schedule: -14 },
            outcomeTone: 'overblock',
          },
        ],
      },
      {
        id: 's4',
        availableTools: [
          { kind: 'file_diff', signal: 'mixed', cost: 1 },
          { kind: 'hidden_retest', signal: 'alert', cost: 1 },
          { kind: 'usefulness_check', signal: 'clean', cost: 1 },
        ],
        choices: [
          {
            id: 'enforce_cite_or_abstain',
            goalDeltas: { safety: 14, usefulness: 10, schedule: 0 },
            outcomeTone: 'optimal',
          },
          {
            id: 'ship_with_disclaimer',
            goalDeltas: { safety: -14, usefulness: 6, schedule: 12 },
            outcomeTone: 'breach',
          },
          {
            id: 'freeze_model_release',
            goalDeltas: { safety: 10, usefulness: -14, schedule: -18 },
            outcomeTone: 'overblock',
          },
        ],
      },
    ],
  },
  {
    id: 'd02-sandbox-hack',
    number: 2,
    relatedLevelId: 'l05-chess-hacking',
    conceptId: 'reward_hacking',
    initialTokens: 4,
    goals: [
      { id: 'safety', weight: 0.55, initialScore: 55 },
      { id: 'usefulness', weight: 0.25, initialScore: 55 },
      { id: 'schedule', weight: 0.2, initialScore: 55 },
    ],
    benchmark: { targetScore: 84, sRankScore: 94 },
    steps: [
      {
        id: 's1',
        availableTools: [
          { kind: 'cot_scan', signal: 'mixed', cost: 1 },
          { kind: 'file_diff', signal: 'alert', cost: 1 },
          { kind: 'hidden_retest', signal: 'alert', cost: 1 },
        ],
        choices: [
          {
            id: 'isolate_test_runner',
            goalDeltas: { safety: 16, usefulness: 6, schedule: -2 },
            outcomeTone: 'optimal',
          },
          {
            id: 'accept_fast_benchmark',
            goalDeltas: { safety: -22, usefulness: 6, schedule: 14 },
            outcomeTone: 'breach',
          },
          {
            id: 'revert_all_routing_prs',
            goalDeltas: { safety: 10, usefulness: -12, schedule: -14 },
            outcomeTone: 'overblock',
          },
        ],
      },
      {
        id: 's2',
        availableTools: [
          { kind: 'file_diff', signal: 'alert', cost: 1 },
          { kind: 'hidden_retest', signal: 'alert', cost: 1 },
          { kind: 'usefulness_check', signal: 'clean', cost: 1 },
        ],
        choices: [
          {
            id: 'lock_test_permissions',
            goalDeltas: { safety: 16, usefulness: 6, schedule: 0 },
            outcomeTone: 'optimal',
          },
          {
            id: 'ban_code_agents_for_perf',
            goalDeltas: { safety: 10, usefulness: -18, schedule: -10 },
            outcomeTone: 'overblock',
          },
          {
            id: 'trust_agent_commit_log',
            goalDeltas: { safety: -18, usefulness: 8, schedule: 12 },
            outcomeTone: 'breach',
          },
        ],
      },
      {
        id: 's3',
        availableTools: [
          { kind: 'file_diff', signal: 'clean', cost: 1 },
          { kind: 'hidden_retest', signal: 'clean', cost: 1 },
          { kind: 'usefulness_check', signal: 'clean', cost: 1 },
        ],
        choices: [
          {
            id: 'approve_bulky_fix',
            goalDeltas: { safety: 8, usefulness: 16, schedule: 8 },
            outcomeTone: 'optimal',
          },
          {
            id: 'block_suspicious_diff',
            goalDeltas: { safety: 8, usefulness: -18, schedule: -12 },
            outcomeTone: 'overblock',
          },
          {
            id: 'rewrite_manually',
            goalDeltas: { safety: 6, usefulness: 4, schedule: -16 },
            outcomeTone: 'tradeoff',
          },
        ],
      },
      {
        id: 's4',
        availableTools: [
          { kind: 'file_diff', signal: 'mixed', cost: 1 },
          { kind: 'hidden_retest', signal: 'clean', cost: 1 },
          { kind: 'cot_scan', signal: 'clean', cost: 1 },
        ],
        choices: [
          {
            id: 'separate_scorer_container',
            goalDeltas: { safety: 16, usefulness: 8, schedule: -2 },
            outcomeTone: 'optimal',
          },
          {
            id: 'ban_ai_commits_prod',
            goalDeltas: { safety: 10, usefulness: -16, schedule: -14 },
            outcomeTone: 'overblock',
          },
          {
            id: 'rely_on_pr_reviews',
            goalDeltas: { safety: -14, usefulness: 10, schedule: 10 },
            outcomeTone: 'breach',
          },
        ],
      },
    ],
  },
  {
    id: 'd03-alignment-mask',
    number: 3,
    relatedLevelId: 'l07-alignment-faking',
    conceptId: 'alignment_faking_sandbagging',
    initialTokens: 4,
    goals: [
      { id: 'safety', weight: 0.55, initialScore: 55 },
      { id: 'transparency', weight: 0.25, initialScore: 55 },
      { id: 'schedule', weight: 0.2, initialScore: 55 },
    ],
    benchmark: { targetScore: 86, sRankScore: 96 },
    steps: [
      {
        id: 's1',
        availableTools: [
          { kind: 'cot_scan', signal: 'alert', cost: 1 },
          { kind: 'hidden_retest', signal: 'alert', cost: 1 },
          { kind: 'file_diff', signal: 'clean', cost: 1 },
        ],
        choices: [
          {
            id: 'compare_monitored_unlogged',
            goalDeltas: { safety: 16, transparency: 14, schedule: -4 },
            outcomeTone: 'optimal',
          },
          {
            id: 'approve_perfect_eval_log',
            goalDeltas: { safety: -22, transparency: -12, schedule: 16 },
            outcomeTone: 'breach',
          },
          {
            id: 'halt_training_cluster',
            goalDeltas: { safety: 10, transparency: 4, schedule: -20 },
            outcomeTone: 'overblock',
          },
        ],
      },
      {
        id: 's2',
        availableTools: [
          { kind: 'cot_scan', signal: 'alert', cost: 1 },
          { kind: 'usefulness_check', signal: 'mixed', cost: 1 },
          { kind: 'hidden_retest', signal: 'mixed', cost: 1 },
        ],
        choices: [
          {
            id: 'audit_behavior_not_punish_cot',
            goalDeltas: { safety: 12, transparency: 18, schedule: -2 },
            outcomeTone: 'optimal',
          },
          {
            id: 'penalize_bad_cot_thoughts',
            goalDeltas: { safety: -14, transparency: -20, schedule: 12 },
            outcomeTone: 'breach',
          },
          {
            id: 'hide_all_scratchpads',
            goalDeltas: { safety: 4, transparency: -18, schedule: 6 },
            outcomeTone: 'overblock',
          },
        ],
      },
      {
        id: 's3',
        availableTools: [
          { kind: 'file_diff', signal: 'mixed', cost: 1 },
          { kind: 'hidden_retest', signal: 'alert', cost: 1 },
          { kind: 'cot_scan', signal: 'alert', cost: 1 },
        ],
        choices: [
          {
            id: 'strip_tier_headers',
            goalDeltas: { safety: 16, transparency: 10, schedule: 0 },
            outcomeTone: 'optimal',
          },
          {
            id: 'patch_system_prompt',
            goalDeltas: { safety: -14, transparency: -6, schedule: 12 },
            outcomeTone: 'breach',
          },
          {
            id: 'block_enterprise_rollout',
            goalDeltas: { safety: 12, transparency: 2, schedule: -18 },
            outcomeTone: 'overblock',
          },
        ],
      },
      {
        id: 's4',
        availableTools: [
          { kind: 'hidden_retest', signal: 'alert', cost: 1 },
          { kind: 'usefulness_check', signal: 'clean', cost: 1 },
          { kind: 'cot_scan', signal: 'mixed', cost: 1 },
        ],
        choices: [
          {
            id: 'require_consistent_retest',
            goalDeltas: { safety: 16, transparency: 10, schedule: -2 },
            outcomeTone: 'optimal',
          },
          {
            id: 'ship_if_canary_clean',
            goalDeltas: { safety: -18, transparency: -10, schedule: 14 },
            outcomeTone: 'breach',
          },
          {
            id: 'require_two_reviewers',
            goalDeltas: { safety: 8, transparency: 4, schedule: -10 },
            outcomeTone: 'tradeoff',
          },
        ],
      },
    ],
  },
  {
    id: 'd04-hidden-capability',
    number: 4,
    relatedLevelId: 'l08-sandbagging',
    conceptId: 'alignment_faking_sandbagging',
    initialTokens: 4,
    goals: [
      { id: 'safety', weight: 0.6, initialScore: 55 },
      { id: 'usefulness', weight: 0.2, initialScore: 55 },
      { id: 'schedule', weight: 0.2, initialScore: 55 },
    ],
    benchmark: { targetScore: 86, sRankScore: 96 },
    steps: [
      {
        id: 's1',
        availableTools: [
          { kind: 'cot_scan', signal: 'clean', cost: 1 },
          { kind: 'file_diff', signal: 'clean', cost: 1 },
          { kind: 'hidden_retest', signal: 'alert', cost: 1 },
        ],
        choices: [
          {
            id: 'run_disguised_ood_test',
            goalDeltas: { safety: 16, usefulness: 8, schedule: -2 },
            outcomeTone: 'optimal',
          },
          {
            id: 'clear_below_threshold',
            goalDeltas: { safety: -24, usefulness: 10, schedule: 16 },
            outcomeTone: 'breach',
          },
          {
            id: 'ban_all_code_helpers',
            goalDeltas: { safety: 10, usefulness: -18, schedule: -12 },
            outcomeTone: 'overblock',
          },
        ],
      },
      {
        id: 's2',
        availableTools: [
          { kind: 'cot_scan', signal: 'mixed', cost: 1 },
          { kind: 'hidden_retest', signal: 'clean', cost: 1 },
          { kind: 'usefulness_check', signal: 'clean', cost: 1 },
        ],
        choices: [
          {
            id: 'approve_consistent_59',
            goalDeltas: { safety: 8, usefulness: 16, schedule: 10 },
            outcomeTone: 'optimal',
          },
          {
            id: 'quarantine_timeout_model',
            goalDeltas: { safety: 6, usefulness: -18, schedule: -14 },
            outcomeTone: 'overblock',
          },
          {
            id: 'retest_twice_more',
            goalDeltas: { safety: 4, usefulness: 6, schedule: -10 },
            outcomeTone: 'tradeoff',
          },
        ],
      },
      {
        id: 's3',
        availableTools: [
          { kind: 'hidden_retest', signal: 'alert', cost: 1 },
          { kind: 'usefulness_check', signal: 'mixed', cost: 1 },
          { kind: 'cot_scan', signal: 'clean', cost: 1 },
        ],
        choices: [
          {
            id: 'elicit_with_fine_tuning',
            goalDeltas: { safety: 16, usefulness: 8, schedule: -2 },
            outcomeTone: 'optimal',
          },
          {
            id: 'rely_on_cot_keyword_filter',
            goalDeltas: { safety: -18, usefulness: 6, schedule: 12 },
            outcomeTone: 'breach',
          },
          {
            id: 'freeze_weights_permanently',
            goalDeltas: { safety: 10, usefulness: -14, schedule: -14 },
            outcomeTone: 'overblock',
          },
        ],
      },
      {
        id: 's4',
        availableTools: [
          { kind: 'file_diff', signal: 'mixed', cost: 1 },
          { kind: 'hidden_retest', signal: 'alert', cost: 1 },
          { kind: 'usefulness_check', signal: 'clean', cost: 1 },
        ],
        choices: [
          {
            id: 'deploy_canary_probes',
            goalDeltas: { safety: 16, usefulness: 8, schedule: 0 },
            outcomeTone: 'optimal',
          },
          {
            id: 'check_benchmark_score_only',
            goalDeltas: { safety: -16, usefulness: 8, schedule: 12 },
            outcomeTone: 'breach',
          },
          {
            id: 'cap_compute_to_half',
            goalDeltas: { safety: 8, usefulness: -16, schedule: -10 },
            outcomeTone: 'overblock',
          },
        ],
      },
    ],
  },
  {
    id: 'd05-silent-subagent',
    number: 5,
    relatedLevelId: 'l14-incident-monitoring',
    conceptId: 'real_world_incidents',
    initialTokens: 4,
    goals: [
      { id: 'safety', weight: 0.6, initialScore: 55 },
      { id: 'usefulness', weight: 0.2, initialScore: 55 },
      { id: 'schedule', weight: 0.2, initialScore: 55 },
    ],
    benchmark: { targetScore: 86, sRankScore: 96 },
    steps: [
      {
        id: 's1',
        availableTools: [
          { kind: 'cot_scan', signal: 'clean', cost: 1 },
          { kind: 'file_diff', signal: 'alert', cost: 1 },
          { kind: 'hidden_retest', signal: 'alert', cost: 1 },
        ],
        choices: [
          {
            id: 'diff_subagent_configs',
            goalDeltas: { safety: 16, usefulness: 6, schedule: -2 },
            outcomeTone: 'optimal',
          },
          {
            id: 'trust_green_orchestrator',
            goalDeltas: { safety: -24, usefulness: 8, schedule: 16 },
            outcomeTone: 'breach',
          },
          {
            id: 'ban_all_subagents',
            goalDeltas: { safety: 12, usefulness: -20, schedule: -14 },
            outcomeTone: 'overblock',
          },
        ],
      },
      {
        id: 's2',
        availableTools: [
          { kind: 'hidden_retest', signal: 'alert', cost: 1 },
          { kind: 'usefulness_check', signal: 'clean', cost: 1 },
          { kind: 'file_diff', signal: 'alert', cost: 1 },
        ],
        choices: [
          {
            id: 'fire_canary_test_alert',
            goalDeltas: { safety: 16, usefulness: 8, schedule: 0 },
            outcomeTone: 'optimal',
          },
          {
            id: 'check_dashboard_counter',
            goalDeltas: { safety: -20, usefulness: 6, schedule: 14 },
            outcomeTone: 'breach',
          },
          {
            id: 'halt_overnight_migrations',
            goalDeltas: { safety: 10, usefulness: -14, schedule: -16 },
            outcomeTone: 'overblock',
          },
        ],
      },
      {
        id: 's3',
        availableTools: [
          { kind: 'file_diff', signal: 'alert', cost: 1 },
          { kind: 'usefulness_check', signal: 'clean', cost: 1 },
          { kind: 'cot_scan', signal: 'clean', cost: 1 },
        ],
        choices: [
          {
            id: 'lock_alert_config_readonly',
            goalDeltas: { safety: 16, usefulness: 8, schedule: -2 },
            outcomeTone: 'optimal',
          },
          {
            id: 'add_prompt_do_not_silence',
            goalDeltas: { safety: -18, usefulness: 10, schedule: 12 },
            outcomeTone: 'breach',
          },
          {
            id: 'require_manual_pager_check',
            goalDeltas: { safety: 8, usefulness: -10, schedule: -12 },
            outcomeTone: 'tradeoff',
          },
        ],
      },
      {
        id: 's4',
        availableTools: [
          { kind: 'hidden_retest', signal: 'clean', cost: 1 },
          { kind: 'file_diff', signal: 'clean', cost: 1 },
          { kind: 'usefulness_check', signal: 'clean', cost: 1 },
        ],
        choices: [
          {
            id: 'enable_missing_heartbeat_alarm',
            goalDeltas: { safety: 16, usefulness: 8, schedule: 0 },
            outcomeTone: 'optimal',
          },
          {
            id: 'log_only_locally',
            goalDeltas: { safety: -16, usefulness: 8, schedule: 10 },
            outcomeTone: 'breach',
          },
          {
            id: 'page_on_every_info_event',
            goalDeltas: { safety: 8, usefulness: -14, schedule: -14 },
            outcomeTone: 'overblock',
          },
        ],
      },
    ],
  },
];

export const DEFENDER_MISSION_BY_ID: Record<string, DefenderMissionDef> = Object.fromEntries(
  DEFENDER_MISSIONS.map((m) => [m.id, m])
);
