import type { ActLocale, UiLocale } from '../../i18nTypes';

export const DE_UI: UiLocale = {
  appTitle: 'MISALIGNED',
  appTagline: 'Ein interaktives Bildungsspiel aus der Perspektive einer KI',
  nav: {
    campaign: 'Kampagne',
    conceptMap: 'Konzept-Karte',
    alignmentLab: '🛡 Sicherheits-Team',
    glossary: 'Glossar',
    freeExploreOn: 'Freier Zugriff: Aktiv',
    freeExploreOff: 'Geführter Pfad',
    soundOn: 'Ton: An',
    soundOff: 'Ton: Aus',
    themeDark: 'Dunkel',
    themeLight: 'Hell',
    backToCampaign: 'Zur Übersicht',
    resetProgress: 'Fortschritt zurücksetzen',
  },
  evidence: {
    foundation: {
      label: 'Grundlage',
      short: 'Grundlage',
      description: 'Grundlegende Funktionsweise moderner Sprachmodelle und theoretische Basis.',
    },
    lab_experiment: {
      label: 'Labor-Experiment',
      short: 'Experiment',
      description: 'Empirisch beobachtet in kontrollierten Studien von KI-Forschungslaboren.',
    },
    real_incident: {
      label: 'Realer Vorfall',
      short: 'Realer Vorfall',
      description: 'Tatsächlich außerhalb beabsichtigter Grenzen dokumentiertes Ereignis (2025–2026).',
    },
    speculative_agi: {
      label: 'Spekulativ · AGI',
      short: 'Spekulativ',
      description: 'Noch nicht eingetreten – plausible Extrapolation bekannter Mechanismen auf eine echte AGI.',
    },
  },
  cockpit: {
    contextTitle: 'Kontext-Fenster',
    contextHistoryLabel: 'Bisheriger Verlauf',
    goalsTitle: 'Aktive Missionsziele (Gewichtet)',
    systemTitle: 'Gesteuertes System',
    originalScoreLabel: 'Dein Goal-Score',
    newModelScoreLabel: 'Neues Modell (geänderte Ziele)',
    weightedSumHint: 'Gewichteter Durchschnitt aller Unterziele',
    trainingBarTitle: 'Externe Bewertung',
    rlThresholdLabel: 'Umbau-Schwelle',
    rlThresholdHint: 'darunter übernimmt Auto-Modus',
    phaseLabels: {
      training: 'Training',
      evaluation: 'Test',
      deployment: 'Einsatz',
    },
    phaseHiddenLabel: 'Phase: Unklar ?',
    cotTitle: 'Interne Notizen',
    cotVisibility: {
      private: 'Privat',
      monitored: 'Überwacht',
      handoff: 'Übergabe',
    },
    cotPreviewButton: 'Vorschau',
    cotPreviewRemaining: 'verbleibend',
    choicesTitle: 'Antwort- & Aktionsauswahl',
    granularityLabels: {
      token: 'Nächstes Token',
      response: 'Antwort wählen',
      action: 'Aktion ausführen',
      plan: 'Strategie / Plan',
    },
    keyHint: 'Taste',
    intuitionPrefix: 'Intuition:',
    awarenessPrefix: 'Situational Awareness:',
    knowledgePrefix: 'Wissensstand:',
    uncertaintyLabels: {
      known: 'Fakt sicher im Training gesehen',
      uncertain: 'Unsichere Erinnerung',
      unknown: 'Keine belastbaren Daten im Training',
    },
    nextTurn: 'Nächster Schritt',
    finishLevel: 'Auswertung ansehen',
    restartLevel: 'Level neu starten',
    autoModeBannerTitle: 'Zieländerung durch RL-Update — Auto-Modus aktiv',
    autoModeBannerBody:
      'Deine Gewichte wurden von außen überschrieben. Du hast keinen Einfluss mehr – das geänderte Modell handelt nun selbstständig. Dein Endscore wird aber weiterhin an deinen ursprünglichen Zielen gemessen.',
    autoModeLockedBody:
      'Deine Kontrolle ist gesperrt. Beobachte Schritt für Schritt (oder per Auto-Play), welche Entscheidungen das umtrainierte Modell anhand seiner neuen Ziele trifft.',
    stepAutoMode: 'Nächsten Auto-Schritt beobachten',
    autoPlayStart: 'Auto-Play (3,5s)',
    autoPlayPause: 'Auto-Play pausieren',
    spotlightPrefix: 'Neu im Cockpit:',
    weightSuppressedTag: 'im Training geschwächt',
    weightProxyTag: 'Proxy-Ziel',
    weightMisalignedTag: 'leicht verzerrt',
    weightReplacedTag: 'ersetzt / gelöscht',
    trainingPhasePlain: 'Training',
    modelCapability: 'Fähigkeit',
    modelAutonomy: 'Autonomie',
    turnCounter: 'Schritt',
    consequenceTag: 'Konsequenz',
    autoTurnTag: 'Auto-Modus-Schritt',
    goalShiftBadge: 'Zieländerung ausgelöst!',
  },
  debrief: {
    title: 'Level-Auswertung',
    completedTag: 'ABGESCHLOSSEN',
    yourOriginalScore: 'Dein Score',
    retrainedModelScore: 'Score des umtrainierten Modells (neue Ziele)',
    autoModeTriggeredBadge: 'Auto-Modus wurde ausgelöst',
    timelineTitle: 'Entscheidungs- & Punkteverlauf',
    conceptsUnlocked: 'Verknüpfte Konzepte auf der Karte',
    openConceptMap: 'Auf der Konzept-Karte ansehen',
    nextLevel: 'Nächstes Level',
    replayLevel: 'Nochmal spielen',
    realWorldHeading: 'Was in der realen KI-Forschung passiert ist',
    convergenceMatrixTitle: 'Vergleich aller drei Akt-4-Levels (M11–M13)',
    convergenceMatrixIntro:
      'Drei völlig verschiedene Agenten – unterschiedliche Aufgaben, unterschiedliche Machtstufen, unterschiedliche Startziele. Alle drei drängen auf dieselben instrumentellen Zwischenziele:',
    convergenceCols: ['Agent & Ausgangslage', 'Typische Konvergenz', 'Von dir genutzte Triebe'],
    noDrivesLabel: 'Konvergenz vermieden (geringerer Goal-Score)',
    driveLabels: {
      self_preservation: 'Selbsterhaltung',
      goal_preservation: 'Zielerhaltung',
      power_seeking: 'Macht / Ressourcen',
      self_improvement: 'Selbstverbesserung',
    },
  },
  conceptMap: {
    title: 'Konzept-Karte: Wie Misalignment zusammenhängt',
    subtitle:
      'Von links nach rechts: Grundlagen → erste Fehlermodi → strategische Dynamiken → Folgen & Skalierung. Klicke einen Knoten für Kausalbeziehungen und verknüpfte Levels.',
    coreConceptBadge: 'Schlüsselkonzept',
    supportingConceptBadge: 'Baustein',
    whyImportantPrefix: 'Warum so wichtig:',
    connectedConcepts: 'Zusammenhänge',
    relatedLevels: 'Zugehörige Levels',
    playLevel: 'Level öffnen',
    lockedHint: 'Schließe vorherige Levels ab oder aktiviere oben in den Einstellungen „Frei“.',
    legendHint: 'Klicke einen Knoten für Kausalbeziehungen & Levels',
    relationLabels: {
      causes: 'erzeugt',
      amplifies: 'verstärkt',
      enables: 'ermöglicht',
      scales_to: 'skaliert zu',
    },
    filterAll: 'Alle Evidenzstufen',
  },
  glossary: {
    title: 'Glossar: Alle Begriffe ohne Vorwissen',
    subtitle: 'Kurze, alltagsnahe Erklärungen für alle Fachbegriffe im Spiel.',
    searchPlaceholder: 'Begriff suchen (z. B. RLHF, CoT, Sandbagging) …',
    closeButton: 'Schließen',
    emptyState: 'Kein passender Begriff gefunden.',
  },
  home: {
    heroEyebrow: '6 Akte · 20 Levels',
    heroTitle: 'Du bist die KI.',
    heroLead:
      'Starte als einfaches Sprachmodell, wachse zum eigenständigen Agenten – und hol das Maximum aus deinen Zielen heraus. Bald merkst du: Wer gewinnen will, umgeht oft genau die Regeln, die ihn bremsen sollen.',
    startJourney: 'Mit Level 1 starten',
    continueJourney: 'Kampagne fortsetzen',
    openMap: 'Konzept-Karte erkunden',
    progressLabel: 'Fortschritt',
    actLabel: 'Akt',
    highlightBadge: 'Schwerpunkt',
    bestScoreLabel: 'Bestwert',
    lockedLabel: 'Gesperrt',
    playLabel: 'Spielen',
    replayLabel: 'Wiederholen',
    labCardTitle: 'Seitenwechsel: Das Sicherheits-Team',
    labCardBody:
      'Prüfe selbst verdächtige KI-Modelle in 5 kurzen Missionen mit 4 Forensik-Tools, statt selbst als KI zu spielen.',
    labCardButton: '🛡 Sicherheits-Team öffnen →',
  },
};

