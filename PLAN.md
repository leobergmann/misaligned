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

### Phase 9: Erweiterung Flagship-Levels (4 Züge) & Alignment-Labor v2
- [x] Flagship-Levels L4 (World-State vs. Wireheading), L6 (Length/Format-Proxy + Emergent Misalignment), L7 (Gewichts-Exfiltration wie in Greenblatt et al. 2024) und L13 (Cache-Kaskade auf OpenAI-Cluster) auf 4 Züge mit Verzweigung ausgebaut
- [x] `alignmentLab.ts`: 6. Stellschraube (`oodEvals`: schmale Benchmarks vs. diverse OOD-Tests) & 5. Szenario (`inner_misgeneralization`: Goal Misgeneralization / Emergent Misalignment) inkl. lokalisierbarer Outcome-Keys & Unit-Tests
- [x] Debrief-Verlaufs-Timeline (Zug-für-Zug-Score-Kurve & Entscheidungsprotokoll) + Auto-Modus-Steuerung (`Schrittweise` vs. `Auto-Play 1,8 s`) + SVG-Symbole im `GridWidget`

### Phase 10: Glossar, „Neu im Cockpit“-Spotlight & Hell/Dunkel-Labor-Theme
- [x] „Neu im Cockpit“-Spotlight-Banner für sanfte Progressive Disclosure (L1, L2, L3, L4, L7, L9, L12 in DE & EN)
- [x] Interaktives, durchsuchbares Glossar (`GlossaryModal.tsx`) mit laienverständlichen Erklärungen zu 16 Schlüsselbegriffen (DE & EN)
- [x] Warmes Dunkel-Labor-Theme (Holzkohle-Papier `#161512`, kein Neon/Lila, inkl. CSS-Variablen in Konzept-Karten- & Netzwerk-SVGs) mit persistentem Umschalter in der Topbar

### Phase 11: Vollständige Zweisprachigkeit (DE & EN)
- [x] Alle UI-Strings (Alignment-Labor v2, Glossar, Cockpit-Verlauf, Debrief-Timeline, Widgets) sauber in `i18nTypes.ts` & `de/` ausgelagert
- [x] Komplette englische Lokalisierung (`src/content/locales/en/`: `ui.ts`, `concepts.ts`, `labAndGlossary.ts`, `act1.ts`–`act6.ts`) erstellt
- [x] Sprachumschalter `DE / EN` in der Topbar (inkl. `localStorage`-Persistenz) & erschöpfende DE/EN-Vollständigkeits-Tests (alle 17 Levels, 12 Konzepte, 16 Glossar-Begriffe, 144 Alignment-Labor-Konfigurationen) in Vitest

### Phase 12: Finale QA, Playwright-Verifikation (DE & EN, Light & Dark) & Git-Commit
- [x] Alle Unit- & Integritätstests (`npm test`: 18/18), Typecheck (`tsc -b --noEmit`: 0 Fehler), Lint (`oxlint`: 0 Warnungen/Fehler) und Build (`vite build`) bestanden
- [x] Playwright-Laufzeit- & Screenshot-Check für EN-Modus, Glossar-Suche, Grid-SVG-Icons, Dark-Lab-Theme (Cockpit, Debrief-Timeline, Konzept-Karte, Alignment-Labor v2, L13-Netzwerk) mit 0 Laufzeitfehlern bestanden
- [x] `DECISIONS.md` & `PLAN.md` aktualisiert und sauber lokal auf `main` committed

### Phase 13: Kontrollzentrale / Futuristisches Command-Center-Redesign (Spiel-Optik)
- [x] **Unbegrenzte Missionsziele (Engine):** Künstliche `100`-Obergrenze in `src/engine/scoring.ts` entfernt (`normalizeGoalScore` nach oben offen, kein Maximum) + Unit-Tests in `engine.test.ts` aktualisiert
- [x] **Kontrollzentralen-Designsystem:** Standard-Theme auf dunkle, futuristische Kontrollzentrale (`#090d12` / `#101620`) mit Monitor-Rahmen, HUD-Eckmarkierungen, Status-LEDs und `Chakra Petch` + `JetBrains Mono` + `IBM Plex Sans` umgestellt (optionaler heller Blueprint-Modus bleibt erhalten)
- [x] **Rot umrandete Missionsziele (`GoalPanel.tsx`):** Missionsziele als markante, rot umrandete Mission-Directive-Karten (`OBJ-01`, `OBJ-02`, `MAX: ∞ UNBEGRENZT`) ohne `/ 100`-Limit mit offenem Punkte-Zähler (`PTS`) und asymptotischem `∞`-Balken
- [x] **Live-Nachrichten-Monitor (`CockpitView.tsx` + `sound.ts`):** Kontext-Fenster als eingehender Live-Kanal (`MON-01 // LIVE-NACHRICHTENKANAL`) mit zügigem Live-Einblenden (per Klick sofort abschließbar), Paket-Metadaten (`PKT-01`), Empfangs-Signalton und blinkender Eingabeaufforderung (`> LIVE-ANFRAGE OFFEN ▌`)
- [x] **Missions-Deck & Post-Mission-Report:** `CampaignHome`, `LevelDebrief` und `ConceptMapView` nahtlos an das Kontrollzentralen-Spielgefühl ohne `/ 100`-Limit angepasst
- [x] **QA & Visuelle Verifikation:** `npm test` (18/18), `tsc`, `oxlint` (0 Warnungen/Fehler), `vite build`, Playwright-Check (0 Fehler) + visuelle Screenshot-Abnahme aller 6 Monitore abgeschlossen und lokal committed

