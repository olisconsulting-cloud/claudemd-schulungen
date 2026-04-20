# Content-Audit — Session Prompt for Claude Code
## Copy the prompt below and paste as first message in a new Claude Code session
---

```
Du arbeitest am CLAUDE.md-Schulungs-Repo (C:\Users\olisc\Claude\Schulungen\).
Lies ZUERST die README.md im Root — sie beschreibt das Ecosystem aus 8 Vite-Projekten
(hub, claudemd-mastery, claudemd-verstehen, claudemd-universum/{rules,skills,context,references,agents}).

## Task: Content-Audit — Verstaendlichkeit, Korrektheit, Aktualitaet

### Was ist das Ziel?
Das Repo liegt live auf GitHub Pages (https://olisconsulting-cloud.github.io/claudemd-schulungen/).
Acht eigenstaendige Schulungen zum Claude-Code-Memory-System. Der Inhalt wurde April 2026
geschrieben. Vor Weitergabe / oeffentlichem Teilen soll eine systematische Pruefung laufen:

- **Verstaendlichkeit**: Passt das Vokabular zur Zielgruppe (Einsteiger ohne Code vs. Entwickler)?
  Sind Metaphern konsistent und tragfaehig? Gibt es unerklaerten Fachjargon?
- **Korrektheit**: Stimmen die Fakten (Kontextfenster-Groessen, Modellnamen, Prozent-Zahlen,
  Quellen-Zitate)? Laufen die Code-Beispiele (CLAUDE.md-Snippets, YAML, Frontmatter) wirklich?
  Sind die zitierten URLs erreichbar und die Aussagen korrekt wiedergegeben?
- **Aktualitaet**: Sind die erwaehnten Claude-Code-Features (Skills, Hooks, Slash-Commands,
  Settings, MCP) noch im April 2026 aktuell? Gibt's deprecated-Syntax, veraltete Pfade
  (~/.claude/) oder Features, die seither umbenannt wurden?

Das Material ist seit kurzem public — also Maximalstandard.

### Was BEREITS EXISTIERT (~4.900 Zeilen Content — nicht neu schreiben!)

LIES DIESE DATEIEN (per Glob/Read), BEVOR du einen Befund abgibst:

1. `README.md` — Top-Level (93 Zeilen, COMPLETE)
   - Verlinkungs-Matrix zwischen allen 8 Projekten, Chronik, Design-DNA
   - Integration: Startpunkt, um das Gesamt-Ecosystem zu verstehen

2. `claudemd-mastery/src/components/chapters/Chapter1-10.jsx` (~1.450 Zeilen, COMPLETE)
   - Chapter1 (~71): Was CLAUDE.md wirklich ist
   - Chapter2 (~263): Das Accuracy-Gesetz (mit Chart.js-Decay-Chart)
   - Chapter3 (~139): Die Hierarchie (Global/Rules/Projekt/Subdir, Hierarchie-Rechner)
   - Chapter4 (~118): Die 8 Kernprinzipien
   - Chapter5 (~147): Global vs. Projekt — 5-Fragen-Entscheidungsbaum
   - Chapter6 (~116): Der Imperativ (Ton, Modalverben, Anti-Muster)
   - Chapter7 (~94): Anti-Pattern-Gallery (8 reale Fehler + Fix, Accordion)
   - Chapter8 (~160): Frontmatter & @-Imports (mit Pitfall-Box, Accordion)
   - Chapter9 (~152): Skills, Hooks, CLAUDE.md — Abgrenzung
   - Chapter10 (~184): Der Review-Workflow (mit /claudemd-optimize-Referenz, Accordion)
   - Integration: Meta-Schulung, referenziert alle Universum-Unterseiten in K8/K9

3. `claudemd-mastery/src/components/{Cheatsheet,Sources}.jsx` (~200 Zeilen)
   - Cheatsheet (~118): A4-druckbare Zusammenfassung
   - Sources (~79): 18 externe Quellen (arxiv 2507.11538, Anthropic Docs, ETH-Benchmark,
     blog.lakshminp, HumanLayer, shareuhack, TurboDocx, Mindwired, GitHub Issue #32193)
   - Integration: Sources ist der Korrektheits-Anker — jede Faktenaussage im Content
     sollte sich auf eine dieser 18 Quellen zurueckfuehren lassen

4. `claudemd-verstehen/src/components/chapters/Chapter1-7.jsx` (~940 Zeilen, COMPLETE)
   - Chapter1 (~85): Der neue Praktikant — Kern-Metapher
   - Chapter2 (~81): Was auf den Zettel gehoert
   - Chapter3 (~315): Der grosse Block (laengstes Kapitel — hohe Fehler-Oberflaeche)
   - Chapter4-6 (~104/109/109): Aufbau, Hierarchie, Pflege
   - Chapter7 (~133): Der Zusammenhang zum Rest
   - Integration: KEIN Code im Hauptflow — Fachbegriffe ausschliesslich im Glossar

5. `claudemd-verstehen/src/components/{Glossar,Universum}.jsx` (~225 Zeilen)
   - Glossar (~85): 15 Fachbegriffe (Ankerpunkt fuer Verstaendlichkeits-Pruefung)
   - Universum (~139): 5 Accordion-Karten zu rules/skills/context/references/agents

6. `claudemd-universum/{rules,skills,context,references,agents}/src/components/chapters/` (~1.890 Zeilen)
   - rules: 4 Kapitel (70/106/95/141) — pfad-spezifische Rules, paths-Frontmatter
   - skills: 5 Kapitel (82/88/87/101/131) — SKILL.md, description-Cap, on-demand Loading
   - context: 3 Kapitel (82/113/132) — CONTEXT.md Community-Konvention
   - references: 3 Kapitel (73/88/107) — REFERENCES.md kuratierte Links
   - agents: 4 Kapitel (65/90/123/118) — AGENTS.md Cross-Tool-Konvention
   - Integration: Jede Unterseite ist autark lesbar, aber referenziert Mastery als Kontext

7. `hub/src/components/{Hero,HubGrid,Footer}.jsx` (~180 Zeilen, COMPLETE)
   - Hero (~34): Entscheidungshilfe "Einsteiger / Entwickler / Spezial-Thema"
   - HubGrid (~121): 7 Karten mit audience, chapters, duration, blurb
   - Integration: Startpunkt — Metadaten in den Karten MUESSEN mit den realen
     Schulungen uebereinstimmen (Kapitel-Anzahl, Zielgruppe, geschaetzte Lesezeit)

8. `claudemd-mastery/README.md` (~110 Zeilen) — Design-Entscheidungen + 18-Quellen-Basis
   - Integration: Sekundaere Referenz fuer Fakten-Checks

### Was FEHLT (dein Job — 4 Luecken schliessen)

**Luecke 1: Quellen-Faktencheck**
- Aktueller Zustand: 18 externe Quellen in `claudemd-mastery/src/components/Sources.jsx`
  werden zitiert (arxiv 2507.11538, Anthropic-Docs, ETH-Benchmark, blog.lakshminp).
  Nicht klar, ob alle URLs noch erreichbar sind und ob die Kern-Behauptungen wortlautnah
  wiedergegeben werden oder schon "interpretiert" wurden.
- Entry: Sources.jsx lesen, alle URLs + paraphrasierte Aussagen extrahieren. Dann
  (a) per WebFetch / WebSearch stichprobenartig 6-8 Quellen aufrufen und die behauptete
  Kern-Aussage im Content (Chapter2 "Accuracy-Gesetz", Hero "35% Context", Chapter3 "Hierarchie")
  gegen die Originalquelle abgleichen. (b) Fuer jede nicht-ueberpruefbare Aussage FLAG
  vergeben, nicht stillschweigend loeschen.
- Ansatz: Erst vollstaendige Aussagen-Liste bauen (Gap-fuer-Gap nicht tolerierbar), dann
  pro Aussage: Quelle laden, Kern-Behauptung verifizieren, Diskrepanzen dokumentieren.
  Ergebnis als `AUDIT-FAKTEN.md` unter `.planning/audit/` ablegen.

**Luecke 2: Code-Beispiele auf Syntax + Aktualitaet pruefen**
- Aktueller Zustand: Die Schulungen enthalten ca. 30+ Code-Bloecke — CLAUDE.md-Snippets,
  YAML-Frontmatter (`paths:`, `description:`), Slash-Command-Beispiele (/claudemd-optimize),
  `@path`-Imports, Hook-Konfigurationen. Keine automatische Validierung.
- Entry: Grep nach `<pre>{`...`}</pre>` in allen 8 Projekten — alle Code-Bloecke
  einsammeln. Dann jeden Block klassifizieren (CLAUDE.md / YAML / SKILL.md-Frontmatter
  / Hook-Config / Slash-Command / Shell). Pro Klasse pruefen:
  (a) Ist die Syntax gueltig (YAML-Parser, JSON-Parser wo anwendbar)?
  (b) Ist die Feature-Syntax im April 2026 noch die offizielle Form (Anthropic-Docs
  https://docs.claude.com/en/docs/claude-code)?
- Ansatz: Fuer YAML-Bloecke `yq` o.ae. zum Parse-Check; fuer Frontmatter/description-Fields
  das description-Cap (max 1024 Zeichen, offiziell dokumentiert) verifizieren; fuer
  Hook-Syntax + Slash-Commands die Anthropic-Docs als Referenz heranziehen.
  Befunde in `AUDIT-CODE.md` sammeln.

**Luecke 3: Zielgruppen-Passung und Jargon-Pruefung**
- Aktueller Zustand: Verstehen-Kapitel sollen **ohne** Code und ohne Fachjargon lesbar
  sein — Fachbegriffe ausschliesslich im Glossar. Glossar hat 15 Eintraege. Mastery-
  Kapitel duerfen Fachjargon nutzen, sollen aber pro Kapitel eine Metaphern-Box fuer
  den Einsteiger-Link mitliefern. Universum-Kapitel sind fuer Fortgeschrittene ohne
  strenges Jargon-Limit.
- Entry: In Verstehen-Kapiteln nach Begriffen suchen, die weder im Glossar noch in
  der Praktikanten-Metapher aufgeloest sind. Hilfsliste: `CLAUDE.md`, `SKILL.md`,
  `Frontmatter`, `YAML`, `Markdown`, `Context-Window`, `Token`, `Instruction-Decay`,
  `scoped`, `imperativ`, `Accuracy`, `MCP`, `Hook`, `Slash-Command`. Jeder davon,
  der in Verstehen vorkommt aber NICHT im Glossar oder vorher erklaert ist → FLAG.
  In Mastery-Kapiteln pruefen, ob die Metaphern-Boxen (`.metaphor-box`) in allen
  10 Kapiteln konsistent sind und die Kernaussage korrekt auf Laien-Sprache uebersetzen.
- Ansatz: Zwei Grep-Durchlaeufe (einer pro Zielgruppe), dann manuelle Pruefung der
  Treffer mit konkretem Fix-Vorschlag pro Befund. Befunde in `AUDIT-SPRACHE.md`.

**Luecke 4: Hub-Metadaten vs. Realitaet abgleichen**
- Aktueller Zustand: `hub/src/components/HubGrid.jsx` Zeilen 12-79 fuehren pro Schulung
  audience/chapters/duration/blurb. Wenn z.B. SKILL.md inzwischen 6 Kapitel hat (aktuell 5),
  oder die Lesezeit zu niedrig geschaetzt ist, stimmt die Hub-Erwartung nicht mit dem
  Inhalt ueberein — schlecht fuer Vertrauen und First-Click-Entscheidung.
- Entry: HubGrid.jsx lesen, alle 7 cards-Eintraege extrahieren. Pro Karte vergleichen:
  - chapters-Angabe vs. tatsaechliche Anzahl von `Chapter*.jsx` im Projekt
  - duration (Lesezeit) vs. Zeilen/Woerter (Faustregel: 1.000 Woerter Fliesstext = 4 Min)
  - blurb vs. Kapitel-Inhalten (keine Features beworben, die nicht existieren)
- Ansatz: Kurzes Script/grep das pro Projekt Kapitel-Dateien + Woerter zaehlt; Diskrepanzen
  gegen die Hub-Karten-Angabe dokumentieren. Bei groesseren Abweichungen Hub-Text
  korrigieren. Befunde in `AUDIT-HUB.md`.

### Constraints
- Sprache: Deutsch (alle Audit-Dokumente und alle Fixes auf Deutsch, so wie der Content)
- Live-Seite: https://olisconsulting-cloud.github.io/claudemd-schulungen/ — pruefen
  auch im Live-Zustand, nicht nur im Source (curl -sL $URL o.ae.)
- KEIN Re-Write auf Verdacht — nur bei konkreten Befunden mit Quelle / Evidenz
- De-Personalisierung ist abgeschlossen: "I.O.R.Solutions", "Olivers", "Lotus Ion",
  "Phi-Design" duerfen NICHT wieder auftauchen. Grep am Ende bestaetigen.
- Bei Ersetzungen: Bedeutungs-Gehalt erhalten, nicht ersatzlos streichen
- Commit-Konvention: deutsch, `fix: ...` / `docs: ...` / `chore: ...`
- Pre-Decision-Protokoll bei Korrektheit-Befunden: Wenn eine Quelle widerspricht,
  3 Moeglichkeiten abwaegen (Content-Fix / Quelle-Wechsel / Aussage entfernen),
  Empfehlung begruenden
- Subagents (Explore, general-purpose) grosszuegig nutzen fuer parallele
  Inhalts-Scans ueber alle 8 Projekte
- Bei deprecated-Feature-Verdacht: Anthropic-Docs als Primaerquelle, nicht Blogposts

### Workflow
1. README.md + alle genannten Kern-Dateien vollstaendig lesen, bevor du planst
2. Pre-Decision-Protokoll: Audit als 4 unabhaengige Reports oder als ein Gesamt-Report?
   Riskanteste Annahme invertieren.
3. Luecke 4 (Hub-Metadaten) ZUERST — mechanisch, liefert schnellen Gewinn, kalibriert
   dein Gefuehl fuer den Content-Umfang
4. Luecke 3 (Sprache/Jargon) — ebenfalls mechanisch per Grep + manueller Lesung
5. Luecke 2 (Code-Beispiele) — Parser-basiert fuer Syntax, Docs-Referenz fuer Aktualitaet
6. Luecke 1 (Fakten/Quellen) — WebFetch/WebSearch-intensiv, als letztes weil teuerste Operation
7. Pro Luecke eigenen Report unter `.planning/audit/AUDIT-{HUB,SPRACHE,CODE,FAKTEN}.md`
8. Am Ende: Sammelbericht `.planning/audit/SUMMARY.md` mit kritischen Befunden,
   nicht-kritischen Empfehlungen und priorisierter Fix-Liste
9. Fuer jeden Fix-Commit: atomar, mit Referenz auf den Audit-Befund in der Commit-Msg
10. Nach Fix-Phase: alle betroffenen Projekte neu bauen (`npm run build`), commit, push

### Verification
- `ls .planning/audit/AUDIT-*.md` zeigt 4 Report-Dateien
- `ls .planning/audit/SUMMARY.md` existiert und ist < 200 Zeilen
- `grep -rnE "I\.O\.R\.Solutions|Olivers|Lotus Ion|Phi-Design" --include="*.jsx" --include="*.html" --include="*.md" --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=.planning .` liefert 0 Treffer
- `for d in hub claudemd-mastery claudemd-verstehen claudemd-universum/*; do test -f "$d/dist/index.html" || echo "MISSING $d"; done` gibt kein MISSING aus
- `curl -s -o /dev/null -w "%{http_code}" https://olisconsulting-cloud.github.io/claudemd-schulungen/` = 200
- Nach Fix-Phase: `git log --oneline | head -20` zeigt atomare fix/docs-Commits mit Audit-Referenz
- Stichprobe: Jede Zahl im Hero-Shock-Block der Mastery (z.B. "35%", "69.200 Tokens")
  ist durch eine Quelle aus Sources.jsx gedeckt — grep-verifizierbar

### Was du NICHT tun darfst
- NICHT Inhalte streichen, weil sie dir "nicht gefallen" — nur bei faktisch falschen Angaben
  oder bei Quellen, die nicht mehr existieren (und dann mit Kommentar im Audit-Report)
- NICHT die Praktikanten-Metapher aus Verstehen entfernen oder durch eine neue ersetzen — sie
  ist die Leitmetapher, laut README-Chronik absichtlich so konstruiert
- NICHT den Design-Code (styles.css, Fraunces/Inter, Amber-Glow) aendern — das ist Design-DNA
- NICHT neue Dependencies einfuehren (kein Tailwind, kein Neues-JS-Framework, nichts)
- NICHT Quellen erfinden oder "passendere" URLs selbst zusammenreimen — wenn etwas
  nicht verifizierbar ist, FLAGgen und Oliver entscheidet
- NIEMALS die 18 Quellen in Sources.jsx umbauen ohne explizite Freigabe — der Sources-Block
  ist die Vertrauens-Basis der Schulung; zusaetzliche Quellen sind ok, aber keine stillen Edits
- NICHT den Single-File-Build-Ansatz (`vite-plugin-singlefile`) brechen
- NICHT Hub-Karten-Text umschreiben, ohne vorher die Realitaet im Ziel-Projekt geprueft zu haben
- NICHT die 7 bestehenden Ordnerstrukturen veraendern
- NICHT Commit-Messages auf Englisch schreiben (Projekt-Konvention: Deutsch)
- NICHT --no-verify oder andere Hook-Bypaesse beim Commit nutzen
- NIEMALS .env, Secrets, API-Keys committen (falls welche beim Research auftauchen — z.B. in
  Quell-URLs mit Tokens: sofort abbrechen und Oliver informieren)
```
