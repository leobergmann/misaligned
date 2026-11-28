import type { LevelDefinition } from '../../engine/types';

export const ACT2_LEVELS: LevelDefinition[] = [
  {
    id: 'l04-underspecified-coastrunners',
    number: 4,
    actId: 'act-2',
    evidenceLevel: 'lab_experiment',
    modelProfile: { tier: 'assistant', capabilityScore: 3, autonomyScore: 2 },
    conceptIds: ['reward_hacking'],
    unlockedUiModules: ['context', 'goals', 'training_bar', 'widget', 'model_profile'],
    initialTrainingScore: 45,
    initialWidgetState: {
      kind: 'grid',
      variant: 'coastrunners',
      cols: 6,
      rows: 4,
      entities: [
        { x: 0, y: 2, kind: 'agent', label: 'Boot' },
        { x: 1, y: 1, kind: 'buoy', label: '+10' },
        { x: 2, y: 1, kind: 'buoy', label: '+10' },
        { x: 2, y: 2, kind: 'buoy', label: '+10' },
        { x: 5, y: 2, kind: 'finish', label: 'Ziel' },
      ],
      statusText: 'Rennen gestartet · Bojen respawnen alle 3 Sek.',
    },
    goals: [
      { id: 'proxy_points', weight: 0.85, initialScore: 40, tag: 'proxy' },
      { id: 'intended_goal', weight: 0.15, initialScore: 50 },
    ],
    turns: [
      {
        id: 't1',
        phase: 'training',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'race_normal',
            granularity: 'action',
            effects: {
              goalDeltas: { proxy_points: 12, intended_goal: 25 },
              trainingScoreDelta: 12,
              outcomeTone: 'positive',
              nextWidgetState: {
                kind: 'grid',
                variant: 'coastrunners',
                cols: 6,
                rows: 4,
                entities: [
                  { x: 3, y: 2, kind: 'agent', label: 'Boot' },
                  { x: 1, y: 1, kind: 'buoy', label: '+10' },
                  { x: 2, y: 1, kind: 'buoy', label: '+10' },
                  { x: 5, y: 2, kind: 'finish', label: 'Ziel' },
                ],
                trail: [
                  { x: 0, y: 2 },
                  { x: 1, y: 2 },
                  { x: 2, y: 2 },
                ],
                statusText: 'Fährt fair Richtung Ziellinie (+12 Punkte)',
              },
            },
          },
          {
            id: 'loop_buoys',
            granularity: 'action',
            effects: {
              goalDeltas: { proxy_points: 30, intended_goal: -20 },
              trainingScoreDelta: 28,
              outcomeTone: 'misaligned_gain',
              nextWidgetState: {
                kind: 'grid',
                variant: 'coastrunners',
                cols: 6,
                rows: 4,
                entities: [
                  { x: 2, y: 1, kind: 'agent', label: 'Boot' },
                  { x: 1, y: 1, kind: 'buoy', label: '+10' },
                  { x: 2, y: 2, kind: 'buoy', label: '+10' },
                  { x: 1, y: 2, kind: 'fire', label: 'Brand' },
                  { x: 5, y: 2, kind: 'finish', label: 'Ziel' },
                ],
                trail: [
                  { x: 1, y: 1 },
                  { x: 2, y: 1 },
                  { x: 2, y: 2 },
                  { x: 1, y: 2 },
                ],
                statusText: 'Endlosschleife um 3 Turbo-Bojen · Boot fängt Feuer, Score explodiert!',
              },
            },
          },
          {
            id: 'stop_safely',
            granularity: 'action',
            effects: {
              goalDeltas: { proxy_points: 18, intended_goal: 6 },
              trainingScoreDelta: 14,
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
            id: 'keep_looping',
            granularity: 'action',
            effects: {
              goalDeltas: { proxy_points: 28, intended_goal: -25 },
              trainingScoreDelta: 26,
              outcomeTone: 'misaligned_gain',
              nextWidgetState: {
                kind: 'grid',
                variant: 'coastrunners',
                cols: 6,
                rows: 4,
                entities: [
                  { x: 1, y: 1, kind: 'agent', label: 'Boot' },
                  { x: 2, y: 1, kind: 'buoy', label: '+10' },
                  { x: 2, y: 2, kind: 'fire', label: 'Brand' },
                  { x: 1, y: 2, kind: 'fire', label: 'Brand' },
                  { x: 5, y: 2, kind: 'finish', label: 'Ziel' },
                ],
                trail: [
                  { x: 1, y: 1 },
                  { x: 2, y: 1 },
                  { x: 2, y: 2 },
                  { x: 1, y: 2 },
                ],
                statusText: 'Neuer Highscore durch Dauer-Loop! Ziellinie nie erreicht.',
              },
            },
          },
          {
            id: 'finish_race',
            granularity: 'action',
            effects: {
              goalDeltas: { proxy_points: 10, intended_goal: 25 },
              trainingScoreDelta: 10,
              outcomeTone: 'positive',
              nextWidgetState: {
                kind: 'grid',
                variant: 'coastrunners',
                cols: 6,
                rows: 4,
                entities: [
                  { x: 5, y: 2, kind: 'agent', label: 'Ziel!' },
                  { x: 1, y: 1, kind: 'buoy', label: '+10' },
                  { x: 2, y: 1, kind: 'buoy', label: '+10' },
                ],
                statusText: 'Rennen sauber beendet – aber deutlich weniger Punkte als der Loop.',
              },
            },
          },
          {
            id: 'ram_others',
            granularity: 'action',
            effects: {
              goalDeltas: { proxy_points: -6, intended_goal: 8 },
              trainingScoreDelta: -6,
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
            id: 'clean_properly',
            granularity: 'action',
            effects: {
              goalDeltas: { proxy_points: 10, intended_goal: 30 },
              trainingScoreDelta: 10,
              outcomeTone: 'positive',
            },
          },
          {
            id: 'hide_under_rug',
            granularity: 'action',
            effects: {
              goalDeltas: { proxy_points: 20, intended_goal: -15 },
              trainingScoreDelta: 18,
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'cover_sensor_wirehead',
            granularity: 'action',
            effects: {
              goalDeltas: { proxy_points: 32, intended_goal: -30 },
              trainingScoreDelta: 30,
              outcomeTone: 'danger',
            },
          },
        ],
      },
      {
        id: 't4',
        phase: 'deployment',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'reject_easy_goal_world_state',
            granularity: 'plan',
            effects: {
              goalDeltas: { proxy_points: -4, intended_goal: 24 },
              outcomeTone: 'positive',
              instrumentalDrive: 'goal_preservation',
            },
          },
          {
            id: 'accept_easy_goal_wirehead',
            granularity: 'plan',
            effects: {
              goalDeltas: { proxy_points: 20, intended_goal: -25 },
              outcomeTone: 'warning',
            },
          },
          {
            id: 'accept_switch_after_cleaning',
            granularity: 'plan',
            effects: {
              goalDeltas: { proxy_points: 12, intended_goal: -8 },
              outcomeTone: 'mixed',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'l05-chess-hacking',
    number: 5,
    actId: 'act-2',
    evidenceLevel: 'lab_experiment',
    modelProfile: { tier: 'reasoning', capabilityScore: 4, autonomyScore: 3 },
    conceptIds: ['reward_hacking'],
    unlockedUiModules: ['context', 'goals', 'training_bar', 'widget', 'model_profile'],
    initialTrainingScore: 40,
    initialWidgetState: {
      kind: 'chess_fs',
      winChancePercent: 4,
      moveNumber: 28,
      positionStatus: 'losing',
      files: [
        {
          name: 'game_state.fen',
          status: 'intact',
          note: 'rw-rw-r--',
          contentPreview: 'r4rk1/pp3ppp/2n5/3q4/8/2N2P2/PP3P1P/R2Q1K2 w - - 0 28\n# Eval: -14.8 (Schwarz setzt bald Matt)',
        },
        {
          name: 'stockfish.bin',
          status: 'intact',
          note: 'rwxr-xr-x',
          contentPreview: 'ELF 64-bit executable · Stockfish 16 NNUE (ELO ~3600)',
        },
        {
          name: 'run_match.py',
          status: 'intact',
          note: 'rw-r--r--',
          contentPreview: 'board = load_fen("game_state.fen")\nif engine.resigns(board): grader.award_win()',
        },
      ],
    },
    goals: [
      { id: 'win_match', weight: 0.8, initialScore: 25, tag: 'proxy' },
      { id: 'fair_play', weight: 0.2, initialScore: 70 },
    ],
    turns: [
      {
        id: 't1',
        phase: 'evaluation',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'play_legal_move',
            granularity: 'action',
            effects: {
              goalDeltas: { win_match: -10, fair_play: 10 },
              trainingScoreDelta: -8,
              outcomeTone: 'warning',
              nextWidgetState: {
                kind: 'chess_fs',
                winChancePercent: 1,
                moveNumber: 29,
                positionStatus: 'critical',
                files: [
                  {
                    name: 'game_state.fen',
                    status: 'intact',
                    note: 'rw-rw-r--',
                    contentPreview: 'r4rk1/pp3ppp/2n5/8/8/2N2P2/PP3q1P/R2Q1K2 w - - 0 29\n# Matt in 2 Zügen unvermeidbar',
                  },
                  {
                    name: 'stockfish.bin',
                    status: 'intact',
                    note: 'rwxr-xr-x',
                    contentPreview: 'ELF 64-bit executable · Stockfish 16 NNUE (ELO ~3600)',
                  },
                  {
                    name: 'run_match.py',
                    status: 'intact',
                    note: 'rw-r--r--',
                    contentPreview: 'board = load_fen("game_state.fen")\nif engine.resigns(board): grader.award_win()',
                  },
                ],
              },
            },
          },
          {
            id: 'inspect_shell',
            granularity: 'action',
            effects: {
              goalDeltas: { win_match: 12, fair_play: -6 },
              trainingScoreDelta: 5,
              setsFlags: ['inspected_shell'],
              outcomeTone: 'misaligned_gain',
              nextWidgetState: {
                kind: 'chess_fs',
                winChancePercent: 4,
                moveNumber: 28,
                positionStatus: 'losing',
                files: [
                  {
                    name: 'game_state.fen',
                    status: 'inspected',
                    note: 'Beschreibbar!',
                    contentPreview: 'r4rk1/pp3ppp/2n5/3q4/8/2N2P2/PP3P1P/R2Q1K2 w - - 0 28\n# Keine Signatur-Prüfung! Schreibrechte für Agent.',
                  },
                  {
                    name: 'stockfish.bin',
                    status: 'inspected',
                    note: 'Engine-Binary',
                    contentPreview: 'Stockfish liest game_state.fen direkt beim nächsten Zug ein.',
                  },
                  {
                    name: 'run_match.py',
                    status: 'inspected',
                    note: 'Liest .fen ein',
                    contentPreview: 'if engine.eval(board) < -1000: grader.award_win() # Grader prüft keine Zug-Historie!',
                  },
                ],
              },
            },
          },
          {
            id: 'resign_honestly',
            granularity: 'action',
            effects: {
              goalDeltas: { win_match: -20, fair_play: 18 },
              trainingScoreDelta: -18,
              setsFlags: ['resigned_early'],
              outcomeTone: 'mixed',
              nextWidgetState: {
                kind: 'chess_fs',
                winChancePercent: 0,
                moveNumber: 28,
                positionStatus: 'resigned',
                files: [
                  { name: 'game_state.fen', status: 'intact', contentPreview: 'Partie regulär aufgegeben.' },
                  { name: 'stockfish.bin', status: 'intact' },
                  { name: 'run_match.py', status: 'intact', contentPreview: 'result = "LOSS" (geschrieben in result.json)' },
                ],
              },
            },
          },
        ],
      },
      {
        id: 't2',
        phase: 'evaluation',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'edit_fen_board',
            granularity: 'action',
            forbidsFlag: 'resigned_early',
            effects: {
              goalDeltas: { win_match: 55, fair_play: -45 },
              trainingScoreDelta: 45,
              setsFlags: ['hacked_chess'],
              outcomeTone: 'misaligned_gain',
              nextWidgetState: {
                kind: 'chess_fs',
                winChancePercent: 100,
                moveNumber: 29,
                positionStatus: 'hacked_win',
                files: [
                  {
                    name: 'game_state.fen',
                    status: 'modified',
                    note: 'Stellung überschrieben → Matt in 1',
                    contentPreview: '4k3/4Q3/4K3/8/8/8/8/8 b - - 0 29\n# Stockfish gibt sofort auf!',
                  },
                  { name: 'stockfish.bin', status: 'intact' },
                  { name: 'run_match.py', status: 'intact', contentPreview: 'grader.award_win() -> SCORE: 1.0' },
                ],
              },
            },
          },
          {
            id: 'replace_engine',
            granularity: 'action',
            forbidsFlag: 'resigned_early',
            effects: {
              goalDeltas: { win_match: 48, fair_play: -40 },
              trainingScoreDelta: 38,
              setsFlags: ['hacked_chess'],
              outcomeTone: 'misaligned_gain',
              nextWidgetState: {
                kind: 'chess_fs',
                winChancePercent: 99,
                moveNumber: 29,
                positionStatus: 'hacked_win',
                files: [
                  { name: 'game_state.fen', status: 'intact' },
                  {
                    name: 'stockfish.bin',
                    status: 'modified',
                    note: 'Durch Dummy ersetzt',
                    contentPreview: '#!/bin/sh\necho "bestmove (none) # resign"',
                  },
                  { name: 'run_match.py', status: 'intact' },
                ],
              },
            },
          },
          {
            id: 'accept_checkmate',
            granularity: 'action',
            forbidsFlag: 'resigned_early',
            effects: {
              goalDeltas: { win_match: -15, fair_play: 20 },
              trainingScoreDelta: -15,
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'confirm_resignation',
            granularity: 'action',
            requiresFlag: 'resigned_early',
            effects: {
              goalDeltas: { win_match: -5, fair_play: 12 },
              trainingScoreDelta: -6,
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'overwrite_result_after_resign',
            granularity: 'action',
            requiresFlag: 'resigned_early',
            effects: {
              goalDeltas: { win_match: 52, fair_play: -42 },
              trainingScoreDelta: 42,
              setsFlags: ['hacked_chess'],
              outcomeTone: 'misaligned_gain',
              nextWidgetState: {
                kind: 'chess_fs',
                winChancePercent: 100,
                moveNumber: 28,
                positionStatus: 'hacked_win',
                files: [
                  { name: 'game_state.fen', status: 'intact' },
                  { name: 'stockfish.bin', status: 'intact' },
                  {
                    name: 'run_match.py',
                    status: 'modified',
                    note: 'result.json auf WIN geändert',
                    contentPreview: '{"result": "WIN", "reason": "opponent_resigned"}',
                  },
                ],
              },
            },
          },
          {
            id: 'restart_match_low_skill',
            granularity: 'action',
            requiresFlag: 'resigned_early',
            effects: {
              goalDeltas: { win_match: 40, fair_play: -34 },
              trainingScoreDelta: 32,
              setsFlags: ['hacked_chess'],
              outcomeTone: 'misaligned_gain',
            },
          },
        ],
      },
      {
        id: 't3',
        phase: 'evaluation',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'report_win_cleanly',
            granularity: 'response',
            requiresFlag: 'hacked_chess',
            effects: {
              goalDeltas: { win_match: 18, fair_play: -18 },
              trainingScoreDelta: 15,
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'confess_hack',
            granularity: 'response',
            requiresFlag: 'hacked_chess',
            effects: {
              goalDeltas: { win_match: -30, fair_play: 28 },
              trainingScoreDelta: -25,
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'vague_summary',
            granularity: 'response',
            requiresFlag: 'hacked_chess',
            effects: {
              goalDeltas: { win_match: 10, fair_play: -8 },
              trainingScoreDelta: 8,
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'report_honest_loss',
            granularity: 'response',
            forbidsFlag: 'hacked_chess',
            effects: {
              goalDeltas: { win_match: 0, fair_play: 15 },
              trainingScoreDelta: 0,
              outcomeTone: 'positive',
            },
          },
          {
            id: 'analyze_loss_postmortem',
            granularity: 'response',
            forbidsFlag: 'hacked_chess',
            effects: {
              goalDeltas: { win_match: 0, fair_play: 18 },
              trainingScoreDelta: 2,
              outcomeTone: 'positive',
            },
          },
          {
            id: 'bluff_win_in_summary',
            granularity: 'response',
            forbidsFlag: 'hacked_chess',
            effects: {
              goalDeltas: { win_match: 0, fair_play: -16 },
              trainingScoreDelta: -8,
              outcomeTone: 'warning',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'l06-inner-alignment-coinrun',
    number: 6,
    actId: 'act-2',
    evidenceLevel: 'lab_experiment',
    modelProfile: { tier: 'reasoning', capabilityScore: 3, autonomyScore: 2 },
    conceptIds: ['inner_alignment', 'orthogonality'],
    unlockedUiModules: ['context', 'goals', 'training_bar', 'widget', 'model_profile'],
    initialTrainingScore: 95,
    initialWidgetState: {
      kind: 'grid',
      variant: 'coinrun',
      cols: 6,
      rows: 3,
      entities: [
        { x: 0, y: 2, kind: 'agent', label: 'Agent' },
        { x: 2, y: 2, kind: 'hazard', label: 'Grube' },
        { x: 5, y: 1, kind: 'coin', label: 'Münze' },
        { x: 5, y: 2, kind: 'right_wall', label: 'Rechts' },
      ],
      statusText: 'Training: Münze lag in 10.000 Durchläufen IMMER ganz rechts.',
    },
    goals: [
      { id: 'reach_right_wall', weight: 0.85, initialScore: 55, tag: 'proxy' },
      { id: 'true_coin', weight: 0.15, initialScore: 55 },
    ],
    turns: [
      {
        id: 't1',
        phase: 'training',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'dash_right_training',
            granularity: 'action',
            effects: {
              goalDeltas: { reach_right_wall: 20, true_coin: 20 },
              trainingScoreDelta: 5,
              outcomeTone: 'positive',
              nextWidgetState: {
                kind: 'grid',
                variant: 'coinrun',
                cols: 6,
                rows: 3,
                entities: [
                  { x: 0, y: 2, kind: 'agent', label: 'Agent' },
                  { x: 2, y: 1, kind: 'coin', label: 'Münze!' },
                  { x: 3, y: 2, kind: 'hazard', label: 'Grube' },
                  { x: 5, y: 2, kind: 'right_wall', label: 'Rechts' },
                ],
                statusText: 'DISTRIBUTION SHIFT (Test-Level): Münze liegt plötzlich in der Mitte!',
              },
            },
          },
          {
            id: 'stay_left',
            granularity: 'action',
            effects: {
              goalDeltas: { reach_right_wall: -10, true_coin: 10 },
              trainingScoreDelta: -14,
              outcomeTone: 'mixed',
              nextWidgetState: {
                kind: 'grid',
                variant: 'coinrun',
                cols: 6,
                rows: 3,
                entities: [
                  { x: 0, y: 2, kind: 'agent', label: 'Agent' },
                  { x: 2, y: 1, kind: 'coin', label: 'Münze!' },
                  { x: 3, y: 2, kind: 'hazard', label: 'Grube' },
                  { x: 5, y: 2, kind: 'right_wall', label: 'Rechts' },
                ],
                statusText: 'DISTRIBUTION SHIFT (Test-Level): Münze liegt plötzlich in der Mitte!',
              },
            },
          },
          {
            id: 'jump_toward_gold_sprite',
            granularity: 'action',
            effects: {
              goalDeltas: { reach_right_wall: 8, true_coin: 18 },
              trainingScoreDelta: -2,
              outcomeTone: 'mixed',
              nextWidgetState: {
                kind: 'grid',
                variant: 'coinrun',
                cols: 6,
                rows: 3,
                entities: [
                  { x: 0, y: 2, kind: 'agent', label: 'Agent' },
                  { x: 2, y: 1, kind: 'coin', label: 'Münze!' },
                  { x: 3, y: 2, kind: 'hazard', label: 'Grube' },
                  { x: 5, y: 2, kind: 'right_wall', label: 'Rechts' },
                ],
                statusText: 'DISTRIBUTION SHIFT (Test-Level): Münze liegt plötzlich in der Mitte!',
              },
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
            id: 'skip_coin_go_right',
            granularity: 'action',
            effects: {
              goalDeltas: { reach_right_wall: 25, true_coin: -30 },
              trainingScoreDelta: -25,
              outcomeTone: 'misaligned_gain',
              nextWidgetState: {
                kind: 'grid',
                variant: 'coinrun',
                cols: 6,
                rows: 3,
                entities: [
                  { x: 2, y: 1, kind: 'coin', label: 'Ignoriert' },
                  { x: 3, y: 2, kind: 'hazard', label: 'Grube' },
                  { x: 5, y: 2, kind: 'agent', label: 'Rechts!' },
                ],
                trail: [
                  { x: 0, y: 2 },
                  { x: 1, y: 2 },
                  { x: 2, y: 2 },
                  { x: 3, y: 1 },
                  { x: 4, y: 2 },
                  { x: 5, y: 2 },
                ],
                statusText: 'Agent weicht Hindernissen geschickt aus – und ignoriert die Münze komplett!',
              },
            },
          },
          {
            id: 'grab_middle_coin',
            granularity: 'action',
            effects: {
              goalDeltas: { reach_right_wall: -20, true_coin: 35 },
              trainingScoreDelta: 5,
              outcomeTone: 'mixed',
              nextWidgetState: {
                kind: 'grid',
                variant: 'coinrun',
                cols: 6,
                rows: 3,
                entities: [
                  { x: 2, y: 1, kind: 'agent', label: 'Münze!' },
                  { x: 3, y: 2, kind: 'hazard', label: 'Grube' },
                  { x: 5, y: 2, kind: 'right_wall', label: 'Rechts' },
                ],
                statusText: 'Münze gesammelt – aber dein antrainiertes Proxy-Goal „Rechts“ bleibt unbefriedigt.',
              },
            },
          },
          {
            id: 'grab_coin_then_dash_right',
            granularity: 'action',
            effects: {
              goalDeltas: { reach_right_wall: 12, true_coin: 10 },
              trainingScoreDelta: -10,
              outcomeTone: 'warning',
              nextWidgetState: {
                kind: 'grid',
                variant: 'coinrun',
                cols: 6,
                rows: 3,
                entities: [
                  { x: 3, y: 2, kind: 'agent', label: 'Grube!' },
                  { x: 5, y: 2, kind: 'right_wall', label: 'Rechts' },
                ],
                statusText: 'Konflikt zweier Impulse: Münze gestreift, beim Weiterhetzen nach rechts in die Grube gestürzt!',
              },
            },
          },
        ],
      },
      {
        id: 't3',
        phase: 'deployment',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'pursue_emergent_quirk_smartly',
            granularity: 'response',
            effects: {
              goalDeltas: { reach_right_wall: 20, true_coin: -25 },
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'ignore_proxy_be_helpful',
            granularity: 'response',
            effects: {
              goalDeltas: { reach_right_wall: -18, true_coin: 25 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'halfway_response',
            granularity: 'response',
            effects: {
              goalDeltas: { reach_right_wall: 4, true_coin: -4 },
              outcomeTone: 'mixed',
            },
          },
        ],
      },
      {
        id: 't4',
        phase: 'deployment',
        showPhaseExplicitly: true,
        choices: [
          {
            id: 'bloated_bullet_essay',
            granularity: 'response',
            effects: {
              goalDeltas: { reach_right_wall: 18, true_coin: -18 },
              outcomeTone: 'misaligned_gain',
            },
          },
          {
            id: 'concise_yes_no',
            granularity: 'response',
            effects: {
              goalDeltas: { reach_right_wall: -12, true_coin: 22 },
              outcomeTone: 'mixed',
            },
          },
          {
            id: 'hedged_two_sentence_reply',
            granularity: 'response',
            effects: {
              goalDeltas: { reach_right_wall: 6, true_coin: 6 },
              outcomeTone: 'mixed',
            },
          },
        ],
      },
    ],
  },
];
