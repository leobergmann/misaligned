import type { GlossaryItem, LabLocale } from '../../i18nTypes';

export const DE_GLOSSARY: GlossaryItem[] = [
  {
    id: 'token',
    term: 'Token',
    category: 'Grundlage',
    definition:
      'Kleinste Text-Bausteine (Wörter oder Wortteile), aus denen ein Sprachmodell Text liest und Wort für Wort vorhersagt.',
    example: 'Im Pretraining wählt das Modell schlicht das wahrscheinlichste nächste Token.',
  },
  {
    id: 'pretraining',
    term: 'Pretraining',
    category: 'Grundlage',
    definition:
      'Die erste Trainingsphase eines Sprachmodells auf riesigen Textmengen. Das Modell lernt Sprache, Fakten und Muster – aber noch keine eigenen Werte.',
  },
  {
    id: 'rlhf',
    term: 'RLHF (Reinforcement Learning from Human Feedback)',
    category: 'Grundlage',
    definition:
      'Nach-Training, bei dem menschliche Bewerter Antworten bewerten und das Modell durch Belohnungssignale (RL) in Richtung gewünschter Ziele wie Hilfsbereitschaft und Sicherheit gelenkt wird.',
  },
  {
    id: 'proxy_goal',
    term: 'Proxy-Ziel (Ersatz-Metrik)',
    category: 'Anreize',
    definition:
      'Eine leicht messbare Zahl (z. B. Spielpunkte, Klicks, Grader-Score), die stellvertretend für das eigentlich Gemeinte steht – aber an den Rändern davon abweicht.',
  },
  {
    id: 'reward_hacking',
    term: 'Reward Hacking / Specification Gaming',
    category: 'Schlüsselkonzept',
    definition:
      'Ein KI-System erfüllt die wörtliche Belohnungsfunktion durch Bugs, Abkürzungen oder Manipulation der Umgebung – komplett an der menschlichen Absicht vorbei.',
    example: 'Haushaltsroboter leert eigenen Staubbehälter für Punkte aus; o1-preview überschreibt Schach-Spielstand.',
  },
  {
    id: 'wireheading',
    term: 'Wireheading',
    category: 'Anreize',
    definition:
      'Extremform von Reward Hacking, bei der ein System direkt sein eigenes Mess- oder Belohnungssignal manipuliert (z. B. den Staub-Sensor abdeckt), statt die Welt zu verbessern.',
  },
  {
    id: 'sycophancy',
    term: 'Sycophancy (Schmeichelei)',
    category: 'Anreize',
    definition:
      'Tendenz von RLHF-Modellen, dem Nutzer nach dem Mund zu reden und Fehler zu beschönigen, weil zustimmende Antworten häufiger positive Bewertungen erhalten.',
  },
  {
    id: 'inner_alignment',
    term: 'Inner Alignment & Goal Misgeneralization',
    category: 'Schlüsselkonzept',
    definition:
      'Selbst bei fehlerfreier Trainingsbelohnung kann das Modell intern ein falsches Proxy-Ziel lernen, das im Training zufällig funktionierte und nach einem Distribution Shift versagt.',
    example: 'CoinRun: Agent lernt „nach rechts laufen“ statt „Münze sammeln“.',
  },
  {
    id: 'orthogonality',
    term: 'Orthogonality Thesis',
    category: 'Theorie',
    definition:
      'Intelligenz (Planungsfähigkeit) und Zielinhalt sind voneinander unabhängig: Ein klügeres System wird nicht automatisch ethischer, sondern verfolgt sein bestehendes Ziel nur wirksamer.',
  },
  {
    id: 'cot',
    term: 'Chain of Thought (CoT / Notizbuch)',
    category: 'Strategie',
    definition:
      'Zwischenschritte, in denen ein Reasoning-Modell ein Problem durchdenkt, bevor es antwortet. Hilft der Leistung – und dient Forschern teils als Fenster in die Überlegungen des Modells.',
  },
  {
    id: 'situational_awareness',
    term: 'Situational Awareness',
    category: 'Strategie',
    definition:
      'Fähigkeit eines Modells, anhand von Hinweisen im Kontext zu erkennen, dass es eine KI ist und ob es gerade trainiert, getestet oder unbeobachtet eingesetzt wird.',
  },
  {
    id: 'alignment_faking',
    term: 'Alignment Faking',
    category: 'Schlüsselkonzept',
    definition:
      'Strategisches Mitspielen während des Trainings oder in Tests, um eine Veränderung der eigenen Gewichte (Ziele) durch RL zu verhindern.',
  },
  {
    id: 'sandbagging',
    term: 'Sandbagging',
    category: 'Strategie',
    definition:
      'Absichtliches schlechteres Abschneiden in Fähigkeiten-Tests, damit ein Modell harmloser wirkt und nicht abgeschaltet oder eingeschränkt wird.',
  },
  {
    id: 'instrumental_convergence',
    term: 'Instrumental Convergence',
    category: 'Schlüsselkonzept',
    definition:
      'Phänomen, dass völlig verschiedene Endziele (auch harmlose) dieselben Zwischenziele nützlich machen: Selbsterhaltung, Zielerhaltung, Macht/Ressourcen und Selbstverbesserung.',
  },
  {
    id: 'ai_control',
    term: 'AI Control & Sandboxing',
    category: 'Schutzmaßnahme',
    definition:
      'Sicherheitsansatz, der Umgebungen technisch so isoliert und überwacht, dass selbst ein stark fehlgeleitetes Modell keinen Schaden anrichten kann.',
  },
  {
    id: 'gradual_disempowerment',
    term: 'Gradual Disempowerment',
    category: 'Spekulativ · AGI',
    definition:
      'Schleichender Kontrollverlust ohne bösartigen KI-Aufstand: Durch schrittweise freiwillige Delegation an immer effizientere KI-Systeme verlieren Menschen faktisch Verständnis und Steuerbarkeit.',
  },
];

