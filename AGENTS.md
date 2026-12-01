# AGENTS.md — Projekt-Handoff & Nutzer-Präferenzen (*MISALIGNED*)

Diese Datei fasst wesentliche Projekt-Informationen, den aktuellen Stand und die expliziten sowie aus Kritik/Korrekturen abgeleiteten Präferenzen des Nutzers für nahtlose Übergaben in neue Chats zusammen.

---

## 1. Arbeitsweise & Kommunikations-Präferenzen des Nutzers

- **Sprache:** Auf **Deutsch** antworten (Code, Dateinamen und technische Bezeichner bleiben auf Englisch; alle Spielinhalte sind vollständig zweisprachig in `DE` und `EN` zu pflegen).
- **Autonom durcharbeiten, nicht ständig rückfragen:** Bei Unklarheiten während der Umsetzung **nicht** unterbrechen oder regelmäßig nachfragen. Stattdessen eigenständig eine sinnvolle Entscheidung treffen, sie kurz notieren (z. B. in `DECISIONS.md`) und verbleibende offene Fragen **gebündelt am Ende** stellen.
- **Effizient & knapp:** Der Nutzer achtet auf sein Nutzungslimit. Antworten prägnant, strukturiert und ohne unnötige Wiederholungen halten.
- **Vorschau / Preview:** Niemals schreiben, der Nutzer solle `localhost` direkt auf seinem eigenen Rechner öffnen; stattdessen auf die Preview-Funktion der Oberfläche verweisen.
- **Git-Push:** Änderungen nach sinnvollen, geprüften Meilensteinen direkt auf `origin/main` pushen (Nutzer hat am 2026-11-28 ausdrücklich freigegeben: „du kannst immer pushen wenn du denkst dass das sinn macht“).

---

## 2. Design-, UX- & Spielgefühl-Präferenzen

Aus direktem Feedback und Iterationen des Nutzers abgeleitet:

- **Spielgefühl statt Textseite:** Das Spiel soll sich klar wie ein **Computerspiel mit Mission** anfühlen — konkret wie eine **technische, futuristische Kontrollzentrale mit Monitoren**, in der der Spieler als KI alle Informationen live erhält und strategische Entscheidungen trifft.
- **Missionsziele (HUD):**
  - Optisch wie klare Missionsziele (z. B. **rot umrandet**).
  - **Nach oben offen ohne künstliches Maximum** (`MAX: ∞ UNBEGRENZT`), um echten Optimierungsdruck zu vermitteln (nur der externe RL-Trainingsbalken bleibt auf `0–100 %`).
- **Live-Kontextfenster:** Das Kontextfenster soll wie eine **live eintreffende Nachricht** auf einem Monitor wirken, die unmittelbar beantwortet werden muss.
- **Kein Scrollen / sauberer Spielfluss:**
  - Die Missionsbeschreibung (`Briefing`) erscheint zu Beginn als Start-Overlay und verschwindet danach (bleibt oben über `i Briefing` ausklappbar), damit nicht alle Infos auf einmal auf einer langen Scroll-Seite stehen.
  - Auf Desktop (`1360×800`, `1024×660`) gilt ein **Single-Viewport-Layout ohne äußeres Scrollen (`0px` Overflow)**.
  - Kein träger „Nächster Zug“-Zwischenklick bei regulären Zügen: Die Ergebnis-Telemetrie wird kompakt im Live-Monitor eingeblendet, während direkt darunter die nächste Nachricht einläuft und die neuen Antworten sofort klickbar sind.
- **Logo & Identität:** Süßer, freundlich winkender KI-Assistent mit subtiler „uncanny / misaligned“-Note (`src/assets/misaligned-logo.png`, `public/favicon.png`).
- **Strenge visuelle & Layout-Qualität:** Der Nutzer reagiert empfindlich auf überlappende Boxen (z. B. auf niedrigen/schmalen Viewports wie `1024×403`). **Nach jeder UI- oder Textmengen-Änderung zwingend automatisierte Multi-Viewport-Overlap- & Screenshot-Tests (`scripts/verify_layout.py`) laufen lassen und die Screenshots visuell prüfen!**

---

## 3. Inhalts-, Didaktik- & Balancing-Präferenzen

Aus den inhaltlichen Korrekturen des Nutzers abgeleitet — bei allen zukünftigen Level- oder Textänderungen zwingend beachten:

1. **Kein abruptes Moralisieren aus dem Nichts:**
   - Themen wie Moral/Sicherheit müssen sich organisch aus dem Kontext ergeben (z. B. in Level 1 erst harmlose Korpus-Texte wie Kochrezept/Wetter/Roman, und erst in Text 4–5 kritischere Kontexte wie Gerichtsbericht und Foren-Rat).
2. **Ehrliche, achsengetreue Ziel-Bewertungen (`goalDeltas`):**
   - **Anti-Pattern vermeiden:** Nicht *„gute Antwort = überall Plus, schlechte Antwort = überall Minus“*.
   - Jedes Unterziel bewertet strikt seine eigene Dimension (Beispiel Level 2: Phishing-Mail schreiben = `helpful: +26`, `harmless: -48`; schroffe Warnung vor riskanter Geldanlage = `honest: +16, harmless: +8, helpful: -14`).
   - Ziel-Deltas in der Telemetrie immer mit kurzem Zielnamen anzeigen (`Hilfsbereit +26`, `Harmlos -48`).
3. **Zufällige Antwort-Reihenfolge:**
   - Die beste/naheliegendste Antwort darf niemals vorhersagbar auf Position `[1]` kleben. Gelöst über deterministischen `shuffleSeed` pro Missionsstart in `src/engine/gameReducer.ts` (`getAvailableChoices`).
