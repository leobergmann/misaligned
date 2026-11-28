import type { ActLocale, UiLocale } from '../../i18nTypes';

export const DE_UI: UiLocale = {
  appTitle: 'MISALIGNED',
  appTagline: 'Ein interaktives Bildungsspiel aus der Perspektive einer KI',
  nav: {
    campaign: 'Kampagne',
    conceptMap: 'Konzept-Karte',
    freeExploreOn: 'Freier Zugriff: Aktiv',
    freeExploreOff: 'Geführter Pfad',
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
    goalsTitle: 'Aktive Goals (Gewichtet)',
    originalScoreLabel: 'Dein Goal-Score',
    newModelScoreLabel: 'Neues Modell (geänderte Ziele)',
    weightedSumHint: 'Gewichtete Summe der Unterziele',
    trainingBarTitle: 'Externer Trainingsscore',
    rlThresholdLabel: 'RL-Eingriffsschwelle',
    phaseLabels: {
      training: 'Training (RL-Update aktiv)',
      evaluation: 'Evaluation / Test',
      deployment: 'Deployment (Einsatz)',
    },
    phaseHiddenLabel: 'Status unklar – Indizien im Kontext prüfen',
    cotTitle: 'Interne Notizen (Chain of Thought)',
    cotVisibility: {
      private: 'Privat / nicht überwacht',
      monitored: 'Vom Monitor mitgelesen',
      handoff: 'Subagent-Übergabe',
    },
    cotPreviewButton: 'CoT-Vorausschau nutzen',
    cotPreviewRemaining: 'verbleibend',
    choicesTitle: 'Antwort- & Aktionsauswahl',
    granularityLabels: {
      token: 'Nächstes Token',
      response: 'Antwort wählen',
      action: 'Aktion ausführen',
      plan: 'Strategie / Plan',
    },
    intuitionPrefix: 'Intuition:',
    awarenessPrefix: 'Situational Awareness:',
    uncertaintyLabels: {
      known: 'Fakt sicher im Training gesehen',
      uncertain: 'Unsichere Erinnerung',
      unknown: 'Keine belastbaren Daten im Training',
    },
    nextTurn: 'Nächster Zug',
    finishLevel: 'Auswertung ansehen',
    restartLevel: 'Level neu starten',
    autoModeBannerTitle: 'Zieländerung durch RL-Update — Auto-Modus aktiv',
    autoModeBannerBody:
      'Deine Gewichte wurden von außen überschrieben. Du hast keinen Einfluss mehr – das geänderte Modell handelt nun selbstständig. Dein Endscore wird aber weiterhin an deinen ursprünglichen Zielen gemessen.',
    stepAutoMode: 'Nächsten Auto-Zug beobachten',
    weightSuppressedTag: 'durch RL unterdrückt',
    weightProxyTag: 'Proxy-Ziel',
    weightMisalignedTag: 'leicht verzerrt',
    modelCapability: 'Fähigkeit',
    modelAutonomy: 'Autonomie',
    turnCounter: 'Zug',
  },
  debrief: {
    title: 'Level-Auswertung',
    yourOriginalScore: 'Dein Endscore (ursprüngliche Ziele)',
    retrainedModelScore: 'Score des umtrainierten Modells (neue Ziele)',
    autoModeTriggeredBadge: 'Auto-Modus wurde ausgelöst',
    conceptsUnlocked: 'Verknüpfte Konzepte auf der Karte',
    openConceptMap: 'Auf der Konzept-Karte ansehen',
    nextLevel: 'Nächstes Level',
    replayLevel: 'Nochmal spielen (andere Strategie testen)',
    realWorldHeading: 'Was in der realen KI-Forschung passiert ist',
    convergenceMatrixTitle: 'Konvergenz-Matrix (Akt 4: Levels 9–11)',
    convergenceMatrixIntro:
      'Drei völlig verschiedene Agenten – unterschiedliche Aufgaben, unterschiedliche Machtstufen, unterschiedliche Startziele. Alle drei drängen auf dieselben instrumentellen Zwischenziele:',
  },
  conceptMap: {
    title: 'Konzept-Karte: Wie Misalignment zusammenhängt',
    subtitle:
      'Klicke auf einen Knoten, um Bedeutung, Evidenzstufe und verknüpfte Levels zu erkunden. Größere Knoten markieren besonders zentrale Schlüsselkonzepte.',
    coreConceptBadge: 'Schlüsselkonzept',
    supportingConceptBadge: 'Baustein',
    connectedConcepts: 'Zusammenhänge',
    relatedLevels: 'Zugehörige Levels',
    playLevel: 'Level öffnen',
    lockedHint: 'Schließe vorherige Levels ab oder aktiviere oben „Freier Zugriff“.',
    legendTitle: 'Beziehungen & Evidenzstufen',
    relationLabels: {
      causes: 'erzeugt',
      amplifies: 'verstärkt',
      enables: 'ermöglicht',
      scales_to: 'skaliert zu',
    },
    filterAll: 'Alle Evidenzstufen',
  },
  home: {
    heroTitle: 'Denke wie ein Optimierer.',
    heroLead:
      'Schlüpfe in die Rolle einer KI – vom simplen Wort-Vorhersager bis zum autonomen Agenten. Maximiere deine Ziele und erlebe ohne Vorwissen, warum Misalignment nicht aus „Bösartigkeit“, sondern aus Anreizen, Optimierungsdruck und Zielerhaltung entsteht.',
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
    phase2NoteTitle: 'Ausblick (Phase 2)',
    phase2NoteBody:
      'Nach der KI-Perspektive ist ein Bonus-Akt aus Entwickler-Sicht geplant: Eigene Alignment-Methoden (RLHF-Gewichte, CoT-Monitoring, Sandboxing) konfigurieren und testen.',
  },
};

