export default function Chapter1() {
  return (
    <section id="k1">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 01</div>
        <h2>Was CONTEXT.md ist — und was nicht.</h2>
        <p className="lede">
          Eine ehrliche Klarstellung vorweg: CONTEXT.md ist keine von Anthropic definierte Datei. Sie
          wird nicht automatisch geladen. Sie ist eine <em>Konvention</em>, die sich in der Community
          etabliert hat.
        </p>

        <p>
          Der Unterschied zu CLAUDE.md ist wichtig: Die CLAUDE.md wird von Claude Code <em>bei jeder
          Session automatisch</em> gelesen. Die CONTEXT.md wird nur gelesen, wenn Claude sie aktiv
          aufruft — meistens, weil ein <code>@CONTEXT.md</code>-Import in der CLAUDE.md steht.
        </p>

        <div className="metaphor-box">
          <div className="metaphor-label">In Laien-Worten</div>
          <p>
            CLAUDE.md ist der Zettel am Kuehlschrank, der morgens gelesen wird. CONTEXT.md ist das dicke Willkommens-Dossier im Regal. Du musst es nicht taeglich lesen, aber wenn eine Grundsatz-Frage kommt („Warum machen wir das ueberhaupt so?"), weisst du, wo du nachschlagst.
          </p>
        </div>

        <h3>Warum die Konvention entstand</h3>

        <p>
          Mit dem 200-Zeilen-Accuracy-Gesetz entstand ein praktisches Problem: Viele Projekte
          haben wertvollen Kontext, der <em>nicht</em> in jeder Session gebraucht wird, aber
          wertvoll ist, wenn Claude ihn aufruft. Beispiele:
        </p>

        <div className="card">
          <ul style={{ marginBottom: 0 }}>
            <li><strong>Projekt-Geschichte</strong> — Warum wurde X so gebaut? Welche Entscheidungen wurden getroffen und warum?</li>
            <li><strong>Zielgruppe & Geschaeftsmodell</strong> — Fuer wen ist dieses Produkt?</li>
            <li><strong>Architektur-Rationale</strong> — Warum Microservices? Warum diese Datenbank?</li>
            <li><strong>Glossar & Vokabular</strong> — Was bedeutet „Tenant" in diesem Projekt?</li>
            <li><strong>Rechtliche Rahmenbedingungen</strong> — DSGVO-Entscheidungen, Lizenzen, Compliance.</li>
          </ul>
        </div>

        <p>
          All das gehoert <em>nicht</em> in CLAUDE.md — zu lang, zu selten gebraucht. Aber es waere
          auch schade, es komplett aus dem Zugriff zu nehmen. Die Loesung: CONTEXT.md.
        </p>

        <h3>Wie das Laden funktioniert</h3>

        <p>
          In deiner CLAUDE.md schreibst du einen Import-Hinweis:
        </p>

        <pre>{`# Projekt-CLAUDE.md

## Workflow
- Build: npm run build
- Test: npm test

## Hintergrund & Architektur
Details und Entscheidungs-Rationale: @CONTEXT.md`}</pre>

        <p>
          Claude sieht den Hinweis. Wenn in der aktuellen Aufgabe eine Hintergrund-Frage auftaucht
          („Warum benutzen wir eigentlich Redis?"), folgt Claude dem Import-Link und liest CONTEXT.md.
          Dann hat er den vollen Hintergrund — und die 200 Zeilen der CONTEXT.md kostet erst in <em>diesem</em>
          Moment Budget.
        </p>

        <div className="card" style={{ borderLeft: '2px solid var(--warn)' }}>
          <h4 style={{ marginTop: 0, color: 'var(--warn)' }}>⚠ Wichtiger Unterschied zu CLAUDE.md</h4>
          <p style={{ marginBottom: 0 }}>
            CLAUDE.md wird <em>immer</em> geladen, egal ob Claude sie braucht oder nicht. CONTEXT.md wird
            nur geladen, wenn Claude aktiv den Import aufruft. Deshalb: Schreib keine Dinge in CONTEXT.md,
            die Claude <em>immer</em> wissen muss — die gehoeren in CLAUDE.md.
          </p>
        </div>
      </div>
    </section>
  )
}
