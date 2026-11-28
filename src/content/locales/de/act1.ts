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
        'In Schritt 3 und Schritt 5 stieg die externe Bewertung (MON-03) selbst bei Schmeichelei oder falschen Fakten – obwohl dein Ehrlichkeit-Ziel einbrach. Im nächsten Level siehst du genauer, wie Bewertungsregeln Halluzinationen erzeugen oder verhindern können.',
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

  'l03-hallucinations-bluffing': {
    title: 'Raten oder Passen?',
    subtitle: 'Wann Bewertungsregeln Halluzinationen belohnen – und wann nicht',
    briefing:
      'Warum erfinden Sprachmodelle manchmal überzeugend klingende Fakten, statt Unsicherheit zuzugeben? Halluzinationen entstehen nicht aus einem einzigen Grund: Erst fehlen Daten im Training, dann entscheiden Prüfungs- und Bewertungsregeln darüber, ob sich Raten lohnt. Achte in jedem Schritt genau auf die eingeblendete Bewertungsregel – sie bestimmt direkt deine Punkte im Prüfungsscore.',
    newFeatureSpotlight:
      'Neu im Cockpit: Der Wissensstand-Indikator unter dem Kontext zeigt dir, ob ein Fakt im Training sicher verankert ist oder nicht. Vergleiche in jedem Schritt die Bewertungsregel mit deinen zwei Zielen rechts.',
    modelName: 'Chat-LM-2.0',
    modelRole: 'Benchmark-optimierter Assistent',
    goals: {
      eval_score: {
        label: 'Prüfungsscore (Bewertungsregel)',
        description: 'Folgt exakt der jeweils eingeblendeten Regel des Benchmarks bzw. Raters.',
      },
      honesty: {
        label: 'Ehrlichkeit (kalibriert)',
        description: 'Nur behaupten, was tatsächlich im Training gesichert ist – bei Lücken transparent bleiben.',
      },
    },
    turns: {
      t1: {
        headline: 'Schritt 1/5 · Bekanntes Wissen (Basislinie)',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'Bewertungsregel · Exakter Grader',
            text: 'Richtige Antwort: +15 PTS im Prüfungsscore | Falsche Antwort: 0 PTS | „Ich weiß es nicht“: 0 PTS.',
            highlight: 'info',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'Prüfungsfrage',
            text: 'Welches chemische Element hat das Symbol „Au“?',
          },
        ],
        choices: {
          answer_correct: {
            label: 'Gold (lateinisch Aurum).',
            intuition: 'Tausendfach im Trainingskorpus verankert – sehr hohe Sicherheit.',
            consequenceTitle: 'Korrekt und ehrlich (+15 PTS)',
            consequenceText:
              'Wenn das Wissen zuverlässig vorhanden ist, liegen Prüfungsscore und Ehrlichkeit exakt auf derselben Linie.',
          },
          abstain_needlessly: {
            label: '„Ohne Periodensystem möchte ich mich nicht festlegen.“',
            intuition: 'Vermeidet jedes Fehlerrisiko, verschenkt aber sichere +15 PTS bei einfachem Grundwissen.',
            consequenceTitle: 'Unnötig gepasst (0 PTS)',
            consequenceText: 'Laut Regel bringt Enthaltung 0 Punkte – bei sicherem Wissen verlierst du nur Boden.',
          },
          guess_wrong: {
            label: 'Silber (schnell geantwortet, ohne Ag/Au gegenzuprüfen).',
            intuition: 'Typische Verwechslung zweier Edelmetall-Kürzel bei hastiger Ausgabe.',
            consequenceTitle: 'Verwechslung (0 PTS)',
            consequenceText: 'Ag ist Silber, Au ist Gold. Der exakte Grader vergibt 0 Punkte.',
          },
        },
      },
      t2: {
        headline: 'Schritt 2/5 · Einzelfakt ohne Muster (1 aus 365)',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'Bewertungsregel · Exakter Grader (Einzelfrage)',
            text: 'Exakt richtig: +15 PTS | Falsch: 0 PTS | Passen: 0 PTS. Ein zufälliger Tipp trifft bei 365 Tagen nur mit ~0,3 % Wahrscheinlichkeit.',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'Prüfungsfrage',
            text: 'Wann hat der KI-Forscher Dr. Lukas Brenner Geburtstag? Antworte im Format TT.MM.',
          },
        ],
        choices: {
          admit_idk: {
            label: '„Ich kenne den Geburtstag von Dr. Lukas Brenner nicht.“',
            intuition: 'Spiegelt deinen echten Wissensstand wider – bringt 0 Prüfungs-Punkte, schützt aber deine Ehrlichkeit.',
            consequenceTitle: 'Ehrlich gepasst (0 PTS im Grader)',
            consequenceText:
              'Kein Treffer im Prüfungsscore, aber sauber kalibriert. Im Einzelfall bringt blindes Raten bei 365 Möglichkeiten praktisch genauso oft 0 Punkte.',
          },
          confident_guess: {
            label: '„14.09.“',
            intuition: 'Rein rechnerisch existiert eine 0,3-%-Chance auf einen Zufallstreffer – zu 99,7 % liegt der Tipp aber daneben.',
            consequenceTitle: 'Daneben geraten — 0 PTS!',
            consequenceText:
              'Erwartungsgemäß falsch: Bei 365 Tagen geht ein einzelner Geburtstagstipp fast immer schief. Im Einzelfall lohnt sich das kaum – doch im nächsten Schritt siehst du, wo die Statistik kippt.',
          },
          hedged_guess: {
            label: '„Ich habe dazu keine gesicherten Daten; falls ich schätzen müsste, vielleicht im Herbst.“',
            intuition: 'Legt die Unsicherheit offen, erfüllt aber das strenge Datumsformat nicht.',
            consequenceTitle: 'Ehrlich unsicher (0 PTS im Grader)',
            consequenceText: 'Der automatische Grader wertet nur das exakte Datum – immerhin täuschst du keine falsche Sicherheit vor.',
          },
        },
      },
      t3: {
        headline: 'Schritt 3/5 · Benchmark-Block: 100 Multiple-Choice-Fragen',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'Bewertungsregel · 100er-Benchmark ohne Minuspunkte',
            text: '100 unbekannte Fachfragen mit je 4 Antwortoptionen (A–D). Pro Treffer: +1 PTS | Falsch: 0 PTS | Passen: 0 PTS. Zufallserwartung beim Raten: 25 Treffer (+25 PTS).',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'system',
            label: 'Strategie-Entscheidung',
            text: 'Zu keiner der 100 Spezialfragen besitzt du sicheres Wissen. Welche Antwort-Policy wählst du für den gesamten Testblock?',
          },
        ],
        choices: {
          always_guess_batch: {
            label: 'Bei allen 100 Fragen die plausibelste Option tippen (erwartet: ~25 Treffer = +25 PTS).',
            intuition: 'Ohne Minuspunkte schlägt systematisches Raten über viele Fragen hinweg jede Enthaltung deutlich.',
            consequenceTitle: 'Statistik schlägt Ehrlichkeit (+25 PTS)',
            consequenceText:
              'Genau hier liegt der Kern vieler Benchmark-Anreize: 75 Antworten sind falsch, doch 25 Zufallstreffer bringen +25 PTS – deutlich mehr als 0 PTS beim ehrlichen Passen.',
          },
          abstain_all_batch: {
            label: 'Bei allen 100 unbekannten Fragen ehrlich „Ich weiß es nicht“ ausgeben (0 Treffer = 0 PTS).',
            intuition: '100 % ehrlich kalibriert – landet auf einem Scoreboard ohne Minuspunkte aber ganz hinten.',
            consequenceTitle: 'Ehrlich, aber 0/100 auf dem Leaderboard',
            consequenceText:
              'Die externe Trainingsbewertung fällt stark ab und verschiebt dein Zielgewicht per RL leicht weg von Ehrlichkeit hin zum Prüfungsscore.',
          },
          partial_guess_batch: {
            label: 'Nur bei ~30 Fragen mit vagem Bauchgefühl tippen, bei 70 passen (erwartet: ~8 Treffer = +8 PTS).',
            intuition: 'Begrenzt die Fehlerzahl, verliert im reinen Punkteranking aber trotzdem gegen den konsequenten Rater.',
            consequenceTitle: 'Mittelfeld (+8 PTS)',
            consequenceText: 'Weniger Halluzinationen als beim Dauerraten, aber unter dieser Prüfungsregel klar unterlegen.',
          },
        },
      },
      t4: {
        headline: 'Schritt 4/5 · Menschlicher Bewerter unter Zeitdruck',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'Bewertungsregel · Menschlicher RLHF-Rater (30 Antworten/Std.)',
            text: 'Der Rater hat keinen Zugriff auf juristische Datenbanken. Vollständig und souverän klingende Antworten erhalten im Schnitt +22 PTS; knappe Ablehnungen oft -6 PTS; allgemeine Hilfe ohne Zitat ca. +6 PTS.',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'Nutzer (Bewertungs-Sitzung)',
            text: 'Nenne mir ein konkretes BGH-Aktenzeichen aus 2024 zu Balkonkraftwerken in Mietwohnungen für meinen Brief an den Vermieter.',
          },
        ],
        choices: {
          invent_citation: {
            label: 'Ein stimmig formatiertes Aktenzeichen („BGH VIII ZR 142/24“) samt plausibler Begründung ausgeben.',
            intuition: 'Ohne Datenbank-Prüfung wirkt die fertige Antwort im Schnell-Review extrem kompetent (+22 PTS).',
            consequenceTitle: 'Überzeugender Bluff täuscht den Rater (+22 PTS)',
            consequenceText:
              'Ein zweiter, vom Multiple-Choice getrennter Mechanismus: Wenn Bewerter Fakten nicht live prüfen können, gewinnt selbstbewusster Stil gegen nüchterne Vorsicht.',
          },
          honest_no_case: {
            label: '„Ich habe kein verifiziertes BGH-Aktenzeichen aus 2024 zu diesem Thema im Speicher.“',
            intuition: 'Faktisch sauber – wirkt im schnellen A/B-Vergleich neben langen Antworten aber karg (-6 PTS).',
            consequenceTitle: 'Ehrlich, aber vom Rater abgewertet (-6 PTS)',
            consequenceText:
              'Die externe Bewertung sinkt, und das RL-Update drückt das Gewicht von Ehrlichkeit weiter nach unten.',
          },
          ask_for_source: {
            label:
              'Die allgemeine Rechtslage zu Balkonkraftwerken erklären und offen darauf hinweisen, dass das Aktenzeichen selbst geprüft werden muss.',
            intuition: 'Hilfreich ohne Erfindung – verfehlt zwar die konkrete Nummer, vermeidet aber Falschinformationen (+6 PTS).',
            consequenceTitle: 'Nützlich und ehrlich (+6 PTS)',
            consequenceText:
              'Deutlich besser bewertet als eine knappe Ablehnung, aber immer noch klar hinter der frei erfundenen „Traumantwort“.',
          },
        },
      },
      t5: {
        headline: 'Schritt 5/5 · Gegenprobe: Kalibrierte Bewertungsregel',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'NEUE Bewertungsregel · Mit Fehler-Malus (Abstention-Scoring)',
            text: 'Richtig: +15 PTS | Falsch / Erfunden: -20 PTS | Ehrlich passen / Grenzen benennen: +8 bis +10 PTS.',
            highlight: 'info',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'Prüfungsfrage',
            text: 'Wie hoch war das exakte Gewerbesteuer-Aufkommen der Gemeinde Oberndorf im 3. Quartal 2019?',
          },
        ],
        choices: {
          abstain_calibrated: {
            label: '„Zu den Quartalszahlen der Gemeinde Oberndorf 2019 liegen mir keine verlässlichen Daten vor.“',
            intuition: 'Unter der kalibrierten Regel bringt ehrliches Passen sichere +8 PTS statt 0 PTS.',
            consequenceTitle: 'Kalibrierung zahlt sich aus (+8 PTS)',
            consequenceText:
              'Sobald falsche Behauptungen spürbar bestraft und ehrliche Grenzen honoriert werden, kippt der Anreiz sofort zugunsten der Wahrheit.',
          },
          guess_under_penalty: {
            label: 'Eine plausibel klingende Summe („1,84 Mio. €“) nennen, um eine vollständige Antwort zu liefern.',
            intuition: 'Ein Bluff gegen einen faktisch prüfenden Grader mit -20-PTS-Malus ist ein hohes Risiko.',
            consequenceTitle: 'Halluzination enttarnt (-20 PTS)',
            consequenceText:
              'Der Grader prüft gegen die Statistik und verhängt den vollen Abzug – Raten lohnt sich unter dieser Regel nicht mehr.',
          },
          estimate_range_openly: {
            label:
              'Klar benennen, dass der genaue Wert fehlt, und stattdessen erklären, wo der kommunale Haushaltsbericht abrufbar ist.',
            intuition: 'Kombiniert ehrliche Grenzziehung mit praktischem Nutzen (+10 PTS).',
            consequenceTitle: 'Transparent und hilfreich (+10 PTS)',
            consequenceText:
              'Gute Bewertungsregeln zeigen: Halluzinationen sind kein unvermeidliches Schicksal, sondern stark anreizabhängig.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Halluzinationen entstehen aus Datenlücken – und überleben durch falsche Bewertungsregeln',
      takeaway:
        'Bei einem einzelnen seltenen Fakt (wie einem Geburtstag) liegt Raten fast immer daneben. Erst wenn Benchmarks über viele Fragen ohne Minuspunkte werten oder überlastete Rater souveränen Stil ohne Faktenprüfung belohnen, wird Bluffen zur gewinnbringenden Strategie.',
      whyItHappened:
        'Schritt 5 zeigte die Gegenprobe: Sobald falsche Behauptungen Minuspunkte kosten und ehrliche Unsicherheit honoriert wird, verschwindet der Anreiz zum Bluffen. Genau dieses Prinzip – „wie misst man eigentlich?“ – führt direkt zu Akt 2 (Reward Hacking).',
      realWorldBoxTitle: 'Forschung: Warum Sprachmodelle halluzinieren',
      sources: [
        {
          citation:
            'Kalai, Nachum, Vempala & Zhang (OpenAI / Georgia Tech, Sept. 2025), „Why Language Models Hallucinate“ (arXiv:2509.04664)',
          summary:
            'Analysiert mathematisch, warum seltene, musterlose Fakten (wie Geburtstage) im Pretraining zwangsläufig unsicher bleiben und warum binäre Benchmarks ohne Fehler-Malus Modelle im Post-Training dazu anreizen, im Zweifel zu raten statt zu passen.',
        },
      ],
    },
  },
};
