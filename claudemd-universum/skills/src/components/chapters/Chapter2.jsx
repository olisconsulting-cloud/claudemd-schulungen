export default function Chapter2() {
  return (
    <section id="k2">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 02</div>
        <h2>Das description-Feld.</h2>
        <p className="lede">
          Die wichtigste Zeile deines gesamten Skills. Sie entscheidet ueber alles. Denn Claude liest <em>nur</em>
          die description, um zu entscheiden, ob er den Skill aktiviert.
        </p>

        <div className="metaphor-box">
          <div className="metaphor-label">In Laien-Worten</div>
          <p>
            Die description ist das <strong>Etikett</strong> auf deiner Werkzeugkiste. Der Praktikant schaut nur auf die Etiketten der vielen Kisten im Keller. Er oeffnet nur die Kiste, deren Etikett zu seiner Aufgabe passt. Ein schlechtes Etikett — und die Kiste wird nie geoeffnet.
          </p>
        </div>

        <h3>Die drei harten Regeln</h3>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>1. Hart gecapped bei 1.536 Zeichen</h4>
          <p style={{ marginBottom: 0 }}>
            Anthropic begrenzt die Gesamt-Laenge von <code>description</code> + <code>when_to_use</code> auf
            1.536 Zeichen im Skill-Listing. Was dahinter steht, wird trunciert. Das bedeutet: Keywords
            muessen <em>vorne</em> stehen. Wer die Trigger erst nach 2000 Zeichen einleitet, hat den
            Skill defacto deaktiviert.
          </p>
        </div>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>2. Trigger-Keywords explizit auflisten</h4>
          <p style={{ marginBottom: 0 }}>
            Claude matcht die description gegen die User-Anfrage. Je praeziser die erwarteten Begriffe
            vorkommen, desto zuverlaessiger der Trigger. Also: Nicht nur abstrakt beschreiben, sondern
            <em> konkrete Begriffe</em> nennen, bei denen der Skill greifen soll.
          </p>
        </div>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>3. Abgrenzung zu aehnlichen Skills</h4>
          <p style={{ marginBottom: 0 }}>
            Wenn du mehrere Skills hast, die in verwandten Bereichen triggern, muss jede description
            klar abgrenzen. Sonst aktiviert Claude den falschen Skill — oder mehrere gleichzeitig.
          </p>
        </div>

        <h3>Good vs. Bad — an einem Beispiel</h3>

        <div className="pair">
          <div className="pair-side bad">
            <div className="pair-tag">✗ Schwach</div>
            <pre style={{ fontSize: '0.78rem' }}>{`---
description: Ein Skill fuer schoenes Design
---`}</pre>
          </div>
          <div className="pair-side good">
            <div className="pair-tag">✓ Stark</div>
            <pre style={{ fontSize: '0.78rem' }}>{`---
description: Premium Landing Page Builder nach goldenem Schnitt. Nutze
wenn der User eine Landing Page, Hero Section, Sales Page, Kunden-
seite oder One-Pager bauen will. Triggert bei "Landing Page bauen",
"Hero Section", "Premium Website", "Sales Page", "800 EUR Landing
Page". Fragt erst nach Briefing, schlaegt dann Design-Richtung vor,
produziert dann Code.
---`}</pre>
          </div>
        </div>

        <p style={{ fontSize: '0.92rem', color: 'var(--text-dim)', fontStyle: 'italic' }}>
          Die starke Version nennt den Scope, die Trigger-Begriffe und den Workflow in einer einzigen
          Beschreibung. Claude kann damit zuverlaessig entscheiden, wann der Skill aktiviert werden soll.
        </p>

        <div className="divider" />

        <div className="card" style={{ borderLeft: '2px solid var(--warn)' }}>
          <h4 style={{ marginTop: 0, color: 'var(--warn)' }}>⚠ Haeufiger Fehler</h4>
          <p style={{ marginBottom: 0 }}>
            Viele Leute schreiben lange, poetische Skill-Beschreibungen. Sie liest sich wie eine
            Produkt-Landingpage. Claude liest aber nur 1.536 Zeichen — und in denen muessen die
            Trigger-Keywords sein. <strong>Alles nach Zeichen 1536 ist Luft.</strong>
          </p>
        </div>
      </div>
    </section>
  )
}
