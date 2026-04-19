const toc = [
  { n: '01', t: 'Was AGENTS.md ist', href: '#k1' },
  { n: '02', t: 'Unterschied zu CLAUDE.md', href: '#k2' },
  { n: '03', t: 'Der @-Import-Trick', href: '#k3' },
  { n: '04', t: 'Dual-Pflege vermeiden', href: '#k4' },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-tag">Vertiefung · CLAUDE.md Universum · Teil 5 von 5</div>
        <h1>
          AGENTS.md<br />
          <em>die Cross-Tool-Konvention.</em>
        </h1>
        <p className="hero-sub">
          Wenn dein Team nicht nur Claude Code nutzt — sondern auch Cursor, Windsurf oder Aider —
          dann brauchst du einen gemeinsamen Nenner. Das ist AGENTS.md.
        </p>

        <div className="hero-metaphor" style={{ marginTop: 'var(--s-6)', padding: 'var(--s-5)', border: '1px solid var(--line-strong)', borderRadius: 'var(--r-lg)', background: 'linear-gradient(135deg, var(--bg-card), var(--bg-elevated))', maxWidth: 640, position: 'relative' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: 3, height: '100%', background: 'var(--accent)' }} />
          <div className="hero-tag" style={{ marginTop: 0 }}>Die Metapher</div>
          <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: '1.2rem', lineHeight: 1.55, margin: 0, color: 'var(--text)' }}>
            „Der Kuehlschrank-Zettel auf Englisch — fuer den Austauschschueler, der kein Deutsch kann. Gleiche Inhalte, andere Sprache, damit alle ihn lesen koennen."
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
