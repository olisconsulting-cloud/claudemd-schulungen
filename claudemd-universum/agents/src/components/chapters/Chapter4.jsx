export default function Chapter4() {
  return (
    <section id="k4">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 04</div>
        <h2>Dual-Pflege vermeiden.</h2>
        <p className="lede">
          Der groesste Fallstrick bei AGENTS.md ist nicht die Einfuehrung — es ist die Pflege ueber Zeit.
          Ohne klare Rollen-Trennung wird aus Mehrwert schnell Ballast.
        </p>

        <div className="metaphor-box">
          <div className="metaphor-label">In Laien-Worten</div>
          <p>
            Wenn du an der Kuehlschranktuer <em>und</em> am Regal-Ordner dieselben Regeln pflegen musst, wirst du irgendwann eine vergessen. Die beiden driften auseinander. Spaeter weiss niemand mehr, welche Version gilt. Das ist der Dual-Pflege-Tod.
          </p>
        </div>

        <h3>Das Single-Source-Prinzip</h3>

        <p>
          Jede Regel hat <em>eine</em> Heimat. Nicht zwei. Falls du eine Regel in AGENTS.md hast,
          steht sie nicht auch in CLAUDE.md. Falls du sie in CLAUDE.md hast, dann nicht auch in
          AGENTS.md. Ausnahme: ein <em>Import-Verweis</em> — aber das ist ja kein Duplikat, sondern ein Link.
        </p>

        <div className="card" style={{ borderLeft: '2px solid var(--bad)' }}>
          <h4 style={{ marginTop: 0, color: 'var(--bad)' }}>✗ Was du NICHT machen solltest</h4>
          <pre style={{ marginTop: 8, marginBottom: 0, fontSize: '0.85rem' }}>{`# AGENTS.md (100 Zeilen)
- Commit-Nachrichten auf Deutsch
- Tests mit vitest laufen lassen
- Build: npm run build
...

# CLAUDE.md (80 Zeilen)
- Commit-Nachrichten auf Deutsch     ← DUPLIKAT
- Tests mit vitest laufen lassen     ← DUPLIKAT
- Build: npm run build               ← DUPLIKAT
...`}</pre>
          <p style={{ marginTop: 8, marginBottom: 0 }}>
            Das ist der direkte Weg ins Drift-Chaos. In 3 Monaten steht in einer Datei „vitest",
            in der anderen „jest" — und niemand weiss, welches Tool jetzt wirklich gilt.
          </p>
        </div>

        <div className="card" style={{ borderLeft: '2px solid var(--ok)' }}>
          <h4 style={{ marginTop: 0, color: 'var(--ok)' }}>✓ Wie es richtig geht</h4>
          <pre style={{ marginTop: 8, marginBottom: 0, fontSize: '0.85rem' }}>{`# AGENTS.md (100 Zeilen, Single Source)
- Commit-Nachrichten auf Deutsch
- Tests mit vitest laufen lassen
- Build: npm run build
...

# CLAUDE.md (30 Zeilen, schlank)
Alle universellen Regeln siehe: @AGENTS.md

## Claude-spezifisch
- Pre-Decision-Protokoll
- Chronicle bei Durchbruechen
...`}</pre>
        </div>

        <h3>Die Umstellungs-Routine</h3>

        <p>
          Hast du schon doppelte Inhalte? Hier die Aufraeum-Routine, Schritt fuer Schritt:
        </p>

        <div className="card">
          <ol style={{ marginBottom: 0 }}>
            <li style={{ marginBottom: 10 }}>
              <strong>Inventar machen.</strong> Drucke beide Dateien aus (oder leg sie nebeneinander).
              Markiere Zeilen, die inhaltlich identisch oder sehr aehnlich sind.
            </li>
            <li style={{ marginBottom: 10 }}>
              <strong>Entscheidung pro Duplikat:</strong> Gehoert die Regel in AGENTS.md (universell)
              oder in CLAUDE.md (Claude-spezifisch)? Im Zweifelsfall: AGENTS.md.
            </li>
            <li style={{ marginBottom: 10 }}>
              <strong>Ein Ort, ein Inhalt.</strong> Loesche das Duplikat aus der anderen Datei. Ohne
              Angst — du kannst jederzeit einen Import setzen.
            </li>
            <li style={{ marginBottom: 10 }}>
              <strong>Import-Verweise setzen.</strong> In der Datei, aus der du geloescht hast, setze
              einen Import auf die andere: <code>Details siehe @AGENTS.md</code>.
            </li>
            <li>
              <strong>Test.</strong> Starte eine neue Claude-Code-Session. Pruef, ob Claude sich
              genauso verhaelt wie vorher. Wenn nicht: war die Regel vielleicht wichtiger, als du
              dachtest?
            </li>
          </ol>
        </div>

        <h3>Anti-Pattern · der „sichere Platz"</h3>

        <div className="card" style={{ borderLeft: '2px solid var(--warn)' }}>
          <h4 style={{ marginTop: 0, color: 'var(--warn)' }}>⚠ Haeufiger Denkfehler</h4>
          <p style={{ marginBottom: 0 }}>
            „Ich schreib's in <em>beide</em> Dateien, dann ist es sicher." Falsch. Das Gegenteil ist
            der Fall: Je mehr Kopien, desto hoeher die Wahrscheinlichkeit, dass sie auseinanderdriften.
            Die „sicherste" Stelle ist die <em>einzige</em> Stelle — plus ein Import, falls die andere
            Datei Bezug nehmen muss.
          </p>
        </div>

        <div className="divider" />

        <div className="card" style={{ borderLeft: '2px solid var(--accent)' }}>
          <h4 style={{ marginTop: 0 }}>Merksatz fuer AGENTS.md</h4>
          <p style={{ marginBottom: 0, fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.1rem' }}>
            „Ein Fakt, ein Ort. Importe statt Kopien. Claude-Spezifisches in CLAUDE.md, Universelles in AGENTS.md."
          </p>
        </div>
      </div>
    </section>
  )
}
