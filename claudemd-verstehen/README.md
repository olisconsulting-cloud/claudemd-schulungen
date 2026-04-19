# CLAUDE.md verstehen — Einsteiger-Schulung

Die Einsteiger-Variante der Schulung "CLAUDE.md Mastery" — ohne Code, ohne
Fachjargon, am Bild des neuen Praktikanten entwickelt. Zielgruppe: Menschen,
die noch nie programmiert haben, aber verstehen wollen, was CLAUDE.md ist und
wie man sie gut schreibt.

**Kern-Metapher:** CLAUDE.md ist der Zettel am Kuehlschrank fuer den Babysitter —
oder: der Morgen-Zettel fuer den neuen Praktikanten, der jeden Tag bei Null anfaengt.

## Zwei Schwester-Schulungen

Diese Einsteiger-Version ergaenzt die bestehende Pro-Version:

| Version               | Ordner                  | Zielgruppe                    | Stil                          |
|-----------------------|-------------------------|-------------------------------|-------------------------------|
| CLAUDE.md Mastery     | `claudemd-mastery/`     | Entwickler mit CC-Erfahrung   | Technisch, mit Chart, Quellen |
| CLAUDE.md verstehen   | `claudemd-verstehen/`   | Einsteiger, Nicht-Techniker   | Praktikanten-Metapher, Text    |

Die beiden verlinken sich gegenseitig in der Nav-Leiste.

## Zwei Nutzungsformen

**(a) Fertig gebaut — fuer Weitergabe:**
`dist/index.html` ist ein Standalone-File. Doppelklick oeffnet es im Browser.
Keine Build-Chain, keine npm-Kommandos, keine Node.js noetig.

**(b) Dev-Modus — fuer Anpassungen:**
```bash
npm install
npm run dev       # Hot-Reload-Dev-Server
npm run build     # Produziert neues dist/index.html
```

## Architektur

```
claudemd-verstehen/
├── index.html
├── package.json                   # Deps: nur react (kein Chart.js — kuerzer, leichter)
├── vite.config.js                 # singlefile-Plugin
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── styles.css                 # Design-System (Fraunces/Inter/JetBrains)
│   └── components/
│       ├── Nav.jsx                # Mit Link zur Pro-Version
│       ├── Hero.jsx               # Metapher + Inhaltsverzeichnis
│       ├── Accordion.jsx          # Wiederverwendbare Aufklapp-Komponente
│       ├── Universum.jsx          # 5 klickbare Karten: rules/skills/context/references/agents
│       ├── Glossar.jsx            # Alle Fachbegriffe in Accordions
│       ├── Footer.jsx
│       └── chapters/
│           ├── Chapter1.jsx       # Was ist CLAUDE.md?
│           ├── Chapter2.jsx       # Die Praktikanten-Metapher
│           ├── Chapter3.jsx       # Weniger ist mehr
│           ├── Chapter4.jsx       # Was reingehoert
│           ├── Chapter5.jsx       # Was NICHT reingehoert
│           ├── Chapter6.jsx       # So schreibst du sie
│           └── Chapter7.jsx       # Die Hausmeister-Routine
└── dist/
    └── index.html                 # DAS Schulungs-HTML — standalone
```

## Wichtigste Design-Entscheidungen

- **Eine durchgehende Metapher.** Der Praktikant. Kein Bildsalat.
- **Jedes Kapitel kurz.** Die Pro-Version hat 10 Kapitel — diese hier hat 7,
  bewusst vereinfacht. Weniger ist mehr gilt auch fuer die Schulung selbst.
- **Accordion-Lastigkeit.** Wer nur den Hauptflow lesen will, klickt nichts auf
  und liest in ~15 Minuten durch. Wer mehr will, klappt auf.
- **Erweitertes Universum als Bonus.** Die 5 Geschwister-Dateien (rules, skills,
  context, references, agents) sind am Ende als Bonus-Kapitel — nicht im
  Haupt-Flow. So erschlagen sie keinen Anfaenger.
- **Glossar am Ende.** 15 Fachbegriffe in Accordions. Wer etwas nicht versteht,
  scrollt runter und klappt auf.
- **Cross-Link zur Pro-Version** in Nav und Footer — wer weitergehen will, weiss
  wo.

## Aenderungsverlauf

### v1.0 — 2026-04-19
- 7 Kapitel in Einsteiger-Sprache
- Praktikanten-Metapher als rotem Faden
- 5 Accordion-Karten fuer rules/skills/context/references/agents
- Glossar mit 15 Fachbegriffen
- Bidirektional verlinkt mit Pro-Version

## Lizenz

**CLAUDE.md Schulung** — Schulungsgrundlage zum Memory-System von Claude Code. Weitergabe erlaubt. Stand April 2026.
