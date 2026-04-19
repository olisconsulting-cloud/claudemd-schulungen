export default function Chapter9() {
  return (
    <section id="k9">
      <div className="container">
        <div className="chapter-intro">
          <div className="eyebrow">Kapitel 09 · Wann welche Datei?</div>
          <h2>Skills, Hooks, CLAUDE.md — wann was?</h2>
          <p className="lede">
            Das ist die groesste Weichenstellung, die fast alle verpassen. Die richtige Wahl
            halbiert dein Budget und verdoppelt die Zuverlaessigkeit.
          </p>
        </div>

        <div className="container-narrow" style={{ padding: 0, marginBottom: 'var(--s-5)' }}>
          <div className="metaphor-box">
            <div className="metaphor-label">In Laien-Worten</div>
            <p>
              CLAUDE.md ist ein <strong>Zettel</strong> — eine Empfehlung. Der Praktikant kann ihn ignorieren.
              Skills sind <strong>Werkzeuge</strong> in der Kiste — er holt sie, wenn er sie braucht.
              Hooks sind die <strong>Tuer-Verriegelung</strong> — die oeffnet sich fuer bestimmte Leute einfach nicht, egal ob der Praktikant das will oder nicht.
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--s-4)' }}>
          <div className="card">
            <div className="eyebrow" style={{ color: 'var(--info)' }}>Empfehlung · Immer geladen</div>
            <h3 style={{ marginTop: 0 }}>CLAUDE.md</h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-dim)' }}>
              Fakten, die in <em>jeder</em> Session gelten und Claude nicht selbst herausfinden kann.
            </p>
            <div style={{ fontSize: '0.85rem' }}>
              <div style={{ marginBottom: 6 }}><strong>Befolgung:</strong> Empfehlung — Claude kann sie ignorieren</div>
              <div style={{ marginBottom: 6 }}><strong>Kosten:</strong> voll bei jeder Session</div>
              <div style={{ marginBottom: 6 }}><strong>Typisch:</strong> Start-Befehle, Architektur, Fallen im Projekt</div>
              <div><strong>Grenze:</strong> hoechstens 200 Zeilen empfohlen</div>
            </div>
          </div>

          <div className="card">
            <div className="eyebrow" style={{ color: 'var(--ok)' }}>Empfehlung · Bei Bedarf geladen</div>
            <h3 style={{ marginTop: 0 }}>Skills</h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-dim)' }}>
              Anleitungen und Arbeitsablaeufe — werden nur geladen, wenn Claude entscheidet, dass der Skill passt.
            </p>
            <div style={{ fontSize: '0.85rem' }}>
              <div style={{ marginBottom: 6 }}><strong>Befolgung:</strong> Empfehlung, aber strukturiert</div>
              <div style={{ marginBottom: 6 }}><strong>Kosten:</strong> erst wenn aufgerufen</div>
              <div style={{ marginBottom: 6 }}><strong>Typisch:</strong> „Landing Page bauen", „Code-Review machen"</div>
              <div><strong>Grenze:</strong> SKILL.md unter 500 Zeilen</div>
            </div>
          </div>

          <div className="card">
            <div className="eyebrow" style={{ color: 'var(--accent)' }}>Verbindlich · Immer eingehalten</div>
            <h3 style={{ marginTop: 0 }}>Hooks</h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-dim)' }}>
              Kleine Befehle, die vom System ausgefuehrt werden — nicht von Claude selbst. 100% zuverlaessig.
            </p>
            <div style={{ fontSize: '0.85rem' }}>
              <div style={{ marginBottom: 6 }}><strong>Befolgung:</strong> immer, ohne Ausnahme</div>
              <div style={{ marginBottom: 6 }}><strong>Kosten:</strong> keine (laeuft ausserhalb von Claude)</div>
              <div style={{ marginBottom: 6 }}><strong>Typisch:</strong> „Blockiere `rm -rf`", „Teste vor jedem Commit"</div>
              <div><strong>Grenze:</strong> nur fuer eindeutige, immer gleiche Aktionen</div>
            </div>
          </div>
        </div>

        <div className="container-narrow" style={{ padding: 0, marginTop: 'var(--s-5)' }}>
          <h3>Die Zahl, die alles sagt</h3>
          <p>
            Eine Analyse aus 2026 hat verglichen: Regeln als Text in CLAUDE.md vs. als ausfuehrbares
            Skript in einem Skill. Ergebnis:
          </p>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '3.2rem', color: 'var(--accent-hi)', fontWeight: 400, lineHeight: 1 }}>
              −90%
            </div>
            <div style={{ color: 'var(--text-dim)', marginTop: 8, fontSize: '0.92rem' }}>
              weniger Budget-Kosten bei ausfuehrbaren Skripten (in Skills) gegenueber reinen
              Text-Anweisungen in CLAUDE.md — und zuverlaessiger noch dazu.
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-mute)', marginTop: 12 }}>
              Quelle: mindstudio.ai · Skills vs. Text-Anweisungen im Vergleich 2026
            </div>
          </div>

          <blockquote className="quote">
            „Unlike CLAUDE.md content, a skill's body loads only when it's used, so long reference
            material costs almost nothing until you need it."
            <cite>— Anthropic Docs · code.claude.com/docs/en/skills</cite>
          </blockquote>

          <div className="card" style={{ borderLeft: '2px solid var(--accent)' }}>
            <h4 style={{ marginTop: 0 }}>Tiefer einsteigen</h4>
            <p style={{ marginBottom: 0, fontSize: '0.95rem' }}>
              Skills, Hooks und verwandte Dateitypen haben eigene Schulungen im Universum:{' '}
              <a href="../../claudemd-universum/skills/dist/index.html">SKILL.md —
              Aufbau, Beschreibungs-Feld, Laden bei Bedarf →</a>{' '}
              und{' '}
              <a href="../../claudemd-universum/rules/dist/index.html">rules/*.md mit
              Pfad-Filter →</a>
            </p>
          </div>

          <h3>Die Grenze der Empfehlung</h3>
          <p>
            Hier ein Satz, der als Mantra dienen sollte — aus einer Community-Diskussion im
            offiziellen Claude-Code-Repo:
          </p>

          <blockquote className="quote">
            „The model should never be the sole enforcer of its own constraints."
            <cite>— Community-Konsens · GitHub Issue #32193 · März 2026</cite>
          </blockquote>

          <p>
            Uebersetzt: Wenn eine Regel <strong>niemals</strong> gebrochen werden darf
            (Sicherheit, Datenschutz, Dinge die man nicht rueckgaengig machen kann), gehoert
            sie <strong>nicht</strong> in CLAUDE.md. Sondern in einen Hook. Der Hook stoppt
            die Aktion, bevor Claude sie ueberhaupt ausfuehren kann — wie eine Tuer-Verriegelung,
            die sich einfach nicht oeffnet.
          </p>

          <div className="card">
            <h4>Beispiel: „Niemals <code>rm -rf</code>"</h4>
            <p style={{ marginBottom: 8 }}><strong>Schwach:</strong> CLAUDE.md sagt „WICHTIG: NIEMALS rm -rf ausfuehren". Kann trotzdem passieren — Claude kann die Regel uebersehen.</p>
            <p style={{ marginBottom: 0 }}><strong>Stark:</strong> Ein Hook prueft jeden Befehl, den Claude ausfuehren will. Wenn „rm -rf" drinsteht, wird der Befehl blockiert — vom System, nicht von Claude. Kann <em>nicht</em> passieren.</p>
          </div>

          <div className="divider" />

          <h3>Die 3-Fragen-Entscheidung</h3>
          <ol style={{ paddingLeft: 24 }}>
            <li style={{ marginBottom: 12 }}>
              <strong>Darf diese Regel niemals gebrochen werden?</strong><br />
              <span style={{ color: 'var(--text-dim)' }}>→ Ja = Hook. Fertig.</span>
            </li>
            <li style={{ marginBottom: 12 }}>
              <strong>Ist es eine Anleitung mit mehreren Schritten?</strong><br />
              <span style={{ color: 'var(--text-dim)' }}>→ Ja = Skill. Wird nur bei Bedarf geladen.</span>
            </li>
            <li>
              <strong>Ist es ein einfacher Fakt, der immer gilt?</strong><br />
              <span style={{ color: 'var(--text-dim)' }}>→ Ja = CLAUDE.md (Projekt oder Global, siehe Kapitel 5).</span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}
