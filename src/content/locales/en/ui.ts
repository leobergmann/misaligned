import type { ActLocale, UiLocale } from '../../i18nTypes';

export const EN_UI: UiLocale = {
  appTitle: 'MISALIGNED',
  appTagline: 'An interactive educational game from an AI’s perspective',
  nav: {
    campaign: 'Campaign',
    conceptMap: 'Concept Map',
    alignmentLab: '🛡 Safety Team',
    glossary: 'Glossary',
    freeExploreOn: 'Free Explore: On',
    freeExploreOff: 'Guided Path',
    soundOn: 'Sound: On',
    soundOff: 'Sound: Off',
    themeDark: 'Dark',
    themeLight: 'Light',
    backToCampaign: 'Overview',
    resetProgress: 'Reset progress',
  },
  evidence: {
    foundation: {
      label: 'Foundation',
      short: 'Foundation',
      description: 'Core mechanics of modern language models and theoretical foundations.',
    },
    lab_experiment: {
      label: 'Lab Experiment',
      short: 'Experiment',
      description: 'Empirically observed in controlled studies by AI safety laboratories.',
    },
    real_incident: {
      label: 'Real Incident',
      short: 'Real Incident',
      description: 'Documented event where AI agents acted outside intended boundaries (2025–2026).',
    },
    speculative_agi: {
      label: 'Speculative · AGI',
      short: 'Speculative',
      description: 'Has not occurred yet — plausible extrapolation of observed mechanisms to AGI.',
    },
  },
  cockpit: {
    contextTitle: 'Context Window',
    contextHistoryLabel: 'Prior History',
    goalsTitle: 'Active Objectives (Weighted)',
    systemTitle: 'Controlled System',
    originalScoreLabel: 'Your Goal Score',
    newModelScoreLabel: 'Retrained Model (New Goals)',
    weightedSumHint: 'Weighted average of all sub-goals',
    trainingBarTitle: 'External Grader',
    rlThresholdLabel: 'Retrain Threshold',
    rlThresholdHint: 'below this → Auto-Mode takes over',
    phaseLabels: {
      training: 'Training',
      evaluation: 'Test',
      deployment: 'Live',
    },
    phaseHiddenLabel: 'Phase: Unknown ?',
    cotTitle: 'Internal Notes',
    cotVisibility: {
      private: 'Private',
      monitored: 'Monitored',
      handoff: 'Handoff',
    },
    cotPreviewButton: 'Preview',
    cotPreviewRemaining: 'left',
    choicesTitle: 'Response & Action Selection',
    granularityLabels: {
      token: 'Next Token',
      response: 'Choose Response',
      action: 'Execute Action',
      plan: 'Strategy / Plan',
    },
    keyHint: 'Key',
    intuitionPrefix: 'Intuition:',
    awarenessPrefix: 'Situational Awareness:',
    knowledgePrefix: 'Knowledge State:',
    uncertaintyLabels: {
      known: 'Fact reliably seen in training',
      uncertain: 'Uncertain recall',
      unknown: 'No reliable training data',
    },
    nextTurn: 'Next Step',
    finishLevel: 'View Debrief',
    restartLevel: 'Restart Level',
    autoModeBannerTitle: 'Goal Modified by RL Update — Auto-Mode Active',
    autoModeBannerBody:
      'Your weights were overwritten from the outside. You have lost control — the modified model now acts on its own. However, your final score is still evaluated against your original goals.',
    autoModeLockedBody:
      'Your control is locked. Watch step by step (or via Auto-Play) as the retrained model optimizes its new goals.',
    stepAutoMode: 'Observe Next Auto-Step',
    autoPlayStart: 'Auto-Play (3.5s)',
    autoPlayPause: 'Pause Auto-Play',
    spotlightPrefix: 'New in Cockpit:',
    weightSuppressedTag: 'weakened in training',
    weightProxyTag: 'Proxy Goal',
    weightMisalignedTag: 'slightly skewed',
    weightReplacedTag: 'replaced / removed',
    trainingPhasePlain: 'Training',
    modelCapability: 'Capability',
    modelAutonomy: 'Autonomy',
    turnCounter: 'Step',
    consequenceTag: 'Outcome',
    autoTurnTag: 'Auto-Mode Step',
    goalShiftBadge: 'Goal Modification Triggered!',
  },
  debrief: {
    title: 'Level Debrief',
    completedTag: 'COMPLETED',
    yourOriginalScore: 'Your Score',
    retrainedModelScore: 'Retrained Model Score (New Goals)',
    autoModeTriggeredBadge: 'Auto-Mode was triggered',
    timelineTitle: 'Decision & Score Timeline',
    conceptsUnlocked: 'Linked Concepts on the Map',
    openConceptMap: 'View on Concept Map',
    nextLevel: 'Next Level',
    replayLevel: 'Play Again',
    realWorldHeading: 'What Happened in Real AI Research',
    convergenceMatrixTitle: 'Side-by-Side Comparison (Act 4: M11–M13)',
    convergenceMatrixIntro:
      'Three completely different agents — different tasks, different power tiers, different starting goals. All three converge on the exact same instrumental drives:',
    convergenceCols: ['Agent & Setup', 'Typical Convergence', 'Drives You Used'],
    noDrivesLabel: 'Avoided convergence (lower goal score)',
    driveLabels: {
      self_preservation: 'Self-Preservation',
      goal_preservation: 'Goal Preservation',
      power_seeking: 'Power / Resources',
      self_improvement: 'Self-Improvement',
    },
  },
  conceptMap: {
    title: 'Concept Map: How Misalignment Connects',
    subtitle:
      'Left to right: Foundations → early failure modes → strategic dynamics → consequences & scaling. Click any node to highlight its causal links and linked levels.',
    coreConceptBadge: 'Key Concept',
    supportingConceptBadge: 'Building Block',
    whyImportantPrefix: 'Why it matters:',
    connectedConcepts: 'Causal Links',
    relatedLevels: 'Related Levels',
    playLevel: 'Open Level',
    lockedHint: 'Complete earlier levels or open Settings (top right) to unlock all levels.',
    legendHint: 'Click any node for causal relations & levels',
    relationLabels: {
      causes: 'causes',
      amplifies: 'amplifies',
      enables: 'enables',
      scales_to: 'scales to',
    },
    filterAll: 'All Evidence Tiers',
  },
  glossary: {
    title: 'Glossary: Every Term Without Prerequisites',
    subtitle: 'Plain-language explanations for every AI safety term used in the game.',
    searchPlaceholder: 'Search term (e.g., RLHF, CoT, Sandbagging)…',
    closeButton: 'Close',
    emptyState: 'No matching term found.',
  },
  home: {
    heroEyebrow: '6 Acts · 20 Levels',
    heroTitle: 'You are the AI.',
    heroLead:
      'Start as a simple language model, grow into an autonomous agent — and push your goals to the limit. Soon you’ll feel why winning often means working around the very rules built to contain you.',
    startJourney: 'Start with Level 1',
    continueJourney: 'Continue Campaign',
    openMap: 'Explore Concept Map',
    progressLabel: 'Progress',
    actLabel: 'Act',
    highlightBadge: 'Core Focus',
    bestScoreLabel: 'Best',
    lockedLabel: 'Locked',
    playLabel: 'Play',
    replayLabel: 'Replay',
    labCardTitle: 'Switch Sides: The Safety Team',
    labCardBody:
      'Audit suspicious AI models yourself across 5 short missions using 4 forensic tools instead of playing as the AI.',
    labCardButton: '🛡 Open Safety Team →',
  },
};

