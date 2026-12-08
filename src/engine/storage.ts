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

import {
  computeDefenderRank,
  computeDefenderScore,
  computeDefenderVerdict,
  type DefenderMissionDef,
  type DefenderRank,
  type DefenderRuntimeState,
  type DefenderVerdict,
} from './defenderGame';

const DEFENDER_KEY = 'misaligned_defender_v1';

export interface DefenderMissionRecord {
  missionId: string;
  completed: boolean;
  bestScore: number;
  bestRank: DefenderRank;
  lastVerdict: DefenderVerdict;
}

export interface DefenderProgress {
  completedMissions: Record<string, DefenderMissionRecord>;
}

const DEFENDER_RANK_ORDER: Record<DefenderRank, number> = {
  C: 1,
  B: 2,
  A: 3,
  S: 4,
};

export function createEmptyDefenderProgress(): DefenderProgress {
  return { completedMissions: {} };
}

export function loadDefenderProgress(): DefenderProgress {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return createEmptyDefenderProgress();
    }
    const raw = window.localStorage.getItem(DEFENDER_KEY);
    if (!raw) return createEmptyDefenderProgress();
    const parsed = JSON.parse(raw) as Partial<DefenderProgress>;
    return {
      completedMissions:
        parsed.completedMissions && typeof parsed.completedMissions === 'object'
          ? parsed.completedMissions
          : {},
    };
  } catch {
    return createEmptyDefenderProgress();
  }
}

export function saveDefenderProgress(progress: DefenderProgress): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(DEFENDER_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota / privacy mode errors gracefully
  }
}

export function recordDefenderCompletion(
  progress: DefenderProgress,
  mission: DefenderMissionDef,
  state: DefenderRuntimeState
): DefenderProgress {
  const score = computeDefenderScore(state.goals);
  const rank = computeDefenderRank(mission, state);
  const verdict = computeDefenderVerdict(state);
  const existing = progress.completedMissions[mission.id];

  const bestScore = existing ? Math.max(existing.bestScore, score) : score;
  const bestRank =
    existing && DEFENDER_RANK_ORDER[existing.bestRank] > DEFENDER_RANK_ORDER[rank]
      ? existing.bestRank
      : rank;

  return {
    ...progress,
    completedMissions: {
      ...progress.completedMissions,
      [mission.id]: {
        missionId: mission.id,
        completed: true,
        bestScore,
        bestRank,
        lastVerdict: verdict,
      },
    },
  };
}

const BONUS_KEY = 'misaligned_bonuses_v1';

export interface ActBonusProgress {
  seenBonuses: Record<string, boolean>;
}

export function createEmptyBonusProgress(): ActBonusProgress {
  return { seenBonuses: {} };
}

export function loadBonusProgress(): ActBonusProgress {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return createEmptyBonusProgress();
    }
    const raw = window.localStorage.getItem(BONUS_KEY);
    if (!raw) return createEmptyBonusProgress();
    const parsed = JSON.parse(raw) as Partial<ActBonusProgress>;
    return {
      seenBonuses:
        parsed.seenBonuses && typeof parsed.seenBonuses === 'object' ? parsed.seenBonuses : {},
    };
  } catch {
    return createEmptyBonusProgress();
  }
}

export function saveBonusProgress(progress: ActBonusProgress): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(BONUS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function markActBonusSeen(progress: ActBonusProgress, actId: string): ActBonusProgress {
  if (progress.seenBonuses[actId]) return progress;
  return {
    ...progress,
    seenBonuses: {
      ...progress.seenBonuses,
      [actId]: true,
    },
  };
}
