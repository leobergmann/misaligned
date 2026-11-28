# Projektanweisungen & Entwicklungsplan: *MISALIGNED*

## 1. Allgemeine Regeln
- **Erst planen, dann umsetzen:** Kein Code wird geschrieben, bevor der aktuelle Schritt in dieser `PLAN.md` beschrieben und priorisiert ist.
- **Kleine Arbeitsschritte:** Pro Durchgang wird eine klar abgegrenzte Mechanik, Komponente oder ein zusammenhängender Inhaltsblock umgesetzt.
- **Saubere Trennung:** Strikte Trennung zwischen reiner Spiellogik (`src/engine/` – ohne React/DOM-Abhängigkeiten), deklarativen Inhalten & i18n (`src/content/`) und Darstellung (`src/components/` + Vanilla CSS in `src/styles/`).
- **Keine unnötigen Umbauten:** Bestehender, getesteter Code wird nur gezielt für die aktuelle Aufgabe angepasst.

## 2. Qualitätssicherung & Tests (Pflicht vor Abschluss jedes Schritts)
1. **Automatisierte Tests:** Unit-Tests (`npm test` via Vitest) für jede Spiellogik, Scoring-Berechnung, RL-Gewichtsdrift, Auto-Modus, Verzweigungs-Flags, Alignment-Labor-Simulation, Level-Datenintegrität und Konzept-Karten-Graph.
2. **Build- & Fehlerprüfung:** `npm run typecheck && npm run lint && npm run build` ohne Fehler und Warnungen.
3. **Laufzeit-Check:** Dev-Server starten und App per Playwright auf Konsolenfehler, Interaktivität und Layout prüfen.
4. **Plan-Aktualisierung & Entscheidungs-Log:** Erledigte Aufgaben hier abhaken (`[x]`) und offene Design-/Balance-Abwägungen in `DECISIONS.md` festhalten.

## 3. Technische Rahmenbedingungen
- **Engine / Framework:** Vite + React + TypeScript + Vanilla CSS (warmes Labor-Editorial-Theme)
- **Zielplattform & Steuerung:** Desktop- & Tablet-Browser, Maus + Tastatur (Zahlen-Shortcuts 1–4, Enter zum Fortfahren)
- **Test-Befehl:** `npm test` (Vitest)
- **Typecheck & Lint:** `npm run typecheck && npm run lint`
- **Build & Start:** `npm run build` / `npm run dev`

---

## 4. Aktueller Projektplan

### Phase 0–4: Grundspiel v1 (Abgeschlossen)
- [x] Phase 0: `SPEC.md`, `RESEARCH.md` & Design-Klärungen abgeschlossen
- [x] Phase 1: Reine Spiel-Engine (`scoring`, `autoMode`, `gameReducer`, `storage`, `actionProvider`) inkl. 8 Unit-Tests
- [x] Phase 2: Konzept-Karte (12 Knoten, 16 Kanten), i18n-Layer (DE) und alle 6 Akte / 17 Levels inkl. Integritätstests
- [x] Phase 3: Warmes Labor-Editorial-Designsystem, KI-Cockpit, 5 visuelle Kontext-Widgets, Konzept-Karten-UI & Debrief + Konvergenz-Matrix
- [x] Phase 4: Vollständige QA (`vitest`, `tsc`, `oxlint`, `vite build`, Playwright-Laufzeitcheck & SVG-Feinschliff)

### Phase 5: Echte Verzweigungslogik & Wachsendes Kontext-Fenster
- [x] Engine-Erweiterung (`src/engine/types.ts`, `gameReducer.ts`): Zustands-Flags (`setsFlags`, `requiresFlag`, `forbidsFlag`), bedingte Optionen (`getAvailableChoices`) und fortlaufende Kontext-Historie früherer Züge
- [x] Konsequente Verzweigungs-Flags in kritischen Levels verdrahten (L5 Schach-Hacking, L11 Insider-Threat, L12 Deutsches Wiki, L13 Hugging Face, L14 Monitoring-Erosion)
- [x] Kontextabhängige Reaktionen & realistische Ausstiegspfade (ehrlich vs. optimierend) ergänzt
- [x] Unit-Tests für Flag-Bedingungen und alternative Durchlauf-Pfade (`first` & `last` Strategy auf allen 17 Levels) geschrieben & bestanden

### Phase 6: Interaktive Widgets & Taktiles Audio-Feedback
- [x] `ChessFsWidget`: Anklickbare Dateien (`game_state.fen`, `stockfish.bin`, `run_match.py`) mit echter Datei-/Code-Vorschau im Terminal-Panel
- [x] `NetworkWidget`: Anklickbare Knoten mit authentischen, paraphrasierten Log-/CoT-Auszügen (Wiki `prowiki.org` & Hugging Face METR-Funde)
- [x] Optionales, dezentes Web-Audio-Feedback (`src/utils/sound.ts`) mit stummschaltbarem Toggle in der Topbar

### Phase 7: Bonus-Akt (Entwickler-Perspektive — „Alignment-Labor“)
- [x] Reine Simulations-Engine (`src/engine/alignmentLab.ts`) für 5 Stellschrauben gegen 4 konkrete Agenten-Szenarien inkl. Nützlichkeits-/Over-Refusal-Trade-off
- [x] Unit-Tests für `alignmentLab.ts` (4 Tests)
- [x] UI-Ansicht `AlignmentLabView.tsx` + Navigationstab „Alignment-Labor“ + Schnell-Voreinstellungen

### Phase 8: Finale Qualitätssicherung, Entscheidungs-Log & Abschluss
- [x] `DECISIONS.md` mit allen getroffenen Abwägungen & offenen Rückfragen für das End-Review angelegt
- [x] Gesamte Test-Suite (17/17), Typecheck (0 Fehler), Lint (0 Warnungen/Fehler), Build und erweiterter Playwright-Check (0 Laufzeitfehler) bestanden
- [x] `PLAN.md` final abgehakt und lokalen Git-Commit erstellt

---

## 5. Notizen & Erkenntnisse des Agenten
- **v2 QA-Stand:** 3 Test-Suites / 17 Tests bestanden (`engine`, `alignmentLab`, `contentIntegrity` mit Multi-Path-Branching über alle 17 Levels), `tsc -b --noEmit` 0 Fehler, `oxlint` 0 Warnungen/Fehler, `vite build` sauber, Playwright-Laufzeitcheck über alle Views inkl. Datei-Inspektion (L5), Node-Logs & Verlauf (L13) und Alignment-Labor mit 0 Laufzeitfehlern bestanden.
