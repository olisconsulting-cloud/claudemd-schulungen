const toc = [
  { n: '01', title: 'Was CLAUDE.md wirklich ist', href: '#k1' },
  { n: '02', title: 'Das Accuracy-Gesetz', href: '#k2' },
  { n: '03', title: 'Die Hierarchie', href: '#k3' },
  { n: '04', title: 'Die 8 Kernprinzipien', href: '#k4' },
  { n: '05', title: 'Global vs. Projekt', href: '#k5' },
  { n: '06', title: 'Der Imperativ', href: '#k6' },
  { n: '07', title: 'Anti-Pattern-Gallery', href: '#k7' },
  { n: '08', title: 'Frontmatter & @-Imports', href: '#k8' },
  { n: '09', title: 'Skills, Hooks, CLAUDE.md', href: '#k9' },
  { n: '10', title: 'Der Review-Workflow', href: '#k10' },
  { n: '★', title: 'Cheatsheet', href: '#cheatsheet' },
  { n: '✎', title: 'Quellen', href: '#sources' },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-tag">Schulung · Claude Code Memory-System · 2026</div>
        <h1>
          Weniger Regeln,<br />
          <em>bessere KI.</em>
        </h1>
        <p className="hero-sub">
          Das Handbuch zum Memory-System von Claude Code.
          Warum die meisten CLAUDE.md-Files Claude <em>dümmer</em> machen — und wie deine es nicht tut.
        </p>

        <div className="hero-shock">
          <div className="hero-shock-number">35<span style={{ fontSize: '0.5em', opacity: 0.7 }}>%</span></div>
          <div className="hero-shock-label">
            des Context-Windows waren bei einem dokumentierten Entwickler bereits belegt — <strong>bevor</strong> die erste User-Message floss. 69.200 Tokens Overhead. Grund: ein unkuratiertes CLAUDE.md.
          </div>
          <div className="hero-shock-source">Quelle: blog.lakshminp.com · April 2026</div>
        </div>

        <div className="hero-toc">
          {toc.map((t) => (
            <a key={t.n} href={t.href} className="hero-toc-item">
              <span className="hero-toc-num">{t.n}</span>
              <span className="hero-toc-title">{t.title}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
