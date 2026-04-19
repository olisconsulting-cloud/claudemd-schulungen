import { Accordion, AccordionItem } from '../Accordion.jsx'

export default function Chapter8() {
  return (
    <section id="k8">
      <div className="container">
        <div className="chapter-intro">
          <div className="eyebrow">Kapitel 08 · Skalierungs-Werkzeuge</div>
          <h2>Frontmatter, @-Imports, paths:</h2>
          <p className="lede">
            Drei offizielle Mechanismen, um aus einer dicken CLAUDE.md ein schlankes, skalierbares
            System zu machen. Die meisten kennen nur einen davon.
          </p>
        </div>

        <div className="container-narrow" style={{ padding: 0 }}>
          <div className="metaphor-box">
            <div className="metaphor-label">In Laien-Worten</div>
            <p>
              Statt einem 20-Seiten-Handbuch bekommt der Praktikant einen Ein-Seiter mit kurzen Notizen: „Details zu X — Ordner 3, Regal 2." Er liest dort nur nach, wenn er es wirklich braucht. Genauso funktionieren Imports, scoped Rules und Kommentare: Der Hauptzettel bleibt schlank, Details sind auf Abruf.
            </p>
          </div>

          <p style={{ color: 'var(--text-dim)' }}>
            Klick jedes Werkzeug auf, um zu sehen wie es funktioniert und wann du es einsetzt. Die drei sind unabhaengig voneinander — du kannst sie einzeln nutzen.
          </p>

          <Accordion>
            <AccordionItem title="Werkzeug 1 · @file-Imports" preview="Lange Docs auslagern, bei Bedarf laden">
              <p>
                Lagere lange Abschnitte (Architektur-Diagramme, Glossare, Datenmodell-Beschreibungen)
                in separate Dateien aus und binde sie per <code>@path</code> ein. Die Datei wird
                dann nur geladen, wenn Claude den Import aktiv aufruft — nicht bei jeder Session.
              </p>

              <pre>{`# CLAUDE.md

## Standard-Workflow
- Build: npm run build
- Test: npm test

## Architektur
Details: @docs/ARCHITECTURE.md

## Datenmodell
Details: @docs/DATA_MODEL.md`}</pre>

              <div className="card" style={{ borderLeft: '2px solid var(--warn)', marginTop: 'var(--s-4)' }}>
                <h4 style={{ color: 'var(--warn)', marginTop: 0 }}>Pitfall (aus der Praxis)</h4>
                <p style={{ marginBottom: 0 }}>
                  In einer <strong>Projekt-CLAUDE.md</strong> werden <code>@path</code>-Imports
                  <strong> vom Workspace-Root</strong> aufgelöst, nicht vom Ordner der CLAUDE.md.
                  Das heißt: <code>@docs/workflow.md</code> in <code>seo/CLAUDE.md</code> sucht nach
                  <code> workspace-root/docs/workflow.md</code> — nicht nach <code>seo/docs/workflow.md</code>.
                </p>
                <p style={{ marginBottom: 0, marginTop: 8 }}>
                  <strong>Lösung:</strong> Für projekt-lokale Referenzen Markdown-Links
                  <code> [text](relativer/pfad)</code> verwenden. Die sind relativ zur Quelldatei und
                  funktionieren korrekt. <code>@</code>-Syntax nur für Root-relative oder globale Pfade.
                </p>
              </div>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-dim)', marginBottom: 0 }}>
                Max-Tiefe: 5 Hops (ein Import kann selbst importieren, bis 5 Ebenen tief).
              </p>
            </AccordionItem>

            <AccordionItem title="Werkzeug 2 · paths:-Frontmatter fuer Rules" preview="Rules nur laden, wenn relevant">
              <p>
                Jede <code>.md</code>-Datei in <code>~/.claude/rules/</code> wird automatisch bei jeder
                Session geladen — außer du gibst ihr ein <code>paths:</code>-Feld im Frontmatter.
                Dann lädt sie nur, wenn Claude Dateien liest, die dem Glob-Pattern entsprechen.
              </p>

              <div className="pair">
                <div className="pair-side bad">
                  <div className="pair-tag">✗ Always-on (kostet jede Session)</div>
                  <pre>{`---
description: Test-Regeln
---

- Test-Runner ist vitest
- Coverage-Ziel: 80%
- Snapshot-Tests nur für UI`}</pre>
                </div>
                <div className="pair-side good">
                  <div className="pair-tag">✓ Path-scoped (lädt nur wenn relevant)</div>
                  <pre>{`---
description: Test-Regeln
paths:
  - "**/*.test.ts"
  - "**/*.spec.ts"
  - "tests/**"
---

- Test-Runner ist vitest
- Coverage-Ziel: 80%
- Snapshot-Tests nur für UI`}</pre>
                </div>
              </div>

              <p style={{ fontSize: '0.92rem', marginBottom: 0 }}>
                <strong>Faustregel:</strong> Jede Rules-Datei, die nicht wirklich in <em>jeder</em>
                Session relevant ist, sollte <code>paths:</code> haben. Security und Git gehören
                vermutlich always-on. Framework-spezifisches, Test-Regeln, ML-Workflows gehören
                scoped. Mehr Details in der{' '}
                <a href="../../claudemd-universum/rules/dist/index.html">Unterseite zu rules/*.md →</a>
              </p>
            </AccordionItem>

            <AccordionItem title="Werkzeug 3 · HTML-Kommentare als kostenloser Maintainer-Space" preview="Notizen, die 0 Tokens kosten">
              <p>
                Ein wenig bekanntes Feature: Claude Code strippt <strong>Block-HTML-Kommentare</strong>
                aus CLAUDE.md <em>bevor</em> sie in den Kontext injiziert werden. Du kannst also
                Versionierungs-Notizen, TODOs, Change-Logs oder interne Kommentare direkt in die
                Datei schreiben — sie kosten kein Kontext-Budget.
              </p>

              <pre>{`<!--
MAINTAINER NOTES (gestrippt vor Injection — kostet 0 Tokens)
- 2026-04-10: auf 94 Zeilen reduziert, siehe Chronicle
- 2026-04-15: Chronicle-Section ausgelagert
- TODO: "3+ Schritte"-Definition präzisieren
-->

# Projekt-CLAUDE.md
...`}</pre>

              <blockquote className="quote">
                „Block-level HTML comments in CLAUDE.md files are stripped before the content is injected into Claude's context."
                <cite>— Anthropic Docs · code.claude.com/docs/en/memory</cite>
              </blockquote>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-dim)', marginBottom: 0 }}>
                Vorsicht: <em>Inline</em>-Kommentare (<code>&lt;!-- ... --&gt;</code> mitten in einer Zeile)
                verhalten sich je nach Parser unterschiedlich. Sicherer ist, Kommentare auf eigene
                Zeilen oder als Block zu setzen.
              </p>
            </AccordionItem>
          </Accordion>

          <div className="divider" />

          <div className="card">
            <h4 style={{ marginTop: 0 }}>Weitere Dateitypen</h4>
            <p style={{ marginBottom: 0, fontSize: '0.95rem' }}>
              Das CLAUDE.md-Oekosystem umfasst mehr als nur diese Datei. In den Unterseiten zum
              erweiterten Universum findest du eigene Schulungen zu:{' '}
              <a href="../../claudemd-universum/rules/dist/index.html">rules/*.md</a>,{' '}
              <a href="../../claudemd-universum/skills/dist/index.html">SKILL.md</a>,{' '}
              <a href="../../claudemd-universum/context/dist/index.html">CONTEXT.md</a>,{' '}
              <a href="../../claudemd-universum/references/dist/index.html">REFERENCES.md</a>,{' '}
              <a href="../../claudemd-universum/agents/dist/index.html">AGENTS.md</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
