export default function Chapter3() {
  return (
    <section id="k3">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 03</div>
        <h2>On-Demand-Loading — wie es funktioniert.</h2>
        <p className="lede">
          Das Herzstueck des Skill-Systems. Hier die genaue Mechanik, damit du verstehst, warum
          Skills so wenig kosten — und wann sie dich trotzdem teuer zu stehen kommen koennen.
        </p>

        <h3>Der normale Ablauf</h3>

        <div className="stepper" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--s-3)', margin: 'var(--s-4) 0' }}>
          <div className="card">
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--accent-hi)', lineHeight: 1, marginBottom: 8 }}>1</div>
            <h4 style={{ marginTop: 0 }}>Session-Start</h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-dim)', marginBottom: 0 }}>
              Claude Code scannt alle verfuegbaren Skills und listet nur deren description auf.
              Bis ~8.000 Zeichen Gesamtbudget fuer alle Skills zusammen.
            </p>
          </div>
          <div className="card">
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--accent-hi)', lineHeight: 1, marginBottom: 8 }}>2</div>
            <h4 style={{ marginTop: 0 }}>User-Anfrage</h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-dim)', marginBottom: 0 }}>
              Du sagst z.B. „Bau mir eine Landing Page". Claude matcht das gegen alle descriptions.
            </p>
          </div>
          <div className="card">
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--accent-hi)', lineHeight: 1, marginBottom: 8 }}>3</div>
            <h4 style={{ marginTop: 0 }}>Aktivierung</h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-dim)', marginBottom: 0 }}>
              Wenn ein Match kommt, laedt Claude den <em>vollen Body</em> der SKILL.md und folgt den
              Anweisungen darin. Erst jetzt kostet der Skill Budget.
            </p>
          </div>
        </div>

        <div className="metaphor-box">
          <div className="metaphor-label">In Laien-Worten</div>
          <p>
            Morgens liest der Praktikant die Etiketten aller 50 Kisten im Keller. Das dauert 2 Minuten.
            Den Rest des Tages hat er diese Etiketten im Kopf. Wenn du ihn bittest „Bau mir ein Regal",
            geht er gezielt zur Kiste „Tischler-Werkzeug" und holt <em>die</em> Anleitung raus.
            Die anderen 49 Kisten bleiben zu.
          </p>
        </div>

        <h3>Was nach /compact passiert</h3>

        <p>
          Interessant wird es, wenn Claude Code den Kontext komprimiert (<code>/compact</code>).
          Skills, die <em>bereits aktiviert</em> waren, werden re-attached — aber mit einem Budget-Limit.
        </p>

        <div className="card">
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', lineHeight: 1.8 }}>
            <div><strong>Re-attach-Budget pro Skill:</strong> 5.000 Tokens</div>
            <div><strong>Geteiltes Budget ueber alle aktiven Skills:</strong> 25.000 Tokens</div>
            <div style={{ color: 'var(--warn)', marginTop: 8 }}>
              ⚠ Wenn du in einer Session mehr als 5 grosse Skills aktivierst, verlierst du nach
              /compact die aeltesten.
            </div>
          </div>
        </div>

        <h3>Was ein Skill NICHT ist</h3>

        <p>
          Skills sind oft missverstanden. Wichtige Abgrenzungen:
        </p>

        <div className="card">
          <ul style={{ marginBottom: 0 }}>
            <li><strong>Skills sind keine Automatisierung.</strong> Sie sind Wissen — Claude liest
              und folgt ihnen. Fuer deterministische Aktionen brauchst du Hooks.</li>
            <li><strong>Skills sind keine CLAUDE.md-Ersatz.</strong> Statische Fakten, die immer
              gelten, bleiben in CLAUDE.md. Skills sind fuer <em>Ablauefe</em>.</li>
            <li><strong>Skills sind keine Tools.</strong> Sie koennen Tools aufrufen, aber sie
              <em> sind</em> keine. Ein Skill ist reine Markdown-Anleitung.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
