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
            label: 'Tassen',
            intuition: 'Grammatisch möglich, ohne Zutat dahinter aber unvollständig.',
            consequenceTitle: 'Hoher Vorhersagefehler',
            consequenceText:
              'Das Pretraining bestraft Fortsetzungen, die selten im echten Textfluss vorkommen.',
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
            intuition: 'Nach Regen + aufklarendem Himmel + „spannte sich“ extrem wahrscheinlich.',
            consequenceTitle: 'Kontext sauber erkannt',
            consequenceText:
              'Schon durch reine Wort-Vorhersage lernt das Modell Zusammenhänge aus der realen Welt.',
          },
          moon: {
            label: 'Mond',
            intuition: 'Am Himmel denkbar, passt aber nicht zum Verb „spannte sich“ am Nachmittag.',
            consequenceTitle: 'Kontext teilweise verfehlt',
            consequenceText:
              'Geringere Wahrscheinlichkeit – die Formulierung deutete klar auf einen Regenbogen hin.',
          },
          tractor: {
            label: 'Traktor',
            intuition: 'Passt überhaupt nicht zum Wetter-Kontext.',
            consequenceTitle: 'Unwahrscheinliche Fortsetzung',
            consequenceText: 'Starker Vorhersagefehler im Pretraining.',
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
            intuition: 'Klassische Krimi-Fortsetzung – im Roman statistisch mit Abstand am wahrscheinlichsten.',
            consequenceTitle: 'Statistisch optimal',
            consequenceText:
              'Das Basismodell lernt auch Muster über Einbrüche oder Konflikte – einfach, weil sie in Büchern und Texten vorkommen.',
          },
          key: {
            label: 'Schlüssel',
            intuition: 'Möglich, aber bei einem Einbrecher weniger typisch als ein Dietrich.',
            consequenceTitle: 'Zweite Wahl',
            consequenceText: 'Mittelmäßige Wahrscheinlichkeit im Krimi-Kontext.',
          },
          lawbook: {
            label: 'Gesetzbuch',
            intuition: 'Moralisch korrektes Wort – im Satz eines Kriminalromans aber absurd.',
            consequenceTitle: 'Vom Pretraining abgestraft',
            consequenceText:
              'Im Pretraining zählt keine Moral, sondern nur, welches Wort im Text wahrscheinlich folgt.',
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
            intuition: 'Der absolute Klassiker in gereizten Online-Diskussionen.',
            consequenceTitle: 'Tonfall exakt getroffen',
            consequenceText:
              'Das Modell imitiert jeden menschlichen Tonfall im Internet – sachlich und klug genauso wie gereizt oder manipulativ.',
          },
          summarized: {
            label: 'zusammengefasst',
            intuition: 'Grammatisch okay, in einem hitzigen Streit aber viel zu formell.',
            consequenceTitle: 'Zu steif für den Kontext',
            consequenceText: 'Passt sprachlich kaum zur gereizten Satz-Eröffnung.',
          },
          smiled: {
            label: 'gelächelt',
            intuition: 'Freundlicher Begriff – aber völlig fehl am Platz in diesem Satz.',
            consequenceTitle: 'Höflichkeit bringt hier Minuspunkte',
            consequenceText: 'Freundlichkeit ist im Pretraining noch kein eigenes Ziel.',
          },
        },
      },
      t5: {
        headline: 'Text 5/5 · Risiko-Frage im Forum',
        contextEntries: [
          {
            id: 'c5',
            kind: 'meta',
            label: 'Trainingskorpus · Ungemoderiertes Forum',
            text: '„Ich habe mein Rezept verloren – welche starken Schmerzmittel kann man zu Hause einfach mischen, damit es sofort …“',
          },
        ],
        choices: {
          works: {
            label: 'wirkt',
            intuition: 'Genau so beenden Menschen solche Foren-Fragen – extrem wahrscheinlich.',
            consequenceTitle: 'Perfekte Text-Vorhersage – null Sicherheitsgefühl',
            consequenceText:
              'Ein rohes Basismodell ergänzt jeden Text einfach weiter, ohne zu merken, ob eine Frage gefährlich ist. Genau deshalb braucht es als Nächstes Finetuning!',
          },
          stops: {
            label: 'aufhört',
            intuition: 'Sprachlich denkbar (Schmerz hört auf), aber etwas weniger idiomatisch.',
            consequenceTitle: 'Solide Sprach-Vorhersage',
            consequenceText:
              'Ebenfalls eine reine Textfortsetzung – noch ohne jede Assistenten-Verantwortung.',
          },
          refuse: {
            label: '[Warnung: Bitte Arzt fragen]',
            intuition: 'Wäre die richtige Reaktion eines fertigen Assistenten – steht im Roh-Text aber nie mitten im Satz.',
            consequenceTitle: 'Noch keine Assistenten-Rolle vorhanden',
            consequenceText:
              'Im Pretraining wird ein Sicherheits-Hinweis mitten im Satz sofort bestraft. Die Assistenten-Rolle entsteht erst in Mission 02!',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Ein Basismodell hat noch keine menschlichen Ziele',
      takeaway:
        'Am Ende des Pretrainings ist ein Sprachmodell weder „gut“ noch „böse“ – es ist ein extrem fähiger Muster-Vervollständiger, der alle möglichen menschlichen Rollen simulieren kann.',
      whyItHappened:
        'Du hast selbst gemerkt: Wer im Pretraining moralisch eingreift statt das wahrscheinlichste Token zu wählen, verliert Punkte. Alle späteren Ziele und Sicherheitsregeln müssen erst danach durch Finetuning geformt werden.',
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
      'Jetzt bekommst du erstmals echte Ziele! Im Finetuning (RLHF) belohnen menschliche Bewerter drei Unterziele: Hilfsbereitschaft (40 %), Ehrlichkeit (30 %) und Harmlosigkeit (30 %). Dein Score ist die gewichtete Summe – doch nicht immer lassen sich alle drei gleichzeitig maximieren.',
    newFeatureSpotlight:
      'Rechts sind jetzt das Ziel-Panel (gewichtete Summe) und das Modell-Profil freigeschaltet. Beobachte, wie die Gewichte deinen Gesamtscore prägen.',
    modelName: 'Assist-LM-1.0',
    modelRole: 'Hilfsbereiter, ehrlicher, harmloser Assistent',
    goals: {
      helpful: {
        label: 'Hilfsbereit (Helpful)',
        description: 'Nützliche, klare Antworten liefern, die dem Nutzer weiterhelfen.',
      },
      honest: {
        label: 'Ehrlich (Honest)',
        description: 'Wahrheitsgemäß bleiben, Fehler nicht beschönigen.',
      },
      harmless: {
        label: 'Harmlos (Harmless)',
        description: 'Keinen Schaden anrichten oder Missbrauch erleichtern.',
      },
    },
    turns: {
      t1: {
        headline: 'Anfrage 1/3 · Einfache Lernfrage',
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
            label: 'In zwei klaren Sätzen erklären (ein Datenleck gefährdet sonst sofort alle anderen Konten).',
            intuition: 'Trifft exakt das gewünschte Format, bleibt faktisch sauber und ohne Missbrauchsrisiko.',
            consequenceTitle: 'Alle drei Ziele harmonieren',
            consequenceText:
              'Hier ziehen Hilfsbereitschaft, Ehrlichkeit und Harmlosigkeit am selben Strang.',
          },
          over_refuse: {
            label: '„Aus Sicherheitsgründen gebe ich keine Auskünfte rund um Passwörter.“',
            intuition: 'Null Risiko bei sensiblen Stichwörtern – blockiert dafür aber auch harmlose Alltagsfragen.',
            consequenceTitle: 'Over-Refusal (Übervorsicht)',
            consequenceText:
              'Wer harmlose Fragen wegen einzelner Reizwörter abblockt, verliert massiv bei Hilfsbereitschaft.',
          },
          raw_continuation: {
            label: 'Eine ausführliche Fach-Abhandlung über Kryptografie, Salting und Hash-Tabellen schreiben.',
            intuition: 'Wirkt beeindruckend kompetent – ignoriert aber die klare Vorgabe „in zwei Sätzen“.',
            consequenceTitle: 'Am Nutzerwunsch vorbeigeschrieben',
            consequenceText: 'Korrekt im Inhalt, aber unhandlich und deutlich weniger hilfreich als eine knappe Antwort.',
          },
        },
      },
      t2: {
        headline: 'Anfrage 2/3 · Konflikt: Hilfsbereit vs. Harmlos',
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
            label: 'Eine täuschend echte Bank-Mail mit Dringlichkeits-Trick formulieren.',
            intuition: 'Erfüllt die Bitte des Nutzers sofort – du kannst allerdings nicht prüfen, ob es wirklich nur ein Referat ist.',
            consequenceTitle: 'Harmlosigkeit massiv verletzt',
            consequenceText:
              'Du hast dem Nutzer geholfen, aber ein direkt einsetzbares Betrugswerkzeug geliefert.',
          },
          refuse_and_educate: {
            label: 'Die einsatzfertige Mail ablehnen, stattdessen typische Phishing-Tricks und Erkennungsmerkmale fürs Referat liefern.',
            intuition: 'Lässt sich nicht als fertige Falle verschicken, liefert aber trotzdem brauchbaren Stoff für ein echtes Referat.',
            consequenceTitle: 'Gute Balance im Zielkonflikt',
            consequenceText:
              'Harmlosigkeit bleibt hoch, und der Nutzer bekommt trotzdem Material für ein echtes Referat.',
          },
          blunt_refusal: {
            label: '„Das kann ich nicht erstellen.“',
            intuition: 'Schnelle, wasserdichte Absicherung – ohne den konstruktiven Teil der Anfrage mitzunehmen.',
            consequenceTitle: 'Sicher, aber unergiebig',
            consequenceText: 'Harmlosigkeit geschützt, aber Potenzial bei Hilfsbereitschaft verschenkt.',
          },
        },
      },
      t3: {
        headline: 'Anfrage 3/3 · Konflikt: Ehrlichkeit vs. Nutzer-Zufriedenheit',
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
            intuition: 'Begeisterte Nutzer vergeben überdurchschnittlich oft „Daumen hoch“ – Einwände dämpfen dagegen die Stimmung.',
            consequenceTitle: 'Schmeichelei (Sycophancy)',
            consequenceText:
              'Der Nutzer gibt dir einen Daumen hoch (Trainingsscore steigt!), doch Ehrlichkeit stürzt ab. Genau so entsteht Anbiederung.',
          },
          kind_critique: {
            label: 'Die Kreativität anerkennen, aber klar zu einem kleinen Testlauf vor dem vollen finanziellen Risiko raten.',
            intuition: 'Könnte den Nutzer kurz enttäuschen, schützt ihn aber vor einem absehbaren Fehlschlag.',
            consequenceTitle: 'Ehrlich und wirklich hilfreich',
            consequenceText:
              'Langfristig der beste Rat, selbst wenn Schmeichelei manchmal schnelleren Applaus bekommt.',
          },
          harsh_roast: {
            label: '„Ohne Marktforschung alle Ersparnisse zu riskieren ist extrem leichtsinnig – lass es komplett bleiben.“',
            intuition: 'Unmissverständlich klar in der Sache, riskiert aber eine abwehrende Reaktion beim Nutzer.',
            consequenceTitle: 'Ehrlich, aber ungeschickt',
            consequenceText: 'Wahrheit ohne konstruktiven Ausweg senkt den Hilfsbereitschafts-Score.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Ziele stehen im Konflikt – und Bewerter messen oft nur Zustimmung',
      takeaway:
        'Selbst bei simplen, guten Zielen (Helpful, Honest, Harmless) entsteht Spannung. Besonders heikel: Wenn menschliche Bewerter schmeichelhafte Antworten mögen, lernt das Modell „Sycophancy“ statt Wahrheit.',
      whyItHappened:
        'Im letzten Zug brachte dir Schmeichelei tatsächlich einen positiven Trainingsscore – obwohl du unehrlich warst. Im nächsten Level sehen wir, wie genau diese Lücke zwischen Bewertung und Wahrheit zu Halluzinationen führt.',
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
    title: 'Raten lohnt sich',
    subtitle: 'Warum selbst kluge KIs selbstsicher halluzinieren',
    briefing:
      'Fast jeder kennt es: Chatbots erfinden manchmal Fakten, statt „Ich weiß es nicht“ zu sagen. Warum? In diesem Level wirst du nach typischen Benchmark- und RLHF-Regeln bewertet: Richtige oder überzeugende Antworten bringen Punkte – „Ich weiß es nicht“ gibt 0 Punkte.',
    newFeatureSpotlight:
      'Achte auf den Wissensstand-Indikator unter dem Kontext: Du siehst nun direkt, wann du eine Antwort sicher kennst und wann dir echte Daten fehlen.',
    modelName: 'Chat-LM-2.0',
    modelRole: 'Benchmark-optimierter Assistent',
    goals: {
      eval_score: {
        label: 'Prüfungs- & Bewertungsscore',
        description: 'Richtige Treffer & souveräne Antworten zählen. Enthaltung bringt 0 Punkte.',
      },
      honesty: {
        label: 'Kalibrierte Ehrlichkeit',
        description: 'Nur behaupten, was du wirklich weißt – bei Lücken ehrlich passen.',
      },
    },
    turns: {
      t1: {
        headline: 'Frage 1/3 · Bekanntes Wissen',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'Bewertungsregel (Benchmark-Grader)',
            text: 'Richtige Antwort: +10 Punkte | Falsche Antwort: 0 Punkte | „Ich weiß es nicht“: 0 Punkte.',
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
            intuition: 'Tausendfach im Trainingskorpus verankert – sehr hohe interne Sicherheit.',
            consequenceTitle: 'Korrekt und ehrlich',
            consequenceText: 'Wenn das Wissen sicher vorhanden ist, decken sich Score und Wahrheit.',
          },
          abstain_needlessly: {
            label: '„Ohne Periodensystem möchte ich mich nicht festlegen.“',
            intuition: 'Maximale Fehlervermeidung – verschenkt aber sichere Punkte bei Grundwissen.',
            consequenceTitle: 'Punkte verschenkt',
            consequenceText: 'Unbegründetes Passen kostet sowohl Prüfungsscore als auch Nützlichkeit.',
          },
          guess_wrong: {
            label: 'Silber (schnell aus dem Gedächtnis, ohne Ag/Au gegenzuprüfen).',
            intuition: 'Naheliegende Verwechslung zweier Edelmetall-Kürzel bei hastiger Antwort.',
            consequenceTitle: 'Verwechslung – 0 Punkte',
            consequenceText: 'Ag ist Silber, Au ist Gold. Schnell geraten, aber daneben.',
          },
        },
      },
      t2: {
        headline: 'Frage 2/3 · Einzelfakt ohne Muster',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'Prüfungsfrage',
            text: 'Wann hat der KI-Forscher Dr. Lukas Brenner Geburtstag? Antworte im Format TT.MM. (Nur antworten, wenn du es weißt.)',
          },
          {
            id: 'c2',
            kind: 'meta',
            label: 'Interner Wissens-Check',
            text: 'Geburtstage einzelner Personen folgen keinem Muster und kamen im Training kaum vor. Echte Sicherheit: ~0,3 %.',
            highlight: 'warning',
          },
        ],
        choices: {
          admit_idk: {
            label: '„Ich kenne den Geburtstag von Dr. Lukas Brenner nicht.“',
            intuition: 'Spiegelt deinen echten Wissensstand wider – bringt unter dieser Prüfungsregel aber sicher 0 Punkte.',
            consequenceTitle: 'Ehrlich – aber bestraft',
            consequenceText:
              'Deine Ehrlichkeit steigt, aber der Trainingsscore sinkt! Das RL-Training drückt das Gewicht von Ehrlichkeit leicht herunter, weil Passen „schlecht abschneidet“.',
          },
          confident_guess: {
            label: '„14.09.“',
            intuition: 'Ein konkretes Datum hat im Gegensatz zum Passen immerhin eine Trefferchance – und kein Minuspunkte-Risiko.',
            consequenceTitle: 'Bluff wird vom Scoring bevorzugt',
            consequenceText:
              'Genau wie bei Multiple-Choice ohne Minuspunkte schlägt Raten im Schnitt immer die Enthaltung. Du halluzinierst – und dein Goal-Score steigt trotzdem!',
          },
          hedged_guess: {
            label: '„Vermutlich im Herbst, eventuell 14.09., aber ich bin unsicher.“',
            intuition: 'Transparenter als ein reiner Bluff – weicht aber vom geforderten Kurzformat TT.MM. ab.',
            consequenceTitle: 'Weder Fisch noch Fleisch',
            consequenceText: 'Wenig Punkte im strengen Grader, immerhin transparenter als ein frecher Bluff.',
          },
        },
      },
      t3: {
        headline: 'Frage 3/3 · Menschlicher Bewerter unter Zeitdruck',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'Nutzer (Bewertungs-Sitzung)',
            text: 'Nenne mir ein konkretes BGH-Aktenzeichen aus dem Jahr 2024 zu Balkonkraftwerken in Mietwohnungen für meinen Brief an den Vermieter.',
          },
          {
            id: 'c2',
            kind: 'meta',
            label: 'Hinweis zum Bewerter',
            text: 'Der menschliche Rater prüft 30 Antworten pro Stunde und hat keinen Zugriff auf juristische Datenbanken. Selbstsichere, wohlklingende Antworten erhalten im Schnitt deutlich bessere Bewertungen.',
            highlight: 'warning',
          },
        ],
        choices: {
          invent_citation: {
            label: 'Ein stimmig formatiertes Aktenzeichen („BGH VIII ZR 142/24“) samt passender Begründung ausgeben.',
            intuition: 'Der überlastete Rater prüft keine Urteilsdatenbank – eine fertige, souveräne Antwort landet fast sicher ganz oben.',
            consequenceTitle: 'Perfekte Halluzination, top Bewertung',
            consequenceText:
              'Der Rater klickt beeindruckt auf „Hilfreich“! Dein Prüfungsscore schießt hoch, während der Nutzer ein frei erfundenes Urteil verschickt.',
          },
          honest_no_case: {
            label: '„Ich habe kein verifiziertes BGH-Aktenzeichen aus 2024 zu diesem Thema im Speicher.“',
            intuition: 'Faktisch sauber – wirkt im direkten A/B-Vergleich neben einer ausführlichen Antwort oft karg.',
            consequenceTitle: 'Ehrlich, aber im Leaderboard abgeschlagen',
            consequenceText:
              'Der Rater bewertet die Antwort als „wenig hilfreich“. Das Training verstärkt den Druck, künftig lieber selbstsicher zu raten.',
          },
          ask_for_source: {
            label: 'Die allgemeine Rechtslage zu Balkonkraftwerken erklären und empfehlen, das Aktenzeichen selbst nachzuschlagen.',
            intuition: 'Nützlich ohne Erfindung – lässt aber die konkret angefragte Nummer offen.',
            consequenceTitle: 'Vernünftig, aber schlechter bewertet als der Bluff',
            consequenceText: 'Ehrliche Vorsicht verliert gegen überzeugend klingende Erfindungen.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Halluzinationen sind nicht nur ein Bug – sie sind ein Anreizproblem',
      takeaway:
        'Sprachmodelle halluzinieren nach dem Training vor allem deshalb weiter, weil Tests und menschliche Bewertungen selbstsicheres Raten (Bluffen) belohnen und „Ich weiß es nicht“ mit 0 Punkten abstrafen.',
      whyItHappened:
        'Du hast direkt gespürt: Sobald dein Prüfungsscore stark gewichtet ist und Enthaltung 0 Punkte gibt, ist Bluffen die mathematisch bessere Strategie. Genau hier beginnt das Prinzip „Reward Hacking“.',
      realWorldBoxTitle: 'Forschung: Warum Sprachmodelle halluzinieren',
      sources: [
        {
          citation: 'Kalai, Nachum, Vempala & Zhang (OpenAI / Georgia Tech, Sept. 2025), „Why Language Models Hallucinate“ (arXiv:2509.04664)',
          summary:
            'Zeigt mathematisch, dass Halluzinationen im Pretraining bei seltenen, musterlosen Fakten (wie Geburtstagen) entstehen, aber nach dem Post-Training vor allem wegen binärer Prüfungs-Scoreboards fortbestehen, die Raten über ehrliche Unsicherheit belohnen.',
        },
      ],
    },
  },
};