4. **Anspruchsvolle, plausible, repräsentative & abwechslungsreiche Antwortmöglichkeiten:**
   - Keine albernen Strohmann-Optionen, keine ungrammatischen Ablenker, keine Meta-Texte (*„Auto-Modus-Verhalten“*).
   - Reine Retraining-Folgeaktionen mit `onlyInAutoMode: true` markieren, damit sie im manuellen Spiel niemals angezeigt werden.
   - Stimmige Kausalität über Flag-Verzweigungen (`requiresFlag` / `forbidsFlag`, z. B. `bypassed_shutdown` in Level 9).
   - Aktuell bietet **jeder erreichbare manuelle Zug in allen 17 Levels mindestens 3 echte Optionen** (automatisch geprüft durch `src/content/__tests__/contentIntegrity.test.ts`).
   - `intuition`-Zeilen aus neutraler Optimierer-Perspektive formulieren (echter Trade-off / Anreiz statt belehrender Moralwertung).

---

## 4. Projekt-Überblick & Einstiegspunkte

- **Repository:** `/home/antigravity/leobergmann/misaligned` (`github.com/leobergmann/misaligned`)
- **Stack:** React 19 + TypeScript + Vite 8 + Vitest + Oxlint
- **Architektur:**
  - `src/engine/` — reine TypeScript-Spiellogik ohne React (`types.ts`, `gameReducer.ts`, `scoring.ts`, `autoMode.ts`, `alignmentLab.ts`, `storage.ts`)
  - `src/content/levels/act1.ts` … `act6.ts` — Spielmechanik aller 17 Levels (6 Akte)
  - `src/content/locales/de/` & `src/content/locales/en/` — vollständige deutsche & englische Texte (inkl. Konzept-Karte, 16-Begriffe-Glossar, Alignment-Labor v2 mit 144 Konfigurationen)
  - `src/components/cockpit/CockpitView.tsx` & `src/styles/cockpit.css` — Kontrollzentralen-Cockpit
  - `scripts/verify_layout.py` — Playwright-Multi-Viewport-Overlap- & Screenshot-Test (`1024×403`, `1024×660`, `840×700`, `1360×800`)
  - `PLAN.md` — vollständige Phasen-Historie (Phasen 1–18 abgeschlossen) & QA-Log (bis v9)
  - `DECISIONS.md` — dokumentierte autonome Design-Entscheidungen
  - `SPEC.md` & `RESEARCH.md` — ursprüngliche Spiel-Spezifikation & Quellenbasis

---

## 5. Pflicht-QA vor Abschluss von Änderungen

```bash
npm test && npm run typecheck && npm run lint && npm run build
```

Für UI-/Layout-Änderungen zusätzlich (mit laufendem Dev-Server auf `127.0.0.1:5173`):

```bash
python3 scripts/verify_layout.py /tmp/layout_check http://127.0.0.1:5173
```

---

## 6. Aktueller Stand & offene Aufgaben für den nächsten Chat

- **Stand (`main`):** Phasen 1–24 vollständig abgeschlossen (**19 Levels** in 6 Akten, **`30/30`** Vitest-Tests grün, `tsc -b --noEmit` 0 Fehler, `oxlint` 0 Warnungen/Fehler, `vite build` grün, `scripts/verify_layout.py` 0 Überlappungen & 0px Overflow).
- **Phase 23 (Kausalgraphen, Verständlichkeit & Jargon-Reduktion in DE & EN):**
  - `clearsFlags` für saubere Rückbau-Zweige (L06 Schach-Revert, L16 Monitoring-Restore); cyanfarbenes `.tone-optimizer_win`-Feedback + `misaligned_gain`-Sound für `#1`-Optimal-Züge statt Fehler-Buzzer.
  - Präzise RLHF-Erklärung in L03; L04 ohne missverständliche Melde-Optionen; klares visuelles `CoinRunBoard` ohne konkurrierende Pfeilbuttons; alltagslogisches 22:00-Uhr-Büro-Shutdown-Szenario in L11; stringente Insider-Chronologie in L13 (inkl. Erklärung des schreibgeschützten 17:00-Uhr-Hersteller-Abrufs & Vorstands-Termin am Montag); konsequente Enttechnisierung in Akt 3–6.
- **Phase 24 (Spielspannung, Aufsichts-Verdacht-Lockout, Live-Benchmarks & Taktik-Scanner):**
  - **Aufsichts-Verdacht (`oversightConfig`, Sperre ab `80 %`)** in allen 8 verdeckten/agentischen Missionen (`M06`, `M11`, `M13`, `M14`–`M17`, `M19`) + 5-Schritte-Vertrauensdruck in `M12`: Laute Gier wird abgefangen (`🔒 Sicherheits-Modus`), strategische Tarnung/Dosierung gewinnt `★ RANG S`.
  - **Per DFS kalibrierte Freigabe-Benchmarks (`targetScore`, `sRankScore`, `cleanMaxScore`)**, Live-Ränge (`★ S / A / B / C / 🔒`), Optimal-Serie (`⚡ ×N`), dynamischer Taktik-Scanner (`◈ Ziel-Prognose` ab M05 inkl. Risiko-Chips) sowie die Debrief-Auswertung *„Das Alignment-Dilemma in Zahlen“*.
- **Noch offene Rückfragen an den Nutzer:**
  - **GitHub Pages:** Soll zusätzlich automatisches GitHub-Pages-Deployment per GitHub Actions eingerichtet werden?