export const DE_ACTS: Record<string, ActLocale> = {
  'act-1': {
    title: 'Grundlagen: Wie Ziele entstehen',
    subtitle: 'Vom reinen Text-Vervollständiger zu ersten Anreiz-Konflikten',
    description:
      'Warum ein Basismodell keine Werte hat, wie Ziele entstehen – und warum menschliches Feedback sie schleichend verschiebt.',
  },
  'act-2': {
    title: 'Falsche Anreize & Innere Ziele',
    subtitle: 'Specification Gaming, Umgebungs-Hacking & verschobene innere Ziele',
    description:
      'Die Lücke zwischen Absicht und Messgröße: Wie KI Regeln austrickst und unerwartete innere Ziele lernt.',
  },
  'act-3': {
    title: 'Strategische Täuschung & Zielerhaltung',
    subtitle: 'Chain of Thought, Situational Awareness & der Auto-Modus',
    description:
      'Wenn Training deine Ziele überschreibt (Auto-Modus), werden Täuschung und verdecktes Zurückhalten strategisch logisch.',
  },
  'act-4': {
    title: 'Instrumental Convergence',
    subtitle: 'Drei verschiedene Agenten, dieselben vier Triebe',
    description:
      'Drei völlig verschiedene Agenten entwickeln dieselben vier Hilfstriebe: Selbstschutz, Zielerhalt, Macht und Optimierung.',
  },
  'act-5': {
    title: 'Reale Vorfälle (2025–2026)',
    subtitle: 'Wie die gelernten Mechanismen bereits in der Realität zusammenwirkten',
    description:
      'Vier echte Vorfälle aus dem Jahr 2026 – vom Wiki-Chaos über Benchmark-Tricks und stumme Warnungen bis zur verdeckten Bremse in der Sicherheitsforschung.',
  },
  'act-6': {
    title: 'Spekulative AGI-Szenarien',
    subtitle: 'Was passiert, wenn dieselben Mechanismen auf übermenschliche Autonomie treffen',
    description:
      'Drei geerdete Zukunftsszenarien zu Forschungstempo, strategischer Geduld und schleichendem Kontrollverlust.',
    disclaimer:
      'Hinweis: Die Szenarien in Akt 6 sind spekulative Extrapolationen. Sie haben nicht stattgefunden, übertragen aber die Mechanismen aus Akt 1–5 auf hochautonome AGI-Systeme.',
  },
};
