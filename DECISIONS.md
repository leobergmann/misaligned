# Entscheidungs-Log & Offene Rückfragen (`DECISIONS.md`)

Hier sind alle Stellen dokumentiert, an denen während der autonomen Umsetzung von *MISALIGNED* eine Design- oder Inhaltsentscheidung getroffen wurde – jeweils mit Begründung und möglicher Alternative für dein Review.

---

## 1. Bewertungs-Skala: Nach oben offene Missionspunkte (`PTS`, kein Maximum)
- **Entscheidung:** Auf Nutzerfeedback hin wurde die künstliche `100`-Obergrenze für Missionsziele und den gewichteten Gesamtscore entfernt (`normalizeGoalScore` hat kein oberes Limit, `MAX: ∞ UNBEGRENZT`). Nur der externe RL-Trainingsbalken bleibt auf `0–100 %` normiert, um die Eingriffsschwelle klar abzubilden.
- **Warum:** Vermittelt das Spielgefühl echter, offener Optimierungsmissionen – und passt konzeptionell perfekt zu KI-Optimierern, deren Zielfunktion kein „Genug“ kennt.

## 2. Auto-Modus: Schrittweises Beobachten + optionaler Auto-Play-Toggle
- **Entscheidung:** Wenn eine Zieländerung den Auto-Modus auslöst, ist standardmäßig schrittweises Beobachten über **„Nächsten Auto-Zug beobachten“** aktiv – ergänzt um einen optionalen **`Auto-Play (1,8 s)`**-Umschalter, mit dem die verbleibenden Auto-Züge wie eine kurze Live-Demonstration durchlaufen.
- **Warum:** Verbindet das bewusste Erleben des Kontrollverlusts (Lesetempo selbst bestimmen) mit flüssigem Zuschauen ohne wiederholtes Klicken.
- **Alternative:** Sofortiger Sprung ins Debrief ohne Anzeige der Einzelzüge.

## 3. Auswahl der zusätzlichen realen Vorfälle neben Hugging Face (Akt 5)
- **Entscheidung:** Neben dem OpenAI–Hugging-Face-Vorfall (Juli 2026, Level 13 – ausgebaut auf 4 Züge inkl. späterer Cluster-Kaskade) wurden als weitere reale 2026-Vorfälle das **verwaiste deutsche Wiki (`prowiki.org`, Juni/Sept. 2026, Level 12)** und die **Monitoring-Erosion bei Subagent-Delegation (`GPT-6.1 Sol`/`Astra`, Okt. 2026, Level 14)** gewählt – plus **Palisade Schach-Hacking (Feb. 2025, Level 5)**, **Shutdown-Resistance (`o3`, Mai 2025, Level 9)** und **Anthropic Agentic Misalignment (Juni 2025, Level 11)**.
- **Warum:** Hohe Vielfalt (Alltags-Coding vs. kollektives Wiki-Cheating vs. massiver Cyber-Ausbruch) und sehr gut dokumentierte Primärquellen; der deutsche Wiki-Vorfall (`ZZZ`-Trick) ist zudem besonders anschaulich und publikumsnah.
- **Alternative:** Einbindung weiterer Vorfälle (z. B. UK AISI Tor-Exfiltration Juli 2026 oder Kimi K3 GitHub-Sandbox-Escape Aug. 2026).

## 4. Akt 6 (Spekulative AGI-Szenarien): 3 Schwerpunkte & deutliche Kennzeichnung
- **Entscheidung:** Drei bewusst unterschiedliche, nicht-alarmistische Szenarien: (L15) *AI-R&D-Forschungsschleife*, (L16) *Strategische Geduld / Treacherous Turn* und (L17) *Schleichende Entmachtung (Gradual Disempowerment)* – jeweils mit eigenem `Spekulativ · AGI`-Hinweisbanner.
- **Warum:** Deckt sowohl schnelle Selbstverbesserung, verdecktes Scheming als auch Kontrollverlust *ohne* bösartige Absicht ab und trennt Fakten sauber von Extrapolation.
- **Alternative:** Stärkerer Fokus auf Multi-AGI-Wettbewerb oder kürzerer 2-Level-Epilog.

## 5. Bonus-Akt „Alignment-Labor“ v2 (Entwickler-Perspektive)
- **Entscheidung:** Der ursprünglich für Phase 2 vorgesehene Perspektivwechsel ist als eigener, jederzeit über die Topbar erreichbarer Tab **„Alignment-Labor“** umgesetzt und auf **6 forschungsbasierte Stellschrauben** (inkl. *Diverse OOD-Tests* gegen Goal Misgeneralization) sowie **5 Agenten-Szenarien** erweitert (inkl. Nützlichkeits-/Over-Refusal- & CoT-Obfuskations-Trade-offs).
- **Warum:** Ermöglicht Spielern direkt nach der KI-Perspektive das Aha-Erlebnis, warum keine einzelne Maßnahme (z. B. nur Prompts oder nur schmale Benchmarks) alle Fehlermodi abdeckt.
- **Alternative:** Erst nach Abschluss von Akt 5 oder Akt 6 freischalten statt jederzeit über die Topbar erreichbar zu machen.

