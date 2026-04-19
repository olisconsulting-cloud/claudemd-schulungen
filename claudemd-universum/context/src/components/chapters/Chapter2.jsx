export default function Chapter2() {
  return (
    <section id="k2">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 02</div>
        <h2>Wann lohnt sich die Auslagerung?</h2>
        <p className="lede">
          Nicht jedes Projekt braucht eine CONTEXT.md. Hier die Schwellen und Signale, wann sich der
          zusaetzliche Pfleg-Aufwand lohnt.
        </p>

        <h3>Das Schwellen-Signal</h3>

        <p>
          Der haeufigste Ausloeser: Deine CLAUDE.md ist zu lang geworden, und beim Kuerzen merkst du —
          manche Inhalte sind wertvoll, aber nicht immer noetig. Das ist der Moment, wo CONTEXT.md reinkommt.
        </p>

        <div className="metaphor-box">
          <div className="metaphor-label">In Laien-Worten</div>
          <p>
            Du raeumst den Kuehlschrank-Zettel auf. Manches wirfst du weg, manches bleibt drauf — und manches ist wichtig, aber nicht dringend. Das dritte kommt in die Schublade drunter. Die Schublade ist CONTEXT.md.
          </p>
        </div>

        <h3>Die drei Lohnt-sich-Signale</h3>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>Signal 1 · Deine CLAUDE.md hat ueber 150 Zeilen</h4>
          <p style={{ marginBottom: 0 }}>
            Du bist in der „Noch OK"-Zone, aber nah am Limit. Jede weitere Zeile bringt dich in
            die Risiko-Zone. Zeit, das Weniger-Wichtige nach CONTEXT.md auszulagern.
          </p>
        </div>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>Signal 2 · Neue Teammitglieder fragen dieselben Grundsatz-Fragen</h4>
          <p style={{ marginBottom: 0 }}>
            „Warum benutzen wir diese Datenbank?" „Wer ist eigentlich die Zielgruppe?" Wenn solche
            Fragen mehrfach kommen, gibt es Hintergrund-Wissen, das irgendwo dokumentiert werden sollte.
            Claude wird dieselben Fragen auch stellen — und wenn die Antwort in CONTEXT.md liegt,
            findet er sie.
          </p>
        </div>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>Signal 3 · Dein Projekt hat ein „Warum" das nicht offensichtlich ist</h4>
          <p style={{ marginBottom: 0 }}>
            Jedes Projekt hat Entscheidungen, die im Code nicht sichtbar sind. Warum kein serverseitiges
            Rendering? Warum dieser Preismodell-Ansatz? Solche Rationale gehoeren nach CONTEXT.md — dort
            verhindern sie, dass Claude (oder neue Teamkollegen) Entscheidungen anfechten, die lange
            ausdiskutiert wurden.
          </p>
        </div>

        <h3>Die drei Lohnt-sich-nicht-Signale</h3>

        <div className="card" style={{ borderLeft: '2px solid var(--bad)' }}>
          <h4 style={{ marginTop: 0, color: 'var(--bad)' }}>✗ Dein Projekt ist unter 100 Zeilen CLAUDE.md</h4>
          <p style={{ marginBottom: 0, fontSize: '0.95rem' }}>
            Dann hast du keine Platz-Not. CONTEXT.md wird zum zusaetzlichen Pfleg-Aufwand ohne
            Nutzen. Nur einsetzen, wenn du wirklich auslagerst, nicht vorbeugend.
          </p>
        </div>

        <div className="card" style={{ borderLeft: '2px solid var(--bad)' }}>
          <h4 style={{ marginTop: 0, color: 'var(--bad)' }}>✗ Die Inhalte aendern sich haeufig</h4>
          <p style={{ marginBottom: 0, fontSize: '0.95rem' }}>
            CONTEXT.md eignet sich fuer <em>stabile</em> Hintergruende — Architektur-Rationale,
            Geschaeftsmodell, Grundsatz-Entscheidungen. Nicht fuer Roadmap-Staende, aktuelle
            Arbeitslasten, sich wandelnde Features. Die gehoeren in CHANGELOG oder ins Issue-System.
          </p>
        </div>

        <div className="card" style={{ borderLeft: '2px solid var(--bad)' }}>
          <h4 style={{ marginTop: 0, color: 'var(--bad)' }}>✗ Alles steht schon im README</h4>
          <p style={{ marginBottom: 0, fontSize: '0.95rem' }}>
            Wenn deine README.md bereits den Hintergrund abdeckt, brauchst du CONTEXT.md nicht. Import
            einfach die README: <code>@README.md</code> — fertig. Keine doppelte Pflege.
          </p>
        </div>

        <h3>Die @-Import-Kombination</h3>

        <p>
          CONTEXT.md entfaltet seine volle Kraft in Kombination mit <code>@</code>-Imports. Du kannst
          aus CLAUDE.md auf CONTEXT.md verweisen, und aus CONTEXT.md wiederum auf weitere Dokumente:
        </p>

        <pre>{`# CLAUDE.md (80 Zeilen)
...
## Hintergrund
Details: @CONTEXT.md

---

# CONTEXT.md (200 Zeilen)
...
## Architektur
Ausfuehrlich: @docs/ARCHITECTURE.md

## Datenmodell
Ausfuehrlich: @docs/DATA_MODEL.md`}</pre>

        <p style={{ fontSize: '0.92rem', fontStyle: 'italic', color: 'var(--text-dim)' }}>
          So entsteht eine <strong>progressive Offenlegung</strong>: Claude sieht zuerst nur die
          CLAUDE.md. Dann, bei Bedarf, die CONTEXT.md. Und erst bei sehr spezifischen Fragen die
          tiefen Detail-Dokumente. Jede Ebene kostet Budget nur, wenn sie gebraucht wird.
        </p>
      </div>
    </section>
  )
}