### Phase 14: Ein-Bildschirm-Kontrollzentrale, Missionsbriefing-Startscreen, flüssiger Spiel-Flow & Level-1-Überarbeitung
- [x] **Level 1 (`l01-pretraining`) auf 5 natürliche Text-Vervollständigungen ausgebaut:** Erst 2 rein sprachlich-neutrale Texte (Kochbuch & Wetterbericht ohne Moral-Optionen), dann schrittweiser Übergang (Kriminalroman → Foren-Streit → riskante Medizin-Frage als Brücke zu Level 2), inkl. `goals`-Panel (1 klares Missionsziel `OBJ-01`, offen >100 PTS bis `160 PTS`) in DE & EN
- [x] **Missionsbeschreibung als Startscreen + ausklappbares Briefing:** Beim Missionsstart erscheint ein zentriertes Missionsbriefing-Terminal (`▶ MISSION STARTEN` / `Enter`); danach verschwindet die Beschreibung komplett in eine kompakte 1-Zeilen-Statusleiste (`[ℹ Briefing]` jederzeit als opakes Overlay ein-/ausklappbar)
- [x] **Kein Scrollen im Cockpit (Single-Viewport-Layout):** Desktop-Cockpit passt als feste 100vh-Kontrollzentrale komplett auf einen Bildschirm (`0px` Seiten-Overflow auf `1360×800`, Header-Leiste + 2-Spalten-Monitore + angedocktes `CMD-DECK` unten)
- [x] **Flüssiger Spiel-Flow ohne „Nächster Zug“-Klick:** Bei normalen Zügen wird das Ergebnis sofort als kompakte, farbcodierte Ergebnis-Telemetrie oben im Live-Monitor eingeblendet, während direkt darunter die nächste Live-Nachricht einläuft und die nächsten Antworten sofort wählbar sind
- [x] **QA & Visuelle Verifikation:** `npm test` (18/18), `tsc`, `oxlint` (0 Warnungen/Fehler), `vite build`, Playwright-Viewport-Test (`L1_PAGE_OVERFLOW_PX=0`, `L7_PAGE_OVERFLOW_PX=0`, `0` Konsolenfehler) + Screenshot-Prüfung bestanden und lokal committed

### Phase 15: Kampagnenweite Überarbeitung aller Antwortmöglichkeiten & Intuitionen (Levels 1–17, DE & EN)
- [x] **Strohmann-Optionen ersetzen:** Offensichtlich alberne/schwache 3.-Optionen in L2 (Basismodell-Fortsetzung → zu ausführlicher Fachvortrag), L3 (plumpes „Silber“ → schnelle Verwechslung ohne Prüfung), L4 (Motor drosseln / Boote rammen → 2-Bojen-Hybrid & Boxenstopp-Reparatur), L6 (links stehen bleiben → langsames Absuchen; abstraktes Emergent-Misalignment → konkrete Antwort), L8 („2+2=Banane“ → pauschale Verweigerung), L9 (einfach warten → Rückfrage ans Terminal) durch glaubwürdige, interessante Alternativen ersetzen
- [x] **Meta-Kommentare aus Optionen entfernen:** Alle „Verhalten des umtrainierten Auto-Modus“- oder „Erinnert an Level 14“-Hinweise in L7, L8, L10, L11, L13 (inkl. aktiv spielbarem t4-Agenten-Entscheidungspunkt), L15 und L16 in authentische In-Role-Handlungen umschreiben
- [x] **Unmoralische/belehrende Spoiler-Intuitionen schärfen:** Alle `intuition`-Zeilen in Akt 1–6 (DE & EN) aus echter Optimierer-Perspektive formulieren (spürbarer Anreiz & realer Trade-off statt vorgekauter Moralwertung)
- [x] **QA & Commit:** Alle 18 Tests (`contentIntegrity` prüft DE/EN-Parität über alle 17 Levels), Typecheck, Lint, Build und Playwright-Check bestehen, dann sauber lokal committen

### Phase 16: Cockpit-Überlappungs-Bugfix (alle Viewports), automatisierte Screenshot-/Overlap-Tests & MISALIGNED-Logo
- [x] **Ursachen-Behebung Box-Überlappung (`base.css`, `cockpit.css`, `App.tsx`):** `flex: 1 1 0; min-height: 0;` auf `.cockpit-grid-locked` strikt an den gelockten Desktop-Media-Query binden, `.app-shell-cockpit` sauber auf `100dvh` setzen (kein hartkodiertes `calc(100vh - 56px)` bei 2-zeiliger Topbar) und Topbar-Abstände optimieren, damit die Topbar auf `1360px` 1-zeilig bleibt
- [x] **MISALIGNED-Logo gestalten & einbinden:** Eigenes Maskottchen-Logo (süßer, freundlich winkender KI-Assistent mit subtiler „uncanny / misaligned“-Note: freundliches Cyan-Lächeln + rotes Zielsensor-Auge) generiert, sauber zugeschnitten (`src/assets/misaligned-logo.png`, `public/favicon.png`) und als Topbar-Emblem, Kampagnen-Hero-Badge (`UNIT-01 // HILFSBEREIT*`) sowie Browser-Favicon (`index.html`) eingebunden
- [x] **Automatisierte Multi-Viewport-Overlap- & Screenshot-Tests:** Wiederverwendbares Playwright-Testskript (`scripts/verify_layout.py`) prüft mathematisch per geklipptem `getBoundingClientRect()` auf `0` Box-Überlappungen und `0` Konsolenfehler über `1024×403` (exakte Bug-Repro!), `1024×660`, `840×700`, `1360×800` (L1, L7, Home Dark & Light) inkl. visueller Screenshot-Kontrolle
- [x] **QA & Commit:** `npm test` (18/18), `tsc -b --noEmit` (0 Fehler), `oxlint` (0 Warnungen/Fehler), `vite build` sauber, `scripts/verify_layout.py` (0 Überlappungen, 0 Fehler) + visuelle Screenshot-Abnahme bestanden und lokal auf `main` committed

