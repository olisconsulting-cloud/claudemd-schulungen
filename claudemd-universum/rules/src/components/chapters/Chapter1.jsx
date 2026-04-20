export default function Chapter1() {
  return (
    <section id="k1">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 01</div>
        <h2>Was rules/ ist.</h2>
        <p className="lede">
          Ein separater Ordner neben deiner globalen CLAUDE.md — mit einem Zweck, der auf den
          ersten Blick wie Luxus wirkt, aber ab einem bestimmten Projekt-Umfang unverzichtbar wird.
        </p>

        <p>
          Anthropic hat in Claude Code das Konzept eines <code>rules/</code>-Ordners eingefuehrt,
          um das Problem zu loesen, dass eine einzige CLAUDE.md-Datei bei wachsender Projekt-Komplexitaet
          entweder zu lang wird oder zu viele thematisch gemischte Regeln enthaelt.
          Loesung: Regeln thematisch in eigene Dateien aufteilen.
        </p>

        <p>
          Den Ordner gibt es an <strong>zwei offiziellen Orten</strong>, die beide unterstuetzt werden:
        </p>
        <ul>
          <li><code>~/.claude/rules/</code> — <strong>User-Level</strong>, global ueber alle deine Projekte hinweg. Gut fuer deine persoenlichen Regeln (eigener Coding-Style, eigene Git-Konventionen).</li>
          <li><code>.claude/rules/</code> — <strong>Projekt-Level</strong>, pro Repo ueber Git geteilt. Gut fuer Team-Regeln, die alle im Projekt gleich haben muessen (Security-Policies, Framework-Konventionen).</li>
        </ul>
        <p>
          Claude Code laedt beide Ordner gleichzeitig: zuerst die User-Level-Rules, dann die Projekt-Rules.
          Projekt-Regeln koennen User-Regeln damit gezielt ergaenzen oder ueberschreiben.
        </p>

        <div className="metaphor-box">
          <div className="metaphor-label">In Laien-Worten</div>
          <p>
            Stell dir vor, dein Eltern-Zettel am Kuehlschrank wird zu lang. Du ziehst einzelne Themen auf Extra-Karteikarten: „Essens-Regeln", „Bettzeit", „Nummer im Notfall". Jede Karte ein Thema, alle zusammen im selben Schublade-Fach. Genau so ist rules/.
          </p>
        </div>

        <h3>Wie Claude Code das liest</h3>
        <p>
          Bei jeder Session scannt Claude Code <strong>beide</strong> Rules-Ordner
          (<code>~/.claude/rules/</code> und <code>.claude/rules/</code>) und laedt
          alle <code>.md</code>-Dateien in den Kontext — zusaetzlich zur globalen CLAUDE.md.
          Es gibt zwei Modi, wie eine Rules-Datei geladen wird:
        </p>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>Modus 1: <span style={{ color: 'var(--warn)' }}>Always-on</span></h4>
          <p style={{ marginBottom: 0 }}>
            Wenn die Datei kein <code>paths:</code>-Feld im YAML-Frontmatter hat, wird sie bei <em>jeder</em>
            Session geladen. Das kostet Budget, aber bringt Garantie: Die Regel ist immer aktiv.
            Sinnvoll fuer: Security-Rules, Git-Konventionen, grundsaetzliche Code-Qualitaets-Regeln.
          </p>
        </div>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>Modus 2: <span style={{ color: 'var(--ok)' }}>Scoped (path-based)</span></h4>
          <p style={{ marginBottom: 0 }}>
            Wenn die Datei ein <code>paths:</code>-Feld hat, laedt sie nur, wenn Claude Dateien
            liest, die dem Glob-Pattern entsprechen. Das spart Budget dramatisch. Sinnvoll fuer:
            Test-Regeln (nur bei <code>*.test.ts</code>), Framework-Regeln (nur im React-Ordner),
            ML-Workflows (nur bei <code>models/</code>).
          </p>
        </div>

        <h3>Typisches Setup — User-Level</h3>
        <pre>{`~/.claude/
├── CLAUDE.md                    # Globale, immer geladen
├── rules/
│   ├── always-git.md            # Always-on: Git-Workflow
│   ├── always-security.md       # Always-on: Secrets-Handling
│   ├── tests-vitest.md          # Scoped: *.test.ts
│   ├── react-components.md      # Scoped: src/components/**
│   └── ml-workflow.md           # Scoped: models/**`}</pre>

        <h3>Typisches Setup — Projekt-Level</h3>
        <pre>{`mein-projekt/
├── CLAUDE.md                    # Projekt-weite Regeln
├── .claude/
│   └── rules/
│       ├── always-deploy.md     # Always-on: Deploy-Workflow
│       ├── api-conventions.md   # Scoped: src/api/**
│       └── db-migrations.md     # Scoped: migrations/**
└── src/ ...`}</pre>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          <em>User-Level und Projekt-Level schliessen sich nicht aus. Beide Ordner koennen gleichzeitig existieren
          und werden beide geladen — User-Regeln fuer deine Persoenlichkeit, Projekt-Regeln fuer das Team.</em>
        </p>

        <p>
          <strong>Wichtig:</strong> <em>Alle</em> Rules-Dateien zaehlen zum gleichen Budget wie CLAUDE.md.
          Hierarchie-Summe = global + rules + projekt. Nur scoped Rules laden bedarfsorientiert
          und sparen damit bei jeder Session, in der sie nicht relevant sind.
        </p>
      </div>
    </section>
  )
}
