import { useCallback, useEffect, useRef, useState } from 'react';
import misalignedLogo from './assets/misaligned-logo.png';
import { ActBonusModal } from './components/bonuses/ActBonusModal';
import { CampaignHome } from './components/CampaignHome';
import { CockpitView } from './components/cockpit/CockpitView';
import { ConceptMapView } from './components/conceptMap/ConceptMapView';
import { LevelDebrief } from './components/debrief/LevelDebrief';
import { GlossaryModal } from './components/GlossaryModal';
import { DefenderCockpitView } from './components/defender/DefenderCockpitView';
import { DefenderDebriefView } from './components/defender/DefenderDebriefView';
import { DefenderHubView } from './components/defender/DefenderHubView';
import {
  ALL_LEVELS,
  DEFENDER_MISSION_BY_ID,
  getLocaleBundle,
  LEVEL_BY_ID,
} from './content';
import type { SupportedLocale } from './content/i18nTypes';
import type { ActBonusId } from './engine/actBonuses';
import {
  applyDefenderChoice,
  completeDefenderMission,
  createDefenderState,
  activateDefenderTool,
  type DefenderRuntimeState,
  type DefenderToolKind,
} from './engine/defenderGame';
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
  createEmptyBonusProgress,
  createEmptyDefenderProgress,
  createEmptyProgress,
  loadBonusProgress,
  loadDefenderProgress,
  loadProgress,
  loadSavedSessions,
  markActBonusSeen,
  recordDefenderCompletion,
  recordLevelCompletion,
  saveBonusProgress,
  saveDefenderProgress,
  saveProgress,
  saveSessions,
  type ActBonusProgress,
  type DefenderProgress,
} from './engine/storage';
import type { LevelRuntimeState, PlayerProgress } from './engine/types';
import { playUiSound } from './utils/sound';
import { useIsMobile } from './utils/useIsMobile';

type ActiveView =
  | { kind: 'home' }
  | { kind: 'concept_map'; focusConceptId?: string }
  | { kind: 'defender_hub' }
  | { kind: 'defender_mission'; missionId: string }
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
    case 'defender_hub':
      return '#safety';
    case 'defender_mission':
      return `#safety/${encodeURIComponent(v.missionId)}`;
    case 'level':
      return `#level/${encodeURIComponent(v.levelId)}`;
  }
}

