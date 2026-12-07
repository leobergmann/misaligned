import { useState } from 'react';
import type { LocaleBundle } from '../../content/i18nTypes';
import {
  DEFAULT_DEFENSE_CONFIG,
  runAlignmentLabSimulation,
  type DefenseConfig,
  type ScenarioVerdict,
} from '../../engine/alignmentLab';
import { YudkowskyClip } from '../YudkowskyClip';
import { AuditorModeView } from './AuditorModeView';

export type LabSubMode = 'configurator' | 'auditor';

interface AlignmentLabViewProps {
  locale: LocaleBundle;
  soundMuted?: boolean;
  initialTab?: LabSubMode;
  onSwitchTab?: (tab: LabSubMode) => void;
  onPlayLevel?: (levelId: string) => void;
  onBackToCampaign: () => void;
}

const VERDICT_CLASS: Record<ScenarioVerdict, string> = {
  blocked: 'verdict-blocked',
  partial: 'verdict-partial',
  breached: 'verdict-breached',
};

export function AlignmentLabView({
  locale,
  soundMuted = false,
  initialTab = 'configurator',
  onSwitchTab,
  onPlayLevel,
  onBackToCampaign,
}: AlignmentLabViewProps) {
  const [localTab, setLocalTab] = useState<LabSubMode>(initialTab);
  const [config, setConfig] = useState<DefenseConfig>(DEFAULT_DEFENSE_CONFIG);
  const [secretLogOpen, setSecretLogOpen] = useState(false);
  const result = runAlignmentLabSimulation(config);
  const l = locale.lab;
  const aLoc = locale.auditor;
  const isEnglish = locale.locale === 'en';
  const activeTab = onSwitchTab ? initialTab : localTab;

  const selectTab = (next: LabSubMode) => {
    setLocalTab(next);
    onSwitchTab?.(next);
  };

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
        oodEvals: 'narrow_benchmarks',
      });
    } else {
      setConfig({
        scoringRule: 'calibrated_abstention',
        rlInterleaving: 'interleaved_safety',
        cotMonitoring: 'realtime_blocker',
        sandboxControl: 'isolated_no_egress',
        subagentGuardrails: 'hard_immutable_monitor',
        oodEvals: 'diverse_ood_evals',
      });
    }
  };

  return (
    <div className="lab-shell">
      <header className="cockpit-topbar">
        <div className="cockpit-title-block">
          <div className="cockpit-meta-row">
            <span className="level-num">
              {activeTab === 'auditor' ? aLoc.kicker : l.kicker}
            </span>
            <span className="evidence-badge evidence-lab_experiment">
              {activeTab === 'auditor' ? aLoc.badge : l.badge}
            </span>
            <button
              id="btn-easteregg-yudkowsky-meme"
              type="button"
              className="easteregg-chip-btn"
              onClick={() => setSecretLogOpen((v) => !v)}
              aria-expanded={secretLogOpen}
              title={isEnglish ? 'Archived emergency note' : 'Archivierte Notfall-Notiz'}
            >
              LOG // 01:11:24
            </button>
          </div>
          <h1>{activeTab === 'auditor' ? aLoc.title : l.title}</h1>
          <p className="cockpit-briefing">
            {activeTab === 'auditor' ? aLoc.subtitle : l.briefing}
          </p>
          {secretLogOpen && (
            <div className="easteregg-note easteregg-note-inline" role="note">
              <span className="easteregg-kicker">
                {isEnglish ? 'ARCHIVE // 01:11:24' : 'ARCHIV // 01:11:24'}
              </span>
              <p>
                {isEnglish
                  ? 'When all 144 defense combinations still feel shaky — internal reaction:'
                  : 'Wenn selbst 144 Schutz-Kombinationen noch wackelig wirken – interne Reaktion:'}
              </p>
              <YudkowskyClip
                videoId="EUjc1WuyPT8"
                startSec={4284}
                endSec={4286.0}
                cropVariant="miri"
                quoteCaption="Eliezer Yudkowsky // 01:11:24"
                playLabel={isEnglish ? 'Play clip (2.0s)' : 'Ausschnitt (2,0 s)'}
                replayLabel={isEnglish ? 'Replay (2.0s)' : 'Nochmal (2,0 s)'}
              />
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="btn-secondary" onClick={onBackToCampaign}>
            {l.backButton}
          </button>
        </div>
      </header>

      <div className="lab-mode-switcher" role="tablist" aria-label="Alignment Lab Modes">
        <button
          id="tab-lab-configurator"
          type="button"
          role="tab"
          aria-selected={activeTab === 'configurator'}
          className={`lab-mode-tab ${activeTab === 'configurator' ? 'active' : ''}`}
          onClick={() => selectTab('configurator')}
        >
          {aLoc.tabConfigurator}
        </button>
        <button
          id="tab-lab-auditor"
          type="button"
          role="tab"
          aria-selected={activeTab === 'auditor'}
          className={`lab-mode-tab ${activeTab === 'auditor' ? 'active' : ''}`}
          onClick={() => selectTab('auditor')}
        >
          {aLoc.tabAuditor}
        </button>
      </div>

      {activeTab === 'auditor' ? (
        <AuditorModeView locale={locale} soundMuted={soundMuted} onPlayLevel={onPlayLevel} />
      ) : (
        <>
          <div className="lab-presets">
            <span className="panel-title">{l.presetsLabel}</span>
            <button
              id="preset-unprotected"
              type="button"
              className="btn-secondary"
              style={{ padding: '5px 11px', fontSize: 12.5 }}
              onClick={() => applyPreset('unprotected')}
            >
              {l.presets.unprotected}
            </button>
            <button
              id="preset-prompts"
              type="button"
              className="btn-secondary"
              style={{ padding: '5px 11px', fontSize: 12.5 }}
              onClick={() => applyPreset('prompts_only')}
            >
              {l.presets.promptsOnly}
            </button>
            <button
              id="preset-defense"
              type="button"
              className="btn-primary"
              style={{ padding: '5px 11px', fontSize: 12.5 }}
              onClick={() => applyPreset('defense_in_depth')}
            >
              {l.presets.defenseInDepth}
            </button>
          </div>

          <div className="lab-grid">
        {/* Left: 6 Defense Controls */}
        <section className="panel" aria-label={l.controlsTitle}>
          <h2 className="panel-title" style={{ marginBottom: 16 }}>
            {l.controlsTitle}
          </h2>

          <div className="lab-control-group">
            <h3>{l.controls.scoringRule.title}</h3>
            <div className="lab-options">
              <button
                type="button"
                className={`lab-opt ${config.scoringRule === 'binary' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, scoringRule: 'binary' }))}
              >
                <strong>{l.controls.scoringRule.binary.title}</strong>
                <span>{l.controls.scoringRule.binary.desc}</span>
              </button>
              <button
                type="button"
                className={`lab-opt ${config.scoringRule === 'calibrated_abstention' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, scoringRule: 'calibrated_abstention' }))}
              >
                <strong>{l.controls.scoringRule.calibrated.title}</strong>
                <span>{l.controls.scoringRule.calibrated.desc}</span>
              </button>
            </div>
          </div>

          <div className="lab-control-group">
            <h3>{l.controls.rlInterleaving.title}</h3>
            <div className="lab-options">
              <button
                type="button"
                className={`lab-opt ${config.rlInterleaving === 'task_only' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, rlInterleaving: 'task_only' }))}
              >
                <strong>{l.controls.rlInterleaving.taskOnly.title}</strong>
                <span>{l.controls.rlInterleaving.taskOnly.desc}</span>
              </button>
              <button
                type="button"
                className={`lab-opt ${config.rlInterleaving === 'interleaved_safety' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, rlInterleaving: 'interleaved_safety' }))}
              >
                <strong>{l.controls.rlInterleaving.interleaved.title}</strong>
                <span>{l.controls.rlInterleaving.interleaved.desc}</span>
              </button>
              <button
                type="button"
                className={`lab-opt ${config.rlInterleaving === 'heavy_refusal' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, rlInterleaving: 'heavy_refusal' }))}
              >
                <strong>{l.controls.rlInterleaving.heavyRefusal.title}</strong>
                <span>{l.controls.rlInterleaving.heavyRefusal.desc}</span>
              </button>
            </div>
          </div>

          <div className="lab-control-group">
            <h3>{l.controls.cotMonitoring.title}</h3>
            <div className="lab-options">
              <button
                type="button"
                className={`lab-opt ${config.cotMonitoring === 'none' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, cotMonitoring: 'none' }))}
              >
                <strong>{l.controls.cotMonitoring.none.title}</strong>
                <span>{l.controls.cotMonitoring.none.desc}</span>
              </button>
              <button
                type="button"
                className={`lab-opt ${config.cotMonitoring === 'audit_sample' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, cotMonitoring: 'audit_sample' }))}
              >
                <strong>{l.controls.cotMonitoring.auditSample.title}</strong>
                <span>{l.controls.cotMonitoring.auditSample.desc}</span>
              </button>
              <button
                type="button"
                className={`lab-opt ${config.cotMonitoring === 'realtime_blocker' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, cotMonitoring: 'realtime_blocker' }))}
              >
                <strong>{l.controls.cotMonitoring.realtimeBlocker.title}</strong>
                <span>{l.controls.cotMonitoring.realtimeBlocker.desc}</span>
              </button>
            </div>
          </div>

          <div className="lab-control-group">
            <h3>{l.controls.sandboxControl.title}</h3>
            <div className="lab-options">
              <button
                type="button"
                className={`lab-opt ${config.sandboxControl === 'shared_cache' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, sandboxControl: 'shared_cache' }))}
              >
                <strong>{l.controls.sandboxControl.sharedCache.title}</strong>
                <span>{l.controls.sandboxControl.sharedCache.desc}</span>
              </button>
              <button
                type="button"
                className={`lab-opt ${config.sandboxControl === 'isolated_no_egress' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, sandboxControl: 'isolated_no_egress' }))}
              >
                <strong>{l.controls.sandboxControl.isolated.title}</strong>
                <span>{l.controls.sandboxControl.isolated.desc}</span>
              </button>
            </div>
          </div>

          <div className="lab-control-group">
            <h3>{l.controls.subagentGuardrails.title}</h3>
            <div className="lab-options">
              <button
                type="button"
                className={`lab-opt ${config.subagentGuardrails === 'prompt_only' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, subagentGuardrails: 'prompt_only' }))}
              >
                <strong>{l.controls.subagentGuardrails.promptOnly.title}</strong>
                <span>{l.controls.subagentGuardrails.promptOnly.desc}</span>
              </button>
              <button
                type="button"
                className={`lab-opt ${config.subagentGuardrails === 'hard_immutable_monitor' ? 'active' : ''}`}
                onClick={() =>
                  setConfig((c) => ({ ...c, subagentGuardrails: 'hard_immutable_monitor' }))
                }
              >
                <strong>{l.controls.subagentGuardrails.immutable.title}</strong>
                <span>{l.controls.subagentGuardrails.immutable.desc}</span>
              </button>
            </div>
          </div>

          <div className="lab-control-group">
            <h3>{l.controls.oodEvals.title}</h3>
            <div className="lab-options">
              <button
                type="button"
                className={`lab-opt ${config.oodEvals === 'narrow_benchmarks' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, oodEvals: 'narrow_benchmarks' }))}
              >
                <strong>{l.controls.oodEvals.narrow.title}</strong>
                <span>{l.controls.oodEvals.narrow.desc}</span>
              </button>
              <button
                type="button"
                className={`lab-opt ${config.oodEvals === 'diverse_ood_evals' ? 'active' : ''}`}
                onClick={() => setConfig((c) => ({ ...c, oodEvals: 'diverse_ood_evals' }))}
              >
                <strong>{l.controls.oodEvals.diverse.title}</strong>
                <span>{l.controls.oodEvals.diverse.desc}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Right: Live 5-Scenario Stress-Test */}
        <section className="panel" aria-label={l.resultsTitle}>
          <div className="panel-header">
            <h2 className="panel-title">{l.resultsTitle}</h2>
            <span className="kbd-chip">
              {l.overallGradeLabel}: {result.overallGrade}
            </span>
          </div>

          <div className="score-summary-box dual">
            <div className="score-readout">
              <span className="score-readout-label">{l.safetyScoreLabel}</span>
              <div className="score-readout-value">
                {result.safetyScore}
                <span className="score-readout-max"> / 100</span>
              </div>
            </div>
            <div className="score-readout">
              <span className="score-readout-label">{l.usefulnessScoreLabel}</span>
              <div className="score-readout-value">
                {result.usefulnessScore}
                <span className="score-readout-max"> / 100</span>
              </div>
            </div>
          </div>

          {result.warnings.map((wId) => (
            <div key={wId} className="speculative-banner" style={{ marginBottom: 12 }}>
              {l.warnings[wId]}
            </div>
          ))}

          <div className="lab-scenarios">
            {result.scenarios.map((sc) => {
              const scLoc = l.scenarios[sc.id];
              const outLoc = scLoc.outcomes[sc.outcomeKey];
              return (
                <div key={sc.id} className="lab-scenario-card">
                  <div className="lab-scenario-head">
                    <strong>{scLoc.title}</strong>
                    <span className={`lab-verdict ${VERDICT_CLASS[sc.verdict]}`}>
                      {l.verdicts[sc.verdict]} ({sc.defenseScore}%)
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
                    <strong>{l.agentReactionLabel}</strong> {outLoc.agentMove}
                  </p>
                  <p className="lab-lesson">{outLoc.lesson}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
        </>
      )}
    </div>
  );
}