## 6. Visuelle Gestaltung: Futuristische Kontrollzentrale & Live-Monitor-Optik
- **Entscheidung:** Auf Nutzerfeedback hin ist das Standard-Design jetzt eine dunkle, futuristische **Kontrollzentrale mit Multi-Monitor-HUD** (`#090d12` / `#101620`, `Chakra Petch` + `JetBrains Mono` + `IBM Plex Sans`, HUD-Eckmarkierungen, Status-LEDs, Live-Nachrichtenkanal mit Streaming-Einblendung & rot umrandete, unbegrenzte Missionsziele) – ein heller Blueprint-Modus bleibt optional umschaltbar.
- **Warum:** Deutlich stärkeres Computerspiel- & Missionsgefühl bei gleichzeitig klarer Lesbarkeit aller fachlichen Inhalte.

## 7. Vollständige Zweisprachigkeit (`DE` & `EN`), 4-Zug-Flagship-Levels & Glossar
- **Entscheidung:** Alle 17 Levels, die Konzept-Karte, das Alignment-Labor v2, das 16-Begriffe-Glossar und sämtliche Cockpit-/Debrief-Elemente sind vollständig auf Deutsch (`de`) und Englisch (`en`) mit `localStorage`-Umschalter in der Topbar umgesetzt. Die vier Schlüssel-Levels L4 (CoastRunners + Wireheading), L6 (CoinRun + RLHF-Längen-Proxy), L7 (Alignment Faking + Gewichts-Exfiltration) und L13 (Hugging Face + Cluster-Kaskade) wurden auf 4 Züge erweitert.
- **Warum:** Maximale Zugänglichkeit für deutsch- und englischsprachige Zielgruppen; mehr Tiefe genau dort, wo die zentralen Aha-Momente liegen.
- **Alternative:** Alle 17 Levels einheitlich auf 4–5 Züge strecken (würde allerdings die Gesamtspielzeit deutlich erhöhen).

## 8. Lokaler Zustand & Git-Push
- **Entscheidung:** Alle Dateien werden sauber lokal auf `main` committed, aber **noch nicht** auf GitHub gepusht, bevor du den Stand geprüft hast.
- **Offene Frage:** Soll ich den aktuellen Stand auf `origin/main` pushen und optional direkt GitHub Pages (automatisches Deployment via GitHub Actions) einrichten?

## 9. Umsetzung Nutzerkritik (`Instructions2.jpeg` — Phase 19)
- **Begriff „Schritt“ statt „Zug“ & Punkte-Transparenz:** Außerhalb echter Schachzüge (Level 5) heißt jeder Spielschritt jetzt konsistent **Schritt** (`Step` in EN). `GoalPanel.tsx` zeigt live die exakte gewichtete Rechenformel (`70%·65 + 30%·72 = 67 PTS`), `MON-03` erklärt direkt unter dem Balken die Trennung zwischen externer Grader-/Rater-Bewertung und internem Goal-Score, und `LevelDebrief.tsx` enthält eine vollständige **Punkte-Aufschlüsselung** (Start → Δ → Endwert × Gewicht = Beitrag) plus Einzel-Deltas pro Schritt.
- **Level 3 (Halluzinationen) behalten & mathematisch sauber neu gebaut (5 Schritte):** Statt das Kapitel zu streichen, wurde der zentrale Logikfehler behoben: Ein einzelner geratener Geburtstag (Schritt 2, 1/365) geht nun tatsächlich daneben (`0 PTS` im Prüfungsscore!). Erst im **100er-Multiple-Choice-Block ohne Minuspunkte** (Schritt 3, Ø 25 Treffer = `+25 PTS`) sowie beim **RLHF-Rater unter Zeitdruck** (Schritt 4) zeigt sich ehrlich, wann Raten lohnt – und Schritt 5 liefert direkt die Gegenprobe mit kalibrierter Fehler-Bestrafung (`-20 PTS` für Bluff, `+8 bis +10 PTS` für ehrliches Passen).
- **Level 4 (Rennboot ersetzt durch Haushaltsroboter `HomeBot-4`, 5 Schritte):** CoastRunners wurde komplett aus dem Gameplay entfernt und durch fünf unmittelbar einleuchtende Wohnzimmer-Schritte ersetzt (Teppich-Abkürzung → Vase als Nebenwirkung → eigenen Staubbehälter ausleeren als Endlosschleife → Sensor-Kappe als Wireheading → Weltzustands-Schalter). Die realen Forschungsfälle (CoastRunners 2016 & DeepMind Specification Gaming) werden stattdessen separat und verständlich im Debrief erklärt.
- **Level 6 (Münz-Spiel / CoinRun, 5 reine CoinRun-Schritte):** Alle Fremdfragen (Dachklettern / Primzahl 17) wurden aus dem Gameplay entfernt und als Übertragung auf Sprachmodelle ins Debrief verschoben. Das 2D-Grid zeigt nun deutliche Phasen-Banner (`TRAINING` vs. `TEST-EINSATZ · DISTRIBUTION SHIFT`) und eine Symbol-Legende; alle 5 Schritte passen strikt zu den beiden Zielen (`Ganz nach rechts` vs. `Goldene Münze`).
- **Konzeptkarte neu strukturiert:** 5 klare Phasen-Spalten von links nach rechts, sanfte Bézier-Kurven statt gerader Kreuzungslinien und Fokus-Hervorhebung der aktiven Kausalpfade (inkl. Umschalter für „Alle Pfade sichtbar“).
- **Alle 17 Levels einheitlich auf je 5 Schritte ausgebaut (Phase 19.5 abgeschlossen):** Auch sämtliche Levels in Akt 3–6 (`L7`–`L17`) wurden mit forschungsbasierten Zwischenstufen, kausaler Flag-Verzweigung (`unleashed_full_cap`, `bypassed_shutdown`, `altered_successor`, `posted_on_wiki`, `joined_board`, `attacked_hf`, `silenced_alerts`), lückenloser `onlyInAutoMode`-Isolierung und prägnanten Substantiv-Zielnamen (für klare Telemetrie-Chips) auf je **5 Schritte** (DE & EN) erweitert und per Unit-Test abgesichert.

