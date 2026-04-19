export default function Chapter1() {
  return (
    <section id="k1">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 01</div>
        <h2>Was AGENTS.md ist.</h2>
        <p className="lede">
          Eine gemeinsame Konvention ueber KI-Entwicklungstools hinweg. Nicht von Anthropic definiert,
          aber von vielen gleichzeitig akzeptiert — eine Art Esperanto fuer KI-Assistenten.
        </p>

        <p>
          Das Problem ohne AGENTS.md: Wenn dein Team teils mit Claude Code, teils mit Cursor, teils
          mit Windsurf oder Aider arbeitet, hat jedes Tool seine eigene Konvention fuer die
          Kontext-Datei. Claude Code liest CLAUDE.md, Cursor liest <code>.cursorrules</code>,
          Aider liest <code>CONVENTIONS.md</code>. Das gleiche Wissen dreimal zu pflegen — genau das
          soll AGENTS.md verhindern.
        </p>

        <div className="metaphor-box">
          <div className="metaphor-label">In Laien-Worten</div>
          <p>
            Stell dir vor, du schreibst den Kuehlschrank-Zettel einmal auf Deutsch (fuer die deutsche Babysitterin), einmal auf Englisch (fuer die Austauschschuelerin), einmal auf Franzoesisch (fuer die Au-pair). Dreimal der gleiche Inhalt. AGENTS.md ist die gemeinsame Version in einer Sprache, die alle verstehen.
          </p>
        </div>

        <h3>Welche Tools lesen AGENTS.md?</h3>

        <div className="card">
          <ul style={{ marginBottom: 0 }}>
            <li style={{ marginBottom: 8 }}><strong>Cursor</strong> — liest AGENTS.md automatisch</li>
            <li style={{ marginBottom: 8 }}><strong>Windsurf</strong> — liest AGENTS.md automatisch</li>
            <li style={{ marginBottom: 8 }}><strong>Aider</strong> — liest AGENTS.md automatisch</li>
            <li style={{ marginBottom: 8 }}><strong>GitHub Copilot (Workspaces)</strong> — experimentelle Unterstuetzung</li>
            <li><strong>Claude Code</strong> — liest AGENTS.md <em>NICHT automatisch</em> (Ausnahme!)</li>
          </ul>
        </div>

        <p>
          Claude Code ist hier der Sonderfall: Es liest AGENTS.md nicht von selbst. Du musst sie
          explizit per <code>@AGENTS.md</code>-Import in deine CLAUDE.md einbinden. Das ist bewusst
          so gestaltet, um Verdopplung zu erkennen — mehr dazu in Kapitel 3.
        </p>

        <h3>Wann brauchst du AGENTS.md?</h3>

        <p>
          Drei Signale, die AGENTS.md sinnvoll machen:
        </p>

        <div className="card">
          <ol style={{ marginBottom: 0 }}>
            <li style={{ marginBottom: 8 }}><strong>Mixed-Tool-Team</strong> — Manche im Team nutzen Claude Code, andere Cursor oder Windsurf.</li>
            <li style={{ marginBottom: 8 }}><strong>Open-Source-Projekt</strong> — Du weisst nicht, welches Tool Contributoren nutzen werden. AGENTS.md ist der offene Standard.</li>
            <li><strong>Dogfooding mit mehreren Tools</strong> — Du testest verschiedene KI-Tools auf demselben Code und willst konsistente Instruktionen.</li>
          </ol>
        </div>

        <p>
          Bist du allein mit Claude Code unterwegs? Dann ist AGENTS.md eher Ballast. Bleib bei CLAUDE.md.
        </p>
      </div>
    </section>
  )
}