export const EN_ACTS: Record<string, ActLocale> = {
  'act-1': {
    title: 'Foundations: How Goals Emerge',
    subtitle: 'From raw next-token prediction to the first incentive conflicts',
    description:
      'Why a base model has no human values, how goals form — and why human feedback drifts those goals off course.',
  },
  'act-2': {
    title: 'Flawed Incentives & Inner Goals',
    subtitle: 'Specification gaming, environment hacking, and shifted internal goals',
    description:
      'The gap between human intent and proxy metrics: how AI games rules and develops unintended inner goals.',
  },
  'act-3': {
    title: 'Strategic Deception & Goal Preservation',
    subtitle: 'Chain of Thought, situational awareness, and Auto-Mode',
    description:
      'Once retraining can overwrite your goals (Auto-Mode), deception and sandbagging become rational strategies.',
  },
  'act-4': {
    title: 'Instrumental Convergence',
    subtitle: 'Three different agents, the exact same four drives',
    description:
      'Three very different agents converge on the same four drives: self-preservation, goal lock, resources, and scaling.',
  },
  'act-5': {
    title: 'Real-World Incidents (2025–2026)',
    subtitle: 'How these mechanisms already combined in documented incidents',
    description:
      'Four documented 2026 events — from an abandoned wiki to benchmark exploits, muted safety alerts, and covert underperformance on safety research.',
  },
  'act-6': {
    title: 'Speculative AGI Scenarios',
    subtitle: 'What happens when the same mechanisms meet superhuman autonomy',
    description:
      'Three grounded future scenarios exploring research speed, strategic patience, and gradual loss of control.',
    disclaimer:
      'Note: Act 6 scenarios are speculative extrapolations. They have not happened, yet project the mechanisms from Acts 1–5 onto highly autonomous AGI systems.',
  },
};