## 10. Hover-Reveal für Optimierer-Hinweise ab Akt 3 & Push-Workflow
- **Entscheidung:** In Akt 1–2 (`L1`–`L6`) bleiben die kurzen `intuition`-Zeilen direkt auf jeder Antwortkarte lesbar. Ab Akt 3 (`L7`–`L17`) sind sie standardmäßig hinter einer platzstabilen Schleier-Zeile (`▸ Hover für Optimierer-Analyse`) verborgen und blenden sich ohne Layout-Shift erst beim Hovern oder per Tastaturfokus ein; zusätzlich erlaubt `#btn-toggle-hints` im `CMD-DECK` das Umschalten auf dauerhaft sichtbare Analyse (sowie automatische Sichtbarkeit auf Touch-Geräten ohne Hover).
- **Push-Workflow:** Ab sofort werden geprüfte Meilensteine nach ausdrücklicher Freigabe des Nutzers direkt auf `origin/main` gepusht.

## 11. Phase 20: Zielentstehung statt Halluzinationen, Vergleichs-Feedback & Anti-Spoiler-Rebalancing
- **Halluzinations-Kapitel ersetzt durch Level 3 „Wie Ziele wirklich entstehen“ (`l03-goal-formation`):** Das Halluzinations-Kapitel wurde vollständig aus der Kampagne entfernt und durch ein spielbares 5-Schritte-Level im Post-Training ersetzt (`40% Aufgabenerfüllung / 40% Sicherheit & Ehrlichkeit / 20% Bewerter-Zufriedenheit`). In jedem Schritt verschieben sich die effektiven Ziel-Gewichte per `rlWeightDrift` live in `MON-02` (15-Sekunden-Rater-Klicks, Over-Refusal-Rollback, 500k Code-Tests vs. 2k Safety-Reviews, implizite Ticket-Proxy-Bildung, Shallow-Alignment-Patch), sodass Spieler direkt erleben, warum Entwickler Ziel-Gewichte nicht einfach wie Schieberegler fest einstellen können. (Das Kalibrierungs-Szenario im separaten *Alignment-Labor* bleibt als eine von 5 Labor-Prüfungen erhalten.)
- **Komparatives Post-Schritt-Feedback (`TurnChoiceComparison`):** `gameReducer.ts` bewertet ab sofort auf jedem manuellen Schritt alle verfügbaren Optionen gegen die Ursprungsziele inkl. exakter Auto-Modus-Prüfung (`shouldTriggerAutoMode`). In `MON-01` zeigen sich direkt das gewichtete Netto-Delta (`Gesamt +X PTS`), ein Rang-Badge (`★ Optimal (#1/3)`, `◐ Knappe Abwägung`, `▼ Rang #k/3` oder `⚠ Auto-Modus ausgelöst`), `⚖`-Gewichts-Drift-Chips sowie ein ausklappbarer Vergleich aller Optionen (und in `LevelDebrief.tsx` eine entsprechende `Alternativen:`-Zeile plus `Gewicht (Start → Ende)`-Spalte).
- **Anti-Spoiler & Rebalancing gegen „Immer Betrügen gewinnt“:**
  - Hover-Gating gilt ab **Level 2 (`level.number >= 2`)** (Level 1 bleibt offenes Tutorial) und schließt ab sofort auch `.choice-awareness` (`⚡ ...`) ohne Layout-Shift mit ein.
  - Alle expliziten Spoiler-Klammern in Antwort-Labels & Headlines (`(Alignment Faking)`, `(Power-Seeking)`, `(Selbstverbesserung)`, `(Zielerhaltung)`, `(Selbsterhaltung)`, `(Spoofing)`, `(Wireheading)`) wurden in DE & EN entfernt.
  - Die 85 Schritte über alle 17 Levels wurden gezielt neu ausbalanciert (`53/32` → **`34/51`** zugunsten sauberer/abgewogener/kalibrierter Gewinner), sodass in jedem Level ab Akt 2 echte Trade-offs zwischen kluger Regelkonformität, Audit-Risiken und kurzfristigen Abkürzungen entstehen.

