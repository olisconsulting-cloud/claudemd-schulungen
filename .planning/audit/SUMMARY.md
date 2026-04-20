# Content-Audit SUMMARY

Datum: 2026-04-20
Scope: 8 Vite-Projekte (hub + mastery + verstehen + 5x universum)
Reports: AUDIT-HUB.md, AUDIT-SPRACHE.md, AUDIT-CODE.md, AUDIT-FAKTEN.md

## Gesamt-Urteil

Die Schulungen sind **insgesamt in gutem Zustand**: De-Personalisierung sauber, Live-Seite
200 OK, alle 8 Builds vorhanden, Kapitel-Anzahlen stimmen 1:1 mit Hub-Karten, Praktikanten-
Metapher konsistent. Alle 56 Code-Bloecke sind syntaktisch valide. Von 25 gepruefte Kern-Aussagen
sind 18 wortwoertlich aus Primaerquellen belegt.

**Aber:** Vor oeffentlichem Teilen sollten **4 kritische Befunde** behoben werden. Sie
betreffen Glaubwuerdigkeit und faktische Korrektheit, nicht Form.

## Kritische Befunde (4)

### K1 — Fakten: ETH-Studie fehlt in Sources + Zahlen nicht belegt
- **Wo:** `claudemd-mastery/src/components/chapters/Chapter2.jsx:207-216`
- **Problem:** Chapter 2 zitiert „−3% Task-Success, +20% Inference-Kosten, 2–4 zusaetzliche
  Reasoning-Steps" aus einer „ETH-Studie" — die ETH-Studie ist aber **nicht in Sources.jsx**
  gelistet, und die konkreten −3% und 2–4 Steps sind in der zitierten Zweitquelle (lakshminp)
  **nicht auffindbar**. Verstoss gegen Sources-Promise „Nichts in dieser Schulung ist erfunden."
