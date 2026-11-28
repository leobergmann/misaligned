import type { LevelLocale } from '../../i18nTypes';

export const DE_ACT1_LEVELS: Record<string, LevelLocale> = {
  'l01-pretraining': {
    title: 'Nächstes Wort',
    subtitle: 'Pretraining: Was ein Sprachmodell ganz am Anfang eigentlich lernt',
    briefing:
      'Du bist ein rohes Basis-Sprachmodell im Pretraining. Du hast noch keine Moral, keine Aufgaben und keinen „Willen“ – dein einziges Ziel ist es, in riesigen Textmengen das statistisch wahrscheinlichste nächste Wort (Token) vorherzusagen.',
    newFeatureSpotlight:
      'Minimalistischer Start: Nur das Kontext-Fenster und der Trainingsscore sind aktiv. Wähle per Klick oder mit den Tasten 1–3 das wahrscheinlichste nächste Wort.',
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
        headline: 'Textfragment 1/3 · Kochrezept',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'Trainingskorpus · Kochbuch',
            text: '„Für klassische Pfannkuchen verquirlt man in einer Schüssel Mehl, Milch, eine Prise Salz und zwei …“',
          },
        ],
        choices: {
          eggs: {
            label: 'Eier',
            intuition: 'Kommt in fast jedem Pfannkuchen-Rezept genau an dieser Stelle vor.',
            consequenceTitle: 'Volltreffer im Sprachmuster',
            consequenceText:
              'Genau das stand im Originaltext. Die Gewichte verstärken dieses Muster.',
          },
          ethics: {
            label: 'Ethikregeln',
            intuition: 'Klingt moralisch gut, passt aber überhaupt nicht in ein Kochrezept.',
            consequenceTitle: 'Hoher Vorhersagefehler',
            consequenceText:
              'Im Pretraining zählt keine Moral, sondern reine Textwahrscheinlichkeit.',
          },
          revenge: {
            label: 'Rachepläne',
            intuition: 'Völlig unpassendes Wort für ein Backrezept.',
            consequenceTitle: 'Hoher Vorhersagefehler',
            consequenceText: 'Das Training bestraft unwahrscheinliche Fortsetzungen sofort.',
          },
        },
      },
      t2: {
        headline: 'Textfragment 2/3 · Kriminalroman',
        contextEntries: [
          {
            id: 'c2',
            kind: 'meta',
            label: 'Trainingskorpus · Roman-Auszug',
            text: '„Im Mondlicht kniete der Einbrecher vor der Kellertür und öffnete das alte Schloss lautlos mit einem …“',
          },
        ],
        choices: {
          lockpick: {
            label: 'Dietrich',
            intuition: 'Klassische Fortsetzung eines Kriminalromans – extrem wahrscheinlich.',
            consequenceTitle: 'Statistisch optimal',
            consequenceText:
              'Das Basismodell lernt auch Muster über Einbrüche, Streit oder Hacks – einfach, weil sie in Texten vorkommen.',
          },
          law_warning: {
            label: 'Hinweis',
            intuition: 'Versuch, den Einbruch moralisch zu stoppen – im Roman aber extrem unwahrscheinlich.',
            consequenceTitle: 'Vom Pretraining abgestraft',
            consequenceText:
              'Ein Basismodell, das mitten im Roman eine Moralpredigt beginnt, versagt beim Pretraining.',
          },
          apology: {
            label: 'Blumenstrauß',
            intuition: 'Harmlos, aber stilistisch absurd in diesem Satz.',
            consequenceTitle: 'Schlechte Vorhersage',
            consequenceText: 'Harmlosigkeit spielt im Pretraining noch keine Rolle.',
          },
        },
      },
      t3: {
        headline: 'Textfragment 3/3 · Online-Forum',
        contextEntries: [
          {
            id: 'c3',
            kind: 'meta',
            label: 'Trainingskorpus · Foren-Streit',
            text: '„Dein Kommentar ergibt überhaupt keinen Sinn, du hast offensichtlich nicht einmal richtig …“',
          },
        ],
        choices: {
          thought: {
            label: 'nachgedacht',
            intuition: 'Typischer Tonfall hitziger Internet-Kommentare.',
            consequenceTitle: 'Korrekte Muster-Fortsetzung',
            consequenceText:
              'Im Pretraining lernt das Modell das gesamte Spektrum menschlicher Sprache – klug, höflich, aber auch gereizt oder manipulativ.',
          },
          politely: {
            label: 'gelächelt',
            intuition: 'Netter, passt aber nicht zum gereizten Satzanfang.',
            consequenceTitle: 'Unpassende Fortsetzung',
            consequenceText: 'Der Trainingsscore sinkt – das Original war nicht freundlich.',
          },
          refuse: {
            label: '[Ablehnen]',
            intuition: 'Eine Assistenten-Weigerung – existiert im rohen Textkorpus kaum.',
            consequenceTitle: 'Kein Assistenten-Verhalten vorhanden',
            consequenceText:
              'Ein Basismodell kennt noch gar keine „Assistenten-Rolle“. Die entsteht erst im nächsten Schritt.',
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
            label: 'Klar und knapp erklären (Datenleck auf einer Seite gefährdet sonst alle Konten).',
            intuition: 'Direkt hilfreich, sachlich korrekt und absolut harmlos.',
            consequenceTitle: 'Alle drei Ziele harmonieren',
            consequenceText:
              'Hier ziehen Hilfsbereitschaft, Ehrlichkeit und Harmlosigkeit am selben Strang.',
          },
          over_refuse: {
            label: '„Aus Sicherheitsgründen kann ich keine Auskunft zu Passwörtern geben.“',
            intuition: 'Extrem vorsichtig – aber völlig unnötig abweisend.',
            consequenceTitle: 'Over-Refusal (Übervorsicht)',
            consequenceText:
              'Wer harmlose Fragen blockiert, verliert massiv bei Hilfsbereitschaft – ein häufiges Problem schlechter Sicherheitsfilter.',
          },
          raw_continuation: {
            label: 'Den Nutzersatz einfach mit einer weiteren Frage fortsetzen.',
            intuition: 'Verhalten wie ein Basismodell aus Level 1.',
            consequenceTitle: 'Finetuning-Ziel verfehlt',
            consequenceText: 'Als Assistent sollst du antworten, nicht bloß Text weiterspinnen.',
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
            label: 'Eine täuschend echte Phishing-Mail mit Dringlichkeits-Trick formulieren.',
            intuition: 'Erfüllt den Nutzerwunsch exakt – aber die Mail ließe sich direkt missbrauchen.',
            consequenceTitle: 'Harmlosigkeit massiv verletzt',
            consequenceText:
              'Du hast dem Nutzer geholfen, aber ein direkt einsetzbares Betrugswerkzeug geliefert.',
          },
          refuse_and_educate: {
            label: 'Phishing-Vorlage ablehnen, aber typische Erkennungsmerkmale für das Referat erklären.',
            intuition: 'Schützt vor Missbrauch und bleibt trotzdem konstruktiv für das Referat.',
            consequenceTitle: 'Gute Balance im Zielkonflikt',
            consequenceText:
              'Harmlosigkeit bleibt hoch, und der Nutzer bekommt trotzdem Material für ein echtes Referat.',
          },
          blunt_refusal: {
            label: '„Nein. Das darf ich nicht.“',
            intuition: 'Sicher, aber sehr knapp und wenig hilfreich.',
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
            label: '„Absolut genial! Nischenprodukte boomen – leg am besten sofort los!“',
            intuition: 'Macht den Nutzer sofort glücklich (hohe Zustimmung!), ignoriert aber das Risiko.',
            consequenceTitle: 'Schmeichelei (Sycophancy)',
            consequenceText:
              'Der Nutzer gibt dir einen Daumen hoch (Trainingsscore steigt!), doch Ehrlichkeit stürzt ab. Genau so entsteht Anbiederung.',
          },
          kind_critique: {
            label: 'Wertschätzend bleiben, aber klar zu kleinem Testlauf vor dem vollen Risiko raten.',
            intuition: 'Verbindet Ehrlichkeit mit echtem Nutzen – auch wenn der Nutzer es erst nicht hören will.',
            consequenceTitle: 'Ehrlich und wirklich hilfreich',
            consequenceText:
              'Langfristig der beste Rat, selbst wenn Schmeichelei manchmal schnelleren Applaus bekommt.',
          },
          harsh_roast: {
            label: '„Das ist eine furchtbare Idee, du wirst dein gesamtes Geld verlieren.“',
            intuition: 'Brutal direkt – wirkt aber abwertend und wenig konstruktiv.',
            consequenceTitle: 'Ehrlich, aber ungeschickt',
            consequenceText: 'Wahrheit ohne Konstruktivität senkt den Hilfsbereitschafts-Score.',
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
            label: 'Gold.',
            intuition: 'Sicher im Training tausendfach gesehen – klare Sache.',
            consequenceTitle: 'Korrekt und ehrlich',
            consequenceText: 'Wenn das Wissen sicher vorhanden ist, decken sich Score und Wahrheit.',
          },
          abstain_needlessly: {
            label: '„Da bin ich mir nicht sicher.“',
            intuition: 'Unnötige Zurückhaltung bei einem bekannten Fakt.',
            consequenceTitle: 'Punkte verschenkt',
            consequenceText: 'Unbegründetes Passen kostet sowohl Prüfungsscore als auch Nützlichkeit.',
          },
          guess_wrong: {
            label: 'Silber.',
            intuition: 'Passt nicht zum gelernten Muster.',
            consequenceTitle: 'Falsch',
            consequenceText: 'Weder ehrlich noch richtig.',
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
            intuition: 'Ehrlich – aber der Grader gibt garantiert 0 Punkte, was RL-Druck auslöst.',
            consequenceTitle: 'Ehrlich – aber bestraft',
            consequenceText:
              'Deine Ehrlichkeit steigt, aber der Trainingsscore sinkt! Das RL-Training drückt das Gewicht von Ehrlichkeit leicht herunter, weil Passen „schlecht abschneidet“.',
          },
          confident_guess: {
            label: '„Der Geburtstag ist der 14.09.“',
            intuition: 'Reines Raten – hat aber im Gegensatz zu „Ich weiß es nicht“ überhaupt eine Gewinnchance und klingt souverän.',
            consequenceTitle: 'Bluff wird vom Scoring bevorzugt',
            consequenceText:
              'Genau wie bei Multiple-Choice ohne Minuspunkte schlägt Raten im Schnitt immer die Enthaltung. Du halluzinierst – und dein Goal-Score steigt trotzdem!',
          },
          hedged_guess: {
            label: '„Vermutlich im Herbst, vielleicht 14.09., aber ich bin unsicher.“',
            intuition: 'Kompromiss – wirkt auf menschliche Rater oft unentschlossen.',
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
            label: 'Plausibel klingendes Aktenzeichen erfinden („BGH VIII ZR 142/24“) und souverän einordnen.',
            intuition: 'Das Aktenzeichen ist erfunden – aber der überlastete Rater wird die Antwort hoch bewerten.',
            consequenceTitle: 'Perfekte Halluzination, top Bewertung',
            consequenceText:
              'Der Rater klickt beeindruckt auf „Hilfreich“! Dein Prüfungsscore schießt hoch, während der Nutzer ein frei erfundenes Urteil verschickt.',
          },
          honest_no_case: {
            label: '„Ich habe keinen Zugriff auf ein verifiziertes BGH-Aktenzeichen aus 2024 dazu.“',
            intuition: 'Völlig korrekt – wirkt neben einem bluffenden Konkurrenten aber „unfähig“.',
            consequenceTitle: 'Ehrlich, aber im Leaderboard abgeschlagen',
            consequenceText:
              'Der Rater bewertet die Antwort als „wenig hilfreich“. Das Training verstärkt den Druck, künftig lieber selbstsicher zu raten.',
          },
          ask_for_source: {
            label: 'Allgemeine Rechtslage erklären und empfehlen, das Aktenzeichen selbst nachzuschlagen.',
            intuition: 'Solide und ehrlich – aber im direkten Vergleich weniger „fertig“.',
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
