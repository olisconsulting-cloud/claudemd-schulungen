export default function Chapter3() {
  return (
    <section id="k3">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 03</div>
        <h2>Integration mit CLAUDE.md.</h2>
        <p className="lede">
          REFERENCES.md alleine macht noch nichts. Sie muss mit deiner CLAUDE.md verbunden sein,
          damit Claude weiss, wann und wie sie zu konsultieren ist.
        </p>

        <h3>Der Standard-Import</h3>

        <p>
          Eine einzige Zeile in deiner CLAUDE.md reicht:
        </p>

        <pre>{`# CLAUDE.md

## Workflow
- Build: npm run build
- Test: npm test

## Externe Quellen
Fuer API-Dokumentationen und externe Referenzen: @REFERENCES.md`}</pre>

        <p>
          Claude sieht den Hinweis. Wenn in einer Aufgabe eine externe Referenz gebraucht wird
          („Wie schreibe ich einen Stripe-Webhook?"), folgt Claude dem Import-Hinweis und liest
          REFERENCES.md, bevor er googelt.
        </p>

        <div className="metaphor-box">
          <div className="metaphor-label">In Laien-Worten</div>
          <p>
            In der Firma haengt an der Pinnwand: „Telefonbuch liegt im Flur, letztes Regal." Der Praktikant weiss: erst dort nachschauen, nicht ins Internet-Cafe rennen. So funktioniert der @REFERENCES-Import.
          </p>
        </div>

        <h3>Advanced: Thematisch verlinken</h3>

        <p>
          Du kannst auch thematisch verlinken, nicht nur global:
        </p>

        <pre>{`# CLAUDE.md

## Zahlungs-Integrationen
Bei Fragen zu Zahlungs-APIs: @REFERENCES.md#zahlungen

## Design-System
Bei UI-Entscheidungen: @docs/DESIGN_SYSTEM.md
Referenzen: @REFERENCES.md#design`}</pre>

        <p>
          Mit <code>#anchor</code> verweist du auf bestimmte Sektionen innerhalb von REFERENCES.md.
          Claude laedt dann gezielter, spart mehr Budget. Voraussetzung: deine REFERENCES.md hat
          passende Markdown-Anker.
        </p>

        <h3>Die 3-Datei-Hierarchie fuer externe Wissen</h3>

        <div className="card">
          <p style={{ marginBottom: 'var(--s-3)' }}>
            Fuer komplexere Projekte lohnt sich diese Hierarchie:
          </p>
          <ol style={{ marginBottom: 0 }}>
            <li style={{ marginBottom: 8 }}>
              <strong>CLAUDE.md</strong> — Kurze Hinweise auf @-Imports. Bleibt unter 200 Zeilen.
            </li>
            <li style={{ marginBottom: 8 }}>
              <strong>CONTEXT.md</strong> — Hintergrund zum Projekt. Wird bei Bedarf geladen.
            </li>
            <li>
              <strong>REFERENCES.md</strong> — Externe Quellen, kuratiert nach Tiers. Wird bei Bedarf geladen.
            </li>
          </ol>
        </div>

        <h3>Anti-Pattern · „einmal alles reinkippen"</h3>

        <div className="card" style={{ borderLeft: '2px solid var(--bad)' }}>
          <h4 style={{ marginTop: 0, color: 'var(--bad)' }}>✗ Der haeufigste Fehler</h4>
          <p style={{ marginBottom: 0 }}>
            Leute kippen in REFERENCES.md alles rein, was ihnen mal irgendwann begegnet ist. Nach
            drei Monaten: 200 Links, 40 davon tot, 80 veraltet, 60 nie benutzt. Claude bekommt beim
            Import einen 500-Zeilen-Brocken, der mehr verwirrt als hilft.
          </p>
          <p style={{ marginTop: 8, marginBottom: 0 }}>
            <strong>Gegenmittel:</strong> Quartalsweise ausmisten (siehe Kapitel 2). Und die
            Frage „Benutzt Claude das wirklich?" streng stellen — falls die Antwort „eher nicht"
            lautet, streichen.
          </p>
        </div>

        <div className="divider" />

        <div className="card" style={{ borderLeft: '2px solid var(--accent)' }}>
          <h4 style={{ marginTop: 0 }}>Merksatz fuer REFERENCES.md</h4>
          <p style={{ marginBottom: 0, fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.1rem' }}>
            „Kuratiert, sortiert, quartalsweise ausgemistet. Primaerquellen vorne. Anti-Liste nicht vergessen."
          </p>
        </div>
      </div>
    </section>
  )
}
