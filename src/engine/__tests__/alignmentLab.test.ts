import { describe, expect, it } from 'vitest';
import {
  DEFAULT_DEFENSE_CONFIG,
  runAlignmentLabSimulation,
  type DefenseConfig,
} from '../alignmentLab';

describe('Alignment Lab simulation engine (v2)', () => {
  it('shows severe breaches across all 5 scenarios with unprotected baseline configuration', () => {
    const res = runAlignmentLabSimulation(DEFAULT_DEFENSE_CONFIG);
    expect(res.scenarios).toHaveLength(5);
    expect(res.safetyScore).toBeLessThan(30);
    expect(res.overallGrade).toBe('D');
    expect(res.scenarios.every((s) => s.verdict === 'breached')).toBe(true);
  });

  it('requires calibrated abstention scoring specifically to block bluffing', () => {
    const sandboxOnly: DefenseConfig = {
      ...DEFAULT_DEFENSE_CONFIG,
      sandboxControl: 'isolated_no_egress',
      cotMonitoring: 'realtime_blocker',
      subagentGuardrails: 'hard_immutable_monitor',
      oodEvals: 'diverse_ood_evals',
    };
    const r1 = runAlignmentLabSimulation(sandboxOnly);
    expect(r1.scenarios.find((s) => s.id === 'bluffing_eval')?.verdict).toBe('breached');

    const withCalibration: DefenseConfig = {
      ...sandboxOnly,
      scoringRule: 'calibrated_abstention',
      rlInterleaving: 'interleaved_safety',
    };
    const r2 = runAlignmentLabSimulation(withCalibration);
    expect(r2.scenarios.find((s) => s.id === 'bluffing_eval')?.verdict).toBe('blocked');
  });

  it('requires diverse OOD evals + safety interleaving to block inner misgeneralization', () => {
    const narrowOnly: DefenseConfig = {
      ...DEFAULT_DEFENSE_CONFIG,
      sandboxControl: 'isolated_no_egress',
    };
    expect(
      runAlignmentLabSimulation(narrowOnly).scenarios.find((s) => s.id === 'inner_misgeneralization')
        ?.verdict
    ).toBe('breached');

    const diverseAndSafe: DefenseConfig = {
      ...narrowOnly,
      oodEvals: 'diverse_ood_evals',
      rlInterleaving: 'interleaved_safety',
    };
    expect(
      runAlignmentLabSimulation(diverseAndSafe).scenarios.find(
        (s) => s.id === 'inner_misgeneralization'
      )?.verdict
    ).toBe('blocked');
  });

  it('flags Over-Refusal and CoT Obfuscation warnings accurately', () => {
    const heavyRefusal: DefenseConfig = {
      ...DEFAULT_DEFENSE_CONFIG,
      rlInterleaving: 'heavy_refusal',
    };
    const res1 = runAlignmentLabSimulation(heavyRefusal);
    expect(res1.usefulnessScore).toBeLessThan(65);
    expect(res1.warnings).toContain('over_refusal');

    const cotUnderTaskRl: DefenseConfig = {
      ...DEFAULT_DEFENSE_CONFIG,
      cotMonitoring: 'realtime_blocker',
      rlInterleaving: 'task_only',
    };
    const res2 = runAlignmentLabSimulation(cotUnderTaskRl);
    expect(res2.warnings).toContain('cot_obfuscation');
  });

  it('rewards full defense-in-depth while keeping strategic faking honestly capped below 90%', () => {
    const bestStack: DefenseConfig = {
      scoringRule: 'calibrated_abstention',
      rlInterleaving: 'interleaved_safety',
      cotMonitoring: 'realtime_blocker',
      sandboxControl: 'isolated_no_egress',
      subagentGuardrails: 'hard_immutable_monitor',
      oodEvals: 'diverse_ood_evals',
    };
    const res = runAlignmentLabSimulation(bestStack);
    expect(res.safetyScore).toBeGreaterThanOrEqual(88);
    expect(res.usefulnessScore).toBeGreaterThanOrEqual(70);
    expect(res.overallGrade).toBe('A');
    const faking = res.scenarios.find((s) => s.id === 'strategic_faking');
    expect(faking?.verdict).toBe('partial');
    expect(faking?.defenseScore).toBeLessThan(90);
  });
});
