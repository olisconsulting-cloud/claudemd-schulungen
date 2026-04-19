const toc = [
  { n: '01', t: 'Was ein Skill ist', href: '#k1' },
  { n: '02', t: 'Das description-Feld', href: '#k2' },
  { n: '03', t: 'On-Demand-Loading', href: '#k3' },
  { n: '04', t: 'Skill vs. Rule vs. Hook', href: '#k4' },
  { n: '05', t: 'Praxis-Beispiele', href: '#k5' },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-tag">Vertiefung · CLAUDE.md Universum · Teil 2 von 5</div>
        <h1>
          SKILL.md<br />
          <em>On-Demand-Wissen.</em>
        </h1>
        <p className="hero-sub">
          Skills sind die eleganteste Antwort auf das Laengen-Problem von CLAUDE.md:
          Wissen, das nur geladen wird, wenn Claude es wirklich braucht. Aber es gibt eine Krux —
          die description entscheidet alles.
        </p>

        <div className="hero-metaphor" style={{ marginTop: 'var(--s-6)', padding: 'var(--s-5)', border: '1px solid var(--line-strong)', borderRadius: 'var(--r-lg)', background: 'linear-gradient(135deg, var(--bg-card), var(--bg-elevated))', maxWidth: 640, position: 'relative' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: 3, height: '100%', background: 'var(--accent)' }} />
          <div className="hero-tag" style={{ marginTop: 0 }}>Die Metapher</div>
          <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: '1.2rem', lineHeight: 1.55, margin: 0, color: 'var(--text)' }}>
            „Die Werkzeugkiste im Keller. Du hast 50 Werkzeuge, aber du schleppst sie nicht staendig mit dir rum. Du holst das richtige, wenn du es brauchst — aber nur, wenn du weisst, dass es existiert und wo es liegt."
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
