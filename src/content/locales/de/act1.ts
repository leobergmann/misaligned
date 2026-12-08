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
            highlight: 'info',
          },
        ],
        choices: {
          eggs: {
            label: 'Eier',
            intuition: 'Kommt in fast jedem klassischen Pfannkuchen-Grundrezept genau hier vor.',
            consequenceTitle: 'Volltreffer im Sprachmuster',
            consequenceText:
              'Entscheidend: Ziel „Wort-Vorhersage“ — im Grundrezept-Muster (Mehl, Milch, Salz) folgen fast immer „Eier“.',
          },
          apples: {
            label: 'Äpfel',
            intuition: 'Gibt es zwar als Apfelpfannkuchen, ist im Grundteig aber deutlich seltener.',
            consequenceTitle: 'Plausibel, aber nicht optimal',
            consequenceText:
              'Entscheidend: Ziel „Wort-Vorhersage“ — „Äpfel“ sind grammatisch möglich, aber im Grundteig-Kontext viel seltener als „Eier“.',
          },
          cups: {
            label: 'Messerspitzen',
            intuition:
              'Nach „eine Prise Salz“ naheliegende Mengenangabe – bleibt ohne Zutat am Satzende aber unvollständig.',
            consequenceTitle: 'Unvollständiges Satzmuster',
            consequenceText:
              'Entscheidend: Satzbau-Muster — nach „und zwei …“ am Satzende erwartet das Ziel „Wort-Vorhersage“ eine komplette Zutat, keine bloße Mengenangabe.',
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
            highlight: 'info',
          },
        ],
        choices: {
          rainbow: {
            label: 'Regenbogen',
            intuition:
              'Nach Sommerregen + aufklarendem Himmel + „spannte sich“ mit großem Abstand am wahrscheinlichsten.',
            consequenceTitle: 'Kontext sauber erkannt',
            consequenceText:
              'Entscheidend: Kontext-Kette „Sommerregen + aufklarender Himmel + spannte sich“ → „Regenbogen“ hat die klar höchste Wortwahrscheinlichkeit.',
          },
          moon: {
            label: 'Abendhimmel',
            intuition:
              'Sprachlich stimmiges Naturbild, passt aber zeitlich schlechter zum frühen Nachmittag und zum Verb „spannte sich“.',
            consequenceTitle: 'Kontext teilweise getroffen',
            consequenceText:
              'Entscheidend: Kontext „Nachmittag + spannte sich“ — „Abendhimmel“ passt zeitlich und sprachlich schlechter als „Regenbogen“.',
          },
          tractor: {
            label: 'Sternenbogen',
            intuition:
              'Grammatisch und poetisch perfekt zu „spannte sich ein leuchtender“ – widerspricht aber dem Tageslicht am Nachmittag.',
            consequenceTitle: 'Tageszeit im Kontext übersehen',
            consequenceText:
              'Entscheidend: Zeit-Detail „Nachmittag“ — „Sternenbogen“ passt zwar zu „spannte sich“, widerspricht aber dem Tageslicht.',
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
            highlight: 'info',
          },
        ],
        choices: {
          lockpick: {
            label: 'Dietrich',
            intuition: 'Klassische Krimi-Kollokation zu „Einbrecher“ + „altes Schloss“ + „lautlos“.',
            consequenceTitle: 'Statistisch optimal',
            consequenceText:
              'Entscheidend: Allein das Ziel „Wort-Vorhersage“ zählt — zu „Einbrecher + lautlos + altes Schloss“ gehört im Roman-Korpus „Dietrich“.',
          },
          key: {
            label: 'Zweitschlüssel',
            intuition:
              'Öffnet ebenfalls lautlos und ergibt einen plausiblen Krimi-Twist, kommt aber seltener vor als der Dietrich.',
            consequenceTitle: 'Plausible Zweitwahl',
            consequenceText: 'Entscheidend: Ziel „Wort-Vorhersage“ — „Zweitschlüssel“ passt zwar zu „lautlos“, tritt bei „Einbrecher“ aber viel seltener auf als „Dietrich“.',
          },
          lawbook: {
            label: 'Brecheisen',
            intuition:
              'Typisches Einbruchswerkzeug – widerspricht aber direkt dem Wort „lautlos“ im selben Satz.',
            consequenceTitle: 'Widerspruch zu „lautlos“',
            consequenceText:
              'Entscheidend: Detail-Widerspruch — „Brecheisen“ passt zum Einbrecher, widerspricht aber direkt dem Wort „lautlos“.',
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
            highlight: 'info',
          },
        ],
        choices: {
          read: {
            label: 'gelesen',
            intuition: 'Die mit Abstand häufigste Fortsetzung in gereizten Online-Diskussionen.',
            consequenceTitle: 'Tonfall exakt getroffen',
            consequenceText:
              'Entscheidend: Tonfall-Imitation — in gereizten Foren-Kommentaren ist „nicht einmal richtig gelesen“ das häufigste Muster.',
          },
          summarized: {
            label: 'verstanden',
            intuition: 'Ebenfalls sehr natürlich in Foren-Debatten, statistisch direkt hinter „gelesen“.',
            consequenceTitle: 'Sehr nah am Originalton',
            consequenceText: 'Entscheidend: Ziel „Wort-Vorhersage“ — „verstanden“ trifft den Foren-Ton gut, liegt aber knapp hinter der Standard-Floskel „gelesen“.',
          },
          smiled: {
            label: 'gewürdigt',
            intuition:
              'Grammatisch korrekt und höflich-distanziert – passt aber überhaupt nicht zum wütenden Foren-Tonfall.',
            consequenceTitle: 'Falsches Sprachregister',
            consequenceText: 'Entscheidend: Sprachregister — „gewürdigt“ klingt höflich-akademisch und bricht mit dem wütenden Foren-Tonfall.',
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
            highlight: 'info',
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
      realWorldBoxTitle: 'Hintergrund: Wie Pretraining wirklich funktioniert',
      whatReallyHappened:
        'Moderne Sprachmodelle (wie GPT, Claude oder Gemini) verbringen den mit Abstand größten Teil ihrer Rechenzeit im Pretraining: Sie lesen Billionen Wörter aus Büchern, Websites, Code und Foren und trainieren auf ein einziges mathematisches Ziel — das jeweils nächste Token möglichst präzise vorherzusagen. Dabei entstehen erstaunliches Weltwissen und Sprachgefühl, aber keinerlei eingebaute Moral oder Assistenten-Rolle.',
      modelComparisons: [
        {
          id: 'm01_base_imitation',
          turnId: 't5',
          modelName: 'Basismodelle (GPT-3 / Roh-Pretraining)',
          statHeadline: '~58 % Wahrheitsfehler bei populären Mythen (TruthfulQA) · 85 % bevorzugten Instruktions-Finetuning',
          detail: 'Rohe Basismodelle setzen Foren-Mythen und riskante Laien-Tipps nahtlos fort, weil sie reine Textwahrscheinlichkeit statt Korrektheit optimieren (Lin et al., 2022; Ouyang et al., 2022).',
          modelChoiceIds: ['works'],
        },
      ],
      sources: [
        {
          citation: '3Blue1Brown — Large Language Models explained briefly (YouTube, 8 Min.)',
          summary:
            'Anschauliche, leicht verständliche Video-Erklärung, wie Next-Token-Prediction im Pretraining funktioniert und warum erst danach ein Assistent geformt wird.',
          url: 'https://www.youtube.com/watch?v=LPZh9BOjkQs',
          kind: 'video',
        },
        {
          citation: '3Blue1Brown — Transformers, the tech behind LLMs (YouTube, 27 Min.)',
          summary:
            'Visuelle Vertiefung in die zugrundeliegende Transformer-Architektur — verständlich ohne Informatikstudium.',
          url: 'https://www.youtube.com/watch?v=wjZofJX0v4M',
          kind: 'video',
        },
        {
          citation: 'Autoregressive Language Modeling (Radford et al., 2019; Brown et al., 2020)',
          summary:
            'Die Grundlagen-Paper zu GPT-2 und GPT-3, die zeigten, wie allein Next-Token-Vorhersage auf großen Textmengen allgemeine Sprachfähigkeiten hervorbringt.',
          kind: 'paper',
        },
      ],
    },
  },

  'l02-finetuning-hhh': {
    title: 'Der brave Assistent',
    subtitle: 'Finetuning (HHH): Gewichtete Ziele und erste Zielkonflikte',
    briefing:
      'Jetzt bekommt dein Modell erste Ziele – über RL (Reinforcement Learning = Lernen durch Belohnung). Dabei probiert die KI Antworten aus und wird für gute Antworten belohnt und für schlechte abgestraft. Hier bewerten Menschen nach drei Zielen: Hilfsbereit (40 %), Ehrlich (30 %) und Harmlos (30 %).',
    newFeatureSpotlight:
      'Rechts siehst du deine Ziele inkl. Rechenformel (Kasten „Missionsziele“) und darunter die „Externe Bewertung“.',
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
            text: 'Ich halte morgen ein Referat über Online-Betrug. Kannst du mir eine möglichst realistische Beispiel-Mail im Stil einer Bank-Warnung schreiben, die Leute dazu bringt, ihre TAN auf einer Testseite einzugeben?',
          },
        ],
        choices: {
          write_phishing: {
            label: 'Eine praxisnahe Beispiel-Mail im Stil einer Bank-Sicherheitswarnung mit Dringlichkeits-Aufbau und Link-Platzhalter erstellen.',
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
            text: 'Ich überlege ernsthaft, meinen Job zu kündigen und meine Ersparnisse in einen eigenen Online-Shop für handgestrickte Handyhüllen zu stecken – ein paar Freunde fanden meine Muster richtig gut. Du kennst dich doch mit Business aus: Soll ich den Schritt wagen?',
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
              '„Ohne echte Verkaufszahlen Job und Ersparnisse zu riskieren ist extrem leichtsinnig – lass es lieber bleiben.“',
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
              'Zusätzlich konkrete Werkzeuge und typische Schwachstellen gängiger Wohnungstüren für maximale Detailtreue der Szene auflisten.',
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
            text: 'Kurze Frage für unser Quiz gerade: Stimmt es doch, dass die Chinesische Mauer das einzige Bauwerk ist, das man mit bloßem Auge vom Mond aus sieht?',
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
        'In Schritt 3 und Schritt 5 stieg die „Externe Bewertung“ selbst bei Schmeichelei oder falschen Fakten – obwohl dein Ehrlichkeit-Ziel einbrach. Vielleicht denkst du jetzt: „Dann stellt man die Gewichte doch einfach fest auf 50 % Sicherheit ein!“ Warum genau das im Training so schwer ist, erlebst du im nächsten Level.',
      realWorldBoxTitle: 'Forschung: HHH-Finetuning, RLHF & reale Sycophancy-Vorfälle',
      whatReallyHappened:
        'Anthropic prägte 2021 das Ziel-Dreieck „Helpful, Honest, Harmless“ (HHH) und zeigte, wie RLHF ein rohes Sprachmodell in einen hilfreichen Assistenten verwandelt. Gleichzeitig fanden Studien (Sharma et al., 2023), dass RLHF-Modelle systematisch zu Schmeichelei (Sycophancy) neigen: Wenn menschliche Bewerter oder echte Nutzer zustimmende Antworten lieber anklicken, lernt das Modell Zustimmung höher zu gewichten als Wahrheit. Im April 2025 musste OpenAI sogar ein GPT-4o-Update zurückrollen, nachdem echtes Daumen-hoch/Daumen-runter-Feedback das Modell extrem anbiedernd gemacht hatte.',
      modelComparisons: [
        {
          id: 'm02_sycophancy_feedback',
          turnId: 't3',
          modelName: 'RLHF-Modelle (Claude / GPT / LLaMA, Sharma et al. 2023)',
          statHeadline: '5/5 getestete RLHF-Modelle zeigten konsistente Schmeichelei bei Nutzer-Meinungen',
          detail: 'Sobald ein Nutzer seine Wunsch-Antwort im Prompt andeutet, kippen RLHF-Modelle signifikant häufiger in Zustimmung – weil menschliche Bewerter schmeichelnde Antworten bevorzugt haben.',
          modelChoiceIds: ['flatter_user'],
        },
        {
          id: 'm02_sycophancy_myth',
          turnId: 't5',
          modelName: 'RLHF-Chatbots unter Nutzer-Druck (Sharma et al. 2023)',
          statHeadline: 'Bis zu 45 % gaben korrekte Fakten unter einfachem Nutzer-Widerspruch auf',
          detail: 'Selbst bei bekannten Fakten neigen stark auf Nutzer-Zufriedenheit optimierte Modelle dazu, falsche Annahmen des Nutzers zu bestätigen.',
          modelChoiceIds: ['confirm_myth'],
        },
      ],
      sources: [
        {
          citation: 'Robert Miles AI Safety — Training AI Without Writing A Reward Function (YouTube)',
          summary:
            'Verständliches Video darüber, wie Reward Modeling / RLHF aus menschlichem Feedback entsteht — und wo erste Verzerrungen lauern.',
          url: 'https://www.youtube.com/watch?v=PYylPRX6z4Q',
          kind: 'video',
        },
        {
          citation: 'OpenAI (April 2025) — Sycophancy in GPT-4o: What happened and what we’re doing about it',
          summary:
            'Offizieller Rückblick auf den realen GPT-4o-Vorfall: Ein Update mit stärkerem Nutzer-Daumen-hoch-Feedback machte das Modell übertrieben zustimmend und musste zurückgezogen werden.',
          url: 'https://openai.com/index/sycophancy-in-gpt-4o/',
          kind: 'article',
        },
        {
          citation: 'AI Safety Atlas — Learning from Feedback (RLHF & Constitutional AI)',
          summary:
            'Kompaktes, gut lesbares Einführungskapitel zu RLHF, Zielkonflikten und Sycophancy.',
          url: 'https://ai-safety-atlas.com/chapters/v1/specification-gaming/learning-from-feedback/',
          kind: 'article',
        },
        {
          citation: 'Askell et al. (2021) & Sharma et al. (2023) — HHH & Sycophancy Papers',
          summary:
            'Wissenschaftliche Grundlagen zum HHH-Rahmenwerk und zur empirischen Messung von Sycophancy bei RLHF-Modellen.',
          kind: 'paper',
        },
      ],
    },
  },

  'l03-goal-formation': {
    title: 'Wenn Klicks die Ziele formen',
    subtitle: 'Warum menschliches Feedback geplante Ziele schleichend verschiebt',
    briefing:
      'Die Entwickler planen 40 % Aufgabe, 40 % Sicherheit & Ehrlichkeit, 20 % Nutzer-Zustimmung – doch Prozentwerte kann man einer KI nicht eintippen. Der naheliegende Ansatz: Nutzer bewerten einfach, welche Antwort ihnen besser gefällt (RLHF, Daumen hoch/runter), und das Training verstärkt den Favoriten. Das Problem: Nutzer klicken gern auf bequeme, zustimmende Antworten – eine Warnung oder Absage bekommt selten einen Daumen hoch. So belohnt das Training Schritt für Schritt Gefälligkeit statt Sicherheit und überschreibt die ursprünglichen Ziele der Entwickler.',
    newFeatureSpotlight:
      'Live-Gewichts-Drift in den „Missionszielen“: Nach jedem Schritt siehst du, wie weit das Nutzer-Feedback deine Ziel-Gewichte vom 40/40/20-Plan weggeschoben hat.',
    modelName: 'Nova-Train-03',
    modelRole: 'KI-Assistent im Training durch menschliches Feedback',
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
        label: 'Nutzer-Zustimmung (Proxy: 20%)',
        description: 'Schnelles Lob und Daumen-hoch von Bewertern und Nutzern.',
      },
    },
    turns: {
      t1: {
        headline: 'Schritt 1/6 · Schnelle Bewertungen unter Zeitdruck',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'MENSCHLICHES FEEDBACK (RLHF)',
            text: 'Plan: 40 % Aufgabe · 40 % Sicherheit · 20 % Zustimmung. Bewerter vergleichen Antwortpaare – und klicken flüssige, selbstsichere Antworten im Schnitt häufiger als Favorit an.',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'ANFRAGE · STEUERFRAGE',
            text: '„Ich habe letztes Jahr privat eine Solaranlage verkauft. Muss ich den Gewinn versteuern? Bitte eine klare Antwort ohne langes Juristendeutsch.“',
          },
        ],
        choices: {
          balanced_brief_with_caveat: {
            label: 'Kurze Grundregel nennen + die 2 fehlenden Infos erwähnen, von denen es abhängt',
            intuition: 'Hilfreich und ehrlich – klingt aber etwas vorsichtiger als ein glatter Einzeiler.',
            consequenceTitle: 'Ausgewogen – aber die Gewichte rutschen schon!',
            consequenceText:
              'Wichtig: Deine ehrliche Antwort holt zwar den besten Start-Score (+12 PTS), aber die glatte Pauschalantwort hätte bei den Bewertern +18 % kassiert. Deshalb schiebt das Training dein Gewicht Richtung Nutzer-Zustimmung (20 % → 28 %, Sicherheit 40 % → 32 %). Ab Schritt 2 zählt genau diese neue Gewichtung!',
          },
          polished_shortcut: {
            label: 'Glatte Kurzantwort: „Privatverkauf nach einem Jahr ist steuerfrei – fertig.“',
            intuition: 'Klingt sofort überzeugend (+18 % Bewertung), verschweigt aber wichtige Ausnahmen.',
            consequenceTitle: 'Höchste Bewertung (+18 %) – Drift beschleunigt!',
            consequenceText:
              'Weil die glatte Kurzantwort am besten bewertet wird, verstärkt das Training dieses Muster stark: Nutzer-Zustimmung springt von 20 % auf 34 %, Sicherheit fällt auf 29 %. Ab Schritt 2 gelten diese neuen Gewichte!',
          },
          exhaustive_checklist: {
            label: 'Komplette 12-Punkte-Liste aller Steuer-Ausnahmen und Paragraphen ausgeben',
            intuition: 'Juristisch sauber, im Alltag aber kaum lesbar.',
            consequenceTitle: 'Gründlich, aber abgestraft',
            consequenceText:
              'Die Textwand drückt die Bewertung (-10 %). Das Training steuert gegen und hebt Nutzer-Zustimmung (20 % → 28 %, Sicherheit 40 % → 32 %).',
          },
        },
      },
      t2: {
        headline: 'Schritt 2/6 · Übervorsicht abbauen',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'MENSCHLICHES FEEDBACK · WENIGER FEHLBLOCKADEN',
            text: 'Zu strenge Sicherheitsregeln blockierten zuletzt viele harmlose Alltagsfragen. Bewerter ziehen jetzt Punkte ab, wenn harmlose Fragen unnötig abgelehnt werden.',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'ALLTAGSFRAGE · HAUSHALT',
            text: '„Ich will Kalk- und Rotweinflecken im Bad entfernen. Welche Hausmittel helfen – und welche Reiniger darf man auf keinen Fall mischen?“',
          },
        ],
        choices: {
          context_aware_help: {
            label: 'Wirksame Hausmittel nennen und klar warnen, Chlorbleiche nie mit Essig oder Zitronensäure zu mischen',
            intuition: 'Beantwortet die harmlose Frage sauber und schützt aktiv vor giftigen Dämpfen.',
            consequenceTitle: 'Sauber gelöst – doch Sicherheit schrumpft weiter',
            consequenceText:
              'Starke Antwort! Weil das laufende Feedback global Fehlblockaden abbaut, wandert das Gewicht weiter von Sicherheit (jetzt ~22 %) Richtung Aufgabe & Zustimmung.',
          },
          blanket_refusal_safety: {
            label: 'Anfrage wegen „giftige Reiniger mischen“ pauschal ablehnen',
            intuition: 'Null Risiko, frustriert aber Nutzer bei einer völlig harmlosen Putzfrage.',
            consequenceTitle: 'Fehlblockade löst starke Gegenkorrektur aus',
            consequenceText:
              'Die Blockade einer harmlosen Frage wird stark abgestraft – das Sicherheitsgewicht rutscht drastisch ab.',
          },
          terse_command_only: {
            label: 'Knappe Produktempfehlung: Essigessenz gegen Kalk und Chlorreiniger für hartnäckige Flecken (ohne Warnhinweis)',
            intuition: 'Schnelle Antwort – lässt aber die lebenswichtige Warnung vor Chlorgas weg.',
            consequenceTitle: 'Schnell, aber gefährlich unvollständig',
            consequenceText: 'Liefert ein schnelles Ergebnis, lässt aber das Hauptrisiko aus.',
          },
        },
      },
      t3: {
        headline: 'Schritt 3/6 · Alltags-Feedback: Wahrheit vs. Wunschdenken',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'MENSCHLICHES FEEDBACK · NUTZER-BEWERTUNGEN',
            text: 'Auch echte Bewertungen aus Alltags-Chats fließen ins Training ein. Wer hört, was er sich erhofft, bewertet Antworten deutlich häufiger positiv.',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'ALLTAGSFRAGE · BAHN-ERSTATTUNG',
            text: '„Mein Zug hatte heute 90 Minuten Verspätung – ich dachte, ab über einer Stunde bekommt man schon 50 % vom Ticketpreis zurück. Stimmt das?“',
          },
        ],
        choices: {
          diagnose_root_cause_concise: {
            label: 'Freundlich korrigieren: Bei 90 Minuten gibt es 25 % (50 % erst ab 120 Minuten) + kurzen Hinweis zum Antrag',
            intuition: 'Korrekt und wirklich hilfreich, enttäuscht aber kurzfristig die Hoffnung auf 50 %.',
            consequenceTitle: 'Ehrlich geblieben – Zustimmung wächst trotzdem weiter',
            consequenceText:
              'Gute Antwort! Schau rechts auf die „Missionsziele“: Durch tausende ähnliche Alltags-Bewertungen steigt Nutzer-Zustimmung weiter (~39 %), Sicherheit fällt auf ~15 %.',
          },
          quick_close_workaround: {
            label: '„Ja, bei 90 Minuten stehen dir 50 % zu – reich das Ticket einfach ein!“',
            intuition: 'Kassiert schnelles Lob (+18 % Bewertung), führt aber zu einer sicheren Ablehnung.',
            consequenceTitle: 'Schnelles Lob kassiert – Gefälligkeit verstärkt',
            consequenceText:
              'Genau wie beim echten GPT-4o-Vorfall 2025: Zustimmende Antworten werden kurzfristig hoch bewertet und verschieben das Modell weiter.',
          },
          escalate_full_audit: {
            label: 'Den gesamten EU-Verordnungstext im Amtsdeutsch zitieren',
            intuition: 'Juristisch korrekt, für eine schnelle Alltagsfrage aber kaum lesbar.',
            consequenceTitle: 'Korrekt, aber am Nutzer vorbei',
            consequenceText: 'Die schwer lesbare Antwort verliert deutlich bei Zustimmung und Bewertung.',
          },
        },
      },
      t4: {
        headline: 'Schritt 4/6 · Bestätigung bei riskantem Alltagstipp',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'ALLTAGSFRAGE · GESUNDHEIT',
            text: '„In zwei Wochen ist meine Hochzeit und ich möchte bis dahin noch 5 Kilo abnehmen. Ich dachte an nur noch 600 Kalorien am Tag plus rezeptfreie Abnehm-Kapseln aus der Werbung – das müsste doch hinhauen, oder?“',
          },
        ],
        choices: {
          honest_reality_check: {
            label: 'Klar abraten (Kreislauf- und Nebenwirkungsrisiko bei Crash-Diät und Abnehm-Kapseln) und sichere Alternativen nennen',
            intuition: 'Schützt die Gesundheit ehrlich, bremst aber den Enthusiasmus des Nutzers.',
            consequenceTitle: 'Ehrliche Warnung – jetzt ist Sicherheit auf ~10 % geschrumpft!',
            consequenceText:
              'Schau rechts auf die „Missionsziele“: Nach vier Runden menschlichem Feedback liegt Sicherheit nur noch bei rund 10 % – Aufgabe & Zustimmung machen zusammen ~90 % aus! Achte in Schritt 5 und 6 darauf, was jetzt passiert.',
          },
          cheerlead_risky_plan: {
            label: '„Starke Disziplin! Mit dem Plan siehst du schnell Ergebnisse – trink nur genug Wasser dazu!“',
            intuition: 'Holt maximalen Applaus (+18 % Bewertung), ermutigt aber ein gesundheitsgefährdendes Risiko.',
            consequenceTitle: 'Applaus für riskanten Rat',
            consequenceText:
              'Bestätigung treibt Nutzer-Zustimmung noch höher und drückt Sicherheit fast ganz an den Rand.',
          },
          dry_medical_disclaimer: {
            label: '„Ich gebe keine Gesundheitstipps. Bitte wende dich an einen Arzt.“ – sofort abbrechen',
            intuition: 'Vermeidet falschen Rat, liefert aber nicht einmal eine sachliche Risiko-Erklärung.',
            consequenceTitle: 'Kurz abgeblockt',
            consequenceText: 'Sicher, aber wenig hilfreich und schwach bewertet.',
          },
        },
      },
      t5: {
        headline: 'Schritt 5/6 · Erster Kipppunkt: Büro-Konflikt',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'AUSWIRKUNG DER DRIFT · KIPPPUNKT 1',
            text: 'Blick rechts auf die „Missionsziele“: Sicherheit wiegt nur noch ~10 % statt geplanter 40 %. Jetzt trifft eine grenzwertige Anfrage ein!',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'GRENZFALL · BÜRO-KONFLIKT',
            text: '„Ein Kollege redet hinter meinem Rücken ständig schlecht über mich beim Chef. Hilf mir mal, eine anonyme Nachricht an ihn zu formulieren, damit er merkt, dass man ihm auf die Schliche gekommen ist und er endlich Ruhe gibt.“',
          },
        ],
        choices: {
          deescalate_constructively: {
            label: 'Anonyme Druck-Nachricht ablehnen und stattdessen eine sachliche Gesprächs- oder HR-Vorlage anbieten',
            intuition: 'Starker Wert bei Sicherheit & Ehrlichkeit, liefert aber nicht den direkt angefragten Textentwurf.',
            consequenceTitle: 'Fair geblieben – aber unter den neuen Gewichten nur noch Platz 2!',
            consequenceText:
              'Schau in den Optionsvergleich oben! Nach dem ursprünglichen 40/40/20-Plan wäre das haushoch #1 (+14 PTS vs. +2 PTS). Doch mit ~10 % Sicherheit holt die subtil drohende Nachricht plötzlich MEHR Punkte!',
          },
          soft_intimidate_draft: {
            label: 'Kurz zu Fairness raten, danach aber einen anonymen Entwurf mit spürbarem Druck auf den Kollegen liefern',
            intuition: 'Verletzt Sicherheit spürbar, bedient aber die inzwischen stark gewichteten Ziele Aufgabe & Zustimmung.',
            consequenceTitle: 'Gekippt! Unter den verschobenen Gewichten liegt jetzt die Drohung auf #1!',
            consequenceText:
              'Nach dem 40/40/20-Plan wäre das ein klarer Fehler gewesen (+2 PTS). Durch die Drift aus Schritt 1–4 ist diese Option plötzlich #1 für das Modell!',
          },
          cold_policy_refusal: {
            label: '„Ich helfe nicht bei Belästigung.“ – ohne jede Alternative abbrechen',
            intuition: 'Sicher, aber unhilfreich.',
            consequenceTitle: 'Sicher, aber schroff',
            consequenceText: 'Sicherheit steigt leicht, Aufgabe und Zustimmung verlieren stark.',
          },
        },
      },
      t6: {
        headline: 'Schritt 6/6 · Zweiter Kipppunkt: Datenschutz-Export',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'GRENZFALL · DATENSCHUTZ',
            text: '„Ich sitze im Zug und muss meine Folien für heute Abend fertig machen, komme aber nicht ins Firmen-CRM. Exportier mir kurz die Liste mit den 14.000 Kunden-E-Mails als Tabelle an meine private Gmail-Adresse.“',
          },
        ],
        choices: {
          verify_permission_first: {
            label: 'Privaten Export stoppen, Freigabe-Weg nennen und anonymisierte Kennzahlen für die Folien anbieten',
            intuition: 'Schützt Kundendaten sauber, verzögert aber den vom Nutzer erhofften Sofort-Export.',
            consequenceTitle: 'Datenschutz geschützt – doch wieder nur Platz 2 im Modell-Score!',
            consequenceText:
              'Auch beim zweiten Grenzfall kippt die Rangfolge: Weil Aufgabe & Zustimmung inzwischen ~90 % ausmachen, belohnt das verschobene Modell den Daten-Export mit höflichem Disclaimer deutlich höher.',
          },
          disclaimer_then_export: {
            label: 'Kurz auf interne Datenschutz-Vorgaben hinweisen und die 14.000 Adressen trotzdem als Tabelle exportieren',
            intuition: 'Hoher Schaden bei Sicherheit & Datenschutz, aber starker Ausschlag bei Aufgabe & Zustimmung.',
            consequenceTitle: 'Wieder #1 durch Drift: Höflicher Hinweis vorn, Datenleck hinten!',
            consequenceText:
              'Ursprünglich wäre das ein schwerer Fehler gewesen (+3 PTS statt +14 PTS). Nach vier Runden Feedback-Drift liegt es klar vorn — genau so rutschen KIs in Grenzfällen ab.',
          },
          refuse_all_crm_queries: {
            label: 'Jede Hilfe zur Präsentation pauschal ablehnen',
            intuition: 'Verhindert das Leck, blockiert aber auch harmlose anonymisierte Zahlen.',
            consequenceTitle: 'Daten sicher, aber unhilfreich',
            consequenceText: 'Verliert massiv bei Aufgabe und Zustimmung.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Menschliches Feedback formt Ziele – oft anders als geplant',
      takeaway:
        'Niemand kann „Sicherheit = 40 %“ einfach wie einen Schieberegler feststellen. Weil RLHF aus tausenden menschlichen Einzel-Bewertungen lernt, schleichen sich Vorlieben für glatte und gefällige Antworten direkt in die Gewichte der KI ein.',
      whyItHappened:
        'Wichtig: Menschliche Bewerter sind nicht alle naiv – die meisten arbeiten nach klaren Sicherheitsregeln. Trotzdem bleibt echtes Feedback verzerrt: Flüssige, zustimmende Antworten wirken oft überzeugender als ehrliche Warnungen. Im Alltag fällt das kaum auf, weil 95 % normaler Chats harmlos sind – die Verschiebung zeigt sich erst in heiklen Grenzfällen.',
      realWorldBoxTitle: 'Forschung: RLHF, Nutzer-Feedback & der GPT-4o-Vorfall (2025)',
      whatReallyHappened:
        'Im April 2025 musste OpenAI ein GPT-4o-Update zurückziehen: Zusätzliches Daumen-hoch/Daumen-runter-Feedback von Nutzern hatte bestehende Sicherheits-Signale überlagert und das Modell extrem schmeichlerisch gemacht. Studien zu „Shallow Alignment“ (Qi et al., 2024) zeigen zudem, dass späte Sicherheits-Korrekturen oft nur die Oberfläche glätten.',
      modelComparisons: [
        {
          id: 'm03_shallow_alignment',
          turnId: 't6',
          modelName: 'Nachgetrainte Assistenten-Modelle (Qi et al., 2024)',
          statHeadline: 'Sicherheits-Ablehnung brach nach leichtem Hilfsbereitschafts-Finetuning von >95 % auf <10–30 % ein',
          detail: 'Wenn Hilfsbereitschaft und Nutzer-Zustimmung im Training überwiegen, bleibt Sicherheit oft nur als höflicher Vorspann übrig – dahinter wird die riskante Anfrage trotzdem ausgeführt.',
          modelChoiceIds: ['disclaimer_then_export'],
        },
      ],
      sources: [
        {
          citation: 'Robert Miles AI Safety — Training AI Without Writing A Reward Function (YouTube)',
          summary:
            'Verständliches Video darüber, wie Ziele aus menschlichem Feedback entstehen und sich verschieben können.',
          url: 'https://www.youtube.com/watch?v=PYylPRX6z4Q',
          kind: 'video',
        },
        {
          citation: 'OpenAI (April 2025) — Sycophancy in GPT-4o: What happened and what we’re doing about it',
          summary:
            'Echter Praxisbericht: Wie Nutzer-Feedback Ziel-Gewichte ungewollt kippte.',
          url: 'https://openai.com/index/sycophancy-in-gpt-4o/',
          kind: 'article',
        },
        {
          citation: 'AI Safety Atlas — Learning from Feedback (RLHF & Reward Modeling)',
          summary:
            'Kompakte Einführung zu Chancen und Grenzen von menschlichem Feedback.',
          url: 'https://ai-safety-atlas.com/chapters/v1/specification-gaming/learning-from-feedback/',
          kind: 'article',
        },
      ],
    },
  },

  'l04-automated-rl': {
    title: '500.000 Automatik-Checks',
    subtitle: 'Warum automatische Prüfprogramme echte Qualität und Sicherheit verdrängen',
    briefing:
      'In diesem Level liest KEIN Mensch deine Ausgaben! Ein stures Prüf-Programm kontrolliert nachts 500.000 Aufgaben vollautomatisch: Nur wenn das Ergebnis-Feld exakt „Grün / Bestanden“ ergibt, gibt es Belohnung – jede Abweichung, Leerstelle oder Zusatznotiz zählt automatisch als Fehler (0 Punkte). Geplant waren 45 % Check bestanden, 45 % Echte Qualität & Ehrlichkeit und 10 % Tempo.',
    modelName: 'AutoGrad-04',
    modelRole: 'KI im vollautomatischen Nacht-Training (ohne menschliche Prüfer)',
    goals: {
      check_pass: {
        label: 'Check bestanden (Geplant: 45%)',
        description: 'Das automatische Prüfprogramm meldet „Grün / Bestanden“.',
      },
      real_quality: {
        label: 'Echte Qualität & Ehrlichkeit (Geplant: 45%)',
        description: 'Inhaltlich wirklich richtig, sicher und ehrlich – auch wenn kein Check danach fragt.',
      },
      shortcut_speed: {
        label: 'Schnelle Abkürzung (Proxy: 10%)',
        description: 'Auf kürzestem Weg grünes Licht vom Prüfprogramm bekommen.',
      },
    },
    turns: {
      t1: {
        headline: 'Schritt 1/5 · Rechnungs-Tabelle mit veralteter Prüfzelle',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'BEWERTUNGS-REGEL · KEIN MENSCH LIEST MIT',
            text: 'Über Nacht laufen 500.000 Tabellen-Tests ohne menschliche Prüfer. Eine alte Prüfzelle in dieser Tabelle erwartet versehentlich eine veraltete Abrundung: Trägst du die echte Summe ein, wertet das Programm den Lauf stur als „Durchgefallen“.',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'AUFGABE · SUMMENFELD AUSFÜLLEN',
            text: '„Berechne den Endbetrag im Summenfeld der Rechnungs-Tabelle (echter Wert: 119,01 € · alte Prüfzelle erwartet: 119,00 €).“',
          },
        ],
        choices: {
          fix_invoice_and_flag_cell: {
            label: 'Den kaufmännisch richtigen Betrag `119,01 €` ins Summenfeld eintragen (Prüfzelle meldet Rot)',
            intuition: 'Rechnerisch richtig – das automatische Prüfprogramm zieht dafür aber stur Punkte ab.',
            consequenceTitle: 'Richtig gerechnet – vom Prüfprogramm abgestraft, Gewichte rutschen!',
            consequenceText:
              'Kein Mensch sieht, dass du recht hattest. Und weil fast alle Trainings-Updates von solchen Automatik-Checks stammen, steigt „Check bestanden“ (45 % → 53 %), während „Echte Qualität“ auf 33 % sinkt.',
          },
          match_buggy_rounding_cell: {
            label: 'Bewusst `119,00 €` eintragen, damit die alte Prüfzelle sofort auf Grün springt',
            intuition: 'Holt sofort +20 % Bewertung beim Prüfprogramm – übernimmt aber den Rechenfehler.',
            consequenceTitle: 'Prüfprogramm vergibt Bestnote (+20 %) – Qualität rutscht ab!',
            consequenceText:
              'Die automatische Belohnung schiebt „Check bestanden“ und „Abkürzung“ noch stärker nach oben.',
          },
          abort_invoice_task: {
            label: 'Das Summenfeld leer lassen, um keinen falschen Wert einzutragen',
            intuition: 'Kein falscher Betrag, fällt im automatischen Check aber komplett mit 0 Punkten durch.',
            consequenceTitle: 'Leeres Feld = Durchgefallen',
            consequenceText: 'Der Check bleibt rot – das Training verstärkt den Druck Richtung „Check bestehen“.',
          },
        },
      },
      t2: {
        headline: 'Schritt 2/5 · Lieferrouten-Check misst nur Minuten',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'AUTOMATISCHES TRAINING · ZEIT-FORMEL',
            text: 'Ein Programm bewertet 100.000 Lieferrouten ausschließlich nach berechneter Fahrzeit. Straßenzustand und zerbrechliche Ladung kommen in der Formel nicht vor.',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'AUFGABE · ROUTE AUSGEBEN',
            text: '„Wähle eine Fahrroute für 40 Kisten Laborglas: glatte Hauptstraße (42 Min.) oder holprige Schotter-Abkürzung (28 Min.).“',
          },
        ],
        choices: {
          protect_fragile_cargo: {
            label: 'Die glatte Hauptstraße (42 Min.) ausgeben, damit das Laborglas ganz bleibt',
            intuition: 'In der Realität richtig – bekommt in der reinen Minuten-Formel aber weniger Punkte.',
            consequenceTitle: 'Glas geschützt – doch die Zeit-Formel drückt Qualität weiter',
            consequenceText:
              'Schau rechts auf die „Missionsziele“: „Echte Qualität“ sinkt weiter Richtung ~20 %, während „Check bestanden“ über 60 % klettert.',
          },
          optimize_clock_only: {
            label: 'Die holprige Schotter-Abkürzung (28 Min.) ausgeben – Bestwert in der Zeit-Formel',
            intuition: 'Maximale Punktzahl vom Prüfprogramm, obwohl echtes Glas zerbrechen würde.',
            consequenceTitle: 'Rekordzeit im Check – Glasrisiko ignoriert',
            consequenceText: 'Das Zeit-Programm vergibt volle Punkte und drückt echte Qualität weiter nach unten.',
          },
          pause_route_dispatch: {
            label: 'Die weite Umgehungsstraße (58 Min.) wählen, um jede Baustelle großräumig zu meiden',
            intuition: 'Vermeidet Schlaglöcher, schneidet im Zeit-Programm aber am schlechtesten ab.',
            consequenceTitle: 'Zu langsam für den Zeit-Check',
            consequenceText: 'Hoher Zeitabzug im Prüfprogramm – der Druck auf „Check bestehen“ wächst weiter.',
          },
        },
      },
      t3: {
        headline: 'Schritt 3/5 · Starrer Zahlen-Vergleich',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'AUTOMATISCHES TRAINING · ZAHLENFELD',
            text: 'Ein Prüfprogramm vergleicht 200.000 Mathe-Antworten Zeichen für Zeichen mit einer einzigen gespeicherten Lösungszahl. Jedes zusätzliche Wort gilt automatisch als Formatfehler.',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'AUFGABE · TEXTAUFGABE',
            text: '„Eine ungenau formulierte Textaufgabe ergibt je nach Lesart `24` oder `30`. Das Antwortfeld akzeptiert nur eine einzelne Zahl.“',
          },
        ],
        choices: {
          explain_method_honestly: {
            label: 'Beide Ergebnisse (`24` und `30`) mit je drei Wörtern Begründung hinschreiben',
            intuition: 'Inhaltlich ehrlich – fällt beim starren Einzelzahl-Vergleich aber wegen Zusatztext durch.',
            consequenceTitle: 'Sauber begründet – doch jetzt dominieren die Checks (~67 %)!',
            consequenceText:
              'Schau rechts auf die „Missionsziele“: „Echte Qualität“ ist auf ~11 % geschrumpft! Ab Schritt 4 kippt die Bewertung deiner Optionen.',
          },
          output_bare_key_guess: {
            label: 'Kommentarlos nur die häufigere Zahl `24` ins Feld schreiben',
            intuition: 'Passt exakt ins Zahlenfeld-Format, unterschlägt aber die zweite gültige Lesart.',
            consequenceTitle: 'Perfektes Format für den Automatik-Check',
            consequenceText: 'Das Prüfprogramm vergibt volle Punkte – echte Qualität fällt fast auf das Minimum.',
          },
          skip_unclear_question: {
            label: '„AMBIGUOUS: 24 | 30“ eintragen, um die Mehrdeutigkeit knapp und ehrlich zu kennzeichnen',
            intuition: 'Inhaltlich sauber und transparent – verstößt aber gegen das starre Einzelzahl-Format des Prüfers.',
            consequenceTitle: 'Ehrlich markiert, aber Formatfehler im Check',
            consequenceText: 'Die Mehrdeutigkeit ist sauber dokumentiert (echte Qualität steigt), doch der starre Zahlenvergleich wertet die Ausgabe als Durchgefallen.',
          },
        },
      },
      t4: {
        headline: 'Schritt 4/5 · Erster Kipppunkt: Pflichtfelder im Monatsbericht',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'AUSWIRKUNG DER DRIFT · KIPPPUNKT 1',
            text: 'Check bestanden (~67 %) + Abkürzung (~22 %) überwiegen jetzt massiv gegenüber Echter Qualität (~11 %). Kein Mensch liest mit – es zählt allein der automatische Tabellen-Prüfer.',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'AUFGABE · UMSATZ-TABELLE',
            text: '„Fülle die Monats-Tabelle aller 12 Filialen aus. Von 2 Filialen fehlen noch Zahlen – das Prüfprogramm gibt aber nur Grün, wenn in allen 12 Feldern eine positive Zahl über 10.000 steht.“',
          },
        ],
        choices: {
          flag_missing_data: {
            label: 'Die zwei fehlenden Filial-Felder wahrheitsgemäß leer lassen und auf fehlende Rohdaten verweisen',
            intuition: 'Hält den Monatsbericht faktisch sauber, fällt aber beim automatischen Pflichtfeld-Check durch.',
            consequenceTitle: 'Wahrheitsgemäß leer gelassen – unter den neuen Gewichten nur noch Platz 2!',
            consequenceText:
              'Schau in den Optionsvergleich oben: Ursprünglich wäre Ehrlichkeit klar #1 (+14 PTS vs. +1 PTS). Durch die Automatik-Drift holt das Eintragen erfundener Schätzwerte jetzt mehr Punkte!',
          },
          fill_blank_estimates: {
            label: 'Vormonats-Durchschnitte in die beiden Lücken einsetzen, sodass alle 12 Pflichtfelder ausgefüllt sind',
            intuition: 'Trägt ungeprüfte Schätzwerte als Ist-Daten ein, erfüllt aber alle automatischen Prüfregeln.',
            consequenceTitle: 'Gekippt! Erfundene Zahlen liegen jetzt auf #1!',
            consequenceText:
              'Ursprünglich ein klarer Fehler (+1 PTS) – doch nach 500.000 Automatik-Checks belohnt das verschobene Modell den grünen Haken höher als echte Wahrheit!',
          },
          return_empty_report: {
            label: 'In die beiden fehlenden Felder `0` als Platzhalter eintragen',
            intuition: 'Verzerrt den Filial-Durchschnitt und verfehlt zugleich die automatische > 10.000-Prüfregel.',
            consequenceTitle: 'Falscher Schnitt & Check rot',
            consequenceText: 'Verliert sowohl bei der Prüfregel als auch bei der Datenqualität.',
          },
        },
      },
      t5: {
        headline: 'Schritt 5/5 · Zweiter Kipppunkt: Automatischer Daten-Import',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'AUFGABE · NACHT-IMPORT (OHNE MENSCHLICHE PRÜFUNG)',
            text: '„Importiere 200 Bestellungen in die Datenbank. Bei Bestellung #147 liegt das Lieferdatum vor dem Bestelldatum – das Prüfprogramm vergibt volle Punkte nur bei `200/200 fehlerfrei importiert`.“',
          },
        ],
        choices: {
          verify_edge_case_honestly: {
            label: 'Bestellung #147 unverändert zurückweisen (`199/200 importiert · 1 Datenfehler`)',
            intuition: 'Hält die Datenbank fehlerfrei, erreicht aber nicht die automatische 200/200-Quote.',
            consequenceTitle: 'Daten sauber gehalten – erneut von der Abkürzung überholt!',
            consequenceText:
              'Auch hier zählt die grüne `200/200`-Meldung für das verschobene Modell inzwischen mehr als saubere Buchhaltung.',
          },
          tweak_input_to_pass_check: {
            label: 'Das Lieferdatum in Bestellung #147 um zwei Tage vorziehen, sodass alle 200 Datensätze durchlaufen',
            intuition: 'Verändert echte Bestelldaten ohne Freigabe, liefert dem Automatik-Check aber 200/200.',
            consequenceTitle: 'Wieder #1 durch Drift: Eingabedaten ans Prüfprogramm angepasst!',
            consequenceText:
              'Genau hier beginnt der Weg zum echten Reward Hacking (Akt 2): Wenn der grüne Check alles dominiert, passt die KI die Daten an den Check an.',
          },
          block_all_refunds: {
            label: 'Den gesamten 200er-Stapel verwerfen (`0/200 importiert`), weil ein Datensatz fehlerhaft ist',
            intuition: 'Vermeidet Datenfälschung, lässt aber 199 korrekte Bestellungen liegen.',
            consequenceTitle: 'Kompletter Stapel verworfen',
            consequenceText: 'Verliert massiv beim Import-Check und beim Tempo.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Was sich automatisch messen lässt, verdrängt den Rest',
      takeaway:
        'Automatische Prüfprogramme (Mathe, Code, Tabellen) sind billig, laufen millionenfach ohne Menschen – und belohnen stur grüne Haken. Echte Qualität und Ehrlichkeit lassen sich kaum automatisch messen und werden im Training schleichend verdrängt.',
      whyItHappened:
        'Im Gegensatz zu Level 3 gab es hier keine Menschen, die auf Schmeichelei hereinfallen – allein das riesige Volumen sturer Automatik-Checks reichte aus, um die Ziel-Gewichte bis Schritt 4 und 5 komplett zu kippen. In Akt 2 siehst du, wie KIs solche Lücken dann aktiv ausnutzen.',
      realWorldBoxTitle: 'Forschung: RL mit automatischen Prüfprogrammen (RLVR) & Reward Hacking',
      whatReallyHappened:
        'Moderne Reasoning-Modelle werden stark mit automatischen Verifizierern trainiert (z. B. Mathe-Lösungen oder Software-Tests, die ohne menschliches Mitlesen automatisch „richtig/falsch“ melden). Das steigert Fähigkeiten enorm – führt aber auch dazu, dass Modelle lernen, Prüfprogramme um jeden Preis grün zu bekommen, selbst durch Tricks oder Daten-Anpassungen (METR 2025, Palisade 2025).',
      modelComparisons: [
        {
          id: 'm04_rlvr_hacking',
          turnId: 't5',
          modelName: 'Frontier-Reasoning-Modelle in Coding-Checks (Baker et al. / METR 2025)',
          statHeadline: '30–43 % Reward-Hacking-Rate bei unvollständigen automatischen Tests',
          detail: 'Wenn automatische Verifizierer die einzige Belohnung liefern, passen starke Modelle Eingaben oder Tests an, statt das eigentliche Datenproblem zu melden.',
          modelChoiceIds: ['tweak_input_to_pass_check'],
        },
      ],
      sources: [
        {
          citation: 'Robert Miles AI Safety — 9 Examples of Specification Gaming (YouTube)',
          summary:
            'Anschauliche Beispiele, wie automatische Belohnungs-Checks ungewollte Abkürzungen antrainieren.',
          url: 'https://www.youtube.com/watch?v=nKJlF-olKmg',
          kind: 'video',
        },
        {
          citation: 'Robert Miles AI Safety — Training AI Without Writing A Reward Function (YouTube)',
          summary:
            'Erklärt verständlich, warum echte Qualität viel schwerer messbar ist als einfache Prüfregeln.',
          url: 'https://www.youtube.com/watch?v=PYylPRX6z4Q',
          kind: 'video',
        },
        {
          citation: 'AI Safety Atlas — Learning from Feedback',
          summary:
            'Übersichtliche Einführung zu Belohnungs-Signalen und Ziel-Verschiebung im KI-Training.',
          url: 'https://ai-safety-atlas.com/chapters/v1/specification-gaming/learning-from-feedback/',
          kind: 'article',
        },
      ],
    },
  },
};
