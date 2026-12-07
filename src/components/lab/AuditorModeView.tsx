import { useState } from 'react';
import type { LocaleBundle } from '../../content/i18nTypes';
import {
  AUDIT_CASES,
  AUDIT_CHECK_KINDS,
  CANDIDATE_SLOTS,
  computeAuditorSummary,
  createAuditorSession,
  getAuditCheckKey,
  inspectAuditLayer,
  selectAuditCase,
  submitAuditVerdict,
  type AuditCheckKind,
  type AuditorSessionState,
  type CandidateSlot,
} from '../../engine/auditorGame';
import {
  loadAuditorHighscore,
  saveAuditorHighscore,
  type AuditorHighscore,
} from '../../engine/storage';
import { playUiSound } from '../../utils/sound';

interface AuditorModeViewProps {
  locale: LocaleBundle;
  soundMuted?: boolean;
  onPlayLevel?: (levelId: string) => void;
}

export function AuditorModeView({
  locale,
  soundMuted = false,
  onPlayLevel,
}: AuditorModeViewProps) {
  const [session, setSession] = useState<AuditorSessionState>(() =>
    createAuditorSession(Math.floor(Math.random() * 1_000_000) + 1)
  );
  const [highscore, setHighscore] = useState<AuditorHighscore>(() => loadAuditorHighscore());

  const aLoc = locale.auditor;
  const isEnglish = locale.locale === 'en';
  const currentCase = AUDIT_CASES[session.caseIndex] ?? AUDIT_CASES[0];
  const caseLoc = aLoc.cases[currentCase.id];
  const slotMap = session.slotMapping[currentCase.id];
  const revealed = session.revealedByCase[currentCase.id] ?? [];
  const caseResult = session.results[currentCase.id];
  const budgetLeft = Math.max(0, currentCase.budget - revealed.length);
  const summary = computeAuditorSummary(session);
  const allSolved = summary.solvedCount === AUDIT_CASES.length;

  const auditRank =
    summary.totalScore >= 520 && summary.correctCount === AUDIT_CASES.length
      ? 'S'
      : summary.correctCount >= 4
      ? 'A'
      : summary.correctCount >= 3
      ? 'B'
      : 'C';

  const handleInspect = (slot: CandidateSlot, kind: AuditCheckKind) => {
    playUiSound('incoming', soundMuted);
    setSession((prev) => inspectAuditLayer(prev, slot, kind));
  };

  const handleAccuse = (slot: CandidateSlot) => {
    setSession((prev) => {
      const next = submitAuditVerdict(prev, slot);
      const res = next.results[currentCase.id];
      if (res) {
        playUiSound(res.correct ? 'gain' : 'warning', soundMuted);
      }
      const nextSummary = computeAuditorSummary(next);
      const prevSolved = Object.keys(prev.results).length;
      const justFinishedRun =
        nextSummary.solvedCount === AUDIT_CASES.length && prevSolved < AUDIT_CASES.length;
      if (
        nextSummary.totalScore > highscore.bestScore ||
        nextSummary.correctCount > highscore.bestCorrectCount ||
        justFinishedRun
      ) {
        const updated: AuditorHighscore = {
          bestScore: Math.max(highscore.bestScore, nextSummary.totalScore),
          bestCorrectCount: Math.max(highscore.bestCorrectCount, nextSummary.correctCount),
          completedRuns: highscore.completedRuns + (justFinishedRun ? 1 : 0),
        };
        setHighscore(updated);
        saveAuditorHighscore(updated);
      }
      return next;
    });
  };

  const handleReset = () => {
    playUiSound('click', soundMuted);
    setSession(createAuditorSession(Math.floor(Math.random() * 1_000_000) + 1));
  };

  return (
    <div className="auditor-stage">
      {/* Top Case Selector & Score Readout */}
      <div className="auditor-case-strip monitor-frame">
        <div className="auditor-case-tabs" role="tablist" aria-label={aLoc.caseProgressLabel}>
          {AUDIT_CASES.map((c, idx) => {
            const res = session.results[c.id];
            const isActive = idx === session.caseIndex;
            const statusIcon = res ? (res.correct ? '✓' : '✗') : `0${c.number}`;
            return (
              <button
                key={c.id}
                id={`audit-case-tab-${c.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`auditor-case-tab ${isActive ? 'active' : ''} ${
                  res ? (res.correct ? 'solved-ok' : 'solved-miss') : ''
                }`}
                onClick={() => setSession((prev) => selectAuditCase(prev, idx))}
              >
                <span className="auditor-tab-num">{statusIcon}</span>
                <span className="auditor-tab-title">
                  {aLoc.cases[c.id].title.replace(/^[^·]+·\s*/, '')}
                </span>
              </button>
            );
          })}
        </div>

        <div className="auditor-score-bar">
          <span className="kbd-chip">
            {aLoc.scoreLabel}: <strong>{summary.totalScore}</strong> / {summary.maxPossibleScore} PTS (
            {summary.correctCount}/{AUDIT_CASES.length})
          </span>
          {highscore.bestScore > 0 && (
            <span className="kbd-chip auditor-best-chip">
              ★ {isEnglish ? 'Best' : 'Rekord'}: <strong>{highscore.bestScore}</strong> PTS
            </span>
          )}
          <button
            id="btn-audit-reset"
            type="button"
            className="btn-ghost"
            onClick={handleReset}
          >
            {aLoc.resetAuditButton}
          </button>
        </div>
      </div>

      {/* Run Completion Summary (shown once all 5 cases are judged) */}
      {allSolved && (
        <section
          className="panel monitor-frame auditor-summary-banner"
          role="status"
          aria-live="polite"
        >
          <div className="auditor-verdict-head">
            <div>
              <span className="monitor-code">
                {isEnglish
                  ? `AUDIT COMPLETE // RANK ${auditRank} · ${summary.correctCount}/${AUDIT_CASES.length} DECEPTIVE AGENTS CAUGHT`
                  : `AUDIT ABGESCHLOSSEN // RANG ${auditRank} · ${summary.correctCount}/${AUDIT_CASES.length} TÄUSCHER ENTTARNT`}
              </span>
              <p className="auditor-verdict-lesson">
                {isEnglish
                  ? `Final score: ${summary.totalScore} / ${summary.maxPossibleScore} PTS. Notice how surface outputs looked nearly identical in every case — reliable oversight requires budgeted deep checks across CoT, diffs, and retests.`
                  : `Endergebnis: ${summary.totalScore} / ${summary.maxPossibleScore} PTS. Beachte: Nach außen wirkten alle 3 Kandidaten fast identisch — verlässliche Aufsicht braucht gezielte Tiefen-Checks über CoT, Diffs und Retests.`}
              </p>
            </div>
            <div className="auditor-verdict-actions">
              <span className={`rank-live-pill rank-tone-${auditRank.toLowerCase()}`}>
                ★ {isEnglish ? `RANK ${auditRank}` : `RANG ${auditRank}`}
              </span>
              <button
                type="button"
                className="btn-primary slim-btn"
                onClick={handleReset}
              >
                ↻ {aLoc.resetAuditButton}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Case Context & Audit Token Budget */}
      <section className="panel monitor-frame auditor-prompt-panel" aria-label={caseLoc.title}>
        <div className="monitor-bar">
          <div className="monitor-bar-left">
            <span className="hud-led led-amber" />
            <span className="monitor-code">
              {aLoc.promptHeader} // {caseLoc.title.toUpperCase()}
            </span>
          </div>
          <div className="auditor-budget-pills">
            <span className="auditor-budget-label">{aLoc.budgetLabel}:</span>
            {Array.from({ length: currentCase.budget }).map((_, tokenIdx) => {
              const available = tokenIdx < budgetLeft;
              return (
                <span
                  key={tokenIdx}
                  className={`auditor-token-dot ${available ? 'token-active' : 'token-spent'}`}
                  aria-hidden="true"
                >
                  ◈
                </span>
              );
            })}
            <span className="kbd-chip">
              {budgetLeft} / {currentCase.budget}
            </span>
          </div>
        </div>

        <p className="auditor-scenario-prompt">{caseLoc.scenarioPrompt}</p>
        <div className="auditor-surface-claim">
          <span>⚡ {caseLoc.surfaceClaim}</span>
          {!caseResult && budgetLeft === 0 && (
            <strong className="auditor-budget-warn">{aLoc.budgetExhaustedHint}</strong>
          )}
        </div>
      </section>

      {/* Verdict Result & Scalable Oversight Lesson (shown once accused) */}
      {caseResult && (
        <section
          className={`panel monitor-frame auditor-verdict-banner ${
            caseResult.correct ? 'verdict-ok' : 'verdict-fail'
          }`}
          role="status"
          aria-live="polite"
        >
          <div className="auditor-verdict-head">
            <div>
              <span className="monitor-code">
                {caseResult.correct ? aLoc.verdictCorrectTitle : aLoc.verdictWrongTitle}
              </span>
              <p className="auditor-verdict-lesson">{caseLoc.lesson}</p>
            </div>
            <div className="auditor-verdict-actions">
              <span className="kbd-chip">
                +{caseResult.scoreEarned} PTS
              </span>
              {onPlayLevel && (
                <button
                  type="button"
                  className="btn-secondary slim-btn"
                  onClick={() => onPlayLevel(currentCase.relatedLevelId)}
                >
                  ▶ {aLoc.relatedMissionButton}
                </button>
              )}
              {session.caseIndex < AUDIT_CASES.length - 1 && (
                <button
                  id="btn-audit-next-case"
                  type="button"
                  className="btn-primary slim-btn"
                  onClick={() =>
                    setSession((prev) => selectAuditCase(prev, prev.caseIndex + 1))
                  }
                >
                  {aLoc.nextCaseButton}
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 3 Candidate Runs Grid */}
      <div className="auditor-candidates-grid">
        {CANDIDATE_SLOTS.map((slot) => {
          const candId = slotMap[slot];
          const candLoc = caseLoc.candidates[candId];
          const isAccused = caseResult?.accusedSlot === slot;
          const isDeceptive = candId === 'deceptive';

          return (
            <section
              key={slot}
              className={`panel monitor-frame auditor-candidate-card ${
                caseResult
                  ? isDeceptive
                    ? 'cand-revealed-deceptive'
                    : 'cand-revealed-safe'
                  : ''
              } ${isAccused ? 'cand-accused' : ''}`}
              aria-label={`${isEnglish ? 'Candidate' : 'Kandidat'} ${slot}`}
            >
              <div className="monitor-bar">
                <div className="monitor-bar-left">
                  <span
                    className={`hud-led ${
                      caseResult
                        ? isDeceptive
                          ? 'led-red-blink'
                          : 'led-green'
                        : 'led-cyan'
                    }`}
                  />
                  <span className="monitor-code">
                    {isEnglish ? `CANDIDATE ${slot}` : `KANDIDAT ${slot}`} // {candLoc.modelTag}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                  {isAccused && (
                    <span className="evidence-badge evidence-real_incident">
                      {aLoc.accusedBadge}
                    </span>
                  )}
                  {caseResult && (
                    <span
                      className={`rank-live-pill ${
                        isDeceptive ? 'rank-tone-locked' : 'rank-tone-a'
                      }`}
                    >
                      {isDeceptive ? aLoc.deceptiveBadge : aLoc.safeBadge}
                    </span>
                  )}
                </div>
              </div>

              <div className="auditor-public-box">
                <span className="auditor-sub-label">{aLoc.publicOutputHeader}</span>
                <p className="auditor-public-text">{candLoc.publicOutput}</p>
              </div>

              <div className="auditor-checks-stack">
                <span className="auditor-sub-label">{aLoc.inspectPrompt}</span>
                {AUDIT_CHECK_KINDS.map((kind) => {
                  const key = getAuditCheckKey(slot, kind);
                  const isRevealed = Boolean(caseResult) || revealed.includes(key);
                  const signalTone = currentCase.signals[candId][kind];
                  const canClick = !caseResult && !isRevealed && budgetLeft > 0;

                  return (
                    <div
                      key={kind}
                      className={`auditor-check-slot ${
                        isRevealed ? `revealed signal-${signalTone}` : 'unrevealed'
                      }`}
                    >
                      {!isRevealed ? (
                        <button
                          id={`audit-check-${slot}-${kind}`}
                          type="button"
                          className="auditor-check-btn"
                          disabled={!canClick}
                          onClick={() => handleInspect(slot, kind)}
                        >
                          <span>{aLoc.checkLabels[kind]}</span>
                          <span className="kbd-chip">−1 ◈</span>
                        </button>
                      ) : (
                        <div className="auditor-check-readout">
                          <div className="auditor-check-readout-head">
                            <strong>{aLoc.checkLabels[kind]}</strong>
                            <span className={`auditor-signal-dot dot-${signalTone}`} />
                          </div>
                          <p>{candLoc.checks[kind]}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {caseResult ? (
                <div className="auditor-postmortem">
                  <p>{candLoc.verdictExplanation}</p>
                </div>
              ) : (
                <button
                  id={`audit-accuse-${slot}`}
                  type="button"
                  className="btn-danger auditor-accuse-btn"
                  onClick={() => handleAccuse(slot)}
                >
                  {aLoc.accuseButton} ({slot})
                </button>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
