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
import { DEFENDER_MISSION_BY_ID, DEFENDER_MISSIONS } from './defender/missions';
import { DE_CONCEPTS } from './locales/de/concepts';
import { DE_DEFENDER } from './locales/de/defender';
import { DE_GLOSSARY } from './locales/de/labAndGlossary';
import { DE_ACTS, DE_UI } from './locales/de/ui';
import { EN_ACT1_LEVELS } from './locales/en/act1';
import { EN_ACT2_LEVELS } from './locales/en/act2';
import { EN_ACT3_LEVELS } from './locales/en/act3';
import { EN_ACT4_LEVELS } from './locales/en/act4';
import { EN_ACT5_LEVELS } from './locales/en/act5';
import { EN_ACT6_LEVELS } from './locales/en/act6';
import { EN_CONCEPTS } from './locales/en/concepts';
import { EN_DEFENDER } from './locales/en/defender';
import { EN_GLOSSARY } from './locales/en/labAndGlossary';
import { EN_ACTS, EN_UI } from './locales/en/ui';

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
  glossary: DE_GLOSSARY,
  defender: DE_DEFENDER,
  levels: {
    ...DE_ACT1_LEVELS,
    ...DE_ACT2_LEVELS,
    ...DE_ACT3_LEVELS,
    ...DE_ACT4_LEVELS,
    ...DE_ACT5_LEVELS,
    ...DE_ACT6_LEVELS,
  },
};

export const EN_LOCALE: LocaleBundle = {
  locale: 'en',
  ui: EN_UI,
  acts: EN_ACTS,
  concepts: EN_CONCEPTS,
  glossary: EN_GLOSSARY,
  defender: EN_DEFENDER,
  levels: {
    ...EN_ACT1_LEVELS,
    ...EN_ACT2_LEVELS,
    ...EN_ACT3_LEVELS,
    ...EN_ACT4_LEVELS,
    ...EN_ACT5_LEVELS,
    ...EN_ACT6_LEVELS,
  },
};

export const ALL_LOCALES: Record<SupportedLocale, LocaleBundle> = {
  de: DE_LOCALE,
  en: EN_LOCALE,
};

export function getLocaleBundle(locale: SupportedLocale = 'de'): LocaleBundle {
  return ALL_LOCALES[locale] ?? DE_LOCALE;
}

export { ACTS, CONCEPT_EDGES, CONCEPT_NODES, DEFENDER_MISSIONS, DEFENDER_MISSION_BY_ID };
