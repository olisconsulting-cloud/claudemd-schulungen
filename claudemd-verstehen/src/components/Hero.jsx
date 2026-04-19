const toc = [
  { n: '01', t: 'Was ist eine CLAUDE.md?', hint: 'Die Grundidee in 2 Minuten', href: '#k1' },
  { n: '02', t: 'Die Praktikanten-Metapher', hint: 'Warum das Bild alles erklaert', href: '#k2' },
  { n: '03', t: 'Weniger ist mehr', hint: 'Die wichtigste Regel ueberhaupt', href: '#k3' },
  { n: '04', t: 'Was reingehoert', hint: 'Die 4 Dinge, die sich lohnen', href: '#k4' },
  { n: '05', t: 'Was NICHT reingehoert', hint: 'Die haeufigsten Fehler', href: '#k5' },
  { n: '06', t: 'So schreibst du sie', hint: 'Befehle statt Bitten', href: '#k6' },
  { n: '07', t: 'Die Hausmeister-Routine', hint: 'Wie du sie gut haeltst', href: '#k7' },
  { n: '✦', t: 'Das erweiterte Universum', hint: 'Was es noch gibt (optional)', href: '#universum' },
  { n: '✎', t: 'Glossar', hint: 'Alle Fachbegriffe kurz erklaert', href: '#glossar' },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-tag">Einsteiger-Schulung · Ohne Code · Ohne Fachjargon</div>
        <h1>
          CLAUDE.md<br />
          <em>verstehen.</em>
        </h1>
        <p className="hero-sub">
          Die KI bekommt einen kleinen Zettel, bevor sie anfaengt zu arbeiten.
          Auf dem Zettel steht, wie du tickst und was sie wissen muss.
          Dieser Zettel heisst CLAUDE.md — und wie du ihn schreibst, entscheidet alles.
        </p>

        <div className="hero-metaphor">
          <div className="hero-metaphor-title">Die eine Metapher, die alles erklaert</div>
          <div className="hero-metaphor-text">
            „Stell dir vor, du bekommst jeden Morgen einen neuen Praktikanten.
            Er ist brillant, aber er weiss nichts ueber dich, dein Projekt oder wie du arbeitest.
            CLAUDE.md ist der Zettel, den du ihm in die Hand drueckst, bevor er loslegt."
          </div>
        </div>

        <div className="toc">
          <div className="toc-title">Inhaltsverzeichnis · 20 Minuten Lesezeit</div>
          <nav>
            {toc.map((i) => (
              <a key={i.n} href={i.href} className="toc-item">
                <span className="toc-num">{i.n}</span>
                <span className="toc-text">{i.t}</span>
                <span className="toc-hint">{i.hint}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  )
}
