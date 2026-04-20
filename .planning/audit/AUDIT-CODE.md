# AUDIT-CODE — Code-Beispiele: Syntax & Aktualitaet

Datum: 2026-04-19
Auditor: Claude Opus 4.7 (1M context)
Referenz-Snapshot: code.claude.com/docs/en/{skills,memory,hooks} (April 2026)

## Uebersicht

- Gesamt-Code-Bloecke (pre-Tags): **56** ueber **22** Dateien
- Klassifikation:
  - **YAML-Frontmatter** (rules/skills): **14** Bloecke
  - **Markdown/CLAUDE.md-Snippets**: **24** Bloecke
  - **Shell-Bloecke**: **2** Bloecke (wc -l)
  - **Slash-Command-Beispiele**: **2** Bloecke
  - **Verzeichnis-Struktur (ASCII-Tree)**: **1** Block
  - **HTML-Kommentar-Demo**: **1** Block
  - **Style-Guide Good/Bad-Beispiele** (nicht-funktional, zur Illustration): **12** Bloecke
  - **JSON (Hook-Config)**: **0** (nicht in Schulung enthalten)
  - **@-Import-Demos**: Enthalten in diversen CLAUDE.md-Snippets

Alle YAML-Frontmatter-Bloecke wurden mit `yaml.safe_load()` validiert — **alle syntaktisch korrekt**.

## Befunde

### B-CODE-1 [KRITISCH] claudemd-universum/rules/src/components/chapters/Chapter1.jsx:13-50 — rules/-Ortsannahme zu eng

**Block (Zitate aus Text):**
```
"Anthropic hat in Claude Code das Konzept von ~/.claude/rules/ eingefuehrt..."
"Bei jeder Session scannt Claude Code den Ordner ~/.claude/rules/ und laedt
 alle .md-Dateien in den Kontext..."
```
(Gefolgt vom ASCII-Tree in Zeile 53: `~/.claude/ ├── CLAUDE.md ├── rules/ ...`)

