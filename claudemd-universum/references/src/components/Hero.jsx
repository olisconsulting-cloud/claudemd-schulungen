const toc = [
  { n: '01', t: 'Was REFERENCES.md ist', href: '#k1' },
  { n: '02', t: 'Link-Hygiene', href: '#k2' },
  { n: '03', t: 'Integration mit CLAUDE.md', href: '#k3' },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-tag">Vertiefung · CLAUDE.md Universum · Teil 4 von 5</div>
        <h1>
          REFERENCES.md<br />
          <em>kuratierte Quellen.</em>
        </h1>
        <p className="hero-sub">
          Wenn Claude fuer dein Projekt externe Quellen braucht, soll er nicht wild durchs Netz suchen.
          Gib ihm eine kuratierte Liste. Das ist REFERENCES.md.
        </p>

        <div className="hero-metaphor" style={{ marginTop: 'var(--s-6)', padding: 'var(--s-5)', border: '1px solid var(--line-strong)', borderRadius: 'var(--r-lg)', background: 'linear-gradient(135deg, var(--bg-card), var(--bg-elevated))', maxWidth: 640, position: 'relative' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: 3, height: '100%', background: 'var(--accent)' }} />
          <div className="hero-tag" style={{ marginTop: 0 }}>Die Metapher</div>
          <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: '1.2rem', lineHeight: 1.55, margin: 0, color: 'var(--text)' }}>
            „Das Telefonbuch im Flur. Du lernst nicht jede Nummer auswendig — aber du weisst, wo du nachschlaegst. Genau so soll Claude externe Quellen nutzen: zielgerichtet, kuratiert, nicht per Google-Lotterie."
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
