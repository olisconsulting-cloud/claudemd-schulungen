# AUDIT-SPRACHE — Verstaendlichkeit & Jargon

Datum: 2026-04-19
Scope: `claudemd-verstehen` (7 Kapitel), `claudemd-mastery` (10 Kapitel), `claudemd-universum` (5 Unterseiten, Stichprobe Chapter1).

---

## Teil A — Verstehen-Schulung (Jargon-Check)

### Glossar-Abdeckung (15 Eintraege)
Anthropic, CLAUDE.md, Claude Code, Commit/committen, Context/Kontext/Context-Window, Hook, Imperativ, Lint/Linter, Markdown/.md, MEMORY.md, Prompt, Skill, Slash-Command, Token, YAML-Frontmatter.

### Methodik
Fuer jedes Vorkommen eines Fachbegriffs in Chapter1–7 geprueft:
- (a) Glossar-Eintrag vorhanden?
- (b) Vor erster Verwendung inline aufgeloest oder per Praktikanten-Metapher erklaert?

Nur "Nein auf beides" = FLAG.

### Befunde

**KRITISCH (Fachbegriff, nirgendwo erklaert):**

- **[KRITISCH]** `Chapter4.jsx:59` — Begriff **"Branches"** verwendet (`Branches heissen typ/kurzbeschreibung (z.B. feat/dark-mode)`), nicht im Glossar, nicht aufgeloest. Leser mit Grundlagen-Wissen kennen evtl. Git, aber Einsteiger-Schulung setzt das nicht voraus.
  - **Fix:** Glossar-Eintrag `Branch` ergaenzen („Eine eigenstaendige Arbeits-Linie in Git. Wie ein paralleles Regal, in dem du an einem Feature bastelst, ohne das Hauptregal zu veraendern.") ODER Inline-Klammer beim ersten Auftreten: „Branches (das sind parallele Arbeits-Linien in Git)".

- **[KRITISCH]** `Chapter5.jsx:88`, `Chapter5.jsx:92`, `Chapter7.jsx:76` — Begriff **"Rules-Datei"** und **Pfad `rules/always-git.md`** verwendet, ohne dass "Rules" irgendwo erklaert wird. Der Leser kennt aus dem Verstehen-Kurs nur CLAUDE.md — der Begriff "Rules" kommt aus dem Nichts.
  - **Fix:** Eine einzige Satz-Bruecke in `Chapter5.jsx` beim ersten Auftreten: „Rules-Dateien sind thematische Extra-Zettel — dazu spaeter mehr im 'erweiterten Universum'." ODER Glossar-Eintrag `Rules` ergaenzen.

**WICHTIG (Fachbegriff, aus Kontext ableitbar, aber nie sauber aufgeloest):**

- **[WICHTIG]** `Chapter2.jsx:61,70`, `Chapter4.jsx:26` (Stepper 3), `Chapter7.jsx:82` — Begriff **"Gotchas"** mehrfach verwendet. In Chapter 4 Stepper 3 wird er als „Unsichtbare Fallen" paraphrasiert, aber die woertliche Vokabel „Gotchas" wird nie direkt definiert. Einsteiger ohne Englisch-Jargon-Routine stolpert.
  - **Fix:** Glossar-Eintrag `Gotchas` ergaenzen („Englisch fuer 'Stolperfallen' — unerwartete Eigenheiten in einem Projekt, die man nur durch Erfahrung kennt.") ODER beim ersten Auftreten in Chapter 2 Zeile 61 Inline-Klammer: „die Gotchas (die Stolperfallen)".

**NICE (Randbegriffe, meist aus Kontext klar):**

- **[NICE]** `Chapter2.jsx:70`, `Chapter4.jsx:62` — Begriff **"Port / Portnummer"** ("Der Praktikant ... die Portnummer der Test-Datenbank" / "Die Datenbank laeuft auf Port 5433"). Einsteiger kennen den Begriff unter Umstaenden nicht.
  - **Fix:** Glossar-Eintrag `Port / Portnummer` optional ergaenzen („Eine Nummer, unter der ein Programm auf einem Computer erreichbar ist. Wie die Tuerklingel-Nummer in einem Buerohaus — das Haus hat eine Adresse, aber jede Tuer eine eigene Nummer.").

- **[NICE]** `Chapter5.jsx:53` — Begriff **"Issue-Tracker"** verwendet („...in den Issue-Tracker auslagern"). Nicht im Glossar.
  - **Fix:** Inline-Halbsatz: „in den Issue-Tracker (z.B. GitHub Issues, Jira) auslagern." ODER ignorieren — kommt nur einmal vor.

- **[NICE]** `Chapter4.jsx:73` — Begriff **"Deploy"** im Code-Beispiel-Kontext („Beim Deploy muss vorher 'npm run regenerate' laufen"). Nicht im Glossar.
  - **Fix:** Glossar-Eintrag `Deploy` optional ergaenzen („Den Code auf die echte, fuer Nutzer erreichbare Version bringen.").

- **[NICE]** `Chapter7.jsx:82` — **`legacy/`-Ordner** verwendet ohne Uebersetzung von „legacy" (Englisch). Ueber die Jahre gewachsenes Konzept bekannt, aber ggf. Einsteiger-Stolperstein.
  - **Fix:** optionaler Glossar-Eintrag oder Inline „(veralteter Code, der bald weg soll)" — wobei Chapter 2/5 die Bedeutung indirekt aus dem Kontext liefern.

**OK (Begriff korrekt aufgeloest):**

- `CLAUDE.md` — Glossar ✓ + Chapter 1 oeffnet damit
- `Claude Code` — Glossar ✓ + Chapter 1 Zeile 17 inline erklaert
- `Anthropic` — Glossar ✓ + Chapter 3 Zeile 304 inline „(die Firma hinter Claude)"
- `Commit / committen` — Glossar ✓
- `Markdown / .md` — Glossar ✓ (wird in Kapiteln nur in Form von CLAUDE.md genutzt)
- `Hook(s)` — Glossar ✓ + Chapter 7 Zeile 88 inline „(Hooks)" angedeutet
- `Skill(s)` — Glossar ✓ + Chapter 7 Zeile 91 inline erwaehnt
- `Slash-Command` — Glossar ✓ + Chapter 7 Zeile 102/103 inline erklaert
- `Imperativ` — Glossar ✓ + Chapter 7 Zeile 35 kontextuell klar
- `Kontext` — Glossar ✓ + Chapter 1 Zeile 18 als „Gedaechtnis" und Chapter 3 Zeile 282 inline verwendet
- `Pfad` — nicht im Glossar, aber in Chapter 1 Zeilen 39–40 direkt an Beispiel gezeigt (`~/.claude/CLAUDE.md`, Windows-Pfad) — durchgehend transparent
- `Token` — Glossar ✓, wird in Verstehen-Kapiteln *nicht* als eigener Jargon-Term verwendet (nur implizit via „Einheiten" in Glossar-Context-Definition)
- `YAML-Frontmatter` — Glossar ✓; in den Verstehen-Kapiteln selbst gar nicht verwendet (richtig — gehoert nicht in Einsteiger-Kapitel)
- `MEMORY.md` — Glossar ✓; in Kapiteln nicht direkt verwendet
- `MCP`, `Instruction-Decay`, `Accuracy`, `scoped`, `Token-Budget`, `Context-Window`, `arxiv`, `Repository/Repo`, `SKILL.md` — **kommen in Verstehen-Kapiteln nicht vor** (gut!).
- `Linter/Lint` — Glossar ✓; in Verstehen-Kapiteln nicht verwendet.
- `Prompt` — Glossar ✓; in Verstehen-Kapiteln nicht verwendet.

### Statistik

- Glossar-Eintraege: **15**
- Kapitel gescannt: **7**
- Treffer (Fachbegriffe in Kapiteln): ~17 unterschiedliche Begriffe
- Davon sauber erklaert (Glossar oder Inline/Kontext): **13**
- Davon FLAG:
  - KRITISCH: **2** (Branches, Rules-Datei)
  - WICHTIG: **1** (Gotchas)
  - NICE: **4** (Port, Issue-Tracker, Deploy, legacy)

**Gesamtbild Verstehen-Kurs:** Praktikanten-Leitmetapher durchgaengig erhalten (Chapter 1 Kuehlschrank-Zettel → Chapter 2 Praktikanten-Metapher → Chapter 3 Regel-Merkfaehigkeit → Chapter 5 Kuehlschrank-Feuer-112 → Chapter 6 Feuerwehrmann → Chapter 7 Kuehlschrank-Ausraeumen). Konsistent, keine Jargon-Einbrueche in den Metaphor-Boxen. Die meisten Fachbegriffe sind sauber geglossart. Hauptluecken sind Git- und Projekt-Vokabular (Branches, Rules, Gotchas), das die Schulung beilaeufig verwendet, ohne einen Einsteiger-Tisch zu decken.

---

## Teil B — Mastery Metaphern-Boxen

Geprueft auf Vorhandensein (`metaphor-box` CSS-Klasse), verwendete Metapher, Konsistenz zur Praktikanten-Leitmetapher aus Verstehen, Jargon-Freiheit *innerhalb* der Box.

| Kapitel | Box vorhanden | Metapher | Konsistenz | Befund |
|---|---|---|---|---|
| 1 · Mentales Modell | Ja | Gast-in-fremder-Firma mit Regel-Zettel | Kompatibel (erweitert Praktikant) | OK — erklaert „may or may not be relevant" anschaulich, jargon-frei |
| 2 · Accuracy-Gesetz | Ja (2x) | Praktikant mit 10/50/500 Anweisungen; Post-it-Notizen im Kopf (~200) | Konsistent zur Leit-Metapher | OK — beide Boxen laien-sprachlich, Zahlen verankern Prinzip |
| 3 · Hierarchie | Ja | Zwei Zettel am Kuehlschrank | Direkt auf Verstehen-Chapter-1-Metapher aufbauend | OK — ideal gebrueckt |
| 4 · 8 Kernprinzipien | Ja | Einkaufszettel („Milch gibt es im Supermarkt") | Kompatibel (gleiche Zettel-Familie) | OK — Box jargon-frei, Box selbst zwar thematisch neu (Einkauf statt Praktikant), aber gleiche Logik |
| 5 · Global vs. Projekt | Ja | Arbeitsplatz-Eigenheiten / quietschender Stuhl / Schubladen-Zettel | Kompatibel (Buero-Setting = Praktikant-Umgebung) | OK — `.local`-Konzept elegant eingefuehrt |
| 6 · Imperativ | Ja | Feuerwehrmann „Wasser marsch" | Exakte Spiegelung der Verstehen-Chapter-6-Metapher | OK — volle Konsistenz |
| 7 · Anti-Pattern-Gallery | **Nein** | — | — | **MISSING** — Kapitel listet 8 Anti-Patterns in Accordion, aber weder Intro noch Fazit hat eine Laien-Bruecke. Thematisch waere eine Box hilfreich („Zettel, der dem Babysitter nicht hilft: 'Kinder sind Menschen.'"). |
| 8 · Skalierungs-Werkzeuge | Ja | Ein-Seiter mit Verweisen auf „Ordner 3, Regal 2" | Konsistent (Praktikant-Handbuch-Abstraktion) | OK — erklaert Frontmatter/Imports/Scopes laien-sprachlich |
| 9 · Wann welche Datei? | Ja | Zettel vs. Werkzeugkiste vs. Tuer-Verriegelung | Konsistent (Praktikant kriegt drei Arten von Regeln) | OK — starke Metapher, macht CLAUDE.md/Skills/Hooks Unterschied greifbar |
| 10 · Review-Workflow | Ja | Kuehlschrank-Zettel waechst / monatliches Ausraeumen | Konsistent zur Verstehen-Chapter-7-Hausmeister-Routine | OK — schliesst Bogen zur Verstehen-Metapher |

### Metaphern-Box Befund gesamt

- **9 von 10 Kapiteln** haben eine Metaphern-Box.
- **Konsistenz: sehr hoch.** Alle vorhandenen Boxen sind kompatibel zur Kuehlschrank-Zettel-/Praktikanten-Familie aus Verstehen. Keine widerspruechlichen Metaphern (z.B. Bibliothek-vs.-Buero-Kollision).
- **Jargon innerhalb der Boxen:** clean. Keine Fachbegriffe in den Boxen selbst — alle nutzen Laiensprache (Babysitter, Praktikant, Zettel, Einkauf, Feuerwehrmann, Werkzeugkiste, Post-its).
- **Luecke: Chapter 7 · Anti-Pattern-Gallery** — Einziger Ausreisser. Kapitel startet direkt in die Accordion, ohne einen Laien-Brueckenschlag. MISSING.

---

## Teil C — Universum (Stichprobe Chapter1)

Jede Unterseite `Chapter1.jsx` auf Jargon-Bruecken bei Erstnennung harter Begriffe geprueft.

- **`rules/Chapter1.jsx`** — OK. Enthaelt Metaphern-Box (Karteikarten-Schublade). Begriffe `paths:`, `YAML-Frontmatter`, `Glob-Pattern` kommen vor. **Kleine Luecke:** `Glob-Pattern` (Zeile 46) wird ohne Erklaerung verwendet. Fuer Leser, die Kapitel 8 der Mastery noch nicht gelesen haben: kalter Sprung. Fix: Einschub „Glob-Pattern (ein Suchmuster fuer Dateien, z.B. `*.test.ts` findet alle Test-Dateien)". YAML-Frontmatter ist via Verstehen-Glossar abgedeckt.
- **`skills/Chapter1.jsx`** — OK. Enthaelt Metaphern-Box (Werkzeugkiste). `SKILL.md`, `Frontmatter`, `description`, `Body` werden verwendet. `Frontmatter` wird in Zeile 58 inline erklaert („zwischen den drei Strichen"). **Luecke (NICE):** Begriff `Token-Last` (Zeile 70) kommt ohne vorherige Token-Definition — auf Skills-Seite ohne Verstehen-Kontext steht der Leser kalt. Fix: kurzer Hinweis auf Verstehen-Glossar oder eine Klammer-Definition.
- **`context/Chapter1.jsx`** — OK. Enthaelt Metaphern-Box (Willkommens-Dossier). Begriffe sauber erklaert: CONTEXT.md wird als Nicht-Anthropic-Konvention sofort transparent gemacht, `@CONTEXT.md`-Import wird erklaert. `200-Zeilen-Accuracy-Gesetz` (Zeile 29) — das Wort `Accuracy` ist hier ohne vorige Bruecke. **Luecke (NICE):** „Accuracy-Gesetz" als Eigenname wird ohne Erklaerung gesetzt. Fix: Inline „(das Mass dafuer, wie zuverlaessig Claude deine Regeln befolgt)".
- **`references/Chapter1.jsx`** — OK. Enthaelt Metaphern-Box (Telefonbuch im Flur). Nur `Tokens` (Zeile 34) und `Kuration` (Zeilen 33–35) sind potenziell neu. `Tokens`: via Verstehen-Glossar abgedeckt, aber die Universum-Seiten sind eigenstaendig erreichbar. **Luecke (NICE):** Eine knappe Bruecke „Tokens = die Einheiten, in denen KIs rechnen" waere nutzerfreundlich.
- **`agents/Chapter1.jsx`** — OK. Enthaelt Metaphern-Box (Kuehlschrank-Zettel in drei Sprachen). Toolnamen (Cursor, Windsurf, Aider, GitHub Copilot) werden als Eigennamen gesetzt — ist OK, das ist keine Jargon-Frage sondern Produkt-Namens-Bekanntheit. Kein kaltes Einspringen erkennbar.

**Universum-Gesamt:** Alle fuenf Unterseiten haben eine Metaphern-Box in Chapter 1. Einstieg ist jargon-sensibel, mit kleinen NICE-Luecken. Keine Seite springt komplett kalt ins Wasser.

---

## Priorisierte Fix-Liste

1. **[KRITISCH]** `claudemd-verstehen/Chapter4.jsx:59` — `Branches` erklaeren: Glossar-Eintrag ergaenzen oder Inline-Klammer beim ersten Auftreten.
2. **[KRITISCH]** `claudemd-verstehen/Chapter5.jsx:88` ff. und `Chapter7.jsx:76,86` — `Rules-Datei` / `rules/` erstmals brueckenmaessig einfuehren, bevor der Begriff kommt. Vorschlag: Ein-Satz-Einschub in Chapter 5 ODER Glossar-Eintrag `Rules`.
3. **[WICHTIG]** `claudemd-mastery/Chapter7.jsx` — Fehlende Metaphern-Box ergaenzen. Vorschlag: Laiensprachliche Eroeffnung im Stil „Ein Zettel, der deinem Babysitter nicht hilft, enthaelt Saetze wie ‚Kinder sind Menschen.' — hier sind acht solche Nutzlos-Saetze fuer CLAUDE.md."
4. **[WICHTIG]** `claudemd-verstehen/Chapter2.jsx:61` — `Gotchas` beim ersten Auftreten inline paraphrasieren oder Glossar-Eintrag ergaenzen.
5. **[NICE]** `claudemd-universum/rules/Chapter1.jsx:46` — `Glob-Pattern` mit einer Halbzeilen-Bruecke erklaeren.
6. **[NICE]** `claudemd-universum/context/Chapter1.jsx:29` — `Accuracy-Gesetz` mit knapper Inline-Definition abfedern.
7. **[NICE]** `claudemd-universum/skills/Chapter1.jsx:70` und `references/Chapter1.jsx:34` — `Token(s)`-Bruecke beim ersten Auftreten (kurzer Verweis oder Inline-Klammer), weil Universum-Seiten eigenstaendig erreichbar sind.
8. **[NICE]** `claudemd-verstehen/Chapter5.jsx:53`, `Chapter4.jsx:73`, `Chapter2.jsx:70` — Glossar optional erweitern um `Issue-Tracker`, `Deploy`, `Port`.

---

*Keine Fixes angewendet. Praktikanten-Metapher durchgaengig intakt. Keine Quellen erfunden.*
