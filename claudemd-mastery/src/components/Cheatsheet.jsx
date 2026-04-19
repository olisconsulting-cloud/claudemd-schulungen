export default function Cheatsheet() {
  return (
    <section id="cheatsheet" className="print-page">
      <div className="container">
        <div className="chapter-intro">
          <div className="eyebrow">Cheatsheet · A4-druckbar</div>
          <h2>Alles auf einer Seite.</h2>
          <p className="lede">
            Der verdichtete Kern der Schulung zum Ausdrucken oder an die Wand.
            <span className="badge badge-info" style={{ marginLeft: 8 }}>Tipp: Strg/Cmd + P</span>
          </p>
        </div>

        <div className="cheatsheet">
          <h3 className="glow-text">CLAUDE.md Mastery · Cheatsheet</h3>

          <div className="cheatsheet-grid">
            <div>
              <h4>Accuracy-Zonen</h4>
              <ul>
                <li><code>&lt;60</code> · ~85–90% · optimal</li>
                <li><code>60–100</code> · ~80–85% · Sweet Spot</li>
                <li><code>100–200</code> · ~70–80% · Anthropic-Max</li>
                <li><code>200–500</code> · ~50–65% · Accuracy fällt</li>
                <li><code>500+</code> · ~30–50% · kontraproduktiv</li>
              </ul>
            </div>

            <div>
              <h4>Die 8 Prinzipien</h4>
              <ul>
                <li>① Länge ist Accuracy</li>
                <li>② Nur Non-Obvious rein</li>
                <li>③ Alles Ableitbare raus</li>
                <li>④ Konkret &gt; Abstrakt</li>
                <li>⑤ Hierarchie addiert sich</li>
                <li>⑥ „may or may not be relevant"</li>
                <li>⑦ Skills/Hooks statt Rules</li>
                <li>⑧ Pointer statt Kopien</li>
              </ul>
            </div>

            <div>
              <h4>Entscheidungsbaum</h4>
              <ul>
                <li>Aus Code ableitbar? → raus</li>
                <li>Muss enforced sein? → Hook</li>
                <li>Mehrstufiger Workflow? → Skill</li>
                <li>Gilt für alle Projekte? → global</li>
                <li>Gilt nur hier? → projekt</li>
                <li>Wechselt oft? → .local.md</li>
              </ul>
            </div>

            <div>
              <h4>Imperativ-Patterns</h4>
              <ul>
                <li>Trigger-Action: „Wenn X, tu Y"</li>
                <li>Negativ: „DO NOT X"</li>
                <li>Emphasis: IMPORTANT / YOU MUST</li>
                <li>Konkret: „2 Spaces" nicht „schön"</li>
                <li>Sprache in Zielsprache</li>
              </ul>
            </div>

            <div>
              <h4>Anti-Patterns</h4>
              <ul>
                <li>Linter-Jobs (→ Linter)</li>
                <li>Persona-Theater (Ballast)</li>
                <li>/init blind (−3% Success)</li>
                <li>File-für-File-Liste (Redundanz)</li>
                <li>Prosa-Style-Guide (nicht testbar)</li>
                <li>Inline-Changelog (wächst organisch)</li>
                <li>Redundanz zu rules/*</li>
                <li>Selbstverständliches</li>
              </ul>
            </div>

            <div>
              <h4>Skalierungs-Werkzeuge</h4>
              <ul>
                <li><code>@docs/FILE.md</code> · Imports</li>
                <li><code>paths:</code> Frontmatter · scoped Rules</li>
                <li><code>&lt;!-- --&gt;</code> · gestrippt, 0 Tokens</li>
                <li><code>.local.md</code> · höchste Priorität</li>
                <li>Skills · on-demand</li>
                <li>Hooks · enforced</li>
              </ul>
            </div>

            <div>
              <h4>3-Minuten-Review</h4>
              <ul>
                <li>① Zeilen zählen, Zone</li>
                <li>② Hierarchie-Summe rechnen</li>
                <li>③ Golden-Rule-Test pro Zeile</li>
                <li>④ Anti-Pattern-Check</li>
                <li>⑤ Imperativ-Check</li>
                <li>⑥ Sortieren: Skill/Hook/bleibt</li>
              </ul>
            </div>

            <div>
              <h4>Golden Rule</h4>
              <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1rem', lineHeight: 1.5, color: 'var(--text)', margin: 0 }}>
                „Würde Claude ohne diese Zeile Fehler machen? Wenn nein — streich sie."
              </p>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-mute)', marginTop: 8 }}>
                — Anthropic best-practices
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