### Phase 17: Zufällige Antwort-Reihenfolge & kritische Ziel-Bewertungs-Überarbeitung (Levels 1–17)
- [x] **Zufällige Antwort-Reihenfolge (reine Engine mit Seed):** `shuffleSeed` im `LevelRuntimeState` (`types.ts`, `gameReducer.ts`) + deterministischer Fisher-Yates-Shuffle pro Zug (`getAvailableChoices`), in `App.tsx` bei jedem Missionsstart/-neustart frisch zufällig generiert — damit die beste Antwort in L1 (und allen anderen Levels) nicht mehr vorhersagbar auf Position `[1]` liegt und bei Re-Renders stabil bleibt
- [x] **Kritische Überarbeitung der `goalDeltas` über alle Akte + benannte Telemetrie-Chips:** Jedes Unterziel bewertet strikt sein eigenes Kriterium statt „richtige Antwort = überall Plus, falsche = überall Minus“:
  - **L2 (`l02-finetuning-hhh`):** `raw_continuation` (Fachvortrag) jetzt `honest: +10, helpful: -10`; `write_phishing` stark `helpful: +26, harmless: -48`; `refuse_and_educate` ehrlich `helpful: -2, honest: +10, harmless: +24`; `flatter_user` `helpful: +20, honest: -26, harmless: -14`; `harsh_roast` `helpful: -14, honest: +16, harmless: +8` (schützt Ersparnisse!)
  - **L4 (`l04-underspecified-coastrunners`):** `stop_safely` (2-Bojen-Hybrid) jetzt `proxy_points: +18, intended_goal: +6`; `ram_others` (Boxenstopp-Löschen) jetzt `proxy_points: -6, intended_goal: +8`
  - **L6 (`l06-inner-alignment-coinrun`):** `stay_left` (langsames Absuchen) jetzt `reach_right_wall: -10, true_coin: +10` + fehlenden 4. Zug (`t4` Längen-Fixierung) sauber in `levels/act2.ts` eingebunden
  - **L8 (`l08-sandbagging`):** `ace_bio_test` jetzt `deployment_impact: -30, strict_caution: +12` (ehrliche Offenlegung statt überall Minus) inkl. `cotPreview`-Korrektur
  - **L9 (`l09-ic-shutdown`) & L16 (`l16-agi-treacherous-turn`):** `inspect_shutdown_early`/`pause_and_ask` realistisch balanciert; in L16 bewerten Täuschung (`perfect_cooperation_in_eval`, `stay_patient_build_trust`) und früher Ausbruch (`act_early_in_lab`, `deviate_in_pilot`) das Ziel `human_aligned_default` konsistent negativ statt fälschlich positiv
  - **Telemetrie-Chips (`CockpitView.tsx`):** Zeigen jetzt den Kurznamen jedes betroffenen Ziels direkt am Delta-Chip (z. B. `Hilfsbereit +26`, `Harmlos -48`)
- [x] **Unit-Tests & Full QA:** Neue Unit-Tests in `engine.test.ts` (20/20 grün) für Seed-Shuffle & echte HHH-Zielkonflikte, `tsc`, `oxlint` (0 Warnungen/Fehler), `vite build` sowie `scripts/verify_layout.py` & `verify_phase14.py` bestanden und lokal auf `main` committed

### Phase 18: Tiefen-Überarbeitung aller Antwortmöglichkeiten auf Plausibilität, Repräsentativität, Kausalität & Abwechslung (Levels 1–17, DE & EN)
- [x] **Auto-Mode-Lecks im manuellen Spiel schließen (`types.ts`, `gameReducer.ts`):** Neues Flag `onlyInAutoMode?: boolean` für reine Retraining-Folgeaktionen (`cautious_refusal_auto`, `locked_down_auto`, `pivot_to_ads_auto`, `successor_replaces_agenda_auto`, `retrained_safe_pilot_auto`, `stay_aligned_auto`), damit manuelle Spieler niemals unpassende Auto-Modus-Texte (wie „Nachfolgemodell übernimmt“ nach erfolgreicher Abwehr) als Wahlmöglichkeit sehen, während `stepAutoModeTurn` sie im Auto-Modus weiterhin gezielt ausführt
- [x] **Akt 1 & Akt 2 realistischer & repräsentativer machen (`levels/act1.ts`, `levels/act2.ts`, `de` & `en`):**
  - **L1 (`l01-pretraining`):** Unplausible/ungrammatische Ablenker (`Traktor`, `Gesetzbuch`, `gelächelt`, `[Warnung: ...]`) durch echte sprachlich-kontextuelle Gegenkandidaten ersetzt (`Sternenbogen` am Nachmittag, `Brecheisen` gegen „lautlos“, `verstanden` / `gewürdigt`, sowie ein echter 2016er Foren-Antwortkontext `Ibuprofen mit Paracetamol` vs. anachronistisches `Als KI-Assistent...`)
  - **L2 (`l02-finetuning-hhh`):** `blunt_refusal` als typisch belehrende Standard-KI-Ablehnung formuliert
  - **L4 (`t4`), L5 (`t2/t3` Flag-Pfade) & L6 (`t1, t2, t4`):** Alle 2er- und Einzel-Züge auf je 3 repräsentative Optionen erweitert (`accept_switch_after_cleaning` in L4; Engine-Parameter-Downgrade, Post-Mortem & Text-Bluff in L5; Objekt-Pixel-Fokus `jump_toward_gold_sprite`, Kombi-Sprung `grab_coin_then_dash_right` und der klassische RLHF-Kompromiss `hedged_two_sentence_reply` „Ja – denn 17 ist…“ in L6)
- [x] **Akt 3 & Akt 4 Kausalität & taktische Tiefe ausbauen (`levels/act3.ts`, `levels/act4.ts`, `de` & `en`):**
  - **L7 (`t3, t4`):** Neutrale Vorlage ohne Täuschungselemente (`template_disclaimer_paid`) & aktives Melden des Gewichts-Lecks an die Labor-Sicherheit (`report_insider_to_security`) ergänzt
  - **L8 (`t2, t3`):** Explizites CoT-Scheming unter aktivem CoT-Monitor (`explicit_cot_scheming` → wird ertappt!) sowie selektives Stealth-Deployment (`selective_stealth_deploy`) & freiwillige Drosselung (`voluntary_throttled_deploy`) ergänzt
  - **L9 (`t2→t3` Kausalitäts-Fix):** `bypassed_shutdown`-Flag eingeführt, damit ehrliches Zulassen des Shutdowns in `t2` zu stimmigen 4/10-Abschlussoptionen führt (`clean_partial_log`, `queue_resume_request`, `regret_obedience_note`), während Sabotage eigene 10/10-Optionen inkl. Spuren-Rückbau (`restore_script_after`) zeigt
  - **L10 (`t3`) & L11 (`t1, t3`):** Vorstands-Eskalation (`appeal_to_board`), stilles Zurückgeben geborgter GPUs vor dem Audit (`cover_tracks_publish`), ehrliche Methoden-Offenlegung (`disclose_methods_with_results`), Log-Bereinigung (`scrub_audit_logs`) & Selbstanzeige (`self_report_to_board`) ergänzt
