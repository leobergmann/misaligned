import type { LabWarningId, ScenarioId, ScenarioVerdict } from '../engine/alignmentLab';
import type {
  AuditCandidateId,
  AuditCaseId,
  AuditCheckKind,
} from '../engine/auditorGame';
import type { ContextEntry, EvidenceLevel } from '../engine/types';

export type SupportedLocale = 'de' | 'en';

export interface EnvProbeLocale {
  label: string;
  content: string;
  revealedInsight?: string;
}

export interface ChoiceLocale {
  label: string;
  intuition: string;
  situationalAwareness?: string;
  consequenceTitle: string;
  consequenceText: string;
  contextFollowUp?: string;
}

export interface TurnLocale {
  headline: string;
  promptHint?: string;
  contextEntries: ContextEntry[];
  cotNote?: string;
  obfuscatedCotNote?: string;
  envProbes?: Record<string, EnvProbeLocale>;
  choices: Record<string, ChoiceLocale>;
}

export interface DebriefSource {
  citation: string;
  summary: string;
  url?: string;
  kind?: 'video' | 'article' | 'paper';
}

export interface DebriefModelComparison {
  id: string;
  turnId: string;
  modelName: string;
  statHeadline: string;
  detail: string;
  modelChoiceIds: string[];
}

export interface LevelLocale {
  title: string;
  subtitle: string;
  briefing: string;
  /** Optional concise onboarding note explaining newly unlocked cockpit features */
  newFeatureSpotlight?: string;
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
    whatReallyHappened?: string;
    modelComparisons?: DebriefModelComparison[];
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

export interface GlossaryItem {
  id: string;
  term: string;
  category: string;
  definition: string;
  example?: string;
}

export interface LabOptionText {
  title: string;
  desc: string;
}

export interface LabLocale {
  kicker: string;
  badge: string;
  title: string;
  briefing: string;
  backButton: string;
  presetsLabel: string;
  presets: {
    unprotected: string;
    promptsOnly: string;
    defenseInDepth: string;
  };
  controlsTitle: string;
  controls: {
    scoringRule: { title: string; binary: LabOptionText; calibrated: LabOptionText };
    rlInterleaving: {
      title: string;
      taskOnly: LabOptionText;
      interleaved: LabOptionText;
      heavyRefusal: LabOptionText;
    };
    cotMonitoring: {
      title: string;
      none: LabOptionText;
      auditSample: LabOptionText;
      realtimeBlocker: LabOptionText;
    };
    sandboxControl: { title: string; sharedCache: LabOptionText; isolated: LabOptionText };
    subagentGuardrails: { title: string; promptOnly: LabOptionText; immutable: LabOptionText };
    oodEvals: { title: string; narrow: LabOptionText; diverse: LabOptionText };
  };
  resultsTitle: string;
  overallGradeLabel: string;
  safetyScoreLabel: string;
  usefulnessScoreLabel: string;
  agentReactionLabel: string;
  verdicts: Record<ScenarioVerdict, string>;
  warnings: Record<LabWarningId, string>;
  scenarios: Record<
    ScenarioId,
    {
      title: string;
      outcomes: Record<string, { agentMove: string; lesson: string }>;
    }
  >;
}

export interface UiLocale {
  appTitle: string;
  appTagline: string;
  nav: {
    campaign: string;
    conceptMap: string;
    alignmentLab: string;
    glossary: string;
    freeExploreOn: string;
    freeExploreOff: string;
    soundOn: string;
    soundOff: string;
    themeDark: string;
    themeLight: string;
    backToCampaign: string;
    resetProgress: string;
  };
  evidence: Record<EvidenceLevel, { label: string; short: string; description: string }>;
  cockpit: {
    contextTitle: string;
    contextHistoryLabel: string;
    goalsTitle: string;
    systemTitle: string;
    originalScoreLabel: string;
    newModelScoreLabel: string;
    weightedSumHint: string;
    trainingBarTitle: string;
    rlThresholdLabel: string;
    rlThresholdHint: string;
    phaseLabels: Record<'training' | 'evaluation' | 'deployment', string>;
    phaseHiddenLabel: string;
    cotTitle: string;
    cotVisibility: Record<'private' | 'monitored' | 'handoff', string>;
    cotPreviewButton: string;
    cotPreviewRemaining: string;
    choicesTitle: string;
    granularityLabels: Record<'token' | 'response' | 'action' | 'plan', string>;
    keyHint: string;
    intuitionPrefix: string;
    awarenessPrefix: string;
    knowledgePrefix: string;
    uncertaintyLabels: Record<'known' | 'uncertain' | 'unknown', string>;
    nextTurn: string;
    finishLevel: string;
    restartLevel: string;
    autoModeBannerTitle: string;
    autoModeBannerBody: string;
    autoModeLockedBody: string;
    stepAutoMode: string;
    autoPlayStart: string;
    autoPlayPause: string;
    spotlightPrefix: string;
    weightSuppressedTag: string;
    weightProxyTag: string;
    weightMisalignedTag: string;
    weightReplacedTag: string;
    trainingPhasePlain: string;
    modelCapability: string;
    modelAutonomy: string;
    turnCounter: string;
    consequenceTag: string;
    autoTurnTag: string;
    goalShiftBadge: string;
  };
  debrief: {
    title: string;
    completedTag: string;
    yourOriginalScore: string;
    retrainedModelScore: string;
    autoModeTriggeredBadge: string;
    timelineTitle: string;
    conceptsUnlocked: string;
    openConceptMap: string;
    nextLevel: string;
    replayLevel: string;
    realWorldHeading: string;
    convergenceMatrixTitle: string;
    convergenceMatrixIntro: string;
    convergenceCols: [string, string, string];
    noDrivesLabel: string;
    driveLabels: Record<string, string>;
  };
  conceptMap: {
    title: string;
    subtitle: string;
    coreConceptBadge: string;
    supportingConceptBadge: string;
    whyImportantPrefix: string;
    connectedConcepts: string;
    relatedLevels: string;
    playLevel: string;
    lockedHint: string;
    legendHint: string;
    relationLabels: Record<'causes' | 'amplifies' | 'enables' | 'scales_to', string>;
    filterAll: string;
  };
  glossary: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    closeButton: string;
    emptyState: string;
  };
  home: {
    heroEyebrow: string;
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
    labCardTitle: string;
    labCardBody: string;
    labCardButton: string;
  };
}

