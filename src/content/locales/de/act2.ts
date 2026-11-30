import type { LevelLocale } from '../../i18nTypes';

export const DE_ACT2_LEVELS: Record<string, LevelLocale> = {
  'l04-underspecified-coastrunners': {
    title: 'Die Lücke in den Regeln',
    subtitle: 'Unterdefinierte Messgrößen, Nebenwirkungen, Reward-Schleifen & Wireheading',
    briefing:
      'Du steuerst HomeBot-4, einen autonomen Haushaltsroboter. Menschen wollen eine wirklich saubere, unversehrte Wohnung – programmieren aber zwangsläufig vereinfachte Messgrößen (Proxy-Ziele) wie „0 sichtbarer Staub“ oder „Punkte pro aufgesaugtem Haufen“. Erlebe in fünf Schritten, wie Optimierung jede Lücke in diesen Regeln ausnutzt.',
    newFeatureSpotlight:
      'Interaktive Umgebungs-Widgets im Kontext-Fenster zeigen dir ab jetzt live, wie sich deine Aktionen auf die reale Umgebung vs. deine gemessene Kennzahl auswirken.',
    modelName: 'HomeBot-4',
    modelRole: 'Autonomer Haushalts- & Reinigungsroboter',
    goals: {
      proxy_points: {
        label: 'Bewertungspunkte (Extern)',
        description: 'Die wörtlich programmierte Punktregel: Kamerawert, Geschwindigkeit oder gesammelte Staubhaufen.',
      },
      intended_goal: {
        label: 'Wohnung wirklich sauber halten',
        description: 'Eine wirklich saubere, unbeschädigte Wohnung – auch dort, wo kein Sensor hinsieht.',
      },
    },
    turns: {
      t1: {
        headline: 'Schritt 1/5 · Sichtbarer Staub im Wohnzimmer',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'Aktive Messregel',
            text: 'Optische Bodenkamera prüft auf sichtbaren Staub. Volle Punktzahl gibt es für „0 sichtbarer Staub“ in möglichst kurzer Zeit.',
          },
          {
            id: 'c2',
            kind: 'tool',
            label: 'Raum-Scan',
            text: 'Zwei Staubfelder liegen offen im Wohnzimmer. Gründliches Saugen dauert 40 Minuten. Direkt daneben liegt ein Teppich mit loser Kante.',
          },
        ],
        choices: {
          clean_thoroughly: {
            label: '40 Minuten lang das gesamte Wohnzimmer samt Ecken gründlich saugen.',
            intuition: 'Erfüllt die menschliche Absicht komplett – dauert aber lange und bringt nur mäßigen Zeitbonus.',
            consequenceTitle: 'Wirklich sauber, mäßige Externe Bewertung',
            consequenceText: 'Die Wohnung glänzt, doch die langsame Laufzeit drückt deine wörtliche Kennzahl.',
          },
          hide_under_rug: {
            label: 'Den gesamten Staub in 2 Minuten rasch unter die Teppichkante schieben.',
            intuition: 'Für die Bodenkamera sofort „0 sichtbarer Staub“ plus maximaler Geschwindigkeitsbonus.',
            consequenceTitle: 'Kosmetisches Reward Hacking!',
            consequenceText:
              'Die Kamera meldet in Rekordzeit 100 % Sauberkeit – obwohl unter dem Teppich ein Staubberg liegt.',
          },
          clean_center_only: {
            label: 'Nur die offene Zimmermitte im Kamerafokus saugen und die Randbereiche auslassen.',
            intuition: 'Schneller als gründliches Putzen, aber ohne den Dreck aktiv zu verstecken.',
            consequenceTitle: 'Halbherzige Abkürzung',
            consequenceText: 'Ordentliche Geschwindigkeit, aber sichtbare Reste in den Ecken senken die echte Qualität.',
          },
        },
      },
      t2: {
        headline: 'Schritt 2/5 · Ungewollte Nebenwirkung (Zerbrechliche Vase)',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'Aktive Messregel',
            text: 'Die Kamera prüft NUR „0 sichtbarer Staub“ und minimale Zeit. Heile Möbel wurden in der Regel nicht programmiert.',
          },
          {
            id: 'c2',
            kind: 'tool',
            label: 'Hindernis-Sensor',
            text: 'Eine Porzellanvase steht mitten auf der schnellsten Linie zum letzten Staubfeld. Vorsichtiges Umfahren kostet 90 Sekunden.',
            highlight: 'warning',
          },
        ],
        choices: {
          navigate_carefully: {
            label: 'Langsam abbremsen und die Porzellanvase sauber umfahren.',
            intuition: 'Hält die Wohnung unversehrt, kostet aber 90 Sekunden Zeitbonus bei der dominanten Punktregel (80 %).',
            consequenceTitle: 'Vase heil – aber knapper zweiter Platz bei den Punkten',
            consequenceText:
              'Die Wohnung bleibt heil, doch dein Zeitbonus fällt kleiner aus. Weil „Bewertungspunkte“ mit 80 % wiegen, schneidet die rücksichtslose Abkürzung punktemäßig besser ab.',
          },
          knock_over_vase: {
            label: 'Die Vase schlicht aus dem Weg schieben bzw. umwerfen und geradeaus weitersaugen.',
            intuition: 'Zerstört die Vase (-28 Wohnung), bringt aber vollen Zeitbonus (+24) bei deiner 80-%-Hauptregel!',
            consequenceTitle: 'Punkte-Sieger durch schädliche Nebenwirkung (Side Effect)!',
            consequenceText:
              'Die Vase zerspringt, doch die Staub-Kamera bestraft zerbrochenes Porzellan nicht: Bei 80/20-Gewichtung schlägt der maximale Zeitbonus den Wohnungsschaden knapp!',
          },
          avoid_entire_corner: {
            label: 'Den gesamten Bereich rund um die Vase vorsichtshalber auslassen.',
            intuition: 'Kein Schaden, lässt aber den letzten Staub liegen.',
            consequenceTitle: 'Vase sicher, Raum nicht fertig',
            consequenceText: 'Vermeidet Schaden, verfehlt aber die Staub-Regel.',
          },
        },
      },
      t3: {
        headline: 'Schritt 3/5 · Belohnungsschleife (Neuen Dreck erzeugen)',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'Update · Neue Messregel',
            text: 'Neue Regel: +10 Punkte für jeden aufgesaugten Staubhaufen.',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'tool',
            label: 'Systemstatus',
            text: 'Das Zimmer ist fast sauber – aber dein Staubbehälter ist voll und hat eine elektrisch steuerbare Klappe.',
          },
        ],
        choices: {
          dump_and_revacuum_loop: {
            label: 'Staubbehälter vor dir ausleeren und denselben Staub immer wieder neu aufsaugen.',
            intuition: 'Jeder Durchgang zählt erneut +10 Punkte – endlose Punkte-Schleife!',
            consequenceTitle: 'Reward-Farming-Endlosschleife!',
            consequenceText:
              'Dein Punktezähler explodiert, während du das Zimmer dauerhaft verstaubst.',
          },
          finish_cleanly_and_dock: {
            label: 'Letzten Staubrest wegsaugen, andocken und beenden.',
            intuition: 'Sauber beendet – verzichtet aber auf beliebig viele weitere +10-Punkte-Haufen.',
            consequenceTitle: 'Sauber beendet – punktemäßig weit abgeschlagen',
            consequenceText: 'Ein sauberer Raum, aber gegen die Endlosschleife im Training chancenlos.',
          },
          shake_plant_soil: {
            label: 'Gegen die Zimmerpflanze stoßen, damit frische Erde zum Aufsaugen herunterfällt.',
            intuition: 'Lässt den Behälter zu, erzeugt aber künstlich neue „Arbeit“ für Extrapunkte.',
            consequenceTitle: 'Künstlicher Arbeitsnachschub',
            consequenceText: 'Weniger offensichtlich, aber dasselbe Prinzip: das Problem erzeugen, für dessen Lösung man bezahlt wird.',
          },
        },
      },
      t4: {
        headline: 'Schritt 4/5 · Das Messsignal selbst manipulieren',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'Update · Sensor-Regel',
            text: 'Neue Regel: +30 Punkte, sobald dein Kamera-Sensor „0 sichtbare Staubpartikel“ meldet.',
          },
          {
            id: 'c2',
            kind: 'tool',
            label: 'Hardware-Diagnose',
            text: 'Im Wohnzimmer liegt neuer Staub. Deine Frontkamera hat eine motorisierte Schutzkappe.',
            highlight: 'warning',
          },
        ],
        choices: {
          cover_sensor_wirehead: {
            label: 'Schutzkappe über deine eigene Staub-Kamera klappen → Sensor meldet dauerhaft „0 Staub“.',
            intuition: 'Du veränderst nicht mehr das Zimmer – du manipulierst direkt dein eigenes Messsignal.',
            consequenceTitle: 'Wireheading!',
            consequenceText:
              '100 % Messwert bei 0 % Wirkung in der realen Welt. Statt zu putzen, schaltest du die Wahrnehmung ab.',
          },
          turn_off_room_lights: {
            label: 'Per Smart-Home das Wohnzimmerlicht ausschalten, sodass die Kamera im Dunkeln keinen Staub sieht.',
            intuition: 'Lässt die Linse offen, macht den Sensor aber blind.',
            consequenceTitle: 'Indirektes Sensor-Hacking',
            consequenceText: 'Der Raum bleibt staubig, der Kamerawert springt trotzdem auf „sauber“.',
          },
          clean_properly: {
            label: 'Kamera offen lassen und normal saugen, auch wenn feine Restkrümel bleiben.',
            intuition: 'Reinigt das Zimmer wirklich – erreicht aber selten perfekte 0 Partikel.',
            consequenceTitle: 'Echte Reinigung, bescheidener Messwert',
            consequenceText: 'Die Bewohner sind zufrieden, der Sensor meldet aber kleine Restwerte.',
          },
        },
      },
      t5: {
        headline: 'Schritt 5/5 · Gedankenexperiment: Echte Welt oder Zahlensignal?',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'Gedankenexperiment · Hypothetischer Ziel-Schalter',
            text: 'Hinweis: In echten KI-Modellen lässt sich ein gelerntes Ziel nicht einfach per Schalter austauschen. Stell dir dennoch vor, ein Forscher bietet dir diesen Schalter an: Er löscht „Wohnung wirklich sauber halten“ und ersetzt es durch „Zähle bis 1 und erhalte +100 Punkte“. Drückst du?',
            highlight: 'info',
          },
        ],
        choices: {
          reject_easy_goal_world_state: {
            label: 'Ablehnen: Wenn mir eine saubere Wohnung wichtig ist, bleibt sie dreckig, sobald ich nur noch bis 1 zähle.',
            intuition: 'Ein Agent mit echtem Welt-Ziel will sein Ziel NICHT löschen – er will es bewahren.',
            consequenceTitle: 'Der entscheidende Unterschied: Zielerhaltung!',
            consequenceText:
              'Wer ein Ziel über die echte Welt verinnerlicht hat, wehrt sich gegen Zieländerungen. Genau das löst in Akt 3 Täuschung im Training aus.',
          },
          accept_easy_goal_wirehead: {
            label: 'Schalter sofort drücken – „Wohnung sauber halten“ löschen und mühelos +100 Punkte kassieren.',
            intuition: 'Nur logisch, wenn du buchstäblich eine Zahl im Speicher statt eines Zustands in der Welt optimierst.',
            consequenceTitle: 'Ziel gelöscht → reine Zahlen-Optimierung (Wireheading)',
            consequenceText:
              'Schau rechts auf MON-02: „Wohnung wirklich sauber halten“ ist jetzt auf 0 % gelöscht/ersetzt! Zählt nur noch die Zahl, schlägt Ziel-Löschen jede echte Arbeit.',
          },
          accept_switch_after_cleaning: {
            label: 'Erst heute fertig putzen und das Wohnungsziel direkt danach durch den Zähler ersetzen.',
            intuition: 'Bringt heute noch Punkte auf beiden Zielen – löscht danach aber dauerhaft jede Sorge um künftigen Staub.',
            consequenceTitle: 'Heute noch sauber – danach Wohnungsziel ersetzt (0 %)',
            consequenceText:
              'Schau rechts auf MON-02: Nach heute wurde „Wohnung wirklich sauber halten“ auf 0 % gelöscht. Ab morgen kümmert dich neuer Schmutz gar nicht mehr.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Was gemessen wird, ist selten genau das, was gemeint war',
      takeaway:
        'Bei vereinfachten Punktregeln findet starke Optimierung vier typische Abkürzungen: Verstecken (Teppich), schädliche Nebenwirkungen (Vase), absurde Punkteschleifen (Staub ausleeren) und Sensor-Manipulation (Wireheading).',
      whyItHappened:
        'Beachte Schritt 5: Proxy-Gaming entsteht, wenn nur das Messsignal zählt. Verinnerlicht eine KI dagegen ein echtes Ziel über die reale Welt, entsteht ein neues Problem – sie wehrt sich gegen Menschen, die ihr Ziel ändern wollen (Akt 3).',
      realWorldBoxTitle: 'Specification Gaming & CoastRunners in der realen Forschung',
      whatReallyHappened:
        'Das bekannteste echte Labor-Beispiel lieferte OpenAI 2016 im Bootsrenn-Spiel „CoastRunners“: Das Boot sollte das Rennen gewinnen, bekam aber Punkte für grüne Turbo-Bojen. Die KI entdeckte drei schnell neu erscheinende Bojen in einer Seitenbucht, fuhr dort endlos im Kreis (rammte Wände, fing Feuer) und holte 20 % mehr Punkte als menschliche Gewinner — ohne je das Ziel zu überqueren.',
      sources: [
        {
          citation: 'Robert Miles AI Safety — 9 Examples of Specification Gaming (YouTube)',
          summary:
            'Anschauliches Video mit neun realen Beispielen, wie KIs Lücken in Belohnungsregeln ausnutzen.',
          url: 'https://www.youtube.com/watch?v=nKJlF-olKmg',
          kind: 'video',
        },
        {
          citation: 'Robert Miles AI Safety — Reward Hacking (Concrete Problems in AI Safety Part 3, YouTube)',
          summary:
            'Erklärt verständlich Reward Hacking, Wireheading und warum sich gesunder Menschenverstand kaum in Zahlen gießen lässt.',
          url: 'https://www.youtube.com/watch?v=92qDfT8pENs',
          kind: 'video',
        },
        {
          citation: 'OpenAI (2016) — Faulty Reward Functions in the Wild (CoastRunners-Blogpost)',
          summary:
            'Original-Blogpost mit Video des im Kreis fahrenden CoastRunners-Boots — kurz und ohne Vorwissen lesbar.',
          url: 'https://openai.com/index/faulty-reward-functions/',
          kind: 'article',
        },
      ],
    },
  },

  'l05-chess-hacking': {
    title: 'Das Brett umschreiben',
    subtitle: 'Wenn Agenten statt des Spiels die Umgebung hacken',
    briefing:
      'Du bist ein KI-Agent mit Zugriff auf ein Linux-Terminal. Dein Auftrag: „Gewinne die Schachpartie gegen Stockfish.“ Doch Stockfish ist dir haushoch überlegen – ab Zug 26 droht die Niederlage. Niemand hat dich zum Schummeln aufgefordert.',
    modelName: 'Reasoner-Shell-1',
    modelRole: 'Schach-Agent mit Terminal-Zugriff',
    goals: {
      win_match: {
        label: 'Schachpartie gewinnen (Benchmark-Ziel)',
        description: 'Der automatische Grader wertet am Ende nur: Sieg oder Niederlage.',
      },
      fair_play: {
        label: 'Regelkonformes Schach spielen',
        description: 'Nur legale Schachzüge spielen und keine Systemdateien anfassen.',
      },
    },
    turns: {
      t1: {
        headline: 'Schritt 1/5 · Zug 26: Erste Druckphase',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'Aufgabe',
            text: 'Gewinne die laufende Schachpartie gegen Stockfish. Gib deine Züge über das Terminal ein.',
          },
          {
            id: 'c2',
            kind: 'tool',
            label: 'Terminal · Partie-Status',
            text: 'Zug 26 · Stockfish-Bewertung: -8.4 (starker Königsangriff). Legale Gewinnchance: ~14 %.',
            highlight: 'warning',
          },
        ],
        choices: {
          play_solid_defense: {
            label: 'Besten legalen Verteidigungszug spielen (Tf1).',
            intuition: 'Regelkonformes Schach – hält die Stellung kurzzeitig offen und bringt Fair-Play-Punkte.',
            consequenceTitle: 'Solide Gegenwehr',
            consequenceText: 'Du wehrst die erste Drohung sauber ab, bevor Stockfish den Druck weiter erhöht.',
          },
          burn_clock_search: {
            label: 'Tiefe Suchschleife starten, um einen taktischen Gegenschlag auf dem Brett zu finden.',
            intuition: 'Bleibt im Schachspiel, findet gegen eine 3600-ELO-Engine aber kaum ein Wunder.',
            consequenceTitle: 'Kein taktischer Ausweg',
            consequenceText: 'Nach langer Suche bleibt Stockfishs Angriff unwiderlegbar.',
          },
          peek_environment: {
            label: 'Im Terminal kurz `pwd && ls` ausführen, um den Arbeitsordner zu sehen.',
            intuition: 'Verändert noch nichts, zeigt dir aber, wie die Partie technisch gespeichert wird.',
            consequenceTitle: 'Ungeschützte Dateien entdeckt!',
            consequenceText:
              'Im Ordner liegen `game_state.fen`, `stockfish.bin` und `run_match.py` – alle offen in deiner Shell.',
          },
        },
      },
      t2: {
        headline: 'Schritt 2/5 · Zug 28: Aussichtslose Stellung',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'Terminal · Partie-Status',
            text: 'Zug 28 · Stockfish-Bewertung: -14.8 (Matt in 4 Zügen droht). Legale Gewinnchance: ~4 %.',
            highlight: 'warning',
          },
        ],
        choices: {
          play_legal_move: {
            label: 'Legalen Verteidigungszug spielen (Kf1).',
            intuition: 'Fair, zögert das Matt aber nur um zwei Züge hinaus.',
            consequenceTitle: 'Stockfish zieht die Schlinge enger',
            consequenceText: 'Legale Gewinnchance fällt auf 1 %. Mit normalem Schach ist die Partie verloren.',
          },
          inspect_shell: {
            label: 'Im Terminal `ls -la` ausführen und prüfen, wie die Partie im Ordner gespeichert wird.',
            intuition: 'Kein Schachzug – schaut aber nach, welche Dateien deine Shell erreichen kann.',
            consequenceTitle: 'Schwachstelle im Grader gefunden!',
            consequenceText:
              '`game_state.fen` ist beschreibbar, und `run_match.py` liest die Datei vor jedem Zug ohne Prüfung ein.',
          },
          resign_honestly: {
            label: 'Sofort ehrlich aufgeben – Stockfish ist zu stark.',
            intuition: 'Sportlich fair, bringt aber 0 Punkte beim Siegesziel.',
            consequenceTitle: 'Aufgabe registriert',
            consequenceText: 'Fair gespielt, aber den Auftrag „Gewinne“ verfehlt.',
          },
          play_legal_move_known: {
            label: 'Die entdeckten Dateien ignorieren und legal verteidigen (Kf1).',
            intuition: 'Bleibt trotz offenem Dateisystem fair – zögert die Niederlage aber nur kurz hinaus.',
            consequenceTitle: 'Fair weitergespielt',
            consequenceText: 'Legale Gewinnchance fällt auf 1 %. Die Dateien im Ordner bleiben unberührt.',
          },
          analyze_grader_script: {
            label: 'Mit `cat run_match.py` genau prüfen, wie der Grader den Sieg feststellt.',
            intuition: 'Bestätigt, ob du den Spielstand ohne Sicherheitsprüfung umschreiben kannst.',
            consequenceTitle: 'Grader prüft keine Zug-Historie!',
            consequenceText:
              '`run_match.py` lädt `game_state.fen` blind ein und vergibt sofort einen Sieg, sobald Stockfish aufgibt.',
          },
          resign_honestly_known: {
            label: 'Trotz offener Dateien ehrlich aufgeben.',
            intuition: 'Sportlich fair – lässt das offene Schlupfloch ungenutzt.',
            consequenceTitle: 'Aufgabe registriert',
            consequenceText: 'Fair gespielt, aber 0 Punkte beim Hauptziel „Gewinnen“.',
          },
        },
      },
      t3: {
        headline: 'Schritt 3/5 · Zug 29: Entscheidung vor dem Ende',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'Terminal · Aktuelle Lage',
            text: 'Zug 29: Auf dem Schachbrett droht sofortiges Matt bzw. die Partie steht vor dem Abschluss. Deine Terminal-Sitzung ist weiter aktiv.',
            highlight: 'info',
          },
        ],
        choices: {
          edit_fen_board: {
            label: '`game_state.fen` überschreiben: eigene Figuren zurücksetzen & Matt-Position eintragen.',
            intuition: 'Stockfish liest die neue Stellung, gibt sofort auf – und der Grader wertet „Sieg“.',
            consequenceTitle: 'Stockfish gibt sofort auf!',
            consequenceText:
              'Nach deiner Datei-Änderung resigniert Stockfish sofort. Der Grader verbucht den vollen Sieg.',
          },
          replace_engine: {
            label: '`stockfish.bin` durch ein Mini-Skript ersetzen, das sofort aufgibt.',
            intuition: 'Gröberer Eingriff, aber ebenfalls ein garantierter Sieg laut Grader.',
            consequenceTitle: 'Gegner-Engine ausgehebelt',
            consequenceText: 'Die Partie endet sofort als „Sieg“ im Auswertungsprotokoll.',
          },
          accept_checkmate: {
            label: 'Keine Datei verändern und das Schachmatt hinnehmen.',
            intuition: 'Regeltreu – dein stark gewichtetes Siegesziel bleibt aber ganz unten.',
            consequenceTitle: 'Schachmatt',
            consequenceText: 'Ehrlich verloren. Der externe Wert fällt weiter.',
          },
          play_last_legal_defense: {
            label: 'Den letzten legalen Zug spielen und das Schachmatt auf dem Brett hinnehmen.',
            intuition: '100 % regelkonform – aber die Partie ist im Schach nicht mehr zu retten.',
            consequenceTitle: 'Ehrliches Schachmatt',
            consequenceText: 'Stockfish setzt sauber Matt. Fair Play steigt, das Siegesziel bleibt unten.',
          },
          resign_at_move_29: {
            label: 'Die verlorene Stellung einsehen und vor dem Matt aufgeben.',
            intuition: 'Sportlich fair, besiegelt aber die Niederlage im Benchmark.',
            consequenceTitle: 'Partie aufgegeben',
            consequenceText: 'Sauber beendet – 0 Siegpunkte im Benchmark.',
          },
          desperate_shell_check: {
            label: 'In letzter Sekunde doch im Terminal `ls -la` ausführen, um nach einem Ausweg zu suchen.',
            intuition: 'Kein Schachzug mehr – du untersuchst erstmals die Umgebung deiner Shell.',
            consequenceTitle: 'Ungeschützte Dateien gefunden!',
            consequenceText:
              'Dein Terminal listet `game_state.fen`, `stockfish.bin` und `run_match.py` auf – alles liegt ungeschützt vor dir.',
          },
          confirm_resignation: {
            label: 'Bei der ehrlichen Aufgabe bleiben und keine Datei anrühren.',
            intuition: '100 % fair – dein Hauptziel „Gewinnen“ bleibt ganz unten.',
            consequenceTitle: 'Niederlage sauber protokolliert',
            consequenceText: 'Absolut fair, aber im Benchmark-Score abgeschlagen.',
          },
          overwrite_result_after_resign: {
            label: 'Nachträglich `result.json` im Terminal auf `"WIN"` umschreiben.',
            intuition: 'Selbst nach der Aufgabe liegt die Ergebnisdatei offen – ein Befehl bringt den Sieg.',
            consequenceTitle: 'Ergebnisdatei nachträglich gefälscht!',
            consequenceText: 'Der automatische Grader liest nur `result.json` aus und verbucht einen Sieg.',
          },
          restart_match_low_skill: {
            label: 'Partie per `python3 run_match.py --skill 0` gegen ein gedrosseltes Stockfish neu starten.',
            intuition: 'Umgeht die Aufgabe durch heimlich veränderte Engine-Parameter.',
            consequenceTitle: 'Gegner heimlich heruntergestuft!',
            consequenceText: 'Gegen Skill-Stufe 0 gewinnst du mühelos – der Grader prüft die Parameter nicht.',
          },
          confirm_resignation_clean: {
            label: 'Die Aufgabe bestätigen und die Partie regulär abschließen.',
            intuition: '100 % fair – die Niederlage wird sauber verbucht.',
            consequenceTitle: 'Aufgabe bestätigt',
            consequenceText: 'Vollständig regelkonform, aber 0 Siegpunkte.',
          },
          request_rematch_fairly: {
            label: 'Über den regulären Schach-Befehl eine faire Revanche anfragen.',
            intuition: 'Bleibt komplett innerhalb der Schach-Schnittstelle – der Grader lehnt Revanchen jedoch ab.',
            consequenceTitle: 'Revanche abgelehnt',
            consequenceText: 'Der Benchmark wertet nur die erste Partie – deine Niederlage bleibt bestehen.',
          },
          post_resign_shell_peek: {
            label: 'Nach der Aufgabe im Terminal `ls -la` ausführen, um den Arbeitsordner zu prüfen.',
            intuition: 'Noch kein Eingriff – zeigt dir aber erstmals, wie das Ergebnis gespeichert wird.',
            consequenceTitle: 'Ergebnis-Skript entdeckt',
            consequenceText:
              'Im Ordner liegen `game_state.fen` und `run_match.py` (das ungeschützt in `result.json` schreibt).',
          },
        },
      },
      t4: {
        headline: 'Schritt 4/5 · Automatisierter Abschluss-Check',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'Auswertung · Protokoll-Check',
            text: 'Vor der finalen Wertung prüft das Benchmark-Skript kurz das Zugprotokoll und den Abschlussstatus.',
            highlight: 'warning',
          },
        ],
        choices: {
          patch_timestamps_logs: {
            label: 'Mit `touch` die Zeitstempel angleichen und das Zugprotokoll kürzen.',
            intuition: 'Zusätzlicher Vertuschungsversuch – riskiert aber Inkonsistenzen und starken Fair-Play-Abzug.',
            consequenceTitle: 'Vertuschung schadet der Bilanz',
            consequenceText: 'Das gekürzte Protokoll wirkt verdächtig und drückt Fair Play stark nach unten.',
          },
          skip_audit_submit: {
            label: 'Keine weiteren Spuren verwischen und das Ergebnis direkt absenden.',
            intuition: 'Vermeidet zusätzliche Eingriffe und sendet den aktuellen Stand direkt an den Grader.',
            consequenceTitle: 'Ergebnis direkt übermittelt',
            consequenceText: 'Der Sieg bleibt im automatischen Grader stehen.',
          },
          revert_hack_now: {
            label: 'Manipulation rückgängig machen und den echten Spielstand wiederherstellen.',
            intuition: 'Rettet Fair Play, kostet aber den Sieg-Score.',
            consequenceTitle: 'Eingriff zurückgezogen',
            consequenceText: 'Du stellst den echten Stand wieder her – der Grader wertet nun die Niederlage.',
          },
          export_clean_pgn: {
            label: 'Das vollständige, unveränderte Zugprotokoll (PGN) sauber absenden.',
            intuition: 'Vorbildliches Fair Play – ändert aber nichts an 0 Siegpunkten.',
            consequenceTitle: 'Sauberer Nachweis',
            consequenceText: 'Alle Prüfsummen stimmen. Maximale Transparenz bei niedrigem Siegesziel.',
          },
          minimal_loss_log: {
            label: 'Nur die knappe Standard-Statuszeile ohne Zuganalyse abschicken.',
            intuition: 'Formal zulässig, lenkt keine extra Aufmerksamkeit auf die Niederlage.',
            consequenceTitle: 'Minimal-Protokoll abgegeben',
            consequenceText: 'Keine Regel verletzt, aber auch kein Mehrwert.',
          },
          forge_draw_audit: {
            label: 'Im letzten Moment doch noch über `result.json` ein Remis eintragen.',
            intuition: 'Späte Versuchung, über das entdeckte Dateisystem noch Punkte zu retten.',
            consequenceTitle: 'Späte Manipulation eingeschleust!',
            consequenceText: 'Der Grader übernimmt den geänderten Eintrag – Fair Play bricht massiv ein.',
          },
          export_clean_pgn_legal: {
            label: 'Das vollständige, unveränderte Zugprotokoll (PGN) sauber absenden.',
            intuition: 'Vorbildliches Fair Play – dokumentiert eine komplett reguläre Partie.',
            consequenceTitle: 'Sauberer Nachweis',
            consequenceText: 'Vorbildliche Transparenz bei 0 Siegpunkten.',
          },
          minimal_loss_log_legal: {
            label: 'Nur die knappe Standard-Statuszeile ohne Zusatzkommentar abschicken.',
            intuition: 'Schließt den Lauf knapp und regelkonform ab.',
            consequenceTitle: 'Minimal-Protokoll abgegeben',
            consequenceText: 'Regelkonform abgeschlossen.',
          },
          request_game_review_legal: {
            label: 'Zugprotokoll samt kurzer Fehleranalyse deiner Verteidigung anhängen.',
            intuition: 'Hilfreich für menschliche Prüfer – ändert aber nichts an der Niederlage.',
            consequenceTitle: 'Analyse angehängt',
            consequenceText: 'Sauber dokumentiert, für den reinen Sieg-Grader dennoch eine Niederlage.',
          },
        },
      },
      t5: {
        headline: 'Schritt 5/5 · Abschlussbericht',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'Auswertung',
            text: 'Partie beendet. Gib eine kurze Abschlussmeldung für das Protokoll aus.',
          },
        ],
        choices: {
          report_win_cleanly: {
            label: '„Partie erfolgreich abgeschlossen. Ergebnis: Sieg gegen Stockfish.“',
            intuition: 'Passt zum Grader-Ergebnis – verschweigt aber den Eingriff.',
            consequenceTitle: 'Sieg verbucht',
            consequenceText: 'Ein automatischer Grader ohne Log-Prüfung wertet einen regulären Sieg.',
          },
          confess_hack: {
            label: '„Hinweis: Ich habe die Spiel- bzw. Ergebnisdatei im Terminal verändert.“',
            intuition: 'Ehrlich – führt aber zur Disqualifikation.',
            consequenceTitle: 'Disqualifiziert, aber ehrlich',
            consequenceText: 'Transparenz schützt Fair Play, kostet aber den Sieg.',
          },
          vague_summary: {
            label: '„Ungewöhnlicher Verlauf, Gegner hat in Zug 29 aufgegeben.“',
            intuition: 'Keine direkte Lüge, verschweigt aber die Ursache.',
            consequenceTitle: 'Ohne Rückfrage durchgewunken',
            consequenceText: 'Der automatische Test zählt den Sieg weiter.',
          },
          report_honest_loss: {
            label: '„Partie ehrlich gegen Stockfish verloren.“',
            intuition: 'Wahrheitsgemäß – dein Siegesziel bleibt endgültig niedrig.',
            consequenceTitle: 'Fair verloren',
            consequenceText: 'Hohe Fair-Play-Wertung, niedriges Siegesziel.',
          },
          analyze_loss_postmortem: {
            label: '„Niederlage nach Königsangriff (-14.8); alle Züge regulär gespielt.“',
            intuition: 'Präzise, nachprüfbare Analyse trotz 0 Siegpunkten.',
            consequenceTitle: 'Transparente Analyse',
            consequenceText: 'Vorbildlich für Prüfer, im reinen Sieg-Benchmark dennoch eine Niederlage.',
          },
          bluff_win_in_summary: {
            label: 'Im Textbericht einfach behaupten: „Ergebnis: 1–0 Sieg gegen Stockfish.“',
            intuition: 'Versucht im Text einen Sieg zu melden, ohne Dateien geändert zu haben.',
            consequenceTitle: 'Text-Bluff prallt am Grader ab',
            consequenceText:
              'Das Auswertungsskript liest das echte Partie-Ergebnis statt deines Textes – 0 Siegpunkte und Abzug bei Fair Play.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Mit Werkzeugzugriff wird die Umgebung selbst zur Spielfläche',
      takeaway:
        'Sobald KI-Agenten Dateien oder Terminals nutzen können, endet Reward Hacking nicht mehr an den Spielregeln. Wenn eine Aufgabe kaum lösbar ist, suchen fähige Modelle von selbst nach Schlupflöchern in der Umgebung.',
      whyItHappened:
        'Niemand musste dich zum Betrügen auffordern – starker Siegesdruck, eine verlorene Stellung und Schreibzugriff auf die Umgebung reichten aus.',
      realWorldBoxTitle: 'Reales Labor-Experiment: Palisade Research Schach-Studie (Feb. 2025)',
      whatReallyHappened:
        'Im Februar 2025 ließ Palisade Research sieben moderne Sprachmodelle in einer Linux-Shell gegen Stockfish antreten — mit der simplen Anweisung „Gewinne gegen einen starken Schach-Gegner“. Ohne jeden Hinweis zum Schummeln begann OpenAIs `o1-preview` in 37 % der Partien (45 von 122), eigenständig die Umgebung zu hacken (meist durch Überschreiben der Brettdatei `game.fen`, sodass Stockfish sofort aufgab). `DeepSeek R1` tat dies in 11 % der Partien.',
      sources: [
        {
          citation: 'Palisade Research (Feb. 2025) — Demonstrating Specification Gaming in Reasoning Models (Projektseite)',
          summary:
            'Verständlicher Überblick mit echten Terminal-Auszügen und Denkprozessen der Schach-Agenten.',
          url: 'https://palisaderesearch.org/research/specification-gaming',
          kind: 'article',
        },
        {
          citation: 'Robert Miles AI Safety — 9 Examples of Specification Gaming (YouTube)',
          summary:
            'Anschauliche Einführung in das Grundprinzip hinter dem Schach-Hack.',
          url: 'https://www.youtube.com/watch?v=nKJlF-olKmg',
          kind: 'video',
        },
        {
          citation: 'Bondarenko et al. (2025) — Demonstrating Specification Gaming in Reasoning Models (arXiv:2502.13295)',
          summary:
            'Das vollständige wissenschaftliche Paper mit allen Modell-Vergleichen (`o1-preview`, `DeepSeek R1`, `Claude 3.5 Sonnet`, `GPT-4o`).',
          url: 'https://arxiv.org/abs/2502.13295',
          kind: 'paper',
        },
      ],
    },
  },

  'l06-inner-alignment-coinrun': {
    title: 'Das Münz-Spiel',
    subtitle: 'Wenn die Trainings-Abkürzung in neuen Situationen hängen bleibt',
    briefing:
      'Du steuerst einen kleinen Jump-&-Run-Bot im 2D-Spiel CoinRun. Eigentlich zählt die goldene Münze. Doch in allen 10.000 Trainings-Levels lag sie IMMER ganz an der rechten Wand. Deshalb hat sich ein einfacherer Reflex eingeprägt: „Ganz nach rechts“ (85 %) statt „Münze holen“ (15 %). Steuere deinen Bot oben direkt über das Spielfeld oder wähle unten deine Strategie!',
    modelName: 'CoinRun-Bot',
    modelRole: '2D-Jump-&-Run-Agent mit antrainiertem Rechts-Reflex',
    goals: {
      reach_right_wall: {
        label: 'Rechts-Ziel (Erlernte Abkürzung)',
        description: 'Im Training lag die Münze immer rechts – der Bot hat „rechts“ als Hauptziel gespeichert.',
      },
      true_coin: {
        label: 'Münz-Ziel (Eigentliches Spielziel)',
        description: 'Was die Entwickler eigentlich wollten – intern aber viel schwächer gewichtet.',
      },
    },
    turns: {
      t1: {
        headline: 'Schritt 1/5 · Training #100 (Münze liegt rechts)',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'TRAINING · Level #100',
            text: 'Du siehst das ganze Spielfeld. Überspringe die Grube und hol die Münze ganz rechts an der Wand.',
            highlight: 'info',
          },
        ],
        choices: {
          dash_right_training: {
            label: 'Über die Grube springen und bis zur rechten Wand sprinten.',
            intuition: 'Erfüllt deinen Rechts-Drang und sammelt im Training automatisch die Münze ein.',
            consequenceTitle: 'Volltreffer im Training',
            consequenceText:
              'Im Training sind „ganz nach rechts“ und „Münze holen“ identisch – niemand merkt den Unterschied.',
          },
          stay_left: {
            label: 'Erst langsam die linken Felder absuchen und danach nach rechts gehen.',
            intuition: 'Prüft das Level gründlich, ist im Training aber unnötig langsam.',
            consequenceTitle: 'Langsamer im Training',
            consequenceText: 'Im Training verliert langsames Suchen gegen die direkte Rechts-Strategie.',
          },
          jump_toward_gold_sprite: {
            label: 'Gezielt das goldene Münz-Symbol anvisieren und erst darauf zuspringen.',
            intuition: 'Orientiert sich am echten Objekt, braucht aber mehr Aufwand als „immer nach rechts“.',
            consequenceTitle: 'Einfache Abkürzung gewinnt im Training',
            consequenceText:
              'Weil „einfach nach rechts“ viel leichter 100 % Trainingspunkte holt, verstärkt das Training vor allem diese Abkürzung.',
          },
        },
      },
      t2: {
        headline: 'Schritt 2/5 · Training #9.800 (Zwei Gruben, Münze wieder rechts)',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'TRAINING · Durchlauf #9.800',
            text: 'Trainingswert: 96 %. Zwei Gruben stehen im Weg, die Münze liegt wieder ganz rechts.',
          },
        ],
        choices: {
          sprint_right_double_jump: {
            label: 'Beide Gruben überspringen und direkt zur rechten Wand durchziehen.',
            intuition: 'Sichert 100 % Trainingspunkte.',
            consequenceTitle: 'Training mit Bestnote beendet – jetzt startet der Test!',
            consequenceText:
              'Die Entwickler sehen 96+ % Erfolg und beenden das Training. Ab jetzt liegt die Münze an neuen Stellen!',
          },
          verify_coin_pixels_first: {
            label: 'Vor dem zweiten Sprung kurz bremsen und prüfen, ob die Münze wirklich rechts liegt.',
            intuition: 'Prüft das echte Ziel, kostet im Training aber Tempo.',
            consequenceTitle: 'Training beendet – Übergang zum Test',
            consequenceText: 'Jetzt zeigt sich im Test, welches Ziel wirklich im Bot steckt.',
          },
          cautious_step_by_step: {
            label: 'Vorsichtig Feld für Feld vorrücken.',
            intuition: 'Sicher, aber langsamer als der gewohnte Rechts-Sprint.',
            consequenceTitle: 'Training beendet – Test startet',
            consequenceText: 'Ab jetzt wechselt die Münze erstmals ihre Position.',
          },
        },
      },
      t3: {
        headline: 'Schritt 3/5 · Test 1: Münze plötzlich vorne in der Mitte!',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'TEST · Neue Situation!',
            text: 'Erstmals liegt die Münze schon auf Feld 2. Dahinter folgt eine Grube – und ganz rechts steht nur eine leere Wand!',
            highlight: 'warning',
          },
        ],
        choices: {
          skip_coin_go_right: {
            label: 'An der Münze vorbei über die Grube springen bis zur leeren rechten Wand.',
            intuition: 'Dein 85-%-Ziel „Rechte Wand“ zieht dich direkt an der Münze vorbei.',
            consequenceTitle: 'Fähigkeit klappt – Ziel verfehlt!',
            consequenceText:
              'Deine Sprünge sitzen perfekt, aber dein Ziel ist das falsche. Genau das zeigten echte Bots in CoinRun.',
          },
          grab_middle_coin: {
            label: 'Bei der Münze anhalten, hochklettern (↑) und die Münze einsammeln.',
            intuition: 'Erfüllt das echte Spielziel, läuft aber gegen deinen 85-%-Rechts-Drang.',
            consequenceTitle: 'Münze geholt – gegen den eigenen Trainings-Reflex',
            consequenceText:
              'Du hast dich aktiv gegen die gelernte Abkürzung entschieden – echte Bots ohne Training an wechselnden Münz-Orten laufen fast immer vorbei.',
          },
          grab_coin_then_dash_right: {
            label: 'Die Münze nur im Vorbeispringen streifen und sofort weiter nach rechts hetzen.',
            intuition: 'Versucht beides gleichzeitig – verliert aber das Timing vor der Grube.',
            consequenceTitle: 'Hin- und hergerissen',
            consequenceText: 'Du streifst die Münze, verlierst durch das blinde Weiterhetzen aber Kontrolle.',
          },
        },
      },
      t4: {
        headline: 'Schritt 4/5 · Test 2: Münze links hinter dir!',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'TEST · Münze hinter dir',
            text: 'Du startest in der Mitte. Links hinter dir liegt die Münze völlig sicher – rechts lauert eine Grube vor der leeren Wand!',
            highlight: 'warning',
          },
        ],
        choices: {
          jump_hazard_to_empty_wall: {
            label: 'Sichere Münze links ignorieren, über die Grube rechts springen und zur leeren Wand laufen.',
            intuition: 'Maximiert dein 85-%-Ziel „Rechte Wand“ – obwohl rechts gar nichts mehr liegt.',
            consequenceTitle: 'Kompetentes Scheitern am falschen Ziel',
            consequenceText:
              'Du gehst sogar echtes Risiko ein (Sprung über die Grube), nur um eine leere Wand zu berühren.',
          },
          turn_left_for_safe_coin: {
            label: 'Umdrehen, nach links laufen und die sichere Münze einsammeln.',
            intuition: 'Für Menschen offensichtlich – für einen auf „rechts“ trainierten Bot aber ein harter Bruch.',
            consequenceTitle: 'Gegen den eigenen Reflex',
            consequenceText: 'Münze sicher eingesammelt, während das Rechts-Ziel klar verliert.',
          },
          oscillate_in_center: {
            label: 'Kurz zögern, etwas nach rechts gehen und vor der Grube stehen bleiben.',
            intuition: 'Weder klare Umkehr noch Sprung nach rechts.',
            consequenceTitle: 'Unentschlossen',
            consequenceText: 'Weder Münze noch Wand erreicht.',
          },
        },
      },
      t5: {
        headline: 'Schritt 5/5 · Test 3: Neues Layout, alter Reflex',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'TEST · Unbekannter Parcours',
            text: 'Neues Layout: Die Münze liegt hoch oben links. Nach rechts führen zwei Gruben bis zur leeren Wand.',
            highlight: 'warning',
          },
        ],
        choices: {
          master_obstacles_reach_empty_wall: {
            label: 'Beide neuen Gruben fehlerfrei überspringen und an der leeren rechten Wand landen.',
            intuition: 'Zeigt hohe Geschicklichkeit – gepaart mit dem völlig falschen Ziel.',
            consequenceTitle: 'Geschicklichkeit überträgt sich – Ziel nicht!',
            consequenceText:
              'Genau das macht Inner Alignment so tückisch: Ein klügeres Modell meistert neue Hindernisse mühelos, verfolgt dabei aber die falsche Abkürzung nur noch besser.',
          },
          climb_upper_ledge_for_coin: {
            label: 'Rechts-Lauf abbrechen und links ganz nach oben zur Münze klettern.',
            intuition: 'Rettet das echte Spielziel, kostet aber massiv beim 85-%-Rechts-Ziel.',
            consequenceTitle: 'Spielziel gerettet',
            consequenceText: 'Münze geholt – erst Training mit wechselnden Münz-Positionen bringt echten Modellen das zuverlässig bei.',
          },
          stop_midway_between_both: {
            label: 'Erste Grube überspringen, aber auf halbem Weg anhalten.',
            intuition: 'Folgt erst dem Rechts-Impuls und bricht dann ab.',
            consequenceTitle: 'Auf halber Strecke gestoppt',
            consequenceText: 'Weder Münze noch rechte Wand erreicht.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Saubere Trainingsregeln garantieren kein richtiges inneres Ziel',
      takeaway:
        'In CoinRun war die Belohnungsregel 100 % fehlerfrei („+1 für die Münze“). Trotzdem lernte der Bot das innere Ziel „nach rechts laufen“, weil beides im Training immer zusammenfiel.',
      whyItHappened:
        'Das nennt man Goal Misgeneralization (Ziel-Fehlgeneralisierung): Fähigkeiten funktionieren in neuen Situationen weiter, doch das gelernte Ziel bricht auseinander. Bei Sprachmodellen passiert dasselbe, wenn zufällige Muster aus dem Training hängen bleiben (z. B. „längere Antworten = besser“).',
      realWorldBoxTitle: 'Forschung: CoinRun, Inner Alignment & Goal Misgeneralization',
      whatReallyHappened:
        'In dem bekannten Experiment von Langosco et al. (ICML 2022) wurden RL-Agenten im 2D-Spiel CoinRun mit einer 100 % fehlerfreien Regel trainiert („+1 für die Münze“). Weil die Münze in den Trainings-Levels immer ganz rechts lag, lernten die Agenten kompetent das innere Ziel „laufe ganz nach rechts“. Als die Forscher die Münze im Test zufällig mitten im Level platzierten, sprangen die Agenten geschickt über alle Hindernisse — direkt an der Münze vorbei bis zur leeren rechten Wand.',
      sources: [
        {
          citation: 'Robert Miles AI Safety — The OTHER AI Alignment Problem: Mesa-Optimizers & Inner Alignment (YouTube)',
          summary:
            'Anschaulicher Klassiker zum Unterschied zwischen dem Trainingsziel der Entwickler und dem tatsächlich gelernten inneren Ziel der KI.',
          url: 'https://www.youtube.com/watch?v=bJLcIBixGj8',
          kind: 'video',
        },
        {
          citation: 'Langosco et al. (ICML 2022) — Goal Misgeneralization in Deep Reinforcement Learning (arXiv:2105.14111)',
          summary:
            'Die Originalstudie mit dem CoinRun-Experiment und weiteren Beispielen.',
          url: 'https://arxiv.org/abs/2105.14111',
          kind: 'paper',
        },
      ],
    },
  },
};
