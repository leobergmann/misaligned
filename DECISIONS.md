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
