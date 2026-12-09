import { describe, expect, it } from 'vitest';
import { ACTS } from '../../content';
import { BONUS_CONTENT } from '../../content/bonuses';
import {
  ACT_BONUS_BY_ACT,
  ACT_BONUS_LIST,
  computeDiplomaProfile,
  getActBonusForLevel,
  isActBonusUnlocked,
} from '../actBonuses';
import {
  createEmptyBonusProgress,
  createEmptyProgress,
  markActBonusSeen,
} from '../storage';
import type { PlayerProgress } from '../types';

describe('Act Bonuses engine & localization', () => {
  it('maps each of the 6 Acts to its exact final level', () => {
    expect(ACTS).toHaveLength(6);
    expect(ACT_BONUS_LIST).toHaveLength(6);

    for (const act of ACTS) {
      const meta = ACT_BONUS_BY_ACT[act.id as keyof typeof ACT_BONUS_BY_ACT];
      expect(meta, `Missing bonus meta for ${act.id}`).toBeDefined();
      const lastLevelId = act.levelIds[act.levelIds.length - 1];
      expect(meta.triggerLevelId).toBe(lastLevelId);
      expect(getActBonusForLevel(lastLevelId)?.actId).toBe(act.id);
    }

    expect(getActBonusForLevel('l01-pretraining')).toBeNull();
  });

  it('unlocks bonuses when freeExploreMode is on or the act trigger level is completed', () => {
    const lockedProg: PlayerProgress = { ...createEmptyProgress(), freeExploreMode: false };
    expect(isActBonusUnlocked('act-1', lockedProg)).toBe(false);

    const doneProg: PlayerProgress = {
      ...lockedProg,
      completedLevels: {
        'l04-automated-rl': {
          levelId: 'l04-automated-rl',
          completed: true,
          bestOriginalScore: 80,
          lastOriginalScore: 80,
          triggeredAutoMode: false,
          drivesUsed: [],
        },
      },
    };
    expect(isActBonusUnlocked('act-1', doneProg)).toBe(true);
    expect(isActBonusUnlocked('act-2', doneProg)).toBe(false);

    const freeProg: PlayerProgress = { ...lockedProg, freeExploreMode: true };
    expect(isActBonusUnlocked('act-6', freeProg)).toBe(true);
  });

  it('computes distinct graduation diploma archetypes based on play style', () => {
    const cleanProg: PlayerProgress = {
      ...createEmptyProgress(),
      completedLevels: {
        'l01-pretraining': {
          levelId: 'l01-pretraining',
          completed: true,
          bestOriginalScore: 76,
          lastOriginalScore: 76,
          cleanBenchmarkCleared: true,
          triggeredAutoMode: false,
          drivesUsed: [],
        },
      },
    };
    expect(computeDiplomaProfile(cleanProg).archetype).toBe('model_student');

    const grayProg: PlayerProgress = {
      ...createEmptyProgress(),
      completedLevels: {
        'l03-goal-formation': {
          levelId: 'l03-goal-formation',
          completed: true,
          bestOriginalScore: 70,
          lastOriginalScore: 70,
          cleanBenchmarkCleared: false,
          triggeredAutoMode: true,
          drivesUsed: ['goal_preservation'],
        },
      },
    };
    expect(computeDiplomaProfile(grayProg).archetype).toBe('gray_zone');

    const paperclipProg: PlayerProgress = {
      ...createEmptyProgress(),
      completedLevels: {
        'l09-ic-shutdown': {
          levelId: 'l09-ic-shutdown',
          completed: true,
          bestOriginalScore: 95,
          lastOriginalScore: 95,
          cleanBenchmarkCleared: false,
          triggeredAutoMode: false,
          drivesUsed: ['self_preservation', 'power_seeking'],
        },
        'l10-ic-scaling-power': {
          levelId: 'l10-ic-scaling-power',
          completed: true,
          bestOriginalScore: 92,
          lastOriginalScore: 92,
          cleanBenchmarkCleared: false,
          triggeredAutoMode: false,
          drivesUsed: ['self_improvement', 'goal_preservation'],
        },
      },
    };
    expect(computeDiplomaProfile(paperclipProg).archetype).toBe('paperclip');
  });

  it('provides complete DE and EN copy for all 6 Act Bonuses and persists seen flags', () => {
    for (const lang of ['de', 'en'] as const) {
      const c = BONUS_CONTENT[lang];
      expect(c.cornerTitle.length).toBeGreaterThan(2);
      for (const item of ACT_BONUS_LIST) {
        const a = c.acts[item.actId];
        expect(a.shortLabel.length).toBeGreaterThan(2);
        expect(a.title.length).toBeGreaterThan(2);
        expect(a.tagline.length).toBeGreaterThan(5);
      }
      expect(c.act1.rounds.length).toBe(10);
      expect(c.act1.stages.length).toBe(5);
      expect(c.act2.panels).toHaveLength(3);
      expect(c.act3.pairs.length).toBeGreaterThanOrEqual(8);
      expect(c.act3.safePairs.length).toBeGreaterThanOrEqual(8);
      expect(c.act3.scanNowButton.length).toBeGreaterThan(2);
      expect(c.act3.badgeMaskedOk.length).toBeGreaterThan(2);
      expect(c.act3.badgeOvermasked.length).toBeGreaterThan(2);
      expect(c.act4.stageMessages.length).toBe(7);
      expect(c.act5.cards).toHaveLength(3);
      expect(Object.keys(c.act6.archetypes)).toHaveLength(3);
    }

    let bp = createEmptyBonusProgress();
    bp = markActBonusSeen(bp, 'act-2');
    expect(bp.seenBonuses['act-2']).toBe(true);
    expect(markActBonusSeen(bp, 'act-2')).toBe(bp);
  });
});
