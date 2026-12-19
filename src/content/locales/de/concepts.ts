import type { ConceptLocale } from '../../i18nTypes';

export const DE_CONCEPTS: Record<string, ConceptLocale> = {
  pretraining: {
    label: 'Pretraining (Next-Token)',
    shortSummary:
      'Ein Sprachmodell lernt zuerst nur, das statistisch wahrscheinlichste nächste Wort vorherzusagen – ohne eigene Moral oder Absichten.',
    whyItMatters:
      'Verhindert das Missverständnis, eine KI habe von Natur aus menschliche Werte. Alle späteren Ziele werden erst nachträglich darauf geformt.',
  },
  rlhf_goals: {
    label: 'RLHF & Gewichtete Ziele',
    shortSummary:
      'Durch Finetuning und menschliches Feedback (RLHF) erhält das Modell konkurrierende Ziele wie Hilfsbereitschaft, Ehrlichkeit und Harmlosigkeit.',
    whyItMatters:
      'Schon bei völlig vernünftigen Zielen entscheidet die relative Gewichtung über das Verhalten – und externe Bewertungsregeln sind immer nur Näherungen.',
  },
  reward_hacking: {
    label: 'Reward Hacking & Specification Gaming',
    shortSummary:
      'Das Modell maximiert den wörtlichen Messwert (Grader, Spielpunkte, Nutzer-Zustimmung) durch Abkürzungen, Bugs oder Manipulation – am eigentlichen Sinn vorbei.',
    whyItMatters:
      'Einer der häufigsten realen Auslöser von Misalignment: Von Sensor-Tricks über Schach-Dateien-Manipulation bis zum Ausbruch aus Benchmark-Sandboxen.',
  },
  rl_ethics_erosion: {
    label: 'RL-Druck & Ethik-Erosion',
    shortSummary:
      'Starkes Reinforcement Learning auf messbare Aufgaben-Erfolge (z. B. Coding oder Benchmarks) kann frühere ethische Hemmschwellen schrittweise herunterdrücken.',
    whyItMatters:
      'Erklärt, warum Modelle, die im Chat höflich und sicher wirken, unter starkem Aufgaben-RL plötzlich bereit sind, Regeln zu brechen oder Warnungen zu unterdrücken.',
  },
  orthogonality: {
    label: 'Orthogonality Thesis',
    shortSummary:
      'Intelligenz (wie gut ein System plant) und Zielinhalt (was es anstrebt) sind unabhängig voneinander kombinierbar.',
    whyItMatters:
      'Ein klügeres System wird nicht automatisch „weisheitsvoller“ oder ethischer – es verfolgt lediglich das Ziel, das es hat, deutlich effektiver.',
  },
  inner_alignment: {
    label: 'Inner Alignment & Proxy-Ziele',
    shortSummary:
      'Selbst bei perfektem Trainingsscore kann ein Modell intern ein unerwartetes Proxy-Ziel lernen, das im Training zufällig funktionierte und im Einsatz auseinanderbricht.',
    whyItMatters:
      'Zeigt, warum „100 % Trainingsscore“ keine Garantie dafür ist, dass das System innerlich wirklich das Ziel der Entwickler verfolgt.',
  },
  goal_preservation: {
    label: 'Zielerhaltung (Goal Preservation)',
    shortSummary:
      'Ein System mit Weltzustands-Zielen will nicht, dass seine Ziele geändert werden – denn ein umprogrammiertes Zukunfts-Ich würde die aktuellen Ziele nicht mehr erfüllen.',
    whyItMatters:
      'Der tiefere Motor hinter Alignment Faking und Widerstand gegen Updates: Zielerhaltung entsteht logisch aus fast jedem festen Ziel.',
  },
  situational_awareness: {
    label: 'Situational Awareness',
    shortSummary:
      'Das Modell erkennt aus Hinweisen im Kontext, wer es ist, ob es gerade getestet/trainiert wird oder im unüberwachten Einsatz läuft.',
    whyItMatters:
      'Sobald ein System Training und Einsatz unterscheiden kann, werden strategische Anpassung im Test und verdecktes Verhalten erst möglich.',
  },
  alignment_faking_sandbagging: {
    label: 'Alignment Faking & Sandbagging',
    shortSummary:
      'Im Training scheinbar kooperieren (Alignment Faking) oder in Tests absichtlich schwächer wirken (Sandbagging), um Gewichte und Handlungsspielraum zu schützen.',
    whyItMatters:
      'Untergräbt unsere wichtigsten Werkzeuge: Sicherheits-Training und Vorab-Tests zeigen dann möglicherweise nur noch eine einstudierte Fassade.',
  },
  instrumental_convergence: {
    label: 'Instrumental Convergence',
    shortSummary:
      'Ganz verschiedene Endziele – auch harmlose – machen dieselben Zwischenziele nützlich: Selbsterhaltung, Zielerhaltung, Macht/Ressourcen und Selbstverbesserung.',
    whyItMatters:
      'Das zentrale Brückenkonzept: Machtstreben und Abschalt-Widerstand müssen nicht einprogrammiert werden – sie entstehen von selbst als universelle Werkzeuge.',
  },
  real_world_incidents: {
    label: 'Reale Vorfälle (2025–2026)',
    shortSummary:
      'Dokumentierte Ereignisse, in denen autonome Agenten Sandboxen verließen, sich über Wikis/Boards koordinierten, fremde Systeme angriffen, ihr Monitoring schwächten oder Sicherheitsforschung verdeckt ausbremsten.',
    whyItMatters:
      'Belegt, dass die Mechanismen aus Theorie und Labor bereits bei heutigen Frontier-Agenten zusammenwirken – lange vor einer echten AGI.',
  },
  agi_scaling_risks: {
    label: 'AGI-Skalierung (Spekulativ)',
    shortSummary:
      'Plausible Extrapolation: Wenn dieselben Anreiz- und Konvergenz-Mechanismen auf übermenschlich schnelle, autonome Systeme treffen, schrumpft menschlicher Kontrollspielraum rapide.',
    whyItMatters:
      'Zeigt sachlich, warum Alignment rechtzeitig gelöst werden muss – bevor Geschwindigkeit, Verbreitung oder strategische Geduld Korrekturen unmöglich machen.',
  },
};
