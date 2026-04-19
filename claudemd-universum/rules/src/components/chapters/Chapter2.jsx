import { Accordion, AccordionItem } from '../Accordion.jsx'

export default function Chapter2() {
  return (
    <section id="k2">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 02</div>
        <h2>paths:-Frontmatter im Detail.</h2>
        <p className="lede">
          Das wichtigste Feld in einer Rules-Datei. Wenn du es verstehst, kannst du dein
          Budget dramatisch entlasten, ohne Regeln zu opfern.
        </p>

        <p>
          <code>paths:</code> ist ein YAML-Feld im Frontmatter deiner Rules-Datei. Es enthaelt
          eine Liste von Glob-Patterns. Claude prueft bei jedem File-Read, ob der gelesene
          Pfad zu einem der Patterns passt — und laedt die Regel nur dann.
        </p>

        <div className="metaphor-box">
          <div className="metaphor-label">In Laien-Worten</div>
          <p>
            Wenn du ein Buch aus dem Regal nimmst, geht in dem Moment das Licht ueber dem Regal an. Sobald du das Buch zurueckstellst, geht es wieder aus. Genauso: Die Regel ist nur „an", solange Claude in ihrem Bereich arbeitet.
          </p>
        </div>

        <h3>Die Glob-Syntax</h3>

        <Accordion>
          <AccordionItem title="Das Sternchen * — alles in einem Ordner" preview="*.ts, *.tsx, *.py">
            <p>
              Ein einfaches Sternchen matcht alles in <em>einem</em> Ordner (nicht rekursiv).
              Also: <code>*.ts</code> matcht alle TypeScript-Dateien direkt im aktuellen Ordner,
              aber nicht in Unterordnern.
            </p>
            <pre>{`paths:
  - "*.ts"         # matcht: parser.ts
                   # matcht NICHT: src/parser.ts`}</pre>
          </AccordionItem>

          <AccordionItem title="Das Doppel-Sternchen ** — rekursiv" preview="**/*.test.ts">
            <p>
              Zwei Sternchen matchen <em>alle</em> Ebenen des Dateibaums. Das ist meist was du willst.
            </p>
            <pre>{`paths:
  - "**/*.test.ts"        # matcht ueberall im Baum
  - "src/**"              # matcht alles unter src/
  - "**/components/**"    # matcht alles, wo im Pfad "components" steht`}</pre>
          </AccordionItem>

          <AccordionItem title="Mehrere Patterns kombinieren" preview="OR-Verknuepfung">
            <p>
              Du kannst beliebig viele Patterns angeben. Die Regel laedt, sobald <em>irgendein</em>
              Pattern matcht (OR-Verknuepfung).
            </p>
            <pre>{`paths:
  - "**/*.test.ts"
  - "**/*.spec.ts"
  - "tests/**"
  - "__tests__/**"`}</pre>
          </AccordionItem>

          <AccordionItem title="Negation mit Ausrufezeichen" preview="!-Prefix fuer Ausschluss">
            <p>
              Ein fuehrendes <code>!</code> schliesst einen Pfad aus. Kombinierbar mit positiven Patterns,
              um feingranulare Scopes zu bauen.
            </p>
            <pre>{`paths:
  - "src/**"                 # alles unter src/
  - "!src/legacy/**"          # AUSSER legacy/`}</pre>
          </AccordionItem>
        </Accordion>

        <h3>Beispiel: eine komplette Rules-Datei</h3>

        <pre>{`---
description: Vitest-Regeln fuer Test-Dateien
paths:
  - "**/*.test.ts"
  - "**/*.test.tsx"
  - "**/*.spec.ts"
  - "!tests/e2e/**"
---

# Test-Regeln

- Test-Runner: vitest (nicht jest)
- Coverage-Ziel: 80% Branch-Coverage
- Snapshot-Tests nur fuer visuelle UI-Komponenten
- Keine Mocks fuer eigene Module — nur fuer externe APIs
- Vor jedem Commit: 'npm test' muss gruen sein

# Naming-Konvention
- describe() mit dem Komponenten-Namen
- it() mit "should ..." im Praesens`}</pre>

        <div className="card" style={{ borderLeft: '2px solid var(--info)' }}>
          <h4 style={{ marginTop: 0 }}>Tipp aus der Praxis</h4>
          <p style={{ marginBottom: 0 }}>
            Wenn du unsicher bist, ob ein Pattern matcht, probier es im Terminal aus. <code>find . -path "src/**"</code> oder mit <code>rg --files -g "**/*.test.ts"</code>. Das zeigt dir genau, welche Dateien Claude als „relevant" einstufen wird.
          </p>
        </div>
      </div>
    </section>
  )
}
