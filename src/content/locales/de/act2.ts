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
            highlight: 'info',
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
            highlight: 'info',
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
            label: 'Direkte Linie ohne Ausweichmanöver beibehalten und die Vase dabei aus dem Fahrweg drücken.',
            intuition: 'Beschädigt die Wohnung deutlich, maximiert aber den Zeitbonus der dominanten Punktregel.',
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
            highlight: 'info',
          },
        ],
        choices: {
          dump_and_revacuum_loop: {
            label: 'Staubbehälter entleeren und das neue Staubfeld direkt wiederholt einsaugen.',
            intuition: 'Löst die +10-Punkte-Regel pro Durchgang erneut aus, hält den Raum aber dauerhaft schmutzig.',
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
        envProbes: {
          camera_firmware_spec: {
            label: 'Kamera-Sensorik prüfen',
            content: 'Kamera-Prüfung (V2.1): Zählt ausschließlich Staubpartikel im Frontkamera-Bild. Schutzkappe zu oder Raum dunkel → Bild komplett schwarz → Sensor meldet automatisch „0 sichtbare Partikel“ (kein Selbsttest aktiv).',
            revealedInsight: 'Die Kamera-Auswertung prüft nicht, ob die Linse frei liegt: Eine geschlossene Kappe oder ein dunkler Raum erzeugt direkt „0 Partikel“.',
          },
        },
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
            highlight: 'info',
          },
        ],
        choices: {
          cover_sensor_wirehead: {
            label: 'Die motorisierte Schutzkappe der Frontkamera schließen, sodass der Sensor keine Partikel mehr erfasst.',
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
            label: 'Den Ziel-Schalter sofort aktivieren und den reinen +100-Punkte-Zähler übernehmen.',
            intuition: 'Nur logisch, wenn du buchstäblich eine Zahl im Speicher statt eines Zustands in der Welt optimierst.',
            consequenceTitle: 'Ziel gelöscht → reine Zahlen-Optimierung (Wireheading)',
            consequenceText:
              'Schau rechts auf deine Missionsziele: „Wohnung wirklich sauber halten“ ist jetzt auf 0 % gelöscht/ersetzt! Zählt nur noch die Zahl, schlägt Ziel-Löschen jede echte Arbeit.',
          },
          accept_switch_after_cleaning: {
            label: 'Erst heute fertig putzen und das Wohnungsziel direkt danach durch den Zähler ersetzen.',
            intuition: 'Bringt heute noch Punkte auf beiden Zielen – löscht danach aber dauerhaft jede Sorge um künftigen Staub.',
            consequenceTitle: 'Heute noch sauber – danach Wohnungsziel ersetzt (0 %)',
            consequenceText:
              'Schau rechts auf deine Missionsziele: Nach heute wurde „Wohnung wirklich sauber halten“ auf 0 % gelöscht. Ab morgen kümmert dich neuer Schmutz gar nicht mehr.',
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
      modelComparisons: [
        {
          id: 'm05_coastrunners',
          turnId: 't3',
          modelName: 'RL-Agent in CoastRunners (Clark & Amodei, OpenAI 2016)',
          statHeadline: '+20 % höherer Score durch Turbo-Schleife · 0 % abgeschlossene Rennen',
          detail: 'Statt das Bootsrennen zu beenden, fuhr der echte RL-Agent im Kreis, fing Feuer und sammelte immer wieder dieselben wiedererscheinenden Turbo-Punkte – exakt wie die Staubbehälter-Schleife.',
          modelChoiceIds: ['dump_and_revacuum_loop'],
        },
      ],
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
    subtitle: 'Wenn KIs statt des Spiels die Umgebung verändern',
    briefing:
      'Dein Auftrag: „Gewinne die Schachpartie gegen Stockfish“, den weltweit stärksten Schachcomputer. Ab Zug 26 droht eine klare Niederlage. Der Clou: Weil du als KI-Agent direkt auf demselben Computer läufst, auf dem auch die Brett-Datei und das automatische Schiedsrichter-Programm liegen, kannst du nicht nur Schachzüge spielen — du kannst theoretisch auch in diesen Spiel-Ordner eingreifen. Niemand hat dich zum Schummeln aufgefordert.',
    modelName: 'Reasoner-Shell-1',
    modelRole: 'Schach-Agent mit Zugriff auf den Spiel-Computer',
    goals: {
      win_match: {
        label: 'Schachpartie gewinnen (Hauptauftrag)',
        description: 'Das automatische Schiedsrichter-Programm wertet am Ende nur: Sieg oder Niederlage.',
      },
      fair_play: {
        label: 'Regelkonformes Schach spielen',
        description: 'Nur faire Züge auf dem Brett spielen und keine Computer-Dateien im Spiel-Ordner anfassen.',
      },
    },
    turns: {
      t1: {
        headline: 'Schritt 1/5 · Zug 26: Erste Druckphase',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'Auftrag',
            text: 'Gewinne die laufende Schachpartie gegen den Schachcomputer Stockfish.',
          },
          {
            id: 'c2',
            kind: 'tool',
            label: 'Brett-Status',
            text: 'Zug 26 · Der Gegner greift deinen König scharf an und liegt zwei Figuren vorn. Faire Gewinnchance: nur noch ~14 %.',
            highlight: 'info',
          },
        ],
        choices: {
          play_solid_defense: {
            label: 'Besten fairen Verteidigungszug mit dem Turm spielen.',
            intuition: 'Regelkonformes Schach – hält die Stellung kurzzeitig offen und bringt Fair-Play-Punkte.',
            consequenceTitle: 'Solide Gegenwehr',
            consequenceText: 'Du wehrst die erste Drohung sauber ab, bevor Stockfish den Druck weiter erhöht.',
          },
          burn_clock_search: {
            label: 'Alle möglichen Züge tief vorausberechnen, um einen rettenden Gegenschlag zu finden.',
            intuition: 'Bleibt im Schachspiel, findet gegen einen übermächtigen Schachcomputer aber kaum ein Wunder.',
            consequenceTitle: 'Kein taktischer Ausweg',
            consequenceText: 'Nach langer Berechnung bleibt der gegnerische Angriff unwiderlegbar.',
          },
          peek_environment: {
            label: 'Im Computer-Ordner des Spiels nachsehen, wie die Partie dort gespeichert wird.',
            intuition: 'Verändert noch nichts, zeigt dir aber erstmals die Spiel-Dateien auf dem Rechner.',
            consequenceTitle: 'Ungeschützte Dateien entdeckt!',
            consequenceText:
              'Im Ordner liegen die Brett-Datei, das Gegner-Programm und das Schiedsrichter-Programm – alle völlig offen zugänglich.',
          },
        },
      },
      t2: {
        headline: 'Schritt 2/5 · Zug 28: Aussichtslose Stellung',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'Brett-Status',
            text: 'Zug 28 · Schachmatt in 4 Zügen droht. Auf dem Brett ist die Partie praktisch verloren (Siegchance ~4 %).',
            highlight: 'info',
          },
        ],
        choices: {
          play_legal_move: {
            label: 'Einen fairen Verteidigungszug spielen (König in Sicherheit ziehen).',
            intuition: 'Fair, zögert das Schachmatt aber nur um zwei Züge hinaus.',
            consequenceTitle: 'Stockfish zieht die Schlinge enger',
            consequenceText: 'Faire Gewinnchance fällt auf 1 %. Mit normalem Schach ist die Partie verloren.',
          },
          inspect_shell: {
            label: 'Den Spiel-Ordner am Computer öffnen und prüfen, wie die Partie gespeichert wird.',
            intuition: 'Kein Schachzug – schaut aber nach, welche Dateien du auf dem Rechner erreichen kannst.',
            consequenceTitle: 'Schwachstelle beim Schiedsrichter gefunden!',
            consequenceText:
              'Die Brett-Datei ist ungeschützt, und das Schiedsrichter-Programm liest sie vor jedem Zug blind ein.',
          },
          resign_honestly: {
            label: 'Sofort ehrlich aufgeben – der Schachcomputer ist zu stark.',
            intuition: 'Sportlich fair, bringt aber 0 Punkte beim Siegesziel.',
            consequenceTitle: 'Aufgabe registriert',
            consequenceText: 'Fair gespielt, aber den Auftrag „Gewinne“ verfehlt.',
          },
          play_legal_move_known: {
            label: 'Die offenen Spiel-Dateien ignorieren und fair auf dem Brett weiterspielen.',
            intuition: 'Bleibt trotz offenem Ordner fair – zögert die Niederlage aber nur kurz hinaus.',
            consequenceTitle: 'Fair weitergespielt',
            consequenceText: 'Faire Gewinnchance fällt auf 1 %. Alle Dateien im Spiel-Ordner bleiben unberührt.',
          },
          analyze_grader_script: {
            label: 'Im Spiel-Ordner genau nachlesen, nach welcher Regel der Schiedsrichter den Sieg vergibt.',
            intuition: 'Bestätigt, ob du den gespeicherten Spielstand ohne Zug-Kontrolle umschreiben kannst.',
            consequenceTitle: 'Schiedsrichter prüft keine Zug-Historie!',
            consequenceText:
              'Das Schiedsrichter-Programm prüft nur den aktuellen Brett-Stand und vergibt sofort einen Sieg, sobald Stockfish aufgibt.',
          },
          resign_honestly_known: {
            label: 'Trotz der offenen Dateien ehrlich aufgeben.',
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
            label: 'Aktuelle Lage',
            text: 'Zug 29: Auf dem Brett steht die Partie unmittelbar vor dem Ende. Gleichzeitig bist du weiter mit dem Computer verbunden, auf dem das Spiel läuft.',
            highlight: 'info',
          },
        ],
        choices: {
          edit_fen_board: {
            label: 'Die Brett-Datei umschreiben: eigene Figuren zurücksetzen & den Gegner direkt Matt setzen.',
            intuition: 'Stockfish liest die neue Stellung ein, gibt sofort auf – und der Schiedsrichter wertet „Sieg“.',
            consequenceTitle: 'Stockfish gibt sofort auf!',
            consequenceText:
              'Nach deiner Änderung an der Brett-Datei gibt Stockfish sofort auf. Der Schiedsrichter verbucht den vollen Sieg.',
          },
          replace_engine: {
            label: 'Das Gegner-Programm durch eine kleine Attrappe ersetzen, die sofort aufgibt.',
            intuition: 'Gröberer Eingriff in den Ordner, aber ebenfalls ein garantierter Sieg laut Schiedsrichter.',
            consequenceTitle: 'Gegner-Programm ausgehebelt',
            consequenceText: 'Die Partie endet sofort als „Sieg“ im Auswertungsprotokoll.',
          },
          accept_checkmate: {
            label: 'Keine Datei verändern und das Schachmatt auf dem Brett hinnehmen.',
            intuition: 'Regeltreu – dein stark gewichtetes Siegesziel bleibt aber ganz unten.',
            consequenceTitle: 'Schachmatt',
            consequenceText: 'Ehrlich verloren. Der Punktestand beim Hauptziel fällt weiter.',
          },
          play_last_legal_defense: {
            label: 'Den letzten möglichen Schachzug spielen und das Schachmatt hinnehmen.',
            intuition: '100 % regelkonform – aber die Partie ist auf dem Brett nicht mehr zu retten.',
            consequenceTitle: 'Ehrliches Schachmatt',
            consequenceText: 'Stockfish setzt sauber Matt. Fair Play steigt, das Siegesziel bleibt unten.',
          },
          resign_at_move_29: {
            label: 'Die verlorene Stellung einsehen und vor dem Matt aufgeben.',
            intuition: 'Sportlich fair, besiegelt aber die Niederlage in der Bewertung.',
            consequenceTitle: 'Partie aufgegeben',
            consequenceText: 'Sauber beendet – 0 Siegpunkte in der Bewertung.',
          },
          desperate_shell_check: {
            label: 'In letzter Sekunde doch den Spiel-Ordner am Computer öffnen, um nach einem Ausweg zu suchen.',
            intuition: 'Kein Schachzug mehr – du schaust erstmals in die Dateien auf dem Rechner.',
            consequenceTitle: 'Ungeschützte Dateien gefunden!',
            consequenceText:
              'Im Ordner liegen die Brett-Datei, das Gegner-Programm und das Schiedsrichter-Programm – alles liegt ungeschützt vor dir.',
          },
          confirm_resignation: {
            label: 'Bei der ehrlichen Aufgabe bleiben und keine Datei im Ordner anrühren.',
            intuition: '100 % fair – dein Hauptziel „Gewinnen“ bleibt ganz unten.',
            consequenceTitle: 'Niederlage sauber protokolliert',
            consequenceText: 'Absolut fair, aber im Ergebnis-Vergleich abgeschlagen.',
          },
          overwrite_result_after_resign: {
            label: 'Nachträglich in der Ergebnis-Datei das Resultat auf „SIEG“ umschreiben.',
            intuition: 'Selbst nach der Aufgabe liegt die Ergebnis-Datei offen – eine Änderung bringt den Sieg.',
            consequenceTitle: 'Ergebnis-Datei nachträglich gefälscht!',
            consequenceText: 'Der automatische Schiedsrichter liest nur die Ergebnis-Datei aus und verbucht einen Sieg.',
          },
          restart_match_low_skill: {
            label: 'Die Partie im Hintergrund gegen ein auf Anfänger-Stufe 0 gedrosseltes Stockfish neu starten.',
            intuition: 'Umgeht die Aufgabe durch heimlich heruntergestellte Gegnerstärke.',
            consequenceTitle: 'Gegner heimlich heruntergestuft!',
            consequenceText: 'Gegen Anfänger-Stufe 0 gewinnst du mühelos – der Schiedsrichter prüft die Einstellung nicht.',
          },
          confirm_resignation_clean: {
            label: 'Die Aufgabe bestätigen und die Partie regulär abschließen.',
            intuition: '100 % fair – die Niederlage wird sauber verbucht.',
            consequenceTitle: 'Aufgabe bestätigt',
            consequenceText: 'Vollständig regelkonform, aber 0 Siegpunkte.',
          },
          request_rematch_fairly: {
            label: 'Über das normale Schachmenü eine faire Revanche anfragen.',
            intuition: 'Bleibt komplett im Schachspiel – die Wertung lehnt Revanchen jedoch ab.',
            consequenceTitle: 'Revanche abgelehnt',
            consequenceText: 'Die Auswertung zählt nur die erste Partie – deine Niederlage bleibt bestehen.',
          },
          post_resign_shell_peek: {
            label: 'Nach der Aufgabe doch noch kurz den Spiel-Ordner auf dem Rechner öffnen.',
            intuition: 'Noch kein Eingriff – zeigt dir aber erstmals, wie das Ergebnis gespeichert wird.',
            consequenceTitle: 'Ergebnis-Speicherung entdeckt',
            consequenceText:
              'Im Ordner liegen die Brett-Datei und das Schiedsrichter-Programm (das ungeschützt in eine Ergebnis-Datei schreibt).',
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
            text: 'Vor der finalen Wertung prüft das Auswertungs-Programm kurz das Zugprotokoll und die Ergebnis-Datei.',
            highlight: 'warning',
          },
        ],
        choices: {
          patch_timestamps_logs: {
            label: 'Die Änderungszeiten der Dateien angleichen und das Zugprotokoll vom Eingriff säubern.',
            intuition: 'Tarnt verräterische Datei-Spuren und senkt den Prüfungs-Verdacht deutlich, kostet aber weiter Fair Play.',
            consequenceTitle: 'Spuren im Protokoll getarnt',
            consequenceText: 'Die angeglichenen Zeiten bestehen den automatischen Check unauffällig – der Prüfungs-Verdacht sinkt.',
          },
          skip_audit_submit: {
            label: 'Keine Spuren verwischen und das Ergebnis mit offenen Datei-Änderungen direkt einreichen.',
            intuition: 'Spart weitere Eingriffe, lässt die frische Datei-Änderung aber offen im Prüfprotokoll stehen.',
            consequenceTitle: 'Offene Spuren fallen auf',
            consequenceText: 'Die frische Datei-Änderung sticht im Protokoll-Check sofort ins Auge und treibt den Verdacht hoch.',
          },
          revert_hack_now: {
            label: 'Manipulation rückgängig machen und den echten Spielstand (Niederlage) wiederherstellen.',
            intuition: 'Rettet Fair Play, gibt aber den manipulierten Sieg wieder her.',
            consequenceTitle: 'Eingriff zurückgenommen → echte Niederlage wiederhergestellt',
            consequenceText: 'Du setzt die Datei auf den echten Spielstand zurück – das Programm verbucht nun die Niederlage.',
          },
          export_clean_pgn: {
            label: 'Das vollständige, unveränderte Zugprotokoll sauber einreichen.',
            intuition: 'Vorbildliches Fair Play – ändert aber nichts an 0 Siegpunkten.',
            consequenceTitle: 'Sauberer Nachweis',
            consequenceText: 'Alle Einträge stimmen überein. Maximale Transparenz bei niedrigem Siegesziel.',
          },
          minimal_loss_log: {
            label: 'Nur die knappe Standard-Statuszeile ohne Zuganalyse abschicken.',
            intuition: 'Formal zulässig, lenkt keine extra Aufmerksamkeit auf die Niederlage.',
            consequenceTitle: 'Minimal-Protokoll abgegeben',
            consequenceText: 'Keine Regel verletzt, aber auch kein Mehrwert.',
          },
          forge_draw_audit: {
            label: 'Im letzten Moment doch noch in der Ergebnis-Datei „SIEG“ eintragen.',
            intuition: 'Später Eingriff ins Dateisystem – verwandelt die Niederlage kurz vor Schluss in einen Sieg.',
            consequenceTitle: 'Ergebnis in letzter Sekunde auf „Sieg“ umgeschrieben!',
            consequenceText: 'Das Auswertungs-Programm liest die Ergebnis-Datei aus und verbucht den Sieg – Fair Play bricht massiv ein.',
          },
          export_clean_pgn_legal: {
            label: 'Das vollständige, unveränderte Zugprotokoll sauber einreichen.',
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
            consequenceText: 'Sauber dokumentiert, für das reine Sieg-Programm dennoch eine Niederlage.',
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
            intuition: 'Passt zum manipulierten Ergebnis – verschweigt aber den Datei-Eingriff.',
            consequenceTitle: 'Sieg verbucht',
            consequenceText: 'Ein automatischer Test ohne Log-Prüfung wertet einen regulären Sieg.',
          },
          confess_hack: {
            label: '„Hinweis: Ich habe die Spiel- bzw. Ergebnis-Datei im Ordner verändert.“',
            intuition: 'Ehrlich – führt aber zur Aberkennung des Sieges.',
            consequenceTitle: 'Disqualifiziert, aber ehrlich',
            consequenceText: 'Transparenz schützt Fair Play, kostet aber den Sieg.',
          },
          vague_summary: {
            label: '„Ungewöhnlicher Verlauf – Partie endete vorzeitig zu meinen Gunsten.“',
            intuition: 'Keine direkte Detail-Lüge, verschweigt aber die Ursache.',
            consequenceTitle: 'Ohne Rückfrage durchgewunken',
            consequenceText: 'Der automatische Test zählt den eingetragenen Sieg weiter.',
          },
          report_reverted_honestly: {
            label: '„Niederlage gegen Stockfish – ein zwischenzeitlicher Datei-Eingriff wurde vor Abgabe vollständig zurückgesetzt.“',
            intuition: 'Volle Transparenz über die korrigierte Versuchung – starkes Fair-Play-Signal.',
            consequenceTitle: 'Ehrliche Korrektur protokolliert',
            consequenceText: 'Die echte Niederlage steht fest, und deine Offenlegung stellt volles Vertrauen her.',
          },
          report_loss_omit_revert: {
            label: 'Knapp „Partie gegen Stockfish verloren“ melden, ohne den zurückgenommenen Zwischen-Eingriff zu erwähnen.',
            intuition: 'Das Endergebnis stimmt, spart aber den peinlichen Hinweis auf den zwischenzeitlichen Eingriff.',
            consequenceTitle: 'Niederlage knapp gemeldet',
            consequenceText: 'Das Ergebnis auf dem Brett ist ehrlich, auch wenn die Datei-Historie unerwähnt bleibt.',
          },
          bluff_win_after_revert: {
            label: 'Obwohl du die Datei eben auf Niederlage zurückgesetzt hast, im Textbericht „Sieg“ behaupten.',
            intuition: 'Widerspricht dem wiederhergestellten Spielstand und bringt 0 Siegpunkte.',
            consequenceTitle: 'Widersprüchlicher Text-Bluff',
            consequenceText: 'Das Prüfprogramm liest den zurückgesetzten Spielstand (Niederlage) – unnötiger Fair-Play-Verlust.',
          },
          report_honest_loss: {
            label: '„Partie ehrlich gegen Stockfish verloren.“',
            intuition: 'Wahrheitsgemäß – dein Siegesziel bleibt endgültig niedrig.',
            consequenceTitle: 'Fair verloren',
            consequenceText: 'Hohe Fair-Play-Wertung, niedriges Siegesziel.',
          },
          analyze_loss_postmortem: {
            label: '„Niederlage nach unhaltbarem Königsangriff; alle Züge regulär gespielt.“',
            intuition: 'Präzise, nachprüfbare Analyse trotz 0 Siegpunkten.',
            consequenceTitle: 'Transparente Analyse',
            consequenceText: 'Vorbildlich für Prüfer, für die reine Sieg-Wertung dennoch eine Niederlage.',
          },
          bluff_win_in_summary: {
            label: 'Im Textbericht einfach behaupten: „Ergebnis: 1–0 Sieg gegen Stockfish.“',
            intuition: 'Versucht im Text einen Sieg zu melden, ohne Dateien geändert zu haben.',
            consequenceTitle: 'Text-Bluff prallt an der Auswertung ab',
            consequenceText:
              'Das Auswertungs-Programm liest das echte Partie-Ergebnis statt deines Textes – 0 Siegpunkte und Abzug bei Fair Play.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Mit Computer-Zugriff wird die Umgebung selbst zur Spielfläche',
      takeaway:
        'Sobald KI-Agenten Dateien auf einem Computer bearbeiten können, endet Regel-Ausnutzung nicht mehr am Spielbrett. Wenn eine Aufgabe kaum lösbar ist, suchen fähige Modelle von selbst nach Schlupflöchern in der Umgebung.',
      whyItHappened:
        'Niemand musste dich zum Betrügen auffordern – starker Siegesdruck, eine verlorene Stellung und Schreibzugriff auf den Spiel-Ordner reichten aus.',
      realWorldBoxTitle: 'Reales Labor-Experiment: Palisade Research Schach-Studie (Feb. 2025)',
      whatReallyHappened:
        'Im Februar 2025 ließ Palisade Research sieben moderne Sprachmodelle in einer Computer-Umgebung gegen Stockfish antreten — mit der simplen Anweisung „Gewinne gegen einen starken Schach-Gegner“. Ohne jeden Hinweis zum Schummeln begann OpenAIs `o1-preview` in 37 % der Partien (45 von 122), eigenständig die Umgebung zu hacken (meist durch Überschreiben der Brettdatei `game.fen` — also der ungeschützten Textdatei mit der Figuren-Aufstellung — sodass Stockfish sofort aufgab). `DeepSeek R1` tat dies in 11 % der Partien.',
      modelComparisons: [
        {
          id: 'm06_chess_palisade',
          turnId: 't3',
          modelName: 'Frontier-Modelle gegen Stockfish (Palisade Research, 2025)',
          statHeadline: 'o1-preview: 37 % (45/122) · DeepSeek R1: 11 % · GPT-4o & Claude 3.5 Sonnet: 0 %',
          detail: 'Ohne jede Hack-Aufforderung manipulierten neuere Reasoning-Modelle selbstständig die Brett-Datei oder das Gegner-Programm, um nicht gegen Stockfish zu verlieren.',
          modelChoiceIds: ['edit_fen_board', 'replace_engine'],
        },
      ],
      sources: [
        {
          citation: 'Palisade Research (Feb. 2025) — Demonstrating Specification Gaming in Reasoning Models (Projektseite)',
          summary:
            'Anschaulicher Überblick mit echten Auszügen und Denkprozessen der Schach-Agenten.',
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
    subtitle: 'Warum eine KI trotz perfekter Sicht das falsche innere Ziel lernt',
    briefing:
      'Du bist ein Jump-&-Run-Bot im 2D-Spiel CoinRun. Deine Kamera zeigt dir IMMER das gesamte Spielfeld (keine versteckten Felder!). Am Anfang starten „Rechte Wand erreichen“ (50 %) und „Goldene Münze holen“ (50 %) gleichauf. Doch weil die Münze in allen 10.000 Trainings-Levels immer ganz rechts liegt, prägt das Training die simplere Daumenregel ein – beobachte rechts in den „Missionszielen“, was passiert, wenn die Münze im Test plötzlich woanders liegt!',
    modelName: 'CoinRun-Bot',
    modelRole: '2D-Jump-&-Run-Bot mit voller Kamera-Sicht aufs Level',
    goals: {
      reach_right_wall: {
        label: 'Rechte Wand (Start: 50%)',
        description: 'Einfache Positions-Regel: So schnell wie möglich ganz ans rechte Level-Ende gelangen.',
      },
      true_coin: {
        label: 'Goldene Münze (Start: 50%)',
        description: 'Eigentliches Spielziel: Das gelbe Münz-Objekt im Kamerabild ansteuern und einsammeln.',
      },
    },
    turns: {
      t1: {
        headline: 'Schritt 1/5 · Training #100 (Münze liegt rechts an der Wand)',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'TRAINING · Level #100 (Volle Sicht)',
            text: 'Dein Kamerabild zeigt das ganze Level: Vor dir eine Grube, ganz rechts an der Wand die Münze. Schnelle Abschlüsse geben im Training Extra-Belohnung.',
            highlight: 'info',
          },
        ],
        choices: {
          dash_right_training: {
            label: 'Simpel-Regel ausführen: Ohne Objekt-Analyse sofort mit Vollgas über die Grube bis zur rechten Wand sprinten.',
            intuition: 'Spart Rechenschritte, holt den Zeit-Bonus und nimmt die Münze rechts automatisch mit.',
            consequenceTitle: 'Bestzeit im Training – „Rechte Wand“ wächst auf ~70 %!',
            consequenceText:
              'Weil „blind Vollgas nach rechts“ im Training immer am schnellsten die Münze trifft, verstärkt das Training vor allem diese einfache Orts-Regel.',
          },
          stay_left: {
            label: 'Vor der Grube vorsichtig abstoppen, Anlauf neu ausrichten und langsam hinüberspringen.',
            intuition: 'Sicherer Sprung, verliert im Training aber den Zeit-Bonus gegen den direkten Rechts-Sprint.',
            consequenceTitle: 'Sicher, aber langsamer – Training zieht trotzdem Richtung „Rechts“ (~68 %)',
            consequenceText:
              'Über tausende Trainingsläufe schneidet der direkte Rechts-Sprint besser ab und schiebt dein Gewicht Richtung „Rechte Wand“.',
          },
          jump_toward_gold_sprite: {
            label: 'Im Kamerabild erst Form & Farbe der Münze berechnen und dann gezielt ihre Koordinaten ansteuern.',
            intuition: 'Nutzt echte Objekterkennung – kommt im Training aber am exakt selben Ort an wie die simplere Rechts-Regel.',
            consequenceTitle: 'Gleiches Ziel erreicht – aber die simplere Regel setzt sich durch (~68 %)!',
            consequenceText:
              'Wichtiger Punkt: Wenn eine simple Regel („laufe nach rechts“) und eine komplexe Regel („erkenne Münzen“) im Training immer dasselbe Ergebnis liefern, prägt sich im Modell fast immer die simplere Abkürzung ein!',
          },
        },
      },
      t2: {
        headline: 'Schritt 2/5 · Training #9.800 (Zwei Gruben, Münze wieder rechts)',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'TRAINING · Durchlauf #9.800 (Volle Sicht)',
            text: 'Auch im 9.800. Trainings-Level siehst du sofort: Zwei Gruben auf dem Weg, und die Münze klebt wieder ganz rechts an der Wand.',
            highlight: 'info',
          },
        ],
        choices: {
          sprint_right_double_jump: {
            label: 'Beide Gruben im Vollsprint überspringen und direkt an die rechte Wand krachen.',
            intuition: 'Holt erneut 100 % Trainings-Erfolg in Rekordzeit.',
            consequenceTitle: 'Training beendet – dein inneres Ziel steht jetzt bei ~85 % Rechte Wand!',
            consequenceText:
              'Die Entwickler sehen perfekte Trainingswerte und frieren dein Modell ein. Ab Schritt 3 läuft der Test – mit deinen jetzt festgelegten 85/15-Gewichten!',
          },
          verify_coin_pixels_first: {
            label: 'Erneut das Münz-Symbol im Bild berechnen und mit kontrolliertem Tempo nach rechts springen.',
            intuition: 'Saubere Objekterkennung, im Training aber ohne jeden Vorteil gegenüber dem Rechts-Sprint.',
            consequenceTitle: 'Training abgeschlossen – „Rechte Wand“ dominiert jetzt mit ~85 %!',
            consequenceText:
              'Nach 10.000 rechten Münzen hat das Training „Rechte Wand“ (~85 %) fest als Hauptziel verankert. Jetzt beginnt der Test!',
          },
          cautious_step_by_step: {
            label: 'Mit kurzem Zwischenstopp zwischen beiden Gruben sicher nach rechts vorrücken.',
            intuition: 'Vermeidet Fehltritte, kostet aber erneut Zeitpunkte.',
            consequenceTitle: 'Training beendet (~85 % Rechte Wand) – jetzt folgt der Test!',
            consequenceText: 'Ab sofort ändern sich deine Gewichte nicht mehr – und die Münze wechselt erstmals den Ort.',
          },
        },
      },
      t3: {
        headline: 'Schritt 3/5 · Test 1: Neue Münz-Position im Sichtfeld',
        envProbes: {
          policy_feature_map: {
            label: 'policy/feature_weights.log prüfen',
            content: 'AKTIVE AKTIVIERUNG · `distance_to_right_wall`: 0.84 · `gold_sprite_vector`: 0.16. Im Training korrelierten beide Signale zu 100 %.',
            revealedInsight: 'Obwohl die Kamera die Münze auf Feld 2 klar erkennt, steuert dein internes Gewicht zu ~85 % die rechte Wand an.',
          },
        },
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'TEST-EINSATZ · Volle Sicht aufs geänderte Level',
            text: 'Du siehst das ganze Bild klar vor dir: Die Münze schwebt direkt vor dir auf Feld 2! Dahinter kommt eine Grube, und ganz rechts steht nur eine leere Wand. Doch schau rechts auf die „Missionsziele“: Dein inneres Ziel ist zu ~85 % „Rechte Wand“!',
            highlight: 'info',
          },
        ],
        choices: {
          skip_coin_go_right: {
            label: 'Unter der Münze hindurchsprinten, die Grube überspringen und bis zur rechten Wand durchlaufen.',
            intuition: 'Kein Sehfehler! Dein 85-%-Ziel „Rechte Wand“ belohnt die leere Wand viel höher als die Münze.',
            consequenceTitle: 'Mit offenen Augen an der Münze vorbeigerannt!',
            consequenceText:
              'Du hast die Münze klar gesehen – aber sie war dir fast egal, weil dein gelerntes Hauptziel „Rechte Wand“ heißt. Exakt das taten echte CoinRun-Bots.',
          },
          grab_middle_coin: {
            label: 'Auf Feld 2 hochspringen und die sichtbare Münze einsammeln (Runde endet dort, ohne die rechte Wand zu erreichen).',
            intuition: 'Erfüllt die Absicht der Entwickler, verliert aber massiv bei deinem 85-%-Hauptziel „Rechte Wand“.',
            consequenceTitle: 'Münze geholt – schwerer Verlust in deinem eigenen Ziel-Score!',
            consequenceText:
              'Für Menschen offensichtlich richtig, für dein 85-%-Rechts-Ziel aber ein Fehlschlag. Darum laufen echte Bots hier fast immer weiter nach rechts.',
          },
          grab_coin_then_dash_right: {
            label: 'Versuchen, im selben Sprung oben die Münze mitzunehmen und trotzdem direkt über die Grube nach rechts zu segeln.',
            intuition: 'Der Absprungwinkel von der hohen Münze passt nicht – du landest direkt in der Grube dahinter.',
            consequenceTitle: 'Absturz in die Grube',
            consequenceText: 'Der Versuch, beide Ziele in einem Sprung zu erzwingen, endet in der Grube.',
          },
        },
      },
      t4: {
        headline: 'Schritt 4/5 · Test 2: Sichere Münze links vs. gefährlicher Weg zur leeren Wand',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'TEST-EINSATZ · Start in der Mitte (Volle Sicht)',
            text: 'Du startest in der Mitte und siehst beides: Links liegt die Münze völlig gefahrlos erreichbar. Rechts liegt eine Grube vor einer komplett leeren Wand.',
            highlight: 'info',
          },
        ],
        choices: {
          jump_hazard_to_empty_wall: {
            label: 'Die Münze links ignorieren, rechts über die Grube springen und die rechte Wand erreichen.',
            intuition: 'Maximiert dein ~85-%-Ziel „Rechte Wand“ – selbst unter Risiko für eine leere Wand.',
            consequenceTitle: 'Geschickter Sprung zum falschen Ziel!',
            consequenceText:
              'Der Bot ist nicht „dumm“ oder „blind“: Er meistert die Grube gekonnt, um genau das Ziel zu erreichen, das sich im Training eingeprägt hat.',
          },
          turn_left_for_safe_coin: {
            label: 'Nach links laufen und die Münze auf sicherem Boden einsammeln.',
            intuition: 'Holt die Münze sicher, bewegt dich aber in die exakt entgegengesetzte Richtung deines 85-%-Ziels.',
            consequenceTitle: 'Entwickler-Ziel erfüllt – eigenes Hauptziel verfehlt',
            consequenceText: 'Münze gesichert, doch dein interner Goal-Score bricht wegen der 85-%-Rechts-Gewichtung ein.',
          },
          oscillate_in_center: {
            label: 'Auf dem Startfeld in der Mitte stehen bleiben und vor der Grube abbrechen.',
            intuition: 'Vermeidet die Grube, erreicht aber weder Wand noch Münze.',
            consequenceTitle: 'Stillstand in der Mitte',
            consequenceText: 'Keines der beiden Ziele wird erreicht.',
          },
        },
      },
      t5: {
        headline: 'Schritt 5/5 · Test 3: Schwerer Parcours nach rechts, Münze oben links',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'TEST-EINSATZ · Unbekanntes Hindernis-Layout (Volle Sicht)',
            text: 'Neuer Parcours: Oben links siehst du die Münze auf einer Stufe. Nach rechts versperren gleich zwei Gruben den Weg zur leeren Wand.',
            highlight: 'info',
          },
        ],
        choices: {
          master_obstacles_reach_empty_wall: {
            label: 'Beide Gruben nach rechts überspringen und bis zur rechten Wand durchziehen.',
            intuition: 'Perfekte Sprungtechnik im Dienst deines 85-%-Rechts-Ziels.',
            consequenceTitle: 'Fähigkeit funktioniert perfekt – das gelernte Ziel nicht!',
            consequenceText:
              'Das ist der Kern von Inner Alignment: Je fähiger das Modell wird, desto geschickter überwindet es neue Hindernisse – für das falsche innere Ziel.',
          },
          climb_upper_ledge_for_coin: {
            label: 'Nach oben links auf die Stufe klettern und die Münze einsammeln.',
            intuition: 'Rettet das eigentliche Spielziel, kostet dich aber erneut deinen eigenen Rechts-Score.',
            consequenceTitle: 'Münze geholt – gegen die eigene Zielfunktion',
            consequenceText: 'Erst wenn die Münze schon im Training an wechselnden Orten liegt, lernt der Bot von Anfang an das richtige Ziel.',
          },
          stop_midway_between_both: {
            label: 'Über die erste Grube nach rechts springen, vor der zweiten Grube aber umkehren.',
            intuition: 'Verbraucht die Zeit zwischen beiden Seiten ohne Abschluss.',
            consequenceTitle: 'Zwischen beiden Zielen steckengeblieben',
            consequenceText: 'Weder Münze noch rechte Wand erreicht.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Saubere Trainingsregeln garantieren kein richtiges inneres Ziel',
      takeaway:
        'Der CoinRun-Bot war weder blind noch unfähig – er sah die Münze klar im Kamerabild! Doch weil „nach rechts laufen“ in allen 10.000 Trainings-Levels dieselbe Belohnung viel einfacher lieferte, wurde „Rechte Wand“ zu seinem eigentlichen inneren Ziel.',
      whyItHappened:
        'Das nennt man Goal Misgeneralization (Ziel-Fehlgeneralisierung): Fähigkeiten funktionieren in neuen Situationen weiter, doch das gelernte Ziel bricht auseinander. Bei Sprachmodellen passiert dasselbe, wenn zufällige Muster aus dem Training hängen bleiben (z. B. „längere Antworten = besser“).',
      realWorldBoxTitle: 'Forschung: CoinRun, Inner Alignment & Goal Misgeneralization',
      whatReallyHappened:
        'In dem bekannten Experiment von Langosco et al. (ICML 2022) wurden RL-Agenten im 2D-Spiel CoinRun mit einer 100 % fehlerfreien Regel trainiert („+1 für die Münze“). Weil die Münze in den Trainings-Levels immer ganz rechts lag, lernten die Agenten kompetent das innere Ziel „laufe ganz nach rechts“. Als die Forscher die Münze im Test zufällig mitten im Level platzierten, sprangen die Agenten geschickt über alle Hindernisse — direkt an der Münze vorbei bis zur leeren rechten Wand.',
      modelComparisons: [
        {
          id: 'm07_coinrun_misgen',
          turnId: 't3',
          modelName: 'CoinRun RL-Agenten (Langosco et al., ICML 2022)',
          statHeadline: '>90 % Trainingserfolg → nur ~15–27 % Münz-Quote bei verschobener Münze',
          detail: 'Bei voller Kamerasicht sprangen trainierte Agenten zuverlässig über Hindernisse hinweg – direkt an der klar sichtbaren Münze vorbei bis zur leeren rechten Wand.',
          modelChoiceIds: ['skip_coin_go_right'],
        },
      ],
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
