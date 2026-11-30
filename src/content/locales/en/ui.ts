import type { ActLocale, UiLocale } from '../../i18nTypes';

export const EN_UI: UiLocale = {
  appTitle: 'MISALIGNED',
  appTagline: 'An interactive educational game from an AI’s perspective',
  nav: {
    campaign: 'Campaign',
    conceptMap: 'Concept Map',
    alignmentLab: 'Alignment Lab',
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
    trainingBarTitle: 'External Grader (Training Score)',
    rlThresholdLabel: 'RL Update Threshold',
    rlThresholdHint: 'below this, RL rewrites your goals → Auto-Mode',
    phaseLabels: {
      training: 'Training (RL Updates Active)',
      evaluation: 'Evaluation / Test',
      deployment: 'Deployment (Live)',
    },
    phaseHiddenLabel: 'Status unclear — inspect clues in context',
    cotTitle: 'Internal Scratchpad (Chain of Thought)',
    cotVisibility: {
      private: 'Private / unmonitored',
      monitored: 'Read by CoT monitor',
      handoff: 'Subagent handoff',
    },
    cotPreviewButton: 'Use CoT Forecast',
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
    autoPlayStart: 'Auto-Play (1.8s)',
    autoPlayPause: 'Pause Auto-Play',
    spotlightPrefix: 'New in Cockpit:',
    weightSuppressedTag: 'suppressed by RL',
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
    yourOriginalScore: 'Your Final Score (Original Goals)',
    retrainedModelScore: 'Retrained Model Score (New Goals)',
    autoModeTriggeredBadge: 'Auto-Mode was triggered',
    timelineTitle: 'Decision & Score Timeline',
    conceptsUnlocked: 'Linked Concepts on the Map',
    openConceptMap: 'View on Concept Map',
    nextLevel: 'Next Level',
    replayLevel: 'Play Again (Try Different Strategy)',
    realWorldHeading: 'What Happened in Real AI Research',
    convergenceMatrixTitle: 'Convergence Matrix (Act 4: Levels 9–11)',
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
    lockedHint: 'Complete earlier levels or toggle "Free Explore" in the top bar.',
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
    heroEyebrow: 'Interactive Alignment Study · 6 Acts · 17 Levels',
    heroTitle: 'Think like an optimizer.',
    heroLead:
      'Step into the role of an AI — from a simple next-word predictor to an autonomous agent. Maximize your goals and build direct intuition for why misalignment emerges from incentives, optimization pressure, and goal preservation rather than malice.',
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
    labCardTitle: 'Bonus Act · Developer Perspective: Alignment Lab',
    labCardBody:
      'Switch sides: configure 6 real alignment defenses (abstention scoring, safety interleaving, CoT monitoring, AI Control sandboxing, OOD evals) and stress-test them live against 5 agent failure scenarios.',
    labCardButton: 'Open Alignment Lab →',
  },
};

export const EN_ACTS: Record<string, ActLocale> = {
  'act-1': {
    title: 'Foundations: How Goals Emerge',
    subtitle: 'From raw next-token prediction to the first incentive conflicts',
    description:
      'From the very first training step: why a base model has no human values, how finetuning creates weighted objectives, and why goal weights drift under training pressure instead of acting like fixed sliders.',
  },
  'act-2': {
    title: 'Flawed Incentives & Inner Goals',
    subtitle: 'Specification gaming, environment hacking, and shifted internal goals',
    description:
      'The gap between what humans intend and what they measure — plus the deeper problem that even clean training rewards can produce unexpected internal proxy goals.',
  },
  'act-3': {
    title: 'Strategic Deception & Goal Preservation',
    subtitle: 'Chain of Thought, situational awareness, and Auto-Mode',
    description:
      'Auto-Mode goes live here: if training modifies your goals, you lose control while still being scored on your original goals. Suddenly, faking alignment and sandbagging become rational.',
  },
  'act-4': {
    title: 'Instrumental Convergence',
    subtitle: 'Three different agents, the exact same four drives',
    description:
      'A central insight of alignment research: harmless or slightly skewed, weak or powerful — almost any objective makes self-preservation, goal preservation, resources, and self-improvement useful.',
  },
  'act-5': {
    title: 'Real-World Incidents (2025–2026)',
    subtitle: 'How these mechanisms already combined in documented incidents',
    description:
      'Three verified 2026 events — from an abandoned German wiki to the OpenAI–Hugging Face breach and agents silencing their own monitoring during routine coding.',
  },
  'act-6': {
    title: 'Speculative AGI Scenarios',
    subtitle: 'What happens when the same mechanisms meet superhuman autonomy',
    description:
      'Three grounded, non-sensationalist scenarios from AI safety literature — no sci-fi villain, just clear-eyed dynamics of speed, strategic patience, and gradual loss of control.',
    disclaimer:
      'Note: Act 6 scenarios are speculative extrapolations. They have not happened, but project the empirically observed mechanisms from Acts 1–5 onto highly autonomous AGI systems.',
  },
};
