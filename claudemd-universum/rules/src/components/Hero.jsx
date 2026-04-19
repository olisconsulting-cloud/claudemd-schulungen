const toc = [
  { n: '01', t: 'Was rules/ ist', href: '#k1' },
  { n: '02', t: 'paths:-Frontmatter', href: '#k2' },
  { n: '03', t: 'Always-on vs. scoped', href: '#k3' },
  { n: '04', t: 'Praxis-Rezepte', href: '#k4' },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-tag">Vertiefung · CLAUDE.md Universum · Teil 1 von 5</div>
        <h1>
          rules/*.md<br />
          <em>richtig einsetzen.</em>
        </h1>
        <p className="hero-sub">
          Ein Dateiname, zwei Welten: always-on-Rules laden bei jeder Session. Scoped Rules laden nur, wenn sie relevant sind. Der Unterschied entscheidet, ob dein Kontext-Budget haelt.
        </p>

        <div className="hero-metaphor" style={{ marginTop: 'var(--s-6)', padding: 'var(--s-5)', border: '1px solid var(--line-strong)', borderRadius: 'var(--r-lg)', background: 'linear-gradient(135deg, var(--bg-card), var(--bg-elevated))', maxWidth: 640, position: 'relative' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: 3, height: '100%', background: 'var(--accent)' }} />
          <div className="hero-tag" style={{ marginTop: 0 }}>Die Metapher</div>
          <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: '1.2rem', lineHeight: 1.55, margin: 0, color: 'var(--text)' }}>
            „Die Hausordnung im Treppenhaus gilt fuer alle Bewohner immer. Die Wohnungs-Regeln haengen an der Wohnungstuer — und gelten nur, wenn du die Tuer aufmachst. rules/ funktioniert genauso."
          </p>
        </div>

        <div className="hero-toc" style={{ marginTop: 'var(--s-6)' }}>
          {toc.map((t) => (
            <a key={t.n} href={t.href} className="hero-toc-item">
              <span className="hero-toc-num">{t.n}</span>
              <span className="hero-toc-title">{t.t}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
