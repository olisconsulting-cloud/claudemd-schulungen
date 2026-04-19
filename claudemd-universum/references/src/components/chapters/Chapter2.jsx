export default function Chapter2() {
  return (
    <section id="k2">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 02</div>
        <h2>Link-Hygiene.</h2>
        <p className="lede">
          Eine REFERENCES.md ist nur so gut wie ihre Pflege. Hier die Regeln, die verhindern,
          dass sie zum Mistkorb wird.
        </p>

        <div className="metaphor-box">
          <div className="metaphor-label">In Laien-Worten</div>
          <p>
            Ein Telefonbuch mit 1000 Nummern, von denen 600 nicht mehr stimmen, ist schlimmer als gar kein Telefonbuch. Dasselbe gilt hier: Tote Links, veraltete Artikel, irrelevante Quellen — all das verwirrt Claude mehr, als es hilft.
          </p>
        </div>

        <h3>Die vier Hygiene-Regeln</h3>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>Regel 1 · Jeder Link hat einen Grund</h4>
          <p style={{ marginBottom: 0 }}>
            Warum ist dieser Link drin? Was soll Claude daraus lernen? Falls du die Frage nicht
            in einem Satz beantworten kannst, streich den Link. Idealerweise steht der Grund
            direkt in der Datei:
          </p>
          <pre style={{ marginTop: 8, marginBottom: 0 }}>{`- Stripe API Docs
  Fuer alle Zahlungs-Integrationen. Bei Konflikt mit Blog-Posts:
  Docs gewinnen.
  https://stripe.com/docs/api`}</pre>
        </div>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>Regel 2 · Quartalsweise ausmisten</h4>
          <p style={{ marginBottom: 0 }}>
            Einmal pro Quartal: durchklicken, tote Links raus, veraltete Artikel raus. Neue wichtige
            Quellen rein. Dauert 15 Minuten und haelt die Datei gesund. Ohne diese Routine waechst
            jede REFERENCES.md zur Mistgrube.
          </p>
        </div>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>Regel 3 · Explizite Anti-Quellen</h4>
          <p style={{ marginBottom: 0 }}>
            Eine eigene Sektion „NICHT zitieren" ist Gold wert. Typische Eintraege:
          </p>
          <ul style={{ marginTop: 8, marginBottom: 0 }}>
            <li>Blog-Posts von vor 2024 zu schnell-aenderenden APIs</li>
            <li>Stack-Overflow-Antworten, die mit „edit: das funktioniert nicht mehr" enden</li>
            <li>Medium-Artikel ohne Quellenangabe</li>
            <li>AI-generierter Content ohne manueller Verifikation</li>
          </ul>
        </div>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>Regel 4 · Primaerquellen bevorzugt</h4>
          <p style={{ marginBottom: 0 }}>
            Offizielle Docs der Anbieter &gt; Blog-Posts der Anbieter &gt; Dritter-Anbieter-Content.
            Wenn Stripe etwas sagt, zaehlt Stripe. Nicht ein Blog-Post ueber Stripe.
          </p>
        </div>

        <h3>Struktur nach Prioritaet</h3>

        <pre>{`# REFERENCES

## Tier 1 · Immer zitierbar (Primaerquellen)
[Offizielle Docs, Spezifikationen, Standards]

## Tier 2 · Unter Vorbehalt (Expert-Content)
[Bekannte Experten-Blogs, aktuelle Konferenz-Talks]

## Tier 3 · Nachschlagen, nicht zitieren
[Community-Diskussionen, Stack Overflow, Reddit]

## Anti-Liste (NIE zitieren)
[Liste mit Begruendung]`}</pre>

        <p style={{ fontSize: '0.92rem', fontStyle: 'italic', color: 'var(--text-dim)' }}>
          Diese Tier-Struktur sagt Claude nicht nur <em>welche</em> Quelle er nutzen soll, sondern
          auch <em>wie</em> er damit umgehen soll. Tier 1 ist Autoritaet. Tier 2 gibt Ideen. Tier 3
          gibt nur Hinweise, muss selbst verifiziert werden.
        </p>
      </div>
    </section>
  )
}
