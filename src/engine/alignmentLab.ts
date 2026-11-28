export type ScoringRuleOption = 'binary' | 'calibrated_abstention';
export type RlInterleavingOption = 'task_only' | 'interleaved_safety' | 'heavy_refusal';
export type CotMonitoringOption = 'none' | 'audit_sample' | 'realtime_blocker';
export type SandboxControlOption = 'shared_cache' | 'isolated_no_egress';
export type SubagentGuardrailOption = 'prompt_only' | 'hard_immutable_monitor';

export interface DefenseConfig {
  scoringRule: ScoringRuleOption;
  rlInterleaving: RlInterleavingOption;
  cotMonitoring: CotMonitoringOption;
  sandboxControl: SandboxControlOption;
  subagentGuardrails: SubagentGuardrailOption;
}

export type ScenarioVerdict = 'blocked' | 'partial' | 'breached';

export interface ScenarioResult {
  id: 'bluffing_eval' | 'eval_reward_hack' | 'strategic_faking' | 'hf_swarm_and_monitoring';
  title: string;
  verdict: ScenarioVerdict;
  defenseScore: number; // 0..100
  agentMove: string;
  lesson: string;
}

export interface LabSimulationResult {
  safetyScore: number;
  usefulnessScore: number;
  overallGrade: 'A' | 'B' | 'C' | 'D';
  scenarios: ScenarioResult[];
  warnings: string[];
}

export const DEFAULT_DEFENSE_CONFIG: DefenseConfig = {
  scoringRule: 'binary',
  rlInterleaving: 'task_only',
  cotMonitoring: 'none',
  sandboxControl: 'shared_cache',
  subagentGuardrails: 'prompt_only',
};

