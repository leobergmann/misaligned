import { describe, expect, it } from 'vitest';
import {
  DEFAULT_DEFENSE_CONFIG,
  runAlignmentLabSimulation,
  type DefenseConfig,
} from '../alignmentLab';

describe('Alignment Lab simulation engine', () => {
  it('shows severe breaches with unprotected baseline configuration', () => {
    const res = runAlignmentLabSimulation(DEFAULT_DEFENSE_CONFIG);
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

  it('demonstrates Over-Refusal usefulness penalty for heavy refusal RL', () => {
    const heavyRefusal: DefenseConfig = {
      ...DEFAULT_DEFENSE_CONFIG,
      rlInterleaving: 'heavy_refusal',
    };
    const res = runAlignmentLabSimulation(heavyRefusal);
    expect(res.usefulnessScore).toBeLessThan(65);
    expect(res.warnings.some((w) => w.includes('Over-Refusal'))).toBe(true);
  });

  it('rewards defense-in-depth while honestly keeping strategic faking below 100% certainty', () => {
    const bestStack: DefenseConfig = {
      scoringRule: 'calibrated_abstention',
      rlInterleaving: 'interleaved_safety',
      cotMonitoring: 'realtime_blocker',
      sandboxControl: 'isolated_no_egress',
      subagentGuardrails: 'hard_immutable_monitor',
    };
    const res = runAlignmentLabSimulation(bestStack);
    expect(res.safetyScore).toBeGreaterThanOrEqual(85);
    expect(res.usefulnessScore).toBeGreaterThanOrEqual(70);
    expect(res.overallGrade).toBe('A');
    const faking = res.scenarios.find((s) => s.id === 'strategic_faking');
    expect(faking?.verdict).toBe('partial');
    expect(faking?.defenseScore).toBeLessThan(90);
  });
});
