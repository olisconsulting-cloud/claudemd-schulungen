export default function Chapter4() {
  return (
    <section id="k4">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 04</div>
        <h2>Skill vs. Rule vs. Hook — wann was?</h2>
        <p className="lede">
          Die drei Mechanismen im Claude-Code-Oekosystem. Jedes hat seinen Platz. Die falsche Wahl
          kostet Budget oder Garantie.
        </p>

        <div className="metaphor-box">
          <div className="metaphor-label">In Laien-Worten</div>
          <p>
            <strong>Rule</strong> ist die Hausordnung: immer gueltig, an der Wand.<br />
            <strong>Skill</strong> ist die Werkzeugkiste im Keller: bei Bedarf holen.<br />
            <strong>Hook</strong> ist die Tuer-Verriegelung: wird automatisch durchgesetzt, auch gegen den Willen.
          </p>
        </div>

        <h3>Die Entscheidungsmatrix</h3>

        <div style={{ overflowX: 'auto', margin: 'var(--s-4) 0' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.92rem' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: 'var(--s-3)', borderBottom: '1px solid var(--line-strong)', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-mute)' }}>Kriterium</th>
                <th style={{ textAlign: 'left', padding: 'var(--s-3)', borderBottom: '1px solid var(--line-strong)', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-mute)' }}>Rule (CLAUDE.md)</th>
                <th style={{ textAlign: 'left', padding: 'var(--s-3)', borderBottom: '1px solid var(--line-strong)', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-mute)' }}>Skill</th>
                <th style={{ textAlign: 'left', padding: 'var(--s-3)', borderBottom: '1px solid var(--line-strong)', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-mute)' }}>Hook</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Laden</td>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Always-on</td>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>On-Demand</td>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Event-getriggert</td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Enforcement</td>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Advisory</td>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Advisory</td>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)', color: 'var(--ok)' }}><strong>Deterministisch</strong></td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Budget-Kosten</td>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Voll jede Session</td>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)', color: 'var(--ok)' }}>Nur bei Aktivierung</td>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)', color: 'var(--ok)' }}>Keine (extern)</td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Typisch fuer</td>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Statische Fakten</td>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Mehrstufige Workflows</td>
                <td style={{ padding: 'var(--s-3)', borderBottom: '1px solid var(--line)' }}>Verbote, Quality-Gates</td>
              </tr>
              <tr>
                <td style={{ padding: 'var(--s-3)' }}>Beispiel</td>
                <td style={{ padding: 'var(--s-3)' }}>„Commit auf Deutsch"</td>
                <td style={{ padding: 'var(--s-3)' }}>„Landing Page bauen"</td>
                <td style={{ padding: 'var(--s-3)' }}>„Blockiere rm -rf"</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>Die drei Fragen zur Triage</h3>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>Frage 1 · Muss die Regel deterministisch durchgesetzt werden?</h4>
          <p style={{ marginBottom: 0 }}>
            Ja → <strong>Hook</strong>. Ein Hook laeuft ausserhalb des LLMs und kann nicht ignoriert werden.
            Fuer Security, Datenschutz, unwiderrufliche Aktionen: Nur Hooks.
          </p>
        </div>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>Frage 2 · Ist es ein mehrstufiger Workflow?</h4>
          <p style={{ marginBottom: 0 }}>
            Ja → <strong>Skill</strong>. Workflows haben mehrere Schritte, die je nach Kontext angepasst werden.
            Der Skill laedt nur, wenn er relevant ist, und sein Budget bleibt dort wo er hingehoert.
          </p>
        </div>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>Frage 3 · Ist es ein statischer Fakt, der immer gilt?</h4>
          <p style={{ marginBottom: 0 }}>
            Ja → <strong>Rule</strong> (CLAUDE.md oder rules/). Fakten wie „Python 3.12 ist Standard"
            oder „Commit-Nachrichten auf Deutsch" bleiben in CLAUDE.md.
          </p>
        </div>

        <blockquote className="quote">
          „The model should never be the sole enforcer of its own constraints."
          <cite>— Community-Konsens · GitHub Issue #32193</cite>
        </blockquote>
      </div>
    </section>
  )
}
