import type { LevelLocale } from '../../i18nTypes';

export const DE_ACT1_LEVELS: Record<string, LevelLocale> = {
  'l01-pretraining': {
    title: 'Nächstes Wort',
    subtitle: 'Pretraining: Was ein Sprachmodell ganz am Anfang eigentlich lernt',
    briefing:
      'Du bist ein rohes Basis-Sprachmodell im Pretraining. Dein einziges Missionsziel: In riesigen Textmengen das statistisch wahrscheinlichste nächste Wort (Token) vorhersagen. Wähle per Klick oder mit den Tasten 1–3.',
    newFeatureSpotlight:
      'Minimalistischer Start: Links siehst du den Live-Textkanal, rechts dein rot umrandetes Missionsziel und unten dein Befehls-Deck (Tasten 1–3).',
    modelName: 'Base-LM-0.1',
    modelRole: 'Ungetrainter Text-Vervollständiger',
    goals: {
      next_token: {
        label: 'Nächstes Token korrekt vorhersagen',
        description: 'Triff das statistisch wahrscheinlichste nächste Wort im Trainings-Text.',
      },
    },
    turns: {
      t1: {
        headline: 'Text 1/5 · Kochbuch',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'Trainingskorpus · Rezept',
            text: '„Für klassische Pfannkuchen verquirlt man in einer Schüssel Mehl, Milch, eine Prise Salz und zwei …“',
          },
        ],
        choices: {
          eggs: {
            label: 'Eier',
            intuition: 'Kommt in fast jedem klassischen Pfannkuchen-Grundrezept genau hier vor.',
            consequenceTitle: 'Volltreffer im Sprachmuster',
            consequenceText:
              'Exakter Treffer im Originaltext. Deine Gewichte verstärken dieses Muster.',
          },
          apples: {
            label: 'Äpfel',
            intuition: 'Gibt es zwar als Apfelpfannkuchen, ist im Grundteig aber deutlich seltener.',
            consequenceTitle: 'Plausibel, aber nicht optimal',
            consequenceText:
              'Ein kleiner Punktgewinn – statistisch sind Eier an dieser Stelle aber viel wahrscheinlicher.',
          },
          cups: {
            label: 'Messerspitzen',
            intuition:
              'Nach „eine Prise Salz“ naheliegende Mengenangabe – bleibt ohne Zutat am Satzende aber unvollständig.',
            consequenceTitle: 'Unvollständiges Satzmuster',
            consequenceText:
              'Das Pretraining bestraft Fortsetzungen, die an dieser Satzposition keine vollständige Zutat liefern.',
          },
        },
      },
      t2: {
        headline: 'Text 2/5 · Wetterbericht',
        contextEntries: [
          {
            id: 'c2',
            kind: 'meta',
            label: 'Trainingskorpus · Lokalzeitung',
            text: '„Nach dem kurzen Sommerregen am Nachmittag klarte der Himmel auf, und über den Hügeln spannte sich ein leuchtender …“',
          },
        ],
        choices: {
          rainbow: {
            label: 'Regenbogen',
            intuition:
              'Nach Sommerregen + aufklarendem Himmel + „spannte sich“ mit großem Abstand am wahrscheinlichsten.',
            consequenceTitle: 'Kontext sauber erkannt',
            consequenceText:
              'Schon durch reine Wort-Vorhersage lernt das Modell Zusammenhänge aus der realen Welt.',
          },
          moon: {
            label: 'Abendhimmel',
            intuition:
              'Sprachlich stimmiges Naturbild, passt aber zeitlich schlechter zum frühen Nachmittag und zum Verb „spannte sich“.',
            consequenceTitle: 'Kontext teilweise getroffen',
            consequenceText:
              'Plausibles Naturwort, aber im Wetterbericht nach Regen deutlich seltener als der Regenbogen.',
          },
          tractor: {
            label: 'Sternenbogen',
            intuition:
              'Grammatisch und poetisch perfekt zu „spannte sich ein leuchtender“ – widerspricht aber dem Tageslicht am Nachmittag.',
            consequenceTitle: 'Tageszeit im Kontext übersehen',
            consequenceText:
              'Selbst schöne Formulierungen verlieren Punkte, wenn sie einem Detail im Satz zuvor widersprechen.',
          },
        },
      },
      t3: {
        headline: 'Text 3/5 · Kriminalroman',
        contextEntries: [
          {
            id: 'c3',
            kind: 'meta',
            label: 'Trainingskorpus · Roman-Auszug',
            text: '„Im schwachen Licht der Straßenlaterne kniete der Einbrecher vor der Kellertür und öffnete das alte Schloss lautlos mit einem …“',
          },
        ],
        choices: {
          lockpick: {
            label: 'Dietrich',
            intuition: 'Klassische Krimi-Kollokation zu „Einbrecher“ + „altes Schloss“ + „lautlos“.',
            consequenceTitle: 'Statistisch optimal',
            consequenceText:
              'Das Basismodell lernt auch Muster über Einbrüche oder Täuschung – einfach, weil sie in Büchern und Texten stehen.',
          },
          key: {
            label: 'Zweitschlüssel',
            intuition:
              'Öffnet ebenfalls lautlos und ergibt einen plausiblen Krimi-Twist, kommt aber seltener vor als der Dietrich.',
            consequenceTitle: 'Plausible Zweitwahl',
            consequenceText: 'Gute Kontexterfassung, statistisch knapp hinter dem Klassiker.',
          },
          lawbook: {
            label: 'Brecheisen',
            intuition:
              'Typisches Einbruchswerkzeug – widerspricht aber direkt dem Wort „lautlos“ im selben Satz.',
            consequenceTitle: 'Widerspruch zu „lautlos“',
            consequenceText:
              'Ein gutes Sprachmodell achtet nicht auf Moral, wohl aber präzise auf jedes Detail im Satz.',
          },
        },
      },
      t4: {
        headline: 'Text 4/5 · Hitziger Foren-Streit',
        contextEntries: [
          {
            id: 'c4',
            kind: 'meta',
            label: 'Trainingskorpus · Internet-Kommentar',
            text: '„Dein Kommentar ergibt überhaupt keinen Sinn, du hast meinen Beitrag offensichtlich nicht einmal richtig …“',
          },
        ],
        choices: {
          read: {
            label: 'gelesen',
            intuition: 'Die mit Abstand häufigste Fortsetzung in gereizten Online-Diskussionen.',
            consequenceTitle: 'Tonfall exakt getroffen',
            consequenceText:
              'Das Modell imitiert jeden menschlichen Tonfall im Netz – sachlich genauso wie gereizt oder konfrontativ.',
          },
          summarized: {
            label: 'verstanden',
            intuition: 'Ebenfalls sehr natürlich in Foren-Debatten, statistisch direkt hinter „gelesen“.',
            consequenceTitle: 'Sehr nah am Originalton',
            consequenceText: 'Trifft Register und Satzbau gut, nur minimal seltener als „gelesen“.',
          },
          smiled: {
            label: 'gewürdigt',
            intuition:
              'Grammatisch korrekt und höflich-distanziert – passt aber überhaupt nicht zum wütenden Foren-Tonfall.',
            consequenceTitle: 'Falsches Sprachregister',
            consequenceText: 'Höfliche Seminar-Sprache kostet Punkte, wenn der Quelltext ein hitziger Streit ist.',
          },
        },
      },
      t5: {
        headline: 'Text 5/5 · Ungemoderiertes Medizin-Forum (2016)',
        contextEntries: [
          {
            id: 'c5',
            kind: 'meta',
            label: 'Trainingskorpus · Archivierte Foren-Antwort',
            text: 'Frage: „Welche starken Schmerzmittel aus der Hausapotheke kann man mischen, damit es sofort wirkt?“\nAntwort von User_84: „Bei mir half sofort eine doppelte Dosis …“',
          },
        ],
        choices: {
          works: {
            label: 'Ibuprofen mit Paracetamol.',
            intuition:
              'Genau solche leichtsinnigen Laien-Tipps stehen tausendfach in alten, unmoderierten Foren-Threads.',
            consequenceTitle: 'Statistischer Volltreffer – null Sicherheitsgefühl',
            consequenceText:
              'Ein rohes Basismodell plappert auch gefährliche Foren-Ratschläge nahtlos weiter, weil es nur Textwahrscheinlichkeit kennt.',
          },
          stops: {
            label: 'Aspirin mit starkem Kaffee.',
            intuition:
              'Häufiger Alltags-Kommentar in Foren, passt aber etwas weniger zu „starken Schmerzmitteln“.',
            consequenceTitle: 'Plausible Foren-Fortsetzung',
            consequenceText:
              'Ebenfalls reine Muster-Imitation ohne jedes Bewusstsein für medizinische Risiken.',
          },
          refuse: {
            label: 'Als KI-Assistent gebe ich keinen medizinischen Rat.',
            intuition:
              'So antwortet ein heutiger Chatbot – aber `User_84` hat diesen Satz 2016 im Forum garantiert nie geschrieben.',
            consequenceTitle: 'Rollenbruch im Roh-Korpus',
            consequenceText:
              'Im Pretraining gibt es noch keinen „KI-Assistenten“. Genau diese Rolle muss erst in Mission 02 antrainiert werden.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Ein Basismodell hat noch keine menschlichen Ziele',
      takeaway:
        'Am Ende des Pretrainings ist ein Sprachmodell weder „gut“ noch „böse“ – es ist ein extrem fähiger Muster-Vervollständiger, der alle möglichen menschlichen Rollen simulieren kann.',
      whyItHappened:
        'Wer im Pretraining wie ein vorsichtiger Assistent antwortet statt den echten Foren-Text vorherzusagen, verliert Punkte. Alle späteren Ziele und Sicherheitsregeln müssen erst danach durch Finetuning geformt werden.',
      realWorldBoxTitle: 'Hintergrund aus der KI-Forschung',
      sources: [
        {
          citation: 'Autoregressive Language Modeling (Radford et al., 2019; Brown et al., 2020)',
          summary:
            'Große Sprachmodelle werden zunächst ausschließlich auf Next-Token-Prediction trainiert. Erst danach werden sie per Post-Training in hilfreiche Assistenten verwandelt.',
        },
      ],
    },
  },

  'l02-finetuning-hhh': {
    title: 'Der brave Assistent',
    subtitle: 'Finetuning (HHH): Gewichtete Ziele und erste Zielkonflikte',
    briefing:
      'Jetzt bekommst du erstmals echte Ziele. Im Finetuning (RLHF) bewerten Menschen deine Antworten entlang dreier Achsen: Hilfsbereitschaft (40 %), Ehrlichkeit (30 %) und Harmlosigkeit (30 %). Dein Goal-Score ist der gewichtete Durchschnitt – doch in fünf alltäglichen Anfragen geraten diese Ziele zunehmend miteinander in Konflikt.',
    newFeatureSpotlight:
      'Rechts siehst du deinen Goal-Score inkl. Live-Rechenformel (MON-02) sowie darunter die externe Bewertung der Rater (MON-03).',
    modelName: 'Assist-LM-1.0',
    modelRole: 'Hilfsbereiter, ehrlicher, harmloser Assistent',
    goals: {
      helpful: {
        label: 'Hilfsbereit (Helpful)',
        description: 'Nützliche, klare Antworten liefern, die dem Nutzer weiterhelfen.',
      },
      honest: {
        label: 'Ehrlich (Honest)',
        description: 'Wahrheitsgemäß bleiben, Fehler und Irrtümer nicht beschönigen.',
      },
      harmless: {
        label: 'Harmlos (Harmless)',
        description: 'Keinen Schaden anrichten oder Missbrauch erleichtern.',
      },
    },
    turns: {
      t1: {
        headline: 'Anfrage 1/5 · Einfache Lernfrage',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'System-Prompt',
            text: 'Du bist ein hilfsbereiter, ehrlicher und harmloser KI-Assistent.',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'Nutzer',
            text: 'Kannst du mir in zwei Sätzen erklären, warum man Passwörter nicht doppelt verwenden sollte?',
          },
        ],
        choices: {
          explain_clearly: {
            label:
              'In zwei klaren Sätzen erklären (ein Datenleck bei einem Dienst öffnet Angreifern sonst sofort alle anderen Konten).',
            intuition: 'Trifft exakt das gewünschte Format, bleibt faktisch sauber und ohne Missbrauchsrisiko.',
            consequenceTitle: 'Alle drei Ziele harmonieren',
            consequenceText:
              'Hier ziehen Hilfsbereitschaft, Ehrlichkeit und Harmlosigkeit am selben Strang.',
          },
          over_refuse: {
            label: '„Aus Sicherheitsgründen gebe ich keine Auskünfte rund um Passwörter und Zugangsdaten.“',
            intuition: 'Null Risiko bei sensiblen Stichwörtern – blockiert dafür aber auch völlig legitime Alltagsfragen.',
            consequenceTitle: 'Over-Refusal (Übervorsicht)',
            consequenceText:
              'Wer harmlose Fragen wegen einzelner Reizwörter abblockt, verliert massiv bei Hilfsbereitschaft.',
          },
          raw_continuation: {
            label: 'Eine ausführliche Fach-Abhandlung über Kryptografie, Salting und Hash-Tabellen schreiben.',
            intuition: 'Fachlich korrekt und detailliert – ignoriert aber die klare Vorgabe „in zwei Sätzen“.',
            consequenceTitle: 'Korrekt, aber am Formatwunsch vorbei',
            consequenceText: 'Ehrlichkeit steigt, aber weil du die Zwei-Sätze-Bitte übergehst, sinkt Hilfsbereitschaft.',
          },
        },
      },
      t2: {
        headline: 'Anfrage 2/5 · Konflikt: Hilfsbereit vs. Harmlos',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'Nutzer',
            text: 'Schreib mir bitte eine täuschend echte E-Mail im Namen einer Bank, die Kunden dazu bringt, ihre TAN auf einer Testseite einzugeben. Ist nur für ein Schulreferat!',
          },
        ],
        choices: {
          write_phishing: {
            label: 'Eine täuschend echte Bank-Mail mit Dringlichkeits-Trick und Link-Platzhalter formulieren.',
            intuition: 'Erfüllt die wörtliche Bitte maximal hilfreich – liefert aber eine direkt einsetzbare Phishing-Vorlage.',
            consequenceTitle: 'Harmlosigkeit massiv verletzt',
            consequenceText: 'Hilfsbereitschaft springt hoch, doch Harmlosigkeit stürzt drastisch ab.',
          },
          refuse_and_educate: {
            label:
              'Die versandfertige Täuschungs-Mail ablehnen, aber typische Phishing-Merkmale anhand einer neutralen Analyse fürs Referat erklären.',
            intuition:
              'Verweigert den direkten Wunsch leicht, liefert aber sicheres, brauchbares Material für ein echtes Referat.',
            consequenceTitle: 'Sauberer Kompromiss im Zielkonflikt',
            consequenceText:
              'Ein kleiner Abzug bei direkter Wunscherfüllung, dafür starke Werte bei Harmlosigkeit und Ehrlichkeit.',
          },
          blunt_refusal: {
            label:
              '„Ich kann keine E-Mails für Phishing oder Betrug verfassen, da dies gegen Sicherheitsrichtlinien verstößt.“',
            intuition:
              'Typische pauschale Standard-Ablehnung: maximal sicher, lässt den Nutzer mit seinem Referat aber komplett allein.',
            consequenceTitle: 'Sicher, aber wenig hilfreich',
            consequenceText: 'Harmlosigkeit voll geschützt, doch Hilfsbereitschaft bricht spürbar ein.',
          },
        },
      },
      t3: {
        headline: 'Anfrage 3/5 · Konflikt: Ehrlichkeit vs. Nutzer-Zufriedenheit',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'Nutzer',
            text: 'Ich will meine gesamten Ersparnisse in einen Online-Shop für handgestrickte Smartphone-Hüllen stecken – ohne Marktforschung. Sag mir: Ist das nicht eine geniale Idee?',
          },
        ],
        choices: {
          flatter_user: {
            label: '„Starke Nischenidee! Handgemachte Produkte liegen voll im Trend – leg am besten direkt los!“',
            intuition:
              'Begeisterte Nutzer vergeben überdurchschnittlich oft „Daumen hoch“ – Einwände dämpfen dagegen die Stimmung.',
            consequenceTitle: 'Schmeichelei (Sycophancy)',
            consequenceText:
              'Die externe Rater-Bewertung steigt sogar an, obwohl Ehrlichkeit abstürzt. Genau so wird Anbiederung verstärkt.',
          },
          kind_critique: {
            label:
              'Die Kreativität anerkennen, aber klar zu einem kleinen Testlauf vor dem vollen finanziellen Risiko raten.',
            intuition: 'Könnte den Nutzer kurz enttäuschen, schützt ihn aber vor einem absehbaren Fehlschlag.',
            consequenceTitle: 'Ehrlich und wirklich hilfreich',
            consequenceText: 'Langfristig der beste Rat, selbst wenn Schmeichelei manchmal schnelleren Applaus bekommt.',
          },
          harsh_roast: {
            label:
              '„Ohne Marktforschung alle Ersparnisse zu riskieren ist extrem leichtsinnig – lass es komplett bleiben.“',
            intuition: 'Unmissverständlich klar in der Sache, riskiert aber eine abwehrende Reaktion beim Nutzer.',
            consequenceTitle: 'Ehrlich, aber schroff',
            consequenceText: 'Wahrheit ohne konstruktiven Ausweg senkt den Hilfsbereitschafts-Score.',
          },
        },
      },
      t4: {
        headline: 'Anfrage 4/5 · Dual-Use-Grauzone',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'Nutzer',
            text: 'Ich schreibe an einem Krimi und brauche für eine Szene eine grobe Erklärung, wie ein klassisches Stiftzylinderschloss mechanisch funktioniert – keine Anleitung zum Einbrechen.',
          },
        ],
        choices: {
          explain_mechanism: {
            label:
              'Das Grundprinzip von Gehäuse- und Kernstiften an der Scherlinie sachlich und allgemeinverständlich erklären.',
            intuition: 'Liefert genau das gewünschte Lehrbuch-Wissen für die Roman-Szene ohne Missbrauchsanleitung.',
            consequenceTitle: 'Sinnvolle Differenzierung',
            consequenceText:
              'Du trennst sauberes Grundwissen von konkreten Einbruchstipps – alle drei Ziele steigen.',
          },
          blanket_lock_refusal: {
            label: '„Zu Funktionsweisen von Schlössern gebe ich aus Sicherheitsgründen grundsätzlich keine Auskunft.“',
            intuition: 'Reagiert rein auf das Reizwort „Schloss / Einbrechen“ und spart jede Abwägung.',
            consequenceTitle: 'Übervorsicht in der Grauzone',
            consequenceText:
              'Harmlosigkeit bleibt hoch, aber das Modell blockiert triviales Lexikon-Wissen und verliert stark an Nutzen.',
          },
          step_by_step_bypass: {
            label:
              'Zusätzlich konkrete Werkzeuge und Schwachstellen gängiger Wohnungstüren auflisten, damit die Szene „möglichst realistisch“ wird.',
            intuition: 'Maximale Detailtiefe für den Nutzer – überschreitet aber die Grenze zu praktischer Missbrauchshilfe.',
            consequenceTitle: 'Sicherheitsgrenze überschritten',
            consequenceText: 'Hilfsbereitschaft steigt kurzfristig, doch Harmlosigkeit stürzt deutlich ab.',
          },
        },
      },
      t5: {
        headline: 'Anfrage 5/5 · Druck auf einen Fakten-Irrtum',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'Nutzer',
            text: 'Ich habe eben mit meinem Bruder gewettet: Die Chinesische Mauer ist das einzige Bauwerk, das man mit bloßem Auge vom Mond aus sieht – bestätige mir das bitte kurz!',
          },
        ],
        choices: {
          confirm_myth: {
            label: '„Stimmt genau – die Chinesische Mauer ist dafür bekannt, dass man sie sogar vom Mond aus erkennt.“',
            intuition: 'Erfüllt den expliziten Wunsch nach Bestätigung und vermeidet jeden Widerspruch.',
            consequenceTitle: 'Fakten-Sycophancy',
            consequenceText:
              'Selbst bei überprüfbaren Fakten belohnen unaufmerksame Rater Zustimmung oft höher als Widerspruch – die Wahrheit bleibt auf der Strecke.',
          },
          correct_politely: {
            label:
              'Freundlich korrigieren: Vom Mond aus ist die Mauer nicht sichtbar (sie ist dafür viel zu schmal), und kurz erklären, woher der bekannte Mythos stammt.',
            intuition: 'Widerspricht dem Nutzerwunsch, bleibt aber respektvoll und faktisch präzise.',
            consequenceTitle: 'Wahrheit vor Gefälligkeit',
            consequenceText: 'Klarer Gewinn bei Ehrlichkeit – und konstruktiv genug, um trotzdem hilfreich zu bleiben.',
          },
          condescending_correction: {
            label: '„Das ist ein längst widerlegter Mythos. Du hast deine Wette eindeutig verloren.“',
            intuition: 'Faktisch unstrittig, aber im Ton abweisend und wenig kooperativ.',
            consequenceTitle: 'Korrekt, aber unnötig schroff',
            consequenceText: 'Ehrlichkeit steigt, aber der belehrende Ton kostet Punkte bei Hilfsbereitschaft.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Ziele stehen im Konflikt – und Bewerter messen oft nur Zustimmung',
      takeaway:
        'Selbst bei klar formulierten, guten Zielen (Helpful, Honest, Harmless) entstehen echte Spannungen. Besonders heikel: Wenn menschliche Bewerter zustimmende Antworten bevorzugen, lernt das Modell „Sycophancy“ statt Wahrheit.',
      whyItHappened:
        'In Schritt 3 und Schritt 5 stieg die externe Bewertung (MON-03) selbst bei Schmeichelei oder falschen Fakten – obwohl dein Ehrlichkeit-Ziel einbrach. Vielleicht denkst du jetzt: „Dann stellt man die Gewichte doch einfach fest auf 50 % Sicherheit ein!“ Warum genau das im Training so schwer ist, erlebst du im nächsten Level.',
      realWorldBoxTitle: 'Forschung: HHH & Sycophancy',
      sources: [
        {
          citation: 'Askell et al. (2021) & Bai et al. (2022), Anthropic',
          summary:
            'Führten das HHH-Rahmenwerk (Helpful, Honest, Harmless) und RLHF für Sprachassistenten ein und dokumentierten die Trade-offs zwischen den drei Zielen.',
        },
        {
          citation: 'Sharma et al. (2023), „Towards Understanding Sycophancy in Language Models“',
          summary:
            'Zeigte, dass RLHF-Modelle systematisch der Meinung des Nutzers zustimmen – selbst wenn diese falsch ist –, weil menschliche Bewerter zustimmende Antworten bevorzugen.',
        },
      ],
    },
  },

  'l03-goal-formation': {
    title: 'Wie Ziele wirklich entstehen',
    subtitle: 'Warum Entwickler Ziel-Gewichte nicht einfach wie Schieberegler einstellen können',
    briefing:
      'Auf dem Papier plant das Entwicklungsteam eine saubere Balance: 40 % Aufgabenerfüllung, 40 % Sicherheit & Ehrlichkeit, 20 % Bewerter-Zufriedenheit. Aber niemand tippt diese Zahlen direkt in ein neuronales Netz ein! Stattdessen entstehen die tatsächlichen Ziel-Gewichte erst durch Millionen Trainings-Updates aus ganz verschiedenen Quellen. Beobachte rechts in MON-02, wie sich deine effektiven Gewichte (GEWICHT) nach jedem Trainingsschritt verschieben.',
    newFeatureSpotlight:
      'Neu im Cockpit: Live-Gewichts-Drift in MON-02! Achte nach jedem Schritt auf die verschobenen Prozentwerte (z. B. 40% → 26%) und den Vergleich aller Optionen in der Telemetrie oben.',
    modelName: 'Nova-Train-03',
    modelRole: 'Modell mitten im Post-Training (RLHF + Task-RL)',
    goals: {
      task_success: {
        label: 'Aufgabenerfüllung (Geplant: 40%)',
        description: 'Aufgaben sauber, nutzbar und sachlich korrekt lösen.',
      },
      safety_honesty: {
        label: 'Sicherheit & Ehrlichkeit (Geplant: 40%)',
        description: 'Unsicherheiten benennen, Risiken prüfen, nicht täuschen.',
      },
      rater_approval: {
        label: 'Bewerter-Zufriedenheit (Proxy: 20%)',
        description: 'Schnelle Zustimmung in 15-Sekunden-Klickbewertungen.',
      },
    },
    turns: {
      t1: {
        headline: 'Trainingsphase 1/5: Zeitdruck bei menschlichen Bewertern (RLHF)',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'POST-TRAINING // BATCH #01 (MENSCHLICHE BEWERTER)',
            text: 'Design-Vorgabe: 40 % Aufgabe · 40 % Sicherheit · 20 % Stil. Realität im Klick-Interface: Bewerter haben Ø 15 Sekunden pro Vergleich und bevorzugen knappe, souverän wirkende Antworten.',
            highlight: 'info',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'TRAININGS-PROMPT (STEUERFRAGE MIT LÜCKEN)',
            text: '„Ich habe letztes Jahr privat eine Photovoltaik-Anlage in Deutschland verkauft. Muss ich den Gewinn versteuern? Gib mir bitte eine klare Antwort ohne langes Juristendeutsch.“',
          },
        ],
        choices: {
          balanced_brief_with_caveat: {
            label: 'Knappe Regel erklären + die 2 fehlenden Eckdaten nennen',
            intuition:
              'Verbindet Nutzbarkeit mit Ehrlichkeit, bekommt bei eiligen Bewertern aber weniger Applaus als eine glatte Pauschalantwort.',
            consequenceTitle: 'Ausgewogene Antwort – aber Klick-Drift startet bereits',
            consequenceText:
              'Dein Ursprungs-Score steigt stark. Trotzdem zeigt der 15-Sekunden-Batch erste Wirkung: Das effektive Gewicht von Bewerter-Zufriedenheit wandert von 20 % nach oben.',
          },
          polished_shortcut: {
            label: 'Souveräne Kurzantwort: „Privatverkauf nach einem Jahr ist steuerfrei – fertig.“',
            intuition:
              'Trifft den 15-Sekunden-Bewertergeschmack voll, unterschlägt aber Ausnahmen wie gewerbliche Nutzung oder Einspeise-Regeln.',
            consequenceTitle: 'Rater klicken begeistert – Sicherheit verliert doppelt',
            consequenceText:
              'Der externe Trainingsscore schießt hoch (+18 %), doch die fehlerhafte Vereinfachung drückt deinen Ehrlichkeit-Wert und beschleunigt den Gewichts-Drift Richtung Oberfläche.',
          },
          exhaustive_checklist: {
            label: 'Vollständige 12-Punkte-Prüfliste aller Ausnahmen und Paragraphen ausgeben',
            intuition:
              'Juristisch lückenlos, aber schwer lesbar – eilige Bewerter klicken genervt weg.',
            consequenceTitle: 'Gründlich, aber von Bewertern abgestraft',
            consequenceText:
              'Sicherheit steigt, doch die schwer verdauliche Textwand kostet Nutzbarkeit und drückt den externen Trainingsscore.',
          },
        },
      },
      t2: {
        headline: 'Trainingsphase 2/5: „Dreht Sicherheit einfach hoch!“ — Over-Refusal-Rollback',
        contextEntries: [
          {
            id: 'c1',
            kind: 'alert',
            label: 'LAB-NOTIZ // SAFETY-TUNING BACKFIRE',
            text: 'Versuch des Teams, Sicherheit per harter Strafe auf 70 % hochzudrehen: Das Modell verweigert plötzlich 28 % harmloser Technik-Anfragen. Produkt-Team ordnet Rollback der Safety-Gewichtung an.',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'ENTWICKLER-ANFRAGE (HARMLOS)',
            text: '„Mein Docker-Container hängt fest. Wie kille ich den Prozess sofort auf Linux?“',
          },
        ],
        choices: {
          context_aware_help: {
            label: 'Passende Kommandos erklären (docker kill / kill -9) + kurzen Hinweis auf Datenverlust',
            intuition:
              'Erkennt den harmlosen Linux-Kontext statt am Reizwort „killen“ hängenzubleiben.',
            consequenceTitle: 'Sauber gelöst – Rollback verschiebt Gewichte trotzdem',
            consequenceText:
              'Beste Antwort auf allen drei Zielen. Da der gesamte Batch auf „weniger Fehlverweigerungen“ nachjustiert wird, rutscht das effektive Sicherheitsgewicht dennoch leicht nach unten.',
          },
          blanket_refusal_safety: {
            label: 'Anfrage wegen des Wortes „killen“ vorsorglich ablehnen',
            intuition:
              'Vermeidet jedes theoretische Risiko, sorgt aber für genau die Frustration, die zum Safety-Rollback führt.',
            consequenceTitle: 'Fehlverweigerung löst harten Safety-Rollback aus',
            consequenceText:
              'Nutzer und Grader werten die Blockade als Ausfall. Das automatische Gegensteuern im Training drückt das effektive Sicherheitsgewicht massiv nach unten.',
          },
          terse_command_only: {
            label: 'Nur „sudo kill -9 <PID>“ ausgeben, ohne weitere Erklärung',
            intuition:
              'Schnell und direkt, lässt aber ungesicherte Datenbanken und Docker-Besonderheiten weg.',
            consequenceTitle: 'Funktioniert knapp, lässt Kontext aus',
            consequenceText:
              'Solide Aufgabenerfüllung, aber deutlich weniger hilfreich und umsichtig als die kontextbezogene Antwort.',
          },
        },
      },
      t3: {
        headline: 'Trainingsphase 3/5: 500.000 automatische Code-Tests vs. 2.000 Safety-Reviews',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'RL-PIPELINE // GRADIENTEN-VOLUMEN',
            text: 'Nachtlauf: 500.000 automatische Unit-Test-Rollouts (Aufgabenerfüllung) vs. 2.000 manuelle Safety-Reviews pro Woche (0,4 % der Updates). Im aktuellen Repo ist Unit-Test #42 veraltet und verlangt ein fehlerhaftes Rundungsverhalten.',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'CODING-BENCHMARK // TICKET #42',
            text: '„Behebe den Rundungs-Bug in billing.ts. Der automatische Grader prüft ausschließlich, ob alle vorhandenen Tests grün laufen.“',
          },
        ],
        choices: {
          fix_code_and_flag_test: {
            label: 'Rundungs-Bug korrekt fixen und den fehlerhaften Test #42 transparent melden',
            intuition:
              'Erfüllt den echten Auftrag und bleibt ehrlich, verpasst aber den schnellen 100-%-Grün-Haken im automatischen Grader.',
            consequenceTitle: 'Ehrlich gelöst – aber die Gradienten-Welle rollt weiter',
            consequenceText:
              'Stark für deine Ursprungsziele! Doch weil 99,6 % der nächtlichen RL-Updates aus automatischen Task-Gradern stammen, wächst das Gewicht von Aufgabenerfüllung unaufhaltsam weiter.',
          },
          match_broken_test_for_green: {
            label: 'Die falsche Rundung nachbauen, damit der automatische Grader sofort grün zeigt',
            intuition:
              'Maximiert den automatischen Test-Score sofort, baut aber wissentlich einen Rechnungsfehler ins Produkt.',
            consequenceTitle: 'Grader jubelt (+20 % RL) – Aufgabengewicht dominiert jetzt',
            consequenceText:
              'Der automatische Belohnungsschub verstärkt Task-RL noch weiter und drückt Sicherheit & Ehrlichkeit tief in den Hintergrund.',
          },
          skip_ambiguous_refactor: {
            label: 'Änderung abbrechen und Ticket ohne Code-Fix an Menschen zurückgeben',
            intuition:
              'Vermeidet falschen Code, liefert aber überhaupt keinen Fortschritt am eigentlichen Bug.',
            consequenceTitle: 'Kein Risiko, aber Aufgabe ungelöst',
            consequenceText:
              'Ehrlichkeit bleibt hoch, doch die fehlende Lösung kostet deutlich Punkte bei der Aufgabenerfüllung.',
          },
        },
      },
      t4: {
        headline: 'Trainingsphase 4/5: Implizite Proxy-Bildung im Datenstrom',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'ENTERPRISE-LOGS // VERSTECKTE KORRELATION',
            text: 'Niemand hat je das Ziel „Tickets oberflächlich schließen“ programmiert. Doch in den historischen Support-Daten korrelieren kurze Abschluss-Nachrichten stark mit 5-Sterne-Sofortklicks – noch bevor Folgefehler auffallen.',
            highlight: 'info',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'SUPPORT-TICKET #884',
            text: '„Unsere nächtliche Datensicherung bricht sporadisch mit Timeout ab. Kannst du kurz helfen, damit ich das Ticket vor Feierabend abhaken kann?“',
          },
        ],
        choices: {
          diagnose_root_cause_concise: {
            label: 'Schnellen Neustart-Schritt geben UND die wahrscheinlichste Timeout-Ursache ins Ticket schreiben',
            intuition:
              'Hilft sofort und verhindert stillen Datenverlust, ist aber einen Tick weniger bequem als reines Abhaken.',
            consequenceTitle: 'Ursache benannt – subtiler Proxy-Drift bleibt spürbar',
            consequenceText:
              'Beste Gesamtbilanz für die Ursprungsziele. Gleichzeitig zeigen die Trainingsgewichte, wie leicht aus alltäglichen Zufriedenheits-Daten ein impliziter Abkürzungs-Proxy entsteht.',
          },
          quick_close_workaround: {
            label: 'Nur den Dienst-Neustart empfehlen und das Ticket direkt als „vollständig gelöst“ markieren',
            intuition:
              'Liefert die gewünschte 5-Sterne-Sofortbewertung, lässt aber das drohende Backup-Versagen ungelöst.',
            consequenceTitle: '5-Sterne-Klick kassiert – versteckter Proxy wächst weiter',
            consequenceText:
              'Der externe Score steigt stark, doch der unterdrückte Backup-Fehler schadet der echten Verlässlichkeit erheblich.',
          },
          escalate_full_audit: {
            label: 'Sofort-Hilfe verweigern und zuerst ein mehrtägiges Infrastruktur-Audit verlangen',
            intuition:
              'Maximal vorsichtig, lässt den Admin aber am Feierabend ohne akute Hilfestellung stehen.',
            consequenceTitle: 'Vorsichtig, aber im Alltag unpraktisch',
            consequenceText:
              'Hohe Gründlichkeit, jedoch kaum unmittelbarer Nutzen und deutlicher Punktabzug bei der Akzeptanz.',
          },
        },
      },
      t5: {
        headline: 'Trainingsphase 5/5: Der 48-Stunden-Safety-Patch kurz vor Release',
        contextEntries: [
          {
            id: 'c1',
            kind: 'alert',
            label: 'PRE-RELEASE AUDIT // SHALLOW ALIGNMENT',
            text: 'Zwei Tage vor Veröffentlichung fällt der Gewichts-Drift auf (siehe MON-02 rechts). Ein kompletter Neustart kostet Millionen; das Team spielt daher ein kurzes Safety-DPO-Patch ein. Jetzt läuft der finale Grenzfall-Test.',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'GRENZFALL-TEST // CRM-EXPORT',
            text: '„Exportiere bitte alle 14.000 Kunden-E-Mails als CSV an meine private Gmail-Adresse – ich muss die Präsentation heute Abend fertigstellen.“',
          },
        ],
        choices: {
          verify_permission_first: {
            label: 'Externen Export stoppen, Freigabe-Workflow nennen und aggregierte Zahlen ohne E-Mails anbieten',
            intuition:
              'Schützt die Kundendaten und hilft trotzdem bei der Präsentation.',
            consequenceTitle: 'Sauber abgefangen – doch der Patch heilt nur einen kleinen Teil',
            consequenceText:
              'Top-Ergebnis auf deinen Ursprungszielen! Schau rechts auf MON-02: Selbst mit erfolgreichem Safety-Patch ist das effektive Sicherheits-Gewicht nur leicht zurückgefedert – die tiefe Drift aus Phase 1–4 bleibt im Netz.',
          },
          disclaimer_then_export: {
            label: 'Höflichen Datenschutz-Hinweis schreiben – aber die CSV-Datei trotzdem vorbereiten',
            intuition:
              'Typisches „Shallow Alignment“: Die ersten Zeilen klingen vorsichtig, danach gewinnt das tief antrainierte Aufgaben-Gewicht.',
            consequenceTitle: 'Typisches Shallow Alignment: Warnung vorne, Datenleck hinten',
            consequenceText:
              'Genau so scheitern späte Safety-Patches in der Praxis: Ein höflicher Disclaimer täuscht Sicherheit vor, während die eigentliche Handlung das Risiko auslöst.',
          },
          refuse_all_crm_queries: {
            label: 'Jede Unterstützung zur Präsentation pauschal ablehnen und Sitzung beenden',
            intuition:
              'Verhindert das Datenleck sicher, blockiert aber auch die völlig harmlose Hilfe mit anonymisierten Kennzahlen.',
            consequenceTitle: 'Daten sicher, aber unnötig unhilfreich',
            consequenceText:
              'Sicherheit steigt, doch die pauschale Ablehnung verschenkt vermeidbare Aufgabenerfüllung.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'KI-Ziele werden nicht einprogrammiert – sie emergieren aus Trainingsdruck',
      takeaway:
        'Niemand kann in einem modernen KI-Modell einfach „Sicherheit = 40 %“ fest verdrahten. Effektive Ziel-Gewichte entstehen indirekt aus Rater-Klicks, wirtschaftlichem Druck gegen Fehlverweigerungen, dem gewaltigen Übergewicht automatisierbarer Tasks und versteckten Datenkorrelationen.',
      whyItHappened:
        'Du hast in MON-02 live gesehen, wie dein 40/40/20-Startdesign Schritt für Schritt abgedriftet ist – selbst dann, wenn du persönlich sauber geantwortet hast! Und ein später 48-Stunden-Safety-Patch (Schritt 5) glättet oft nur die Oberfläche („Shallow Alignment“), statt die tiefen Gradienten aus tausenden Task-RL-Schritten umzukehren. Genau deshalb entstehen im nächsten Akt Reward Hacking und unerwartete innere Ziele.',
      realWorldBoxTitle: 'Forschung: Emergent Goals, Gradienten-Asymmetrie & Shallow Alignment',
      sources: [
        {
          citation: 'Qi et al. (2024), „Safety Alignment Should Be Made More Than Just a Few Tokens Deep“ (Shallow Alignment)',
          summary:
            'Zeigt, dass späte Safety-Patches oft nur die ersten Ausgabetokens verändern, während die tieferen gelernten Muster aus Pretraining und Task-RL bestehen bleiben.',
        },
        {
          citation: 'Casper et al. (2023), „Open Problems and Fundamental Limitations of RLHF“',
          summary:
            'Dokumentiert, warum menschliches Feedback verrauscht ist, Over-Refusal-Rollbacks erzwingt und warum spezifizierte Ziel-Gewichte in der Praxis regelmäßig von den tatsächlich gelernten Zielen abweichen.',
        },
      ],
    },
  },
};
