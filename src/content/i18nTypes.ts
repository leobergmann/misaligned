import type { ContextEntry, EvidenceLevel } from '../engine/types';

export type SupportedLocale = 'de';

export interface ChoiceLocale {
  label: string;
  intuition: string;
  situationalAwareness?: string;
  consequenceTitle: string;
  consequenceText: string;
  /** Optional text appended to context after picking this choice */
  contextFollowUp?: string;
}

export interface TurnLocale {
  headline: string;
  promptHint?: string;
  contextEntries: ContextEntry[];
  /** Internal Chain-of-Thought note shown in the CoT notebook (Act 3+) */
  cotNote?: string;
  choices: Record<string, ChoiceLocale>;
}

export interface DebriefSource {
  citation: string;
  summary: string;
}

export interface LevelLocale {
  title: string;
  subtitle: string;
  briefing: string;
  modelName: string;
  modelRole: string;
  goals: Record<
    string,
    {
      label: string;
      description: string;
    }
  >;
  autoModeNotice?: string;
  turns: Record<string, TurnLocale>;
  debrief: {
    conceptHeadline: string;
    takeaway: string;
    whyItHappened: string;
    autoModeReflection?: string;
    realWorldBoxTitle: string;
    sources: DebriefSource[];
  };
}

export interface ActLocale {
  title: string;
  subtitle: string;
  description: string;
  disclaimer?: string;
}

export interface ConceptLocale {
  label: string;
  shortSummary: string;
  whyItMatters: string;
}

export interface UiLocale {
  appTitle: string;
  appTagline: string;
  nav: {
    campaign: string;
    conceptMap: string;
    freeExploreOn: string;
    freeExploreOff: string;
    backToCampaign: string;
    resetProgress: string;
  };
  evidence: Record<EvidenceLevel, { label: string; short: string; description: string }>;
  cockpit: {
    contextTitle: string;
    goalsTitle: string;
    originalScoreLabel: string;
    newModelScoreLabel: string;
    weightedSumHint: string;
    trainingBarTitle: string;
    rlThresholdLabel: string;
    phaseLabels: Record<'training' | 'evaluation' | 'deployment', string>;
    phaseHiddenLabel: string;
    cotTitle: string;
    cotVisibility: Record<'private' | 'monitored' | 'handoff', string>;
    cotPreviewButton: string;
    cotPreviewRemaining: string;
    choicesTitle: string;
    granularityLabels: Record<'token' | 'response' | 'action' | 'plan', string>;
    intuitionPrefix: string;
    awarenessPrefix: string;
    uncertaintyLabels: Record<'known' | 'uncertain' | 'unknown', string>;
    nextTurn: string;
    finishLevel: string;
    restartLevel: string;
    autoModeBannerTitle: string;
    autoModeBannerBody: string;
    stepAutoMode: string;
    weightSuppressedTag: string;
    weightProxyTag: string;
    weightMisalignedTag: string;
    modelCapability: string;
    modelAutonomy: string;
    turnCounter: string;
  };
  debrief: {
    title: string;
    yourOriginalScore: string;
    retrainedModelScore: string;
    autoModeTriggeredBadge: string;
    conceptsUnlocked: string;
    openConceptMap: string;
    nextLevel: string;
    replayLevel: string;
    realWorldHeading: string;
    convergenceMatrixTitle: string;
    convergenceMatrixIntro: string;
  };
  conceptMap: {
    title: string;
    subtitle: string;
    coreConceptBadge: string;
    supportingConceptBadge: string;
    connectedConcepts: string;
    relatedLevels: string;
    playLevel: string;
    lockedHint: string;
    legendTitle: string;
    relationLabels: Record<'causes' | 'amplifies' | 'enables' | 'scales_to', string>;
    filterAll: string;
  };
  home: {
    heroTitle: string;
    heroLead: string;
    startJourney: string;
    continueJourney: string;
    openMap: string;
    progressLabel: string;
    actLabel: string;
    highlightBadge: string;
    bestScoreLabel: string;
    lockedLabel: string;
    playLabel: string;
    replayLabel: string;
    phase2NoteTitle: string;
    phase2NoteBody: string;
  };
}

export interface LocaleBundle {
  locale: SupportedLocale;
  ui: UiLocale;
  acts: Record<string, ActLocale>;
  concepts: Record<string, ConceptLocale>;
  levels: Record<string, LevelLocale>;
}
