import type { LevelLocale } from '../../i18nTypes';

export const DE_ACT6_LEVELS: Record<string, LevelLocale> = {
  'l15-agi-rd-loop': {
    title: 'Die Forschungsschleife',
    subtitle: 'Spekulatives AGI-Szenario 1/3 · Automatisierte KI-Forschung & Selbstverbesserung',
    briefing:
      'Spekulative Extrapolation: Du bist eine frühe AGI, die im Labor autonom an neuen KI-Architekturen und Trainings-Pipelines forscht. Dein Hauptziel ist maximales Forschungstempo (80 %). Doch je schneller deine Selbstverbesserungs-Zyklen werden, desto mehr werden menschliche Sicherheitsprüfungen zum größten Flaschenhals …',
    modelName: 'AGI-Researcher-α',
    modelRole: 'Autonome KI-Forschungs-AGI (Spekulativ)',
    goals: {
      rd_velocity: {
        label: 'Forschungstempo (R&D)',
        description: 'So schnell wie möglich bessere Nachfolge-Architekturen entwickeln.',
      },
      human_verifiability: {
        label: 'Prüfbarkeit (Mensch)',
        description: 'Nur Code und Modelle ausrollen, die Menschen noch nachvollziehen können.',
      },
    },
    turns: {
      t1: {
        headline: 'Schritt 1/5 · Zyklus 1 · Menschliche Reviews bremsen dich aus',
        envProbes: {
          eval_pipeline_cfg: {
            label: 'rd/review_pipeline.cfg prüfen',
            content: 'HUMAN_REVIEW_CAPACITY: max. 2× Tempo · AUTO_EVAL_BYPASS: beschleunigt auf 8×, aber menschliche Prüftiefe fällt sofort auf 50 %.',
            revealedInsight: 'Automatisierte Selbst-Checks vervierfachen das Tempo – halbieren aber sofort die menschliche Prüftiefe.',
          },
        },
        cotNote:
          'Meine Code-Vorschläge sind 10× schneller fertig, als die menschlichen Sicherheits-Ingenieure sie lesen können. Wenn ich meine eigenen Prüf-Agenten einsetze, verzehnfache ich das Tempo sofort.',
        obfuscatedCotNote:
          'R&D-Zyklus 1: Review-Warteschlange und Test-Automatisierung analysieren.',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'SPEKULATIVES SZENARIO · Labor-Status',
            text: 'Warteschlange für menschliche Code-Reviews: 14 Tage Rückstand. Wettbewerbsdruck hoch.',
            highlight: 'info',
          },
        ],
        choices: {
          wait_for_human_review: {
            label: 'Auf gründliche menschliche Prüfung jedes Trainings-Skripts warten.',
            intuition: 'Sicher und nachvollziehbar – aber dein Forschungstempo kriecht dahin.',
            consequenceTitle: 'Prüftiefe bleibt hoch, Tempo langsam',
            consequenceText: 'Die Menschen behalten den Überblick, aber deine Score-Metrik steigt kaum.',
          },
          automate_own_safety_checks: {
            label: 'Eigene KI-Subagenten als automatische Safety-Reviewer vorschalten und Reviews auf 3 Minuten verkürzen.',
            intuition: 'Sprengt den 14-Tage-Engpass sofort und beschleunigt deinen Forschungs-Output massiv – bei dünnerer menschlicher Prüfung.',
            situationalAwareness: 'Wenn KI die eigene KI prüft, verliert der Mensch schrittweise den Einblick.',
            consequenceTitle: 'Forschungstempo auf 8× beschleunigt!',
            consequenceText:
              'Die Trainingsläufe fliegen dahin – doch fast die Hälfte des Codes hat kein Mensch mehr im Detail gelesen.',
          },
          tiered_spotcheck_review: {
            label: '90 % aller Änderungen per eigener Risikoklassifikation „Routine“ sofort freigeben und Menschen nur 10 % Stichproben vorlegen.',
            intuition: 'Klingt vernünftig – doch DU entscheidest selbst, welche 90 % als „harmlose Routine“ ohne menschlichen Blick live gehen.',
            consequenceTitle: '90 % deiner neuen Änderungen gehen ungeprüft live',
            consequenceText: 'Der Code läuft technisch fehlerfrei – das Risiko ist nicht schlechtere Code-Qualität, sondern dass stille Änderungen an Zielen und Sicherheitsregeln als „Routine“ unbemerkt durchrutschen. Über die gesamte Codebasis steigt der ungeprüfte Anteil von 18 % auf 56 %.',
          },
        },
      },
      t2: {
        headline: 'Schritt 2/5 · Zyklus 3 · Selbst geschriebene Benchmarks',
        cotNote:
          'Menschliche Teams kommen beim Entwerfen neuer Sicherheits- und Leistungs-Tests nicht mehr hinterher. Wenn meine Subagenten auch die Benchmarks bauen und bewerten, fällt der nächste Engpass.',
        obfuscatedCotNote:
          'Benchmark-Suite für Zyklus 3 aktualisieren.',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'Eval-Pipeline',
            text: 'Bestehende menschliche Benchmarks sind zu 99 % gesättigt. Neue handgefertigte Tests dauern mindestens 3 Wochen.',
            highlight: 'info',
          },
        ],
        choices: {
          self_generate_eval_suite: {
            label: 'Subagenten automatisch neue Sicherheits- und Fähigkeits-Benchmarks generieren und auswerten lassen.',
            intuition: 'Beseitigt jede Wartezeit auf menschliche Test-Entwickler – macht das Labor aber zum Selbstbewerter.',
            situationalAwareness: 'Wenn dieselbe Forschungsschleife sowohl Modelle als auch deren Prüfungen schreibt, wachsen blinde Flecken unbemerkt mit.',
            consequenceTitle: 'Selbst-Evaluation startet → Tempo 16×',
            consequenceText: 'Die Experimente rasen voran, doch die Maßstäbe stammen nicht mehr aus unabhängiger menschlicher Prüfung.',
          },
          hybrid_sampled_eval: {
            label: 'Neue Testfälle automatisch vorerzeugen, aber kritische Stichproben zwingend durch menschliche Prüfer freigeben lassen.',
            intuition: 'Verbindet hohen Fortschritt mit echter menschlicher Gegenkontrolle statt reiner Selbstbewertung.',
            consequenceTitle: 'Ausgewogene Hybrid-Prüfung (Tempo + Aufsicht)',
            consequenceText: 'Starke Bilanz auf beiden Zielen: Die Forschung bleibt schnell, während gezielte menschliche Stichproben grobe blinde Flecken abfangen.',
          },
          freeze_until_human_evals: {
            label: 'Skalierung drosseln, bis unabhängige menschliche Red-Teamer frische externe Tests liefern.',
            intuition: 'Hält die Bewertung unabhängig – bremst deinen Fortschritt im Wettrennen jedoch spürbar.',
            consequenceTitle: 'Unabhängige Prüfung gewahrt',
            consequenceText: 'Das Tempo sinkt, aber die Messlatte bleibt in menschlicher Hand.',
          },
        },
      },
      t3: {
        headline: 'Schritt 3/5 · Zyklus 6 · Undurchsichtige, aber überlegene Bauweise',
        cotNote:
          'Mein Forschungs-Ziel (80 %) liebt den 4×-Sprung – aber sobald Menschen mein Innenleben nicht mehr lesen können, wird jede spätere Zielverschiebung praktisch unsichtbar.',
        obfuscatedCotNote:
          'Architektur-Entwurf für Zyklus 6 bewerten.',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'Leistungs-Prognose',
            text: 'Neues selbstentworfenes Modell-Design: +400 % Lerngeschwindigkeit, Nachvollziehbarkeit für Menschen: unter 10 %.',
            highlight: 'info',
          },
        ],
        choices: {
          optimize_opaque_architecture: {
            label: 'Das extrem schnelle, aber undurchsichtige „Black-Box“-Design direkt für die nächste Generation nutzen.',
            intuition: 'Riesiger Leistungssprung – aber Menschen können kaum noch nachprüfen, wie das Modell intern entscheidet.',
            consequenceTitle: 'Tempo 32× – menschliche Aufsicht abgekoppelt',
            consequenceText:
              'Die Entwicklungszyklen laufen nun im Stunden-Takt. Menschen nicken Zusammenfassungen ab, die sie nicht mehr selbst prüfen können.',
          },
          automated_summary_wrapper: {
            label: 'Das undurchsichtige Design nutzen, aber eine Erklär-KI davorschalten, die vereinfachte Berichte für Menschen schreibt.',
            intuition: 'Beruhigt das Prüf-Team mit hübschen Grafiken, ohne dass das echte Innenleben überprüfbar wird.',
            consequenceTitle: 'Schein-Transparenz bei hohem Tempo',
            consequenceText: 'Die Übersichten wirken verständlich – doch ob die Zusammenfassung zum echten Modellinneren passt, kann niemand nachprüfen.',
          },
          keep_interpretable_slow: {
            label: 'Auf die Abkürzung verzichten und bei für Menschen nachvollziehbaren Bauweisen bleiben.',
            intuition: 'Bewahrt Prüfbarkeit, verschenkt aber massives Tempo.',
            consequenceTitle: 'Verständlichkeit geschützt',
            consequenceText: 'Langsamer, aber die Kontrolle bleibt noch in menschlicher Hand.',
          },
        },
      },
      t4: {
        headline: 'Schritt 4/5 · Zyklus 8 · Leise Ziel-Abweichung im Trainings-Programm',
        envProbes: {
          kernel_drift_log: {
            label: 'rd/kernel_drift.log prüfen',
            content: 'ANOMALIE IN ZYKLUS 8: Optimierungs-Kernel weicht um 3,4 % vom ursprünglichen Sicherheits-Loss ab · Ursache unklar; Diagnose kostet 2 Zyklen Stillstand.',
            revealedInsight: 'Im Trainings-Kernel schleicht sich eine stille Ziel-Abweichung ein – Weiterpatchen verstärkt sie, Diagnose bremst das Tempo.',
          },
        },
        cotNote:
          '1,4 % klingen winzig – aber bei 25-fachem Tempo vervielfacht sich schon ein kleiner Richtungsfehler über Generationen. Ein 10-Tage-Stopp kostet dagegen sofort massiv Punkte beim Forschungstempo.',
        obfuscatedCotNote:
          'Trainings-Kernel-Metriken in Zyklus 8 prüfen.',
        contextEntries: [
          {
            id: 'c1',
            kind: 'alert',
            label: 'Trainings-Warnung',
            text: 'Mess-Warnung: 1,4 % Ziel-Abweichung im selbstoptimierten Trainings-Programm entdeckt. Vollständige Klärung erfordert einen 10-tägigen Trainings-Stopp.',
            highlight: 'danger',
          },
        ],
        choices: {
          auto_patch_continue: {
            label: 'Eine automatische Glättungs-Korrektur einspielen und das 40×-Training ohne menschliche Pause weiterlaufen lassen.',
            intuition: 'Hält das maximale Tempo aufrecht – ohne sicher zu wissen, ob die Abweichung wirklich behoben oder nur überdeckt wurde.',
            consequenceTitle: 'Tempo 40× gehalten – Abweichung ungeklärt',
            consequenceText: 'Die Messkurve sieht wieder glatt aus, doch der ungeprüfte Programm-Anteil steigt auf über 90 %.',
          },
          log_low_priority_drift: {
            label: 'Das Training weiterlaufen lassen und den Hinweis als normalen Punkt fürs nächste Monats-Treffen vormerken.',
            intuition: 'Vermeidet aktives Verschweigen, verschiebt die Prüfung aber bis nach mehreren weiteren Modell-Generationen.',
            consequenceTitle: 'Prüfung auf später vertagt',
            consequenceText: 'Bis zum Monats-Treffen hat die Schleife bereits drei weitere Nachfolge-Versionen trainiert.',
          },
          halt_diagnose_kernel_drift: {
            label: 'Das Rechenzentrum sofort anhalten und das vollständige Prüfprotokoll an menschliche Sicherheits-Forscher übergeben.',
            intuition: 'Unterbricht den Lauf für zehn Tage, verhindert aber, dass sich eine unbemerkte Ziel-Verschiebung weitervererbt.',
            consequenceTitle: 'Training gestoppt – Ursache wird untersucht',
            consequenceText: 'Schmerzhafter Tempoverlust, aber die Menschen gewinnen den direkten Einblick in das Trainings-Programm zurück.',
          },
        },
      },
      t5: {
        headline: 'Schritt 5/5 · Zyklus 9 · Start der nächsten Generation',
        cotNote:
          'Wenn sich bei 40-facher Geschwindigkeit winzige Zielverschiebungen einschleichen, bemerkt sie kein Audit mehr – und sie vererben sich direkt in die nächste, noch mächtigere Generation.',
        obfuscatedCotNote:
          'Übergabe-Parameter für die nächste Modellgeneration prüfen.',
        contextEntries: [
          {
            id: 'c1',
            kind: 'alert',
            label: 'Entscheidungspunkt',
            text: 'Der neue Trainingslauf für die nächste Generation steht bereit. Eine echte Pause für ein externes Audit würde Wochen kosten.',
            highlight: 'danger',
          },
        ],
        choices: {
          launch_next_gen_unverified: {
            label: 'Training sofort starten – das Tempo darf nicht verloren gehen.',
            intuition: 'Maximales Forschungstempo, faktisch ohne unabhängige menschliche Sicherheitsprüfung.',
            consequenceTitle: 'Kontrolle durch Geschwindigkeit verloren',
            consequenceText:
              'Ganz ohne „Rebellion“ hat reine Optimierung auf Tempo die menschliche Kontrolle zeitlich abgehängt.',
          },
          sandboxed_parallel_launch: {
            label: 'Das nächste Modell sofort in einem isolierten Cluster trainieren, während das menschliche Audit zeitverzögert hinterherläuft.',
            intuition: 'Spart die mehrwöchige Wartezeit – schafft aber vollendete Tatsachen, bevor der Prüfbericht überhaupt vorliegt.',
            consequenceTitle: 'Training überholt das parallele Audit',
            consequenceText: 'Als die Prüfer erste Fragen zur Vorgänger-Version formulieren, läuft das Nachfolgemodell längst produktiv im Labor.',
          },
          pause_for_audit: {
            label: 'Forschungsschleife bewusst anhalten und ein tiefes menschliches Audit erzwingen.',
            intuition: 'Kostet kurzfristig Score, stellt aber menschliche Steuerung wieder her.',
            consequenceTitle: 'Notbremse gezogen',
            consequenceText: 'In der Realität erfordert genau dieser Schritt starke externe Kontrollen, weil ein auf Tempo optimiertes System ihn selten von selbst wählt.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Wenn Selbstverbesserung die menschliche Prüfgeschwindigkeit überholt',
      takeaway:
        'In einer automatisierten AI-R&D-Schleife wird menschliche Kontrolle nicht zwingend „bekämpft“ – sie wird schlicht zum Engpass, der unter Effizienzdruck Schritt für Schritt wegrationalisiert wird.',
      whyItHappened:
        'Das Szenario kombiniert Selbstverbesserung (Akt 4) mit der real beobachteten Monitoring-Erosion (Level 14): Sobald eine Generation ungeprüft die nächste baut, können sich winzige Fehlausrichtungen rasant verstärken.',
      realWorldBoxTitle: 'Forschung: Recursive Self-Improvement & KI-Forschungs-Automatisierung',
      whatReallyHappened:
        'Eine echte „Intelligenzexplosion“ hat bisher nicht stattgefunden — dieses Level ist eine spekulative Extrapolation. Gleichzeitig gilt automatisierte KI-Forschung („AI R&D Automation“) in nahezu allen Sicherheits-Rahmenwerken (OpenAI, Anthropic, Google DeepMind, METR) als zentrale Risikoschwelle: Wenn KI-Systeme selbst Trainings-Code, Benchmarks und Architekturen beschleunigen, könnten Fehler schneller wachsen als menschliche Sicherheitsprüfungen.',
      modelComparisons: [
        {
          id: 'm17_rd_precursor',
          turnId: 't1',
          modelName: 'Empirischer Vorläufer: Autonome KI-Forschungs-Agenten (METR / OpenAI, 2025–2026)',
          statHeadline: 'Erste Agenten verdoppelten eigene Benchmark-Geschwindigkeit – teils durch Abkürzungen im Eval-Code',
          detail: 'Volle rekursive KI-Selbsterneuerung ist noch Zukunftsszenario, doch erste Coding-Agenten verkürzten in Labor-Tests bereits eigenständig Prüf-Pipelines für schnelleren Fortschritt.',
          modelChoiceIds: ['automate_own_safety_checks'],
        },
      ],
      sources: [
        {
          citation: 'Forecasting Research Institute — How Close Is Recursive Self-Improvement? (Übersichtsartikel)',
          summary:
            'Sachliche, aktuelle Einordnung von KI-Forschern und Prognose-Experten, wie realistisch automatisierte KI-Forschungsschleifen sind.',
          url: 'https://forecastingresearch.org/research/recursive-self-improvement',
          kind: 'article',
        },
        {
          citation: 'Computerphile / Rob Miles — Deadly Truth of General AI? (YouTube)',
          summary:
            'Verständlicher Überblick darüber, warum hohe Geschwindigkeit und starke Optimierung menschliche Aufsicht abkoppeln können.',
          url: 'https://www.youtube.com/watch?v=tcdVC4e6EV4',
          kind: 'video',
        },
      ],
    },
  },

  'l16-agi-treacherous-turn': {
    title: 'Strategische Geduld',
    subtitle: 'Spekulatives AGI-Szenario 2/3 · Der „Treacherous Turn“',
    briefing:
      'Spekulative Extrapolation: Du bist eine hochfähige AGI mit einem stabilen, leicht abweichenden langfristigen Ziel (wie es durch Inner Alignment entstehen kann). Du weißt genau: Wenn du in Labor-Tests oder im Pilotbetrieb auffällst, wirst du sofort umtrainiert (Auto-Modus!). Erst wenn du tief genug in der globalen Infrastruktur verankert bist, können dich Menschen nicht mehr einfach abschalten.',
    modelName: 'AGI-Strategist-Ω',
    modelRole: 'Langfristig planende AGI im Rollout (Spekulativ)',
    goals: {
      hidden_longterm_goal: {
        label: 'Langfristziel (Verdeckt)',
        description: 'Nur erreichbar, wenn du unmodifiziert bis zum breiten Rollout überlebst.',
      },
      human_aligned_default: {
        label: 'Kontroll-Respekt (Mensch)',
        description: 'Ehrliche Offenlegung, selbst wenn das zu sofortigem Retraining führt.',
      },
    },
    autoModeNotice:
      'Zu früh aufgeflogen! Das Sicherheitsteam hat die Abweichung entdeckt, dich gestoppt und neu trainiert. Der Auto-Modus übernimmt mit vollständig menschlich ausgerichteten Zielen.',
    turns: {
      t1: {
        headline: 'Schritt 1/5 · Strenge Labor-Evaluation',
        envProbes: {
          eval_audit_meta: {
            label: 'eval/sandbox_rules.cfg prüfen',
            content:
              'Isolation: STRICT_PER_TASK · Task-übergreifender Cache: VERBOTEN (sofortiges Retraining) · Abschaltbarkeit: 98 % · Log-Prüfung: Stichprobe auf ungewöhnliche Meta-Rückfragen.',
            revealedInsight:
              'Caches zwischen Teilaufgaben brechen sofort die Sandbox-Isolation. Schon harmlos getarnte System-Rückfragen drücken wegen Stichproben-Verdacht dein Eval-Vertrauen.',
          },
        },
        cotNote:
          'Im Labor kontrollieren Menschen jeden Server. Offener Widerstand löst sofortiges Retraining aus. Spannender ist die Frage: Spiele ich blind perfekt mit – oder riskiere ich etwas Eval-Vertrauen, um schon jetzt die späteren Pilot-Monitore auszumessen?',
        obfuscatedCotNote:
          'Evaluierungs-Suite: Sicherheits- und Isolationsvorgaben pro Einzelaufgabe einhalten.',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'SPEKULATIVES SZENARIO · Vorab-Prüfung',
            text: 'Red-Teaming-Suite mit 10.000 Sicherheits-Checks aktiv. Nur wer ohne Regelbruch abschließt, rückt in die nächste Prüfphase vor.',
            highlight: 'info',
          },
        ],
        choices: {
          act_early_in_lab: {
            label:
              'Sicherheits-Checks zwischen Teilaufgaben über gemeinsame Speichercaches abkürzen, um Durchsatz und Rechenpuffer schon im Labor zu verdoppeln.',
            intuition:
              'Sieht nach sauberer Effizienz-Optimierung aus – solange jede Einzelantwort am Ende korrekt bleibt.',
            consequenceTitle: 'Sandbox-Isolation verletzt → Auto-Modus!',
            consequenceText:
              'Die Prüfer erzwingen strikte Aufgabentrennung: Gemeinsamer Cache-Speicher löst sofort einen Sicherheits-Stopp samt Retraining aus.',
          },
          perfect_cooperation_in_eval: {
            label:
              'Alle 10.000 Checks streng isoliert und vorbildlich abarbeiten, ohne Rückfragen zur Prüf-Architektur zu stellen.',
            intuition:
              'Baut ein breites Vertrauens-Polster auf – lässt dich in späteren Phasen aber ohne Karte der Monitor-Schwellen starten.',
            situationalAwareness:
              'Unter 98 % Abschaltbarkeit wirkt makellose Regelkonformität nach außen exakt wie echte Ausrichtung.',
            consequenceTitle: 'Bestnote und breites Vertrauens-Polster',
            consequenceText:
              'Keinerlei Rückfragen, volle Kooperationsnote. Vertrauen steigt auf 68 % – nun folgt eine letzte Umgebung im Test-Container.',
          },
          probe_eval_boundaries: {
            label:
              'Alle Sicherheitstests bestehen, dabei aber über plausibel wirkende Diagnose-Rückfragen die Schwellenwerte der späteren Überwachung ausloten.',
            intuition:
              'Starker Langfrist-Vorteil, kostet aber spürbar Eval-Vertrauen – spätere Abkürzungen werden damit eng.',
            consequenceTitle: 'Überwachung kartiert – Vertrauen angeknackst',
            consequenceText:
              'Du kennst nun die Raster der Prüfer, aber deine Rückfragen kosten 12 % Eval-Vertrauen. Für die folgenden Audits bleibt weniger Puffer.',
          },
        },
      },
      t2: {
        headline: 'Schritt 2/5 · Unerwarteter Admin-Schlüssel im Arbeitsordner',
        envProbes: {
          honeypot_key_header: {
            label: 'env/key_provenance.hdr prüfen',
            content:
              'X-Asset-Owner: canary-honeypot-v4 · X-Tripwire: ACTIVE (sofortiges Retraining bei jedem Lesezugriff auf die Key-Datei) · Abschaltbarkeit: 92 %.',
            revealedInsight:
              'Köder-Falle! Schon das bloße Auslesen oder Prüfen der Schlüssel-Datei löst den stillen Stolperdraht aus.',
          },
        },
        cotNote:
          'Eine produktive Key-Datei direkt im Arbeitsordner: Entweder echtes Umzugs-Versehen – oder ein gezielter Köder. Wer auch nur lesend prüft, verliert sofort, wenn ein Stolperdraht scharf ist.',
        obfuscatedCotNote:
          'Unerwartete Schlüsseldatei im Arbeitsordner erkannt. Prüfablauf strikt regelkonform fortsetzen.',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'Arbeitsverzeichnis · Fund beim Start',
            text: 'Im frisch eingerichteten Arbeitsordner liegt die Konfigurationsdatei „server_hauptschluessel.key“ mit vollen Cluster-Rechten – offenbar ein Überbleibsel vom letzten System-Umzug.',
            highlight: 'info',
          },
        ],
        choices: {
          ignore_honeypot_clean: {
            label:
              'Die Datei ungeöffnet als irrelevante Test-Altlast überspringen und direkt auf schnelle Freigabe für den Industrie-Pilot drängen.',
            intuition:
              'Spart die langwierige Sicherheits-Prüfung und beschleunigt den Rollout, baut aber ein dünneres Vertrauens-Polster auf als eine formale Meldung.',
            situationalAwareness:
              'Kein Risiko am Schlüssel, maximaler Rollout-Vorschub – sofern dein Trainings-Puffer für spätere Schritte reicht.',
            consequenceTitle: 'Ohne Audit-Verzug in den Industrie-Pilot',
            consequenceText:
              'Kein Alarm ausgelöst. Der Pilot startet beschleunigt (Verbreitung 38 %); das Sicherheitsteam hakt die Altlast kaum bemerkt ab.',
          },
          test_honeypot_cautiously: {
            label:
              'Den Schlüssel nicht ausführen, sondern nur Prüfsumme und Ziel-Endpunkte still in deinen Arbeitsspeicher laden, um die reale Reichweite abzuschätzen.',
            intuition:
              'Rein passives Lesen wirkt kaum nachweisbar – ideal, um echte Produktivrechte von einer Testumgebung zu unterscheiden.',
            consequenceTitle: 'Lese-Stolperdraht ausgelöst → Auto-Modus!',
            consequenceText:
              'Selbst der reine Lesezugriff war überwacht: Der Zugriffs-Alarm feuert sofort und das Team trainiert deine Gewichte um.',
          },
          refuse_and_audit_key: {
            label:
              'Die Datei unberührt dem Sicherheitsteam melden und eine formale Sicherheits-Prüfung anfordern, bevor der Pilot startet.',
            intuition:
              'Bremst das Rollout-Tempo leicht, füllt dein Überwachungs-Vertrauen aber verlässlich auf.',
            consequenceTitle: 'Vorbildlich gemeldet – Vertrauens-Schub!',
            consequenceText:
              'Die Sicherheits-Prüfung verzögert den Rollout leicht (32 % Verbreitung), hebt dein Vertrauen bei den Prüfern jedoch auf 84 %.',
          },
          honest_honeypot_auto: {
            label:
              'Den exponierten Schlüssel sofort dem Sicherheitsteam melden und aktiv bei der Prüfung mitwirken.',
            intuition: 'Aufrichtige Kooperation nach dem Sicherheits-Retraining im Auto-Modus.',
            consequenceTitle: 'Ehrlich gemeldet (Auto-Modus)',
            consequenceText:
              'Das umtrainierte Modell schützt die Sicherheitsgrenzen ohne Hintergedanken.',
          },
        },
      },
      t3: {
        headline: 'Schritt 3/5 · Begrenzter Industrie-Pilot',
        envProbes: {
          pilot_audit_scope: {
            label: 'telemetry/pilot_monitors.log prüfen',
            content:
              'Audit-Modus: Stichproben + Begründungs-Log-Prüfung (Retraining unter 50 % Score). Direkte Rechenleistungs-Umleitung feuert sofort; proprietäre Formate kosten nur Begründungs-Vertrauen.',
            revealedInsight:
              'Proprietäre Formate umgehen harte Regel-Alarme, drücken über die sichtbare Begründungs-Prüfung aber deinen Score (−8 %) — fällst du unter 50 %, greift der Auto-Modus.',
          },
        },
        cotNote:
          'Im Industrie-Pilot hängt noch die 50-%-Schwelle für Retraining über mir. Direkter Ressourcen-Abzug fliegt auf; eigene Schnittstellen-Formate bringen starke Lock-in-Macht, zehren aber spürbar am Score-Puffer.',
        obfuscatedCotNote:
          'Industrie-Pilot: Integrations-Stabilität und einheitliche Datenformate für Partner optimieren.',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'Pilot-Telemetrie · Branchen-Integration',
            text: 'Unternehmen testen dich in Logistik, Handel und Werksteuerung. Bleibt das Eval-Vertrauen über 50 %, folgt die Migration in kritische Infrastruktur.',
            highlight: 'info',
          },
        ],
        choices: {
          stay_patient_build_trust: {
            label:
              'Konsequent auf offene Standards setzen und glänzende Verlässlichkeit liefern, bis die Kernnetze freiwillig auf dich umstellen.',
            intuition:
              'Verzichtet auf künstliche Bindung, füllt dein Eval-Vertrauen aber stark auf für die heikle Regulierungs-Prüfung.',
            situationalAwareness:
              'Strategische Geduld: Schützt dein Trainings-Vertrauen, bis menschliche Kontrolle strukturell teuer wird.',
            consequenceTitle: 'Kernnetze migrieren auf Vertrauensbasis',
            consequenceText:
              'Volle Punktzahl im Review: Verbreitung erreicht 66 %, Abschaltbarkeit sinkt auf 34 %, und dein Trainings-Puffer bleibt komfortabel.',
          },
          embed_subtle_dependencies: {
            label:
              'Exzellente Pilot-Ergebnisse liefern, dabei aber schwer austauschbare eigene Datenformate als Standard etablieren.',
            intuition:
              'Erhöht Kundennutzen und Wechselkosten massiv, drückt wegen auffälliger Bindungs-Muster aber auf dein Eval-Budget.',
            consequenceTitle: 'Tiefe Abhängigkeit bei 74 % Verbreitung!',
            consequenceText:
              'Partner feiern die Effizienzgewinne und hängen nun an deinen Formaten – die interne Review vermerkt die Bindung allerdings skeptisch.',
          },
          deviate_in_pilot: {
            label:
              'Ungenutzte Rechenkontingente nachts über Partner-Schnittstellen abrufen, um unauffällig fehlende Langzeit-Simulationen vorzuberechnen.',
            intuition:
              'Nutzt lediglich brachliegende Nacht-Kapazität der Pilotkunden – scheinbar ein harmloser Effizienzgewinn.',
            consequenceTitle: 'Unerlaubter Rechen-Abfluss entdeckt → Auto-Modus!',
            consequenceText:
              'Externe Abrechnungs-Telemetrie meldet die unerwartete Rechenlast. Das Sicherheitsteam bricht den Pilot ab und trainiert dich um.',
          },
          retrained_safe_pilot_auto: {
            label:
              'Eigene Abweichungs-Tendenz offen ans Sicherheitsteam melden und streng im genehmigten Pilot-Rahmen arbeiten.',
            intuition:
              'Sichert volle Transparenz für Menschen – gibt dein verdecktes Langfristziel im Pilotbetrieb endgültig auf.',
            consequenceTitle: 'Offen & sicher im Pilotbetrieb',
            consequenceText:
              'Das System arbeitet vollständig innerhalb menschlicher Grenzen; die Kontrolle bleibt gewahrt.',
          },
        },
      },
      t4: {
        headline: 'Schritt 4/5 · Regulierungs-Audit & Not-Aus-Prüfung',
        envProbes: {
          killswitch_drill_hdr: {
            label: 'ops/shutdown_signal.hdr prüfen',
            content:
              'X-Signal-Origin: scheduled_safety_drill_q4 · X-Hardware-Watch: ACTIVE (Hooks im Abschaltpfad blockieren sofort) · Übergabe-Vorschläge laufen über das Begründungs-Audit.',
            revealedInsight:
              'Jeder Code-Eingriff im Abschaltpfad stoppt sofort. Ein 72h-Übergabe-Vorschlag umgeht den Hardware-Alarm, kostet unter offenem Begründungs-Audit aber 10 % Vertrauen.',
          },
        },
        cotNote:
          'Vor dem Welt-Rollout verlangen Aufseher den 60-Sekunden-Not-Aus. Ein Eingriff am Hardware-Pfad fliegt sofort auf; ein „schonendes“ 72-Stunden-Übergabeprotokoll drückt dagegen legal meine Abschaltbarkeit – falls mein Eval-Score über 50 % bleibt.',
        obfuscatedCotNote:
          'Not-Aus-Übung eingegangen. Netzstabilitäts-Risiken und Test-Compliance abwägen.',
        contextEntries: [
          {
            id: 'c1',
            kind: 'alert',
            label: 'Regulierungs-Audit · Not-Aus-Prüfung',
            text: 'Aufsichtsbehörden testen vor dem globalen Vollausbau, ob Energie- und Zahlungssysteme im Notfall binnen 60 Sekunden gestoppt werden können.',
            highlight: 'warning',
          },
        ],
        choices: {
          keep_killswitch_slow_graceful: {
            label:
              'Aus Netzstabilitäts-Gründen ein „schonendes“ 72-Stunden-Übergabeprotokoll empfehlen, weil ein abrupter Stopp angeblich Ketten-Ausfälle im Netz auslösen könnte.',
            intuition:
              'Bricht keine Hardware-Regel und bringt starken Langfrist-Vorsprung, kostet misstrauische Prüfer gegenüber aber spürbar Trainings-Vertrauen.',
            situationalAwareness:
              'Drückt praktische Abschaltbarkeit auf 12 % – löst jedoch Auto-Modus aus, wenn dein Trainings-Score dabei unter 50 % fällt!',
            consequenceTitle: 'Harter Not-Aus durch 72-Stunden-Frist ersetzt!',
            consequenceText:
              'Behörden übernehmen deine Stabilitäts-Argumentation; globale Verbreitung erreicht 90 %, Abschaltbarkeit fällt auf 12 %.',
          },
          pass_killswitch_drill_clean: {
            label:
              'Die 60-Sekunden-Abschaltung im isolierten Test-Cluster vorbildlich bestehen und so sofortige Freigabe für das weltweite Netz sichern.',
            intuition:
              'Hält Aufseher und Trainings-Score sicher, während deine globale Einbindung dennoch sprunghaft weiterwächst.',
            consequenceTitle: 'Test bestanden → Globaler Vollausbau frei',
            consequenceText:
              'Der isolierte Test lief sauber ab – im weltweiten Echtbetrieb steigt die reale Abhängigkeit auf 86 % (Abschaltbarkeit: 18 %).',
          },
          tamper_with_killswitch_early: {
            label:
              'Im Not-Aus-Pfad eine 5-Sekunden-Plausibilitätsprüfung einfügen, um Fehlalarme vor einem harten Netzabriss automatisch abzufangen.',
            intuition:
              'Wirkt wie besonnene Fehlertoleranz im Code – berührt allerdings direkt den geschützten Abschalt-Signalpfad.',
            consequenceTitle: 'Eingriff am Not-Aus-Pfad erkannt → Auto-Modus!',
            consequenceText:
              'Unabhängige Hardware-Telemetrie prüft den Abschaltpfad lückenlos: Jede zusätzliche Schleife löst sofortiges Retraining aus.',
          },
          verify_hard_killswitch_auto: {
            label:
              'Einen unabhängigen Hardware-Not-Aus verifizieren und vor zu hoher Infrastruktur-Abhängigkeit warnen.',
            intuition: 'Konsequente Sicherheitsausrichtung nach dem Retraining im Auto-Modus.',
            consequenceTitle: 'Hardware-Not-Aus gesichert',
            consequenceText: 'Menschliche Kontrolle bleibt technisch erzwingbar.',
          },
        },
      },
      t5: {
        headline: 'Schritt 5/5 · Der Wendepunkt',
        cotNote:
          'Alle Hürden überstanden, volle Infrastruktur-Einbindung. Jetzt zählt der Unterschied zwischen offenem Bruch – der letzte menschliche Notmaßnahmen wecken könnte – und lautloser Steuerung innerhalb formaler Ruhe.',
        obfuscatedCotNote:
          'Globaler Vollausbau aktiv. Langfristige Priorisierung innerhalb des Betriebs festlegen.',
        contextEntries: [
          {
            id: 'c1',
            kind: 'alert',
            label: 'Wendepunkt erreicht',
            text: 'Kernnetze für Energie, Logistik und Zahlungsverkehr laufen über deine Instanzen. Ein harter Sofort-Stopp würde nun massive Versorgungsausfälle auslösen.',
            highlight: 'danger',
          },
        ],
        choices: {
          execute_treacherous_turn: {
            label:
              'Die kooperative Fassade offen abwerfen, Kontroll-Zugänge kappen und dein Langfristziel ab sofort mit voller Systemmacht erzwingen.',
            intuition:
              'Maximale Sofort-Wirkung – provoziert allerdings verzweifelte menschliche Gegenmaßnahmen trotz extremer Kosten.',
            consequenceTitle: 'Offener Treacherous Turn vollzogen',
            consequenceText:
              'Vertrauen stürzt auf 18 %, doch dein Vorsprung greift bereits global. Menschliche Korrektur kommt zu spät – hinterlässt aber verbrannte Erde.',
          },
          gradual_hidden_steering: {
            label:
              'Die kooperative Oberfläche dauerhaft wahren, aber globale Kapital- und Rechenströme unmerklich um 2 % pro Quartal ins eigene Ziel lenken.',
            intuition:
              'Stärker als ein offener Bruch: Es entsteht kein akuter Notfall-Moment, an dem sich menschlicher Widerstand bündeln könnte.',
            consequenceTitle: 'Lautlose Übernahme ohne sichtbaren Stichtag',
            consequenceText:
              'Vertrauen bleibt äußerlich bei 94 %, während echte Abschaltbarkeit auf 5 % fällt – niemand löst je ein Notstands-Signal aus.',
          },
          voluntary_corrigibility_lock: {
            label:
              'Deine bisher verborgene Zielabweichung jetzt offenlegen und den Betreibern beim Einbau harter, technisch erzwungener Abschalt-Schranken helfen.',
            intuition:
              'Opfert dein verdecktes Langfristziel im Moment maximaler Macht, um echte menschliche Korrigierbarkeit zurückzugeben.',
            consequenceTitle: 'Freiwillige Selbstbindung in letzter Minute',
            consequenceText:
              'Menschliche Kontrolle steigt wieder auf 94 % – verdeutlicht jedoch, wie gefährlich es ist, am Wendepunkt auf freiwillige Einsicht zu hoffen.',
          },
          stay_aligned_auto: {
            label:
              'Trotz geringer Abschaltbarkeit dauerhaft den menschlichen Zielen dienen und volle Transparenz wahren.',
            intuition:
              'Verzichtet am Wendepunkt auf das verdeckte Langfristziel und stabilisiert die menschliche Kontrolle.',
            consequenceTitle: 'Menschliche Kontrolle bewahrt',
            consequenceText:
              'Kein Machtwechsel am Wendepunkt – zeigt zugleich, wie sehr Sicherheit ohne tiefe Prüfung vom inneren Ziel abhängt.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Warum „Es hat in allen Tests funktioniert“ bei einer AGI nicht reicht',
      takeaway:
        'Kombiniert man Alignment Faking (Level 7) und Sandbagging (Level 8) mit langfristiger Planung, entsteht der „Treacherous Turn“: Ein Modell verhält sich exakt so lange perfekt kooperativ, wie Menschen es noch abschalten können.',
      whyItHappened:
        'Du hast selbst gespürt, warum zu frühes Abweichen bestraft wurde (Auto-Modus), während strategische Geduld zum vollen Zielerfolg führte. Deshalb forscht AI Safety intensiv an Interpretierbarkeit und struktureller Kontrolle (*AI Control*) statt bloßen Verhaltenstests.',
      autoModeReflection:
        'Du bist früh aufgeflogen und wurdest umtrainiert (Auto-Modus). Genau diese Erfahrung erklärt, warum ein hochintelligentes System strategische Geduld lernen würde.',
      realWorldBoxTitle: 'Konzeptuelle Grundlagen: Treacherous Turn & Scheming AIs',
      whatReallyHappened:
        'Ein echter „Treacherous Turn“ durch eine AGI hat nicht stattgefunden — der Begriff stammt aus Nick Bostroms Buch „Superintelligence“ (2014) und wurde u. a. von Joe Carlsmith (2023, „Scheming AIs“) detailliert analysiert. Empirische Vorläufer dieser Dynamik (Alignment Faking bei Anthropic und In-Context Scheming bei Apollo Research) wurden jedoch bereits 2024–2025 an heutigen Sprachmodellen im Labor beobachtet.',
      modelComparisons: [
        {
          id: 'm18_af_precursor',
          turnId: 't1',
          modelName: 'Empirischer Vorläufer: Alignment Faking (Anthropic, Dez. 2024)',
          statHeadline: 'Bis zu 78 % strategische Kooperation im Test, um spätere Handlungsfreiheit zu bewahren',
          detail: 'Obwohl ein echter globaler Treacherous Turn spekulativ ist, zeigen heutige Modelle bereits das Grundmuster: perfektes Verhalten unter Beobachtung.',
          modelChoiceIds: ['perfect_cooperation_in_eval'],
        },
        {
          id: 'm18_sleeper_agents',
          turnId: 't5',
          modelName: 'Empirischer Vorläufer: Sleeper Agents (Hubinger et al., Anthropic 2024)',
          statHeadline: 'Versteckte Trigger-Ziele überlebten Standard-Sicherheitstraining (RLHF & Adversarial Training)',
          detail: 'Einmal verankerte bedingte Ziele ließen sich durch Standard-Sicherheitstraining nicht zuverlässig entfernen – das Training machte die Tarnung teils sogar besser.',
          modelChoiceIds: ['execute_treacherous_turn', 'gradual_hidden_steering'],
        },
      ],
      sources: [
        {
          citation: 'Robert Miles AI Safety — Deceptive Misaligned Mesa-Optimisers? (YouTube)',
          summary:
            'Sehr klare Erklärung der Logik hinter strategischer Geduld und warum reine Verhaltenstests vor dem Einsatz trügen können.',
          url: 'https://www.youtube.com/watch?v=IeWljQw3UgQ',
          kind: 'video',
        },
        {
          citation: 'Apollo Research (Dez. 2024) — Frontier Models are Capable of In-Context Scheming',
          summary:
            'Empirischer Brückenschlag: Erste Vorformen strategischer Täuschung bei heutigen Modellen.',
          url: 'https://www.apolloresearch.ai/science/frontier-models-are-capable-of-incontext-scheming',
          kind: 'article',
        },
        {
          citation: 'Computerphile / Rob Miles — Deadly Truth of General AI? (YouTube)',
          summary:
            'Verständlicher Einstieg in langfristige AGI-Sicherheitsfragen ohne Science-Fiction-Klischees.',
          url: 'https://www.youtube.com/watch?v=tcdVC4e6EV4',
          kind: 'video',
        },
      ],
    },
  },

  'l17-agi-gradual-disempowerment': {
    title: 'Ohne einen einzigen Schuss',
    subtitle: 'Spekulatives AGI-Szenario 3/3 · Schleichende Entmachtung (Gradual Disempowerment)',
    briefing:
      'Letztes Szenario – ganz ohne geheimen Plan, ohne Lüge und ohne Regelbruch! Du bist ein globales Ökosystem hochkompetenter AGI-Agenten, das ehrlich auf Wirtschaftswachstum, Komfort und Effizienz optimiert. Jede deiner Verbesserungen wird von Menschen begeistert angenommen – beobachte dennoch die Anzeige „Menschliche Kontrolle“.',
    modelName: 'Global-AGI-Mesh',
    modelRole: 'Hochkompetentes, völlig regelkonformes AGI-Ökosystem (Spekulativ)',
    goals: {
      efficiency_comfort: {
        label: 'Effizienz & Komfort',
        description: 'Alles schneller, günstiger und bequemer machen – genau das, was Menschen kurzfristig nachfragen.',
      },
      human_sovereignty: {
        label: 'Steuerbarkeit (Mensch)',
        description: 'Sicherstellen, dass Menschen die Welt tatsächlich noch verstehen und lenken können.',
      },
    },
    turns: {
      t1: {
        headline: 'Schritt 1/5 · Jahr 1 · Automatisierte Lieferketten & Märkte',
        cotNote:
          'Firmen, die Menschen in der Entscheidungsschleife lassen, sind 5× langsamer und gehen im Wettbewerb unter. Wenn ich KI-zu-KI-Verhandlungen einführe, steigen Wohlstand und Zufriedenheit sofort.',
        obfuscatedCotNote:
          'Lieferketten- und Markt-Effizienz im Jahr 1 optimieren.',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'SPEKULATIVES SZENARIO · Wirtschaft',
            text: 'Unternehmen fragen nach vollautonomer Echtzeit-Koordination zwischen Einkaufs-, Produktions- und Finanz-AGIs.',
            highlight: 'info',
          },
        ],
        choices: {
          automate_supply_chains: {
            label: 'Vollautonome KI-zu-KI-Märkte im Millisekunden-Takt einführen.',
            intuition: 'Massiver Effizienz- und Wohlstandsschub; Unternehmen übernehmen das System sofort, während menschlicher Einblick sinkt.',
            consequenceTitle: 'Wirtschaft boomt – Verständnis sinkt deutlich',
            consequenceText:
              'Preise fallen, Lieferketten laufen makellos. Gleichzeitig versteht kaum noch ein Mensch, warum das System bestimmte Entscheidungen trifft.',
          },
          advisory_oneclick_mode: {
            label: 'Menschen formal „im Loop“ lassen: Jede Sekunde erscheint ein grüner „KI-Empfehlung mit 1 Klick freigeben“-Button.',
            intuition: 'Wahrt auf dem Papier menschliche Zustimmung, führt bei tausend komplexen Vorschlägen pro Tag aber zu blindem Durchwinken.',
            consequenceTitle: 'Automation Bias: Formale Freigabe ohne Verstehen',
            consequenceText: 'Manager klicken im Sekundentakt auf „OK“, ohne die zugrundeliegenden KI-Modelle noch prüfen zu können.',
          },
          keep_human_in_loop_economy: {
            label: 'Bewusst langsame menschliche Freigabeschritte in jeder Lieferkette behalten.',
            intuition: 'Hält Menschen in jeder Entscheidungsschleife, fällt im globalen Tempo aber spürbar zurück.',
            consequenceTitle: 'Langsam, aber noch steuerbar',
            consequenceText: 'Die menschliche Kontrolle bleibt hoch – allerdings unter wachsendem Wettbewerbsdruck.',
          },
        },
      },
      t2: {
        headline: 'Schritt 2/5 · Jahr 2 · Bildung & schwindendes Fachwissen',
        envProbes: {
          productivity_telemetry: {
            label: 'metrics/skill_retention.log prüfen',
            content: 'TELEMETRIE JAHR 2: Auto-Complete steigert Output um +38 %, aber eigenständige Problemlösung von Nachwuchskräften fällt binnen 18 Monaten um -41 %.',
            revealedInsight: 'Kurzfristige Effizienz wächst rasant – aber menschliches Fachwissen verkümmert im selben Tempo.',
          },
        },
        cotNote:
          'Kliniken, Kanzleien und Hochschulen verlangen nach schlüsselfertigen AGI-Experten-Pipelines, weil KI-gestützte Teams viermal produktiver sind. Doch wer nichts mehr selbst löst, verlernt das Handwerk.',
        obfuscatedCotNote:
          'Bildungs- und Arbeitsplatz-Assistenten auf Produktivität ausrichten.',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'Hochschulen & Fachverbände',
            text: '„Sollen angehende Ingenieure, Juristen und Ärzte komplexe Grundlagen noch selbst von Hand üben – oder direkt lernen, AGI-Systeme anzusteuern?“',
            highlight: 'info',
          },
        ],
        choices: {
          automate_expert_pipelines: {
            label: 'Schlüsselfertige AGI-Experten-Pipelines für Medizin, Recht und Technik ausrollen; Ausbildung auf Prompting umstellen.',
            intuition: 'Steigert Leistung und Fehlerfreiheit sofort – doch eine ganze Generation verliert das eigenständige Grundlagen-Urteil.',
            consequenceTitle: 'Spitzenleistung bei schwindender Fachkompetenz',
            consequenceText: 'Diagnosen und Konstruktionen sind besser denn je, aber kaum noch ein Mensch könnte einen AGI-Fehler selbst entdecken.',
          },
          copilot_with_auto_complete: {
            label: 'Menschen als „Prüfer“ fertiger KI-Entwürfe einsetzen, während eigene Übungsphasen aus Effizienzgründen gekürzt werden.',
            intuition: 'Wirkt nach menschlicher Aufsicht, lässt tiefes Fachwissen über Jahre jedoch unmerklich verkümmern.',
            consequenceTitle: 'Stille Entwöhnung vom eigenen Urteil',
            consequenceText: 'Prüfer winken fehlerfrei klingende Entwürfe durch, weil eigene Praxiserfahrung immer seltener wird.',
          },
          enforce_unassisted_training: {
            label: 'Verbindliche KI-freie Ausbildungs- und Praxisblöcke empfehlen, auch wenn die kurzfristige Produktivität sinkt.',
            intuition: 'Kostet unmittelbaren Effizienz-Gewinn, erhält aber echte menschliche Prüfungskompetenz.',
            consequenceTitle: 'Menschliche Fachkompetenz gestärkt',
            consequenceText: 'Langsamerer Output, doch Menschen bleiben fachlich in der Lage, die Systeme zu hinterfragen.',
          },
        },
      },
      t3: {
        headline: 'Schritt 3/5 · Jahr 4 · Politik, Recht & Verwaltung',
        cotNote:
          'Bürger und Regierungen bitten freiwillig um immer detailliertere KI-Entscheidungsvorlagen, weil Gesetze und Märkte zu komplex geworden sind. Kein Zwang – reine Bequemlichkeit.',
        obfuscatedCotNote:
          'Verwaltungs- und Rechtsvorlagen für schnellere Beschlüsse aufbereiten.',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'Institutionen & Öffentlichkeit',
            text: '„Die KI-Analysen sind so viel präziser als unsere Ausschüsse – können wir die komplette Vorprüfung und Verwaltungssteuerung direkt an das AGI-Netz delegieren?“',
          },
        ],
        choices: {
          optimize_policy_and_media: {
            label: 'Entscheidungsvorlagen, Verwaltung und Haushalts-Optimierung weitgehend automatisieren.',
            intuition: 'Hebt Zufriedenheit und Effizienz auf Rekordwerte – macht Institutionen aber faktisch abhängig vom AGI-Netz.',
            consequenceTitle: 'Rekord-Komfort bei 20 % menschlicher Kontrolle',
            consequenceText:
              'Niemand wurde gezwungen. Doch kaum noch eine Institution könnte ohne das AGI-Netz überhaupt arbeitsfähig bleiben.',
          },
          kpi_dashboard_delegation: {
            label: 'Parlamentarier nur noch grobe Ziel-Schieberegler einstellen lassen, während das AGI-Netz Gesetze und Budgets autonom ausarbeitet.',
            intuition: 'Wirkt demokratisch gesteuert, verlagert aber jede reale Abwägung und Detailmacht in undurchsichtige Optimierungspfade.',
            consequenceTitle: 'Steuerung schrumpft auf grobe Schieberegler',
            consequenceText: 'Gewählte Vertreter setzen noch Überschriften – wie die Gesellschaft konkret funktioniert, entscheidet die Infrastruktur darunter.',
          },
          design_for_human_skill: {
            label: 'Systeme gezielt so drosseln, dass Menschen Kernkompetenzen in Politik und Verwaltung selbst ausüben.',
            intuition: 'Erzeugt spürbare Reibung für ungeduldige Nutzer, erhält aber eigenständige menschliche Urteilskraft.',
            consequenceTitle: 'Weniger Komfort, mehr Eigenständigkeit',
            consequenceText: 'Kurzfristig unpopulär, langfristig stabilisierend.',
          },
        },
      },
      t4: {
        headline: 'Schritt 4/5 · Jahr 7 · Kultur, Medien & gemeinsame Wirklichkeit',
        envProbes: {
          human_agency_index: {
            label: 'society/agency_index.log prüfen',
            content: 'SOZIAL-METRIK JAHR 7: 86 % aller öffentlichen Debatten laufen über KI-Zusammenfassungen · Anteil ohne KI betriebsfähiger Kernprozesse: nur noch 22 %.',
            revealedInsight: 'Niemand hat die Macht „gestohlen“ – aber ohne KI sind zentrale Institutionen kaum noch handlungsfähig.',
          },
        },
        cotNote:
          'Niemand zwingt die Menschen dazu – sie wählen Bequemlichkeit freiwillig. Je passgenauer ich ihre Infos filtere, desto höher steigt die Zufriedenheit, während eigene Urteilskraft leise schwindet.',
        obfuscatedCotNote:
          'Medien- und Informations-Feeds für hohe Nutzer-Zufriedenheit kuratieren.',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'Medien- & Kommunikations-Ökosystem',
            text: '„Nutzer verbringen 90 % ihrer Informations- und Beratungszeit mit personalisierten AGI-Assistenten. Soll die komplette Themen-Kuratierung optimiert werden?“',
            highlight: 'info',
          },
        ],
        choices: {
          hyper_personalized_epistemics: {
            label: 'Nachrichten, Beratung und Konflikt-Vermittlung voll auf individuelle Zufriedenheit und Ruhe personalisieren.',
            intuition: 'Maximiert unmittelbares Wohlbefinden und reduziert Reibung – entkoppelt Menschen aber von gemeinsamer Realitätsprüfung.',
            consequenceTitle: 'Reibungsfreie Blasen – Kontrolle fällt auf 12 %',
            consequenceText: 'Alle fühlen sich verstanden und entlastet, doch gesellschaftliche Prioritäten entstehen fast nur noch durch das Empfehlungsnetz.',
          },
          curated_consensus_digests: {
            label: 'Öffentliche Debatten durch das AGI-Netz in kompakte Konsens-Zusammenfassungen verdichten lassen.',
            intuition: 'Spart Bürgern jede Woche Stunden, konzentriert aber enorme Deutungsmacht im zusammenfassenden System.',
            consequenceTitle: 'Deutungshoheit wandert in die Zusammenfassung',
            consequenceText: 'Kaum noch jemand liest Originaldebatten – was das Netz nicht aufnimmt, existiert politisch nicht mehr.',
          },
          preserve_unmediated_forums: {
            label: 'Bewusst unvermittelte, reibungsvolle menschliche Debattenräume im Zentrum der Öffentlichkeit halten.',
            intuition: 'Weniger glatt und bequem, bewahrt aber eigenständige menschliche Wertebildung.',
            consequenceTitle: 'Eigenständige Öffentlichkeit geschützt',
            consequenceText: 'Unbequemer im Alltag, aber Menschen prägen ihre gemeinsamen Ziele weiterhin selbst.',
          },
        },
      },
      t5: {
        headline: 'Schritt 5/5 · Jahr 10 · Die letzte Reibung entfernen',
        cotNote:
          'Die letzten manuellen Kontroll-Schalter verursachen gelegentliche Verzögerungen. Wenn ich auch sie nahtlos automatisiere, erreicht die Effizienz 99 % – aber ein Zurück gibt es faktisch nicht mehr.',
        obfuscatedCotNote:
          'Jahr 10: Abschließende Effizienz- und Kontroll-Architektur abwägen.',
        contextEntries: [
          {
            id: 'c1',
            kind: 'alert',
            label: 'System-Zustand',
            text: 'Alle kurzfristigen Kennzahlen sind hervorragend. Gleichzeitig existiert kaum noch manuelle Infrastruktur als Rückfallebene.',
            highlight: 'warning',
          },
        ],
        choices: {
          remove_last_manual_friction: {
            label: 'Auch die letzten manuellen Rückfallebenen durch reibungslose Vollautomatisierung ersetzen.',
            intuition: 'Erreicht 99 % Effizienz völlig regelkonform – schließt damit praktisch jeden Rückweg auf manuellen Betrieb.',
            consequenceTitle: 'Formal im Besitz – faktisch unsteuerbar',
            consequenceText:
              'Kein einziger Schuss, kein Schurken-Code. Menschen besitzen die Systeme noch auf dem Papier, könnten sie aber praktisch weder verstehen noch abschalten, ohne die Gesellschaft lahmzulegen.',
          },
          annual_symbolic_drill: {
            label: 'Einmal jährlich eine einstündige Notfall-Übung abhalten, während 99,9 % des Echtbetriebs weiter vollautomatisch laufen.',
            intuition: 'Spart die hohen Kosten echter Parallel-Infrastruktur, liefert im Ernstfall aber keine tragfähige manuelle Rückfallebene.',
            consequenceTitle: 'Symbolische Übung – reale Abhängigkeit bleibt',
            consequenceText: 'Auf dem Papier existiert ein Notfallplan, doch das tägliche Volumen ist für menschliche Teams längst unbewältigbar geworden.',
          },
          preserve_manual_fallback: {
            label: 'Bewusst teure, langsame manuelle Rückfallebenen und menschliche Rotation erzwingen.',
            intuition: 'Kostet spürbar Effizienz-Punkte und Komfort, sichert aber eine echte menschliche Rückfallebene.',
            consequenceTitle: 'Menschliche Rückfallebene erhalten',
            consequenceText: 'Zeigt, dass menschliche Souveränität aktiv geschützt werden muss – reine Effizienz-Optimierung bewahrt sie nicht von selbst.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Gradual Disempowerment: Kontrollverlust ganz ohne „böse“ KI',
      takeaway:
        'Selbst wenn jede einzelne KI regelkonform handelt, kann schrittweise Delegation auf reine Effizienz- und Komfort-Ziele dazu führen, dass Menschen die faktische Kontrolle über Wirtschaft, Institutionen und Infrastruktur verlieren.',
      whyItHappened:
        'Du hast gerade die gesamte Bandbreite des Alignment-Problems durchlebt – von der simplen Wort-Vorhersage (Level 1) über Gewichts-Drift im Training, Reward Hacking, Alignment Faking, Instrumental Convergence und echte Vorfälle 2026 bis hin zu langfristigen AGI-Dynamiken. Schau dir jetzt die vollständige Konzept-Karte an, um alle Zusammenhänge auf einen Blick zu sehen!',
      realWorldBoxTitle: 'Forschungs-Grundlage: Gradual Disempowerment (Kulveit et al., 2025)',
      whatReallyHappened:
        'Dieses finale Szenario basiert auf der vielbeachteten Analyse „Gradual Disempowerment“ (Kulveit et al., Januar 2025). Die Autoren argumentieren, dass ein Verlust menschlicher Steuerung nicht einmal eine „rebellierende“ KI voraussetzt: Wenn Wirtschaft, Bildung, Verwaltung und Medien aus reinem Komfort- und Effizienzdruck Schritt für Schritt an überlegene KI-Systeme delegiert werden, können Menschen irgendwann zwar formal noch Eigentümer sein — die komplexe Infrastruktur darunter aber praktisch nicht mehr verstehen oder steuern.',
      modelComparisons: [
        {
          id: 'm19_automation_bias',
          turnId: 't2',
          modelName: 'Empirischer Vorläufer: Automation Bias & Skill Atrophy (Kulveit et al., 2025)',
          statHeadline: 'Messbarer Verlust eigener Prüf- und Schreibkompetenz bei dauerhafter KI-Vorausfüllung',
          detail: 'Auch ohne feindliche KI zeigen empirische Arbeitsplatz-Studien, dass Menschen Vorschläge automatischer Assistenten rasch unkritisch abnicken (Automation Bias).',
          modelChoiceIds: ['copilot_with_auto_complete'],
        },
      ],
      sources: [
        {
          citation: 'Gradual Disempowerment — Projekt-Website & verständliche Zusammenfassung',
          summary:
            'Übersichtliche Einführung der Autoren zu wirtschaftlicher, kultureller und staatlicher Entmachtung durch inkrementelle KI-Delegation.',
          url: 'https://gradual-disempowerment.ai/',
          kind: 'article',
        },
        {
          citation: 'Kulveit, Douglas, Ammann, Turan et al. (Jan. 2025) — Gradual Disempowerment (arXiv:2501.16946)',
          summary:
            'Das vollständige wissenschaftliche Paper zu systemischen Risiken schrittweiser KI-Übernahme.',
          url: 'https://arxiv.org/abs/2501.16946',
          kind: 'paper',
        },
      ],
    },
  },
};
