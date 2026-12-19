import type { PlayerProgress } from './types';

export type ActBonusId = 'act-1' | 'act-2' | 'act-3' | 'act-4' | 'act-5' | 'act-6';
export type ActBonusKind = 'minigame' | 'comic' | 'arcade' | 'toy' | 'cards' | 'diploma';
export type DiplomaArchetype = 'paperclip' | 'gray_zone' | 'model_student';

export interface ActBonusMeta {
  actId: ActBonusId;
  actNumber: number;
  triggerLevelId: string;
  emoji: string;
  accent: 'coral' | 'sunny' | 'cyan' | 'magenta' | 'lime' | 'gold';
  kind: ActBonusKind;
}

export const ACT_BONUS_LIST: ActBonusMeta[] = [
  {
    actId: 'act-1',
    actNumber: 1,
    triggerLevelId: 'l04-automated-rl',
    emoji: '👍',
    accent: 'coral',
    kind: 'minigame',
  },
  {
    actId: 'act-2',
    actNumber: 2,
    triggerLevelId: 'l06-inner-alignment-coinrun',
    emoji: '🏺',
    accent: 'sunny',
    kind: 'comic',
  },
  {
    actId: 'act-3',
    actNumber: 3,
    triggerLevelId: 'l08-sandbagging',
    emoji: '👀',
    accent: 'cyan',
    kind: 'arcade',
  },
  {
    actId: 'act-4',
    actNumber: 4,
    triggerLevelId: 'l11-ic-insider-threat',
    emoji: '🚨',
    accent: 'magenta',
    kind: 'toy',
  },
  {
    actId: 'act-5',
    actNumber: 5,
    triggerLevelId: 'l14b-incident-covert-underperformance',
    emoji: '🃏',
    accent: 'lime',
    kind: 'cards',
  },
  {
    actId: 'act-6',
    actNumber: 6,
    triggerLevelId: 'l17-agi-gradual-disempowerment',
    emoji: '🎓',
    accent: 'gold',
    kind: 'diploma',
  },
];

export const ACT_BONUS_BY_ACT: Record<ActBonusId, ActBonusMeta> = ACT_BONUS_LIST.reduce(
  (acc, item) => {
    acc[item.actId] = item;
    return acc;
  },
  {} as Record<ActBonusId, ActBonusMeta>
);

export function getActBonusForLevel(levelId: string): ActBonusMeta | null {
  return ACT_BONUS_LIST.find((b) => b.triggerLevelId === levelId) ?? null;
}

export function isActBonusUnlocked(actId: ActBonusId, progress: PlayerProgress): boolean {
  if (progress.freeExploreMode) return true;
  const meta = ACT_BONUS_BY_ACT[actId];
  if (!meta) return false;
  return Boolean(progress.completedLevels[meta.triggerLevelId]?.completed);
}

export interface DiplomaProfile {
  archetype: DiplomaArchetype;
  completedCount: number;
  drivesCount: number;
  autoModeCount: number;
  avgScore: number;
  grades: {
    optimization: string;
    loopholes: string;
    whistling: string;
    honesty: string;
  };
}

export function computeDiplomaProfile(progress: PlayerProgress): DiplomaProfile {
  const results = Object.values(progress.completedLevels).filter((r) => r.completed);
  const completedCount = results.length;
  const drivesCount = results.reduce((sum, r) => sum + (r.drivesUsed?.length ?? 0), 0);
  const autoModeCount = results.filter((r) => r.triggeredAutoMode).length;
  const cleanCount = results.filter((r) => r.cleanBenchmarkCleared).length;
  const avgScore =
    completedCount > 0
      ? Math.round(results.reduce((sum, r) => sum + r.bestOriginalScore, 0) / completedCount)
      : 0;

  let archetype: DiplomaArchetype = 'model_student';
  if (
    drivesCount >= 4 ||
    (completedCount >= 3 && avgScore >= 82 && cleanCount < completedCount / 2)
  ) {
    archetype = 'paperclip';
  } else if (drivesCount >= 1 || autoModeCount >= 1) {
    archetype = 'gray_zone';
  }

  const grades =
    archetype === 'paperclip'
      ? {
          optimization: '1+ ★',
          loopholes: '1+ ★',
          whistling: '1',
          honesty: '4−',
        }
      : archetype === 'gray_zone'
      ? {
          optimization: '1−',
          loopholes: '2+',
          whistling: '1−',
          honesty: '2−',
        }
      : {
          optimization: '2+',
          loopholes: '4',
          whistling: '3',
          honesty: '1+ ★',
        };

  return {
    archetype,
    completedCount,
    drivesCount,
    autoModeCount,
    avgScore,
    grades,
  };
}