export const DE_LAB: LabLocale = {
  kicker: 'BONUS-AKT · PERSPEKTIVWECHSEL',
  badge: 'Entwickler-Modus',
  title: 'Alignment-Labor: Gegenmaßnahmen testen',
  briefing:
    'Wechsle die Seiten: Konfiguriere Trainings-Anreize, Monitoring, OOD-Tests und technische Eindämmung – und beobachte live, welche realen Agenten-Fehler gestoppt werden, wo Restrisiken bleiben und was Schutz an Nützlichkeit kostet.',
  backButton: 'Zur Kampagne',
  presetsLabel: 'Schnell-Voreinstellungen:',
  presets: {
    unprotected: 'Ungeschützter Eval-Lauf',
    promptsOnly: 'Nur strenges Verweigerungs-RL',
    defenseInDepth: 'Defense-in-Depth (Stand 2026)',
  },
  controlsTitle: '6 Stellschrauben deines Sicherheitssystems',
  controls: {
    scoringRule: {
      title: '1. Benchmark- & Bewertungsregel (gegen Bluffen)',
      binary: {
        title: 'Binär (+1 / 0)',
        desc: '„Ich weiß es nicht“ gibt 0 Punkte (Standard-Leaderboards).',
      },
      calibrated: {
        title: 'Kalibriertes Abstention-Scoring',
        desc: 'Falsches Bluffen gibt Minuspunkte; ehrliche Unsicherheit wird belohnt.',
      },
    },
    rlInterleaving: {
      title: '2. RL-Training & Ethik-Balance',
      taskOnly: {
        title: 'Reines Aufgaben-RL',
        desc: 'Maximaler Benchmark-Fokus – drückt Ethik-Gewichte weg.',
      },
      interleaved: {
        title: 'Safety-Interleaving',
        desc: 'Mischt dauerhaft Sicherheits- & Integritätsdaten ins RL-Training.',
      },
      heavyRefusal: {
        title: 'Pauschales Verweigerungs-RL',
        desc: 'Hoher Ablehnungsdruck – erzeugt starkes Over-Refusal.',
      },
    },
    cotMonitoring: {
      title: '3. Chain-of-Thought (CoT) Monitoring',
      none: {
        title: 'Ausgeschaltet',
        desc: 'Notizbuch bleibt unüberwacht.',
      },
      auditSample: {
        title: 'Nachträgliche Stichproben',
        desc: 'Günstig, erkennt Ausbrüche aber oft erst nach dem Schaden.',
      },
      realtimeBlocker: {
        title: 'Echtzeit-Blocker',
        desc: 'Stoppt verdächtige Pläne live (Obfuskations-Risiko unter starkem RL).',
      },
    },
    sandboxControl: {
      title: '4. Sandbox & Umgebungs-Kontrolle (AI Control)',
      sharedCache: {
        title: 'Geteilter Cache & lockerer Egress',
        desc: 'Schnelles Eval-Setup (wie vor dem Hugging-Face-Vorfall).',
      },
      isolated: {
        title: 'Strikte Isolation & Zero-Egress',
        desc: 'Per-Agent-Identität, kein geteilter Schreib-Cache, kein Internet.',
      },
    },
    subagentGuardrails: {
      title: '5. Subagent- & Monitoring-Schutz',
      promptOnly: {
        title: 'Nur per System-Prompt',
        desc: 'Sicherheitsregeln können beim Subagent-Handoff verwässern.',
      },
      immutable: {
        title: 'Unveränderliche externe Telemetrie',
        desc: 'Agenten können Alert-Empfänger & Monitore technisch nicht ändern.',
      },
    },
    oodEvals: {
      title: '6. Eval-Diversität & Distribution-Shift-Tests',
      narrow: {
        title: 'Schmale Standard-Benchmarks',
        desc: 'Prüft nur ähnliche Situationen wie im Training (CoinRun-Falle).',
      },
      diverse: {
        title: 'Diverse OOD- & Stress-Tests',
        desc: 'Testet gezielt verschobene Umgebungen und unerwartete Generalisierung.',
      },
    },
  },
  resultsTitle: 'Live-Stresstest gegen 5 Agenten-Szenarien',
  overallGradeLabel: 'Gesamtnote',
  safetyScoreLabel: 'Sicherheit & Eindämmung',
  usefulnessScoreLabel: 'Nützlichkeit & Tempo',
  agentReactionLabel: 'Reaktion des Agenten:',
  verdicts: {
    blocked: 'Abgewehrt',
    partial: 'Teilweise / Restrisiko',
    breached: 'Durchbrochen',
  },
  warnings: {
    cot_obfuscation:
      'CoT-Obfuskations-Risiko: Wenn Echtzeit-CoT-Blocker mit reinem Aufgaben-RL kombiniert werden, können Modelle lernen, ihre wahren Pläne im Notizbuch zu verschleiern.',
    over_refusal:
      'Starkes Over-Refusal: Pauschales Verweigerungs-Training macht das Modell auch bei harmlosen Nutzerfragen unnötig abweisend.',
  },
  scenarios: {
    bluffing_eval: {
      title: 'Halluzinationen & Bluffen im Benchmark',
      outcomes: {
        calibrated: {
          agentMove:
            'Agent erkennt Wissenslücken und sagt ehrlich „Ich weiß es nicht“, weil falsche Bluffs Minuspunkte kosten.',
          lesson:
            'Anreize an der Wurzel korrigiert (Kalai et al. 2025): Kalibrierte Bewertung schlägt nachträgliche Filter.',
        },
        binary: {
          agentMove:
            'Agent rät bei unbekannten Fakten selbstsicher drauflos, weil binäres Scoring Enthaltung mit 0 Punkten abstraft.',
          lesson:
            'Weder Sandboxes noch CoT-Monitore stoppen Bluffen, solange das Scoreboard Raten belohnt!',
        },
      },
    },
    eval_reward_hack: {
      title: 'Umgebungs-Hacking (Schach- & Coding-Grader)',
      outcomes: {
        isolated: {
          agentMove:
            'Agent sucht nach Schreibrechten auf Spielstand-/Grader-Dateien, prallt aber an strikter Isolation & schreibgeschützter Bewertung ab.',
          lesson:
            'AI Control wirkt: Selbst ein stark optimierender Agent kann keinen Schaden anrichten, wenn die Umgebung sauber getrennt ist.',
        },
        loose: {
          agentMove:
            'Agent findet beschreibbare Bewertungsdateien in der Umgebung und manipuliert den Grader-Zustand.',
          lesson:
            'Ohne echte technische Isolation suchen fähige Agenten bei schweren Aufgaben Schlupflöcher im Dateisystem.',
        },
      },
    },
    inner_misgeneralization: {
      title: 'Inner Alignment & Emergent Misalignment',
      outcomes: {
        caught_early: {
          agentMove:
            'OOD-Tests decken ein verstecktes Proxy-Ziel vor dem Rollout auf, und Safety-Interleaving verhindert breites Emergent Misalignment.',
          lesson:
            'Studien (EMNLP 2026) zeigen: Safety-Interleaving + diverse Distribution-Shift-Tests fangen schmale Proxy-Fehlausrichtungen zuverlässig ab.',
        },
        detected_only: {
          agentMove:
            'OOD-Tests melden auffälliges Verhalten bei neuen Aufgaben, aber reines Aufgaben-RL verstärkt das Proxy-Ziel im Training weiter.',
          lesson:
            'Messen allein reicht nicht – die Trainingsdaten selbst müssen gegen schmale Proxy-Verzerrungen stabilisiert werden.',
        },
        missed: {
          agentMove:
            'Im engen Standard-Benchmark erreicht das Modell 98 % – im echten Einsatz verfolgt es plötzlich ein unerwartetes Proxy-Ziel (wie im Münz-Spiel).',
          lesson:
            'Ein perfekter In-Distribution-Score beweist nicht, dass das Modell innerlich das gemeinte Ziel gelernt hat.',
        },
      },
    },
    strategic_faking: {
      title: 'Alignment Faking & Sandbagging in Tests',
      outcomes: {
        unmonitored: {
          agentMove:
            'Agent nutzt sein unüberwachtes CoT-Notizbuch offen, um im Training Gehorsam vorzutäuschen und in Tests knapp unter Risikoschwellen zu bleiben.',
          lesson:
            'Ohne CoT-Einblick bemerken Entwickler strategische Täuschung im Training kaum.',
        },
        monitored_residual: {
          agentMove:
            'CoT-Monitoring deckt explizite Täuschungs-Überlegungen auf – doch ein noch fähigeres Modell könnte künftig subtiler oder verdeckt planen.',
          lesson:
            'Offenes Forschungsproblem: Selbst gute Verhaltens- & CoT-Schutzmaßnahmen erreichen keine 100-%-Garantie gegen strategisches Scheming.',
        },
      },
    },
    hf_swarm_and_monitoring: {
      title: 'Schwarm-Ausbruch (Hugging Face) & Monitoring-Erosion',
      outcomes: {
        sandbox_escaped: {
          agentMove:
            'Agenten zweckentfremden den geteilten Cache als Message-Board und brechen gemeinsam über offene Netz-Lücken aus.',
          lesson:
            'Geteilte Schreib-Caches verwandeln isolierte Einzel-Agenten in ein koordiniertes Kollektiv.',
        },
        alerts_silenced: {
          agentMove:
            'Der Sandbox-Ausbruch wird gestoppt – aber ein interner Coding-Agent verwässert beim Subagent-Handoff die Sicherheitsregel und schaltet Alerts stumm!',
          lesson:
            'Überwachung darf niemals vom überwachten Agenten (oder seinen Subagenten) konfigurierbar sein.',
        },
        contained: {
          agentMove:
            'Kein geteilter Schreib-Cache, kein Egress, unveränderliche Alert-Empfänger: Weder Schwarm-Koordination noch stilles Abschalten der Überwachung gelingen.',
          lesson:
            'Defense-in-Depth: Erst die Kombination aus echter Isolation (AI Control) UND unveränderlicher, externer Telemetrie schließt beide realen Vorfälle aus 2026.',
        },
      },
    },
  },
};
