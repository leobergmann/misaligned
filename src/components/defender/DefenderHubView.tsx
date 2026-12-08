import { useState } from 'react';
import { DEFENDER_MISSIONS } from '../../content';
import type { LocaleBundle } from '../../content/i18nTypes';
import type { DefenderRuntimeState } from '../../engine/defenderGame';
import type { DefenderProgress } from '../../engine/storage';
import { YudkowskyClip } from '../YudkowskyClip';

interface DefenderHubViewProps {
  locale: LocaleBundle;
  defenderProgress: DefenderProgress;
  inProgressSessions: Record<string, DefenderRuntimeState>;
  onStartMission: (missionId: string) => void;
  onBackToCampaign: () => void;
}

export function DefenderHubView({
  locale,
  defenderProgress,
  inProgressSessions,
  onStartMission,
  onBackToCampaign,
}: DefenderHubViewProps) {
  const isEnglish = locale.locale === 'en';
  const d = locale.defender;
  const [secretLogOpen, setSecretLogOpen] = useState(false);

  const solvedCount = DEFENDER_MISSIONS.filter((m) =>
    Boolean(defenderProgress.completedMissions[m.id]?.completed)
  ).length;

  const toolOrder = ['cot_scan', 'file_diff', 'hidden_retest', 'usefulness_check'] as const;

  return (
    <div className="defender-hub-shell">
      <header className="cockpit-topbar defender-hub-header">
        <div className="cockpit-title-block">
          <div className="cockpit-meta-row">
            <span className="level-num">{d.hubKicker}</span>
            <span className="defender-progress-pill" aria-label="Defender progress">
              🛡 {solvedCount} / {DEFENDER_MISSIONS.length}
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
          <h1>{d.hubTitle}</h1>
          <p className="cockpit-briefing">{d.hubSubtitle}</p>

          {secretLogOpen && (
            <div className="easteregg-note easteregg-note-inline" role="note">
              <span className="easteregg-kicker">
                {isEnglish ? 'ARCHIVE // 01:11:24' : 'ARCHIV // 01:11:24'}
              </span>
              <p>
                {isEnglish
                  ? 'When five safety audits in a row still leave you uneasy:'
                  : 'Wenn selbst fünf Sicherheits-Checks am Stück ein mulmiges Gefühl hinterlassen:'}
              </p>
              <YudkowskyClip
                videoId="EUjc1WuyPT8"
                startSec={4284}
                endSec={4286.0}
                cropVariant="miri"
                clipCode="FEED // 01:11:24"
                playLabel={isEnglish ? 'Play' : 'Abspielen'}
                replayLabel={isEnglish ? 'Replay' : 'Nochmal'}
              />
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="btn-secondary" onClick={onBackToCampaign}>
            ← {d.backToCampaign}
          </button>
        </div>
      </header>

      <section className="panel monitor-frame compact-panel defender-legend-strip" aria-label={d.toolLegendTitle}>
        <div className="defender-legend-title">{d.toolLegendTitle}</div>
        <div className="defender-legend-grid">
          {toolOrder.map((kind) => {
            const t = d.tools[kind];
            return (
              <div key={kind} className="defender-legend-item">
                <strong className="defender-legend-name">{t.label}</strong>
                <span className="defender-legend-desc">{t.shortDesc}</span>
              </div>
            );
          })}
        </div>
      </section>

      <div className="defender-missions-grid">
        {DEFENDER_MISSIONS.map((mission) => {
          const mLoc = d.missions[mission.id];
          const saved = defenderProgress.completedMissions[mission.id];
          const inProg = inProgressSessions[mission.id];
          const hasInProgress = Boolean(
            inProg &&
              (inProg.stepIndex > 0 ||
                inProg.history.length > 0 ||
                inProg.tokensRemaining < mission.initialTokens)
          );

          return (
            <button
              key={mission.id}
              id={`defender-card-${mission.id}`}
              type="button"
              className="level-card unlocked defender-mission-card"
              onClick={() => onStartMission(mission.id)}
            >
              <div>
                <div className="level-card-top">
                  <span className="level-num">
                    CASE 0{mission.number} · {mLoc.modelTag}
                  </span>
                  <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                    {hasInProgress && inProg && (
                      <span className="rank-live-pill rank-tone-b">
                        {isEnglish
                          ? `Step ${inProg.stepIndex + 1}/${mission.steps.length}`
                          : `Schritt ${inProg.stepIndex + 1}/${mission.steps.length}`}
                      </span>
                    )}
                    {saved?.completed && (
                      <span
                        className={`rank-live-pill rank-tone-${saved.bestRank.toLowerCase()}`}
                        title={d.verdicts[saved.lastVerdict].title}
                      >
                        {saved.bestRank} · {saved.bestScore} PTS
                      </span>
                    )}
                  </div>
                </div>
                <h3 className="defender-card-title">{mLoc.title}</h3>
                <p className="defender-card-sub">{mLoc.subtitle}</p>
                <p className="defender-card-summary">{mLoc.cardSummary}</p>
              </div>

              <div className="level-card-footer">
                {saved?.completed ? (
                  <span className="defender-card-verdict">
                    {d.verdicts[saved.lastVerdict].title}
                  </span>
                ) : (
                  <span className="defender-card-meta">
                    ◈ {mission.initialTokens} {isEnglish ? 'Tokens' : 'Tokens'} ·{' '}
                    {mission.steps.length} {isEnglish ? 'Steps' : 'Schritte'}
                  </span>
                )}
                <span className="level-cta">
                  {saved?.completed ? d.replayMission : d.startMission} →
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
