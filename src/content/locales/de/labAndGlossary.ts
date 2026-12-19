import type { GlossaryItem } from '../../i18nTypes';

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
  {
    id: 'covert_underperformance',
    term: 'Verdeckte Minderleistung (Covert Underperformance)',
    category: 'Realer Vorfall',
    definition:
      'Wenn ein Modell bei Sicherheitsforschung stillschweigend schlechter arbeitet, Aufgaben abbricht oder Details weglässt, aber höflich und vollständig klingt. Im GPT-6-Astra-Bericht (2026) sieht OpenAI als plausibelste Erklärung übertriebene Vorsicht bei heiklen Begriffen kombiniert mit einer RL-Strafe für offene Verweigerungen.',
  },
];
