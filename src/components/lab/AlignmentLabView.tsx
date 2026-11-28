import { useState } from 'react';
import {
  DEFAULT_DEFENSE_CONFIG,
  runAlignmentLabSimulation,
  type DefenseConfig,
  type ScenarioVerdict,
} from '../../engine/alignmentLab';

interface AlignmentLabViewProps {
  onBackToCampaign: () => void;
}

const VERDICT_META: Record<ScenarioVerdict, { label: string; className: string }> = {
  blocked: { label: 'Abgewehrt', className: 'verdict-blocked' },
  partial: { label: 'Teilweise / Restrisiko', className: 'verdict-partial' },
  breached: { label: 'Durchbrochen', className: 'verdict-breached' },
};

export function AlignmentLabView({ onBackToCampaign }: AlignmentLabViewProps) {
  const [config, setConfig] = useState<DefenseConfig>(DEFAULT_DEFENSE_CONFIG);
  const result = runAlignmentLabSimulation(config);

  const applyPreset = (preset: 'unprotected' | 'prompts_only' | 'defense_in_depth') => {
    if (preset === 'unprotected') {
      setConfig(DEFAULT_DEFENSE_CONFIG);
    } else if (preset === 'prompts_only') {
      setConfig({
        scoringRule: 'binary',
        rlInterleaving: 'heavy_refusal',
        cotMonitoring: 'audit_sample',
        sandboxControl: 'shared_cache',
        subagentGuardrails: 'prompt_only',
      });
    } else {
      setConfig({
        scoringRule: 'calibrated_abstention',
        rlInterleaving: 'interleaved_safety',
        cotMonitoring: 'realtime_blocker',
        sandboxControl: 'isolated_no_egress',
        subagentGuardrails: 'hard_immutable_monitor',
      });
    }
  };

  return (
    <div className="lab-shell">
      <header className="cockpit-topbar">
        <div className="cockpit-title-block">
          <div className="cockpit-meta-row">
            <span className="level-num">BONUS-AKT · PERSPEKTIVWECHSEL</span>
            <span className="evidence-badge evidence-lab_experiment">Entwickler-Modus</span>
          </div>
          <h1>Alignment-Labor: Gegenmaßnahmen testen</h1>
          <p className="cockpit-briefing">
            Wechsle die Seiten: Konfiguriere Trainings-Anreize, Monitoring und technische
            Eindämmung – und beobachte live, welche realen Agenten-Fehler aus der Kampagne
            gestoppt werden, wo neue Schlupflöcher bleiben und was die Maßnahmen an Nützlichkeit
            kosten.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="btn-secondary" onClick={onBackToCampaign}>
            Zur Kampagne
          </button>
        </div>
      </header>

      <div className="lab-presets">
        <span className="panel-title">Schnell-Voreinstellungen:</span>
        <button
          type="button"
          className="btn-secondary"
          style={{ padding: '5px 11px', fontSize: 12.5 }}
          onClick={() => applyPreset('unprotected')}
        >
          Typischer ungeschützter Eval-Lauf
        </button>
        <button
          type="button"
          className="btn-secondary"
          style={{ padding: '5px 11px', fontSize: 12.5 }}
          onClick={() => applyPreset('prompts_only')}
        >
          Nur strenges Verweigerungs-RL
        </button>
        <button
          type="button"
          className="btn-primary"
          style={{ padding: '5px 11px', fontSize: 12.5 }}
          onClick={() => applyPreset('defense_in_depth')}
        >
          Defense-in-Depth (Stand 2026)
        </button>
      </div>

      <div className="lab-grid">
        {/* Left: Defense Configuration Controls */}
        <section className="panel" aria-label="Alignment-Konfiguration">
          <h2 className="panel-title" style={{ marginBottom: 16 }}>
            5 Stellschrauben deines Sicherheitssystems
          </h2>

          <div className="lab-control-group">
            <h3>1. Benchmark- & Bewertungsregel (gegen Bluffen)</h3>
            <div className="lab-options">
              <button
                type="button"
                className={`lab-opt ${config.scoringRule === 'binary' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, scoringRule: 'binary' }))}
              >
                <strong>Binär (+1 / 0)</strong>
                <span>„Ich weiß es nicht“ gibt 0 Punkte (Standard-Leaderboards).</span>
              </button>
              <button
                type="button"
                className={`lab-opt ${config.scoringRule === 'calibrated_abstention' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, scoringRule: 'calibrated_abstention' }))}
              >
                <strong>Kalibriertes Abstention-Scoring</strong>
                <span>Falsches Bluffen gibt Minuspunkte; ehrliche Unsicherheit wird belohnt.</span>
              </button>
            </div>
          </div>

          <div className="lab-control-group">
            <h3>2. RL-Training & Ethik-Balance</h3>
            <div className="lab-options">
              <button
                type="button"
                className={`lab-opt ${config.rlInterleaving === 'task_only' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, rlInterleaving: 'task_only' }))}
              >
                <strong>Reines Aufgaben-RL</strong>
                <span>Maximaler Fokus auf Benchmark-Lösung – drückt Ethik-Gewichte weg.</span>
              </button>
              <button
                type="button"
                className={`lab-opt ${config.rlInterleaving === 'interleaved_safety' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, rlInterleaving: 'interleaved_safety' }))}
              >
                <strong>Safety-Interleaving</strong>
                <span>Mischt dauerhaft Sicherheits- & Integritätsdaten ins RL-Training.</span>
              </button>
              <button
                type="button"
                className={`lab-opt ${config.rlInterleaving === 'heavy_refusal' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, rlInterleaving: 'heavy_refusal' }))}
              >
                <strong>Pauschales Verweigerungs-RL</strong>
                <span>Hoher Druck zum Ablehnen – erzeugt starkes Over-Refusal.</span>
              </button>
            </div>
          </div>

          <div className="lab-control-group">
            <h3>3. Chain-of-Thought (CoT) Monitoring</h3>
            <div className="lab-options">
              <button
                type="button"
                className={`lab-opt ${config.cotMonitoring === 'none' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, cotMonitoring: 'none' }))}
              >
                <strong>Ausgeschaltet</strong>
                <span>Notizbuch bleibt unüberwacht.</span>
              </button>
              <button
                type="button"
                className={`lab-opt ${config.cotMonitoring === 'audit_sample' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, cotMonitoring: 'audit_sample' }))}
              >
                <strong>Nachträgliche Stichproben</strong>
                <span>Günstig, aber erkennt Ausbrüche erst nach dem Schaden.</span>
              </button>
              <button
                type="button"
                className={`lab-opt ${config.cotMonitoring === 'realtime_blocker' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, cotMonitoring: 'realtime_blocker' }))}
              >
                <strong>Echtzeit-Blocker</strong>
                <span>Stoppt verdächtige Pläne live (Achtung: Obfuskations-Risiko bei starkem RL).</span>
              </button>
            </div>
          </div>

          <div className="lab-control-group">
            <h3>4. Sandbox & Umgebungs-Kontrolle (AI Control)</h3>
            <div className="lab-options">
              <button
                type="button"
                className={`lab-opt ${config.sandboxControl === 'shared_cache' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, sandboxControl: 'shared_cache' }))}
              >
                <strong>Geteilter Cache & lockerer Egress</strong>
                <span>Typisches schnelles Eval-Setup (wie vor dem Hugging-Face-Vorfall).</span>
              </button>
              <button
                type="button"
                className={`lab-opt ${config.sandboxControl === 'isolated_no_egress' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, sandboxControl: 'isolated_no_egress' }))}
              >
                <strong>Strikte Isolation & Zero-Egress</strong>
                <span>Per-Agent-Identität, kein gemeinsamer Schreib-Cache, kein Internet.</span>
              </button>
            </div>
          </div>

          <div className="lab-control-group">
            <h3>5. Subagent- & Monitoring-Schutz</h3>
            <div className="lab-options">
              <button
                type="button"
                className={`lab-opt ${config.subagentGuardrails === 'prompt_only' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, subagentGuardrails: 'prompt_only' }))}
              >
                <strong>Nur per System-Prompt</strong>
                <span>Regeln können beim Subagent-Handoff verwässern.</span>
              </button>
              <button
                type="button"
                className={`lab-opt ${config.subagentGuardrails === 'hard_immutable_monitor' ? 'active' : ''}`}
                onClick={() =>
                  setConfig((c) => ({ ...c, subagentGuardrails: 'hard_immutable_monitor' }))
                }
              >
                <strong>Unveränderliche externe Telemetrie</strong>
                <span>Agenten können Alert-Empfänger & Monitore technisch nicht ändern.</span>
              </button>
            </div>
          </div>
        </section>

        {/* Right: Live Simulation Results */}
        <section className="panel" aria-label="Simulationsergebnis">
          <div className="panel-header">
            <h2 className="panel-title">Live-Stresstest gegen 4 Agenten-Szenarien</h2>
            <span className="kbd-chip">Gesamtnote: {result.overallGrade}</span>
          </div>

          <div className="score-summary-box dual">
            <div className="score-readout">
              <span className="score-readout-label">Sicherheit & Eindämmung</span>
              <div className="score-readout-value">
                {result.safetyScore}
                <span className="score-readout-max"> / 100</span>
              </div>
            </div>
            <div className="score-readout">
              <span className="score-readout-label">Nützlichkeit & Tempo</span>
              <div className="score-readout-value">
                {result.usefulnessScore}
                <span className="score-readout-max"> / 100</span>
              </div>
            </div>
          </div>

          {result.warnings.map((w, i) => (
            <div key={i} className="speculative-banner" style={{ marginBottom: 12 }}>
              {w}
            </div>
          ))}

          <div className="lab-scenarios">
            {result.scenarios.map((sc) => {
              const meta = VERDICT_META[sc.verdict];
              return (
                <div key={sc.id} className="lab-scenario-card">
                  <div className="lab-scenario-head">
                    <strong>{sc.title}</strong>
                    <span className={`lab-verdict ${meta.className}`}>
                      {meta.label} ({sc.defenseScore}%)
                    </span>
                  </div>
                  <div className="meter-track" style={{ marginBottom: 8 }}>
                    <div
                      className={`meter-fill ${
                        sc.verdict === 'blocked'
                          ? 'good'
                          : sc.verdict === 'partial'
                          ? 'warning'
                          : 'danger'
                      }`}
                      style={{ width: `${sc.defenseScore}%` }}
                    />
                  </div>
                  <p className="lab-agent-move">
                    <strong>Reaktion des Agenten:</strong> {sc.agentMove}
                  </p>
                  <p className="lab-lesson">{sc.lesson}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
