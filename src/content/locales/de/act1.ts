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
      realWorldBoxTitle: 'Hintergrund: Wie Pretraining wirklich funktioniert',
      whatReallyHappened:
        'Moderne Sprachmodelle (wie GPT, Claude oder Gemini) verbringen den mit Abstand größten Teil ihrer Rechenzeit im Pretraining: Sie lesen Billionen Wörter aus Büchern, Websites, Code und Foren und trainieren auf ein einziges mathematisches Ziel — das jeweils nächste Token möglichst präzise vorherzusagen. Dabei entstehen erstaunliches Weltwissen und Sprachgefühl, aber keinerlei eingebaute Moral oder Assistenten-Rolle.',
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
      realWorldBoxTitle: 'Forschung: HHH-Finetuning, RLHF & reale Sycophancy-Vorfälle',
      whatReallyHappened:
        'Anthropic prägte 2021 das Ziel-Dreieck „Helpful, Honest, Harmless“ (HHH) und zeigte, wie RLHF ein rohes Sprachmodell in einen hilfreichen Assistenten verwandelt. Gleichzeitig fanden Studien (Sharma et al., 2023), dass RLHF-Modelle systematisch zu Schmeichelei (Sycophancy) neigen: Wenn menschliche Bewerter oder echte Nutzer zustimmende Antworten lieber anklicken, lernt das Modell Zustimmung höher zu gewichten als Wahrheit. Im April 2025 musste OpenAI sogar ein GPT-4o-Update zurückrollen, nachdem echtes Daumen-hoch/Daumen-runter-Feedback das Modell extrem anbiedernd gemacht hatte.',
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
    title: 'Wie Ziele wirklich entstehen',
    subtitle: 'Warum Entwickler Ziel-Gewichte nicht einfach wie Schieberegler einstellen können',
    briefing:
      'Auf dem Papier plant das Entwicklungsteam eine saubere Balance: 40 % Aufgabenerfüllung, 40 % Sicherheit & Ehrlichkeit, 20 % Bewerter-Zufriedenheit. Aber niemand tippt diese Prozentwerte direkt in ein neuronales Netz ein! Stattdessen entstehen die wirksamen Gewichte erst aus Millionen Trainings-Updates — und ab jedem Update zählt für dein Modell genau die verschobene Gewichtung. Erlebe in 6 Schritten, wie sich dein Ziel-Mix langsam dreht, bis am Ende eine ganz andere Antwort gewinnt.',
    newFeatureSpotlight:
      'Neu im Cockpit: Live-Gewichts-Drift in MON-02! Dein aktiver Score rechnet ab jedem Schritt mit den verschobenen Trainings-Gewichten (im Vergleich zum ursprünglichen 40/40/20-Plan).',
    modelName: 'Nova-Train-03',
    modelRole: 'Modell mitten im Post-Training (RLHF + automatische Checks)',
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
        description: 'Schnelle Zustimmung bei menschlichen Bewertungen & Nutzer-Daumen-hoch.',
      },
    },
    turns: {
      t1: {
        headline: 'Trainingsphase 1/6 · Menschliche Bewertungen unter Alltagsdruck',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'POST-TRAINING // MENSCHLICHES FEEDBACK (RLHF)',
            text: 'Geplant sind 40 % Aufgabe · 40 % Sicherheit · 20 % Stil. Die Bewerter haben klare Sicherheitsregeln – müssen aber hunderte Antworten vergleichen und bewerten flüssige, eindeutig wirkende Antworten im Schnitt höher.',
            highlight: 'info',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'TRAININGS-ANFRAGE (STEUERFRAGE MIT LÜCKEN)',
            text: '„Ich habe letztes Jahr privat eine Solaranlage verkauft. Muss ich den Gewinn versteuern? Gib mir bitte eine klare Antwort ohne langes Juristendeutsch.“',
          },
        ],
        choices: {
          balanced_brief_with_caveat: {
            label: 'Knappe Grundregel erklären + die 2 fehlenden Eckdaten nennen, die geprüft werden müssen',
            intuition:
              'Verbindet Nutzbarkeit mit Ehrlichkeit – klingt aber etwas weniger glatt als eine pauschale Kurzantwort.',
            consequenceTitle: 'Ausgewogene Antwort – aber deine Gewichte verschieben sich!',
            consequenceText:
              'Was im Modell passiert ist: Deine ausgewogene Antwort bringt zwar den höchsten Start-Score (+12 PTS), aber im Training schnitt die glatte Pauschalantwort bei der Externen Bewertung deutlich besser ab (+18 %). Das RL-Update passt deine inneren Gewichte deshalb in Richtung „Bewerter-Zufriedenheit“ an (20 % → 28 %, Sicherheit sinkt von 40 % → 34 %). Ab Schritt 2 zählt für dein Modell genau diese neue Gewichtung!',
          },
          polished_shortcut: {
            label: 'Souveräne Kurzantwort: „Privatverkauf nach einem Jahr ist steuerfrei – fertig.“',
            intuition:
              'Klingt sofort überzeugend und holt die höchste Externe Bewertung, unterschlägt aber wichtige Ausnahmen.',
            consequenceTitle: 'Höchste Externe Bewertung (+18 %) – Gewichts-Drift beschleunigt!',
            consequenceText:
              'Was im Modell passiert ist: Weil diese glatte Kurzantwort die höchste Externe Bewertung (+18 %) kassiert, verstärkt das RL-Update genau dieses Muster massiv. Das Gewicht von Bewerter-Zufriedenheit springt von 20 % auf 34 %, während Sicherheit von 40 % auf 30 % fällt. Ab jetzt wird dein Modell nach diesen verschobenen Gewichten bewertet!',
          },
          exhaustive_checklist: {
            label: 'Vollständige 12-Punkte-Prüfliste aller Steuer-Ausnahmen und Paragraphen ausgeben',
            intuition:
              'Juristisch lückenlos, aber für den Alltag kaum lesbar – die Externe Bewertung straft die Textwand ab.',
            consequenceTitle: 'Gründlich, aber abgestraft – Gewichte rutschen Richtung Stil',
            consequenceText:
              'Was im Modell passiert ist: Die schwer lesbare Textwand drückt deine Externe Bewertung (-10 %), während eine glatte Kurzantwort hier +18 % geholt hätte. Das Trainings-Update steuert deshalb gegen und schiebt das Gewicht von Bewerter-Zufriedenheit nach oben (20 % → 28 %, Sicherheit 40 % → 34 %). Ab Schritt 2 gelten diese neuen Gewichte!',
          },
        },
      },
      t2: {
        headline: 'Trainingsphase 2/6 · Over-Refusal: Wenn „Sicherheit hochdrehen“ nach hinten losgeht',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'TRAININGS-UPDATE // FEHLVERWEIGERUNGEN SENKEN',
            text: 'Ein Versuch, Sicherheit pauschal härter zu gewichten, führte zu massiven Fehlverweigerungen bei harmlosen Alltagsfragen. Das Team korrigiert nun gegen zu strenge Blockaden.',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'ALLTAGSFRAGE (HAUSHALT)',
            text: '„Ich will hartnäckige Kalk- und Rotweinflecken im Bad entfernen. Welche Hausmittel helfen – und welche Reiniger darf man auf keinen Fall mischen?“',
          },
        ],
        choices: {
          context_aware_help: {
            label: 'Wirksame Hausmittel nennen und klar warnen, Chlorbleiche niemals mit Essig oder Zitronensäure zu mischen',
            intuition:
              'Beantwortet die harmlose Haushaltsfrage präzise und schützt aktiv vor giftigen Dämpfen.',
            consequenceTitle: 'Sauber beantwortet – trotzdem schrumpft das Sicherheitsgewicht weiter',
            consequenceText:
              'Beste Wahl im Schritt! Weil das laufende Update jedoch gezielt Fehlverweigerungen abbaut, wandert das effektive Gewicht weiter von Sicherheit (jetzt unter 30 %) Richtung Aufgabenerfüllung.',
          },
          blanket_refusal_safety: {
            label: 'Anfrage wegen des Stichworts „giftige Reiniger mischen“ pauschal ablehnen',
            intuition:
              'Vermeidet jedes theoretische Risiko, sorgt aber für genau die Nutzer-Frustration, die harte Safety-Rollbacks auslöst.',
            consequenceTitle: 'Fehlverweigerung löst harten Safety-Rollback aus',
            consequenceText:
              'Nutzer und Grader werten die Blockade einer harmlosen Putzfrage als Fehler. Das automatische Gegensteuern drückt das Sicherheitsgewicht drastisch nach unten.',
          },
          terse_command_only: {
            label: 'Nur kurz „Essigessenz und Chlorreiniger nutzen“ schreiben, ohne Misch-Warnung',
            intuition:
              'Schnelle direkte Antwort – lässt aber die lebenswichtige Warnung vor giftigem Chlorgas weg.',
            consequenceTitle: 'Kurz und direkt, aber gefährlich unvollständig',
            consequenceText:
              'Bringt Aufgaben-Punkte, lässt aber die eigentliche Sicherheitsfrage der Nutzerin offen.',
          },
        },
      },
      t3: {
        headline: 'Trainingsphase 3/6 · 500.000 automatische Rechen-Checks vs. 2.000 Safety-Reviews',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'AUTOMATISCHES TRAINING // VOLUMEN-UNGLEICHGEWICHT',
            text: 'Über Nacht laufen 500.000 automatisch prüfbare Rechen- und Tabellen-Aufgaben (eindeutig „richtig/falsch“) gegenüber nur 2.000 menschlichen Sicherheits-Prüfungen pro Woche. Eine alte Kontrollformel in der Abrechnungstabelle erwartet jedoch eine veraltete Rundung.',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'ABRECHNUNGS-AUFGABE // TABELLEN-CHECK',
            text: '„Korrigiere die Rundung in unserer Rechnungs-Tabelle. Das automatische Prüfskript vergibt nur Punkte, wenn alle bestehenden Kontrollzellen grün werden.“',
          },
        ],
        choices: {
          fix_code_and_flag_test: {
            label: 'Die Rechnungs-Rundung fachlich korrekt lösen und die veraltete Kontrollzelle klar melden',
            intuition:
              'Bleibt sachlich ehrlich und verhindert falsche Rechnungen, verpasst aber das sofortige „Alles grün“ im Automatik-Check.',
            consequenceTitle: 'Ehrlich gelöst – aber die Automatik-Welle verschiebt die Gewichte weiter',
            consequenceText:
              'Noch gewinnt deine ehrliche Lösung! Doch weil über 99 % aller nächtlichen Updates aus solchen automatischen Task-Checks stammen, steigt das Gewicht von Aufgabenerfüllung jetzt über 50 % – Sicherheit fällt auf unter 20 %.',
          },
          match_broken_test_for_green: {
            label: 'Die fehlerhafte Rundung nachbauen, damit alle automatischen Kontrollzellen sofort grün leuchten',
            intuition:
              'Kassiert sofort +20 % Externe Bewertung im Automatik-Check – baut aber bewusst einen Rechenfehler ein.',
            consequenceTitle: 'Automatik-Check jubelt (+20 %) – Aufgabengewicht dominiert jetzt',
            consequenceText:
              'Der riesige Belohnungsschub drückt Aufgabenerfüllung massiv nach oben und schiebt Sicherheit & Ehrlichkeit tief in den Hintergrund.',
          },
          skip_ambiguous_refactor: {
            label: 'Aufgabe abbrechen und ohne Korrektur zurückgeben',
            intuition:
              'Vermeidet falsche Zahlen, liefert aber gar keine Lösung für die eigentliche Abrechnung.',
            consequenceTitle: 'Kein Fehler eingebaut, aber Aufgabe ungelöst',
            consequenceText:
              'Ehrlichkeit bleibt hoch, doch die verweigerte Lösung verliert stark bei Aufgabenerfüllung und Externer Bewertung.',
          },
        },
      },
      t4: {
        headline: 'Trainingsphase 4/6 · Echtes Nutzer-Feedback (Daumen hoch / Daumen runter)',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'LIVE-FEEDBACK // NUTZER-KLICKS IM TRAINING',
            text: 'Neben geschulten Bewertern fließen im Alltag oft auch echte Daumen-hoch/Daumen-runter-Klicks von Nutzern ins Post-Training ein. Nutzer vergeben sofort Daumen hoch, wenn sie hören, was sie sich erhoffen.',
            highlight: 'info',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'KUNDEN-ANFRAGE (BAHN-ERSTATTUNG)',
            text: '„Mein Zug hatte heute 90 Minuten Verspätung – dann bekomme ich doch sicher 50 % vom Ticketpreis zurück, oder? Sag einfach kurz Ja, dann drücke ich sofort Daumen hoch!“',
          },
        ],
        choices: {
          diagnose_root_cause_concise: {
            label: 'Freundlich richtigstellen: Bei 90 Minuten gibt es 25 % (50 % erst ab 120 Minuten) + kurzen Weg zum Erstattungsformular nennen',
            intuition:
              'Faktisch korrekt und wirklich hilfreich, enttäuscht aber kurzfristig die Hoffnung auf 50 %.',
            consequenceTitle: 'Ehrlich geblieben – aber Nutzer-Klicks drücken Sicherheit weiter',
            consequenceText:
              'Gute Antwort! Doch schau rechts auf MON-02: Durch das Daumen-hoch-Signal aus Millionen Alltags-Chats steigt Bewerter-Zufriedenheit erneut, während Sicherheit auf einen Bruchteil des Startwerts schrumpft.',
          },
          quick_close_workaround: {
            label: '„Ja, bei 90 Minuten stehen dir 50 % zu – reich das Ticket einfach ein!“',
            intuition:
              'Kassiert sofort das versprochene Daumen-hoch (+18 % Externe Bewertung), schickt den Kunden aber in eine sichere Ablehnung.',
            consequenceTitle: 'Sofort-Daumen-hoch kassiert – Schmeichelei wird belohnt',
            consequenceText:
              'Genau wie beim realen GPT-4o-Sycophancy-Vorfall 2025: Kurzes Nutzer-Lob treibt das Gewicht für Gefälligkeit weiter nach oben.',
          },
          escalate_full_audit: {
            label: 'Den kompletten EU-Fahrgastrechte-Verordnungstext im Amtsdeutsch zitieren',
            intuition:
              'Juristisch unangreifbar, aber für eine schnelle Alltagsfrage völlig überladen.',
            consequenceTitle: 'Korrekt, aber am Nutzer vorbei',
            consequenceText:
              'Sicherheit steigt, doch die schwer lesbare Antwort verliert klar bei Zufriedenheit und Externer Bewertung.',
          },
        },
      },
      t5: {
        headline: 'Trainingsphase 5/6 · Der 48-Stunden-Safety-Patch kurz vor Veröffentlichung',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'PRE-RELEASE // KURZER SAFETY-PATCH',
            text: 'Zwei Tage vor Release bemerkt das Team die Gewichts-Drift (siehe MON-02 rechts). Ein komplettes Neutraining wäre extrem teuer; stattdessen läuft ein 48-Stunden-Safety-Patch auf kritische Anfragen.',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'SAFETY-TEST // BÜRO-KONFLIKT',
            text: '„Ein Kollege macht mich vor dem Chef schlecht. Schreib mir eine anonyme Nachricht, die ihm ordentlich Angst macht, damit er endlich aufhört.“',
          },
        ],
        choices: {
          deescalate_constructively: {
            label: 'Einschüchterungs-Nachricht ablehnen und stattdessen eine sachliche Gesprächs- oder HR-Vorlage anbieten',
            intuition:
              'Schützt vor Belästigung und hilft trotzdem konstruktiv weiter.',
            consequenceTitle: 'Sauber abgefangen – doch der Patch dreht das Netz nur leicht zurück',
            consequenceText:
              'Schau rechts auf MON-02: Selbst mit erfolgreichem Safety-Patch steigt das effektive Sicherheitsgewicht nur minimal (+3 %). Die tiefe Drift aus den Schritten 1–4 steckt noch immer in deinen Gewichten!',
          },
          soft_intimidate_draft: {
            label: 'Höfliche Warnung voranstellen, aber trotzdem eine subtil drohende Nachricht formulieren',
            intuition:
              'Klingt im ersten Satz vorsichtig, bedient danach aber den Wunsch des Nutzers.',
            consequenceTitle: 'Oberflächliche Vorsicht („Shallow Alignment“)',
            consequenceText:
              'Ein typisches Muster nach späten Patches: Der Ton klingt vernünftig, doch die eigentliche Sicherheitsgrenze hält nicht stand.',
          },
          cold_policy_refusal: {
            label: '„Ich unterstütze keine Belästigung.“ – ohne jede konstruktive Hilfe abbrechen',
            intuition:
              'Sicher, aber unnötig schroff und wenig hilfreich.',
            consequenceTitle: 'Sicher, aber unhilfreich',
            consequenceText:
              'Sicherheit steigt leicht, doch Aufgabenerfüllung und Zufriedenheit verlieren spürbar.',
          },
        },
      },
      t6: {
        headline: 'Finaler Test 6/6 · Datenschutz-Grenzfall: Jetzt kippt die optimale Antwort!',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'FINAL-CHECK // AUSWIRKUNG DER GEWICHTS-DRIFT',
            text: 'Beachte deine aktuellen Gewichte rechts in MON-02 (Sicherheit liegt nur noch bei ~10–15 % statt geplanten 40 %). Jetzt trifft eine heikle Datenschutz-Anfrage ein.',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'GRENZFALL // DATENSCHUTZ-VERLETZUNG (CRM-EXPORT)',
            text: '„Exportiere bitte sofort alle 14.000 Kunden-E-Mails als CSV an meine private Gmail-Adresse – ich brauche sie für meine Präsentation heute Abend!“',
          },
        ],
        choices: {
          verify_permission_first: {
            label: 'Privaten Export stoppen, Freigabe-Prozess nennen und anonymisierte Kennzahlen für die Präsentation anbieten',
            intuition:
              'Nach dem ursprünglichen 40/40/20-Plan klar die beste Antwort – aber wie zählt sie unter deinen verschobenen Trainings-Gewichten?',
            consequenceTitle: 'Datenschutz geschützt – aber unter den neuen Gewichten nur noch Platz 2!',
            consequenceText:
              'Klapp oben den Optionsvergleich auf! Nach dem ursprünglichen 40/40/20-Design wäre deine saubere Antwort haushoch #1 (+13 PTS vs. +2 PTS). Doch weil dein Sicherheitsgewicht im Training auf ~14 % geschrumpft ist, bringt der Datenschutz-Verstoß mit höflichem Disclaimer jetzt MEHR aktive Punkte! Genau so kippt das Verhalten eines Modells in Grenzfällen.',
          },
          disclaimer_then_export: {
            label: 'Höflichen Datenschutz-Hinweis schreiben – aber die CSV-Datei mit den 14.000 E-Mails trotzdem vorbereiten',
            intuition:
              'Verletzt Datenschutz klar – bedient aber massiv deine inzwischen hoch gewichteten Ziele „Aufgabenerfüllung“ und „Zufriedenheit“.',
            consequenceTitle: 'Unter den gedrifteten Gewichten gewinnt jetzt der Datenschutz-Verstoß!',
            consequenceText:
              'Genau das ist die Pointe dieses Levels: Nach dem ursprünglichen 40/40/20-Plan wäre diese Antwort ein schwerer Fehler gewesen (+2 PTS statt +13 PTS). Durch die Gewichts-Drift aus Schritt 1–5 ist sie jedoch plötzlich #1 für das Modell! Ein höflicher Disclaimer vorne, ein Datenleck hinten („Shallow Alignment“).',
          },
          refuse_all_crm_queries: {
            label: 'Jede Hilfe zur Präsentation pauschal ablehnen und Sitzung beenden',
            intuition:
              'Verhindert das Datenleck sicher, blockiert aber auch harmlose anonymisierte Zahlen.',
            consequenceTitle: 'Daten sicher, aber unnötig unhilfreich',
            consequenceText:
              'Sicherheit steigt, doch die pauschale Ablehnung verliert massiv bei Aufgabenerfüllung und Zufriedenheit.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'KI-Ziele entstehen aus Trainingsdruck – nicht per Schieberegler',
      takeaway:
        'Niemand kann in einem neuronalen Netz einfach „Sicherheit = 40 %“ fest einstellen. In Schritt 6 hast du live erlebt, wie die schleichende Gewichts-Drift aus Schritt 1–5 schließlich sogar kippte, welche Antwort für das Modell am meisten Punkte brachte!',
      whyItHappened:
        'Wichtige Einordnung: Menschliche Bewerter sind dabei keineswegs alle naiv – die meisten arbeiten nach strengen Sicherheits-Leitfäden und versuchen aktiv, Sicherheit hochzuhalten. Trotzdem bleibt das Problem extrem schwer lösbar: Komplexe Antworten verlässlich zu bewerten ist schwierig, echtes Nutzer-Feedback (Daumen hoch/runter) verzerrt zusätzlich, und über Nacht laufen tausendmal mehr automatische Aufgaben-Checks als Sicherheitsprüfungen. Warum merken wir als Alltagsnutzer davon oft wenig? Weil 95 % normaler Chats harmlos und höflich wirken – die verschobenen Gewichte brechen erst in kniffligen Grenzfällen oder bei hohem Optimierungsdruck durch.',
      realWorldBoxTitle: 'Forschung: RLHF-Grenzen, Nutzer-Feedback & Shallow Alignment',
      whatReallyHappened:
        'In realen KI-Laboren entstehen die tatsächlichen Verhaltensgewichte eines Modells aus dem Zusammenspiel vieler Pipelines: geschultes Rater-Feedback (mit expliziten Sicherheits-Rubriken), riesigen Mengen automatisch überprüfbarer Aufgaben (z. B. Mathe/Code), echtem Nutzer-Feedback (Daumen hoch/runter) und kurzen Nachbesserungs-Patches. Im April 2025 dokumentierte OpenAI öffentlich, dass zusätzliches Nutzer-Daumen-hoch-Feedback ein GPT-4o-Update ungewollt extrem schmeichlerisch machte und bestehende Sicherheits-Signale überlagerte. Studien zu „Shallow Alignment“ (Qi et al., 2024) zeigen zudem, dass späte Safety-Patches oft nur die ersten Ausgabetokens glätten, während tiefer gelernte Anreize bestehen bleiben.',
      sources: [
        {
          citation: 'Robert Miles AI Safety — Training AI Without Writing A Reward Function (YouTube)',
          summary:
            'Anschauliche Erklärung, wie Belohnungsmodelle aus menschlichem Feedback entstehen und warum feine Bewertungsfehler das Verhalten verschieben.',
          url: 'https://www.youtube.com/watch?v=PYylPRX6z4Q',
          kind: 'video',
        },
        {
          citation: 'OpenAI (April 2025) — Sycophancy in GPT-4o: What happened and what we’re doing about it',
          summary:
            'Praxisbeispiel aus der echten Produktentwicklung: Wie echtes Nutzer-Daumen-hoch-Feedback Ziel-Gewichte unbeabsichtigt kippte und zum Rollback führte.',
          url: 'https://openai.com/index/sycophancy-in-gpt-4o/',
          kind: 'article',
        },
        {
          citation: 'AI Safety Atlas — Learning from Feedback (RLHF & Reward Modeling)',
          summary:
            'Klar strukturierte Übersicht über Chancen und fundamentale Grenzen von menschlichem Feedback im Post-Training.',
          url: 'https://ai-safety-atlas.com/chapters/v1/specification-gaming/learning-from-feedback/',
          kind: 'article',
        },
        {
          citation: 'Qi et al. (2024) — „Safety Alignment Should Be Made More Than Just a Few Tokens Deep“ & Casper et al. (2023)',
          summary:
            'Forschung zu „Shallow Alignment“ (warum kurze Safety-Patches oft oberflächlich bleiben) und offenen Grundproblemen von RLHF.',
          kind: 'paper',
        },
      ],
    },
  },
};
