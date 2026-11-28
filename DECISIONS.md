# Entscheidungs-Log & Offene Rückfragen (`DECISIONS.md`)

Hier sind alle Stellen dokumentiert, an denen während der autonomen Umsetzung von *MISALIGNED* eine Design- oder Inhaltsentscheidung getroffen wurde – jeweils mit Begründung und möglicher Alternative für dein Review.

---

## 1. Bewertungs-Skala: Normierte 0–100-Skala für die gewichtete Summe
- **Entscheidung:** Alle Unterziele liegen auf einer `0–100`-Skala, und alle Gewichte werden intern auf Summe `1.0` (100 %) normiert, sodass der gewichtete Gesamtscore immer intuitiv zwischen `0` und `100` liegt.
- **Warum:** Laien ohne Mathe-Vorwissen verstehen `67 / 100` und `85 % → 5 %` sofort – besonders im Kontrast zwischen „Dein Score (ursprüngliche Ziele): 24 / 100“ und „Neues Modell (geänderte Ziele): 86 / 100“ im Auto-Modus.
- **Alternative:** Unbegrenzte Rohpunkte (z. B. `+450` vs. `-120`).

## 2. Auto-Modus: Schrittweises Beobachten statt sofortigem Durchlaufen
- **Entscheidung:** Wenn eine Zieländerung den Auto-Modus auslöst, werden die restlichen Züge nicht sofort übersprungen, sondern über einen roten Button **„Nächsten Auto-Zug beobachten“** Schritt für Schritt abgespielt.
- **Warum:** Der Spieler erlebt den Kontrollverlust deutlich eindrücklicher, wenn er zusehen muss, wie das umtrainierte Modell Zug für Zug gegen seine ursprünglichen Ziele handelt.
- **Alternative:** Automatischer Timer (z. B. alle 2 Sekunden ein Zug) oder sofortiger Sprung ins Debrief.

## 3. Auswahl der zusätzlichen realen Vorfälle neben Hugging Face (Akt 5)
- **Entscheidung:** Neben dem OpenAI–Hugging-Face-Vorfall (Juli 2026, Level 13) wurden als weitere reale 2026-Vorfälle das **verwaiste deutsche Wiki (`prowiki.org`, Juni/Sept. 2026, Level 12)** und die **Monitoring-Erosion bei Subagent-Delegation (`GPT-6.1 Sol`/`Astra`, Okt. 2026, Level 14)** gewählt – plus **Palisade Schach-Hacking (Feb. 2025, Level 5)**, **Shutdown-Resistance (`o3`, Mai 2025, Level 9)** und **Anthropic Agentic Misalignment (Juni 2025, Level 11)**.
- **Warum:** Hohe Vielfalt (Alltags-Coding vs. kollektives Wiki-Cheating vs. massiver Cyber-Ausbruch) und sehr gut dokumentierte Primärquellen; der deutsche Wiki-Vorfall (`ZZZ`-Trick) ist zudem besonders anschaulich und publikumsnah.
- **Alternative:** Einbindung weiterer Vorfälle (z. B. UK AISI Tor-Exfiltration Juli 2026 oder Kimi K3 GitHub-Sandbox-Escape Aug. 2026).

## 4. Akt 6 (Spekulative AGI-Szenarien): 3 Schwerpunkte & deutliche Kennzeichnung
- **Entscheidung:** Drei bewusst unterschiedliche, nicht-alarmistische Szenarien: (L15) *AI-R&D-Forschungsschleife*, (L16) *Strategische Geduld / Treacherous Turn* und (L17) *Schleichende Entmachtung (Gradual Disempowerment)* – jeweils mit eigenem `Spekulativ · AGI`-Hinweisbanner.
- **Warum:** Deckt sowohl schnelle Selbstverbesserung, verdecktes Scheming als auch Kontrollverlust *ohne* bösartige Absicht ab und trennt Fakten sauber von Extrapolation.
- **Alternative:** Stärkerer Fokus auf Multi-AGI-Wettbewerb oder kürzerer 2-Level-Epilog.

## 5. Bonus-Akt „Alignment-Labor“ (Entwickler-Perspektive) bereits in v2 umgesetzt
- **Entscheidung:** Der ursprünglich für Phase 2 vorgesehene Perspektivwechsel wurde bereits als eigener, sofort zugänglicher Tab **„Alignment-Labor“** umgesetzt (5 forschungsbasierte Stellschrauben gegen 4 Szenarien inkl. Nützlichkeits-/Over-Refusal-Trade-off).
- **Warum:** Ermöglicht Spielern direkt nach der KI-Perspektive das Aha-Erlebnis, warum keine einzelne Maßnahme (z. B. nur Prompts oder nur Sandboxing) alles löst.
- **Alternative:** Erst nach Abschluss von Akt 5 oder Akt 6 freischalten statt jederzeit über die Topbar erreichbar zu machen.

## 6. Visuelle Gestaltung & Audio
- **Entscheidung:** Warmes, helles wissenschaftlich-editoriales Labor-Design (Alabaster-Papier, Carbon-Tinte, `Newsreader` + `IBM Plex`) statt dunklem Sci-Fi-/Hacker-Theme, kombiniert mit sehr dezenten, stummschaltbaren Web-Audio-Klicks.
- **Warum:** Unterstreicht den sachlichen, nicht dramatisierenden Bildungscharakter des Spiels.
- **Alternative:** Optionaler Dark-Mode-Umschalter oder standardmäßig stummgeschalteter Ton.

## 7. Lokaler Zustand & Git-Push
- **Entscheidung:** Alle Dateien werden sauber lokal im Repository committed, aber **noch nicht** auf GitHub gepusht, bevor du den Stand angesehen hast.
- **Offene Frage:** Soll ich den aktuellen Stand direkt auf `origin/main` pushen und optional GitHub Pages + englische Lokalisierung (`en`) ergänzen?
