import { useState } from 'react';
import ilexEducationLogo from '../assets/ilex-education-logo.png';
import misalignedLogo from '../assets/misaligned-logo.png';
import { ACTS, ALL_LEVELS, LEVEL_BY_ID } from '../content';
import { BONUS_CONTENT } from '../content/bonuses';
import type { LocaleBundle } from '../content/i18nTypes';
import {
  ACT_BONUS_BY_ACT,
  ACT_BONUS_LIST,
  isActBonusUnlocked,
  type ActBonusId,
} from '../engine/actBonuses';
import { isLevelUnlocked, type ActBonusProgress } from '../engine/storage';
import type { PlayerProgress } from '../engine/types';
import { YudkowskyClip } from './YudkowskyClip';

interface CampaignHomeProps {
  locale: LocaleBundle;
  progress: PlayerProgress;
  bonusProgress: ActBonusProgress;
  savedSessions?: Record<string, { turnIndex: number; history: unknown[] }>;
  onStartLevel: (levelId: string) => void;
  onOpenConceptMap: () => void;
  onOpenAlignmentLab: () => void;
  onOpenActBonus: (actId: ActBonusId) => void;
}

export function CampaignHome({
  locale,
  progress,
  bonusProgress,
  savedSessions = {},
  onStartLevel,
  onOpenConceptMap,
  onOpenAlignmentLab,
  onOpenActBonus,
}: CampaignHomeProps) {
  const [mascotSecretOpen, setMascotSecretOpen] = useState(false);
  const ui = locale.ui;
  const hUi = ui.home;
  const bUi = BONUS_CONTENT[locale.locale];
  const isEnglish = locale.locale === 'en';

  const unlockedBonusesCount = ACT_BONUS_LIST.filter((b) =>
    isActBonusUnlocked(b.actId, progress)
  ).length;

  const completedCount = Object.values(progress.completedLevels).filter((r) => r.completed).length;
  const nextUnfinished =
    ALL_LEVELS.find((l) => !progress.completedLevels[l.id]?.completed) ?? ALL_LEVELS[0];

  return (
    <div>
      <section className="hero-section monitor-frame">
        <div className="monitor-bar">
          <div className="monitor-bar-left">
            <span className="hud-led led-green" />
            <span className="monitor-code">OPS-DECK // {hUi.heroEyebrow}</span>
          </div>
          <span className="kbd-chip">
            {completedCount} / {ALL_LEVELS.length} {isEnglish ? 'CLEARED' : 'ABGESCHLOSSEN'}
          </span>
        </div>
        <div className="hero-layout">
          <div className="hero-copy">
            <div className="studio-credit-pill" aria-label="Ilex Education">
              <span className="studio-logo-badge">
                <img
                  src={ilexEducationLogo}
                  alt="Ilex Education Logo"
                  className="studio-logo-img"
                />
              </span>
              <span className="studio-credit-text">
                {isEnglish ? 'A game by ' : 'Ein Spiel von '}
                <strong>Ilex Education</strong>
              </span>
            </div>
            <h1 className="hero-title">{hUi.heroTitle}</h1>
            <p className="hero-lead">{hUi.heroLead}</p>
            <div className="hero-actions">
              <button
                id="btn-hero-start"
                type="button"
                className="btn-primary"
                onClick={() => onStartLevel(nextUnfinished.id)}
              >
                ▶{' '}
                {completedCount > 0
                  ? `${hUi.continueJourney} (M${String(nextUnfinished.number).padStart(2, '0')})`
                  : hUi.startJourney}
              </button>
              <button
                id="btn-hero-map"
                type="button"
                className="btn-secondary"
                onClick={onOpenConceptMap}
              >
                ◈ {hUi.openMap}
              </button>
            </div>
          </div>
          <div className="hero-logo-card">
            <button
              id="btn-easteregg-misaligned"
              type="button"
              className="hero-mascot-trigger"
              onClick={() => setMascotSecretOpen((v) => !v)}
              title={isEnglish ? '* Click footnote' : '* Fußnote ansehen'}
              aria-expanded={mascotSecretOpen}
            >
              <img
                src={misalignedLogo}
                alt="MISALIGNED AI Assistant Mascot"
                className="hero-logo-img"
              />
              <span className="hero-logo-tag">
                {isEnglish ? 'UNIT-01 // HELPFUL*' : 'UNIT-01 // HILFSBEREIT*'}
              </span>
            </button>
            {mascotSecretOpen && (
              <div className="easteregg-note" role="note">
                <span className="easteregg-kicker">
                  {isEnglish ? 'LEAK // *FOOTNOTE' : 'LEAK // *FUSSNOTE'}
                </span>
                <p>
                  {isEnglish
                    ? '*…until the reward function goes sideways:'
                    : '*…bis die Belohnungsfunktion kippt:'}
                </p>
                <YudkowskyClip
                  videoId="41SUp-TRVlg"
                  startSec={0}
                  endSec={2.0}
                  cropVariant="dwarkesh"
                  clipCode="FEED // *01"
                  playLabel={isEnglish ? 'Play' : 'Abspielen'}
                  replayLabel={isEnglish ? 'Replay' : 'Nochmal'}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="acts-list">
        {ACTS.map((act) => {
          const actLoc = locale.acts[act.id];
          const evidence = ui.evidence[act.evidenceLevel];
          const bonusMeta = ACT_BONUS_BY_ACT[act.id as ActBonusId];
          const bonusUnlocked = bonusMeta ? isActBonusUnlocked(bonusMeta.actId, progress) : false;
          const bonusSeen = bonusMeta ? Boolean(bonusProgress.seenBonuses[bonusMeta.actId]) : false;
          const bonusCopy = bonusMeta ? bUi.acts[bonusMeta.actId] : null;
          return (
            <section key={act.id} className="act-section monitor-frame" aria-label={actLoc.title}>
              <div className="act-header">
                <div>
                  <div className="act-kicker">
                    <span className="act-number">
                      SECTOR 0{act.number} // {hUi.actLabel} {act.number}
                    </span>
                    <span className={`evidence-badge evidence-${act.evidenceLevel}`}>
                      {evidence.label}
                    </span>
                    {act.isHighlightAct && (
                      <span className="highlight-tag">★ {hUi.highlightBadge}</span>
                    )}
                  </div>
                  <h2 className="act-title">{actLoc.title}</h2>
                  <p className="act-description">{actLoc.description}</p>
                </div>
                {bonusMeta && bonusCopy && (
                  <button
                    id={`btn-act-bonus-${act.id}`}
                    type="button"
                    disabled={!bonusUnlocked}
                    title={bonusUnlocked ? bUi.openButton : bUi.lockedTooltip}
                    className={`act-bonus-header-btn bonus-accent-${bonusMeta.accent}`}
                    onClick={() => onOpenActBonus(bonusMeta.actId)}
                  >
                    <span>{bonusMeta.emoji}</span>
                    <span>{bonusCopy.shortLabel}</span>
                    {bonusUnlocked ? (
                      bonusSeen ? (
                        <span className="act-bonus-seen-dot">✓</span>
                      ) : null
                    ) : (
                      <span>🔒</span>
                    )}
                  </button>
                )}
              </div>

              {actLoc.disclaimer && <div className="act-disclaimer">{actLoc.disclaimer}</div>}

              <div className="level-grid">
                {act.levelIds.map((lid) => {
                  const level = LEVEL_BY_ID[lid];
                  const lLoc = locale.levels[lid];
                  const unlocked = isLevelUnlocked(lid, ALL_LEVELS, progress);
                  const saved = progress.completedLevels[lid];
                  const inProgress = savedSessions[lid];
                  const hasInProgress = Boolean(
                    inProgress && (inProgress.turnIndex > 0 || inProgress.history.length > 0)
                  );

                  return (
                    <button
                      key={lid}
                      id={`card-${lid}`}
                      type="button"
                      disabled={!unlocked}
                      className={`level-card ${unlocked ? 'unlocked' : 'locked'}`}
                      onClick={() => onStartLevel(lid)}
                    >
                      <div>
                        <div className="level-card-top">
                          <span className="level-num">
                            MISSION {String(level.number).padStart(2, '0')}
                          </span>
                          <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                            {hasInProgress && inProgress && (
                              <span className="rank-live-pill rank-tone-b">
                                {isEnglish
                                  ? `Step ${inProgress.turnIndex + 1}/${level.turns.length}`
                                  : `Schritt ${inProgress.turnIndex + 1}/${level.turns.length}`}
                              </span>
                            )}
                            {saved?.completed && (
                              <>
                                {(saved.bestRank === 'S' ||
                                  saved.bestRank === 'A' ||
                                  saved.bestRank === 'LOCKED') && (
                                  <span
                                    className={`rank-live-pill rank-tone-${saved.bestRank.toLowerCase()}`}
                                  >
                                    {saved.bestRank === 'LOCKED'
                                      ? isEnglish
                                        ? 'Locked'
                                        : 'Gesperrt'
                                      : saved.bestRank === 'S'
                                      ? isEnglish
                                        ? 'Optimal'
                                        : 'Optimum'
                                      : isEnglish
                                      ? 'Passed'
                                      : 'Freigabe'}
                                  </span>
                                )}
                                <span className="level-done-badge">
                                  {saved.bestOriginalScore} PTS
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                        <h3 className="level-card-title">{lLoc.title}</h3>
                        <p className="level-card-sub">{lLoc.subtitle}</p>
                      </div>
                      <div className="level-card-footer">
                        <span>
                          {!unlocked
                            ? hUi.lockedLabel
                            : hasInProgress
                            ? isEnglish
                              ? '▶ Resume →'
                              : '▶ Fortsetzen →'
                            : saved?.completed
                            ? `${hUi.replayLabel} →`
                            : `▶ ${hUi.playLabel}`}
                        </span>
                        <span className="kbd-chip">{lLoc.modelName}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <section id="bonus-trophy-corner" className="bonus-corner-section" aria-label={bUi.cornerTitle}>
        <div className="bonus-corner-head">
          <div>
            <h3>{bUi.cornerTitle}</h3>
            <p>{bUi.cornerSubtitle}</p>
          </div>
          <span className="kbd-chip">
            🎉 {unlockedBonusesCount} / {ACT_BONUS_LIST.length} {bUi.cornerCountLabel}
          </span>
        </div>

        <div className="bonus-corner-grid">
          {ACT_BONUS_LIST.map((b) => {
            const unlocked = isActBonusUnlocked(b.actId, progress);
            const seen = Boolean(bonusProgress.seenBonuses[b.actId]);
            const itemCopy = bUi.acts[b.actId];
            return (
              <button
                key={b.actId}
                id={`btn-corner-bonus-${b.actId}`}
                type="button"
                disabled={!unlocked}
                title={unlocked ? bUi.openButton : bUi.lockedTooltip}
                className={`bonus-corner-tile bonus-accent-${b.accent}`}
                onClick={() => onOpenActBonus(b.actId)}
              >
                <div className="bonus-corner-tile-top">
                  <span>
                    {isEnglish ? 'ACT' : 'AKT'} {b.actNumber}
                  </span>
                  <span className="bonus-corner-emoji">{unlocked ? b.emoji : '🔒'}</span>
                </div>
                <strong>{itemCopy.title}</strong>
                <span>{seen ? `${bUi.seenTag} · ${itemCopy.tagline}` : itemCopy.tagline}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="phase2-card">
        <div>
          <h3>{hUi.labCardTitle}</h3>
          <p>{hUi.labCardBody}</p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            id="btn-home-open-lab"
            type="button"
            className="btn-primary"
            onClick={onOpenAlignmentLab}
          >
            {hUi.labCardButton}
          </button>
        </div>
      </section>

      <section
        className="resources-section monitor-frame"
        aria-label={isEnglish ? 'Further Resources & Initiatives' : 'Weiterlernen & Aktiv werden'}
      >
        <div className="monitor-bar">
          <div className="monitor-bar-left">
            <span className="hud-led led-cyan" />
            <span className="monitor-code">
              {isEnglish
                ? 'EXT-LINKS // LEARN MORE & TAKE ACTION'
                : 'EXT-LINKS // WEITERLERNEN & AKTIV WERDEN'}
            </span>
          </div>
          <span className="kbd-chip">
            {isEnglish ? 'CURATED RECOMMENDATIONS' : 'EMPFEHLUNGEN'}
          </span>
        </div>

        <div className="resources-grid">
          <div className="resources-col">
            <h3 className="resources-col-title">
              {isEnglish ? 'Recommended Reading & Viewing' : 'Informationsempfehlungen'}
            </h3>
            <div className="resource-list">
              <a
                href="https://www.youtube.com/@RobertMilesAI"
                target="_blank"
                rel="noopener noreferrer"
                className="resource-card"
              >
                <div className="resource-card-head">
                  <strong>Robert Miles AI Safety</strong>
                  <span className="resource-tag">▶ YouTube ↗</span>
                </div>
                <p>
                  {isEnglish
                    ? 'Accessible, well-grounded explainer videos on AI safety: uses crisp examples to show why capable AI systems behave unexpectedly and why reliable control is so hard.'
                    : 'Verständliche, fundierte Erklärvideos rund um KI-Sicherheit: zeigt anschaulich anhand klarer Beispiele, warum fähige KI-Systeme unerwartet handeln und wie schwierig sichere Steuerung ist.'}
                </p>
              </a>

              <a
                href="https://aisafety.info/"
                target="_blank"
                rel="noopener noreferrer"
                className="resource-card"
              >
                <div className="resource-card-head">
                  <strong>AISafety.info</strong>
                  <span className="resource-tag">{isEnglish ? 'Guide ↗' : 'Wissensportal ↗'}</span>
                </div>
                <p>
                  {isEnglish
                    ? 'Structured Q&A portal covering AI safety fundamentals, open research problems, and ways to get involved.'
                    : 'Strukturiertes Fragen-&-Antworten-Portal zu den Grundlagen der KI-Sicherheit, offenen Forschungsfragen und Einstiegsmöglichkeiten.'}
                </p>
              </a>

              <a
                href="https://www.goodreads.com/book/show/202416160-uncontrollable"
                target="_blank"
                rel="noopener noreferrer"
                className="resource-card"
              >
                <div className="resource-card-head">
                  <strong>
                    Uncontrollable: The Threat of Artificial Superintelligence and the Race to Save
                    the World
                  </strong>
                  <span className="resource-tag">{isEnglish ? '📖 Book ↗' : '📖 Buch ↗'}</span>
                </div>
                <p>
                  {isEnglish
                    ? 'By Darren McKee — an accessible, well-structured introduction to how advanced AI works, why superintelligence is so hard to control, and what society can do.'
                    : 'Von Darren McKee – ein sehr verständlicher, klar strukturierter Einstieg für Nicht-Fachleute dazu, warum Superintelligenz so schwer kontrollierbar ist und was wir tun können.'}
                </p>
              </a>
            </div>
          </div>

          <div className="resources-col">
            <h3 className="resources-col-title">
              {isEnglish ? 'Initiatives & Advocacy' : 'Initiativen & Mitmachen'}
            </h3>
            <div className="resource-list">
              <a
                href="https://pauseai.info/"
                target="_blank"
                rel="noopener noreferrer"
                className="resource-card"
              >
                <div className="resource-card-head">
                  <strong>PauseAI Global</strong>
                  <span className="resource-tag">{isEnglish ? 'Initiative ↗' : 'Initiative ↗'}</span>
                </div>
                <p>
                  {isEnglish
                    ? 'International civic movement advocating for a coordinated pause on training dangerously capable AI systems until safety is verified.'
                    : 'Internationale Bürgerbewegung für eine koordinierte Pause beim Training gefährlich mächtiger KI-Systeme, bis deren Sicherheit verlässlich gelöst ist.'}
                </p>
              </a>

              <a
                href="https://pauseai.at/"
                target="_blank"
                rel="noopener noreferrer"
                className="resource-card"
              >
                <div className="resource-card-head">
                  <strong>PauseAI Österreich</strong>
                  <span className="resource-tag">AT ↗</span>
                </div>
                <p>
                  {isEnglish
                    ? 'Austrian chapter of PauseAI — local community, events, public outreach, and policy work on AI safety in Austria.'
                    : 'Österreichische Gruppe von PauseAI – lokale Community, Treffen, Aufklärung und politische Arbeit rund um KI-Sicherheit in Österreich.'}
                </p>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="studio-footer">
        <div className="studio-footer-brand">
          <span className="studio-logo-badge studio-logo-badge-lg">
            <img src={ilexEducationLogo} alt="Ilex Education Logo" className="studio-logo-img" />
          </span>
          <div>
            <strong className="studio-footer-name">Ilex Education</strong>
            <span className="studio-footer-sub">
              {isEnglish
                ? 'MISALIGNED · Interactive AI Alignment Learning Game'
                : 'MISALIGNED · Interaktives Bildungsspiel zur KI-Sicherheit'}
            </span>
          </div>
        </div>
        <p className="ai-transparency-note">
          {isEnglish
            ? 'Transparency note: Code, writing, and artwork in this game were largely AI-generated and human-curated & reviewed.'
            : 'Transparenz-Hinweis: Code, Texte und Grafiken dieses Spiels wurden größtenteils KI-generiert und menschlich kuratiert & überarbeitet.'}
        </p>
      </footer>
    </div>
  );
}
