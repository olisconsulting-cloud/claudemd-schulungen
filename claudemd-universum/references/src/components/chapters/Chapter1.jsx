export default function Chapter1() {
  return (
    <section id="k1">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 01</div>
        <h2>Was REFERENCES.md ist.</h2>
        <p className="lede">
          Wie CONTEXT.md ist auch REFERENCES.md eine Community-Konvention — keine offizielle
          Anthropic-Datei. Aber eine mit einem ganz bestimmten, engen Zweck: externe Quellen kuratieren.
        </p>

        <p>
          REFERENCES.md ist eine sortierte Liste von Links zu externen Ressourcen, die fuer dein
          Projekt relevant sind. API-Dokumentationen. Spezifikationen. Relevante Blog-Artikel.
          Firmen-Wikis. Beispielprojekte. Alles, was Claude irgendwann nachschlagen koennen soll.
        </p>

        <div className="metaphor-box">
          <div className="metaphor-label">In Laien-Worten</div>
          <p>
            Das Telefonbuch im Flur: Du lernst nicht 300 Nummern auswendig, aber du weisst, wo du sie findest. Genauso soll Claude wissen, welche externen Quellen fuer dein Projekt zaehlen — und welche nicht. Ohne REFERENCES.md muesste er wild googeln und trifft zufaellige Ergebnisse.
          </p>
        </div>

        <h3>Warum nicht einfach Google?</h3>

        <p>
          Weil Google-Suche drei Probleme hat:
        </p>

        <div className="card">
          <ol style={{ marginBottom: 0 }}>
            <li style={{ marginBottom: 8 }}><strong>Qualitaets-Lotterie:</strong> Claude findet gute und schlechte Artikel. Ohne Kuration kann er veraltete, falsche oder irrelevante Informationen in deinen Code einbauen.</li>
            <li style={{ marginBottom: 8 }}><strong>Budget-Fresser:</strong> Jeder Suchvorgang und jede Seite, die Claude laedt, kostet Tokens. Kuratierte Links sparen dramatisch.</li>
            <li><strong>Konsistenz:</strong> Dein Projekt hat bestimmte Quellen, denen du vertraust. Andere nicht. Ohne REFERENCES.md sucht Claude jedes Mal neu und trifft unterschiedliche Entscheidungen.</li>
          </ol>
        </div>

        <h3>Typische Inhalte</h3>

        <pre>{`# REFERENCES

## Primaere API-Dokumentation
- Anthropic Claude API: https://docs.anthropic.com/
- Claude Code Docs: https://code.claude.com/docs/en/
- Stripe API: https://stripe.com/docs/api

## Autoritative Artikel & Spezifikationen
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- OWASP Top 10: https://owasp.org/www-project-top-ten/

## Interne Quellen
- Unser Design-System: https://design.firma.de
- Firmen-Wiki Security: https://wiki.firma.de/security
- Architektur-Diagramme: https://miro.com/board/xyz

## Fuer-den-Fall-der-Faelle-Quellen
- Stack Overflow Tag: [claude-code]
- GitHub Discussions: https://github.com/anthropics/claude-code/discussions

## NICHT zitieren (explizite Ausschluesse)
- Medium-Artikel zu Anthropic-APIs (veraltet)
- Reddit-Threads als Primaerquelle
- AI-generierte Blog-Spam`}</pre>

        <p>
          Beachte: Die <em>explizite Ausschluss-Liste</em> ist genauso wichtig wie die Einschluss-Liste.
          „Tu das nicht" ist oft praeziser als „tu das".
        </p>
      </div>
    </section>
  )
}
