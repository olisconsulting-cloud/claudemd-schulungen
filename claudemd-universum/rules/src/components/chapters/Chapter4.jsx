import { Accordion, AccordionItem } from '../Accordion.jsx'

export default function Chapter4() {
  return (
    <section id="k4">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 04</div>
        <h2>Praxis-Rezepte.</h2>
        <p className="lede">
          Vier konkrete Rules-Dateien, die in fast jedem Projekt Sinn machen. Zum direkten
          Kopieren, Anpassen, Einsetzen.
        </p>

        <Accordion>
          <AccordionItem title="Rezept 1 · always-security.md" preview="Always-on, ~10 Zeilen" defaultOpen={true}>
            <p>
              Secrets, Credentials, DSGVO. Gehoert immer zum Grundsetup, niemals scoped.
            </p>
            <pre>{`---
description: Security & Datenschutz
---

# Security

- NIEMALS .env, credentials.json, secrets/ committen
- API-Keys NUR aus .env lesen, nie hardcoden
- Logging: keine Credentials, Tokens, Passwoerter
- HTTPS Pflicht fuer externe Connections
- User-Input immer validieren bevor er in DB/API geht
- Parameterisierte Queries, nie String-Concat fuer SQL`}</pre>
          </AccordionItem>

          <AccordionItem title="Rezept 2 · always-git.md" preview="Always-on, ~8 Zeilen">
            <p>
              Git-Workflow-Regeln. Kurz, imperativ, praezise. Claude merkt sich das nach einer Session.
            </p>
            <pre>{`---
description: Git-Workflow
---

# Git

- Commit-Nachrichten auf Deutsch, Format "typ: beschreibung"
  (feat, fix, refactor, docs, test, chore)
- Kleine, fokussierte Commits
- Lint + Tests vor jedem Commit
- Niemals direkt auf main committen
- Branch-Namen: typ/kurz-beschreibung (z.B. feat/dark-mode)`}</pre>
          </AccordionItem>

          <AccordionItem title="Rezept 3 · tests-vitest.md" preview="Scoped: **/*.test.ts">
            <p>
              Test-spezifische Regeln. Laedt nur, wenn Claude an Test-Dateien arbeitet.
            </p>
            <pre>{`---
description: Vitest-Regeln
paths:
  - "**/*.test.ts"
  - "**/*.test.tsx"
  - "**/*.spec.ts"
  - "tests/**"
  - "__tests__/**"
---

# Test-Regeln

- Runner: vitest (nicht jest)
- Coverage-Ziel: 80% Branch-Coverage
- describe() mit Komponenten-Namen
- it() mit "should ..." im Praesens
- Snapshot-Tests NUR fuer visuelle UI-Komponenten
- Keine Mocks fuer eigene Module — nur fuer externe APIs`}</pre>
          </AccordionItem>

          <AccordionItem title="Rezept 4 · react-components.md" preview="Scoped: src/components/**">
            <p>
              Framework-spezifische Konventionen. Spart massiv Budget in Backend-only Sessions.
            </p>
            <pre>{`---
description: React-Komponenten-Konventionen
paths:
  - "src/components/**/*.tsx"
  - "src/components/**/*.ts"
---

# React Components

- Funktionale Komponenten (kein class-based)
- Named Exports (kein default export)
- Props mit TypeScript-Interfaces, nicht type-Aliasen
- useState vor useEffect
- Custom Hooks in hooks/ Ordner, Praefix "use"
- CSS-in-JS: styled-components, nicht tailwind (historisch gewachsen)
- Keine inline Event-Handler laenger als 3 Zeilen`}</pre>
          </AccordionItem>
        </Accordion>

        <div className="divider" />

        <h3>Anti-Rezept — was NICHT in rules/ gehoert</h3>

        <p>
          Rules-Dateien sind nicht der Mistkorb fuer alles. Hier drei Dinge, die du NIE in <code>rules/</code> ablegen solltest:
        </p>

        <div className="card">
          <h4 style={{ marginTop: 0, color: 'var(--bad)' }}>✗ Lange Prosa-Erklaerungen</h4>
          <p style={{ marginBottom: 0, fontSize: '0.95rem' }}>
            „Wir verwenden diesen Ansatz, weil wir in einem verteilten System arbeiten, in dem…" — das
            gehoert in CONTEXT.md oder README.md. Nicht in rules/. Rules sind imperativ, kurz, ueberpruefbar.
          </p>
        </div>

        <div className="card">
          <h4 style={{ marginTop: 0, color: 'var(--bad)' }}>✗ Projekt-Details in die falsche Ebene</h4>
          <p style={{ marginBottom: 0, fontSize: '0.95rem' }}>
            „Unsere Test-DB laeuft auf Port 5433" gehoert in die Projekt-CLAUDE.md oder in
            <code> .claude/rules/</code> (Projekt-Level). NICHT in <code>~/.claude/rules/</code> (User-Level),
            weil das waere auf allen deinen anderen Projekten aktiv.
            Merke: rules/ gibt es auf zwei Ebenen — waehle bewusst, welche passt.
          </p>
        </div>

        <div className="card">
          <h4 style={{ marginTop: 0, color: 'var(--bad)' }}>✗ Temporaere Regeln</h4>
          <p style={{ marginBottom: 0, fontSize: '0.95rem' }}>
            „Bis Ende Q2 keine Refactorings" — das wird vergessen, niemand entfernt es wieder. Solche
            Sachen gehoeren in den Issue-Tracker, nicht in rules/.
          </p>
        </div>

        <div className="divider" />

        <div className="card" style={{ borderLeft: '2px solid var(--accent)' }}>
          <h4 style={{ marginTop: 0 }}>Merksatz fuer rules/</h4>
          <p style={{ marginBottom: 0, fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.1rem' }}>
            „Imperativ, thematisch getrennt, mit paths: wo moeglich. User-Level fuer persoenliche Regeln, Projekt-Level fuer Team-Regeln."
          </p>
        </div>
      </div>
    </section>
  )
}