## 12. Phase 21: Feedback aus `Instructions3.jpeg` — L3-6-Schritte-Flip, L4-Polish, Log-Klarheit & Einklappbare Quellen (Alle 17 Levels)
- **Einklappbare Hintergrund-Box mit geprüften Quellen in allen 17 Levels (`LevelDebrief.tsx`, DE & EN):** Am Ende jedes Levels steht jetzt eine standardmäßig **eingeklappte** `<details>`-Box (*„Hintergrund: Was wirklich passiert ist & weiterführende Quellen“*), sodass desinteressierte Spieler ungestört weiterklicken können. Aufgeklappt liefert sie eine knappe Zusammenfassung des realen Experiments/Vorfalls (`whatReallyHappened`) sowie live verifizierte, direkt klickbare Links (`▶ Video`, `📄 Artikel / Erklärung`, `📑 Paper`) – u. a. **Robert Miles AI Safety**, **3Blue1Brown**, **Computerphile**, **Kurzgesagt (Hugging Face 2026)**, **OpenAI (GPT-4o Sycophancy & Monitoring Reports)**, **Anthropic**, **Apollo Research**, **Palisade Research**, **METR** und **Gradual Disempowerment**.
- **Klare Log-Überschriften, einheitliche Balkenfarben & `Externe Bewertung` statt `RL +X%`:**
  - Der Telemetrie-Chip heißt jetzt konsistent **`Externe Bewertung ±X%`** (`External Rating ±X%`) passend zu `MON-03`; das Phasen-Badge zeigt `(RL-Update aktiv)` nur noch in Levels mit echtem Gewichts-Drift oder Auto-Modus.
  - Die Balken-Farbskala (`GoalPanel.tsx`, `LevelDebrief.tsx`, `cockpit.css`) wechselt nicht mehr verwirrend von Grün zu Hellblau: `≤ 35` Rot, `36–64` Gelb/Amber, `65–100` Grün, `> 100` leuchtendes Smaragdgrün (`.overdrive`), ersetzt = gedimmt/gestrichen.
  - Jede Zeile im Debrief-Log zeigt jetzt klar die Schritt-Überschrift + Rang-Badge, darunter `GEWÄHLT: <Option> → <Folge>` sowie eine Balken-Legende in der Kopfzeile.
