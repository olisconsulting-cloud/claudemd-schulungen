export default function Chapter5() {
  return (
    <section id="k5">
      <div className="container">
        <div className="chapter-intro">
          <div className="eyebrow">Kapitel 05 · Global vs. Projekt</div>
          <h2>Wo gehört welche Regel hin?</h2>
          <p className="lede">
            Die häufigste Verschwendung: Projekt-spezifische Dinge in der globalen CLAUDE.md,
            generische Prinzipien in jeder Projekt-CLAUDE.md. Beides falsch.
          </p>
        </div>

        <div className="container-narrow" style={{ padding: 0, marginBottom: 'var(--s-5)' }}>
          <div className="metaphor-box">
            <div className="metaphor-label">In Laien-Worten</div>
            <p>
              Die globale Datei ist <em>wie du arbeitest</em> — das gilt an jedem Arbeitsplatz. Die Projekt-Datei ist die Eigenheit <em>dieses</em> Buero-Raums — der quietschende Stuhl, der Drucker der nur Papierschacht 2 mag. Die <code>.local</code>-Datei ist der Zettel in deiner Schublade, den nur du siehst und nicht mit dem Team teilst.
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--s-4)' }}>
          <div className="card">
            <h3 style={{ marginTop: 0, color: 'var(--accent-hi)' }}>Globale CLAUDE.md</h3>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-mute)', marginBottom: 12 }}>~/.claude/CLAUDE.md</div>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-dim)' }}>Universelle Arbeitsweise, die für <em>jedes</em> deiner Projekte gilt.</p>
            <div style={{ fontSize: '0.88rem' }}>
              <strong style={{ color: 'var(--ok)' }}>Gehört rein:</strong>
              <ul style={{ marginTop: 4, paddingLeft: 20, color: 'var(--text-dim)' }}>
                <li>Sprach-Präferenz (Antworten auf Deutsch)</li>
                <li>Kommunikations-Stil (kurz vs. ausführlich)</li>
                <li>Pre-Decision-Protokoll</li>
                <li>Session-Ende-Routine</li>
                <li>Meta-Prinzipien (wie du arbeitest)</li>
              </ul>
              <strong style={{ color: 'var(--bad)', display: 'block', marginTop: 12 }}>Gehört nicht rein:</strong>
              <ul style={{ marginTop: 4, paddingLeft: 20, color: 'var(--text-dim)' }}>
                <li>Build-Commands (projekt-spezifisch)</li>
                <li>Framework-Konventionen</li>
                <li>Dateistruktur-Beschreibungen</li>
                <li>Gotchas einzelner Codebases</li>
              </ul>
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginTop: 0, color: 'var(--accent-hi)' }}>Projekt-CLAUDE.md</h3>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-mute)', marginBottom: 12 }}>./CLAUDE.md</div>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-dim)' }}>Alles was Claude über <em>dieses</em> Projekt wissen muss und nicht aus Code ableiten kann.</p>
            <div style={{ fontSize: '0.88rem' }}>
              <strong style={{ color: 'var(--ok)' }}>Gehört rein:</strong>
              <ul style={{ marginTop: 4, paddingLeft: 20, color: 'var(--text-dim)' }}>
                <li>Bash-Commands (build, test, deploy)</li>
                <li>Architektur-Entscheidungen (das WARUM)</li>
                <li>Gotchas (Port-Konflikte, Legacy-Ordner)</li>
                <li>Test-Runner + preferred Workflows</li>
                <li>Branch-/Commit-Konventionen des Teams</li>
              </ul>
              <strong style={{ color: 'var(--bad)', display: 'block', marginTop: 12 }}>Gehört nicht rein:</strong>
              <ul style={{ marginTop: 4, paddingLeft: 20, color: 'var(--text-dim)' }}>
                <li>Globale Arbeitsweise (ist schon global)</li>
                <li>Standard-Framework-Conventions</li>
                <li>Datei-für-Datei-Beschreibungen</li>
                <li>LLM-generierter Default-Content</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="tool" style={{ marginTop: 'var(--s-5)' }}>
          <div className="tool-label">Entscheidungsbaum · „Gehört das in CLAUDE.md?"</div>
          <h3>5 Fragen. Dann weißt du es.</h3>

          <div className="tree">
            <div className="tree-node">
              <div className="tree-q">① Kann Claude es aus dem Code ablesen?</div>
              <div className="tree-branch">
                <span className="tree-branch-label">Ja →</span>
                <span className="tree-branch-content">Raus. Claude liest ohnehin den Code.</span>
              </div>
              <div className="tree-branch">
                <span className="tree-branch-label">Nein →</span>
                <span className="tree-branch-content">Weiter zu Frage 2.</span>
              </div>
            </div>

            <div className="tree-node">
              <div className="tree-q">② Ist es eine deterministische Regel („Claude muss immer X tun")?</div>
              <div className="tree-branch">
                <span className="tree-branch-label">Ja →</span>
                <span className="tree-branch-content">Besser Hook. CLAUDE.md ist advisory, Hooks sind enforced.</span>
              </div>
              <div className="tree-branch">
                <span className="tree-branch-label">Nein →</span>
                <span className="tree-branch-content">Weiter zu Frage 3.</span>
              </div>
            </div>

            <div className="tree-node">
              <div className="tree-q">③ Ist es ein Workflow / Playbook mit mehreren Schritten?</div>
              <div className="tree-branch">
                <span className="tree-branch-label">Ja →</span>
                <span className="tree-branch-content">Besser Skill. Lädt on-demand, kostet nichts bis es gebraucht wird.</span>
              </div>
              <div className="tree-branch">
                <span className="tree-branch-label">Nein →</span>
                <span className="tree-branch-content">Weiter zu Frage 4.</span>
              </div>
            </div>

            <div className="tree-node">
              <div className="tree-q">④ Gilt es für <em>alle</em> deine Projekte oder nur für dieses eine?</div>
              <div className="tree-branch">
                <span className="tree-branch-label">Alle →</span>
                <span className="tree-branch-content"><code>~/.claude/CLAUDE.md</code> (globale Datei).</span>
              </div>
              <div className="tree-branch">
                <span className="tree-branch-label">Nur hier →</span>
                <span className="tree-branch-content">Weiter zu Frage 5.</span>
              </div>
            </div>

            <div className="tree-node">
              <div className="tree-q">⑤ Wechselt der Inhalt häufig / ist er experimentell?</div>
              <div className="tree-branch">
                <span className="tree-branch-label">Ja →</span>
                <span className="tree-branch-content"><code>./CLAUDE.local.md</code> (wird zuletzt geladen, gewinnt bei Konflikt, nicht im Git).</span>
              </div>
              <div className="tree-branch">
                <span className="tree-branch-label">Nein →</span>
                <span className="tree-branch-content"><code>./CLAUDE.md</code> (projekt-spezifisch, im Git).</span>
              </div>
            </div>
          </div>
        </div>

        <div className="container-narrow" style={{ padding: 0 }}>
          <blockquote className="quote">
            „Every line earns its place."
            <cite>— Boris Cherny · Creator Claude Code bei Anthropic · ~100-Zeilen-Workflow</cite>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
