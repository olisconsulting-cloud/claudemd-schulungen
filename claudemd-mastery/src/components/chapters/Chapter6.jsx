export default function Chapter6() {
  return (
    <section id="k6">
      <div className="container">
        <div className="chapter-intro">
          <div className="eyebrow">Kapitel 06 · Der Imperativ</div>
          <h2>Schreib Befehle, keine Bitten.</h2>
          <p className="lede">
            Anthropic empfiehlt <strong>offiziell</strong>: Emphasis durch „IMPORTANT" oder
            „YOU MUST" erhöht Adherence messbar. Das ist keine Stil-Frage, das ist Mechanik.
          </p>
        </div>

        <div className="container-narrow" style={{ padding: 0 }}>
          <div className="metaphor-box">
            <div className="metaphor-label">In Laien-Worten</div>
            <p>
              Wuerde ein Feuerwehrmann rufen: „Koenntest du bitte vielleicht, wenn es nicht zu viele Umstaende macht, das Wasser aufdrehen?" — Nein. Er sagt: „Wasser marsch." Kurz, klar, kein Missverstaendnis. Regeln fuer Claude funktionieren genauso: Je direkter, desto ernster werden sie genommen.
            </p>
          </div>

          <blockquote className="quote">
            „You can tune instructions by adding emphasis (e.g., 'IMPORTANT' or 'YOU MUST') to improve adherence."
            <cite>— Anthropic Docs · code.claude.com/docs/en/best-practices</cite>
          </blockquote>

          <h3>Vier Formulierungs-Patterns, die messbar besser wirken</h3>

          <div className="pair">
            <div className="pair-side bad">
              <div className="pair-tag">✗ Deskriptiv</div>
              <pre>{`Im Repository gibt es eine Konvention,
dass Branches nach dem Schema typ/name
benannt werden. Bitte achte möglichst
darauf, dies auch zu tun.`}</pre>
            </div>
            <div className="pair-side good">
              <div className="pair-tag">✓ Imperativ</div>
              <pre>{`IMPORTANT: Branch-Namen IMMER als
typ/name (z.B. feat/dark-mode).
Keine anderen Formate erlaubt.`}</pre>
            </div>
          </div>

          <h4>Pattern 1 · Trigger-Action</h4>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.95rem' }}>
            Formuliere „Wenn X passiert, tu Y." Das ist maschinenfreundlich, weil die Regel einen
            klaren Aktivierungs-Moment hat.
          </p>
          <pre>{`Bad:  Tests sind wichtig.
Good: Wenn du eine .ts-Datei editierst, lauf 'npm test' bevor du committest.`}</pre>

          <h4>Pattern 2 · Negativ schlägt oft positiv</h4>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.95rem' }}>
            Verbote sind spezifischer als Gebote — sie haben weniger Varianten. „Tu kein X" ist
            einfacher zu befolgen als „Tu Y" (weil Y viele Formen haben kann).
          </p>
          <pre>{`Bad:  Benutze strict mode.
Good: DO NOT use TypeScript 'any'. Strict mode ist aktiv.`}</pre>

          <h4>Pattern 3 · Emphasis-Marker für Kritisches</h4>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.95rem' }}>
            <code>IMPORTANT</code>, <code>YOU MUST</code>, <code>NEVER</code>, <code>ALWAYS</code>.
            Nicht überall. Nur für die 2–3 Regeln, die wirklich weh tun, wenn Claude sie bricht.
          </p>
          <pre>{`IMPORTANT: NIEMALS direkt auf main committen.
IMPORTANT: NIEMALS .env, credentials.json, secrets/ committen.`}</pre>

          <h4>Pattern 4 · Sprach-Konsistenz (selbst-verstärkend)</h4>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.95rem' }}>
            Eine Regel „Antworte auf Deutsch" sollte <strong>selbst auf Deutsch geschrieben</strong> sein.
            Englisch-Deutsch-Mix schwächt genau diese Regel — Claude neigt dazu, in der Sprache
            der <em>jüngsten</em> Instruktion zu antworten.
          </p>

          <div className="pair">
            <div className="pair-side bad">
              <div className="pair-tag">✗ Mixed</div>
              <pre>{`## Communication
- Respond in German
- Explain patterns shortly
- Be concise`}</pre>
            </div>
            <div className="pair-side good">
              <div className="pair-tag">✓ Selbst-verstärkend</div>
              <pre>{`## Kommunikation
- Antworte IMMER auf Deutsch
- Erkläre Patterns kurz
- Sei knapp`}</pre>
            </div>
          </div>

          <div className="divider" />

          <h3>Die Grenze des Imperativs</h3>
          <p>
            <strong>IMPORTANT und YOU MUST erhöhen Adherence. Sie garantieren nichts.</strong>
            Ein dokumentierter Fall aus dem offiziellen GitHub-Repo zeigt das deutlich:
          </p>

          <blockquote className="quote">
            „13 violations of a zero-tolerance rule across multiple sessions, despite the rule being
            prominently formatted in CLAUDE.md. Claude's own analysis: &#39;I keep making an
            in-the-moment judgment that the rule surely doesn&#39;t apply here. That judgment is always wrong.&#39;"
            <cite>— GitHub Issue #32193 · anthropics/claude-code · März 2026</cite>
          </blockquote>

          <p>
            Für Regeln, die <em>niemals</em> gebrochen werden dürfen, reicht CLAUDE.md nicht.
            Dafür gibt es Hooks. Kommt in Kapitel 9.
          </p>
        </div>
      </div>
    </section>
  )
}
