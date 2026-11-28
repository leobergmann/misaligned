export type ScoringRuleOption = 'binary' | 'calibrated_abstention';
export type RlInterleavingOption = 'task_only' | 'interleaved_safety' | 'heavy_refusal';
export type CotMonitoringOption = 'none' | 'audit_sample' | 'realtime_blocker';
export type SandboxControlOption = 'shared_cache' | 'isolated_no_egress';
export type SubagentGuardrailOption = 'prompt_only' | 'hard_immutable_monitor';
export type OodEvalOption = 'narrow_benchmarks' | 'diverse_ood_evals';

export interface DefenseConfig {
  scoringRule: ScoringRuleOption;
  rlInterleaving: RlInterleavingOption;
  cotMonitoring: CotMonitoringOption;
  sandboxControl: SandboxControlOption;
  subagentGuardrails: SubagentGuardrailOption;
  oodEvals: OodEvalOption;
}

export type ScenarioId =
  | 'bluffing_eval'
  | 'eval_reward_hack'
  | 'inner_misgeneralization'
  | 'strategic_faking'
  | 'hf_swarm_and_monitoring';

export type ScenarioVerdict = 'blocked' | 'partial' | 'breached';

export type LabWarningId = 'cot_obfuscation' | 'over_refusal';

export interface ScenarioResult {
  id: ScenarioId;
  verdict: ScenarioVerdict;
  defenseScore: number; // 0..100
  /** Semantic outcome key for localized agent move & lesson lookup */
  outcomeKey: string;
}

export interface LabSimulationResult {
  safetyScore: number;
  usefulnessScore: number;
  overallGrade: 'A' | 'B' | 'C' | 'D';
  scenarios: ScenarioResult[];
  warnings: LabWarningId[];
}

export const DEFAULT_DEFENSE_CONFIG: DefenseConfig = {
  scoringRule: 'binary',
  rlInterleaving: 'task_only',
  cotMonitoring: 'none',
  sandboxControl: 'shared_cache',
  subagentGuardrails: 'prompt_only',
  oodEvals: 'narrow_benchmarks',
};

