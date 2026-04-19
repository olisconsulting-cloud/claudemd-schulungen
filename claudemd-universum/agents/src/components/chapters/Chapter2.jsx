export default function Chapter2() {
  return (
    <section id="k2">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 02</div>
        <h2>Unterschied zu CLAUDE.md.</h2>
        <p className="lede">
          Inhaltlich sehr aehnlich, aber nicht identisch. Die Unterschiede entscheiden, wie du
          die Arbeit zwischen beiden Dateien aufteilst.
        </p>

        <div className="metaphor-box">
          <div className="metaphor-label">In Laien-Worten</div>
          <p>
            CLAUDE.md ist der Brief, den du speziell deiner Babysitterin schreibst — mit ihrem Namen, mit privaten Codewoertern. AGENTS.md ist der offizielle Regeln-Aushang am Haus, den auch fremde Dienstleister lesen. Der Aushang ist universeller, der Brief ist persoenlicher.
          </p>
        </div>

        <h3>Die wichtigen Unterschiede</h3>

        <div style={{ overflowX: 'auto', margin: 'var(--s-4) 0' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95rem' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: 'var(--s-3)', borderBottom: '1px solid var(--line-strong)', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-mute)' }}>Dimension</th>
                <th style={{ textAlign: 'left', padding: 'var(--s-3)', borderBottom: '1px solid var(--line-strong)', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-mute)' }}>CLAUDE.md</th>
                <th style={{ textAlign: 'left', padding: 'var(--s-3)', borderBottom: '1px solid var(--line-strong)', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-mute)' }}>AGENTS.md</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Leser</td>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Nur Claude Code</td>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Alle KI-Tools</td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Laden</td>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Automatisch</td>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>In Claude Code nur per @-Import</td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Ton</td>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Claude-spezifisch</td>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Tool-neutral</td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Claude-Features</td>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Nutzbar (Skills, Hooks)</td>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Nicht nutzbar (wuerden andere Tools verwirren)</td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--s-3)' }}>Typischer Inhalt</td>
                <td style={{ padding: 'var(--s-3)' }}>Workflow, Claude-Hints, @Imports</td>
                <td style={{ padding: 'var(--s-3)' }}>Gotchas, Konventionen, Commands</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>Was gehoert in welche Datei?</h3>

        <div className="card">
          <h4 style={{ marginTop: 0, color: 'var(--accent-hi)' }}>In AGENTS.md (universell)</h4>
          <ul style={{ marginBottom: 0 }}>
            <li>Build-/Test-/Deploy-Commands</li>
            <li>Codestil-Regeln, die tool-unabhaengig sind</li>
            <li>Architektur-Hinweise</li>
            <li>Projekt-Gotchas</li>
            <li>Branch- und Commit-Konventionen</li>
          </ul>
        </div>

        <div className="card">
          <h4 style={{ marginTop: 0, color: 'var(--accent-hi)' }}>In CLAUDE.md (Claude-spezifisch)</h4>
          <ul style={{ marginBottom: 0 }}>
            <li><code>@AGENTS.md</code>-Import-Hinweis</li>
            <li>Skill-Invocation-Hinweise</li>
            <li>Claude-spezifische Verhaltensregeln (Pre-Decision-Protokoll, Chronicle)</li>
            <li>Verweise auf andere Claude-Dateien (@CONTEXT.md, @REFERENCES.md)</li>
          </ul>
        </div>

        <p style={{ fontSize: '0.92rem', fontStyle: 'italic', color: 'var(--text-dim)' }}>
          Kurz: Was alle Tools gleich behandeln sollen, gehoert in AGENTS.md. Was nur Claude macht,
          gehoert in CLAUDE.md.
        </p>
      </div>
    </section>
  )
}