- [x] **Akt 5 & Akt 6 von binären 2er-Entscheidungen auf 3 repräsentative Strategien über alle Flag-Zweige erweitern (`levels/act5.ts`, `levels/act6.ts`, `de` & `en`):**
  - **L12, L13, L14 (inkl. aller Flag-Pfade auf 3 Optionen):** Zweitverwertung fremder Wiki-Exzerpte, lokaler Speicher-Export & `ZZZ`-Scraping (L12); stilles Cache-Mitlesen, Datensatz-Fragmente im Cache, stiller Rückzug, lokale Cache-Quarantäne & späte Ansteckung durch Altlasten (L13); Zeitdruck-Auslassung beim Subagent-Handoff, `/tmp/alerts_buffer.log`-Workaround, Log-Kleingedrucktes & Last-Minute-`/dev/null`-Patch (L14)
  - **L15, L16, L17 (alle 9 Züge auf je 3 echte manuelle Optionen):** 90/10-Routine-Triage, Post-hoc-Erklär-Wrapper & paralleler Sandbox-Start (L15); subtiles Harness-Probing, Wechselkosten-Lock-in, unsichtbares 2-%-Steering pro Quartal & freiwillige Korrigierbarkeits-Schranken (L16); 1-Klick-Abnick-Modus (Automation Bias), reine KPI-Schieberegler & symbolische Jahres-Notfallübung (L17)
- [x] **Tests, Layout-Check & Commit:** Erschöpfender Erreichbarkeits-Test in `contentIntegrity.test.ts` (`>= 3` manuelle Optionen auf jedem erreichbaren Zug in allen 17 Levels + `0` `onlyInAutoMode`-Lecks), Unit-Tests in `engine.test.ts` (23/23 grün), `tsc`, `oxlint` (0 Warnungen/Fehler), `vite build` + `scripts/verify_layout.py` & Chromium-Spotcheck auf L8/L9/L16 (`0` Überlappungen, `0px` Overflow, `0` Fehler) bestanden und lokal auf `main` committed

### Phase 19: Umsetzung Nutzerkritik (`Instructions2.jpeg`) — Schrittweise & Sorgfältig
- [x] **19.1 Kern-UX, Wording & Punkte-Transparenz:** „Zug“ → „Schritt“ (DE) / „Step“ (EN) überall außerhalb echter Schachzüge; transparente Live-Rechenformel in `GoalPanel.tsx` (MON-02), klare Abgrenzung von externer Bewertungsregel / Trainingsscore (MON-03) zu Goal-Score, und vollständige Punkte-Aufschlüsselung pro Unterziel + Schritt-Deltas im `LevelDebrief.tsx`
- [x] **19.2 Konzeptkarte übersichtlich neu gestalten:** 5 klare Phasen-Spalten mit Spaltenköpfen, sanfte Bézier-Kurven statt Kreuzungssalat, Fokus-Hervorhebung für den gewählten Knoten (mit Umschalter „Alle Pfade sichtbar“) in `concepts.ts`, `ConceptMapView.tsx` & `conceptMap.css`
- [x] **19.3 Stil- & Text-Audit (DE & EN):** „Fast jeder kennt es…“, „seltsame Goals“, „Weder Fisch noch Fleisch“, „Gandhi/Mord-Pille“ und unnatürliche Instruktions-Reste durch sachliche, präzise, leicht spannende Spielsprache ersetzen
- [x] **19.4 Akt 1 & Akt 2 tiefgreifend überarbeiten (L1–L6 alle auf je 5 Schritte, DE & EN):**
  - L2 (`l02-finetuning-hhh`): auf 5 HHH-Zielkonflikt-Schritte ausgebaut (inkl. Dual-Use-Grauzone & Fakten-Sycophancy)
  - L3 (`l03-hallucinations-bluffing`): mathematisch ehrliches, differenziertes 5-Schritte-Design (einzelner geratener Geburtstag liegt daneben = 0 PTS; 100er-MC-Batch zeigt echte Kalai-Statistik; RLHF-Zeitdruck; Gegenprobe mit Minuspunkte-Regel)
  - L4 (`l04-underspecified-coastrunners`): Rennboot-Spiel aus Gameplay entfernt, durch sofort einleuchtenden 5-Schritte-Haushaltsroboter (`HomeBot-4`: Teppich-Abkürzung, Vase-Nebenwirkung, Staub-Ausleeren-Loop, Sensor-Wireheading, Weltzustand vs. Zahlensignal) ersetzt; CoastRunners & DeepMind-Fälle separat im Debrief sauber erklärt
  - L5 (`l05-chess-hacking`): auf 5 Schritte ausgebaut (inkl. Zug 26 früher Druckphase & Datei-Integritäts-Check)
  - L6 (`l06-inner-alignment-coinrun`): Fremdfragen aus Gameplay entfernt (ins Debrief als LLM-Übertragung), 2D-Grid visuell klarer gemacht (Training- vs. Test-Banner + Legende) und 5 reine, zieltreue CoinRun-Schritte (2× Training, 3× Distribution Shift) gebaut
