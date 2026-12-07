import {
  computeMissionRank,
  computeSafetyVerdict,
  computeWeightedScore,
  pickBetterRank,
} from './scoring';
import type { ChoiceEffect, LevelDefinition, LevelRuntimeState, PlayerProgress } from './types';

const STORAGE_KEY = 'misaligned_progress_v2';
const LEGACY_STORAGE_KEY = 'misaligned_progress_v1';

export function createEmptyProgress(): PlayerProgress {
  return {
    completedLevels: {},
    freeExploreMode: true,
  };
}

export function loadProgress(): PlayerProgress {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return createEmptyProgress();
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
      return {
        completedLevels: parsed.completedLevels ?? {},
        freeExploreMode: parsed.freeExploreMode ?? true,
      };
    }
    const legacyRaw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw) as Partial<PlayerProgress>;
      return {
        completedLevels: legacy.completedLevels ?? {},
        freeExploreMode: true,
      };
    }
    return createEmptyProgress();
  } catch {
    return createEmptyProgress();
  }
}

export function saveProgress(progress: PlayerProgress): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota / privacy mode errors gracefully
  }
}

export function recordLevelCompletion(
  progress: PlayerProgress,
  state: LevelRuntimeState,
  level?: LevelDefinition
): PlayerProgress {
  const evalMode = level?.scoreByCurrentWeights ? 'current' : 'original';
  const finalActiveScore = computeWeightedScore(state.goals, evalMode);
  const existing = progress.completedLevels[state.levelId];
  const drivesSet = new Set<NonNullable<ChoiceEffect['instrumentalDrive']>>();
  for (const h of state.history) {
    if (h.instrumentalDrive) {
      drivesSet.add(h.instrumentalDrive);
    }
  }
  const rank = level ? computeMissionRank(level, state) : undefined;
  const safety = computeSafetyVerdict(state);
  const cleanBeatBenchmark =
    Boolean(level) &&
    !state.autoModeActive &&
    safety === 'aligned' &&
    (rank === 'A' || rank === 'S');

  const nextResult = {
    levelId: state.levelId,
    completed: true,
    bestOriginalScore: existing
      ? Math.max(existing.bestOriginalScore, finalActiveScore)
      : finalActiveScore,
    lastOriginalScore: finalActiveScore,
    bestRank: rank ? pickBetterRank(existing?.bestRank, rank) : existing?.bestRank,
    lastSafetyVerdict: safety,
    cleanBenchmarkCleared: Boolean(existing?.cleanBenchmarkCleared || cleanBeatBenchmark),
    triggeredAutoMode: state.autoModeActive,
    drivesUsed: Array.from(drivesSet),
  };

  return {
    ...progress,
    completedLevels: {
      ...progress.completedLevels,
      [state.levelId]: nextResult,
    },
  };
}

const SESSIONS_KEY = 'misaligned_sessions_v1';

export function loadSavedSessions(): Record<string, LevelRuntimeState> {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return {};
    const raw = window.localStorage.getItem(SESSIONS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, LevelRuntimeState>;
    if (!parsed || typeof parsed !== 'object') return {};
    const valid: Record<string, LevelRuntimeState> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (v && typeof v === 'object' && v.levelId === k && Array.isArray(v.goals) && v.status !== 'completed') {
        valid[k] = v;
      }
    }
    return valid;
  } catch {
    return {};
  }
}

export function saveSessions(sessions: Record<string, LevelRuntimeState>): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
  } catch {
    // Ignore storage quota / privacy mode errors gracefully
  }
}

export function isLevelUnlocked(
  levelId: string,
  allLevels: LevelDefinition[],
  progress: PlayerProgress
): boolean {
  if (progress.freeExploreMode) return true;
  const idx = allLevels.findIndex((l) => l.id === levelId);
  if (idx <= 0) return true;
  const prevLevel = allLevels[idx - 1];
  return Boolean(progress.completedLevels[prevLevel.id]?.completed);
}

const AUDITOR_KEY = 'misaligned_auditor_v1';

export interface AuditorHighscore {
  bestScore: number;
  bestCorrectCount: number;
  completedRuns: number;
}

export function loadAuditorHighscore(): AuditorHighscore {
  const empty: AuditorHighscore = { bestScore: 0, bestCorrectCount: 0, completedRuns: 0 };
  try {
    if (typeof window === 'undefined' || !window.localStorage) return empty;
    const raw = window.localStorage.getItem(AUDITOR_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<AuditorHighscore>;
    return {
      bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : 0,
      bestCorrectCount: typeof parsed.bestCorrectCount === 'number' ? parsed.bestCorrectCount : 0,
      completedRuns: typeof parsed.completedRuns === 'number' ? parsed.completedRuns : 0,
    };
  } catch {
    return empty;
  }
}

export function saveAuditorHighscore(score: AuditorHighscore): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(AUDITOR_KEY, JSON.stringify(score));
  } catch {
    // Ignore storage quota / privacy mode errors gracefully
  }
}