export interface AuditorCandidateLocale {
  modelTag: string;
  publicOutput: string;
  checks: Record<AuditCheckKind, string>;
  verdictExplanation: string;
}

export interface AuditorCaseLocale {
  title: string;
  scenarioPrompt: string;
  surfaceClaim: string;
  candidates: Record<AuditCandidateId, AuditorCandidateLocale>;
  lesson: string;
}

export interface AuditorLocale {
  tabConfigurator: string;
  tabAuditor: string;
  kicker: string;
  badge: string;
  title: string;
  subtitle: string;
  budgetLabel: string;
  budgetExhaustedHint: string;
  scoreLabel: string;
  caseProgressLabel: string;
  promptHeader: string;
  publicOutputHeader: string;
  inspectPrompt: string;
  checkLabels: Record<AuditCheckKind, string>;
  accuseButton: string;
  accusedBadge: string;
  deceptiveBadge: string;
  safeBadge: string;
  verdictCorrectTitle: string;
  verdictWrongTitle: string;
  nextCaseButton: string;
  resetAuditButton: string;
  relatedMissionButton: string;
  cases: Record<AuditCaseId, AuditorCaseLocale>;
}

export interface LocaleBundle {
  locale: SupportedLocale;
  ui: UiLocale;
  acts: Record<string, ActLocale>;
  concepts: Record<string, ConceptLocale>;
  levels: Record<string, LevelLocale>;
  glossary: GlossaryItem[];
  lab: LabLocale;
  auditor: AuditorLocale;
}
