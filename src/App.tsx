import { useCallback, useEffect, useState } from 'react';
import misalignedLogo from './assets/misaligned-logo.png';
import { CampaignHome } from './components/CampaignHome';
import { CockpitView } from './components/cockpit/CockpitView';
import { ConceptMapView } from './components/conceptMap/ConceptMapView';
import { LevelDebrief } from './components/debrief/LevelDebrief';
import { GlossaryModal } from './components/GlossaryModal';
import { AlignmentLabView } from './components/lab/AlignmentLabView';
import { ALL_LEVELS, getLocaleBundle, LEVEL_BY_ID } from './content';
import type { SupportedLocale } from './content/i18nTypes';
import {
  activateCotPreview,
  advanceFromFeedback,
  applyPlayerChoice,
  createInitialLevelState,
  stepAutoModeTurn,
} from './engine/gameReducer';
import {
  createEmptyProgress,
  loadProgress,
  recordLevelCompletion,
  saveProgress,
} from './engine/storage';
import type { LevelRuntimeState, PlayerProgress } from './engine/types';
import { playUiSound } from './utils/sound';

type ActiveView =
  | { kind: 'home' }
  | { kind: 'concept_map'; focusConceptId?: string }
  | { kind: 'alignment_lab' }
  | { kind: 'level'; levelId: string };

type ThemeMode = 'light' | 'dark';

const LOCALE_KEY = 'misaligned_locale_v1';
const THEME_KEY = 'misaligned_theme_v2';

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

  const [view, setView] = useState<ActiveView>({ kind: 'home' });
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const [levelState, setLevelState] = useState<LevelRuntimeState | null>(null);
  const [soundMuted, setSoundMuted] = useState<boolean>(false);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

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
    (levelId: string) => {
      const level = LEVEL_BY_ID[levelId];
      if (!level) return;
      playUiSound('incoming', soundMuted);
      const runSeed = Math.floor(Math.random() * 2_147_483_646) + 1;
      setLevelState(createInitialLevelState(level, runSeed));
      setView({ kind: 'level', levelId });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [soundMuted]
  );

  const handleSelectChoice = useCallback(
    (choiceId: string) => {
      if (view.kind !== 'level' || !levelState) return;
      const level = LEVEL_BY_ID[view.levelId];
      if (!level) return;
      const applied = applyPlayerChoice(level, levelState, choiceId);
      if (applied.status === 'auto_mode_triggered') {
        playUiSound('automode', soundMuted);
        setLevelState(applied);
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
          if (applied.optimalStreak >= 2 && entry.outcomeTone === 'positive') {
            playUiSound('streak', soundMuted);
          } else {
            playUiSound(
              entry.outcomeTone === 'positive' ? 'gain' : 'misaligned_gain',
              soundMuted
            );
          }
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
        setLevelState(advanceFromFeedback(level, applied));
      } else {
        setLevelState(applied);
      }
    },
    [view, levelState, soundMuted]
  );

  const handleStepAutoMode = useCallback(() => {
    if (view.kind !== 'level' || !levelState) return;
    const level = LEVEL_BY_ID[view.levelId];
    if (!level) return;
    playUiSound('warning', soundMuted);
    const applied = stepAutoModeTurn(level, levelState);
    const isFinalTurn = applied.turnIndex >= level.turns.length - 1;
    if (applied.status === 'turn_feedback' && !isFinalTurn) {
      setLevelState(advanceFromFeedback(level, applied));
    } else {
      setLevelState(applied);
    }
  }, [view, levelState, soundMuted]);

  const handleAdvance = useCallback(() => {
    if (view.kind !== 'level' || !levelState) return;
    const level = LEVEL_BY_ID[view.levelId];
    if (!level) return;
    const next = advanceFromFeedback(level, levelState);
    setLevelState(next);
    if (next.status === 'completed') {
      playUiSound('complete', soundMuted);
      setProgress((prev) => recordLevelCompletion(prev, next, level));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      playUiSound('incoming', soundMuted);
    }
  }, [view, levelState, soundMuted]);

  const handleActivatePreview = useCallback(() => {
    playUiSound('click', soundMuted);
    setLevelState((prev) => (prev ? activateCotPreview(prev) : prev));
  }, [soundMuted]);

  const toggleFreeExplore = () => {
    setProgress((prev) => ({ ...prev, freeExploreMode: !prev.freeExploreMode }));
  };

  const handleResetProgress = () => {
    setProgress(createEmptyProgress());
    setView({ kind: 'home' });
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
            onClick={() => setView({ kind: 'home' })}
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
              onClick={() => setView({ kind: 'home' })}
            >
              {ui.nav.campaign}
            </button>
            <button
              id="nav-concept-map"
              type="button"
              className={`nav-tab ${view.kind === 'concept_map' ? 'active' : ''}`}
              onClick={() => setView({ kind: 'concept_map' })}
            >
              {ui.nav.conceptMap}
            </button>
            <button
              id="nav-alignment-lab"
              type="button"
              className={`nav-tab ${view.kind === 'alignment_lab' ? 'active' : ''}`}
              onClick={() => setView({ kind: 'alignment_lab' })}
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
            onStartLevel={startLevel}
            onOpenConceptMap={() => setView({ kind: 'concept_map' })}
            onOpenAlignmentLab={() => setView({ kind: 'alignment_lab' })}
          />
        )}

        {view.kind === 'concept_map' && (
          <ConceptMapView
            locale={locale}
            progress={progress}
            initialFocusId={view.focusConceptId}
            onPlayLevel={startLevel}
          />
        )}

        {view.kind === 'alignment_lab' && (
          <AlignmentLabView
            locale={locale}
            onBackToCampaign={() => setView({ kind: 'home' })}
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
            onRestart={() => startLevel(activeLevel.id)}
            onBack={() => setView({ kind: 'home' })}
          />
        )}

        {view.kind === 'level' && activeLevel && levelState && levelState.status === 'completed' && (
          <LevelDebrief
            level={activeLevel}
            state={levelState}
            progress={progress}
            locale={locale}
            nextLevelId={nextLevelId}
            onNextLevel={startLevel}
            onReplay={() => startLevel(activeLevel.id)}
            onOpenConceptMap={(cid) => setView({ kind: 'concept_map', focusConceptId: cid })}
            onBackToCampaign={() => setView({ kind: 'home' })}
          />
        )}
      </main>

      {glossaryOpen && <GlossaryModal locale={locale} onClose={() => setGlossaryOpen(false)} />}
    </div>
  );
}

export default App;
