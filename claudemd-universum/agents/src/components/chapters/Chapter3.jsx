export default function Chapter3() {
  return (
    <section id="k3">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 03</div>
        <h2>Der @-Import-Trick.</h2>
        <p className="lede">
          Claude Code liest AGENTS.md nicht automatisch. Das ist kein Bug — das ist Feature. Hier
          die saubere Art, die beiden Dateien zu verbinden, ohne doppelte Pflege zu erzeugen.
        </p>

        <h3>Die Standard-Loesung</h3>

        <p>
          In deiner CLAUDE.md schreibst du einen Import-Hinweis:
        </p>

        <pre>{`# CLAUDE.md

## Allgemeine Projekt-Regeln
Vollstaendig in: @AGENTS.md

## Claude-spezifisch

- Pre-Decision-Protokoll vor Architektur-Entscheidungen
- Chronicle-Eintrag bei Durchbruechen
- /claudemd-optimize fuer Selbst-Audit

## Imports
- Hintergrund: @CONTEXT.md
- Externe Quellen: @REFERENCES.md`}</pre>

        <p>
          Das Muster ist immer das gleiche: CLAUDE.md <em>delegiert</em> die allgemeinen Regeln an
          AGENTS.md und <em>ergaenzt</em> nur, was Claude-spezifisch ist. Cursor, Windsurf und Co.
          lesen AGENTS.md sowieso direkt — sie brauchen die CLAUDE.md nicht.
        </p>

        <div className="metaphor-box">
          <div className="metaphor-label">In Laien-Worten</div>
          <p>
            Der Hauptzettel an der Kuehlschranktuer sagt: „Details siehe Ordner im Regal drueben." Der Ordner ist AGENTS.md. Claude liest den Hauptzettel und guckt dann in den Ordner, wenn noetig. Andere Tools gehen direkt zum Ordner.
          </p>
        </div>

        <h3>Warum nicht einfach Claude Code AGENTS.md automatisch lesen lassen?</h3>

        <p>
          Weil Anthropic diese Entscheidung bewusst getroffen hat:
        </p>

        <div className="card">
          <ol style={{ marginBottom: 0 }}>
            <li style={{ marginBottom: 8 }}>
              <strong>Doppellade-Schutz:</strong> Viele Projekte haben sowohl CLAUDE.md als auch
              AGENTS.md — mit ueberlappendem Inhalt. Wenn Claude beide automatisch laedt, kostet das
              doppelt Budget. Das ist schlimmer als gar nichts.
            </li>
            <li style={{ marginBottom: 8 }}>
              <strong>Entscheidungs-Kontrolle:</strong> Der Entwickler entscheidet, ob die Projekte
              AGENTS.md fuer ihn relevant ist. Nicht jedes Projekt mit AGENTS.md erwartet, dass Claude
              sie gleich liest.
            </li>
            <li>
              <strong>Klare Hierarchie:</strong> CLAUDE.md bleibt die primaere Claude-Konfiguration.
              AGENTS.md ist Ergaenzung, nicht Ersatz.
            </li>
          </ol>
        </div>

        <h3>Varianten des Import-Hinweises</h3>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>Variante 1 · Voll-Delegation</h4>
          <p style={{ marginBottom: 0, fontSize: '0.95rem' }}>
            Wenn AGENTS.md <em>fast alles</em> abdeckt:
          </p>
          <pre style={{ marginTop: 8, marginBottom: 0 }}>{`# CLAUDE.md

Alle Projekt-Regeln siehe: @AGENTS.md

## Claude-spezifische Ergaenzungen
- Pre-Decision-Protokoll
- Chronicle-Trigger`}</pre>
        </div>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>Variante 2 · Thematische Verweise</h4>
          <p style={{ marginBottom: 0, fontSize: '0.95rem' }}>
            Wenn du nur bestimmte Sektionen verlinken willst:
          </p>
          <pre style={{ marginTop: 8, marginBottom: 0 }}>{`# CLAUDE.md

## Build & Test
Commands: @AGENTS.md#commands

## Code-Stil
Konventionen: @AGENTS.md#codestil

## Claude-spezifisch
...`}</pre>
        </div>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>Variante 3 · Lazy-Load</h4>
          <p style={{ marginBottom: 0, fontSize: '0.95rem' }}>
            Wenn AGENTS.md sehr lang ist und nicht bei jeder Session gebraucht wird:
          </p>
          <pre style={{ marginTop: 8, marginBottom: 0 }}>{`# CLAUDE.md

## Bei Fragen zu Build, Deploy, Tools
Siehe: @AGENTS.md

## Alltag
[Knappe Fassung der wichtigsten Regeln hier inline]`}</pre>
          <p style={{ marginTop: 8, marginBottom: 0, fontSize: '0.88rem', color: 'var(--text-dim)' }}>
            Diese Variante nutzt aus, dass Claude Imports nur dann folgt, wenn er den Inhalt wirklich braucht.
          </p>
        </div>
      </div>
    </section>
  )
}