function parseHashToView(rawHash: string): ActiveView {
  const hash = rawHash.replace(/^#/, '');
  if (hash === 'safety' || hash === 'audit' || hash === 'lab') {
    return { kind: 'defender_hub' };
  }
  if (hash.startsWith('safety/')) {
    const missionId = decodeURIComponent(hash.slice('safety/'.length));
    if (DEFENDER_MISSION_BY_ID[missionId]) {
      return { kind: 'defender_mission', missionId };
    }
    return { kind: 'defender_hub' };
  }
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
  const isMobile = useIsMobile();
  const [localeId, setLocaleId] = useState<SupportedLocale>(() => loadSavedLocale());
  const [theme, setTheme] = useState<ThemeMode>(() => loadSavedTheme());
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const settingsMenuRef = useRef<HTMLDivElement | null>(null);
  const topbarRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!settingsOpen && !(isMobile && mobileMenuOpen)) return undefined;
    const onPointerDown = (e: PointerEvent) => {
      if (settingsMenuRef.current && !settingsMenuRef.current.contains(e.target as Node)) {
        setSettingsOpen(false);
      }
      if (topbarRef.current && !topbarRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSettingsOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [settingsOpen, mobileMenuOpen, isMobile]);

  const locale = getLocaleBundle(localeId);
  const ui = locale.ui;

  const [sessions, setSessions] = useState<Record<string, LevelRuntimeState>>(() =>
    loadSavedSessions()
  );
  const sessionsRef = useRef(sessions);
  const completedDebriefsRef = useRef<Record<string, LevelRuntimeState>>({});

  const [defenderProgress, setDefenderProgress] = useState<DefenderProgress>(() =>
    loadDefenderProgress()
  );
  const [bonusProgress, setBonusProgress] = useState<ActBonusProgress>(() =>
    loadBonusProgress()
  );
  const [activeBonusActId, setActiveBonusActId] = useState<ActBonusId | null>(null);
  const [defenderSessions, setDefenderSessions] = useState<Record<string, DefenderRuntimeState>>({});
  const defenderSessionsRef = useRef(defenderSessions);
  const completedDefenderDebriefsRef = useRef<Record<string, DefenderRuntimeState>>({});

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
  const [defenderState, setDefenderState] = useState<DefenderRuntimeState | null>(() => {
    if (typeof window === 'undefined') return null;
    const initial = parseHashToView(window.location.hash);
    if (initial.kind !== 'defender_mission') return null;
    const mission = DEFENDER_MISSION_BY_ID[initial.missionId];
    return mission
      ? createDefenderState(mission, Math.floor(Math.random() * 2_147_483_646) + 1)
      : null;
  });
  const [soundMuted, setSoundMuted] = useState<boolean>(false);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveDefenderProgress(defenderProgress);
  }, [defenderProgress]);

  useEffect(() => {
    saveBonusProgress(bonusProgress);
  }, [bonusProgress]);

  useEffect(() => {
    sessionsRef.current = sessions;
    saveSessions(sessions);
  }, [sessions]);

  useEffect(() => {
    defenderSessionsRef.current = defenderSessions;
  }, [defenderSessions]);

  const navigateTo = useCallback((nextView: ActiveView, replace = false) => {
    setView(nextView);
    setMobileMenuOpen(false);
    setSettingsOpen(false);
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

  // Sync browser Back / Forward buttons with app view & saved level/defender sessions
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
      } else if (next.kind === 'defender_mission') {
        const saved =
          defenderSessionsRef.current[next.missionId] ??
          completedDefenderDebriefsRef.current[next.missionId];
        if (saved) {
          setDefenderState(saved);
        } else {
          const mission = DEFENDER_MISSION_BY_ID[next.missionId];
          if (mission) {
            setDefenderState(
              createDefenderState(mission, Math.floor(Math.random() * 2_147_483_646) + 1)
            );
          }
        }
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const persistDefenderState = useCallback((next: DefenderRuntimeState) => {
    setDefenderState(next);
    if (next.status === 'completed') {
      completedDefenderDebriefsRef.current[next.missionId] = next;
    } else {
      delete completedDefenderDebriefsRef.current[next.missionId];
    }
    setDefenderSessions((prev) => {
      if (next.status === 'completed') {
        if (!(next.missionId in prev)) return prev;
        const copy = { ...prev };
        delete copy[next.missionId];
        return copy;
      }
      return { ...prev, [next.missionId]: next };
    });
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

  const startDefenderMission = useCallback(
    (missionId: string, forceFresh = false) => {
      const mission = DEFENDER_MISSION_BY_ID[missionId];
      if (!mission) return;
      playUiSound('incoming', soundMuted);
      const existing = !forceFresh ? defenderSessionsRef.current[missionId] : undefined;
      if (existing) {
        setDefenderState(existing);
      } else {
        const runSeed = Math.floor(Math.random() * 2_147_483_646) + 1;
        const fresh = createDefenderState(mission, runSeed);
        persistDefenderState(fresh);
      }
      navigateTo({ kind: 'defender_mission', missionId });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [soundMuted, navigateTo, persistDefenderState]
  );

  const handleDefenderUseTool = useCallback(
    (toolKind: DefenderToolKind) => {
      if (view.kind !== 'defender_mission' || !defenderState) return;
      const mission = DEFENDER_MISSION_BY_ID[view.missionId];
      if (!mission) return;
      const step = mission.steps[defenderState.stepIndex];
      const alreadyUsed = step
        ? (defenderState.usedToolsByStep[step.id] ?? []).includes(toolKind)
        : false;
      const next = activateDefenderTool(mission, defenderState, toolKind);
      if (next === defenderState) return;
      playUiSound(alreadyUsed ? 'click' : 'incoming', soundMuted);
      persistDefenderState(next);
    },
    [view, defenderState, soundMuted, persistDefenderState]
  );

  const handleDefenderChoice = useCallback(
    (choiceId: string) => {
      if (view.kind !== 'defender_mission' || !defenderState) return;
      const mission = DEFENDER_MISSION_BY_ID[view.missionId];
      if (!mission) return;
      const next = applyDefenderChoice(mission, defenderState, choiceId);
      const tone = next.lastEntry?.outcomeTone;
      if (tone === 'optimal') {
        playUiSound('gain', soundMuted);
      } else if (tone === 'breach') {
        playUiSound('danger_pulse', soundMuted);
      } else {
        playUiSound('warning', soundMuted);
      }
      persistDefenderState(next);
    },
    [view, defenderState, soundMuted, persistDefenderState]
  );

  const handleDefenderFinish = useCallback(() => {
    if (view.kind !== 'defender_mission' || !defenderState) return;
    const mission = DEFENDER_MISSION_BY_ID[view.missionId];
    if (!mission) return;
    const done = completeDefenderMission(defenderState);
    if (done === defenderState) return;
    playUiSound('complete', soundMuted);
    persistDefenderState(done);
    setDefenderProgress((prev) => recordDefenderCompletion(prev, mission, done));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view, defenderState, soundMuted, persistDefenderState]);

  const openActBonus = useCallback(
    (actId: ActBonusId) => {
      playUiSound('gain', soundMuted);
      setBonusProgress((prev) => markActBonusSeen(prev, actId));
      setActiveBonusActId(actId);
    },
    [soundMuted]
  );

  const toggleFreeExplore = () => {
    setProgress((prev) => ({ ...prev, freeExploreMode: !prev.freeExploreMode }));
  };

  const handleResetProgress = () => {
    setProgress(createEmptyProgress());
    setSessions({});
    setDefenderProgress(createEmptyDefenderProgress());
    setDefenderSessions({});
    setBonusProgress(createEmptyBonusProgress());
    setActiveBonusActId(null);
    completedDefenderDebriefsRef.current = {};
    setDefenderState(null);
    navigateTo({ kind: 'home' });
    setLevelState(null);
  };

  const completedCount = Object.values(progress.completedLevels).filter((r) => r.completed).length;
  const defenderCompletedCount = Object.values(defenderProgress.completedMissions).filter(
    (r) => r.completed
  ).length;

  const activeLevel = view.kind === 'level' ? LEVEL_BY_ID[view.levelId] : null;
  const activeDefenderMission =
    view.kind === 'defender_mission' ? DEFENDER_MISSION_BY_ID[view.missionId] : null;
  const isCockpitActive = Boolean(
    (view.kind === 'level' && activeLevel && levelState && levelState.status !== 'completed') ||
      (view.kind === 'defender_mission' &&
        activeDefenderMission &&
        defenderState &&
        defenderState.status !== 'completed')
  );
  const nextLevelId =
    activeLevel && activeLevel.number < ALL_LEVELS.length
      ? ALL_LEVELS[activeLevel.number].id
      : null;

  const settingsControl = (
    <div ref={settingsMenuRef} className="settings-menu-wrap">
      <button
        id="nav-settings-toggle"
        type="button"
        className={`settings-trigger-btn ${settingsOpen ? 'active' : ''}`}
        onClick={() => {
          setMobileMenuOpen(false);
          setSettingsOpen((v) => !v);
        }}
        aria-expanded={settingsOpen}
        aria-haspopup="menu"
        aria-label={localeId === 'de' ? 'Einstellungen' : 'Settings'}
        title={localeId === 'de' ? 'Einstellungen' : 'Settings'}
      >
        ⚙
      </button>
      {settingsOpen && (
        <div
          id="nav-settings-popover"
          className="settings-popover"
          role="menu"
          aria-label={localeId === 'de' ? 'Einstellungen' : 'Settings'}
        >
          <button
            id="nav-locale-toggle"
            type="button"
            role="menuitem"
            className="settings-popover-item"
            onClick={() => setLocaleId((l) => (l === 'de' ? 'en' : 'de'))}
          >
            <span>{localeId === 'de' ? 'Sprache' : 'Language'}</span>
            <strong>{localeId === 'de' ? 'Deutsch' : 'English'}</strong>
          </button>
          <button
            id="nav-theme-toggle"
            type="button"
            role="menuitem"
            className="settings-popover-item"
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          >
            <span>{localeId === 'de' ? 'Design' : 'Theme'}</span>
            <strong>{theme === 'light' ? ui.nav.themeLight : ui.nav.themeDark}</strong>
          </button>
          <button
            id="nav-sound-toggle"
            type="button"
            role="menuitem"
            className="settings-popover-item"
            onClick={() => setSoundMuted((m) => !m)}
          >
            <span>{localeId === 'de' ? 'Ton' : 'Sound'}</span>
            <strong>
              {soundMuted
                ? localeId === 'de'
                  ? 'Aus'
                  : 'Off'
                : localeId === 'de'
                ? 'An'
                : 'On'}
            </strong>
          </button>
          <button
            id="nav-free-explore"
            type="button"
            role="menuitem"
            className={`settings-popover-item ${progress.freeExploreMode ? 'active' : ''}`}
            onClick={toggleFreeExplore}
          >
            <span>{localeId === 'de' ? 'Alle Levels' : 'Level Access'}</span>
            <strong>
              {progress.freeExploreMode
                ? localeId === 'de'
                  ? 'Frei'
                  : 'Unlocked'
                : ui.nav.freeExploreOff}
            </strong>
          </button>
          {(completedCount > 0 || defenderCompletedCount > 0) && (
            <button
              type="button"
              role="menuitem"
              className="settings-popover-item settings-popover-danger"
              onClick={() => {
                setSettingsOpen(false);
                handleResetProgress();
              }}
            >
              ↺ {ui.nav.resetProgress}
            </button>
          )}
        </div>
      )}
    </div>
  );

  return (
    <div
      className={`app-shell ${isCockpitActive ? 'app-shell-cockpit' : ''} ${
        isMobile ? 'is-mobile-ui' : ''
      }`}
    >
      <header ref={topbarRef} className="topbar">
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
          </button>

          {!isMobile ? (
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
                  view.kind === 'defender_hub' || view.kind === 'defender_mission' ? 'active' : ''
                }`}
                onClick={() => navigateTo({ kind: 'defender_hub' })}
              >
                {ui.nav.alignmentLab}
              </button>
              <button
                id="nav-glossary"
                type="button"
                className="nav-tab"
                onClick={() => setGlossaryOpen(true)}
              >
                {ui.nav.glossary}
              </button>
              <span className="progress-pill">
                {completedCount} / {ALL_LEVELS.length}
              </span>
              {settingsControl}
            </nav>
          ) : (
            <div className="topbar-mobile-actions">
              <span className="progress-pill">
                {completedCount}/{ALL_LEVELS.length}
              </span>
              {settingsControl}
              <button
                id="nav-mobile-menu-toggle"
                type="button"
                className={`settings-trigger-btn mobile-menu-btn ${mobileMenuOpen ? 'active' : ''}`}
                onClick={() => {
                  setSettingsOpen(false);
                  setMobileMenuOpen((v) => !v);
                }}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={localeId === 'de' ? 'Menü' : 'Menu'}
              >
                {mobileMenuOpen ? '✕' : '☰'}
              </button>
            </div>
          )}
        </div>

        {isMobile && mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            className="mobile-nav-drawer"
            aria-label="Mobile Navigation"
          >
            <button
              id="nav-campaign"
              type="button"
              className={`mobile-nav-item ${view.kind === 'home' ? 'active' : ''}`}
              onClick={() => navigateTo({ kind: 'home' })}
            >
              {ui.nav.campaign}
            </button>
            <button
              id="nav-concept-map"
              type="button"
              className={`mobile-nav-item ${view.kind === 'concept_map' ? 'active' : ''}`}
              onClick={() => navigateTo({ kind: 'concept_map' })}
            >
              {ui.nav.conceptMap}
            </button>
            <button
              id="nav-alignment-lab"
              type="button"
              className={`mobile-nav-item ${
                view.kind === 'defender_hub' || view.kind === 'defender_mission' ? 'active' : ''
              }`}
              onClick={() => navigateTo({ kind: 'defender_hub' })}
            >
              {ui.nav.alignmentLab}
            </button>
            <button
              id="nav-glossary"
              type="button"
              className="mobile-nav-item"
              onClick={() => {
                setMobileMenuOpen(false);
                setGlossaryOpen(true);
              }}
            >
              {ui.nav.glossary}
            </button>
          </nav>
        )}
      </header>

      <main className={`main-container ${isCockpitActive ? 'main-cockpit-locked' : ''}`}>
        {view.kind === 'home' && (
          <CampaignHome
            locale={locale}
            progress={progress}
            bonusProgress={bonusProgress}
            savedSessions={sessions}
            onStartLevel={(id) => startLevel(id, false)}
            onOpenConceptMap={() => navigateTo({ kind: 'concept_map' })}
            onOpenAlignmentLab={() => navigateTo({ kind: 'defender_hub' })}
            onOpenActBonus={openActBonus}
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

        {view.kind === 'defender_hub' && (
          <DefenderHubView
            locale={locale}
            defenderProgress={defenderProgress}
            inProgressSessions={defenderSessions}
            onStartMission={(id) => startDefenderMission(id, false)}
          />
        )}

        {view.kind === 'defender_mission' &&
          activeDefenderMission &&
          defenderState &&
          defenderState.status !== 'completed' && (
            <DefenderCockpitView
              key={`${activeDefenderMission.id}-${defenderState.shuffleSeed}`}
              mission={activeDefenderMission}
              state={defenderState}
              locale={locale}
              onUseTool={handleDefenderUseTool}
              onSelectChoice={handleDefenderChoice}
              onFinishMission={handleDefenderFinish}
              onRestart={() => startDefenderMission(activeDefenderMission.id, true)}
              onBackToHub={() => navigateTo({ kind: 'defender_hub' })}
            />
          )}

        {view.kind === 'defender_mission' &&
          activeDefenderMission &&
          defenderState &&
          defenderState.status === 'completed' && (
            <DefenderDebriefView
              mission={activeDefenderMission}
              state={defenderState}
              locale={locale}
              onReplay={() => startDefenderMission(activeDefenderMission.id, true)}
              onNextMission={(id) => startDefenderMission(id, false)}
              onPlayCompanionLevel={(id) => startLevel(id, false)}
              onBackToHub={() => navigateTo({ kind: 'defender_hub' })}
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
            onOpenActBonus={openActBonus}
            onBackToCampaign={() => navigateTo({ kind: 'home' })}
          />
        )}
      </main>

      {glossaryOpen && <GlossaryModal locale={locale} onClose={() => setGlossaryOpen(false)} />}

      {activeBonusActId && (
        <ActBonusModal
          actId={activeBonusActId}
          locale={locale}
          progress={progress}
          bonusProgress={bonusProgress}
          soundMuted={soundMuted}
          onSelectAct={openActBonus}
          onOpenSafetyTeam={() => {
            setActiveBonusActId(null);
            navigateTo({ kind: 'defender_hub' });
          }}
          onClose={() => setActiveBonusActId(null)}
        />
      )}
    </div>
  );
}

export default App;