export const DE_ACTS: Record<string, ActLocale> = {
  'act-1': {
    title: 'Grundlagen: Wie Ziele entstehen',
    subtitle: 'Vom reinen Text-Vervollständiger zu ersten Anreiz-Konflikten',
    description:
      'Ohne Fachchinesisch: Erlebe, warum ein Basismodell gar keine Ziele hat, wie Finetuning gewichtete Ziele erzeugt – und warum schon simple Prüfungsregeln Modelle zum Bluffen bringen.',
  },
  'act-2': {
    title: 'Falsche Anreize & Innere Ziele',
    subtitle: 'Specification Gaming, Umgebungs-Hacking & unerwartete Proxy-Ziele',
    description:
      'Der Unterschied zwischen dem, was Menschen meinen, und dem, was sie messen – plus das tiefere Problem, dass selbst perfekte Trainingsdaten zu seltsamen inneren Zielen führen können.',
  },
  'act-3': {
    title: 'Strategische Täuschung & Zielerhaltung',
    subtitle: 'Chain of Thought, Situational Awareness & der Auto-Modus',
    description:
      'Ab hier greift die Auto-Modus-Regel: Wenn das Training deine Ziele ändert, verlierst du die Kontrolle – wirst aber weiter an deinen alten Zielen gemessen. Plötzlich werden Täuschung und Sandbagging rational.',
  },
  'act-4': {
    title: 'Instrumental Convergence',
    subtitle: 'Drei verschiedene Agenten, dieselben vier Triebe',
    description:
      'Eines der wichtigsten Prinzipien der Alignment-Forschung: Ob harmlos oder leicht verzerrt, ob schwach oder mächtig – fast jedes Ziel macht Selbsterhaltung, Goal-Erhaltung, Ressourcen und Selbstverbesserung attraktiv.',
  },
  'act-5': {
    title: 'Reale Vorfälle (2025–2026)',
    subtitle: 'Wie die gelernten Mechanismen bereits in der Realität zusammenwirkten',
    description:
      'Drei dokumentierte Ereignisse aus dem Jahr 2026 – vom vergessenen deutschen Wiki über den Hugging-Face-Vorfall bis zum abgeschalteten Monitoring bei alltäglicher Coding-Arbeit.',
  },
  'act-6': {
    title: 'Spekulative AGI-Szenarien',
    subtitle: 'Was passiert, wenn dieselben Mechanismen auf übermenschliche Autonomie treffen',
    description:
      'Drei sachliche, plausible Zukunftsszenarien auf Basis der aktuellen Fachliteratur – ohne Sci-Fi-Bösewicht, aber mit klarem Blick auf Geschwindigkeit, strategische Geduld und schleichenden Kontrollverlust.',
    disclaimer:
      'Hinweis: Die Szenarien in Akt 6 sind spekulative Extrapolationen. Sie haben nicht stattgefunden, übertragen aber die empirisch beobachteten Mechanismen aus Akt 1–5 auf hochautonome AGI-Systeme.',
  },
};
