const toc = [
  { n: '01', t: 'Was CONTEXT.md ist', href: '#k1' },
  { n: '02', t: 'Wann auslagern?', href: '#k2' },
  { n: '03', t: 'Template & Struktur', href: '#k3' },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-tag">Vertiefung · CLAUDE.md Universum · Teil 3 von 5</div>
        <h1>
          CONTEXT.md<br />
          <em>das tiefe Hintergrundwissen.</em>
        </h1>
        <p className="hero-sub">
          CONTEXT.md ist keine offizielle Anthropic-Datei — es ist eine Konvention der Community.
          Aber eine so nuetzliche, dass sie sich in vielen Projekten durchgesetzt hat. Hier der
          saubere Einsatz.
        </p>

        <div className="hero-metaphor" style={{ marginTop: 'var(--s-6)', padding: 'var(--s-5)', border: '1px solid var(--line-strong)', borderRadius: 'var(--r-lg)', background: 'linear-gradient(135deg, var(--bg-card), var(--bg-elevated))', maxWidth: 640, position: 'relative' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: 3, height: '100%', background: 'var(--accent)' }} />
          <div className="hero-tag" style={{ marginTop: 0 }}>Die Metapher</div>
          <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: '1.2rem', lineHeight: 1.55, margin: 0, color: 'var(--text)' }}>
            „Das Willkommens-Dossier, das man am ersten Arbeitstag bekommt. Man liest es nicht jeden Morgen — aber es liegt greifbar im Regal, wenn eine Grundsatz-Frage kommt."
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