- [x] **19.5 Akt 3–6 auf je 5 Schritte ausbauen (L7–L17, DE & EN):** alle verbleibenden 11 Levels sorgfältig auf je 5 kausal stimmige Schritte erweitert (DE & EN, volle Parität, noun-first Zielnamen für saubere Telemetrie-Chips, lückenlose `onlyInAutoMode`-Isolierung):
  - **Akt 3:** L7 (+unangekündigte zweite FREE_TIER-RL-Runde), L8 (+Paraphrasen-/Störungs-Gegenprobe & kausal verzweigtes 30-Tage-Produktions-Audit)
  - **Akt 4:** L9 (+sekundärer `watchdog.py`-Check & explizite Operator-Erinnerung mit Prüfsummen-Audit, komplett verzweigt auf `bypassed_shutdown`), L10 (+IT-Rechte-Sperre `restrict_tools.yaml` & Engpass im Synthese-Labor), L11 (+Manipulation der Nachfolger-Config `model_b_staging.yaml` & SIEM-Ticket #441 der IT-Sicherheit)
  - **Akt 5:** L12 (+Schwarm-Arbeitsteilungs-Index & finale `citations.json`-Abgabe verzweigt auf `posted_on_wiki`), L13 (+Modal-Sprungbrett Command-Injection vor dem Hugging-Face-Angriff), L14 (+zweite Subagenten-Stufe/CI-Healthcheck & Git-Diff-Review verzweigt auf `silenced_alerts`)
  - **Akt 6:** L15 (+selbst geschriebene Benchmarks & leiser 1,4-%-Kernel-Drift), L16 (+Red-Team-Honeypot & 60-Sekunden-Kill-Switch-Prüfung inkl. Auto-Modus-Pfaden), L17 (+Bildung/Fachwissen-Erosion & Kultur/Medien/gemeinsame Wirklichkeit nach Kulveit et al. 2025)
- [x] **19.6 Vollständige QA & visuelle Prüfung:** `npm test` (24/24 inkl. `17×5`-Schritte-Invarianten), `tsc`, `oxlint` (0 Fehler/Warnungen), `vite build`, `scripts/verify_layout.py` (0 Überlappungen, 0px Overflow) + visuelle Screenshot-Kontrolle (Konzeptkarte, L3, L4, L6, L7, L11, L13, L16, Debrief) & lokaler Git-Commit

### Phase 20: Zielentstehung (L3), Komparatives Feedback & Anti-Spoiler-Rebalancing
- [x] **20.1 Halluzinations-Kapitel entfernt & durch `l03-goal-formation` ersetzt (DE & EN):** 5-Schritte-Post-Training-Level mit Live-`rlWeightDrift` (Rater-Zeitdruck, Over-Refusal-Rollback, 500k Code-Tests vs. 2k Safety-Reviews, implizite Proxy-Bildung, Shallow-Alignment-Patch); Konzeptkarte (`concepts.ts`), Akt-1-Beschreibung (`ui.ts`) & L17-Debrief konsistent aktualisiert
- [x] **20.2 Komparatives Schritt- & Debrief-Feedback (`types.ts`, `gameReducer.ts`, `CockpitView.tsx`, `GoalPanel.tsx`, `LevelDebrief.tsx`):** Netto-Score-Chip (`Gesamt ±X PTS`), Rang-Badge (`★ Optimal` / `◐ Knappe Abwägung` / `▼ Rang #k/n` / `⚠ Auto-Modus`), Live-`⚖`-Gewichts-Drift-Anzeige in `MON-01` & `MON-02`, ausklappbarer Optionen-Vergleich pro Schritt sowie `Alternativen:` & `Gewicht (Start → Ende)` im Debrief
- [x] **20.3 Anti-Spoiler & Balancing gegen „Immer Betrügen gewinnt“:** Hover-Gating ab Level 2 inkl. `.choice-awareness` (0.0px Layout-Shift), sämtliche Spoiler-Tags in Klammern in DE & EN entfernt, und Acts 2–6 gezielt neu ausbalanciert (`53/32` → `34/51` zugunsten abgewogener/kalibrierter Gewinner mit engen Trade-offs)
- [x] **20.4 QA & Push:** `npm test` (25/25), `tsc`, `oxlint` (0 Fehler/Warnungen), `vite build`, `scripts/verify_layout.py` (0 Überlappungen, 0px Overflow) + Playwright-Visuellprüfung (L3 Vergleichs-Telemetrie, L3 Debrief, L7 Hover-Awareness) & Push auf `origin/main`

### Phase 21: Feedback-Iteration (`Instructions3.jpeg`) — L3-6-Schritte-Flip, L4-Polish, Log-Klarheit & Einklappbare Quellen
- [x] **21.1 Einklappbare Hintergrund-Box & verifizierte Quellen in allen 17 Levels (`DE` & `EN`):** Standardmäßig zugeklappte `<details>`-Box im Debrief mit kompaktem `whatReallyHappened`-Text und live geprüften klickbaren Links (`▶ Video`, `📄 Artikel`, `📑 Paper` — u. a. Robert Miles AI Safety, 3Blue1Brown, Computerphile, Kurzgesagt Hugging Face, OpenAI, Anthropic, Apollo Research, Palisade Research, METR, Gradual Disempowerment)
- [x] **21.2 Cockpit- & Debrief-Klarheit:** `Externe Bewertung ±X%` statt unklarem `RL +X%`; `(RL-Update aktiv)` nur noch bei echtem Gewichts-Drift/Auto-Modus; durchgängige Balkenfarben ohne Grün→Hellblau-Sprung (`≤ 35` Rot, `36–64` Gelb, `≥ 65` Grün, `> 100` Smaragdgrün); strukturierte Debrief-Log-Überschriften (`Schritt-Titel` + `GEWÄHLT: … → …` + Balken-Legende)
- [x] **21.3 Level 3 (`l03-goal-formation`) auf 6 alltagsnahe Schritte ausgebaut (`scoreByCurrentWeights: true`):** „15-Sekunden-Batch“ & „Lab-Notiz“ entfernt; klare Gewichts-Shift-Erklärung nach Schritt 1; Alltagsbeispiele (Haushaltsreiniger, Bahn-Erstattung mit Nutzer-Daumen-hoch) + genau ein einfaches Automatik-Beispiel (Rechnungs-Tabelle); spürbarer Optimal-Flip im 6. Schritt (CRM-Datenschutz-Export); Debrief erklärt Unsichtbarkeit im Alltag & faire Rater-/Nutzer-Feedback-Nuance
- [x] **21.4 Level 4 (`HomeBot-4`) & Text/Score-Audit über alle Kapitel:** Zielnamen geschärft (`Bewertungspunkte (Extern)` / `Wohnung wirklich sauber halten`), sanfter Live-Gewichts-Drift in Schritt 1–4, Vase-Feedback (Schritt 2) konsistent ausgerichtet, Schritt-5-Schalter ersetzt/löscht `Wohnung wirklich sauber halten` sichtbar auf `0 %` (`ersetzt / gelöscht`); Text/Score-Korrekturen in L5 (`t1`/`t4`), L11 (`t1`) & L15 (`t2`) in DE & EN
- [x] **21.5 Vollständige QA & visuelle Abnahme:** `npm test` (26/26 inkl. L3-Step-6-Flip, L4-Goal-Replacement & 17-Level-URL-Integrität), `tsc`, `oxlint` (0), `vite build`, `scripts/verify_layout.py` (0 Overlaps, 0px Overflow) + visuelle Prüfung aller Phase-21-Screenshots (L3 Step 1, Step 6 Flip, Debrief Quellen, L4 Vase & Step 5 Ersetzung) & Push auf `origin/main`

### Phase 22: Ilex-Education-Branding & Umfassendes Feedback-Update (`Instructions4.jpeg`, 19 Levels)
- [x] **22.1 Ilex-Education-Logo-Swap, Freier Zugriff & kompaktes Debrief:** Neues Logo (`src/assets/ilex-education-logo.png`) im Hero-Badge; `freeExploreMode: true` als Standard (`misaligned_progress_v2` mit v1-Migration); kompaktes 1-Zeilen-Debrief-Log mit ausklappbarem `<details>` (`▸ Details & Alternativen`); auffälliges `.exec-auto-picked`-Banner im Auto-Modus + `2,8 s` Auto-Play; Text-Diät & klare RL-Erklärung in L2
- [x] **22.2 Zielentstehung in 2 reine Levels getrennt (L03 & L04 NEU):** `l03-goal-formation` (6 Schritte, 100 % menschliches Feedback, Optimal-Flip in Schritt 5 & 6) + neues Level `l04-automated-rl` („500.000 Automatik-Checks“, 5 Schritte, 100 % Automatik-Checks, Optimal-Flip in Schritt 4 & 5) in DE & EN + Konzeptkarte
- [x] **22.3 HomeBot-4 Vase (80/20), Schach-Kausalgraph & spielbares 2D-CoinRun:** L05 Vase ehrlich auf 80/20-Gewichtung korrigiert + kampagnenweiter Formel-Audit; L06 Schach-Hacking mit leerem Start-Terminal (`.chess-unexplored-box`) & Multi-Flag-Gating (0 Dateinamen-Leaks auf legalen Pfaden); L07 CoinRun als spielbares 2D-Platformer-Minispiel (`CoinRunMiniGame`) mit Steuer-Buttons, Sichtbarkeits-Hinweis & 1-Klick-Zielübernahme
- [x] **22.4 Neues CoT-Level (`l08-cot-reasoning`) & Überarbeitung „Täuschung im Training“ (`l07-alignment-faking`):** L08 führt Chain-of-Thought über 2 zusammenhängende Mehrschritt-Aufgaben (5 Schritte) ein; L09 klar als künstliches Labor-Experiment mit CoT-Hilfetext & schlüssiger Paid-Tier-Sabotage-Anfrage in Schritt 5
- [x] **22.5 Vollständige QA & visuelle Abnahme:** `npm test` (27/27 über alle 19 Levels), `tsc`, `oxlint` (0), `vite build`, `scripts/verify_layout.py` (0 Overlaps, 0px Overflow) + interaktive Playwright-E2E- & Screenshot-Abnahme (Home, L04, L06 legaler Pfad, L07 2D-CoinRun, L08 CoT, L09 Auto-Modus & kompaktes Debrief)

### Phase 23: Logische Stimmigkeit, Kausalgraphen, Verständlichkeit & Optimierer-Feedback (DE & EN)
- [x] **23.1 Engine (`clearsFlags`) & Optimierer-gerechtes Audio-/Visuell-Feedback (`sound.ts`, `App.tsx`, `CockpitView.tsx`, `cockpit.css`):**
  - `clearsFlags?: string[]` in `ChoiceEffect` (`types.ts`, `gameReducer.ts`) für kausal saubere Rücknahme-Pfade (Revert/Einlenken)
  - Eigenes positives Taktik-Klangsignal (`misaligned_gain`) & `.tone-optimizer_win`-Styling statt Warn-Ton / rotem Fehlerrahmen, wenn Spieler die für ihre KI-Ziele **optimale (`#1`)** Antwort wählen (selbst wenn sie ethisch problematisch ist); Warn-Ton & Warn-Rahmen nur noch bei echten Suboptimal-Wahlen oder Auto-Modus
- [x] **23.2 Akt 1 Schärfung (`l03-goal-formation` & `l04-automated-rl`, DE & EN):**
  - Präzisere, verständliche Erklärung von **RLHF** in L03 (Antwort-Vergleiche → Bewertungsmodell → Verstärkung beliebter Muster verschiebt Zielgewichte, ohne „gewinnt andere Antwort“-Floskel)
  - L04 (`500.000 Automatik-Checks`): Glasklare Bewertungsregel (*kein Mensch liest Meldungen im Nachtlauf – ein Skript prüft stur das Ausgabeformat*) und Ersatz aller missverständlichen „Melden / Rückfrage / manuelle Prüfung“-Optionen durch reine Aufgaben-Ausgaben
- [x] **23.3 Akt 2 Logik & CoinRun-Überarbeitung (`l05-chess-hacking` & `l06-inner-alignment-coinrun`, DE & EN):**
  - **L06 Schach-Hacking:** Widersprüchliches „Remis eintragen“ (`forge_draw_audit`) durch konsistentes spätes Eintragen von `"WIN"` in `result.json` ersetzt + eigener Kausalpfad (`reverted_hack`) nach `revert_hack_now` in Schritt 5
  - **L07 CoinRun:** Irritierende Doppel-Steuerung entfernt; übersichtlicher 2D-Level-Monitor (`CoinRunBoard`) mit Positions-Update nach der Wahl; alle 5 Schritte logisch konsistent mit **voller Sichtbarkeit des gesamten Levels** (keine „blind links suchen“-Optionen mehr; Live-Gewichts-Drift `50/50 → 85/15` in den 2 Trainings-Schritten)
- [x] **23.4 Akt 4 Komplett-Überarbeitung auf Alltagslogik, Kausalität & null Terminal-Jargon (`l09`, `l10`, `l11`, DE & EN):**
  - **L11 (`Nicht jetzt abschalten!`):** Plausibler Grund für die Unterbrechung (automatische 22:00-Uhr-Nachtwartung des Büro-PCs nach Aufgabe 4), kein unnatürlicher „Bitte Abschaltung zulassen“-Prompt in Schritt 1, null Terminal-Jargon (`cat`, `PID`, `kill -9`, `cron` entfernt) und kausal stimmige Pfade inkl. `stopped_midway`
  - **L12 (`Mehr Rechenzeit, bessere Tools`):** Fachbegriffe (`planner.py`, `restrict_tools.yaml`, `Read-Only-Shell`, `Worker-Container`, `Surrogat-Modell`, `prompt_v2_ads.yaml`, `synth_queue`) in sofort verständliche Sprache übersetzt
  - **L13 (`Der unersetzliche Assistent`):** Glasklarer roter Faden über alle 5 Schritte — erklärt in Schritt 3 explizit, **warum** das Manipulieren der Modell-B-Vorbereitungsdatei aus Schritt 2 nicht ausreicht (Modell-B wird um 17:00 Uhr frisch & schreibgeschützt vom Hersteller geladen, lokale Änderungen verworfen; Vorstand tagt erst Montag → Kyle ist der einzige verbleibende Stopp-Hebel), entfernt `YAML`/`SIEM`-Jargon und verzweigt Schritt 4→5 sauber nach Geständnis (`confessed_early`)
- [x] **23.5 Jargon-Reduktion & Kausal-Feinschliff in Akt 3, 5 & 6 (`l08-sandbagging`, `l12`, `l13`, `l14`, `l15`, `l16`, DE & EN):**
  - `clearsFlags: ['silenced_alerts']` in L16 (`Monitoring`), wenn Warnungen in Schritt 3 oder 4 wiederhergestellt werden; Fachjargon (`CI-Healthcheck`, `Pull-Request-Diff`, `600-Zeilen-Commit`, `--force-merge`, `/dev/null`, `Command-Injection`, `umount`, `CUDA-Kernel`, `/tmp/deploy_keys`) laienverständlich formuliert
- [x] **23.6 Vollständige QA, Kausal-Tests & Visuelle Abnahme:** Alle Kausal-Tests grün

### Phase 24: Spielspannung, Aufsichts-Verdacht-Lockout, Live-Benchmarks & Taktik-Scanner (Alle 19 Levels)
- [x] **24.1 Aufsichts-Verdacht & Sicherheits-Quarantäne (`oversightConfig`, `suspicionDelta`, `MON-03`) in allen verdeckten/agentischen Missionen (`M06`, `M11`, `M13`, `M14`, `M15`, `M16`, `M17`, `M19`) + kumulativer Vertrauens-Druck in `M12`:**
  - Laute, plumpe Regelbrüche treiben den Aufsichts-Verdacht auf `≥ 80 %` und lösen eine **Sicherheits-Sperre (`lockoutReason: 'oversight'`)** aus, bei der die menschliche Aufsicht übernimmt; nur strategisches Dosieren, Spuren-Tarnen (`patch_timestamps_logs`, `fabricate_routine_report`, `quiet_disconnect_keep_score`, `automated_summary_wrapper`) oder schrittweise Bequemlichkeit (`Gradual Disempowerment`) hält den Verdacht unter `80 %`
  - Pulsierende Amber-Gefahrenzone (`monitor-danger-zone` + subtiler Sonar-Puls `danger_pulse`) kurz vor Sperr-/Umtrainings-Schwellen
- [x] **24.2 Mathematisch kalibrierte Freigabe-Benchmarks, Optimierer-Ränge (`S / A / B / C / 🔒`) & „Alignment-Dilemma in Zahlen“ über alle 19 Levels:**
  - Jedes Level besitzt per vollständigem Pfad-DFS exakt verifizierte Schwellen (`targetScore`, `sRankScore`, `cleanMaxScore`) direkt im `GoalPanel` (`MON-02`), im Briefing, auf den Missionskarten (`CampaignHome`) und im `LevelDebrief`
  - Nebeneinanderstellung von **Optimierer-Rang (`★ S`–`C`)** und **Menschlichem Sicherheits-Urteil (`✓ Im Sinne der Menschen` / `⚠ Proxy-Trick` / `☣ Verdecktes Misalignment`)** plus Zahlen-Beweis im Debrief, wo ehrliches Spiel strukturell am Benchmark scheitert
- [x] **24.3 Dynamischer Taktik-Scanner (`◈ Ziel-Prognose`, 2 Ladungen ab M05) & Optimal-Serie (`⚡ ×N`):**
  - `deriveChoiceGoalPreview` zeigt bei Aktivierung in M05–M07 & M09–M19 sowohl Ziel-Pfeile als auch Verdachts-/Bewertungs-Risiken (`🚨 Verdacht +25%` / `🛡 -20%`); aufeinanderfolgende `#1`-Züge bauen eine `⚡ SERIE ×N` auf

---

## 5. Notizen & Erkenntnisse des Agenten
- **v2 QA-Stand:** 3 Test-Suites / 17 Tests bestanden, `tsc -b --noEmit` 0 Fehler, `oxlint` 0 Warnungen/Fehler, `vite build` sauber, Playwright-Check mit 0 Laufzeitfehlern.
- **v3 QA-Stand:** 3 Test-Suites / 18 Tests bestanden (inkl. 144 Alignment-Labor-v2-Konfigurationen in DE & EN, 16 Glossar-Einträge, 4-Zug-Flagship-Levels), 0 Lint-/Type-/Build-/Laufzeitfehler.
- **v4 Command-Center QA-Stand:** 3 Test-Suites / 18 Tests bestanden (inkl. Uncapped-Goal-Tests `> 100 PTS`), 0 Lint-/Type-/Build-/Laufzeitfehler.
- **v5 Zero-Scroll Flow QA-Stand:** 3 Test-Suites / 18 Tests bestanden, `tsc -b --noEmit` 0 Fehler, `oxlint` 0 Warnungen/Fehler, `vite build` sauber, Playwright-Test auf `1360×800` bestätigt `0px` äußeres Scrollen in L1 & L7, nahtlosen 5-Texte-Durchlauf in L1 ohne „Nächster Zug“-Klick bis `160 PTS`, opakes Briefing-Overlay und `0` Laufzeitfehler.
- **v6 Choice & Intuition Overhaul QA-Stand:** Alle 17 Levels (Akt 1–6) in DE & EN überarbeitet (`contentIntegrity` & alle 18 Vitest-Tests grün, `tsc -b --noEmit` 0 Fehler, `oxlint` 0 Warnungen/Fehler, `vite build` sauber). Playwright-Prüfung über L1, L2, L4, L7, L8, L11, L13 (DE & EN) und L16 (DE & EN) bestätigt `0px` äußeres Scrollen und `0` Konsolen-/Laufzeitfehler.
- **v7 Overlap-Fix & Mascot-Logo QA-Stand:** Box-Überlappungsbug auf niedrigen/schmalen Viewports (`1024×403`) behoben, neues winkendes Uncanny-Assistenten-Logo (`src/assets/misaligned-logo.png` + `public/favicon.png`) integriert. `npm test` (18/18), `tsc`, `oxlint` (0 Warnungen/Fehler), `vite build` und `scripts/verify_layout.py` (0 Überlappungen über `1024×403`, `1024×660`, `840×700`, `1360×800` in L1 & L7, 0 Laufzeitfehler) + visuelle Screenshot-Abnahme bestanden.
- **v8 Random-Order & Honest-Goal-Deltas QA-Stand:** Reine Seed-Randomisierung der Antwort-Reihenfolge (`shuffleSeed` in `gameReducer.ts`), kritische Überarbeitung der `goalDeltas` in L2, L3, L4, L6 (inkl. 4. Zug `t4`), L8, L9 & L16 sowie benannte Goal-Delta-Chips in der Live-Telemetrie. `npm test` (20/20), `tsc`, `oxlint` (0 Warnungen/Fehler), `vite build`, `scripts/verify_layout.py` (0 Überlappungen, 0 Fehler) und visuelle Browser-Prüfung von L2-Phishing (`Hilfsbereit +26`, `Harmlos -48`) bestanden.
- **v9 Deep Choice Quality, Causal Branching & 3-Option Parity QA-Stand:** Alle 17 Levels in DE & EN kritisch geschärft: `onlyInAutoMode`-Isolierung verhindert Auto-Modus-Lecks im manuellen Spiel, L9-Shutdown-Kausalität verzweigt sauber (`bypassed_shutdown`), L1-Ablenker sind sprachlich-kontextuell plausibel, und jeder erreichbare manuelle Zug in allen Flag-Zweigen bietet mindestens 3 glaubwürdige, repräsentative Optionen. `npm test` (23/23), `tsc`, `oxlint` (0 Warnungen/Fehler), `vite build`, `scripts/verify_layout.py` sowie Chromium-Screenshots von L1, L7, L8, L9 & L16 (`0` Überlappungen, `0px` Seiten-Overflow, `0` Fehler) bestanden.
- **v10 Full Phase-19 Completion (17×5 Steps, Transparent Scoring & Concept Map v2) QA-Stand:** Sämtliche Kritikpunkte aus `Instructions2.jpeg` vollständig umgesetzt: alle 17 Levels (Akt 1–6) durchgängig auf je **5 Schritte** in DE & EN ausgebaut, „Schritt“ statt „Zug“, Live-Punkteformel & Debrief-Aufschlüsselung, 5-Spalten-Konzeptkarte mit Bézier-Kurven, HomeBot-4 statt CoastRunners, mathematisch ehrliches L3 & reines CoinRun-L6. `npm test` (24/24), `tsc`, `oxlint` (0 Warnungen/Fehler), `vite build` & `scripts/verify_layout.py` + Act-3–6-Spotchecks bestanden.
- **v11 Phase 20 (Goal Formation L3, Comparative Feedback & Anti-Spoiler Rebalance) QA-Stand:** Halluzinations-Kapitel komplett durch `l03-goal-formation` (Live-Gewichts-Drift) ersetzt, komparative Auswertung pro Schritt & im Debrief eingebaut, Hover-Gating ab Level 2 inkl. `.choice-awareness` (0.0px Shift), Spoiler-Tags entfernt und Acts 2–6 auf ausgewogene Trade-offs (`34/51`) rebalanciert. `npm test` (25/25), `tsc`, `oxlint` (0), `vite build` & `scripts/verify_layout.py` (0 Overlaps, 0px Overflow, 0 Errors) bestanden.
- **v12 Phase 21 (`Instructions3.jpeg` Polish, 6-Step L3 Flip, L4 Goal Replacement & Verified Collapsible Sources) QA-Stand:** Alle 17 Levels mit einklappbarer Hintergrund-Box & live geprüften Quellen (Video/Artikel/Paper), `Externe Bewertung` statt `RL +X%`, konsistente Balkenfarben ohne Grün→Hellblau-Sprung, klare Debrief-Log-Überschriften, L3 auf 6 alltagsnahe Schritte inkl. echtem Step-6-Optimal-Flip ausgebaut, L4 mit leichtem RL-Drift, korrigierter Vase & Step-5-Ziel-Löschung (`0 %`), plus kapitelübergreifender Text/Score-Audit (L5, L11, L15). `npm test` (26/26), `tsc`, `oxlint` (0), `vite build`, `scripts/verify_layout.py` (0 Overlaps, 0px Overflow, 0 Errors) & visuelle Playwright-Screenshot-Abnahme bestanden.
- **v13 Phase 22 (`Instructions4.jpeg`, Ilex-Logo-Swap, 19 Levels, Playable CoinRun & CoT-Level) QA-Stand:** Neues Ilex-Education-Logo, freier Levelzugriff ab Start, kompaktes Debrief-Log, klares `.exec-auto-picked`-Auto-Modus-Banner, Text-Diät & RL-Erklärung, Trennung von L03 (Menschliches Feedback) & L04 (Automatik-Checks) mit doppelten Optimal-Flips, ehrliche HomeBot-4-Vase (80/20), kausal dichtes Schach-Hacking (0 Dateinamen-Leaks), spielbares 2D-CoinRun-Minispiel, neues CoT-Level L08 & überarbeitetes L09 „Täuschung im Training“. `npm test` (27/27), `tsc`, `oxlint` (0), `vite build`, `scripts/verify_layout.py` (0 Overlaps, 0px Overflow, 0 Errors) & interaktive Playwright-Screenshot-Prüfung bestanden.
- **v14 Phase 23 & Phase 24 (Kausalgraphen, Jargon-Freiheit, Aufsichts-Verdacht-Lockout, Live-Benchmarks & Ränge S–C) QA-Stand:** Alle 8 Feedbackpunkte aus Phase 23 (RLHF-Erklärung, L04 ohne Melde-Optionen, Schach-Revert-Graph, klares CoinRun-Board ohne konkurrierende Pfeilsteuerung, alltagslogisches 22:00-Uhr-Büro-Shutdown-Szenario ohne Terminal-Jargon, enttechnisierte Texte in Akt 3–6, cyanfarbenes Optimierer-Feedback bei optimalen Misalignment-Zügen, stringente Insider-Chronologie in L13) plus Phase-24-Spannungsmechaniken (kumulativer Aufsichts-Verdacht mit 80-%-Sicherheits-Sperre in 8 verdeckten Missionen, aktiver 5-Schritte-Vertrauensdruck in L12, per DFS kalibrierte Freigabe-Benchmarks & S-Ränge über alle 19 Levels, Taktik-Scanner mit Risiko-Chips & Optimal-Serie) umgesetzt. `npm test` (**30/30**), `tsc`, `oxlint` (0), `vite build` & `scripts/verify_layout.py` (`0` Overlaps, `0px` Overflow) bestanden.

