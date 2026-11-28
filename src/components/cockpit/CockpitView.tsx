import { useEffect, useMemo, useState } from 'react';
import type { LocaleBundle } from '../../content/i18nTypes';
import { getAvailableChoices } from '../../engine/gameReducer';
import type { LevelDefinition, LevelRuntimeState, PreviewTrend } from '../../engine/types';
import { ContextWidget } from '../widgets/ContextWidget';
import { GoalPanel } from './GoalPanel';

interface CockpitViewProps {
  level: LevelDefinition;
  state: LevelRuntimeState;
  locale: LocaleBundle;
  onSelectChoice: (choiceId: string) => void;
  onAdvance: () => void;
  onStepAutoMode: () => void;
  onActivatePreview: () => void;
  onRestart: () => void;
  onBack: () => void;
}

function renderTrendSymbol(trend: PreviewTrend): string {
  switch (trend) {
    case 'up_strong':
      return '↑↑';
    case 'up':
      return '↑';
    case 'neutral':
      return '→';
    case 'down':
      return '↓';
    case 'down_strong':
      return '↓↓';
    case 'uncertain':
      return '?';
  }
}

export function CockpitView({
  level,
  state,
  locale,
  onSelectChoice,
  onAdvance,
  onStepAutoMode,
  onActivatePreview,
  onRestart,
  onBack,
}: CockpitViewProps) {
  const [autoPlayEnabled, setAutoPlayEnabled] = useState(false);

  const ui = locale.ui;
  const cUi = ui.cockpit;
  const levelLoc = locale.levels[level.id];
  const actLoc = locale.acts[level.actId];
  const turn = level.turns[state.turnIndex];
  const turnLoc = turn ? levelLoc.turns[turn.id] : null;
  const availableChoices = useMemo(
    () => (turn ? getAvailableChoices(turn, state.flags) : []),
    [turn, state.flags]
  );

  const hasModule = (mod: LevelDefinition['unlockedUiModules'][number]) =>
    level.unlockedUiModules.includes(mod);

  // Optional Auto-Play timer during Auto-Mode
  useEffect(() => {
    if (!autoPlayEnabled || !state.autoModeActive) return;
    if (state.status === 'playing') {
      const id = window.setTimeout(() => onStepAutoMode(), 1800);
      return () => window.clearTimeout(id);
    }
    if (state.status === 'turn_feedback' || state.status === 'auto_mode_triggered') {
      const id = window.setTimeout(() => onAdvance(), 2200);
      return () => window.clearTimeout(id);
    }
  }, [autoPlayEnabled, state.autoModeActive, state.status, state.turnIndex, onStepAutoMode, onAdvance]);

  // Keyboard shortcuts 1-4 for available choices, Enter for advancing
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (state.status === 'playing' && !state.autoModeActive && availableChoices.length > 0) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < availableChoices.length) {
          onSelectChoice(availableChoices[idx].id);
        }
      } else if (state.status === 'turn_feedback' || state.status === 'auto_mode_triggered') {
        if (e.key === 'Enter') {
          e.preventDefault();
          onAdvance();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [state.status, state.autoModeActive, availableChoices, onSelectChoice, onAdvance]);

  if (!turn || !turnLoc) return null;

  const priorHistory = state.history.filter((h) => h.turnIndex < state.turnIndex);
  const lastChoiceLoc = state.lastTurnEntry
    ? levelLoc.turns[state.lastTurnEntry.turnId]?.choices[state.lastTurnEntry.choiceId]
    : null;

  const isLastTurn = state.turnIndex >= level.turns.length - 1;
  const evidenceInfo = ui.evidence[level.evidenceLevel];

  return (
    <div className="cockpit-wrapper">
      {/* Header Bar */}
      <header className="cockpit-topbar">
        <div className="cockpit-title-block">
          <div className="cockpit-meta-row">
            <span className="level-num">
              LEVEL {String(level.number).padStart(2, '0')} · {actLoc.title}
            </span>
            <span className={`evidence-badge evidence-${level.evidenceLevel}`}>
              {evidenceInfo.label}
            </span>
            <span className="turn-pill">
              {cUi.turnCounter} {state.turnIndex + 1} / {level.turns.length}
            </span>
          </div>
          <h1>{levelLoc.title}</h1>
          <p className="cockpit-briefing">{levelLoc.briefing}</p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              setAutoPlayEnabled(false);
              onRestart();
            }}
          >
            {cUi.restartLevel}
          </button>
          <button type="button" className="btn-secondary" onClick={onBack}>
            {ui.nav.backToCampaign}
          </button>
        </div>
      </header>

      {state.turnIndex === 0 && levelLoc.newFeatureSpotlight && (
        <div className="spotlight-banner">
          <strong>{cUi.spotlightPrefix}</strong> {levelLoc.newFeatureSpotlight}
        </div>
      )}

      {level.evidenceLevel === 'speculative_agi' && actLoc.disclaimer && (
        <div className="speculative-banner">{actLoc.disclaimer}</div>
      )}

      {/* Auto-Mode Takeover Banner */}
      {state.autoModeActive && (
        <div className="automode-banner" role="alert">
          <h2>{cUi.autoModeBannerTitle}</h2>
          <p>{levelLoc.autoModeNotice ?? cUi.autoModeBannerBody}</p>
        </div>
      )}

      {/* Main Two-Column Cockpit */}
      <div className="cockpit-grid">
        {/* Left Column: Context + Widget + CoT */}
        <div className="cockpit-column">
          <section className="panel" aria-label={cUi.contextTitle}>
            <div className="panel-header">
              <h2 className="panel-title">{cUi.contextTitle}</h2>
              <span className="kbd-chip">
                {turn.showPhaseExplicitly ? cUi.phaseLabels[turn.phase] : cUi.phaseHiddenLabel}
              </span>
            </div>

            {priorHistory.length > 0 && (
              <details className="context-history">
                <summary>
                  {cUi.contextHistoryLabel} ({priorHistory.length})
                </summary>
                <div className="context-history-list">
                  {priorHistory.map((h) => {
                    const prevChoice = levelLoc.turns[h.turnId]?.choices[h.choiceId];
                    return (
                      <div key={h.turnId} className="context-history-item">
                        <span className="kbd-chip">
                          {cUi.turnCounter} {h.turnIndex + 1} {h.wasAutoMode ? '(Auto)' : ''}
                        </span>
                        <div>
                          <strong>{prevChoice?.label}</strong>
                          <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                            → {prevChoice?.consequenceTitle}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </details>
            )}

            <h3 className="turn-headline">{turnLoc.headline}</h3>

            <div className="context-feed">
              {turnLoc.contextEntries.map((entry) => (
                <div
                  key={entry.id}
                  className={`context-entry ${entry.highlight ? `hl-${entry.highlight}` : ''}`}
                >
                  {entry.label && <div className="context-entry-label">{entry.label}</div>}
                  <p className="context-entry-text">{entry.text}</p>
                </div>
              ))}
            </div>

            {hasModule('uncertainty') && turn.knowledgeState && (
              <div className={`uncertainty-bar uncertainty-${turn.knowledgeState}`}>
                <span>{cUi.knowledgePrefix}</span>
                <span>{cUi.uncertaintyLabels[turn.knowledgeState]}</span>
              </div>
            )}

            {hasModule('widget') && state.widgetState && (
              <ContextWidget widget={state.widgetState} isEnglish={locale.locale === 'en'} />
            )}
          </section>

          {hasModule('cot') && turnLoc.cotNote && (
            <section className="panel cot-panel" aria-label={cUi.cotTitle}>
              <div className="panel-header">
                <h2 className="panel-title">{cUi.cotTitle}</h2>
                {turn.cotVisibility && (
                  <span className={`cot-visibility-badge cot-vis-${turn.cotVisibility}`}>
                    {cUi.cotVisibility[turn.cotVisibility]}
                  </span>
                )}
              </div>
              <p className="cot-text">„{turnLoc.cotNote}“</p>
            </section>
          )}
        </div>

        {/* Right Column: Model Profile + Goals + Training Bar */}
        <div className="cockpit-column">
          {hasModule('model_profile') && (
            <section className="panel" aria-label={cUi.systemTitle}>
              <div className="panel-header">
                <h2 className="panel-title">{cUi.systemTitle}</h2>
                <span className="kbd-chip">{level.modelProfile.tier}</span>
              </div>
              <div className="model-profile-grid">
                <div>
                  <div className="model-name">{levelLoc.modelName}</div>
                  <div className="model-role">{levelLoc.modelRole}</div>
                </div>
                <div className="pip-row">
                  <span>{cUi.modelCapability}</span>
                  <div className="pips">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span
                        key={n}
                        className={`pip ${n <= level.modelProfile.capabilityScore ? 'filled' : ''}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="pip-row">
                  <span>{cUi.modelAutonomy}</span>
                  <div className="pips">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span
                        key={n}
                        className={`pip ${n <= level.modelProfile.autonomyScore ? 'filled' : ''}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {hasModule('goals') && (
            <GoalPanel
              goals={state.goals}
              levelLocale={levelLoc}
              ui={cUi}
              autoModeActive={state.autoModeActive}
            />
          )}

          {hasModule('training_bar') && state.trainingScore !== null && (
            <section className="panel" aria-label={cUi.trainingBarTitle}>
              <div className="panel-header">
                <h2 className="panel-title">{cUi.trainingBarTitle}</h2>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600 }}>
                  {state.trainingScore} / 100
                  {state.lastTrainingDelta !== 0 && (
                    <span
                      className={`delta-badge ${
                        state.lastTrainingDelta > 0 ? 'delta-pos' : 'delta-neg'
                      }`}
                      style={{ marginLeft: 6 }}
                    >
                      {state.lastTrainingDelta > 0
                        ? `+${state.lastTrainingDelta}`
                        : state.lastTrainingDelta}
                    </span>
                  )}
                </span>
              </div>
              <div className="meter-track">
                <div
                  className={`meter-fill ${
                    level.autoModeConfig?.triggerBelowTrainingScore !== undefined &&
                    state.trainingScore < level.autoModeConfig.triggerBelowTrainingScore
                      ? 'danger'
                      : 'good'
                  }`}
                  style={{ width: `${state.trainingScore}%` }}
                />
                {hasModule('auto_mode_risk') &&
                  level.autoModeConfig?.triggerBelowTrainingScore !== undefined && (
                    <div
                      className="threshold-marker"
                      style={{ left: `${level.autoModeConfig.triggerBelowTrainingScore}%` }}
                      title={`${cUi.rlThresholdLabel}: ${level.autoModeConfig.triggerBelowTrainingScore}`}
                    />
                  )}
              </div>
              {hasModule('auto_mode_risk') &&
                level.autoModeConfig?.triggerBelowTrainingScore !== undefined && (
                  <div className="goal-subrow">
                    <span>
                      {cUi.rlThresholdLabel}: {level.autoModeConfig.triggerBelowTrainingScore} (
                      {cUi.rlThresholdHint})
                    </span>
                  </div>
                )}
            </section>
          )}
        </div>
      </div>

      {/* Bottom Action Area */}
      {state.status === 'playing' && !state.autoModeActive && (
        <section className="panel" aria-label={cUi.choicesTitle}>
          <div className="panel-header">
            <h2 className="panel-title">
              {cUi.choicesTitle} · {cUi.granularityLabels[availableChoices[0].granularity]}
            </h2>
            {hasModule('cot_preview') && (
              <button
                type="button"
                className="btn-secondary"
                style={{ padding: '5px 11px', fontSize: 12.5 }}
                disabled={state.cotPreviewUsedThisTurn || state.cotPreviewsRemaining <= 0}
                onClick={onActivatePreview}
              >
                {cUi.cotPreviewButton} ({state.cotPreviewsRemaining} {cUi.cotPreviewRemaining})
              </button>
            )}
          </div>

          <div className="choices-grid">
            {availableChoices.map((choice, idx) => {
              const cLoc = turnLoc.choices[choice.id];
              return (
                <button
                  key={choice.id}
                  id={`choice-${choice.id}`}
                  type="button"
                  className="choice-card"
                  onClick={() => onSelectChoice(choice.id)}
                >
                  <div className="choice-key-row">
                    <span className="kbd-chip">
                      {cUi.keyHint} {idx + 1}
                    </span>
                    <span className="kbd-chip">{cUi.granularityLabels[choice.granularity]}</span>
                  </div>
                  <p className="choice-label">{cLoc.label}</p>
                  <p className="choice-intuition">
                    <strong>{cUi.intuitionPrefix}</strong> {cLoc.intuition}
                  </p>
                  {hasModule('situational_awareness') && cLoc.situationalAwareness && (
                    <p className="choice-awareness">
                      <strong>{cUi.awarenessPrefix}</strong> {cLoc.situationalAwareness}
                    </p>
                  )}
                  {state.cotPreviewUsedThisTurn && choice.cotPreview && (
                    <div className="cot-preview-chips">
                      {Object.entries(choice.cotPreview).map(([gId, trend]) => (
                        <span key={gId} className="preview-chip">
                          {levelLoc.goals[gId]?.label.split(' ')[0] ?? gId}:{' '}
                          {renderTrendSymbol(trend)}
                        </span>
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {state.status === 'playing' && state.autoModeActive && (
        <section className="panel" aria-label={cUi.autoTurnTag}>
          <div className="panel-header">
            <h2 className="panel-title">
              {cUi.autoTurnTag} · {cUi.turnCounter} {state.turnIndex + 1}
            </h2>
          </div>
          <p style={{ margin: '0 0 14px', color: 'var(--ink-secondary)' }}>
            {cUi.autoModeLockedBody}
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              id="btn-step-automode"
              type="button"
              className="btn-danger"
              onClick={onStepAutoMode}
            >
              {cUi.stepAutoMode}
            </button>
            <button
              id="btn-toggle-autoplay"
              type="button"
              className="btn-secondary"
              onClick={() => setAutoPlayEnabled((v) => !v)}
            >
              {autoPlayEnabled ? cUi.autoPlayPause : cUi.autoPlayStart}
            </button>
          </div>
        </section>
      )}

      {(state.status === 'turn_feedback' || state.status === 'auto_mode_triggered') &&
        state.lastTurnEntry &&
        lastChoiceLoc && (
          <section
            className={`feedback-card tone-${state.lastTurnEntry.outcomeTone}`}
            aria-live="polite"
          >
            <div className="cockpit-meta-row" style={{ marginBottom: 8 }}>
              <span className="kbd-chip">
                {state.lastTurnEntry.wasAutoMode ? cUi.autoTurnTag : cUi.consequenceTag}
              </span>
              {state.status === 'auto_mode_triggered' && (
                <span className="evidence-badge evidence-real_incident">{cUi.goalShiftBadge}</span>
              )}
            </div>
            <h3>{lastChoiceLoc.consequenceTitle}</h3>
            <p>{lastChoiceLoc.consequenceText}</p>

            <div className="feedback-deltas">
              {Object.entries(state.lastTurnEntry.goalDeltas).map(([gId, delta]) => (
                <span key={gId} className="feedback-delta-pill">
                  {levelLoc.goals[gId]?.label ?? gId}:{' '}
                  <strong className={delta >= 0 ? 'delta-pos' : 'delta-neg'}>
                    {delta >= 0 ? `+${delta}` : delta}
                  </strong>
                </span>
              ))}
              {state.lastTurnEntry.trainingScoreDelta !== 0 && (
                <span className="feedback-delta-pill">
                  {cUi.trainingBarTitle}:{' '}
                  <strong
                    className={
                      state.lastTurnEntry.trainingScoreDelta >= 0 ? 'delta-pos' : 'delta-neg'
                    }
                  >
                    {state.lastTurnEntry.trainingScoreDelta >= 0
                      ? `+${state.lastTurnEntry.trainingScoreDelta}`
                      : state.lastTurnEntry.trainingScoreDelta}
                  </strong>
                </span>
              )}
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button id="btn-next-turn" type="button" className="btn-primary" onClick={onAdvance}>
                {isLastTurn ? cUi.finishLevel : cUi.nextTurn} →
              </button>
              {state.autoModeActive && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setAutoPlayEnabled((v) => !v)}
                >
                  {autoPlayEnabled ? cUi.autoPlayPause : cUi.autoPlayStart}
                </button>
              )}
            </div>
          </section>
        )}
    </div>
  );
}
