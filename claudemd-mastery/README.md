# CLAUDE.md Mastery — Die Schulung

Premium-Schulungs-HTML zum Memory-System von Claude Code. Zielgruppe: Entwickler
mit Claude-Code-Erfahrung, die noch nie eine eigene CLAUDE.md geschrieben haben
oder ihre bestehende optimieren wollen.

**Kern-Versprechen:** Weniger Regeln, bessere KI. 10 Kapitel, zwei interaktive
Tools, ein druckbares Cheatsheet — alles auf Basis belegbarer Quellen (Anthropic
Docs, Jaroslawicz-Studie, ETH-Zuerich-Benchmark, Boris-Cherny-Workflow, April 2026).

## Zwei Nutzungsformen

**(a) Fertig gebaut — fuer Weitergabe:**
`dist/index.html` ist ein Standalone-File. Doppelklick oeffnet es im Browser.
Keine Build-Chain, keine npm-Kommandos, keine Node.js noetig. Einziger
Extern-Call: Google Fonts (faellt auf System-Fonts zurueck wenn offline).

**(b) Dev-Modus — fuer Anpassungen:**
```bash
npm install
npm run dev       # Vite-Dev-Server mit Hot-Reload
npm run build     # Produziert neues dist/index.html
```

## Architektur

```
claudemd-mastery/
├── index.html                     # Vite-Entry
├── package.json                   # Deps: react, chart.js, react-chartjs-2
├── vite.config.js                 # vite-plugin-singlefile (alles inline)
├── src/
│   ├── main.jsx
│   ├── App.jsx                    # Orchestriert Nav + Hero + 10 Kapitel + Cheatsheet + Footer
│   ├── styles.css                 # Design-System (Fraunces / Inter / JetBrains Mono)
│   └── components/
│       ├── Nav.jsx                # Sticky-Nav mit Scroll-Progress
│       ├── Hero.jsx               # Schock-Zahl 35% + Inhalts-TOC
│       ├── Cheatsheet.jsx         # A4-druckbar (Strg+P)
│       ├── Sources.jsx            # Alle Quellen sortiert nach Autoritaet
│       ├── Footer.jsx
│       └── chapters/
│           ├── Chapter1.jsx       # Mentales Modell
│           ├── Chapter2.jsx       # Accuracy-Gesetz + Chart.js Decay-Chart
│           ├── Chapter3.jsx       # Hierarchie + interaktiver Rechner
│           ├── Chapter4.jsx       # 8 Kernprinzipien + Good/Bad-Pairs
│           ├── Chapter5.jsx       # Global vs. Projekt + 5-Fragen-Tree
│           ├── Chapter6.jsx       # Der Imperativ (4 Patterns)
│           ├── Chapter7.jsx       # 8 Anti-Patterns Gallery
│           ├── Chapter8.jsx       # Frontmatter / @-Imports / paths:
│           ├── Chapter9.jsx       # Skills vs. Hooks vs. CLAUDE.md Triage
│           └── Chapter10.jsx      # Review-Workflow + /claudemd-optimize
└── dist/
    └── index.html                 # DAS Schulungs-HTML — standalone
```

## Aenderungsverlauf

### v1.0 — 2026-04-19 (Initial Release)
- 10 Kapitel komplett, auf Basis von:
  - Anthropic Docs (memory, best-practices, context-window, hooks, skills)
  - Jaroslawicz et al. arxiv 2507.11538 (Juli 2025)
  - ETH-Zuerich-Benchmark (1.188 Runs, via lakshminp April 2026)
  - HumanLayer Blog, shareuhack, TurboDocx, Mindwired
  - GitHub Issue #32193 (Enforcement-Grenzen)
  - Echte Memory-Files aus `~/.claude/projects/.../memory/` als Referenz
- Interaktives Hierarchie-Tool (Slider fuer Global/Rules/Projekt/Subdir → live Zone)
- Chart.js Line-Chart mit Jaroslawicz-Daten (3 Claude-Modelle, Instruction-Decay)
- 8 Good/Bad-Paare visuell gegenueber gestellt
- 8-Prinzipien-Raster klickbar
- Anti-Pattern-Gallery mit 8 realen Fehler + Fix
- 5-Fragen-Entscheidungsbaum Global vs. Projekt
- A4-druckbares Cheatsheet (Strg+P erzeugt saubere PDF-Ansicht)
- Quellen-Panel mit 18 verlinkten Referenzen

## Design-Entscheidungen

- **Eigenstaendiges Design** statt generisches AI-Look: Fraunces (Display) + Inter (Body) +
  JetBrains Mono (Code). Amber-Glow-Akzent, nicht Claude-Orange kopiert.
- **Dunkelmodus-Default** mit warmem Farbrauschen im Hintergrund (radialer
  Gradient). Kontrast WCAG AA-tauglich.
- **Single-File-Build** via `vite-plugin-singlefile` — alles JS+CSS wird in
  `dist/index.html` inlined. Nur Google Fonts kommen extern rein.
- **Meta-Ironie:** Der Footer weist darauf hin, dass das HTML selbst die 8
  Prinzipien befolgt, die es lehrt. Wenn das Gegenteil sichtbar wird, ist es
  ein Bug.

## Bekannte Einschraenkungen

- Offline: Fonts faellen auf System-Serif/Sans zurueck (nicht perfekt, aber lesbar).
- Print-CSS ist auf das Cheatsheet-Kapitel optimiert — andere Kapitel werden
  beim Ausdrucken ausgeblendet (Absicht, kein Bug).
- Chart.js + React-Chartjs-2 sind die einzigen grossen Dependencies; bundle
  laesst sich auf ~250 KB reduzieren wenn man Chart.js gegen ein handgeschriebenes
  SVG ersetzt (siehe Future-Work).

## Future Work

- Eigener SVG-Line-Chart statt Chart.js (−130 KB bundle)
- Dark/Light-Toggle (aktuell nur Dunkel)
- Sprach-Schalter DE/EN (aktuell nur Deutsch, wie gewuenscht)
- PDF-Export-Knopf (aktuell ueber Browser-Strg+P)

## Lizenz

**CLAUDE.md Schulung** — Schulungsgrundlage zum Memory-System von Claude Code.
Weitergabe erlaubt. Stand April 2026.