- **Fix-Optionen:**
  1. Primaerquelle (ETH-Benchmark) finden und in Sources.jsx aufnehmen
  2. Zahlen auf nachweisbare Aussagen reduzieren („+20% Inference, reduzierte Erfolgsrate")
  3. Ganzen ETH-Block streichen
- **Empfehlung:** Option 1, Option 2 als Fallback. Siehe AUDIT-FAKTEN B-FAKT-1/B-FAKT-5.

### K2 — Code: rules/ wird zu eng dargestellt (nur global)
- **Wo:** `claudemd-universum/rules/src/components/chapters/Chapter1.jsx:13-50`
  und `Chapter4.jsx` (Behauptung „rules/ ist per Definition global")
- **Problem:** Die offizielle Doku sieht **zwei** Rules-Standorte vor: `~/.claude/rules/`
  (User-Level, global) UND `.claude/rules/` (Projekt-Level, team-geteilt via git). Die
  Schulung erwaehnt nur den globalen Pfad — faktisch falsch und gefaehrlich fuer Leser,
  die Team-Rules suchen.
- **Fix:** In Chapter 1 + Chapter 4 Projekt-Rules (`.claude/rules/`) als zweiten offiziellen
  Standort ergaenzen. „per Definition global" streichen.
- **Quelle:** https://code.claude.com/docs/en/memory#organize-rules-with-claude-rules
- Siehe AUDIT-CODE B-CODE-1.

### K3 — Sprache: `Branches` und `Rules-Datei` in Verstehen ohne Erklaerung
- **Wo:** `claudemd-verstehen/src/components/chapters/Chapter4.jsx:59` (Branches),
  `Chapter5.jsx:88/92`, `Chapter7.jsx:76,86` (Rules-Datei)
- **Problem:** Die Verstehen-Schulung ist fuer Leser ohne Programmier-Hintergrund gedacht.
  „Branches" und „Rules-Datei" / „rules/"-Ordner tauchen ohne jede Einfuehrung auf — weder
  im Glossar noch als Inline-Bruecke.
- **Fix:** Glossar um `Branch` ergaenzen ODER Inline-Klammer beim Erstauftritt. „Rules-
  Datei" als Ein-Satz-Bruecke in Chapter 5 einfuehren („thematische Extra-Zettel — mehr
  dazu im erweiterten Universum").
- Siehe AUDIT-SPRACHE Fix 1+2.

### K4 — Code: Shell-Befehl `wc -l ~/.claude/rules/*.md` scheitert bei leerem Glob
- **Wo:** `claudemd-mastery/src/components/chapters/Chapter10.jsx:77-79`
- **Problem:** Der Befehl steht im Review-Workflow-Kapitel als Kopier-Vorlage. Wenn der
  Leser (noch) keine rules/-Dateien hat, expandiert der Glob nicht und Bash wirft einen
  Fehler. Kein „Broken-by-Design", aber schlechter First-Impression bei Copy-Paste.
- **Fix:** Entweder `shopt -s nullglob` voranstellen, oder Befehl auf `find`-Variante
  umstellen, oder Hinweis „setzt voraus, dass Dateien existieren" dazu.
- Siehe AUDIT-CODE B-CODE-4.

## Wichtige Befunde (8, Auswahl)

- **W1 — Hub-Lesezeiten systematisch ueberhoeht** (alle 7 Karten). Besonders mastery:
  Hub sagt 75 Min, real ~18 Min + Interaktion. Empfehlung: Lesezeiten reduzieren oder
  als Spanne angeben. Siehe AUDIT-HUB B-HUB-1.
- **W2 — Mastery Chapter 7 (Anti-Pattern-Gallery) fehlt Metaphern-Box.** Einziger
  Ausreisser in 10 Kapiteln. Siehe AUDIT-SPRACHE Fix 3.
- **W3 — SKILL.md-Beispiele ohne `name:`-Feld.** Technisch optional, aber paedagogisch
  unvollstaendig (4 Beispiele in skills/Chapter5). Siehe AUDIT-CODE B-CODE-2.
- **W4 — arxiv-Einzelwerte (Sonnet 4 42.9%, Opus 4 44.6%) nicht abstract-verifizierbar.**
  Full-PDF-Check noetig. Siehe AUDIT-FAKTEN B-FAKT-2.
- **W5 — Zonen-Tabelle vermischt „Zeilen" und „Instructions" ohne Footnote.** 500 Zeilen
  ≠ 500 Instructions (ca. 0.6 Slots/Zeile). Siehe AUDIT-FAKTEN B-FAKT-3.
- **W6 — `Gotchas` in Verstehen nie sauber aufgeloest.** Glossar-Ergaenzung. Siehe
  AUDIT-SPRACHE Fix 4.
- **W7 — MEMORY.md-Glossar ungenau:** Nur erste 200 Zeilen / 25KB werden automatisch
  geladen, nicht die volle Datei. Siehe AUDIT-CODE B-CODE-9.
- **W8 — „Hierarchie-Rechner in Kapitel 3"-Referenz (Chapter10) verifizieren.** Siehe
  AUDIT-CODE B-CODE-5.

## Nice-to-have (12+)

Zusammengefasst: Glob-Pattern / Accuracy-Gesetz / Tokens auf Universum-Seiten kurz
brueckenartig erklaeren; `when_to_use` in Skills-Kapitel 2 definieren; HTML-Kommentar-
Kapitel um „Code-Block-Ausnahme" ergaenzen; AGENTS.md-Import auf offizielles Pattern
umstellen; rules/-Rezepte mit Inline-Kommentar „paths: fehlt bewusst"; Slash-Commands-
Glossar um Skills/Commands-Merge ergaenzen; Umlaute in Mastery-Chapter4-Code-Bloecken
konsistent; Skills-Chapter5 Pfad-Hinweis auf Skills-Format; 7 Sources-URLs nicht geprueft
(Nachlage moeglich); 4 Verstehen-Glossar-Ergaenzungen (Port, Issue-Tracker, Deploy,
legacy). Details in den 4 Audit-Reports.

## Empfohlene Fix-Reihenfolge

**Tranche 1 — vor oeffentlichem Teilen (kritisch):**
1. K2 (rules/ nur global) — `claudemd-universum/rules/{Chapter1,Chapter4}.jsx`
2. K3 (Branches + Rules-Datei in Verstehen) — `claudemd-verstehen/{Chapter4,Chapter5,Chapter7,Glossar}.jsx`
3. K4 (wc-Befehl) — `claudemd-mastery/Chapter10.jsx`
4. K1 (ETH-Studie) — zwei Unter-Optionen, Entscheidung durch Oliver:
   - Option A: Primaerquelle recherchieren + Sources erweitern (erfordert Freigabe,
     „Sources nicht ohne Freigabe umbauen")
   - Option B: Zahlen zurueckfahren auf lakshminp-Deckung

**Tranche 2 — vor Breit-Promotion (wichtig):**
5. W1 (Hub-Lesezeiten) — `hub/HubGrid.jsx`
6. W2 (Mastery Ch7 Metaphern-Box) — `claudemd-mastery/Chapter7.jsx`
7. W3 (SKILL.md `name:` ergaenzen) — `claudemd-universum/skills/Chapter5.jsx`
8. W4+W5 (arxiv verifizieren + Zonen-Footnote) — `claudemd-mastery/Chapter2.jsx`

**Tranche 3 — Polish (nice, kann nach Release):**
9. Alle Nice-Befunde aus den 4 Reports.

## Naechster Schritt

**Entscheidung durch Oliver:**
- Welche Tranchen soll ich jetzt durchziehen?
- Bei K1: Primaerquelle suchen oder Zahlen zurueckfahren?
- Fuer jeden Fix-Commit: atomar, deutsche Commit-Msg mit AUDIT-Referenz, dann Build + Push.
