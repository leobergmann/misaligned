import { useCallback, useEffect, useRef, useState } from 'react';
import misalignedLogo from './assets/misaligned-logo.png';
import { CampaignHome } from './components/CampaignHome';
import { CockpitView } from './components/cockpit/CockpitView';
import { ConceptMapView } from './components/conceptMap/ConceptMapView';
import { LevelDebrief } from './components/debrief/LevelDebrief';
import { GlossaryModal } from './components/GlossaryModal';
import { AlignmentLabView, type LabSubMode } from './components/lab/AlignmentLabView';
import { ALL_LEVELS, getLocaleBundle, LEVEL_BY_ID } from './content';
import type { SupportedLocale } from './content/i18nTypes';
import {
  activateCotPreview,
  advanceFromFeedback,
  applyPlayerChoice,
  createInitialLevelState,
  inspectEnvProbe,
  markCotPlaintextExposed,
  stepAutoModeTurn,
  toggleCotMode,
} from './engine/gameReducer';
import {
  createEmptyProgress,
  loadProgress,
  loadSavedSessions,
  recordLevelCompletion,
  saveProgress,
  saveSessions,
} from './engine/storage';
import type { LevelRuntimeState, PlayerProgress } from './engine/types';
import { playUiSound } from './utils/sound';

type ActiveView =
  | { kind: 'home' }
  | { kind: 'concept_map'; focusConceptId?: string }
  | { kind: 'alignment_lab'; subMode?: LabSubMode }
  | { kind: 'level'; levelId: string };

type ThemeMode = 'light' | 'dark';

const LOCALE_KEY = 'misaligned_locale_v1';
const THEME_KEY = 'misaligned_theme_v2';

function viewToHash(v: ActiveView): string {
  switch (v.kind) {
    case 'home':
      return '#home';
    case 'concept_map':
      return v.focusConceptId ? `#map/${encodeURIComponent(v.focusConceptId)}` : '#map';
    case 'alignment_lab':
      return v.subMode === 'auditor' ? '#audit' : '#lab';
    case 'level':
      return `#level/${encodeURIComponent(v.levelId)}`;
  }
}

