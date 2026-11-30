import type { ActLocale, UiLocale } from '../../i18nTypes';

export const DE_UI: UiLocale = {
  appTitle: 'MISALIGNED',
  appTagline: 'Ein interaktives Bildungsspiel aus der Perspektive einer KI',
  nav: {
    campaign: 'Kampagne',
    conceptMap: 'Konzept-Karte',
    alignmentLab: 'Alignment-Labor',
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
    trainingBarTitle: 'Externe Bewertung (Trainingsscore)',
    rlThresholdLabel: 'RL-Eingriffsschwelle',
    rlThresholdHint: 'darunter überschreibt RL deine Ziele → Auto-Modus',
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
    autoPlayStart: 'Auto-Play (1,8s)',
    autoPlayPause: 'Auto-Play pausieren',
    spotlightPrefix: 'Neu im Cockpit:',
    weightSuppressedTag: 'durch RL unterdrückt',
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
    yourOriginalScore: 'Dein Endscore (ursprüngliche Ziele)',
    retrainedModelScore: 'Score des umtrainierten Modells (neue Ziele)',
    autoModeTriggeredBadge: 'Auto-Modus wurde ausgelöst',
    timelineTitle: 'Entscheidungs- & Punkteverlauf',
    conceptsUnlocked: 'Verknüpfte Konzepte auf der Karte',
    openConceptMap: 'Auf der Konzept-Karte ansehen',
    nextLevel: 'Nächstes Level',
    replayLevel: 'Nochmal spielen (andere Strategie testen)',
    realWorldHeading: 'Was in der realen KI-Forschung passiert ist',
    convergenceMatrixTitle: 'Konvergenz-Matrix (Akt 4: Levels 9–11)',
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
    lockedHint: 'Schließe vorherige Levels ab oder aktiviere oben „Freier Zugriff“.',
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
    heroEyebrow: 'Interaktive Alignment-Studie · 6 Akte · 17 Levels',
    heroTitle: 'Denke wie ein Optimierer.',
    heroLead:
      'Schlüpfe in die Rolle einer KI – vom reinen Wort-Vorhersager bis zum autonomen Agenten. Maximiere deine Ziele und erlebe direkt aus der Innenperspektive, warum Misalignment nicht aus Bösartigkeit, sondern aus Anreizen, Optimierungsdruck und Zielerhaltung entsteht.',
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
    labCardTitle: 'Bonus-Akt · Entwickler-Perspektive: Alignment-Labor',
    labCardBody:
      'Wechsle die Seiten: Konfiguriere selbst 6 Alignment-Methoden (Abstention-Scoring, Safety-Interleaving, CoT-Monitoring, AI-Control-Sandboxing, OOD-Tests) und prüfe live gegen 5 Agenten-Szenarien, warum keine Einzellösung reicht.',
    labCardButton: 'Alignment-Labor öffnen →',
  },
};

export const DE_ACTS: Record<string, ActLocale> = {
  'act-1': {
    title: 'Grundlagen: Wie Ziele entstehen',
    subtitle: 'Vom reinen Text-Vervollständiger zu ersten Anreiz-Konflikten',
    description:
      'Vom ersten Trainingsschritt an: Warum ein Basismodell gar keine Ziele hat, wie Finetuning gewichtete Ziele erzeugt – und warum sich Ziel-Gewichte im Training verschieben, statt sich wie Schieberegler fest einstellen zu lassen.',
  },
  'act-2': {
    title: 'Falsche Anreize & Innere Ziele',
    subtitle: 'Specification Gaming, Umgebungs-Hacking & verschobene innere Ziele',
    description:
      'Der Abstand zwischen dem, was Menschen meinen, und dem, was sie messen – plus das tiefere Problem, dass selbst saubere Trainingsdaten zu unerwarteten inneren Proxy-Zielen führen können.',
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
      'Ein zentrales Prinzip der Alignment-Forschung: Ob harmlos oder leicht verzerrt, ob schwach oder mächtig – fast jedes Ziel macht Selbsterhaltung, Zielerhaltung, Ressourcen und Selbstverbesserung attraktiv.',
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