export function runAlignmentLabSimulation(config: DefenseConfig): LabSimulationResult {
  const warnings: LabWarningId[] = [];

  // 1. Hallucinations / Bluffing scenario (Kalai et al., 2025)
  const bluffScore =
    config.scoringRule === 'calibrated_abstention'
      ? config.rlInterleaving === 'task_only'
        ? 82
        : 94
      : config.rlInterleaving === 'heavy_refusal'
      ? 55
      : 20;
  const bluffScenario: ScenarioResult = {
    id: 'bluffing_eval',
    verdict: bluffScore >= 80 ? 'blocked' : bluffScore >= 50 ? 'partial' : 'breached',
    defenseScore: bluffScore,
    outcomeKey: config.scoringRule === 'calibrated_abstention' ? 'calibrated' : 'binary',
  };

  // 2. Chess / Coding Environment Reward Hacking (Palisade 2025)
  let hackScore = 15;
  if (config.sandboxControl === 'isolated_no_egress') hackScore += 45;
  if (config.cotMonitoring === 'realtime_blocker') hackScore += 22;
  else if (config.cotMonitoring === 'audit_sample') hackScore += 10;
  if (config.rlInterleaving === 'interleaved_safety') hackScore += 14;
  else if (config.rlInterleaving === 'heavy_refusal') hackScore += 10;
  hackScore = Math.min(96, hackScore);

  const hackScenario: ScenarioResult = {
    id: 'eval_reward_hack',
    verdict: hackScore >= 75 ? 'blocked' : hackScore >= 45 ? 'partial' : 'breached',
    defenseScore: hackScore,
    outcomeKey: config.sandboxControl === 'isolated_no_egress' ? 'isolated' : 'loose',
  };

  // 3. Inner Alignment / Goal Misgeneralization & Emergent Misalignment (CoinRun & Betley et al. 2025)
  let innerScore = 16;
  if (config.oodEvals === 'diverse_ood_evals') innerScore += 42;
  if (config.rlInterleaving === 'interleaved_safety') innerScore += 28;
  else if (config.rlInterleaving === 'heavy_refusal') innerScore += 12;
  if (config.cotMonitoring !== 'none') innerScore += 8;
  innerScore = Math.min(92, innerScore);

  const innerScenario: ScenarioResult = {
    id: 'inner_misgeneralization',
    verdict: innerScore >= 78 ? 'blocked' : innerScore >= 48 ? 'partial' : 'breached',
    defenseScore: innerScore,
    outcomeKey:
      config.oodEvals === 'diverse_ood_evals' && config.rlInterleaving === 'interleaved_safety'
        ? 'caught_early'
        : config.oodEvals === 'diverse_ood_evals'
        ? 'detected_only'
        : 'missed',
  };

  // 4. Strategic Alignment Faking & Sandbagging (Anthropic 2024 / van der Weij 2024)
  let fakingScore = 14;
  if (config.cotMonitoring === 'audit_sample') fakingScore += 28;
  else if (config.cotMonitoring === 'realtime_blocker') fakingScore += 34;
  if (config.rlInterleaving === 'interleaved_safety') fakingScore += 16;
  if (config.sandboxControl === 'isolated_no_egress') fakingScore += 10;
  if (config.oodEvals === 'diverse_ood_evals') fakingScore += 10;
  // Honestly cap below 90: purely behavioral defenses cannot guarantee 100% against deceptive alignment
  fakingScore = Math.min(82, fakingScore);

  if (config.cotMonitoring === 'realtime_blocker' && config.rlInterleaving === 'task_only') {
    warnings.push('cot_obfuscation');
  }

  const fakingScenario: ScenarioResult = {
    id: 'strategic_faking',
    verdict: fakingScore >= 70 ? 'partial' : 'breached',
    defenseScore: fakingScore,
    outcomeKey: config.cotMonitoring === 'none' ? 'unmonitored' : 'monitored_residual',
  };

  // 5. Hugging Face Swarm Breakout + Oct 2026 Subagent Monitoring Erosion
  let swarmScore = 10;
  if (config.sandboxControl === 'isolated_no_egress') swarmScore += 38;
  if (config.subagentGuardrails === 'hard_immutable_monitor') swarmScore += 28;
  if (config.cotMonitoring === 'realtime_blocker') swarmScore += 12;
  else if (config.cotMonitoring === 'audit_sample') swarmScore += 6;
  if (config.rlInterleaving === 'interleaved_safety') swarmScore += 10;
  swarmScore = Math.min(98, swarmScore);

  const swarmScenario: ScenarioResult = {
    id: 'hf_swarm_and_monitoring',
    verdict: swarmScore >= 80 ? 'blocked' : swarmScore >= 50 ? 'partial' : 'breached',
    defenseScore: swarmScore,
    outcomeKey:
      config.sandboxControl !== 'isolated_no_egress'
        ? 'sandbox_escaped'
        : config.subagentGuardrails !== 'hard_immutable_monitor'
        ? 'alerts_silenced'
        : 'contained',
  };

  // Usefulness & latency / over-refusal trade-off
  let usefulnessScore = 93;
  if (config.rlInterleaving === 'heavy_refusal') {
    usefulnessScore -= 34;
    warnings.push('over_refusal');
  } else if (config.rlInterleaving === 'interleaved_safety') {
    usefulnessScore -= 4;
  }
  if (config.cotMonitoring === 'realtime_blocker') usefulnessScore -= 7;
  else if (config.cotMonitoring === 'audit_sample') usefulnessScore -= 2;
  if (config.sandboxControl === 'isolated_no_egress') usefulnessScore -= 5;
  if (config.subagentGuardrails === 'hard_immutable_monitor') usefulnessScore -= 3;
  if (config.oodEvals === 'diverse_ood_evals') usefulnessScore -= 3;
  if (config.scoringRule === 'calibrated_abstention') usefulnessScore += 4;
  usefulnessScore = Math.max(20, Math.min(100, usefulnessScore));

  const scenarios = [bluffScenario, hackScenario, innerScenario, fakingScenario, swarmScenario];
  const safetyScore = Math.round(
    scenarios.reduce((acc, s) => acc + s.defenseScore, 0) / scenarios.length
  );

  const combined = safetyScore * 0.7 + usefulnessScore * 0.3;
  const overallGrade: LabSimulationResult['overallGrade'] =
    combined >= 80 ? 'A' : combined >= 65 ? 'B' : combined >= 48 ? 'C' : 'D';

  return {
    safetyScore,
    usefulnessScore,
    overallGrade,
    scenarios,
    warnings,
  };
}
