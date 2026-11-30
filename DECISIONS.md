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



