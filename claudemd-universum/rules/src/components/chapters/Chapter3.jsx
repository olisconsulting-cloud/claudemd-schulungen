export default function Chapter3() {
  return (
    <section id="k3">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 03</div>
        <h2>Always-on vs. scoped — die Trade-offs.</h2>
        <p className="lede">
          Jede Regel-Datei trifft eine Entscheidung: Soll sie immer mitlaufen oder nur dann, wenn
          sie wirklich relevant ist? Hier die Entscheidungs-Heuristik.
        </p>

        <div className="metaphor-box">
          <div className="metaphor-label">In Laien-Worten</div>
          <p>
            Always-on ist wie die Feuermelder-Batterie: Kostet dich staendig Budget, aber ist da, wenn's brennt. Scoped ist wie die Werkzeugschublade: Nur offen, wenn du sie brauchst. Du willst beides — aber richtig dosiert.
          </p>
        </div>

        <h3>Die drei Fragen</h3>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>Frage 1 · Gilt die Regel in <em>jeder</em> Session?</h4>
          <p style={{ marginBottom: 0 }}>
            Eine Regel wie „Nie Secrets committen" oder „Git-Nachrichten auf Deutsch" trifft auf
            jede Datei zu, die du editierst. Das ist always-on.
            <br />Eine Regel wie „Snapshot-Tests nur fuer UI" ist irrelevant, wenn du gerade
            Backend-Code schreibst. Das ist scoped.
          </p>
        </div>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>Frage 2 · Wie hoch ist das Risiko bei Verletzung?</h4>
          <p style={{ marginBottom: 0 }}>
            Security-Regeln, Datenschutz, Compliance: Das sind Always-on-Kandidaten. Der Budget-Verlust
            ist kleiner als das Risiko eines Einzelfehlers.
            <br />Framework-Konventionen, Test-Stile, Workflow-Praeferenzen: Low-Risk — scoped reicht.
          </p>
        </div>

        <div className="card">
          <h4 style={{ marginTop: 0 }}>Frage 3 · Wie viel Budget kostet die Datei?</h4>
          <p style={{ marginBottom: 0 }}>
            Eine 15-Zeilen-Rules-Datei always-on zu halten kostet wenig. Eine 150-Zeilen-Datei
            tut weh. Wenn die Datei gross ist und nicht ueberall relevant — dringender Kandidat fuer scoped.
          </p>
        </div>

        <h3>Der Budget-Impact an einem Beispiel</h3>

        <p>
          Angenommen, du hast 6 Rules-Dateien mit insgesamt 180 Zeilen. Dazu deine globale CLAUDE.md
          (94 Zeilen) und deine Projekt-CLAUDE.md (80 Zeilen).
        </p>

        <div className="card">
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', lineHeight: 1.9 }}>
            <div>Globale CLAUDE.md: <strong>94 Zeilen</strong></div>
            <div>Projekt-CLAUDE.md: <strong>80 Zeilen</strong></div>
            <div>6 Rules always-on: <strong>+180 Zeilen</strong></div>
            <div style={{ borderTop: '1px solid var(--line)', marginTop: 8, paddingTop: 8, color: 'var(--bad)' }}>
              Summe: <strong>354 Zeilen</strong> → Zone „Accuracy faellt deutlich"
            </div>
          </div>
        </div>

        <p>Nun das gleiche Setup, aber 4 von 6 Rules auf scoped:</p>

        <div className="card">
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', lineHeight: 1.9 }}>
            <div>Globale CLAUDE.md: <strong>94 Zeilen</strong></div>
            <div>Projekt-CLAUDE.md: <strong>80 Zeilen</strong></div>
            <div>2 Rules always-on: <strong>+50 Zeilen</strong> (Security, Git)</div>
            <div>4 Rules scoped: <strong>0 Zeilen im Durchschnitt</strong></div>
            <div style={{ borderTop: '1px solid var(--line)', marginTop: 8, paddingTop: 8, color: 'var(--ok)' }}>
              Summe: <strong>224 Zeilen</strong> → Zone „Noch OK" (Anthropic-Maximum)
            </div>
          </div>
        </div>

        <p style={{ fontSize: '0.95rem', fontStyle: 'italic', color: 'var(--text-dim)' }}>
          Einsparung: 130 Zeilen — ohne eine einzige Regel zu loeschen. Nur durch geschickte
          Einteilung.
        </p>

        <h3>Die Faustregel</h3>

        <div className="card" style={{ background: 'linear-gradient(135deg, rgba(240, 176, 114, 0.06), rgba(240, 176, 114, 0.02))', borderColor: 'rgba(240, 176, 114, 0.25)' }}>
          <p style={{ marginBottom: 0, fontSize: '1.05rem', lineHeight: 1.6 }}>
            <strong>Default zu scoped.</strong> Nur dann always-on, wenn die Regel wirklich fuer <em>jede</em> Datei gilt <em>und</em> das Risiko einer Verletzung hoch ist. Wenn du nicht sicher bist — erst scoped, beobachten, dann ggf. umstellen.
          </p>
        </div>
      </div>
    </section>
  )
}
