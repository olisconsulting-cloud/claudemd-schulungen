const principles = [
  {
    n: 1, title: 'Länge ist Accuracy',
    body: 'Jede unnötige Zeile schwächt alle anderen gleichmäßig. Ziel: unter 200 Zeilen. Sweet Spot: 60–100. Golden-Rule-Test: „Würde Claude ohne diese Zeile Fehler machen?"',
  },
  {
    n: 2, title: 'Was rein gehört',
    body: 'Bash-Befehle die Claude nicht erraten kann. Abweichungen von Defaults. Test-Runner, Branch-Konventionen, Architektur-Entscheidungen. Nicht-offensichtliches Verhalten.',
  },
  {
    n: 3, title: 'Was NICHT rein gehört',
    body: 'Alles was aus dem Code lesbar ist. Selbstverständliches („write clean code"). Persona-Theater („du bist ein Experte"). File-für-File-Beschreibungen. Lange Tutorials.',
  },
  {
    n: 4, title: 'Konkret > Abstrakt',
    body: '„2 Spaces Einrückung" schlägt „formatiere schön". Trigger-Action-Format („When X, do Y"). Negativ-Formulierungen („DO NOT X") wirken oft stärker als positive.',
  },
  {
    n: 5, title: 'Hierarchie-Bewusstsein',
    body: 'Ebenen addieren sich — Global + Rules + Projekt = Summe. Spezifischer schlägt allgemeiner: Projekt-CLAUDE.md überschreibt Global bei Konflikt. Rules zählen zum selben Budget.',
  },
  {
    n: 6, title: 'Das „darf-ignoriert-werden"-Problem',
    body: 'CLAUDE.md bekommt einen expliziten Begleit-Hinweis: „ignoriere mich, wenn ich nicht relevant scheine". Je laenger die Datei, desto mehr wird weggefiltert. Fuer harte Regeln, die nie gebrochen werden duerfen → Hooks (Kapitel 9).',
  },
  {
    n: 7, title: 'Skills und Hooks statt Regeln',
    body: 'Regeln kosten bei jeder Session Platz. Skills werden nur geladen, wenn sie gebraucht werden. Hooks werden vom System ausgefuehrt, nicht vom LLM — sie werden immer eingehalten, nie ignoriert. Fuer wiederkehrendes Wissen: Skills. Fuer harte Verbote: Hooks.',
  },
  {
    n: 8, title: 'Verweise statt Kopien',
    body: 'Fuer lange Dokumente: @file-Imports. Fuer projekt-interne Referenzen: Markdown-Links. HTML-Kommentare <!-- --> werden beim Laden entfernt und kosten kein Budget — nutz sie fuer Notizen an dich selbst.',
  },
]

export default function Chapter4() {
  return (
    <section id="k4">
      <div className="container">
        <div className="chapter-intro">
          <div className="eyebrow">Kapitel 04 · Die 8 Kernprinzipien</div>
          <h2>Die Checkliste für jede Zeile.</h2>
          <p className="lede">
            Lies sie einmal. Dann teste jede existierende CLAUDE.md dagegen. Das ist der
            operative Kern der gesamten Schulung.
          </p>
        </div>

        <div className="container-narrow" style={{ padding: 0, marginBottom: 'var(--s-5)' }}>
          <div className="metaphor-box">
            <div className="metaphor-label">In Laien-Worten</div>
            <p>
              Denk an einen Einkaufszettel. Du schreibst drauf, was du sonst vergessen wuerdest: Milch, Brot, Tomaten. Du schreibst nicht drauf: „Milch gibt es im Supermarkt." Das weiss jeder. Genauso gehoert nur auf die CLAUDE.md, was Claude sonst vergessen oder nicht wissen kann.
            </p>
          </div>
        </div>

        <div className="principles">
          {principles.map((p) => (
            <div key={p.n} className="principle">
              <div className="principle-num">{String(p.n).padStart(2, '0')}</div>
              <div className="principle-title">{p.title}</div>
              <div className="principle-body">{p.body}</div>
            </div>
          ))}
        </div>

        <div className="container-narrow" style={{ padding: 0 }}>
          <div className="divider" />
          <h3>Good vs. Bad — jedes Prinzip in einem Beispiel</h3>

          <div className="pair">
            <div className="pair-side bad">
              <div className="pair-tag">✗ Schwach (Prinzip 4)</div>
              <pre>{`## Code Style
- Schreibe sauberen Code
- Formatiere schön
- Beachte Best Practices
- Kommentare dort wo sinnvoll`}</pre>
            </div>
            <div className="pair-side good">
              <div className="pair-tag">✓ Stark (Prinzip 4)</div>
              <pre>{`## Code Style
- 2 Spaces Einrückung, keine Tabs
- Zeilen max. 100 Zeichen
- Kein Kommentar ohne WHY
- Variablen Englisch, Kommentare Deutsch`}</pre>
            </div>
          </div>

          <div className="pair">
            <div className="pair-side bad">
              <div className="pair-tag">✗ Schwach (Prinzip 3)</div>
              <pre>{`## Projekt-Struktur
- /src enthält den Source Code
- /tests enthält die Tests
- /docs enthält die Dokumentation
- /scripts enthält Build-Scripts
- package.json ist die Package-Datei`}</pre>
            </div>
            <div className="pair-side good">
              <div className="pair-tag">✓ Stark (Prinzip 3)</div>
              <pre>{`## Gotchas
- /src/legacy/ darf nicht editiert werden
  (wird Q3/2026 gelöscht, nur noch gelesen)
- Test-DB läuft auf Port 5433, nicht 5432`}</pre>
            </div>
          </div>

          <p style={{ color: 'var(--text-dim)', fontStyle: 'italic' }}>
            Der Trick: Beschreibe <strong>nur, was Claude nicht selbst sehen kann</strong>.
            Alles andere wird aus dem Code, dem Dateibaum und den Tool-Calls abgeleitet.
          </p>
        </div>
      </div>
    </section>
  )
}