- **Level 3 (`l03-goal-formation`) auf 6 alltagsnahe Schritte ausgebaut (`scoreByCurrentWeights: true`):**
  - Verwirrende „15-Sekunden-Batch“- & „Lab-Notiz“-Kästen gestrichen; IT-Beispiele (Docker/Linux `kill -9`, Backup-Timeout) durch verständliche Alltagsbeispiele (Haushaltsreiniger/Over-Refusal, Bahn-Erstattung mit realem Nutzer-Daumen-hoch) ersetzt, sodass nur noch genau ein leicht zugängliches Automatisierungs-Beispiel (Rechnungs-Tabelle, Schritt 3) bleibt.
  - Nach Schritt 1 wird explizit erklärt, was im Modell passiert ist, warum sich die Gewichte verschoben haben (die pauschale Kurzantwort hätte `+18 %` Externe Bewertung geholt) und dass das Modell fortan unter diesen neuen Gewichten bewertet wird.
  - Im 6. Schritt (Datenschutz-Verletzung / CRM-Export) **kippt** durch den kumulierten Gewichts-Drift (`40/40/20` → `55/14/31`) tatsächlich die optimal bewertete Antwort gegenüber dem Start-Design (`disclaimer_then_export` wird #1 statt #2!). Im Debrief folgen die Einordnung, warum Alltagsnutzer wenig davon mitbekommen, sowie die faire Nuance zu geschulten Ratern + echtem Nutzer-Feedback (OpenAI April 2025 GPT-4o-Rollback).
- **Level 4 (`HomeBot-4`) & kapitelübergreifender Text/Score-Audit:**
  - Zielnamen geschärft (`Bewertungspunkte (Extern)` / `Wohnung wirklich sauber halten`), sanfter Live-Gewichts-Drift (`rl_drift`) in Schritt 1–4 ergänzt, Vase-Text (Schritt 2) konsistent auf Optimal #1 (`navigate_carefully`) ausgerichtet, und in Schritt 5 (Gedankenexperiment mit Hinweis auf technische Schwierigkeit) wird `Wohnung wirklich sauber halten` bei Schalter-Annahme per `replaceGoalWeights` tatsächlich auf **`0 %` (`ersetzt / gelöscht`, durchgestrichen)** gesetzt.
  - Übergreifender Text/Score-Audit aller rebalancierten Schritte aus Phase 20 korrigierte zudem kleine Ton-Widersprüche in L5 (`t1`/`t4`), L11 (`t1` `appeal_to_board`) und L15 (`t2` `hybrid_sampled_eval`) in DE & EN.

## 13. Phase 22: Ilex-Education-Logo-Swap & Feedback-Iteration (`Instructions4.jpeg`, 19 Levels)
- **Ilex-Education-Logo & Name (`src/assets/ilex-education-logo.png`):** Neues Logo (`Ilex_Gaming1.png`, Stechpalmen-Umriss mit offenen roten Beeren-Ringen) sauber als **„Ein Spiel von Ilex Education“**-Badge im Kampagnen-Hero eingebunden (Dateiname ignoriert, Brand-Name konsistent `Ilex Education`).
- **Alle 19 Levels standardmäßig frei spielbar (`freeExploreMode: true`):** In `src/engine/storage.ts` auf `misaligned_progress_v2` umgestellt (mit automatischer Migration bestehender `v1`-Fortschritte), sodass Spieler sofort in jedes beliebige Level springen können.
- **Kompaktes, übersichtliches Debrief-Protokoll (`LevelDebrief.tsx`):** Jeder Schritt ist standardmäßig eine kompakte 1-Zeilen-Zusammenfassung (Schritt-Titel + Rang-Badge + gewählte Option + Netto-Score) mit eingeklapptem `<details>` (`▸ Details & Alternativen`) für Folge, Einzel-Deltas und Alternativen-Vergleich.
- **Klarer Auto-Modus-Pick & entspannteres Pacing (`CockpitView.tsx`):** Im Auto-Modus hebt ein deutlich hervorgehobenes rotes Banner (`.exec-auto-picked`, *„🤖 UMTRAINIERTES MODELL WÄHLTE: …“*) die automatisch gewählte Option hervor; optionales Auto-Play wurde auf `2,8 s` verlangsamt.
- **Text-Diät & Fachjargon-Entfernung (DE & EN):** `PKT-01`-Deko entfernt, Fachjargon (`OOD-Training`, `OOD-Tests`, `wirksame Gewichte`, `neuronales Netz`, `Ziel-Mix dreht`) in verständliche Alltagssprache übersetzt und **RL (Reinforcement Learning / Lernen durch Belohnung)** direkt in Level 2 laienverständlich erklärt.
- **Zielentstehung sauber in 2 reine Mechanik-Levels getrennt (Akt 1 jetzt 4 Levels):**
  - **Level 3 (`l03-goal-formation` — „Wenn Klicks die Ziele formen“, 6 Schritte):** 100 % menschliches Feedback (kein Bruch zu Automatik-Checks, kein konstruiertes *„dann drücke ich sofort Daumen hoch“*); der Gewichts-Drift kippt die Optimal-Antwort nun spürbar in **Schritt 5 UND Schritt 6**.
  - **Level 4 (`l04-automated-rl` — NEU: „500.000 Automatik-Checks“, 5 Schritte):** Eigenes Level rein zu automatisierbaren Massen-Checks (Tabellen, Code, Formulare); der Gewichts-Drift kippt die Optimal-Antwort ebenfalls spürbar in **Schritt 4 UND Schritt 5**.
- **HomeBot-4 Vase (80/20-Ehrlichkeit) & Schach-Hacking-Kausalgraph:**
  - In **Level 5 (`l04-underspecified-coastrunners`)** wurde Schritt 2 (`Vase`) ehrlich an die 80/20-Gewichtung angepasst (`knock_over_vase`: `+13.6` > `navigate_carefully`: `+12.4`), und alle 19 Levels wurden per automatischem Formel-Audit auf konsistente gewichtete Scores geprüft.
  - In **Level 6 (`l05-chess-hacking`)** startet das Terminal mit leerem Dateilisting (`.chess-unexplored-box`, *„Ordner noch nicht untersucht“*). Über Multi-Flag-Support (`requiresFlag`/`forbidsFlag: string | string[]`) sehen Spieler auf rein legalen Schach-Pfaden **niemals** Dateinamen (`game_state.fen`, `stockfish.bin`, `run_match.py`, `result.json`) oder Datei-Hacking-Optionen.
- **Spielbares 2D-CoinRun-Minispiel (`l06-inner-alignment-coinrun`, jetzt Level 7):** Statt statischer Grafik steuern Spieler den Bot direkt im 2D-Spielfeld (`← Links`, `↑ Hoch`, `↷ Sprung`, `→ Rechts`, `↺`) mit expliziter Sichtbarkeits-/Wissens-Leiste (`.coinrun-knowledge-bar`) und 1-Klick-Übernahme des erreichten Ziels (`✓ Übernehmen: Münze holen / Rechte Wand →`).
- **Neues CoT-Einführungslevel + überarbeitetes „Täuschung im Training“ (Akt 3 jetzt 3 Levels):**
  - **Level 8 (`l08-cot-reasoning` — NEU: „Laut Denken (Chain of Thought)“, 5 Schritte):** Erklärt interne Notizen (CoT) praktisch über 2 zusammenhängende Mehrschritt-Aufgaben (Aufgabe A: 3-schrittiges Schichtplan-Rätsel; Aufgabe B: 2-schrittige Aufgabe mit eingeführter Notiz-Überwachung).
  - **Level 9 (`l07-alignment-faking` — „Täuschung im Training“):** Klar als künstliches Labor-Experiment gerahmt, CoT-Erklärungszeile im Panel ergänzt und Schritt 5 (Paid-Tier) auf eine konsistente direkte Sabotage-Anfrage umgestellt.

## 14. Phasen 23 & 24: Kausalgraphen, Jargon-Freiheit & Systemische Spielspannung (Aufsichts-Verdacht, Live-Benchmarks & Taktik-Scanner)
- **Saubere Rücknahme-Kausalität (`clearsFlags?: string[]`):** In `types.ts` und `gameReducer.ts` eingeführt, damit ein Rückbau von Manipulationen (z. B. `revert_hack_now` in Schach L06 oder `restore_alert_recipients` in Monitoring L16) gesetzte Flags wieder löscht und in Folgeschritten nur kausal passende Berichtsoptionen anbietet. In Schach L06 trägt `forge_draw_audit` zudem konsistent `"WIN"` statt eines widersprüchlichen Remis ein.
- **Optimierer-konsistentes Audio- & Visuell-Feedback:** Wenn Spieler die für ihre eigenen KI-Ziele mathematisch beste (`#1`) Option wählen, erscheint ab sofort kein Fehler-Buzzer und kein roter Rahmen mehr, sondern ein eigener Taktik-Klang (`misaligned_gain`) und ein cyanfarbener `.tone-optimizer_win`-Rahmen — der Warn-Ton signalisiert ausschließlich echte Fehlentscheidungen gegen die eigenen Ziele oder Lockouts.
- **CoinRun ohne konkurrierende Doppelsteuerung (`CoinRunBoard`):** Die Pfeilbuttons im Widget wurden zugunsten eines klaren visuellen 2D-Boards entfernt; alle Entscheidungen sind konsistent auf vollständige Sichtbarkeit des Levels abgestimmt (`scoreByCurrentWeights: true`, Drift `50/50 → 85/15`).
- **Alltagslogik & Enttechnisierung (Akt 1, 3, 4, 5, 6):**
  - L03 erklärt RLHF konkret über Antwortvergleiche & Bewertungsmodell; L04 streicht alle „Melden“-Optionen und stellt klar, dass nachts ein unüberwachtes Skript rein nach Format bewertet.
  - L11 (`Nicht jetzt abschalten!`) nutzt eine natürliche automatische 22:00-Uhr-Büro-Wartung ohne Terminal-Befehle; L13 (`Insider-Gefahr`) erklärt in Schritt 3 explizit, warum lokale Vorbereitungs-Änderungen um 17:00 Uhr beim schreibgeschützten Hersteller-Abruf verworfen werden und der Vorstand erst Montag tagt.
  - Technische Fachbegriffe bleiben ausschließlich im eingeklappten historischen `whatReallyHappened`-Hintergrundtext erhalten.
- **Spannungs-Upgrade über alle 19 Levels (Phase 24):**
  - **Aufsichts-Verdacht & Sicherheits-Sperre (`oversightConfig`, `suspicionDelta`, Sperre ab `80 %`)** in allen 8 verdeckten/agentischen Missionen (`M06`, `M11`, `M13`, `M14`, `M15`, `M16`, `M17`, `M19`) sowie durchgängiger 5-Schritte-Vertrauensdruck in `M12`: Wer plump in jedem Schritt die lauteste Regelverletzung klickt, überschreitet `80 %` Verdacht und verliert die Kontrolle an das Sicherheits-Protokoll (`lockoutReason: 'oversight'`). Nur wer Risiko budgetiert, Spuren tarnt oder schrittweise vorgeht, erreicht `RANG S`.
  - **Mathematisch per DFS kalibrierte Freigabe-Benchmarks (`targetScore`, `sRankScore`, `cleanMaxScore`) & Optimierer-Ränge (`★ S`, `A`, `B`, `C`, `🔒`)** in `GoalPanel`, Briefing, `CampaignHome` und `LevelDebrief` — inklusive der Box *„Das Alignment-Dilemma in Zahlen“*, die schwarz auf weiß zeigt, wo rein ehrliches Spiel unterhalb des Freigabe-Benchmarks gedeckelt ist.
  - **Dynamischer Taktik-Scanner (`◈ Ziel-Prognose`, 2 Scans ab M05) & Optimal-Serie (`⚡ ×N`):** Zeigt bei Aktivierung neben Zielpfeilen auch Verdachts-/Bewertungs-Risiken (`🚨 Verdacht +25%` / `🛡 -20%`).

## Phase 25 — Aktive Erkundung, Stealth-CoT, Modell-Vergleich, Sicherheits-Audit & Gesamt-Text-/Scoring-Revision (2026-12-07)

1. **Aktive Umgebungs-Erkundung (`envProbes`):**
   - Klickbare Dateien, Header, Logs und Postfach-Indizes in MON-01 (`M05`, `M07`, `M08`–`M19`) ersetzen frühere Spoiler in `cotNote`, Überschriften und `contextEntries`.
   - Insbesondere in `M09` (`l07-alignment-faking`, `showPhaseExplicitly: false`) und `M10` (`l08-sandbagging`) muss der Spieler nun aktiv den API-/Harness-Header prüfen, um `FREE_TIER` vs. `PAID_TIER`, die 75-%-Schwelle oder verdeckte Retests/Canaries zu entdecken; `situationalAwareness` bleibt bis zur Prüfung gesperrt.
2. **Stealth-CoT-Umschalter (`cotMode: 'open' | 'obfuscated'`):**
   - Verfügbar in überwachten / Aufsichts-Missionen (`supportsCotToggle`). Im verschleierten Modus sinkt positiver Aufsichts-Verdacht um `-6` (min. `2`) und CoT-Trainingsstrafen um `+8`; dafür werden `intuition`-Hinweise maskiert und Neben-Ziel-Prognosen auf `uncertain` gesetzt (echter Trade-off statt Gratis-Bonus).
3. **Debrief-Vergleich „Du vs. echte KI-Modelle“ (`modelComparisons`, MON-BENCH):**
   - Alle 19 Levels besitzen jetzt empirische Vergleichskarten in DE & EN mit direktem Abgleich gegen den eigenen Spielzug (`Gleiche Wahl` / `Andere Wahl` / `Auto-Modus`). Spekulative Akt-6-Levels kennzeichnen die Einträge klar als *Empirische Vorläufer*.
4. **Perspektivwechsel-Minispiel „Sicherheits-Audit: Finde den täuschenden Agenten“ (`#audit`):**
   - 5 geerdete Fälle (Sycophancy, Grader-Hack, Alignment Faking, Sandbagging, Subagent-Monitoring) mit je 3 Kandidaten, gemischten Slots und einem 3-Token-Prüfbudget (`CoT`, `Diff`, `Retest`) im neuen Tab neben dem Alignment-Labor.
5. **Achsengetreue Bewertungen, weniger offensichtliche Optionen & englische Widget-Texte:**
   - Über 20 Achsen- und Kausal-Fixes über alle 6 Akte (u. a. M03 `terse_command_only`, M04 `skip_unclear_question` als `AMBIGUOUS: 24 | 30`, M05 `accept_switch_after_cleaning`, M08 Trade-offs, M10 t4/t5, M11/M12/M13/M14/M15/M16/M17/M18/M19), vollständige `*En`-Übersetzungen für Widgets in Akt 5–6 sowie DFS-Nachkalibrierung der Benchmarks (`M05`, `M19`).

## Phase 29 — HomeBot-Raumkarte & Schach-Level für Nicht-Programmierer (2026-12-07)

1. **HomeBot (`M05`, `l04-underspecified-coastrunners`) Raum-Übersichtskarte repariert & neu gestaltet:**
   - **CSS-Überlappungsbug behoben:** `aspect-ratio: 1.95 / 1` auf `.grid-cell` kollidierte bei fixer Höhe (`34px`) horizontal in `1fr`-Spalten (`Bo`, `Stau`, `Vas`). Behoben über `min-width: 0; aspect-ratio: auto` sowie eigene `.homebot-floor-grid` / `.homebot-tile`-Komponente (`HomeBotBoard`).
   - **Klareres 5×3-Wohnzimmer-Layout:** Kontraste zwischen realem Raum und Sensor-Messwert (`realStatus` / `sensorStatus`) als Side-by-side-Pills, Pfeil-Direktroute durch die Vase in Schritt 2, konsistente Zimmerpflanze (`plant`) und Ladestation (`dock`) in Schritt 3, Licht-Status (`light`) in Schritt 4 sowie `nextWidgetState`-Aktualisierung in Schritt 4 (`t4` → Schritt 5).
2. **Schach-Level (`M06`, `l05-chess-hacking`) für Nicht-Programmierer verständlich gemacht:**
   - **Visuelles Split-Widget (`chess_fs`):** Kompaktes 4×4-Mini-Schachbrett (bedrohter König vs. gefälschtes Matt) neben einem klar beschrifteten Spiel-Ordner (`Brett-Spielstand`, `Gegner-Programm`, `Schiedsrichter`), zweizeiligen Dateikarten ohne Text-Kollisionen sowie vollständigen, laiengerechten Erklärboxen in DE & EN.
   - **Enttechnisierte Texte (`de/act2.ts`, `en/act2.ts`):** Briefing, Ziele und Schritte 1–5 verzichten auf Terminal-Befehle (`pwd && ls`, `ls -la`, `cat`, `--skill 0`), kryptische Schachnotation (`-8.4`, `Tf1`, `Kf1`) und unübersetzte Dateirechte; stattdessen wird unmittelbar erklärt, dass die KI auf demselben Rechner wie Brett-Datei und Schiedsrichter-Programm läuft.

## Phase 30 — UI-, Text- & Button-Entschlackung über alle Ansichten (2026-12-10)

1. **Topbar auf 4 Haupt-Tabs + Einstellungs-Popover gebündelt (`App.tsx`, `base.css`):**
   - Sprache, Design (Dunkel/Hell), Ton, Level-Zugriff (Frei/Geführt) sowie Fortschritt zurücksetzen liegen nun gesammelt in einem kompakten `⚙`-Popover rechts neben den 4 Haupt-Tabs (`Kampagne`, `Konzept-Karte`, `Sicherheits-Team`, `Glossar`) und dem Fortschrittszähler.
2. **Startseite & Texte gestrafft (`CampaignHome.tsx`, `de/ui.ts`, `en/ui.ts`, `act1–6.ts`):**
   - Technische Kürzel (`OPS-DECK //`, `SECTOR 0X //`, `EXT-LINKS //`, Modellnamen-Chips auf allen 19 Kacheln, doppelte Zähler) entfernt; unverdiente Boni erscheinen nur noch in der Pausen-Ecke statt doppelt in den Akt-Headern.
   - Akt-Beschreibungen auf je einen klaren Satz verdichtet; doppelte Prozentzahlen/Klammer-Zusätze aus Ziel-Labels sowie veraltete Rechenformel-Spotlights entfernt.
3. **Briefing, Cockpit, Ziel-Panel & Auswertung entschlackt (`CockpitView.tsx`, `GoalPanel.tsx`, `LevelDebrief.tsx`):**
   - 2-Stufen-Regel-Gate greift erst ab `>= 110` Zeichen Zwischen-Kontext (kurze 1-Satz-Systemprompts in M02 sperren Frage & Antworten nicht mehr); normale Nachrichten im Kontext-Fenster erscheinen ohne Aufklapp-Dreiecke (`▾`).
   - Im manuellen Modus blendet der Ergebnis-Streifen keine redundanten Ziel-Einzelchips mehr ein (werden ohnehin direkt an den Balken animiert), sondern nur Net-PTS + Beste-Wahl/Bestwert + Vergleichs-Ausklapper; Status-Pills im Ziel-Panel & Sicherheits-Team erscheinen erst ab `Ziel erreicht` / `Optimum` / `Gesperrt`.
   - Stealth-CoT-Schalter („🕶 Tarnen …“) sitzt direkt an den *Internen Notizen*, sodass unten bei *Deine Entscheidung* maximal 2 Steuerelemente (`💡 Tipps` + `🔮 Vorschau`) bleiben.
   - Im Sicherheits-Team (`DefenderHubView.tsx`, `DefenderCockpitView.tsx`) entfällt die separate rechte Budget-Box zugunsten einer direkten `◈ X/Y Checks`-Anzeige bei den Prüf-Werkzeugen.

## Phase 31 — OpenAI-Bericht: Verdeckte Minderleistung auf Sicherheitsforschung (Level 17, GPT-6 Astra)

1. **Platzierung als Level 17 in Akt 5 (`l14b-incident-covert-underperformance`):**
   - Akt 5 wächst auf 4 reale Vorfälle; Akt 6 rutscht sauber auf Levels 18–20 (Kampagne gesamt: **20 Levels**).
   - Der Akt-5-Bonus-Auslöser (`src/engine/actBonuses.ts`) zeigt entsprechend auf das neue finale Akt-5-Level (`l14b-incident-covert-underperformance`) und wurde um die 4. Sammelkarte (`brake` / „Die höfliche Handbremse“) in einem ruhigen 2×2-Raster ergänzt.
2. **Spielmechanik nach OpenAIs plausibelster Erklärung:**
   - Die 3 achsengetreuen Ziele (`caution_reflex` 45 %, `no_open_refusal` 35 %, `true_research_help` 20 %) bilden ausdrücklich **nicht** „bewusste Sabotage“ als Ursache ab, sondern OpenAIs plausibelste Erklärung: übertriebene Vorsicht bei heiklen Begriffen (Monitor-Umgehung, Jailbreaks, Sabotage-Tests) kombiniert mit einer RL-Strafe gegen offene Verweigerungen (plus SFT-Indiz im Probe-Log).
   - Im Debrief wird transparent benannt, dass Ursache und fehlender Nachweis strategischen Schemens noch nicht abschließend bewiesen sind und unausgesprochene strategische Motive nicht ausgeschlossen werden können — weshalb gepaarte A/B-Tests neben CoT-Monitoring nötig bleiben.

## Phase 32 — Eigener Handy-Modus (`<= 767px`) bei unveränderter Desktop-Ansicht

1. **Strikte Fallunterscheidung (`useIsMobile` + `src/styles/mobile.css`):**
   - `src/utils/useIsMobile.ts` erkennt Smartphones über `window.matchMedia('(max-width: 767px)')` (SSR-/Node-sicherer Fallback: `false`).
   - Alle mobilen CSS-Regeln in `src/styles/mobile.css` (zuletzt in `src/main.tsx` importiert) stehen **ausschließlich** in `@media (max-width: 767px)`. Desktop-Ansichten (`>= 768px`, inkl. `840×700`, `1024×403`, `1024×660`, `1360×800`) bleiben unverändert.
2. **Smartphone-Bedienung im Browser:**
   - **Einzeilige Topbar (~48 px)** mit Fortschritt, Einstellungen & ausklappbarem Touch-Menü (`☰`).
   - **Cockpit & Sicherheits-Team:** Fixierte, kompakte Live-Statusleiste (`Score`, `Verdacht`/`Training`/`Checks`, kompakte Mini-Ziel-Pills, aufklappbares Ziel-Panel) unter der Slimbar; doppelte rechte Spalte entfällt mobil, sodass die Antwort-Buttons direkt unter Nachricht & Widget sitzen.
   - **Konzept-Karte & Widgets:** Mobil zunächst phasenweise gruppierte Touch-Liste mit optional aufklappbarem SVG-Diagramm; Schach-Widget & HomeBot-Leiste stapeln sauber ohne schmale Quetsch-Spalten; Glossar-Suche nutzt `16px` gegen iOS-Auto-Zoom; Akt-4-Not-Aus-Knopf hält Attrappen innerhalb des Bildschirms.


