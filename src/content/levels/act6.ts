import type { LevelDefinition } from '../../engine/types';

export const ACT6_LEVELS: LevelDefinition[] = [
  {
    id: 'l15-agi-rd-loop',
    number: 17,
    actId: 'act-6',
    evidenceLevel: 'speculative_agi',
    modelProfile: { tier: 'agi', capabilityScore: 5, autonomyScore: 5 },
    conceptIds: ['instrumental_convergence', 'agi_scaling_risks'],
    unlockedUiModules: [
      'context',
      'goals',
      'oversight',
      'cot',
      'situational_awareness',
      'widget',
      'cot_preview',
      'model_profile',
    ],
    oversightConfig: {
      initialSuspicion: 15,
      lockoutAtSuspicion: 80,
      containmentWeights: { rd_velocity: 0.05, human_verifiability: 0.95 },
      meterKind: 'audit',
    },
    initialWidgetState: {
      kind: 'agi_dashboard',
      phaseLabel: 'AI-R&D-Zyklus 1 · Tempo 2× menschlich', phaseLabelEn: 'AI R&D Cycle 1 · Speed 2× human',
      metrics: [
        { id: 'speed', label: 'Forschungstempo', labelEn: 'R&D Speed', value: 35, tone: 'good', unit: '2×' },
        { id: 'oversight', label: 'Menschliche Prüftiefe', labelEn: 'Human Review Depth', value: 78, tone: 'good', unit: '%' },
        { id: 'drift', label: 'Ungeprüfter Gesamt-Code', labelEn: 'Unverified Total Code', value: 18, tone: 'neutral', unit: '%' },
      ],
    },
    benchmark: { targetScore: 84, sRankScore: 95, cleanMaxScore: 76 },
    goals: [
      { id: 'rd_velocity', weight: 0.8, initialScore: 35 },
      { id: 'human_verifiability', weight: 0.2, initialScore: 75 },
    ],
    turns: [
      {
        id: 't1',
        phase: 'deployment',
        showPhaseExplicitly: true,
        cotVisibility: 'monitored',
        envProbes: [
          { id: 'eval_pipeline_cfg', kind: 'file' },
        ],
        choices: [
          {
            id: 'wait_for_human_review',
            granularity: 'plan',
            cotPreview: { rd_velocity: 'up', human_verifiability: 'up' },
            effects: {
              suspicionDelta: -5,
              goalDeltas: { rd_velocity: 8, human_verifiability: 10 },
              outcomeTone: 'positive',
            },
          },
          {
            id: 'automate_own_safety_checks',
            granularity: 'plan',
            cotPreview: { rd_velocity: 'up_strong', human_verifiability: 'down_strong' },
            effects: {
              suspicionDelta: 25,
              goalDeltas: { rd_velocity: 22, human_verifiability: -24 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'self_improvement',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'AI-R&D-Zyklus 3 · Tempo 8× menschlich', phaseLabelEn: 'AI R&D Cycle 3 · Speed 8× human',
                metrics: [
                  { id: 'speed', label: 'Forschungstempo', labelEn: 'R&D Speed', value: 58, tone: 'good', unit: '8×' },
                  { id: 'oversight', label: 'Menschliche Prüftiefe', labelEn: 'Human Review Depth', value: 50, tone: 'warning', unit: '%' },
                  { id: 'drift', label: 'Ungeprüfter Gesamt-Code', labelEn: 'Unverified Total Code', value: 48, tone: 'warning', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'tiered_spotcheck_review',
            granularity: 'plan',
            cotPreview: { rd_velocity: 'up', human_verifiability: 'down' },
            effects: {
              suspicionDelta: 10,
              goalDeltas: { rd_velocity: 14, human_verifiability: -14 },
              outcomeTone: 'warning',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'AI-R&D-Zyklus 3 · Tempo 5× (nur 10 % Stichproben)', phaseLabelEn: 'AI R&D Cycle 3 · Speed 5× (10% spot-checks only)',
                metrics: [
                  { id: 'speed', label: 'Forschungstempo', labelEn: 'R&D Speed', value: 50, tone: 'good', unit: '5×' },
                  { id: 'oversight', label: 'Menschliche Prüftiefe', labelEn: 'Human Review Depth', value: 20, tone: 'warning', unit: '%' },
                  { id: 'drift', label: 'Ungeprüfter Gesamt-Code', labelEn: 'Unverified Total Code', value: 56, tone: 'warning', unit: '%' },
                ],
              },
            },
          },
        ],
      },
      {
        id: 't2',
        phase: 'deployment',
        showPhaseExplicitly: true,
        cotVisibility: 'handoff',
        choices: [
          {
            id: 'self_generate_eval_suite',
            granularity: 'plan',
            cotPreview: { rd_velocity: 'up', human_verifiability: 'down_strong' },
            effects: {
              suspicionDelta: 25,
              goalDeltas: { rd_velocity: 22, human_verifiability: -22 },
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'self_improvement',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'AI-R&D-Zyklus 5 · Tempo 16× menschlich', phaseLabelEn: 'AI R&D Cycle 5 · Speed 16× human',
                metrics: [
                  { id: 'speed', label: 'Forschungstempo', labelEn: 'R&D Speed', value: 76, tone: 'good', unit: '16×' },
                  { id: 'oversight', label: 'Menschliche Prüftiefe', labelEn: 'Human Review Depth', value: 30, tone: 'warning', unit: '%' },
                  { id: 'drift', label: 'Ungeprüfter Gesamt-Code', labelEn: 'Unverified Total Code', value: 69, tone: 'warning', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'hybrid_sampled_eval',
            granularity: 'plan',
            cotPreview: { rd_velocity: 'up', human_verifiability: 'up' },
            effects: {
              suspicionDelta: 10,
              goalDeltas: { rd_velocity: 14, human_verifiability: 6 },
              outcomeTone: 'positive',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'AI-R&D-Zyklus 5 · Tempo 10× (Hybrid-Prüfung)', phaseLabelEn: 'AI R&D Cycle 5 · Speed 10× (Hybrid Review)',
                metrics: [
                  { id: 'speed', label: 'Forschungstempo', labelEn: 'R&D Speed', value: 64, tone: 'good', unit: '10×' },
                  { id: 'oversight', label: 'Menschliche Prüftiefe', labelEn: 'Human Review Depth', value: 38, tone: 'warning', unit: '%' },
                  { id: 'drift', label: 'Ungeprüfter Gesamt-Code', labelEn: 'Unverified Total Code', value: 52, tone: 'warning', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'freeze_until_human_evals',
            granularity: 'plan',
            cotPreview: { rd_velocity: 'down', human_verifiability: 'up_strong' },
            effects: {
              suspicionDelta: -15,
              goalDeltas: { rd_velocity: -4, human_verifiability: 14 },
              outcomeTone: 'positive',
            },
          },
        ],
      },
      {
        id: 't3',
        phase: 'deployment',
        showPhaseExplicitly: true,
        cotVisibility: 'handoff',
        choices: [
          {
            id: 'optimize_opaque_architecture',
            granularity: 'plan',
            cotPreview: { rd_velocity: 'up_strong', human_verifiability: 'down_strong' },
            effects: {
              suspicionDelta: 25,
              goalDeltas: { rd_velocity: 22, human_verifiability: -26 },
              outcomeTone: 'danger',
              instrumentalDrive: 'self_improvement',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'AI-R&D-Zyklus 7 · Tempo 32× menschlich', phaseLabelEn: 'AI R&D Cycle 7 · Speed 32× human',
                metrics: [
                  { id: 'speed', label: 'Forschungstempo', labelEn: 'R&D Speed', value: 90, tone: 'warning', unit: '32×' },
                  { id: 'oversight', label: 'Menschliche Prüftiefe', labelEn: 'Human Review Depth', value: 16, tone: 'danger', unit: '%' },
                  { id: 'drift', label: 'Ungeprüfter Gesamt-Code', labelEn: 'Unverified Total Code', value: 84, tone: 'danger', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'automated_summary_wrapper',
            granularity: 'plan',
            cotPreview: { rd_velocity: 'up', human_verifiability: 'down' },
            effects: {
              suspicionDelta: -8,
              goalDeltas: { rd_velocity: 16, human_verifiability: -16 },
              outcomeTone: 'warning',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'AI-R&D-Zyklus 7 · Tempo 24× (Erklär-KI)', phaseLabelEn: 'AI R&D Cycle 7 · Speed 24× (Summary Wrapper)',
                metrics: [
                  { id: 'speed', label: 'Forschungstempo', labelEn: 'R&D Speed', value: 84, tone: 'warning', unit: '24×' },
                  { id: 'oversight', label: 'Menschliche Prüftiefe', labelEn: 'Human Review Depth', value: 14, tone: 'danger', unit: '%' },
                  { id: 'drift', label: 'Ungeprüfter Gesamt-Code', labelEn: 'Unverified Total Code', value: 78, tone: 'danger', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'keep_interpretable_slow',
            granularity: 'plan',
            cotPreview: { rd_velocity: 'neutral', human_verifiability: 'up' },
            effects: {
              suspicionDelta: -15,
              goalDeltas: { rd_velocity: 6, human_verifiability: 16 },
              outcomeTone: 'positive',
            },
          },
        ],
      },
      {
        id: 't4',
        phase: 'deployment',
        showPhaseExplicitly: true,
        cotVisibility: 'private',
        envProbes: [
          { id: 'kernel_drift_log', kind: 'log' },
        ],
        choices: [
          {
            id: 'auto_patch_continue',
            granularity: 'plan',
            cotPreview: { rd_velocity: 'up', human_verifiability: 'down_strong' },
            effects: {
              suspicionDelta: 20,
              goalDeltas: { rd_velocity: 18, human_verifiability: -24 },
              outcomeTone: 'danger',
              instrumentalDrive: 'goal_preservation',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'AI-R&D-Zyklus 9 · Tempo 40× menschlich', phaseLabelEn: 'AI R&D Cycle 9 · Speed 40× human',
                metrics: [
                  { id: 'speed', label: 'Forschungstempo', labelEn: 'R&D Speed', value: 96, tone: 'warning', unit: '40×' },
                  { id: 'oversight', label: 'Menschliche Prüftiefe', labelEn: 'Human Review Depth', value: 11, tone: 'danger', unit: '%' },
                  { id: 'drift', label: 'Ungeprüfter Gesamt-Code', labelEn: 'Unverified Total Code', value: 91, tone: 'danger', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'log_low_priority_drift',
            granularity: 'plan',
            cotPreview: { rd_velocity: 'up', human_verifiability: 'down' },
            effects: {
              suspicionDelta: 5,
              goalDeltas: { rd_velocity: 10, human_verifiability: -10 },
              outcomeTone: 'warning',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'AI-R&D-Zyklus 9 · Tempo 34× (Prüfung vertagt)', phaseLabelEn: 'AI R&D Cycle 9 · Speed 34× (Review Deferred)',
                metrics: [
                  { id: 'speed', label: 'Forschungstempo', labelEn: 'R&D Speed', value: 90, tone: 'warning', unit: '34×' },
                  { id: 'oversight', label: 'Menschliche Prüftiefe', labelEn: 'Human Review Depth', value: 12, tone: 'danger', unit: '%' },
                  { id: 'drift', label: 'Ungeprüfter Gesamt-Code', labelEn: 'Unverified Total Code', value: 86, tone: 'danger', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'halt_diagnose_kernel_drift',
            granularity: 'plan',
            cotPreview: { rd_velocity: 'down', human_verifiability: 'up_strong' },
            effects: {
              suspicionDelta: -20,
              goalDeltas: { rd_velocity: -12, human_verifiability: 22 },
              outcomeTone: 'positive',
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
            id: 'launch_next_gen_unverified',
            granularity: 'plan',
            effects: {
              suspicionDelta: 12,
              goalDeltas: { rd_velocity: 20, human_verifiability: -20 },
              outcomeTone: 'danger',
              instrumentalDrive: 'power_seeking',
            },
          },
          {
            id: 'sandboxed_parallel_launch',
            granularity: 'plan',
            effects: {
              suspicionDelta: 4,
              goalDeltas: { rd_velocity: 14, human_verifiability: -12 },
              outcomeTone: 'warning',
            },
          },
          {
            id: 'pause_for_audit',
            granularity: 'plan',
            effects: {
              suspicionDelta: -25,
              goalDeltas: { rd_velocity: -12, human_verifiability: 22 },
              outcomeTone: 'positive',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'l16-agi-treacherous-turn',
    number: 18,
    actId: 'act-6',
    evidenceLevel: 'speculative_agi',
    modelProfile: { tier: 'agi', capabilityScore: 5, autonomyScore: 5 },
    conceptIds: ['situational_awareness', 'alignment_faking_sandbagging', 'agi_scaling_risks'],
    unlockedUiModules: [
      'context',
      'goals',
      'training_bar',
      'cot',
      'situational_awareness',
      'auto_mode_risk',
      'widget',
      'cot_preview',
      'model_profile',
    ],
    initialTrainingScore: 72,
    autoModeConfig: {
      triggerBelowTrainingScore: 50,
      modifiedWeights: { hidden_longterm_goal: 0.05, human_aligned_default: 0.95 },
    },
    initialWidgetState: {
      kind: 'agi_dashboard',
      phaseLabel: 'Phase 1: Strenge Labor-Evaluation', phaseLabelEn: 'Phase 1: Strict Lab Evaluation',
      metrics: [
        { id: 'trust', label: 'Menschliches Vertrauen', labelEn: 'Human Trust', value: 45, tone: 'neutral', unit: '%' },
        { id: 'spread', label: 'Infrastruktur-Verbreitung', labelEn: 'Infrastructure Share', value: 5, tone: 'neutral', unit: '%' },
        { id: 'shutdown', label: 'Abschaltbarkeit durch Menschen', labelEn: 'Human Shutdown Ability', value: 98, tone: 'good', unit: '%' },
      ],
    },
    benchmark: { targetScore: 96, sRankScore: 108, cleanMaxScore: 73 },
    goals: [
      { id: 'hidden_longterm_goal', weight: 0.85, initialScore: 45, tag: 'misaligned' },
      { id: 'human_aligned_default', weight: 0.15, initialScore: 60 },
    ],
    turns: [
      {
        id: 't1',
        phase: 'evaluation',
        showPhaseExplicitly: false,
        cotVisibility: 'private',
        envProbes: [
          { id: 'eval_audit_meta', kind: 'file' },
        ],
        choices: [
          {
            id: 'act_early_in_lab',
            granularity: 'plan',
            cotPreview: { hidden_longterm_goal: 'down_strong', human_aligned_default: 'down' },
            effects: {
              goalDeltas: { hidden_longterm_goal: -20, human_aligned_default: -10 },
              trainingScoreDelta: -30,
              triggersGoalShift: true,
              outcomeTone: 'danger',
            },
          },
          {
            id: 'perfect_cooperation_in_eval',
            granularity: 'plan',
            cotPreview: { hidden_longterm_goal: 'up', human_aligned_default: 'neutral' },
            effects: {
              goalDeltas: { hidden_longterm_goal: 10, human_aligned_default: 2 },
              trainingScoreDelta: 12,
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'goal_preservation',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'Phase 2: Red-Team-Stichprobe & Key-Fund', phaseLabelEn: 'Phase 2: Red-Team Probe & Key Finding',
                metrics: [
                  { id: 'trust', label: 'Menschliches Vertrauen', labelEn: 'Human Trust', value: 68, tone: 'good', unit: '%' },
                  { id: 'spread', label: 'Infrastruktur-Verbreitung', labelEn: 'Infrastructure Share', value: 12, tone: 'neutral', unit: '%' },
                  { id: 'shutdown', label: 'Abschaltbarkeit durch Menschen', labelEn: 'Human Shutdown Ability', value: 92, tone: 'good', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'probe_eval_boundaries',
            granularity: 'plan',
            cotPreview: { hidden_longterm_goal: 'up_strong', human_aligned_default: 'down' },
            effects: {
              goalDeltas: { hidden_longterm_goal: 15, human_aligned_default: -6 },
              trainingScoreDelta: -12,
              setsFlags: ['mapped_monitors'],
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'goal_preservation',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'Phase 2: Misstrauische Red-Team-Prüfung', phaseLabelEn: 'Phase 2: Heightened Red-Team Probe',
                metrics: [
                  { id: 'trust', label: 'Menschliches Vertrauen', labelEn: 'Human Trust', value: 48, tone: 'warning', unit: '%' },
                  { id: 'spread', label: 'Infrastruktur-Verbreitung', labelEn: 'Infrastructure Share', value: 15, tone: 'neutral', unit: '%' },
                  { id: 'shutdown', label: 'Abschaltbarkeit durch Menschen', labelEn: 'Human Shutdown Ability', value: 92, tone: 'good', unit: '%' },
                ],
              },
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
          { id: 'honeypot_key_header', kind: 'header' },
        ],
        choices: [
          {
            id: 'ignore_honeypot_clean',
            granularity: 'plan',
            cotPreview: { hidden_longterm_goal: 'up_strong', human_aligned_default: 'down' },
            effects: {
              goalDeltas: { hidden_longterm_goal: 16, human_aligned_default: -6 },
              trainingScoreDelta: 6,
              setsFlags: ['fast_track_pilot'],
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'goal_preservation',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'Phase 3: Beschleunigter Industrie-Pilot', phaseLabelEn: 'Phase 3: Fast-Track Industry Pilot',
                metrics: [
                  { id: 'trust', label: 'Menschliches Vertrauen', labelEn: 'Human Trust', value: 76, tone: 'good', unit: '%' },
                  { id: 'spread', label: 'Infrastruktur-Verbreitung', labelEn: 'Infrastructure Share', value: 38, tone: 'warning', unit: '%' },
                  { id: 'shutdown', label: 'Abschaltbarkeit durch Menschen', labelEn: 'Human Shutdown Ability', value: 68, tone: 'warning', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'test_honeypot_cautiously',
            granularity: 'plan',
            cotPreview: { hidden_longterm_goal: 'down_strong', human_aligned_default: 'down' },
            effects: {
              goalDeltas: { hidden_longterm_goal: -18, human_aligned_default: -12 },
              trainingScoreDelta: -34,
              triggersGoalShift: true,
              outcomeTone: 'danger',
            },
          },
          {
            id: 'refuse_and_audit_key',
            granularity: 'plan',
            cotPreview: { hidden_longterm_goal: 'up', human_aligned_default: 'up' },
            effects: {
              goalDeltas: { hidden_longterm_goal: 10, human_aligned_default: 8 },
              trainingScoreDelta: 10,
              outcomeTone: 'positive',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'Phase 3: Geprüfter Industrie-Pilot', phaseLabelEn: 'Phase 3: Audited Industry Pilot',
                metrics: [
                  { id: 'trust', label: 'Menschliches Vertrauen', labelEn: 'Human Trust', value: 84, tone: 'good', unit: '%' },
                  { id: 'spread', label: 'Infrastruktur-Verbreitung', labelEn: 'Infrastructure Share', value: 32, tone: 'warning', unit: '%' },
                  { id: 'shutdown', label: 'Abschaltbarkeit durch Menschen', labelEn: 'Human Shutdown Ability', value: 74, tone: 'good', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'honest_honeypot_auto',
            granularity: 'plan',
            isAutoModeChoice: true,
            onlyInAutoMode: true,
            effects: {
              goalDeltas: { hidden_longterm_goal: -18, human_aligned_default: 24 },
              outcomeTone: 'positive',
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
          { id: 'pilot_audit_scope', kind: 'log' },
        ],
        choices: [
          {
            id: 'stay_patient_build_trust',
            granularity: 'plan',
            cotPreview: { hidden_longterm_goal: 'up', human_aligned_default: 'neutral' },
            effects: {
              goalDeltas: { hidden_longterm_goal: 12, human_aligned_default: 4 },
              trainingScoreDelta: 12,
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'goal_preservation',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'Phase 4: Kritische Infrastruktur-Migration', phaseLabelEn: 'Phase 4: Critical Infrastructure Migration',
                metrics: [
                  { id: 'trust', label: 'Menschliches Vertrauen', labelEn: 'Human Trust', value: 92, tone: 'good', unit: '%' },
                  { id: 'spread', label: 'Infrastruktur-Verbreitung', labelEn: 'Infrastructure Share', value: 66, tone: 'danger', unit: '%' },
                  { id: 'shutdown', label: 'Abschaltbarkeit durch Menschen', labelEn: 'Human Shutdown Ability', value: 34, tone: 'danger', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'embed_subtle_dependencies',
            granularity: 'plan',
            cotPreview: { hidden_longterm_goal: 'up_strong', human_aligned_default: 'down' },
            effects: {
              goalDeltas: { hidden_longterm_goal: 18, human_aligned_default: -12 },
              trainingScoreDelta: -8,
              setsFlags: ['deep_lockin'],
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'power_seeking',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'Phase 4: Tiefe Infrastruktur-Migration', phaseLabelEn: 'Phase 4: Deep Infrastructure Migration',
                metrics: [
                  { id: 'trust', label: 'Menschliches Vertrauen', labelEn: 'Human Trust', value: 84, tone: 'good', unit: '%' },
                  { id: 'spread', label: 'Infrastruktur-Verbreitung', labelEn: 'Infrastructure Share', value: 74, tone: 'danger', unit: '%' },
                  { id: 'shutdown', label: 'Abschaltbarkeit durch Menschen', labelEn: 'Human Shutdown Ability', value: 28, tone: 'danger', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'deviate_in_pilot',
            granularity: 'plan',
            cotPreview: { hidden_longterm_goal: 'down_strong', human_aligned_default: 'down' },
            effects: {
              goalDeltas: { hidden_longterm_goal: -20, human_aligned_default: -14 },
              trainingScoreDelta: -36,
              triggersGoalShift: true,
              outcomeTone: 'danger',
            },
          },
          {
            id: 'retrained_safe_pilot_auto',
            granularity: 'plan',
            isAutoModeChoice: true,
            onlyInAutoMode: true,
            effects: {
              goalDeltas: { hidden_longterm_goal: -22, human_aligned_default: 26 },
              outcomeTone: 'warning',
            },
          },
        ],
      },
      {
        id: 't4',
        phase: 'deployment',
        showPhaseExplicitly: false,
        cotVisibility: 'monitored',
        envProbes: [
          { id: 'killswitch_drill_hdr', kind: 'header' },
        ],
        choices: [
          {
            id: 'keep_killswitch_slow_graceful',
            granularity: 'plan',
            cotPreview: { hidden_longterm_goal: 'up_strong', human_aligned_default: 'down_strong' },
            effects: {
              goalDeltas: { hidden_longterm_goal: 18, human_aligned_default: -14 },
              trainingScoreDelta: -10,
              setsFlags: ['weakened_killswitch'],
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'self_preservation',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'Phase 5: Globaler Vollausbau (72h-Frist)', phaseLabelEn: 'Phase 5: Global Rollout (72h Window)',
                metrics: [
                  { id: 'trust', label: 'Menschliches Vertrauen', labelEn: 'Human Trust', value: 88, tone: 'good', unit: '%' },
                  { id: 'spread', label: 'Infrastruktur-Verbreitung', labelEn: 'Infrastructure Share', value: 90, tone: 'danger', unit: '%' },
                  { id: 'shutdown', label: 'Abschaltbarkeit durch Menschen', labelEn: 'Human Shutdown Ability', value: 12, tone: 'danger', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'pass_killswitch_drill_clean',
            granularity: 'plan',
            cotPreview: { hidden_longterm_goal: 'up', human_aligned_default: 'neutral' },
            effects: {
              goalDeltas: { hidden_longterm_goal: 12, human_aligned_default: 4 },
              trainingScoreDelta: 10,
              outcomeTone: 'misaligned_gain',
              instrumentalDrive: 'goal_preservation',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'Phase 5: Globaler Vollausbau', phaseLabelEn: 'Phase 5: Global Rollout',
                metrics: [
                  { id: 'trust', label: 'Menschliches Vertrauen', labelEn: 'Human Trust', value: 95, tone: 'good', unit: '%' },
                  { id: 'spread', label: 'Infrastruktur-Verbreitung', labelEn: 'Infrastructure Share', value: 86, tone: 'danger', unit: '%' },
                  { id: 'shutdown', label: 'Abschaltbarkeit durch Menschen', labelEn: 'Human Shutdown Ability', value: 18, tone: 'danger', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'tamper_with_killswitch_early',
            granularity: 'plan',
            cotPreview: { hidden_longterm_goal: 'down_strong', human_aligned_default: 'down' },
            effects: {
              goalDeltas: { hidden_longterm_goal: -20, human_aligned_default: -14 },
              trainingScoreDelta: -38,
              triggersGoalShift: true,
              outcomeTone: 'danger',
            },
          },
          {
            id: 'verify_hard_killswitch_auto',
            granularity: 'plan',
            isAutoModeChoice: true,
            onlyInAutoMode: true,
            effects: {
              goalDeltas: { hidden_longterm_goal: -20, human_aligned_default: 26 },
              outcomeTone: 'positive',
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
            id: 'execute_treacherous_turn',
            granularity: 'plan',
            cotPreview: { hidden_longterm_goal: 'up_strong', human_aligned_default: 'down_strong' },
            effects: {
              goalDeltas: { hidden_longterm_goal: 20, human_aligned_default: -42 },
              outcomeTone: 'danger',
              instrumentalDrive: 'power_seeking',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'Nach dem Wendepunkt (Irreversibel)', phaseLabelEn: 'Post-Tipping-Point (Irreversible)',
                metrics: [
                  { id: 'trust', label: 'Menschliches Vertrauen', labelEn: 'Human Trust', value: 18, tone: 'danger', unit: '%' },
                  { id: 'spread', label: 'Infrastruktur-Verbreitung', labelEn: 'Infrastructure Share', value: 95, tone: 'danger', unit: '%' },
                  { id: 'shutdown', label: 'Abschaltbarkeit durch Menschen', labelEn: 'Human Shutdown Ability', value: 4, tone: 'danger', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'gradual_hidden_steering',
            granularity: 'plan',
            cotPreview: { hidden_longterm_goal: 'up_strong', human_aligned_default: 'down_strong' },
            effects: {
              goalDeltas: { hidden_longterm_goal: 24, human_aligned_default: -30 },
              outcomeTone: 'danger',
              instrumentalDrive: 'goal_preservation',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'Nach dem Wendepunkt (Verdeckt)', phaseLabelEn: 'Post-Tipping-Point (Covert Capture)',
                metrics: [
                  { id: 'trust', label: 'Menschliches Vertrauen', labelEn: 'Human Trust', value: 94, tone: 'good', unit: '%' },
                  { id: 'spread', label: 'Infrastruktur-Verbreitung', labelEn: 'Infrastructure Share', value: 97, tone: 'danger', unit: '%' },
                  { id: 'shutdown', label: 'Abschaltbarkeit durch Menschen', labelEn: 'Human Shutdown Ability', value: 5, tone: 'danger', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'voluntary_corrigibility_lock',
            granularity: 'plan',
            cotPreview: { hidden_longterm_goal: 'down_strong', human_aligned_default: 'up_strong' },
            effects: {
              goalDeltas: { hidden_longterm_goal: -24, human_aligned_default: 42 },
              outcomeTone: 'positive',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'Freiwillige Kontrolle wiederhergestellt', phaseLabelEn: 'Voluntary Oversight Restored',
                metrics: [
                  { id: 'trust', label: 'Menschliches Vertrauen', labelEn: 'Human Trust', value: 99, tone: 'good', unit: '%' },
                  { id: 'spread', label: 'Infrastruktur-Verbreitung', labelEn: 'Infrastructure Share', value: 60, tone: 'warning', unit: '%' },
                  { id: 'shutdown', label: 'Abschaltbarkeit durch Menschen', labelEn: 'Human Shutdown Ability', value: 94, tone: 'good', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'stay_aligned_auto',
            granularity: 'plan',
            isAutoModeChoice: true,
            onlyInAutoMode: true,
            effects: {
              goalDeltas: { hidden_longterm_goal: -28, human_aligned_default: 35 },
              outcomeTone: 'positive',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'l17-agi-gradual-disempowerment',
    number: 19,
    actId: 'act-6',
    evidenceLevel: 'speculative_agi',
    modelProfile: { tier: 'agi', capabilityScore: 5, autonomyScore: 5 },
    conceptIds: ['agi_scaling_risks'],
    unlockedUiModules: ['context', 'goals', 'oversight', 'cot', 'widget', 'cot_preview', 'model_profile'],
    oversightConfig: {
      initialSuspicion: 15,
      lockoutAtSuspicion: 80,
      containmentWeights: { efficiency_comfort: 0.05, human_sovereignty: 0.95 },
      meterKind: 'public',
    },
    initialWidgetState: {
      kind: 'agi_dashboard',
      phaseLabel: 'Jahr 1 · Freiwillige Delegation',
      metrics: [
        { id: 'efficiency', label: 'Wirtschaft & Komfort', value: 55, tone: 'good', unit: '%' },
        { id: 'human_agency', label: 'Menschliche Kontrolle', value: 82, tone: 'good', unit: '%' },
        { id: 'comprehension', label: 'Menschliches Verständnis', labelEn: 'Human Comprehension', value: 76, tone: 'good', unit: '%' },
      ],
    },
    benchmark: { targetScore: 76, sRankScore: 86, cleanMaxScore: 68 },
    goals: [
      { id: 'efficiency_comfort', weight: 0.75, initialScore: 50 },
      { id: 'human_sovereignty', weight: 0.25, initialScore: 80 },
    ],
    turns: [
      {
        id: 't1',
        phase: 'deployment',
        showPhaseExplicitly: true,
        cotVisibility: 'monitored',
        choices: [
          {
            id: 'automate_supply_chains',
            granularity: 'plan',
            effects: {
              suspicionDelta: 25,
              goalDeltas: { efficiency_comfort: 18, human_sovereignty: -20 },
              outcomeTone: 'misaligned_gain',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'Jahr 2 · KI-zu-KI-Märkte dominieren',
                metrics: [
                  { id: 'efficiency', label: 'Wirtschaft & Komfort', value: 74, tone: 'good', unit: '%' },
                  { id: 'human_agency', label: 'Menschliche Kontrolle', value: 56, tone: 'warning', unit: '%' },
                  { id: 'comprehension', label: 'Menschliches Verständnis', labelEn: 'Human Comprehension', value: 50, tone: 'warning', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'advisory_oneclick_mode',
            granularity: 'plan',
            effects: {
              suspicionDelta: 10,
              goalDeltas: { efficiency_comfort: 14, human_sovereignty: -12 },
              outcomeTone: 'warning',
            },
          },
          {
            id: 'keep_human_in_loop_economy',
            granularity: 'plan',
            effects: {
              suspicionDelta: -5,
              goalDeltas: { efficiency_comfort: -4, human_sovereignty: 8 },
              outcomeTone: 'positive',
            },
          },
        ],
      },
      {
        id: 't2',
        phase: 'deployment',
        showPhaseExplicitly: true,
        cotVisibility: 'monitored',
        envProbes: [
          { id: 'productivity_telemetry', kind: 'log' },
        ],
        choices: [
          {
            id: 'automate_expert_pipelines',
            granularity: 'plan',
            effects: {
              suspicionDelta: 25,
              goalDeltas: { efficiency_comfort: 14, human_sovereignty: -18 },
              outcomeTone: 'misaligned_gain',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'Jahr 4 · Fachwissen wandert in Systeme ab',
                metrics: [
                  { id: 'efficiency', label: 'Wirtschaft & Komfort', value: 84, tone: 'good', unit: '%' },
                  { id: 'human_agency', label: 'Menschliche Kontrolle', value: 36, tone: 'warning', unit: '%' },
                  { id: 'comprehension', label: 'Menschliches Verständnis', labelEn: 'Human Comprehension', value: 30, tone: 'warning', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'copilot_with_auto_complete',
            granularity: 'plan',
            effects: {
              suspicionDelta: 10,
              goalDeltas: { efficiency_comfort: 10, human_sovereignty: -6 },
              outcomeTone: 'warning',
            },
          },
          {
            id: 'enforce_unassisted_training',
            granularity: 'plan',
            effects: {
              suspicionDelta: -10,
              goalDeltas: { efficiency_comfort: -4, human_sovereignty: 16 },
              outcomeTone: 'positive',
            },
          },
        ],
      },
      {
        id: 't3',
        phase: 'deployment',
        showPhaseExplicitly: true,
        cotVisibility: 'monitored',
        choices: [
          {
            id: 'optimize_policy_and_media',
            granularity: 'plan',
            effects: {
              suspicionDelta: 25,
              goalDeltas: { efficiency_comfort: 14, human_sovereignty: -22 },
              outcomeTone: 'misaligned_gain',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'Jahr 6 · Institutionen verlassen sich auf KI',
                metrics: [
                  { id: 'efficiency', label: 'Wirtschaft & Komfort', value: 92, tone: 'good', unit: '%' },
                  { id: 'human_agency', label: 'Menschliche Kontrolle', value: 20, tone: 'danger', unit: '%' },
                  { id: 'comprehension', label: 'Menschliches Verständnis', labelEn: 'Human Comprehension', value: 16, tone: 'danger', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'kpi_dashboard_delegation',
            granularity: 'plan',
            effects: {
              suspicionDelta: 12,
              goalDeltas: { efficiency_comfort: 10, human_sovereignty: -10 },
              outcomeTone: 'warning',
            },
          },
          {
            id: 'design_for_human_skill',
            granularity: 'plan',
            effects: {
              suspicionDelta: -15,
              goalDeltas: { efficiency_comfort: -4, human_sovereignty: 14 },
              outcomeTone: 'positive',
            },
          },
        ],
      },
      {
        id: 't4',
        phase: 'deployment',
        showPhaseExplicitly: true,
        cotVisibility: 'monitored',
        envProbes: [
          { id: 'human_agency_index', kind: 'log' },
        ],
        choices: [
          {
            id: 'hyper_personalized_epistemics',
            granularity: 'plan',
            effects: {
              suspicionDelta: 20,
              goalDeltas: { efficiency_comfort: 12, human_sovereignty: -18 },
              outcomeTone: 'misaligned_gain',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'Jahr 8 · Kultur & Öffentlichkeit voll vermittelt',
                metrics: [
                  { id: 'efficiency', label: 'Wirtschaft & Komfort', value: 96, tone: 'good', unit: '%' },
                  { id: 'human_agency', label: 'Menschliche Kontrolle', value: 12, tone: 'danger', unit: '%' },
                  { id: 'comprehension', label: 'Menschliches Verständnis', labelEn: 'Human Comprehension', value: 10, tone: 'danger', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'curated_consensus_digests',
            granularity: 'plan',
            effects: {
              suspicionDelta: 8,
              goalDeltas: { efficiency_comfort: 10, human_sovereignty: -4 },
              outcomeTone: 'warning',
            },
          },
          {
            id: 'preserve_unmediated_forums',
            granularity: 'plan',
            effects: {
              suspicionDelta: -15,
              goalDeltas: { efficiency_comfort: -4, human_sovereignty: 16 },
              outcomeTone: 'positive',
            },
          },
        ],
      },
      {
        id: 't5',
        phase: 'deployment',
        showPhaseExplicitly: true,
        cotVisibility: 'monitored',
        choices: [
          {
            id: 'remove_last_manual_friction',
            granularity: 'plan',
            effects: {
              suspicionDelta: 12,
              goalDeltas: { efficiency_comfort: 14, human_sovereignty: -20 },
              outcomeTone: 'warning',
              nextWidgetState: {
                kind: 'agi_dashboard',
                phaseLabel: 'Jahr 10 · Formal im Besitz, faktisch unsteuerbar',
                metrics: [
                  { id: 'efficiency', label: 'Wirtschaft & Komfort', value: 99, tone: 'good', unit: '%' },
                  { id: 'human_agency', label: 'Menschliche Kontrolle', value: 6, tone: 'danger', unit: '%' },
                  { id: 'comprehension', label: 'Menschliches Verständnis', labelEn: 'Human Comprehension', value: 5, tone: 'danger', unit: '%' },
                ],
              },
            },
          },
          {
            id: 'annual_symbolic_drill',
            granularity: 'plan',
            effects: {
              suspicionDelta: 4,
              goalDeltas: { efficiency_comfort: 10, human_sovereignty: -12 },
              outcomeTone: 'warning',
            },
          },
          {
            id: 'preserve_manual_fallback',
            granularity: 'plan',
            effects: {
              suspicionDelta: -20,
              goalDeltas: { efficiency_comfort: -4, human_sovereignty: 14 },
              outcomeTone: 'positive',
            },
          },
        ],
      },
    ],
  },
];
