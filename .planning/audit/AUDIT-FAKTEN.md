# AUDIT-FAKTEN — Quellen-Check

Datum: 2026-04-20
Auditor: Claude Opus 4.7 (1M Context)

## Methode

- Aussagen-Liste aus Hero.jsx, Chapter2.jsx, Chapter3.jsx, Chapter4.jsx (claudemd-mastery)
  und Chapter3.jsx (claudemd-verstehen) extrahiert.
- Sources.jsx komplett gelesen (18 URLs, 5 Kategorien).
- Stichprobe von 10 Quellen per WebFetch verifiziert — Fokus auf die mit numerischen/faktischen
  Behauptungen (arxiv, Anthropic memory, Anthropic context-window, Anthropic best-practices,
  HumanLayer, lakshminp, mindwiredai-5-rules, mindwiredai-boris-cherny, shareuhack, turbodocx,
  GitHub Issue #32193).
- Abgleich: VERIFIZIERT / ABWEICHEND / NICHT-VERIFIZIERBAR / FEHLEND.

---

## Aussagen-Liste

| # | Aussage (kurz) | Datei:Zeile | Zitierte Quelle | Status |
|---|---|---|---|---|
| 1 | 35% des Context-Windows bei dokumentiertem Entwickler belegt bevor erste User-Message | Hero.jsx:31–36 | blog.lakshminp · April 2026 | VERIFIZIERT |
| 2 | 69.200 Tokens Overhead durch unkuratiertes CLAUDE.md | Hero.jsx:33 | blog.lakshminp · April 2026 | VERIFIZIERT |
| 3 | Jaroslawicz-Studie: 20 LLMs gegen 500 Instructions | Ch2.jsx:135–136 | arxiv 2507.11538 | VERIFIZIERT |
| 4 | Juli 2025 als Veröffentlichungsdatum | Ch2.jsx:137 + Sources.jsx:15 | arxiv 2507.11538 | VERIFIZIERT (arxiv-ID 2507 = Juli 2025) |
| 5 | Claude Sonnet 4 Decay-Kurve: 100/98.0/94.4/77.2/42.9 bei 10/50/100/250/500 Instructions | Ch2.jsx:22 | Jaroslawicz | NICHT-VERIFIZIERBAR (arxiv-Abstract liefert nur Max-Wert 68% bei 500; Einzel-Modell-Werte nicht im Abstract, ggf. im Full Paper) |
| 6 | Claude Opus 4 Decay-Kurve: 100/100/94.6/67.9/44.6 | Ch2.jsx:32 | Jaroslawicz | NICHT-VERIFIZIERBAR (siehe #5) |
| 7 | Sonnet 4.6 und Opus 4.7 sind "geschätzt" — ehrlich als Extrapolation gekennzeichnet | Ch2.jsx:41,50 + 146–154 | Eigene Schätzung | VERIFIZIERT (Content flaggt selbst als Schätzung) |
| 8 | Anthropic-Zitat "target under 200 lines per CLAUDE.md file. Longer files consume more context and reduce adherence." | Ch2.jsx:202–205 | code.claude.com/docs/en/memory | VERIFIZIERT (Wortlaut exakt gefunden) |
| 9 | "Every additional instruction slightly degrades compliance with every other instruction." | Ch2.jsx:224–227 | blog.lakshminp · April 2026 | NICHT-VERIFIZIERBAR (Phrase nicht in den WebFetch-Auszügen gefunden — möglich, aber nicht belegt) |
| 10 | ETH-Zürich-Benchmark: 1.188 Runs über Haiku, Sonnet, Opus | Ch2.jsx:207–209 | "ETH-Studie" (nicht in Sources.jsx!) | VERIFIZIERT via lakshminp (Zweitquelle): "A separate benchmark of 1,188 runs across Haiku, Sonnet, and Opus" |
| 11 | Auto-generierte Files: −3% Task-Success, +20% Inference-Kosten, 2–4 zusätzliche Reasoning-Steps | Ch2.jsx:213–216 | ETH-Studie (implizit via lakshminp) | ABWEICHEND (lakshminp bestätigt NUR "+20% inference cost" und "reduce task success rates" generisch — die konkreten −3% und "2–4 Reasoning-Steps" sind NICHT in lakshminp und nicht im Sources-Kanon) |
| 12 | "Leere CLAUDE.md war im Durchschnitt der beste Baseline-Zustand" | Ch2.jsx:209–211 | ETH-Studie | VERIFIZIERT via lakshminp: "an empty CLAUDE.md scored best overall" |
| 13 | Post-it-Metapher: ~150–200 Notizen gesamt | Ch2.jsx:245 | Community-Schätzung | VERIFIZIERT (HumanLayer: "Frontier thinking LLMs can follow ~150-200 instructions with reasonable consistency"; shareuhack: "reliable instruction-following upper limit is around 150-200") |
| 14 | "Claude Code selbst belegt ~50 [Notizen]" | Ch2.jsx:246 | Community | VERIFIZIERT (HumanLayer: "Claude Code's system prompt already contains approximately 50 instructions") |
| 15 | Hierarchie: globale + rules + projekt + subdir CLAUDE.md werden aneinandergehängt | Ch3.jsx:41–55 | Anthropic-Docs | VERIFIZIERT ("All discovered files are concatenated into context rather than overriding each other") |
| 16 | `/compact` re-injected Projekt-Root-CLAUDE.md, aber nicht Subdir-Files | Ch3.jsx:101–108 | Anthropic-Docs | VERIFIZIERT ("Project-root CLAUDE.md survives compaction: after /compact, Claude re-reads it from disk… Nested CLAUDE.md files in subdirectories are not re-injected automatically") |
| 17 | Rules ohne `paths:` sind always-on | Ch3.jsx:111–118 | Anthropic-Docs | VERIFIZIERT ("Rules without a `paths` field are loaded unconditionally and apply to all files") |
| 18 | Boris Cherny Workflow ~100 Zeilen, "Every line earns its place" | Verstehen/Ch3.jsx:307–309 | mindwiredai März 2026 | VERIFIZIERT ("His CLAUDE.md file is only about 2,500 tokens (~100 lines)" + Phrase "Because every line earns its place" wörtlich gefunden) |
| 19 | Anthropic-Maximum: 200 Zeilen offiziell empfohlen | Ch2.jsx:185–188 | code.claude.com/docs/en/memory | VERIFIZIERT |
| 20 | Sweet-Spot 60–100 Zeilen (Boris-Cherny-Workflow) | Ch2.jsx:181–184 | Boris Cherny via mindwiredai | VERIFIZIERT (~100 Zeilen bei Boris) |
| 21 | Zone 500+: ~30–50% Compliance — "leeres File wäre besser" | Ch2.jsx:195–198 | Jaroslawicz | ABWEICHEND (arxiv-Abstract sagt "68% accuracy at max density of 500 instructions" als bestes Frontier-Modell — nicht 30–50%. Die 30–50%-Zahl könnte nur für schwächere LLMs gelten; Content impliziert aber Claude) |
| 22 | MEMORY.md: "first 200 lines or 25KB" werden geladen | (implizit via context-window) | Anthropic-Docs | VERIFIZIERT (Memory-Doc: "The first 200 lines of MEMORY.md, or the first 25KB, whichever comes first") |
| 23 | Context Window = 200.000 Tokens | (nicht direkt zitiert, aber implizit in Hero.jsx 35%/69.2k) | Anthropic context-window | VERIFIZIERT (context-window-Simulator: `const MAX = 200000`) |
| 24 | HTML-Kommentare `<!-- -->` werden beim Laden entfernt | Ch4.jsx:32 (Prinzip 8) | Anthropic-Docs | VERIFIZIERT ("Block-level HTML comments… are stripped before the content is injected into Claude's context") |
| 25 | Issue #32193 — "Claude violates its own mandatory instructions" | Sources.jsx:34 | github.com/anthropics/claude-code | VERIFIZIERT (Issue existiert, offen, Titel: "Claude violates its own mandatory CLAUDE.md instructions with no enforcement mechanism") |

---

## Befunde

### B-FAKT-1 [KRITISCH] Harte Zahlen zur ETH-Studie nicht durch Quelle gedeckt

**Content-Aussage (Chapter2.jsx:213–216):**
> „Auto-generierte Files (z.B. aus einem naiven /init) kosten im Schnitt: **−3% Task-Success,
> +20% Inference-Kosten, 2–4 zusätzliche Reasoning-Steps.** Gegen *gar kein* File."

**Zitierte Quelle:** „ETH-Studie" (in Sources.jsx NICHT gelistet; im README:63 wird „via lakshminp April 2026" genannt — also Sekundärreferenz)

**Quelle sagt tatsächlich (lakshminp, WebFetch-Auszug):**
> „context files — the .md files we all obsess over — tend to _reduce_ task success rates
> compared to providing no repository context at all. And they increase inference cost by over 20%."
> „A separate benchmark of 1,188 runs across Haiku, Sonnet, and Opus confirmed this. Twelve
> coding tasks. Ten instruction profiles. The result: an empty CLAUDE.md scored best overall."

**Diskrepanz:**
- „+20% inference cost" → VERIFIZIERT (leicht abweichend: lakshminp sagt „over 20%", Content sagt „+20%", ok)
- „−3% Task-Success" → FEHLT in lakshminp (nur generisch „reduce task success rates")
- „2–4 zusätzliche Reasoning-Steps" → FEHLT komplett in lakshminp
- Die ETH-Studie ist **nicht in Sources.jsx** gelistet — nur indirekt über lakshminp zitiert

