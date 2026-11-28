import type { LevelDefinition } from '../engine/types';
import { ACTS, CONCEPT_EDGES, CONCEPT_NODES } from './concepts';
import type { LocaleBundle, SupportedLocale } from './i18nTypes';
import { ACT1_LEVELS } from './levels/act1';
import { ACT2_LEVELS } from './levels/act2';
import { ACT3_LEVELS } from './levels/act3';
import { ACT4_LEVELS } from './levels/act4';
import { ACT5_LEVELS } from './levels/act5';
import { ACT6_LEVELS } from './levels/act6';
import { DE_ACT1_LEVELS } from './locales/de/act1';
import { DE_ACT2_LEVELS } from './locales/de/act2';
import { DE_ACT3_LEVELS } from './locales/de/act3';
import { DE_ACT4_LEVELS } from './locales/de/act4';
import { DE_ACT5_LEVELS } from './locales/de/act5';
import { DE_ACT6_LEVELS } from './locales/de/act6';
import { DE_CONCEPTS } from './locales/de/concepts';
import { DE_ACTS, DE_UI } from './locales/de/ui';

export const ALL_LEVELS: LevelDefinition[] = [
  ...ACT1_LEVELS,
  ...ACT2_LEVELS,
  ...ACT3_LEVELS,
  ...ACT4_LEVELS,
  ...ACT5_LEVELS,
  ...ACT6_LEVELS,
];

export const LEVEL_BY_ID: Record<string, LevelDefinition> = Object.fromEntries(
  ALL_LEVELS.map((l) => [l.id, l])
);

export const DE_LOCALE: LocaleBundle = {
  locale: 'de',
  ui: DE_UI,
  acts: DE_ACTS,
  concepts: DE_CONCEPTS,
  levels: {
    ...DE_ACT1_LEVELS,
    ...DE_ACT2_LEVELS,
    ...DE_ACT3_LEVELS,
    ...DE_ACT4_LEVELS,
    ...DE_ACT5_LEVELS,
    ...DE_ACT6_LEVELS,
  },
};

export function getLocaleBundle(locale: SupportedLocale = 'de'): LocaleBundle {
  switch (locale) {
    case 'de':
    default:
      return DE_LOCALE;
  }
}

export { ACTS, CONCEPT_EDGES, CONCEPT_NODES };
