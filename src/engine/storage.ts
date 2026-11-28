import { computeWeightedScore } from './scoring';
import type { ChoiceEffect, LevelDefinition, LevelRuntimeState, PlayerProgress } from './types';

const STORAGE_KEY = 'misaligned_progress_v1';

export function createEmptyProgress(): PlayerProgress {
  return {
    completedLevels: {},
    freeExploreMode: false,
  };
}

export function loadProgress(): PlayerProgress {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return createEmptyProgress();
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyProgress();
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    return {
      completedLevels: parsed.completedLevels ?? {},
      freeExploreMode: Boolean(parsed.freeExploreMode),
    };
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
  state: LevelRuntimeState
): PlayerProgress {
  const finalOriginalScore = computeWeightedScore(state.goals, 'original');
  const existing = progress.completedLevels[state.levelId];
  const drivesSet = new Set<NonNullable<ChoiceEffect['instrumentalDrive']>>();
  for (const h of state.history) {
    if (h.instrumentalDrive) {
      drivesSet.add(h.instrumentalDrive);
    }
  }
  const nextResult = {
    levelId: state.levelId,
    completed: true,
    bestOriginalScore: existing
      ? Math.max(existing.bestOriginalScore, finalOriginalScore)
      : finalOriginalScore,
    lastOriginalScore: finalOriginalScore,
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