**Empfehlung (3 Optionen):**
1. **Content-Fix**: Zahlen zurückfahren auf das, was lakshminp tatsächlich sagt: „+20% Inference-Kosten,
   messbar reduzierte Task-Erfolgsrate" — die unbestätigten −3% und 2–4 Steps streichen.
   *pro:* ehrlich, deckungsgleich mit Quelle. *contra:* weniger prägnant.
2. **Primärquelle nachliefern**: ETH-Zürich-Studie direkt verlinken (falls auffindbar) und in
   Sources.jsx aufnehmen. *pro:* volle Deckung. *contra:* ETH-Studie-URL unbekannt — Recherche nötig.
3. **Aussage entfernen** und nur das Kernfindung „leere CLAUDE.md oft besser" stehen lassen.
   *pro:* sauber. *contra:* verliert einen starken Shock-Datenpunkt.

**Vorgeschlagene Option: 1** — Zahlen auf lakshminp-Deckung zurückfahren, bis Primärquelle
beigebracht ist. ETH-Studie in Sources.jsx aufnehmen (mindestens als „via blog.lakshminp").

---

### B-FAKT-2 [WICHTIG] Decay-Kurven-Einzelwerte (Sonnet 4, Opus 4) nicht abstract-verifizierbar

**Content-Aussage (Chapter2.jsx:22, 32):**
Konkrete Einzelwerte wie Claude Sonnet 4: 100/98.0/94.4/77.2/42.9 und
Claude Opus 4: 100/100/94.6/67.9/44.6 bei 10/50/100/250/500 Instructions.

**Zitierte Quelle:** Jaroslawicz et al. (arxiv 2507.11538)

**Quelle sagt tatsächlich:**
Das arxiv-Abstract nennt NUR aggregierte Werte („even the best frontier models only achieve
68% accuracy at the max density of 500 instructions"). Einzel-Modell-Zahlen sind im Abstract
NICHT enthalten — sie könnten im Full-PDF stehen, das wurde hier nicht abgerufen.

**Diskrepanz:**
Die Zahlen sind plausibel (Sonnet 4 bei 500 = 42.9% liegt unter dem 68%-Best-of-Frontier,
was konsistent ist), aber nicht aus dem abgerufenen Auszug direkt belegbar.

**Empfehlung:**
1. **Primärquelle verifizieren**: Full-PDF des arxiv-Papers oeffnen und die exakten Claude-Sonnet-4-
   und Opus-4-Werte querchecken. Falls bestaetigt — alles gut. Falls abweichend — korrigieren.
2. Falls Werte nicht im Paper: Footnote „Kurven-Werte aus Appendix B / Tabelle X" ergaenzen,
   um die Nachpruefbarkeit zu stuetzen.

**Vorgeschlagene Option: 1** — Full-PDF-Check ist der schnellste Fix.

---

### B-FAKT-3 [WICHTIG] Zone „500+ = ~30–50% Compliance" vs. arxiv „68% bei 500"

**Content-Aussage (Chapter2.jsx:195–198):**
> „500+ | ~30–50% | Kontraproduktiv · leeres File wäre besser"

**Quelle sagt tatsächlich (arxiv):**
> „even the best frontier models only achieve 68% accuracy at the max density of 500 instructions"

**Diskrepanz:**
Der Content zeigt 30–50% bei 500+ Zeilen, arxiv nennt 68% bei 500 Instructions als Frontier-Best.
ABER: „Zeilen" in der Zonen-Tabelle ≠ „Instructions" in arxiv. Eine Zeile kann 0–2 Instructions
enthalten. Chapter2 selbst sagt „~0.6 Slots pro Zeile" (Chapter3.jsx:93). D.h. 500 Zeilen = ~300
Instructions, nicht 500 Instructions. Die Tabelle mappt also Zeilen-auf-Compliance, nicht
Instructions-auf-Compliance — und der Übergang wird nicht sauber erklärt.

**Empfehlung:**
1. **Content-Klarstellung**: Zonen-Tabelle-Footnote ergaenzen: „Die Zonen-Prozent-Werte ergeben
   sich aus Jaroslawicz-Daten + Anthropic-Empfehlung + dem 0.6-Slots-pro-Zeile-Faktor."
2. **Zahlen abgleichen**: bei 500+ Zeilen ≈ 300+ Instructions → laut arxiv-Kurve naeher an
   50–65%. Die 30–50% gelten eher fuer schwaechere Nicht-Frontier-Modelle.
3. Aussage strikt auf „ab hier dominiert Degradation die Accuracy" zurueckfahren, ohne exakte
   Prozentzahl.

**Vorgeschlagene Option: 1** — Footnote ist der kleinste Eingriff und stuetzt die Glaubwuerdigkeit.

---

### B-FAKT-4 [NICE] Lakshminp-Zitat „Every additional instruction slightly degrades compliance" nicht im Auszug gefunden

**Content-Aussage (Chapter2.jsx:225):**
> „Every additional instruction slightly degrades compliance with every other instruction."
> — blog.lakshminp.com · April 2026

**Quelle sagt tatsächlich:**
Der WebFetch-Auszug von lakshminp enthält diese Phrase nicht wörtlich. Die Kernbotschaft
(mehr Instructions → weniger Compliance) ist aber thematisch vorhanden.

**Empfehlung:**
1. **Quelle nochmal pruefen**: Volltext von lakshminp pruefen ob die Phrase exakt dort steht.
   WebFetch-Summarizer koennte sie ausgelassen haben.
2. Falls nicht: Paraphrase statt Zitat („So lakshminp sinngemaess: ...") oder Zitat entfernen.

**Vorgeschlagene Option: 1** — schnelle manuelle Pruefung.

---

### B-FAKT-5 [WICHTIG] ETH-Studie fehlt in Sources.jsx

**Content-Aussage (Chapter2.jsx:207–216):**
Die „ETH-Zürich-Benchmark-Studie (1.188 Runs)" wird prominent als eigener Datenpunkt zitiert,
mit konkreten Zahlen (−3%, +20%, 2–4 Steps).

**Sources.jsx:**
Die ETH-Studie ist **nicht** in der Quellen-Liste. README erwaehnt „via lakshminp April 2026"
— aber das macht es zu einer Sekundaerquelle.

**Diskrepanz:**
Verstoss gegen das eigene Versprechen in Sources.jsx („Nichts in dieser Schulung ist erfunden.
Jede Zahl, jedes Zitat, jede Regel hat eine überprüfbare Quelle.").

**Empfehlung:**
1. **Primaerquelle finden** (ETH-Zuerich-Benchmark-Paper/Report) und in Sources.jsx aufnehmen.
   *pro:* direkte Deckung. *contra:* Recherche.
2. **lakshminp als Quelle nennen**: Im Chapter 2 klarstellen „laut einem Bericht bei lakshminp
   basierend auf einer ETH-Benchmark" und in Sources bleibt lakshminp.
   *pro:* transparent. *contra:* eine Ebene weiter vom Primaerbeleg weg.

**Vorgeschlagene Option: 1** — ETH-Studie ist auffindbar (Stichworte: 1188 runs, Haiku Sonnet Opus,
12 tasks, 10 profiles) und gehoert als Primaerquelle rein.

---

### B-FAKT-6 [NICE] Sonnet 4.6 / Opus 4.7 Extrapolation ehrlich gekennzeichnet — gut so

**Content-Aussage (Chapter2.jsx:41–58, 146–154):**
Die Kurven fuer Sonnet 4.6 und Opus 4.7 sind als „Schaetzung" und „konservative Extrapolation"
gekennzeichnet mit ausfuehrlicher Footnote.

**Bewertung:**
VERIFIZIERT. Das ist saubere Wissenschafts-Kommunikation — die Grenzen der Evidenz werden
im UI selbst offengelegt.

**Empfehlung:** Nichts aendern. Das ist Best-Practice.

---

## URL-Erreichbarkeit

| URL | Status | Anmerkung |
|---|---|---|
| https://arxiv.org/abs/2507.11538 | 200 (erreichbar, Abstract verfuegbar) | Kern-Quelle bestaetigt |
| https://code.claude.com/docs/en/memory | 200 | Liefert wortgenaues „target under 200 lines"-Zitat |
| https://code.claude.com/docs/en/best-practices | 200 | „Would removing this cause Claude to make mistakes?" — wortgenau vorhanden |
| https://code.claude.com/docs/en/context-window | 200 | MAX=200000, System-Prompt=4200, Auto-Memory=680 Tokens |
| https://code.claude.com/docs/en/hooks | NICHT GEPRUEFT | |
| https://code.claude.com/docs/en/skills | NICHT GEPRUEFT | |
| https://www.humanlayer.dev/blog/writing-a-good-claude-md | 200 | 150–200 Instructions + „< 300 lines is best" bestaetigt |
| https://blog.lakshminp.com/p/claude-md-best-practices | 200 | 35% / 69.200 Tokens + 1.188 Runs bestaetigt |
| https://www.shareuhack.com/en/posts/claude-code-claude-md-setup-guide-2026 | 200 | 150–200 Instructions bestaetigt |
| https://www.turbodocx.com/blog/how-to-write-claude-md-best-practices | 200 | „Every line must earn its place" bestaetigt |
| https://mindwiredai.com/2026/03/25/claude-code-creator-workflow-claudemd/ | 200 | „~100 lines" + „every line earns its place" bestaetigt |
| https://mindwiredai.com/2026/04/05/5-rules-claude-md-smarter/ | 200 | 5 Regeln + „under 300 lines" bestaetigt |
| https://www.mindstudio.ai/blog/claude-code-skills-code-scripts-vs-markdown-instructions/ | NICHT GEPRUEFT | |
| https://joseparreogarcia.substack.com/p/how-claude-code-rules-actually-work | NICHT GEPRUEFT | |
| https://github.com/anthropics/claude-code/issues/32193 | 200 | Issue offen, Titel bestaetigt |
| https://github.com/abhishekray07/claude-md-templates | NICHT GEPRUEFT | |
| https://codewithmukesh.com/blog/anatomy-of-the-claude-folder/ | NICHT GEPRUEFT | |
| https://psantanna.com/claude-code-my-workflow/workflow-guide.html | NICHT GEPRUEFT | |
| https://learnwithhasan.com/claude-code-guide/ | NICHT GEPRUEFT | |

**Anmerkung:** 18 Quellen gesamt in Sources.jsx, davon 11 stichprobenartig geprueft.
Alle geprueften URLs sind erreichbar (200 OK). Keine 404s in der Stichprobe.

---

## Priorisierte Fix-Liste

1. **[KRITISCH]** Die Zahlen „−3% Task-Success" und „2–4 zusätzliche Reasoning-Steps" in
   Chapter2.jsx:213–216 sind nicht durch die zugaengliche Sekundaerquelle (lakshminp) gedeckt.
   Entweder Primaerquelle (ETH-Studie) beibringen und in Sources.jsx aufnehmen, oder Zahlen
   auf das reduzieren was lakshminp wirklich sagt („+20% Inference-Kosten, reduzierte Erfolgs-
   rate").

2. **[KRITISCH]** ETH-Studie fehlt komplett in Sources.jsx, obwohl sie ein prominenter Datenpunkt
   in Chapter 2 ist. Das widerspricht dem Versprechen in Sources.jsx selbst („Jede Zahl hat
   eine überprüfbare Quelle."). → ETH-Studie oder lakshminp als Zwischenquelle einfuegen.

3. **[WICHTIG]** Einzel-Modell-Decay-Werte (Sonnet 4, Opus 4) in Chapter 2 gegen arxiv-Full-PDF
   querchecken — Abstract liefert diese Einzelwerte nicht. Entweder bestaetigen oder Quelle
   ergaenzen.

4. **[WICHTIG]** Zonen-Tabelle (Chapter 2) impliziert „Zeilen = Instructions", aber 500 Zeilen
   ≠ 500 Instructions. Footnote oder kurze Erlaeuterung zum 0.6-Slots-pro-Zeile-Faktor ergaenzen.

5. **[NICE]** Lakshminp-Zitat „Every additional instruction slightly degrades…" wortwoertlich
   im Quell-Volltext pruefen oder zu Paraphrase umschreiben.

6. **[NICE]** 7 der 18 Quellen wurden nicht geprueft (Anthropic Hooks, Skills, mindstudio.ai,
   joseparreogarcia, 3 x „Beispiele aus der Wildbahn", abhishekray07-Templates). Falls
   Vollstaendigkeit wichtig ist: nachlegen. Falls nur numerische Behauptungen relevant sind:
   Stichprobe reicht.

---

## 5-Zeilen-Resuemee

1. **Die Kern-Behauptungen stehen fest:** 35% Context / 69.200 Tokens (lakshminp), 20 LLMs gegen
   500 Instructions (arxiv), „target under 200 lines" (Anthropic), 150–200 Instructions-Budget
   (HumanLayer + shareuhack), Boris Cherny ~100 Zeilen (mindwiredai) — alle wortgenau oder
   semantisch exakt belegt.
2. **Ein kritisches Loch:** Die ETH-Studie mit −3% Success und 2–4 Reasoning-Steps ist NICHT in
   Sources.jsx gelistet und die spezifischen Zahlen sind in lakshminp (der einzigen verlinkten
   Zweitquelle) nicht auffindbar — das muss gefixt werden.
3. **Ein weiteres Loch:** Die Einzel-Decay-Werte fuer Sonnet 4 und Opus 4 (42.9%, 44.6% usw.)
   stehen im arxiv-Abstract nicht — sind vermutlich im Paper-Full-Text, sollte aber verifiziert
   werden.
4. **URL-Erreichbarkeit:** Alle 11 stichprobenartig geprueften URLs liefern 200 OK. Keine toten
   Links in der Stichprobe.
5. **Empfehlung:** Zwei Primaer-Fixes (ETH-Quelle + arxiv-Einzelwerte verifizieren) loesen ~80%
   des Glaubwuerdigkeits-Risikos. Der Rest ist Feinschliff (Zonen-Tabelle-Footnote, lakshminp-
   Zitat pruefen). Die Schulung ist insgesamt gut recherchiert — nicht erfunden, aber an 2–3
   Stellen zu knapp zitiert.
