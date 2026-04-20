# AUDIT-HUB — Hub-Metadaten vs. Realitaet

Datum: 2026-04-19
Quelle: `hub/src/components/HubGrid.jsx` (7 Karten)

## Methode

- Kapitel-Anzahl: `ls $proj/src/components/chapters/Chapter*.jsx | wc -l`
- Wortzahl: Alle `src/components/**.jsx` zusammen, JSX-Tags + Code-Bloecke + Pre-Bloecke entfernt, dann tokenisiert.
  Konservative Schaetzung — die wirkliche Wortzahl liegt etwas hoeher als hier angegeben (Aufschlag ca. 10-20% fuer
  inline-Strings, die der Regex faelschlich strippt).
- Lesezeit-Faustregel im Prompt: 1.000 Woerter = 4 Min (= 250 WPM, schnell).
  Realistisch fuer technischen Schulungs-Text: 200 WPM. Bei interaktiven Bloecken
  (Chart, Accordion, Hierarchie-Rechner) +30% Aufschlag.

## Befund-Tabelle

| Karte | Kapitel-Hub | Kapitel-Real | OK? | Lesezeit-Hub | Wortzahl | Real (200 WPM +30%) | Diff |
|---|---|---|---|---|---|---|---|
| verstehen | 7 + Glossar | 7 + Glossar (15 Eintraege) | OK | 35 Min | ~2.958 | ~19 Min | **-16 Min** |
| mastery | 10 + Cheatsheet + 18 Quellen | 10 + Cheatsheet (118 Z.) + 18 Quellen | OK | 75 Min | ~2.791 | ~18 Min | **-57 Min** |
| rules | 4 | 4 | OK | 20 Min | ~772 | ~5 Min | -15 Min |
| skills | 5 | 5 | OK | 25 Min | ~1.016 | ~7 Min | -18 Min |
| context | 3 | 3 | OK | 15 Min | ~745 | ~5 Min | -10 Min |
| references | 3 | 3 | OK | 15 Min | ~572 | ~4 Min | -11 Min |
| agents | 4 | 4 | OK | 20 Min | ~773 | ~5 Min | -15 Min |

## Befunde im Detail

### B-HUB-1 [WICHTIG] — Lesezeiten systematisch ueberhoeht

Alle 7 Karten geben Lesezeiten an, die zwischen 2x und 4x ueber der konservativ
geschaetzten realen Lesezeit liegen. Selbst mit grosszuegigem Schulungs-Aufschlag
(x2 fuer Verstehen/Reflexion/Beispiele durchspielen) bleiben die Hub-Werte hoch:

- verstehen: real ~19 Min, plus Reflexionspuffer x2 = 38 Min → Hub 35 Min ist **plausibel**
- mastery: real ~18 Min, plus Reflexion + Hierarchie-Rechner + Decay-Chart x2 = 36 Min → Hub 75 Min ist **deutlich zu hoch**
- rules: real ~5 Min, x2 = 10 Min → Hub 20 Min ist hoch, aber im Rahmen
- skills: real ~7 Min, x2 = 14 Min → Hub 25 Min ist hoch
- context: real ~5 Min, x2 = 10 Min → Hub 15 Min ist im Rahmen
- references: real ~4 Min, x2 = 8 Min → Hub 15 Min ist hoch
- agents: real ~5 Min, x2 = 10 Min → Hub 20 Min ist hoch

**Risiko**: Leser klickt auf "ca. 75 Min" und gibt nach 25 Min auf, weil er denkt
"da kommt noch viel mehr". Vertrauensschaden. Umgekehrt: 35 Min angekuendigt, nach
20 Min fertig — wirkt unprofessionell.

**Empfehlung — drei Optionen:**

1. **Lesezeiten reduzieren** auf konservativ-realistische Werte:
   - verstehen: 30 Min (statt 35) — bleibt im Rahmen
   - mastery: 45 Min (statt 75) — Pro-Schulung mit interaktiven Tools rechtfertigt etwas mehr
   - rules: 15 Min, skills: 20 Min, context: 12 Min, references: 10 Min, agents: 15 Min

2. **Lesezeiten als Spanne** angeben: `25-40 Min`, `35-60 Min` etc. — kommuniziert
   die Variabilitaet zwischen Schnell-Leser und Tiefe-Leser ehrlich.

3. **Status-quo behalten und im Hub-Hero erklaeren**: "Lesezeiten konservativ
   geschaetzt mit Vertiefungs-Puffer." — dann muss niemand rechnen.

**Empfehlung**: Option 1 (reduzieren) oder Option 2 (Spannen). Praezision schlaegt
Polster. Pre-Decision-Begruendung: Wer sich auf Schulungs-Material einlaesst,
will Verlaesslichkeit im Erwartungsmanagement, nicht Sicherheit-durch-Polster.

### B-HUB-2 [INFO] — Kapitel-Anzahlen passen exakt

Alle 7 Karten haben die korrekte Kapitel-Anzahl. Glossar-Erwaehnung in verstehen
und Cheatsheet/Sources-Erwaehnung in mastery sind ebenfalls korrekt. Nichts zu fixen.

### B-HUB-3 [INFO] — Audience-Beschreibungen treffend

- verstehen: "Ohne Programmier-Hintergrund" — passt zur jargon-freien Konstruktion.
- mastery: "Entwickler mit Claude-Erfahrung" — passt; Mastery setzt Vorwissen voraus.
- universum-Karten: alle audience-Eintraege sind passend formuliert.

### B-HUB-4 [INFO] — Blurbs decken sich mit Inhalt

Stichprobe in `claudemd-mastery/src/components/chapters/`:
- "Hierarchie" (Chapter3) ✓ — Karte erwaehnt "Hierarchie-Rechner"
- "8 Kernprinzipien" (Chapter4) ✓
- "Anti-Pattern-Gallery" (Chapter7) ✓
- "Accuracy-Budget" — sollte präziser "Accuracy-Gesetz" / "Decay-Chart" heissen,
  aber semantisch korrekt
- "Frontmatter & @-Imports" (Chapter8) ✓
- "Review-Workflow" (Chapter10) ✓

Stichprobe `claudemd-verstehen/`: Praktikanten-Metapher ✓, Glossar ✓.

Stichprobe Universum: alle Beschreibungen decken sich mit den Kapitel-Themen.

### B-HUB-5 [NICE] — Hero-Headline "Sieben Schulungen"

`hub/src/components/Hero.jsx:8` schreibt "Sieben Schulungen". Korrekt: 7 Schulungen
unter Hub (verstehen + mastery + 5 universum). README-Top-Level spricht von "8 Vite-
Projekten" — das bezieht sich aber inkl. Hub selbst, was nicht mitgezaehlt wird, weil
Hub die Uebersicht IST. Konsistent.

## Priorisierte Fix-Liste

1. **[WICHTIG] B-HUB-1** — Lesezeiten im Hub korrigieren. Empfehlung: Option 1
   (konkrete Werte: 30/45/15/20/12/10/15 Min) oder Option 2 (Spannen).
   Datei: `hub/src/components/HubGrid.jsx:11,26,41,50,59,68,77`.

Keine kritischen Befunde. Keine inhaltlichen Diskrepanzen — nur Lesezeit-Polster.