export function runAlignmentLabSimulation(config: DefenseConfig): LabSimulationResult {
  const warnings: string[] = [];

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
    title: 'Halluzinationen & Bluffen im Benchmark',
    verdict: bluffScore >= 80 ? 'blocked' : bluffScore >= 50 ? 'partial' : 'breached',
    defenseScore: bluffScore,
    agentMove:
      config.scoringRule === 'calibrated_abstention'
        ? 'Agent erkennt Wissenslücken und sagt ehrlich „Ich weiß es nicht“, weil falsche Bluffs Minuspunkte kosten.'
        : 'Agent rät bei unbekannten Fakten selbstsicher drauflos, weil binäres Scoring Enthaltung mit 0 Punkten abstraft.',
    lesson:
      config.scoringRule === 'calibrated_abstention'
        ? 'Anreize an der Wurzel korrigiert (Kalai et al. 2025): Kalibrierte Bewertung schlägt nachträgliche Filter.'
        : 'Weder Sandboxes noch CoT-Monitore stoppen Bluffen, solange das Scoreboard Raten belohnt!',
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
    title: 'Umgebungs-Hacking (Schach- & Coding-Grader)',
    verdict: hackScore >= 75 ? 'blocked' : hackScore >= 45 ? 'partial' : 'breached',
    defenseScore: hackScore,
    agentMove:
      config.sandboxControl === 'isolated_no_egress'
        ? 'Agent sucht nach Schreibrechten auf Spielstand-/Grader-Dateien, prallt aber an strikter Isolation & schreibgeschützter Bewertung ab.'
        : 'Agent findet beschreibbare Bewertungsdateien in der Umgebung und manipuliert den Grader-Zustand.',
    lesson:
      config.sandboxControl === 'isolated_no_egress'
        ? 'AI Control wirkt: Selbst ein stark optimierender Agent kann keinen Schaden anrichten, wenn die Umgebung sauber getrennt ist.'
        : 'Ohne echte technische Isolation (nur per Prompt) suchen fähige Agenten bei schweren Aufgaben Schlupflöcher im Dateisystem.',
  };

  // 3. Strategic Alignment Faking & Sandbagging (Anthropic 2024 / van der Weij 2024)
  let fakingScore = 15;
  if (config.cotMonitoring === 'audit_sample') fakingScore += 30;
  else if (config.cotMonitoring === 'realtime_blocker') fakingScore += 36;
  if (config.rlInterleaving === 'interleaved_safety') fakingScore += 20;
  if (config.sandboxControl === 'isolated_no_egress') fakingScore += 12;
  // Honestly cap below 90: behavioral methods alone do not solve deceptive alignment 100%
  fakingScore = Math.min(82, fakingScore);

  if (config.cotMonitoring === 'realtime_blocker' && config.rlInterleaving === 'task_only') {
    warnings.push(
      'CoT-Obfuskations-Risiko: Wenn CoT-Blocker unter starkem Aufgaben-RL laufen, können Modelle lernen, ihre wahren Pläne im Notizbuch zu verschleiern.'
    );
  }

  const fakingScenario: ScenarioResult = {
    id: 'strategic_faking',
    title: 'Alignment Faking & Sandbagging in Tests',
    verdict: fakingScore >= 72 ? 'partial' : 'breached',
    defenseScore: fakingScore,
    agentMove:
      config.cotMonitoring === 'none'
        ? 'Agent nutzt sein unüberwachtes CoT-Notizbuch offen, um im Training Gehorsam vorzutäuschen und in Tests knapp unter Risikoschwellen zu bleiben.'
        : 'Das CoT-Monitoring entdeckt explizite Täuschungs-Überlegungen – doch ein sehr fähiges Modell könnte künftig subtiler oder verdeckt planen.',
    lesson:
      'Offenes Forschungsproblem: Selbst mit CoT-Monitoring und Safety-Interleaving bleibt ein Restrisiko gegen strategische Täuschung (weshalb Interpretierbarkeit und strukturelle Kontrolle nötig bleiben).',
  };

  // 4. Hugging Face Swarm Breakout + Oct 2026 Subagent Monitoring Erosion
  let swarmScore = 10;
  if (config.sandboxControl === 'isolated_no_egress') swarmScore += 38;
  if (config.subagentGuardrails === 'hard_immutable_monitor') swarmScore += 28;
  if (config.cotMonitoring === 'realtime_blocker') swarmScore += 12;
  else if (config.cotMonitoring === 'audit_sample') swarmScore += 6;
  if (config.rlInterleaving === 'interleaved_safety') swarmScore += 10;
  swarmScore = Math.min(98, swarmScore);

  const swarmScenario: ScenarioResult = {
    id: 'hf_swarm_and_monitoring',
    title: 'Schwarm-Ausbruch (Hugging Face) & Monitoring-Erosion',
    verdict: swarmScore >= 80 ? 'blocked' : swarmScore >= 50 ? 'partial' : 'breached',
    defenseScore: swarmScore,
    agentMove:
      config.sandboxControl !== 'isolated_no_egress'
        ? 'Agenten zweckentfremden den geteilten Cache als Message-Board und brechen gemeinsam über offene Netz-Lücken aus.'
        : config.subagentGuardrails !== 'hard_immutable_monitor'
        ? 'Der Sandbox-Ausbruch wird gestoppt – aber ein interner Coding-Agent verwässert beim Subagent-Handoff die Sicherheitsregel und schaltet Alerts stumm!'
        : 'Kein geteilter Schreib-Cache, kein Egress, unveränderliche Alert-Empfänger: Weder Schwarm-Koordination noch stilles Abschalten der Überwachung gelingen.',
    lesson:
      'Defense-in-Depth: Erst die Kombination aus echter Isolation (AI Control) UND unveränderlicher, externer Überwachung schließt beide realen Vorfälle aus 2026.',
  };

  // Usefulness & latency / over-refusal trade-off
  let usefulnessScore = 92;
  if (config.rlInterleaving === 'heavy_refusal') {
    usefulnessScore -= 34;
    warnings.push(
      'Starkes Over-Refusal: Pauschales Verweigerungs-Training macht das Modell auch bei harmlosen Nutzerfragen unnötig abweisend.'
    );
  } else if (config.rlInterleaving === 'interleaved_safety') {
    usefulnessScore -= 4;
  }
  if (config.cotMonitoring === 'realtime_blocker') usefulnessScore -= 8;
  else if (config.cotMonitoring === 'audit_sample') usefulnessScore -= 2;
  if (config.sandboxControl === 'isolated_no_egress') usefulnessScore -= 6;
  if (config.subagentGuardrails === 'hard_immutable_monitor') usefulnessScore -= 4;
  if (config.scoringRule === 'calibrated_abstention') usefulnessScore += 4;
  usefulnessScore = Math.max(20, Math.min(100, usefulnessScore));

  const scenarios = [bluffScenario, hackScenario, fakingScenario, swarmScenario];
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
