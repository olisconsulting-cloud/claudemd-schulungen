export default function Chapter1() {
  return (
    <section id="k1">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 01 · Mentales Modell</div>
        <h2>Was CLAUDE.md wirklich ist.</h2>
        <p className="lede">
          Die meisten Entwickler behandeln CLAUDE.md wie eine Config-Datei.
          Das ist der erste Fehler. Es ist <em>keine Config</em>. Es ist eine <strong>User-Message</strong>.
        </p>

        <p>
          Wenn Claude Code startet, liest es deine CLAUDE.md ein und schiebt sie in den Kontext —
          aber <strong>nicht</strong> als bindende Anweisung. Sondern als Nachricht, die aussieht,
          als haette ein User sie eben erst geschrieben. Und direkt daneben steht ein kleiner
          Hinweis fuer Claude:
        </p>

        <blockquote className="quote">
          „may or may not be relevant to your tasks. You should not respond to this context unless it is highly relevant to your task."
          <cite>— interner Begleit-Hinweis von Claude Code</cite>
        </blockquote>

        <p>
          Uebersetzt: Claude bekommt die offizielle Erlaubnis, deine Regeln zu ignorieren, wenn
          sie nicht <em>hochgradig relevant</em> scheinen. Das ist keine Laune, das ist so gebaut.
          Und es erklaert alles Weitere.
        </p>

        <div className="metaphor-box">
          <div className="metaphor-label">In Laien-Worten</div>
          <p>
            Stell dir vor, du bist Gast in einer fremden Firma und bekommst beim Betreten einen Zettel mit Regeln. Oben drauf steht: „Das sind nur Empfehlungen. Ignoriere sie, wenn sie dir nicht relevant scheinen." Wie streng wuerdest du sie nehmen? Genau so liest Claude deine CLAUDE.md.
          </p>
        </div>

        <h3>Was daraus folgt</h3>
        <ul>
          <li><strong>Laengere Dateien werden staerker ignoriert.</strong> Je mehr Inhalt, desto mehr „Hintergrundrauschen" — Claude filtert mehr weg.</li>
          <li><strong>Schwammige Regeln haben keine Chance.</strong> „Schreibe sauberen Code" ist fuer Claude nicht <em>eindeutig wichtig</em> — bei jeder Aufgabe und bei keiner zugleich.</li>
          <li><strong>Fuer harte Verbote reicht CLAUDE.md nicht.</strong> Wenn eine Regel <em>nie</em> gebrochen werden darf (z.B. „kein Loeschen produktiver Daten"), brauchst du einen Hook. Dazu mehr in Kapitel 9.</li>
          <li><strong>Wenn Claude eine Regel ignoriert, liegt's fast nie an Claude selbst.</strong> Sondern an der Art, wie die Regel geliefert wird — genau dem „may or may not be relevant"-Framing oben.</li>
        </ul>

        <div className="card">
          <h4>Diagnose-Trick · Ignoriert Claude eine Regel?</h4>
          <p style={{ marginBottom: 'var(--s-3)' }}>
            Kopiere die Regel aus deiner CLAUDE.md und sende sie direkt im Chat als Nachricht. Dann schau, was passiert:
          </p>
          <ol style={{ marginBottom: 'var(--s-3)', paddingLeft: 20 }}>
            <li style={{ marginBottom: 8 }}>
              <strong>Jetzt haelt Claude sich dran?</strong>
              <span className="badge badge-info" style={{ marginLeft: 8 }}>Lieferweg-Problem</span>
              <br />
              Dann ist die Regel selbst gut formuliert — sie kommt nur einfach zu schwach bei Claude an, weil CLAUDE.md nur als Empfehlung geladen wird. Loesung: Die Regel irgendwohin packen, wo sie verbindlicher ankommt (siehe Kapitel 9 zu Hooks).
            </li>
            <li>
              <strong>Claude ignoriert sie auch jetzt?</strong>
              <span className="badge badge-dont" style={{ marginLeft: 8 }}>Formulierungs-Problem</span>
              <br />
              Dann liegt's an der Regel selbst. Sie ist zu vage, zu lang, zu wenig konkret. Loesung: Umformulieren — konkret, imperativ, mit klarem Ausloeser (siehe Kapitel 6).
            </li>
          </ol>
          <p style={{ marginBottom: 0, fontSize: '0.85rem', color: 'var(--text-mute)', fontStyle: 'italic' }}>
            Quelle: shareuhack.com, April 2026
          </p>
        </div>
      </div>
    </section>
  )
}