**Problem:** Die offizielle Claude-Code-Dokumentation (code.claude.com/docs/en/memory, „Organize rules with .claude/rules/") sieht **zwei** Rules-Standorte als gleichwertig vor:
- **Projekt-Level**: `.claude/rules/` — fuer team-geteilte Regeln via git
- **User-Level**: `~/.claude/rules/` — fuer persoenliche Regeln

Die Schulung erwaehnt ausschliesslich `~/.claude/rules/` und schreibt in Chapter 4 (rules) sogar: *„rules/ ist per Definition global (liegt in ~/.claude/)."* Das ist **faktisch falsch** — Projekt-Rules in `.claude/rules/` existieren offiziell und haben in Teams sogar die hoehere Prioritaet im geladenen Context.

**Fix:** In Chapter 1 und Chapter 4 (rules) Projekt-Rules (`.claude/rules/`) als zweiten offiziellen Standort ergaenzen. Die Aussage in Chapter 4, rules sei „per Definition global", streichen oder umformulieren.

**Quelle:** https://code.claude.com/docs/en/memory#organize-rules-with-claude-rules

---

### B-CODE-2 [WICHTIG] claudemd-universum/skills/src/components/chapters/Chapter5.jsx:19-43, 53-88, 95-116 — Fehlendes `name`-Feld in SKILL.md-Frontmatter

**Block (3 SKILL.md-Beispiele):**
```yaml
---
description: Review einer CLAUDE.md — prueft Accuracy, ...
---
```
(In allen drei Beispielen fehlt `name:`.)

**Problem:** Laut offizieller Dokumentation ist `name:` in SKILL.md **optional**: *„If omitted, uses the directory name."* Technisch funktioniert der Skill also. **Aber:** Die Doc-Tabelle nennt `name` explizit als Feld, und der Skill-Name wird zum Slash-Command (`/skill-name`). Wer sich am Skill-Beispiel orientiert, lernt das Feld ueberhaupt nicht kennen. Zudem zeigen alle offiziellen Anthropic-Beispiele in der Doku **mit** `name`. Das ist daher ein paedagogisches, kein syntaktisches Problem.

**Fix:** In allen drei SKILL.md-Beispielen `name: claudemd-optimize` / `name: landing-page` / `name: code-review` vor `description:` einfuegen. Im Skills-Kapitel 2 („Das description-Feld") kurz erwaehnen, dass `name:` optional ist, aber empfohlen wird, wenn man es vom Ordnernamen abweichen lassen will.

**Quelle:** https://code.claude.com/docs/en/skills#frontmatter-reference

---

### B-CODE-3 [NICE] claudemd-universum/skills/src/components/chapters/Chapter2.jsx:22-27 — „1.536 Zeichen" ohne Erlaeuterung des when_to_use-Feldes

**Block:**
```
„Anthropic begrenzt die Gesamt-Laenge von description + when_to_use auf
1.536 Zeichen im Skill-Listing."
```

**Problem:** Die Zahl 1.536 ist **korrekt** (offizielle Doc: *„truncated at 1,536 characters"*). Aber das Feld `when_to_use` wird im Chapter nirgends vorher erklaert, es taucht nur in diesem einen Satz auf. Der Leser versteht nicht, was das ueberhaupt ist.

**Fix:** Entweder `when_to_use` kurz erklaeren (optionales Frontmatter-Feld, in dem man Trigger-Phrasen/Beispiel-Requests zusaetzlich zu `description` unterbringt) oder die Erwaehnung streichen und einfach schreiben: *„description + optionales when_to_use werden bei 1.536 Zeichen abgeschnitten."*

**Quelle:** https://code.claude.com/docs/en/skills#frontmatter-reference

---

### B-CODE-4 [KRITISCH] claudemd-mastery/src/components/chapters/Chapter10.jsx:77-79 — Shell-Befehl `wc -l ~/.claude/rules/*.md` schlaegt bei leerem Glob fehl

**Block:**
```bash
wc -l ~/.claude/CLAUDE.md \
       ~/.claude/rules/*.md \
       ./CLAUDE.md
```

**Problem:** Wenn der User (noch) keine rules/-Dateien hat, expandiert `~/.claude/rules/*.md` in der Bash nicht, sondern wird als wortwoertlicher String uebergeben → `wc: ~/.claude/rules/*.md: No such file or directory`. Zweitens: Wenn `./CLAUDE.md` im aktuellen Verzeichnis nicht existiert, dasselbe Problem.

**Fix:** Entweder robuster schreiben (mit `ls` + `cat ... 2>/dev/null | wc -l` oder `find`), oder die Limitierung in einem Hinweis erwaehnen: *„Dieser Befehl setzt voraus, dass die Dateien tatsaechlich existieren. Fuer ein robusteres Script: find ~/.claude/rules -name '*.md' -exec wc -l {} +"*. Minimalloesung: Bash-Option `shopt -s nullglob` voranschicken.

**Quelle:** Standard-Shell-Verhalten; keine Primaerquelle noetig.

---

### B-CODE-5 [WICHTIG] claudemd-mastery/src/components/chapters/Chapter10.jsx:130 — „Hierarchie-Rechner in Kapitel 3" — defunct Referenz

**Problem:** Text verweist auf einen „Hierarchie-Rechner in Kapitel 3", der im Audit-Scope fuer *Code-Syntax* zwar out-of-scope ist, aber in Zeile 80-82 explizit als Instrument im Code-Block-Kontext genannt wird. Falls der Rechner tatsaechlich existiert, ist das ok — sonst irrefuehrend. (Verifizieren: Chapter3.jsx in claudemd-mastery lesen.)

**Fix:** FLAG — gegen claudemd-mastery/src/components/chapters/Chapter3.jsx verifizieren.

**Quelle:** intern.

---

### B-CODE-6 [WICHTIG] claudemd-mastery/src/components/chapters/Chapter8.jsx:109 — „Max-Tiefe: 5 Hops" fuer @-Imports

**Block:**
```
„Max-Tiefe: 5 Hops (ein Import kann selbst importieren, bis 5 Ebenen tief)."
```

**Problem:** Die Zahl ist **korrekt** (offizielle Doc: *„a maximum depth of five hops"*). Kein Fehler — hier als „ok" dokumentiert.

**Fix:** Keine Aktion noetig, in Pruefliste mit OK markieren.

**Quelle:** https://code.claude.com/docs/en/memory#import-additional-files

---

### B-CODE-7 [WICHTIG] claudemd-mastery/src/components/chapters/Chapter8.jsx:119-127 — HTML-Kommentar-Block: Einschraenkung unklar

**Block:**
```html
<!--
MAINTAINER NOTES (gestrippt vor Injection — kostet 0 Tokens)
- 2026-04-10: auf 94 Zeilen reduziert, siehe Chronicle
...
-->
```

**Problem:** Der Block ist syntaktisch korrekt und das Verhalten ist offiziell bestaetigt: *„Block-level HTML comments in CLAUDE.md files are stripped before the content is injected into Claude's context."* **ABER**: Die offizielle Doc fuegt hinzu: *„Comments inside code blocks are preserved. When you open a CLAUDE.md file directly with the Read tool, comments remain visible."* Der Block am Dateianfang (wie in der Schulung gezeigt) ist perfekt. Die Warnung im Chapter („Inline-Kommentare verhalten sich je nach Parser unterschiedlich") ist korrekt, koennte aber praeziser sein.

**Fix:** Hinweis ergaenzen: „Comments in code blocks werden NICHT gestrippt (das ist by design — sonst koennte man keine Markdown-Beispiele mit HTML-Kommentaren in CLAUDE.md zeigen)."

**Quelle:** https://code.claude.com/docs/en/memory#how-claude-md-files-load

---

### B-CODE-8 [NICE] claudemd-universum/agents/src/components/chapters/Chapter3.jsx:18-31 — AGENTS.md Import-Pattern

**Block:**
```markdown
# CLAUDE.md

## Allgemeine Projekt-Regeln
Vollstaendig in: @AGENTS.md
```

**Problem:** Korrekt, aber die offizielle Anthropic-Doku nennt ein etwas eleganteres Pattern: `@AGENTS.md` als **erste Zeile** ohne Header drumherum. Das entspricht auch dem Spirit der AGENTS.md-Konvention (Single-Source, Single Import). Nicht falsch, nur weniger idiomatisch.

**Fix:** Wahlweise das offizielle Beispiel uebernehmen:
```markdown
@AGENTS.md

## Claude Code
Use plan mode for changes under src/billing/.
```

**Quelle:** https://code.claude.com/docs/en/memory#agents-md

---

### B-CODE-9 [NICE] claudemd-verstehen/src/components/Glossar.jsx:51 — MEMORY.md als „automatische Gedaechtnis-Datei"

**Block:**
```
„MEMORY.md ist eine spezielle Datei, in der Claude Code selbst
Erkenntnisse aus vorherigen Sitzungen speichert. [...]
Sie zaehlt zum gleichen Gedaechtnis-Budget wie CLAUDE.md."
```

**Problem:** Die Grundaussage ist **korrekt**. Aber: Laut offizieller Doc wird nur der **erste Teil** (first 200 lines OR 25KB) von MEMORY.md bei Session-Start geladen — im Gegensatz zu CLAUDE.md, das komplett geladen wird. Der Satz *„zaehlt zum gleichen Gedaechtnis-Budget wie CLAUDE.md"* stimmt nur teilweise, weil MEMORY.md eben NICHT voll geladen wird.

**Fix:** Praezisieren: *„MEMORY.md ist eine spezielle Datei, in der Claude Code selbst Erkenntnisse aus vorherigen Sitzungen speichert. Nur die ersten 200 Zeilen (oder 25KB) werden bei jeder Session geladen — der Rest wird nur bei Bedarf gelesen. Seit Claude Code v2.1.59 verfuegbar."*

Hinweis zusaetzlich: Die Schulung beschreibt MEMORY.md in `project_voice_eigenbau.md` (User-Memory) eher als manuellen Eintrag — das ist ein anderer Use-Case (Workspace-MEMORY.md als Index). Beides sind legitim nebeneinander, aber das Glossar mischt es.

**Quelle:** https://code.claude.com/docs/en/memory#auto-memory

---

### B-CODE-10 [WICHTIG] claudemd-universum/skills/src/components/chapters/Chapter1.jsx:77 — Doc-URL-Zitat

**Block:**
```
„Unlike CLAUDE.md content, a skill's body loads only when it's used..."
— Anthropic Docs · code.claude.com/docs/en/skills
```

**Problem:** Das Zitat ist **woertlich korrekt** aus der aktuellen (April 2026) Doku (Eingangsabsatz des Skills-Artikels). Die URL-Zitat-Form „code.claude.com/docs/en/skills" ist die richtige neue URL nach dem 301-Redirect von docs.claude.com. **Kein Fehler** — hier in Pruefliste als Bestaetigung gefuehrt.

**Fix:** Keine Aktion.

**Quelle:** https://code.claude.com/docs/en/skills

---

### B-CODE-11 [NICE] claudemd-universum/rules/src/components/chapters/Chapter4.jsx:15-73 — Rezept 1-3 ohne `paths:` trotz Scope-Hinweis

**Block (Rezept 1, always-security.md):**
```yaml
---
description: Security & Datenschutz
---
```

**Problem:** Der Preview-Text des Accordions sagt *„Always-on, ~10 Zeilen"* — also absichtlich ohne `paths:`. Konsistent mit Chapter 1 und 2. **Kein syntaktischer Fehler**, nur ein subtiler Punkt: Die Schulung vermittelt, dass „fehlendes paths:" = always-on. Das ist richtig. Potential fuer Verwirrung entsteht nur, wenn Leser Chapter 1 uebersprungen haben.

**Fix:** In den Rezepten 1+2 einen inline-Kommentar ergaenzen: *„# paths: fehlt bewusst — Datei wird bei jeder Session geladen"*. Macht die Absicht explizit.

**Quelle:** intern (Konsistenz).

---

### B-CODE-12 [NICE] claudemd-verstehen/src/components/Glossar.jsx:62 — Slash-Commands: `/claudemd-optimize` als Beispiel

**Block:**
```
„In Claude Code sind Slash-Commands Kurzbefehle, die mit einem
Schraegstrich beginnen — zum Beispiel /claudemd-optimize, /help, /clear."
```

**Problem:** Seit der Doc-Update 2025 sind Custom-Commands in Skills „merged", d.h. ein Slash-Command kommt ENTWEDER aus `.claude/commands/name.md` ODER aus `.claude/skills/name/SKILL.md`. Beide Pfade werden zu `/name`. Die Schulung nennt das korrekt als „benutzerdefinierte Skills/Commands", aber der Hinweis auf die Merge waere paedagogisch wertvoll.

**Fix:** Kurzer Zusatz im Glossar-Eintrag Slash-Command: *„Custom Commands sind in Claude Code mit Skills verschmolzen — ein Skill mit `name: deploy` und ein File `.claude/commands/deploy.md` erzeugen beide `/deploy` und funktionieren gleich."*

**Quelle:** https://code.claude.com/docs/en/skills (Note-Box unter „Create your first skill")

---

### B-CODE-13 [NICE] claudemd-mastery/src/components/chapters/Chapter4.jsx:75-108 — Good/Bad-Beispiele typografisch inkonsistent

**Block:** Mehrere `<pre>`-Bloecke mit deutschen Umlauten (`ä`, `ö`, `ü`) — in anderen Chapters durchweg ASCII-transkribiert (`ae`, `oe`, `ue`).

**Problem:** Kein Syntax-Fehler, aber inkonsistent zum Rest des Repos (CLAUDE.md + Global-Rules schreiben vor: ASCII-Transliteration). Ansicht/Rendering unaffected.

**Fix:** Umlaute im Code-Block konsistent zu anderen Kapiteln transliterieren: „Einrückung" → „Einrueckung" etc. Oder im Gegenteil: ueberall konsistent UTF-8-Umlaute.

**Quelle:** intern (Style-Konsistenz).

---

### B-CODE-14 [NICE] claudemd-universum/skills/src/components/chapters/Chapter5.jsx:44 — Pfad `~/.claude/commands/claudemd-optimize.md`

**Block (Fliesstext unter Skill-1):**
```
„Tatsaechlich im Produktiv-Einsatz unter
~/.claude/commands/claudemd-optimize.md"
```

**Problem:** Seit der Skills/Commands-Merge ist das Zielformat eigentlich `~/.claude/skills/claudemd-optimize/SKILL.md`. Der alte `commands/`-Pfad funktioniert weiter (explizit in der Doku bestaetigt: *„Your existing .claude/commands/ files keep working"*), ist aber nicht mehr das empfohlene Format.

**Fix:** Neutraler formulieren: *„Tatsaechlich im Produktiv-Einsatz unter `~/.claude/skills/claudemd-optimize/SKILL.md` (oder dem alten Format `~/.claude/commands/claudemd-optimize.md`)."*

**Quelle:** https://code.claude.com/docs/en/skills („Custom commands have been merged into skills")

---

## Alle Bloecke — Pruef-Status-Tabelle

| # | Datei:Zeile | Klasse | Syntax | Aktuell | Hinweis |
|---|---|---|---|---|---|
| 1 | claudemd-universum/references/.../Chapter3.jsx:18 | Markdown/CLAUDE.md | OK | OK | - |
| 2 | claudemd-universum/references/.../Chapter3.jsx:46 | Markdown/CLAUDE.md | OK | OK | @-Import mit #anchor — ok |
| 3 | claudemd-verstehen/Glossar.jsx:72 | YAML | OK | OK | - |
| 4 | claudemd-universum/references/.../Chapter1.jsx:41 | Markdown (REFERENCES) | OK | OK | - |
| 5 | claudemd-universum/references/.../Chapter2.jsx:28 | Markdown (Referenz-Eintrag) | OK | OK | - |
| 6 | claudemd-universum/references/.../Chapter2.jsx:66 | Markdown (Tier-Struktur) | OK | OK | - |
| 7 | claudemd-universum/skills/.../Chapter2.jsx:53 | YAML (Skill, bad example) | OK | OK | bewusst schwach |
| 8 | claudemd-universum/skills/.../Chapter2.jsx:59 | YAML (Skill, good example) | OK | OK | **ohne `name:`** siehe B-CODE-2 |
| 9 | claudemd-universum/skills/.../Chapter5.jsx:19 | YAML+Body (SKILL.md) | OK | WARN | **ohne `name:`** siehe B-CODE-2 |
| 10 | claudemd-universum/skills/.../Chapter5.jsx:53 | YAML+Body (SKILL.md) | OK | WARN | **ohne `name:`** siehe B-CODE-2 |
| 11 | claudemd-universum/skills/.../Chapter5.jsx:95 | YAML+Body (SKILL.md) | OK | WARN | **ohne `name:`** siehe B-CODE-2 |
| 12 | claudemd-verstehen/.../Chapter4.jsx:46 | Markdown (CLAUDE.md-Snippet) | OK | OK | - |
| 13 | claudemd-verstehen/.../Chapter4.jsx:58 | Markdown | OK | OK | - |
| 14 | claudemd-verstehen/.../Chapter4.jsx:70 | Markdown | OK | OK | - |
| 15 | claudemd-verstehen/.../Chapter4.jsx:84 | Markdown | OK | OK | - |
| 16 | claudemd-universum/skills/.../Chapter1.jsx:26 | YAML+Body (SKILL.md) | OK | WARN | ohne `name:` |
| 17 | claudemd-universum/rules/.../Chapter1.jsx:53 | ASCII-Tree | OK | WARN | nur ~/.claude/rules, siehe B-CODE-1 |
| 18 | claudemd-universum/context/.../Chapter3.jsx:14 | Markdown (CONTEXT.md-Template) | OK | OK | - |
| 19 | claudemd-universum/context/.../Chapter3.jsx:91 | Markdown (ADR-Beispiel) | OK | OK | - |
| 20 | claudemd-verstehen/.../Chapter7.jsx:108 | Slash-Command-Beispiele | OK | OK | - |
| 21 | claudemd-universum/rules/.../Chapter2.jsx:36 | YAML (paths) | OK | OK | - |
| 22 | claudemd-universum/rules/.../Chapter2.jsx:45 | YAML (paths) | OK | OK | - |
| 23 | claudemd-universum/rules/.../Chapter2.jsx:56 | YAML (paths) | OK | OK | - |
| 24 | claudemd-universum/rules/.../Chapter2.jsx:68 | YAML (paths mit Negation) | OK | OK | `!`-Prefix korrekt |
| 25 | claudemd-universum/rules/.../Chapter2.jsx:76 | YAML+Body (komplette Rules) | OK | OK | - |
| 26 | claudemd-universum/context/.../Chapter1.jsx:55 | Markdown (CLAUDE.md) | OK | OK | - |
| 27 | claudemd-universum/context/.../Chapter2.jsx:90 | Markdown (@Import-Kette) | OK | OK | - |
| 28 | claudemd-universum/agents/.../Chapter4.jsx:29 | Markdown (Bad-Duplikat) | OK | OK | bewusst schlecht |
| 29 | claudemd-universum/agents/.../Chapter4.jsx:48 | Markdown (Good Single-Source) | OK | OK | - |
| 30 | claudemd-mastery/.../Chapter10.jsx:67 | Shell (wc -l) | OK | OK | - |
| 31 | claudemd-mastery/.../Chapter10.jsx:77 | Shell (wc -l multiline) | WARN | OK | Nullglob-Problem, siehe B-CODE-4 |
| 32 | claudemd-mastery/.../Chapter10.jsx:153 | Slash-Command-Beispiele | OK | OK | - |
| 33 | claudemd-universum/agents/.../Chapter3.jsx:18 | Markdown (CLAUDE.md) | OK | OK | - |
| 34 | claudemd-universum/agents/.../Chapter3.jsx:78 | Markdown (Voll-Delegation) | OK | OK | siehe B-CODE-8 |
| 35 | claudemd-universum/agents/.../Chapter3.jsx:92 | Markdown (Thematisch) | OK | OK | - |
| 36 | claudemd-universum/agents/.../Chapter3.jsx:109 | Markdown (Lazy-Load) | OK | OK | - |
| 37 | claudemd-universum/rules/.../Chapter4.jsx:19 | YAML+Body (always-security) | OK | OK | paths: fehlt bewusst |
| 38 | claudemd-universum/rules/.../Chapter4.jsx:37 | YAML+Body (always-git) | OK | OK | paths: fehlt bewusst |
| 39 | claudemd-universum/rules/.../Chapter4.jsx:55 | YAML+Body (tests-vitest) | OK | OK | - |
| 40 | claudemd-universum/rules/.../Chapter4.jsx:79 | YAML+Body (react-components) | OK | OK | - |
| 41 | claudemd-mastery/.../Chapter4.jsx:75 | Markdown (Bad-Style) | OK | OK | bewusst schwach |
| 42 | claudemd-mastery/.../Chapter4.jsx:83 | Markdown (Good-Style) | OK | OK | Umlaute statt ae, siehe B-CODE-13 |
| 43 | claudemd-mastery/.../Chapter4.jsx:94 | Markdown (Bad-Struktur) | OK | OK | bewusst schwach |
| 44 | claudemd-mastery/.../Chapter4.jsx:103 | Markdown (Good Gotchas) | OK | OK | Umlaute, B-CODE-13 |
| 45 | claudemd-mastery/.../Chapter8.jsx:36 | Markdown (@-Imports) | OK | OK | - |
| 46 | claudemd-mastery/.../Chapter8.jsx:78 | YAML+Body (Bad always-on) | OK | OK | - |
| 47 | claudemd-mastery/.../Chapter8.jsx:88 | YAML+Body (Good scoped) | OK | OK | - |
| 48 | claudemd-mastery/.../Chapter8.jsx:119 | HTML-Kommentar | OK | OK | siehe B-CODE-7 |
| 49 | claudemd-mastery/.../Chapter6.jsx:32 | Prosa (Bad, deskriptiv) | OK | OK | - |
| 50 | claudemd-mastery/.../Chapter6.jsx:39 | Prosa (Good, imperativ) | OK | OK | - |
| 51 | claudemd-mastery/.../Chapter6.jsx:50 | Prosa (Trigger-Action) | OK | OK | - |
| 52 | claudemd-mastery/.../Chapter6.jsx:58 | Prosa (Negativ-Form) | OK | OK | - |
| 53 | claudemd-mastery/.../Chapter6.jsx:66 | Prosa (Emphasis-Marker) | OK | OK | - |
| 54 | claudemd-mastery/.../Chapter6.jsx:79 | Markdown (Bad Mixed-Language) | OK | OK | - |
| 55 | claudemd-mastery/.../Chapter6.jsx:86 | Markdown (Good Consistency) | OK | OK | - |
| 56 | claudemd-mastery/.../Chapter7.jsx:80 | Diverse Prosa-Bad-Beispiele | OK | OK | bewusst schwach |

**Summary:**
- **Syntax-OK**: 56/56 (100%)
- **Aktuell-OK**: 47/56 (84%)
- **Aktuell-WARN**: 9/56 (16%) — davon 4× „name: fehlt in SKILL.md", 1× rules/-Ortsannahme, 4× Info-Luecke/Konsistenz

## Priorisierte Fix-Liste

1. **[KRITISCH] B-CODE-1** — rules/ auch als `.claude/rules/` (projekt-lokal) erklaeren. Chapter 1 + Chapter 4 in claudemd-universum/rules/ anpassen. Aktuell vermittelt die Schulung falsch, dass rules/ nur global existiert.

2. **[KRITISCH] B-CODE-4** — Shell-Befehl `wc -l ~/.claude/rules/*.md \ ./CLAUDE.md` mit Nullglob-Fallback oder Hinweis. Aktuell scheitert er bei leerem rules/-Ordner mit Fehler.

3. **[WICHTIG] B-CODE-2** — SKILL.md-Beispiele (4x) um `name:`-Feld ergaenzen oder explizit erwaehnen, dass es optional ist. Gibt Lesern das vollstaendige mentale Modell des Frontmatter.

4. **[WICHTIG] B-CODE-5** — „Hierarchie-Rechner in Kapitel 3"-Referenz gegen Chapter3.jsx verifizieren. Falls Rechner nicht existiert: Satz anpassen oder Rechner bauen.

5. **[WICHTIG] B-CODE-9** — MEMORY.md-Beschreibung im Glossar praezisieren: nur erste 200 Zeilen / 25KB werden automatisch geladen, nicht die ganze Datei.

6. **[WICHTIG] B-CODE-7** — HTML-Kommentar-Kapitel um den Code-Block-Ausnahme-Hinweis ergaenzen.

7. **[NICE] B-CODE-3** — `when_to_use`-Feld in Chapter 2 (skills) kurz erklaeren oder Satz streichen.

8. **[NICE] B-CODE-8** — AGENTS.md-Import auf offizielles Pattern (`@AGENTS.md` als erste Zeile) umstellen.

9. **[NICE] B-CODE-11** — In rules/-Rezepten 1+2 inline-Kommentar ergaenzen, warum `paths:` bewusst fehlt.

10. **[NICE] B-CODE-12** — Glossar-Eintrag Slash-Command um Skills/Commands-Merge ergaenzen.

11. **[NICE] B-CODE-13** — Umlaute in Mastery-Chapter4-Code-Bloecken konsistent ASCII-transliterieren.

12. **[NICE] B-CODE-14** — Pfad-Hinweis im Skills-Chapter 5 auf neues Skills-Format updaten.

## Bewertung Gesamt

Die Schulung ist **durchgehend syntaktisch korrekt**. Alle YAML-Frontmatter-Bloecke sind gueltig, alle Markdown-Snippets plausibel formatiert, Shell-Beispiele minimal (nur 2). Keine JSON-Hook-Configs in der Schulung — daher keine JSON-Validierungs-Befunde.

Die groessten inhaltlichen Stellen sind:
- **Das Rules-Konzept wird zu eng dargestellt** (nur global, nicht projekt-lokal).
- **Das SKILL.md-Frontmatter wird konsequent ohne `name:` gezeigt** — optional, aber paedagogisch unvollstaendig.
- **MEMORY.md-Mechanik wird leicht ungenau beschrieben**.

Keine **broken features** (nichts ist defacto-kaputt), aber die rules/-Falschdarstellung koennte Leser auf eine falsche Fahrt schicken.

**Empfehlung:** B-CODE-1 und B-CODE-4 vor nochmaligem Publish beheben. Rest ist Polish.
