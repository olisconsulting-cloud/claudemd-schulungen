# Hub-Seite + De-Personalisierung — Session Prompt fuer Claude Code
## Kopiere den Prompt unten und fuege ihn als erste Nachricht in eine neue Claude-Code-Session ein
---

```
Du arbeitest am CLAUDE.md-Schulungs-Projekt (C:\Users\olisc\Claude\Schulungen\).
Lies ZUERST die Datei Schulungen/README.md — sie beschreibt das Ecosystem aus
drei Schulungs-Familien (mastery, verstehen, universum mit 5 Unterseiten).

## Task: Zentrale Hub-Seite bauen + komplette De-Personalisierung

### Was ist der Hub?
Aktuell gibt es 7 eigenstaendige Vite-Projekte, die alle separat gebaut und per
`dist/index.html` geoeffnet werden muessen. Cross-Links zwischen den Projekten
existieren, aber es gibt keinen gemeinsamen Startpunkt. Ziel: Eine neue Uebersichts-
Seite `Schulungen/hub/` im gleichen Design, die alle 7 Schulungen vorstellt,
einordnet und verlinkt — der einzige Startpunkt, den ein Neu-Einsteiger braucht.

Gleichzeitig: Alle personalisierten Verweise raus. Aktuell steht an vielen Stellen
"I.O.R.Solutions™", "Olivers Praxis", "Olivers Claude-Setup", "Olivers eigene".
Das muss raus, damit das Material generisch fuer jeden Einsteiger taugt.

### Was BEREITS EXISTIERT (~80% — nicht neu bauen!)

LIES DIESE DATEIEN ZUERST vor jeder Aenderung:

1. `Schulungen/README.md` — Top-Level-Uebersicht (86 Zeilen, COMPLETE)
   - Tabelle aller 7 HTMLs mit Themen und Build-Groessen
   - Verlinkungs-Matrix zwischen den Projekten
   - Design-DNA und Chronik
   - Integration: Wichtigste Info-Quelle fuer Hub-Content

2. `Schulungen/claudemd-mastery/` — Pro-Schulung (10 Kapitel + Cheatsheet + Sources)
   - `src/components/Nav.jsx` (~16 Zeilen): Nav-Muster mit sticky progress + back-link
   - `src/components/Hero.jsx` (~60 Zeilen): Hero-Muster mit TOC-Grid
   - `src/components/Footer.jsx` (~18 Zeilen): enthaelt "I.O.R.Solutions™" — MUSS RAUS
   - `src/styles.css` (~930 Zeilen): Design-System, wird wiederverwendet
   - `src/components/chapters/Chapter7.jsx` (~71): "Olivers eigener Praxis" — MUSS RAUS
   - `src/components/chapters/Chapter8.jsx` (~49): "aus Olivers Praxis" — MUSS RAUS
   - `src/components/chapters/Chapter10.jsx` (~164): "Olivers Claude-Setup" — MUSS RAUS

3. `Schulungen/claudemd-verstehen/` — Einsteiger-Schulung (7 Kapitel + Glossar)
   - `src/components/Footer.jsx`: enthaelt "I.O.R.Solutions™" — MUSS RAUS
   - Gleicher Aufbau wie mastery

4. `Schulungen/claudemd-universum/` — 5 Unterseiten (rules, skills, context, references, agents)
   - Jede mit eigenem Nav/Hero/Footer im gleichen Muster
   - Alle 5 Footer.jsx: "I.O.R.Solutions™" — MUSS RAUS
   - `universum/skills/src/components/chapters/Chapter1.jsx` (3x), Chapter2.jsx (1x),
     Chapter5.jsx (4x) enthalten "Olivers" oder "I.O.R.Solutions" — MUSS RAUS

5. `Schulungen/claudemd-mastery/vite.config.js` — Build-Konfiguration
   - Nutzt `vite-plugin-singlefile` fuer Standalone-HTML-Build
   - Integration: Hub-Projekt muss gleiche Config nutzen

6. Bisheriger Verlinkungs-Stil (pfad-Konvention):
   - Von Mastery zu Einsteiger: `../../claudemd-verstehen/dist/index.html`
   - Von Mastery zu Universum: `../../claudemd-universum/<unterseite>/dist/index.html`
   - Vom Hub aus (neu): `../<ordnername>/dist/index.html`

### Was FEHLT (dein Job — 3 Luecken schliessen)

**Luecke 1: Hub-Projekt neu anlegen**
- Aktueller Zustand: Es gibt keinen zentralen Startpunkt. Nutzer muessen wissen,
  welche der 7 dist/index.html sie als erstes oeffnen sollen.
- Entry: Neues Vite-Projekt unter `Schulungen/hub/` anlegen — Struktur wie mastery
  (package.json, vite.config.js, index.html, src/main.jsx, src/App.jsx, src/styles.css,
  src/components/). Build-Output `dist/index.html`.
- Ansatz: Hero mit klarer Willkommens-Botschaft + Entscheidungshilfe ("Bist du
  Einsteiger? -> verstehen. Entwickler? -> mastery. Spezial-Thema? -> universum").
  Dann eine klar strukturierte Uebersicht mit 7 Karten (je eine pro Schulung),
  gruppiert in drei Spalten: Einsteiger / Pro / Vertiefung. Jede Karte mit Titel,
  Zielgruppe, Anzahl Kapitel, Lesezeit, "Oeffnen"-Button.
  Footer mit kurzer Erklaerung und Credits (neutral, ohne Personal-Brand).

**Luecke 2: Alle personalisierten Verweise durch generische Alternativen ersetzen**
- Aktueller Zustand: 19 Treffer in 13 Dateien mit "I.O.R.Solutions™", "Olivers",
  "Oliver", "Lotus Ion", "Phi", "IORS".
- Entry: Systematisch pro Datei vorgehen. Footer-Texte werden zu neutralem
  Brand-Marker (Vorschlag: "CLAUDE.md Schulung" ohne TM, oder komplett ohne
  Brand, nur mit Version und Stand). Kapitel-Verweise auf "Olivers Praxis"
  werden zu "aus der Praxis" oder "aus echten Projekten". "Olivers Claude-Setup"
  wird zu "einem Claude-Setup" oder "dem /claudemd-optimize-Skill, den du dir
  selbst anlegen kannst".
- Ansatz: Globale Grep nach den 6 Kernbegriffen (I.O.R.Solutions, Phi, Lotus,
  Oliver, olisconsulting, IORS). Jeden Treffer pruefen und durch generische
  Formulierung ersetzen. WICHTIG: Keine Inhalte streichen — nur Personen-/Brand-
  Bezuege neutralisieren, Fakten bleiben.

**Luecke 3: Hub von den 7 Bestandsschulungen aus verlinken**
- Aktueller Zustand: Mastery verlinkt auf Einsteiger + Universum. Einsteiger
  verlinkt auf Mastery. Universum-Seiten verlinken auf Mastery und Geschwister.
  Niemand verlinkt auf den Hub (weil er noch nicht existiert).
- Entry: In jeder der 7 Nav-Dateien (`*/src/components/Nav.jsx`) einen
  "Zur Uebersicht"- oder "Hub"-Link hinzufuegen, der auf `../../hub/dist/index.html`
  (bzw. `../../../hub/dist/index.html` bei Universum-Seiten) zeigt.
- Ansatz: Minimaler Eingriff — bei Mastery und Verstehen sind schon zwei Elemente
  in der Nav (progress + back-link). Einen dritten Link links neben dem Brand
  hinzufuegen: "← Uebersicht". Dann alle 7 Projekte neu bauen.

### Constraints
- Sprache: Deutsch (alle Schulungs-Texte sind bereits Deutsch)
- Design: Gleiches Design-System wie die 7 Bestandsseiten — Fraunces + Inter +
  JetBrains Mono, Amber-Akzent auf Dunkelmodus. `src/styles.css` aus mastery
  1:1 ins Hub-Projekt kopieren, nur minimal ergaenzen fuer Hub-spezifische
  Karten-Grid.
- Keine neuen Dependencies — nur React 18, Vite 5, vite-plugin-singlefile
- Hub muss wie die anderen Projekte per Doppelklick auf `dist/index.html`
  laufen (standalone, Single-File-Build)
- Keine personalisierten Namen im Hub — dieser ist per Definition neutral
- Bei Ersetzungen den Bedeutungs-Gehalt erhalten: "Olivers eigene Praxis"
  heisst "aus der Praxis bei der Arbeit mit Claude Code" — nicht ersatzlos streichen
- Pre-Decision-Protokoll bei der Wahl der Hub-Struktur: drei Varianten
  (Linear-Scroll, Tab-Navigation, Karten-Grid) kurz abwaegen, Empfehlung
  begruenden, bevor du bauest

### Workflow
1. Lies `Schulungen/README.md` + die 3 erwaehnten `Nav.jsx`-Beispiele
   vollstaendig, bevor du planst
2. Pre-Decision-Protokoll: 3 Hub-Strukturen abwaegen, riskanteste Annahme invertieren
3. Luecke 2 (De-Personalisierung) zuerst — das ist mechanisch und reduziert
   spaeteren Merge-Aufwand. Globales Grep, Liste aller Treffer, dann sequenziell
   ersetzen. Zwischenstand bauen und pruefen.
4. Luecke 1 (Hub) — Scaffold, Inhalt, Build, Smoke-Test
5. Luecke 3 (Rueck-Verlinkung) — in allen 7 Nav-Dateien ergaenzen, alle 7
   Projekte neu bauen
6. Abschluss-Build aller 8 Projekte (7 bestehende + hub), alle dist/index.html
   per curl oder Read auf Integritaet pruefen
7. `Schulungen/README.md` aktualisieren: Hub als neuen Eintrag, Verlinkungs-Matrix
   erweitern, Chronik-Eintrag "2026-04-XX: Hub + De-Personalisierung"

### Verification
- `ls C:/Users/olisc/Claude/Schulungen/hub/dist/index.html` zeigt die Datei
- `grep -rE "I\.O\.R\.Solutions|Olivers|Lotus Ion|Phi (Design|Blueprint)" C:/Users/olisc/Claude/Schulungen --include="*.jsx"` liefert 0 Treffer
- `ls C:/Users/olisc/Claude/Schulungen/*/dist/index.html C:/Users/olisc/Claude/Schulungen/claudemd-universum/*/dist/index.html` zeigt 8 Dateien
- `grep -o "href=\"[^\"]*hub[^\"]*\"" C:/Users/olisc/Claude/Schulungen/claudemd-mastery/dist/index.html` zeigt mindestens 1 Hub-Link
- Oeffnen von `hub/dist/index.html` im Browser: alle 7 Zielseiten sind ueber die Hub-Karten erreichbar
- `grep -c "\"Olivers\"" C:/Users/olisc/Claude/Schulungen/claudemd-mastery/src/components/chapters/Chapter10.jsx` = 0

### Was du NICHT tun darfst
- NICHT Inhalte streichen, nur weil sie personalisiert klingen — ersetzen,
  nicht loeschen. Die Fachlichkeit bleibt komplett erhalten.
- NICHT den Design-System-Code in `styles.css` vaendern, der ausserhalb des
  Hub-Projekts liegt — jedes der 7 Bestandsprojekte hat seine eigene Kopie,
  die bleibt. Nur Nav-Dateien werden um einen Hub-Link ergaenzt.
- NICHT neue Dependencies einfuehren (kein Tailwind, kein Next.js, kein React Router)
- NICHT den `vite-plugin-singlefile`-Ansatz brechen — jedes Projekt bleibt
  standalone-HTML-tauglich
- NICHT die Ordnerstruktur der 7 Bestandsprojekte veraendern
- NICHT Commit-Messages auf Englisch schreiben (Projekt-Konvention: Deutsch)
- NICHT den Hub in eines der bestehenden Projekte integrieren — er ist ein
  eigenstaendiges 8. Vite-Projekt
- NIEMALS .env, Secrets, API-Keys committen (auch wenn hier keine existieren)
- NICHT --no-verify oder andere Hook-Bypaesse beim Commit nutzen
```
