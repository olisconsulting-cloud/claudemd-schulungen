# Schulungen — CLAUDE.md Lern-Ecosystem

Drei Familien von Premium-Schulungen rund um das Claude-Code-Memory-System.
Alle Produkte sind eigenstaendige Standalone-HTML-Dateien — per Doppelklick
oeffnebar, ohne Server, ohne Build-Chain auf Leser-Seite.

## Startpunkt — `hub/`

Zentrale Uebersichts-Seite mit Entscheidungshilfe und Karten fuer alle 7
Schulungen. **Der einzige Einstieg, den ein Neu-Leser braucht.** Von hier
aus fuehrt jeder Klick in die passende Schulung, und jede Schulung hat einen
Rueck-Link zum Hub.

Build: `dist/index.html` (~169 KB standalone)

## Die drei Familien

### 1. Pro-Schulung — `claudemd-mastery/`

Die technisch tiefe Hauptschulung mit allen 10 Kapiteln, Chart.js-Decay-Chart,
interaktivem Hierarchie-Rechner, 8 Kernprinzipien und volle Quellenangaben.
Fuer Entwickler mit Claude-Code-Erfahrung. Seit April 2026 erweitert um
Metaphern-Boxen pro Kapitel (Laien-Bruecken) und Accordion-Struktur in den
Kapiteln 7, 8, 10.

Build: `dist/index.html` (~397 KB standalone)

### 2. Einsteiger-Schulung — `claudemd-verstehen/`

Die Einsteiger-Version mit Praktikanten-Metapher als Rueckgrat. 7 Kapitel,
kein Code im Hauptflow, Fachbegriffe im Glossar erklaert. Fuer Menschen ohne
Programmier-Hintergrund, die verstehen wollen, was CLAUDE.md ist und wie man
gute schreibt.

Build: `dist/index.html` (~378 KB standalone)

### 3. Universum — `claudemd-universum/`

Fuenf eigenstaendige Vertiefungen zu den Dateien rund um CLAUDE.md. Jede ist
ein separates Vite-Projekt mit 3-5 Kapiteln, eigenem Hero, Footer und Cross-Links.

| Unterseite | Thema | Kapitel | Build-Groesse |
|-----------|-------|---------|---------------|
| `rules/` | rules/*.md — paths-Frontmatter, scoped vs. always-on | 4 | ~180 KB |
| `skills/` | SKILL.md — Anatomie, description-Cap, on-demand Loading | 5 | ~185 KB |
| `context/` | CONTEXT.md — Community-Konvention fuer Hintergrund | 3 | ~177 KB |
| `references/` | REFERENCES.md — kuratierte externe Links | 3 | ~174 KB |
| `agents/` | AGENTS.md — Cross-Tool-Konvention fuer alle KI-IDEs | 4 | ~181 KB |

## Verlinkungs-Matrix

```
Hub (Uebersicht)
└── Karten + Footer → Links zu allen 7 Schulungen

Mastery
├── Nav links  → Link zu Hub
├── Nav rechts → Link zu Einsteiger-Version
├── in Kapitel 8 → Link zu allen 5 Universum-Unterseiten
└── in Kapitel 9 → Link zu skills/ und rules/

Einsteiger
├── Nav links  → Link zu Hub
├── Nav rechts → Link zu Mastery
└── Universum-Konzepte als Accordion-Karten inline

Universum (5 Unterseiten)
├── Nav links  → Link zu Hub
├── Nav rechts → Link zu Mastery
└── Footer → Links zu den 4 Schwester-Unterseiten
```

## Dev-Setup

Jedes Projekt ist ein eigenstaendiges Vite+React-Setup. Fuer ein einzelnes
Projekt arbeiten:

```bash
cd claudemd-mastery        # oder claudemd-verstehen, oder claudemd-universum/*
npm install
npm run dev                # Hot-Reload-Dev-Server
npm run build              # Produziert neues dist/index.html
```

Build-Output ist immer ein einzelnes Standalone-HTML unter `dist/index.html`.

## Design-DNA

Alle sieben HTMLs teilen dasselbe Design-System:

- **Typografie**: Fraunces (Display) + Inter (Body) + JetBrains Mono (Code)
- **Dunkelmodus-Default** mit Amber-Glow-Akzent (kein Claude-Orange kopiert)
- **Goldener Schnitt** fuer alle Abstaende (Phi-basiertes Spacing-System)
- **Interaktive Tools**: Chart.js in Mastery/Verstehen, Accordion in allen
- **WCAG-AA-Kontrast** durchgaengig
- **Responsive** an 360/768/1024 Breakpoints
- **Single-File-Build** via `vite-plugin-singlefile` — alles inline

## Chronik

- **2026-04-19**: Initial — Mastery (v1.0), Einsteiger (v1.0)
- **2026-04-19**: Erweiterung — Metaphern-Boxen in K1-K10 der Mastery,
  Accordion-Umbau in K7/K8/K10, neues Universum mit 5 Unterseiten (v1.0)
- **2026-04-19**: Hub + De-Personalisierung — neues `hub/`-Projekt als
  zentrale Uebersicht mit Entscheidungshilfe und 7 Karten. Alle 7 Bestands-
  Navs um Hub-Rueck-Link ergaenzt. Alle personalisierten Brand-Verweise
  und Personen-Bezuege in Quelldateien durch neutrale Formulierungen
  ersetzt — das Material ist jetzt generisch weitergebbar.

## Lizenz

**CLAUDE.md Schulung** — Schulungsgrundlage zum Memory-System von Claude Code. Weitergabe erlaubt. Stand April 2026.