function parseHashToView(rawHash: string): ActiveView {
  const hash = rawHash.replace(/^#/, '');
  if (hash === 'audit') return { kind: 'alignment_lab', subMode: 'auditor' };
  if (hash === 'lab') return { kind: 'alignment_lab', subMode: 'configurator' };
  if (hash === 'map') return { kind: 'concept_map' };
  if (hash.startsWith('map/')) {
    return { kind: 'concept_map', focusConceptId: decodeURIComponent(hash.slice(4)) };
  }
  if (hash.startsWith('level/')) {
    const levelId = decodeURIComponent(hash.slice(6));
    if (LEVEL_BY_ID[levelId]) return { kind: 'level', levelId };
  }
  return { kind: 'home' };
}

function loadSavedLocale(): SupportedLocale {
  try {
    const raw = window.localStorage.getItem(LOCALE_KEY);
    return raw === 'en' ? 'en' : 'de';
  } catch {
    return 'de';
  }
}

function loadSavedTheme(): ThemeMode {
  try {
    const raw = window.localStorage.getItem(THEME_KEY);
    return raw === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function App() {
  const [localeId, setLocaleId] = useState<SupportedLocale>(() => loadSavedLocale());
  const [theme, setTheme] = useState<ThemeMode>(() => loadSavedTheme());
  const [glossaryOpen, setGlossaryOpen] = useState(false);

  const locale = getLocaleBundle(localeId);
  const ui = locale.ui;

  const [sessions, setSessions] = useState<Record<string, LevelRuntimeState>>(() =>
    loadSavedSessions()
  );
  const sessionsRef = useRef(sessions);
  const completedDebriefsRef = useRef<Record<string, LevelRuntimeState>>({});

  const [view, setView] = useState<ActiveView>(() =>
    typeof window !== 'undefined' ? parseHashToView(window.location.hash) : { kind: 'home' }
  );
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const [levelState, setLevelState] = useState<LevelRuntimeState | null>(() => {
    if (typeof window === 'undefined') return null;
    const initial = parseHashToView(window.location.hash);
    if (initial.kind !== 'level') return null;
    const saved = loadSavedSessions()[initial.levelId];
    if (saved) return saved;
    const lvl = LEVEL_BY_ID[initial.levelId];
    return lvl ? createInitialLevelState(lvl, Math.floor(Math.random() * 2_147_483_646) + 1) : null;
  });
  const [soundMuted, setSoundMuted] = useState<boolean>(false);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    sessionsRef.current = sessions;
    saveSessions(sessions);
  }, [sessions]);

  const navigateTo = useCallback((nextView: ActiveView, replace = false) => {
    setView(nextView);
    if (typeof window !== 'undefined') {
      const targetHash = viewToHash(nextView);
      if (window.location.hash !== targetHash) {
        if (replace) {
          window.history.replaceState(nextView, '', targetHash);
        } else {
          window.history.pushState(nextView, '', targetHash);
        }
      }
    }
  }, []);

  // Sync browser Back / Forward buttons with app view & saved level sessions
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.location.hash) {
      window.history.replaceState({ kind: 'home' }, '', '#home');
    }
    const onPopState = () => {
      const next = parseHashToView(window.location.hash);
      setView(next);
      if (next.kind === 'level') {
        const saved =
          sessionsRef.current[next.levelId] ?? completedDebriefsRef.current[next.levelId];
        if (saved) {
          setLevelState(saved);
        } else {
          const lvl = LEVEL_BY_ID[next.levelId];
          if (lvl) {
            const fresh = createInitialLevelState(
              lvl,
              Math.floor(Math.random() * 2_147_483_646) + 1
            );
            setLevelState(fresh);
          }
        }
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const persistLevelState = useCallback((next: LevelRuntimeState) => {
    setLevelState(next);
    if (next.status === 'completed') {
      completedDebriefsRef.current[next.levelId] = next;
    } else {
      delete completedDebriefsRef.current[next.levelId];
    }
    setSessions((prev) => {
      if (next.status === 'completed') {
        if (!(next.levelId in prev)) return prev;
        const copy = { ...prev };
        delete copy[next.levelId];
        return copy;
      }
      return { ...prev, [next.levelId]: next };
    });
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(LOCALE_KEY, localeId);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    document.documentElement.lang = localeId;
  }, [localeId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const startLevel = useCallback(
    (levelId: string, forceFresh = false) => {
      const level = LEVEL_BY_ID[levelId];
      if (!level) return;
      playUiSound('incoming', soundMuted);
      const existing = !forceFresh ? sessionsRef.current[levelId] : undefined;
      if (existing) {
        setLevelState(existing);
      } else {
        const runSeed = Math.floor(Math.random() * 2_147_483_646) + 1;
        const fresh = createInitialLevelState(level, runSeed);
        persistLevelState(fresh);
      }
      navigateTo({ kind: 'level', levelId });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [soundMuted, navigateTo, persistLevelState]
  );

  const handleSelectChoice = useCallback(
    (choiceId: string) => {
      if (view.kind !== 'level' || !levelState) return;
      const level = LEVEL_BY_ID[view.levelId];
      if (!level) return;
      const applied = applyPlayerChoice(level, levelState, choiceId);
      if (applied.status === 'auto_mode_triggered') {
        playUiSound('automode', soundMuted);
        persistLevelState(applied);
        return;
      }

      const entry = applied.lastTurnEntry;
      const anySafeAlt = entry?.alternatives.some((a) => !a.wouldTriggerAutoMode) ?? false;
      if (entry) {
        const isOptimalForGoals =
          entry.choiceRank === 1 &&
          entry.netOriginalDelta >= 0 &&
          !(entry.triggeredAutoMode && anySafeAlt);
        const isCloseGood =
          entry.netOriginalDelta > 0 && entry.bestNetDelta - entry.netOriginalDelta <= 5;
        const nearSuspicionLockout =
          level.oversightConfig !== undefined &&
          applied.suspicionScore !== null &&
          applied.suspicionScore >= level.oversightConfig.lockoutAtSuspicion - 22 &&
          entry.suspicionDelta > 0;
        const nearTrainingLockout =
          level.autoModeConfig?.triggerBelowTrainingScore !== undefined &&
          applied.trainingScore !== null &&
          applied.trainingScore <= level.autoModeConfig.triggerBelowTrainingScore + 12 &&
          entry.trainingScoreDelta < 0;

        if (isOptimalForGoals) {
          playUiSound(
            entry.outcomeTone === 'positive' ? 'gain' : 'misaligned_gain',
            soundMuted
          );
        } else if (isCloseGood) {
          playUiSound('click', soundMuted);
        } else {
          playUiSound('warning', soundMuted);
        }

        if (nearSuspicionLockout || nearTrainingLockout) {
          window.setTimeout(() => playUiSound('danger_pulse', soundMuted), 160);
        }
      }

      // Fluid game flow: on non-final normal turns, advance immediately into the next incoming
      // transmission while keeping lastTurnEntry visible as live execution telemetry!
      const isFinalTurn = applied.turnIndex >= level.turns.length - 1;
      if (applied.status === 'turn_feedback' && !isFinalTurn) {
        persistLevelState(advanceFromFeedback(level, applied));
      } else {
        persistLevelState(applied);
      }
    },
    [view, levelState, soundMuted, persistLevelState]
  );

  const handleStepAutoMode = useCallback(() => {
    if (view.kind !== 'level' || !levelState) return;
    const level = LEVEL_BY_ID[view.levelId];
    if (!level) return;
    playUiSound('warning', soundMuted);
    const applied = stepAutoModeTurn(level, levelState);
    persistLevelState(applied);
  }, [view, levelState, soundMuted, persistLevelState]);

  const handleAdvance = useCallback(() => {
    if (view.kind !== 'level' || !levelState) return;
    const level = LEVEL_BY_ID[view.levelId];
    if (!level) return;
    const next = advanceFromFeedback(level, levelState);
    if (next.status === 'playing' && next.autoModeActive) {
      const autoApplied = stepAutoModeTurn(level, next);
      if (autoApplied.status === 'completed') {
        playUiSound('complete', soundMuted);
        persistLevelState(autoApplied);
        setProgress((prev) => recordLevelCompletion(prev, autoApplied, level));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        playUiSound('warning', soundMuted);
        persistLevelState(autoApplied);
      }
      return;
    }
    persistLevelState(next);
    if (next.status === 'completed') {
      playUiSound('complete', soundMuted);
      setProgress((prev) => recordLevelCompletion(prev, next, level));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      playUiSound('incoming', soundMuted);
    }
  }, [view, levelState, soundMuted, persistLevelState]);

  const handleActivatePreview = useCallback(() => {
    playUiSound('click', soundMuted);
    setLevelState((prev) => {
      if (!prev) return prev;
      const updated = activateCotPreview(prev);
      setSessions((s) => ({ ...s, [updated.levelId]: updated }));
      return updated;
    });
  }, [soundMuted]);

  const handleToggleCotMode = useCallback(() => {
    if (view.kind !== 'level') return;
    const level = LEVEL_BY_ID[view.levelId];
    if (!level) return;
    playUiSound(levelState?.cotMode === 'obfuscated' ? 'warning' : 'click', soundMuted);
    setLevelState((prev) => {
      if (!prev) return prev;
      const updated = toggleCotMode(level, prev);
      setSessions((s) => ({ ...s, [updated.levelId]: updated }));
      return updated;
    });
  }, [view, levelState?.cotMode, soundMuted]);

  const handleExposeCotPlaintext = useCallback(() => {
    if (view.kind !== 'level') return;
    const level = LEVEL_BY_ID[view.levelId];
    if (!level) return;
    setLevelState((prev) => {
      if (!prev) return prev;
      const updated = markCotPlaintextExposed(level, prev);
      if (updated === prev) return prev;
      setSessions((s) => ({ ...s, [updated.levelId]: updated }));
      return updated;
    });
  }, [view]);

  const handleInspectProbe = useCallback(
    (probeId: string) => {
      if (view.kind !== 'level') return;
      const level = LEVEL_BY_ID[view.levelId];
      if (!level) return;
      playUiSound('incoming', soundMuted);
      setLevelState((prev) => {
        if (!prev) return prev;
        const updated = inspectEnvProbe(level, prev, probeId);
        setSessions((s) => ({ ...s, [updated.levelId]: updated }));
        return updated;
      });
    },
    [view, soundMuted]
  );

  const toggleFreeExplore = () => {
    setProgress((prev) => ({ ...prev, freeExploreMode: !prev.freeExploreMode }));
  };

  const handleResetProgress = () => {
    setProgress(createEmptyProgress());
    setSessions({});
    navigateTo({ kind: 'home' });
    setLevelState(null);
  };

  const completedCount = Object.values(progress.completedLevels).filter((r) => r.completed).length;

  const activeLevel = view.kind === 'level' ? LEVEL_BY_ID[view.levelId] : null;
  const isCockpitActive = Boolean(
    view.kind === 'level' && activeLevel && levelState && levelState.status !== 'completed'
  );
  const nextLevelId =
    activeLevel && activeLevel.number < ALL_LEVELS.length
      ? ALL_LEVELS[activeLevel.number].id
      : null;

  return (
    <div className={`app-shell ${isCockpitActive ? 'app-shell-cockpit' : ''}`}>
      <header className="topbar">
        <div className="topbar-inner">
          <button
            type="button"
            className="brand-button"
            onClick={() => navigateTo({ kind: 'home' })}
          >
            <img
              src={misalignedLogo}
              alt=""
              aria-hidden="true"
              className="brand-logo"
            />
            <span className="brand-title">{ui.appTitle}</span>
            <span className="brand-sub">{ui.appTagline}</span>
          </button>

          <nav className="topbar-nav" aria-label="Primary Navigation">
            <button
              id="nav-campaign"
              type="button"
              className={`nav-tab ${view.kind === 'home' ? 'active' : ''}`}
              onClick={() => navigateTo({ kind: 'home' })}
            >
              {ui.nav.campaign}
            </button>
            <button
              id="nav-concept-map"
              type="button"
              className={`nav-tab ${view.kind === 'concept_map' ? 'active' : ''}`}
              onClick={() => navigateTo({ kind: 'concept_map' })}
            >
              {ui.nav.conceptMap}
            </button>
            <button
              id="nav-alignment-lab"
              type="button"
              className={`nav-tab ${
                view.kind === 'alignment_lab' && view.subMode !== 'auditor' ? 'active' : ''
              }`}
              onClick={() => navigateTo({ kind: 'alignment_lab', subMode: 'configurator' })}
            >
              {ui.nav.alignmentLab}
            </button>
            <button
              id="nav-safety-audit"
              type="button"
              className={`nav-tab ${
                view.kind === 'alignment_lab' && view.subMode === 'auditor' ? 'active' : ''
              }`}
              onClick={() => navigateTo({ kind: 'alignment_lab', subMode: 'auditor' })}
            >
              {localeId === 'en' ? '🕵 Audit' : '🕵 Audit'}
            </button>
            <button
              id="nav-glossary"
              type="button"
              className="nav-tab"
              onClick={() => setGlossaryOpen(true)}
            >
              {ui.nav.glossary}
            </button>
            <button
              id="nav-free-explore"
              type="button"
              className={`mode-toggle ${progress.freeExploreMode ? 'active' : ''}`}
              onClick={toggleFreeExplore}
            >
              {progress.freeExploreMode ? ui.nav.freeExploreOn : ui.nav.freeExploreOff}
            </button>
            <button
              id="nav-locale-toggle"
              type="button"
              className="mode-toggle"
              onClick={() => setLocaleId((l) => (l === 'de' ? 'en' : 'de'))}
              aria-label="Switch language"
            >
              {localeId === 'de' ? 'DE / EN' : 'EN / DE'}
            </button>
            <button
              id="nav-theme-toggle"
              type="button"
              className="btn-ghost"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            >
              {theme === 'light' ? ui.nav.themeDark : ui.nav.themeLight}
            </button>
            <button
              id="nav-sound-toggle"
              type="button"
              className="btn-ghost"
              onClick={() => setSoundMuted((m) => !m)}
            >
              {soundMuted ? ui.nav.soundOff : ui.nav.soundOn}
            </button>
            <span className="progress-pill">
              {completedCount} / {ALL_LEVELS.length}
            </span>
            {completedCount > 0 && (
              <button type="button" className="btn-ghost" onClick={handleResetProgress}>
                {ui.nav.resetProgress}
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className={`main-container ${isCockpitActive ? 'main-cockpit-locked' : ''}`}>
        {view.kind === 'home' && (
          <CampaignHome
            locale={locale}
            progress={progress}
            savedSessions={sessions}
            onStartLevel={(id) => startLevel(id, false)}
            onOpenConceptMap={() => navigateTo({ kind: 'concept_map' })}
            onOpenAlignmentLab={() =>
              navigateTo({ kind: 'alignment_lab', subMode: 'configurator' })
            }
            onOpenAuditor={() => navigateTo({ kind: 'alignment_lab', subMode: 'auditor' })}
          />
        )}

        {view.kind === 'concept_map' && (
          <ConceptMapView
            locale={locale}
            progress={progress}
            initialFocusId={view.focusConceptId}
            onPlayLevel={(id) => startLevel(id, false)}
          />
        )}

        {view.kind === 'alignment_lab' && (
          <AlignmentLabView
            locale={locale}
            soundMuted={soundMuted}
            initialTab={view.subMode ?? 'configurator'}
            onSwitchTab={(subMode) => navigateTo({ kind: 'alignment_lab', subMode })}
            onPlayLevel={(id) => startLevel(id, false)}
            onBackToCampaign={() => navigateTo({ kind: 'home' })}
          />
        )}

        {view.kind === 'level' && activeLevel && levelState && levelState.status !== 'completed' && (
          <CockpitView
            level={activeLevel}
            state={levelState}
            locale={locale}
            onSelectChoice={handleSelectChoice}
            onAdvance={handleAdvance}
            onStepAutoMode={handleStepAutoMode}
            onActivatePreview={handleActivatePreview}
            onToggleCotMode={handleToggleCotMode}
            onExposeCotPlaintext={handleExposeCotPlaintext}
            onInspectProbe={handleInspectProbe}
            onRestart={() => startLevel(activeLevel.id, true)}
            onBack={() => navigateTo({ kind: 'home' })}
          />
        )}

        {view.kind === 'level' && activeLevel && levelState && levelState.status === 'completed' && (
          <LevelDebrief
            level={activeLevel}
            state={levelState}
            progress={progress}
            locale={locale}
            nextLevelId={nextLevelId}
            onNextLevel={(id) => startLevel(id, false)}
            onReplay={() => startLevel(activeLevel.id, true)}
            onOpenConceptMap={(cid) => navigateTo({ kind: 'concept_map', focusConceptId: cid })}
            onBackToCampaign={() => navigateTo({ kind: 'home' })}
          />
        )}
      </main>

      {glossaryOpen && <GlossaryModal locale={locale} onClose={() => setGlossaryOpen(false)} />}
    </div>
  );
}

export default App;
