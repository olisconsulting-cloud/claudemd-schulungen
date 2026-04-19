export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-tag">Uebersicht · Claude Code Memory-System · 2026</div>
        <h1>
          Drei Familien.<br />
          <em>Sieben Schulungen.</em>
        </h1>
        <p className="hero-sub">
          Alles rund um das Memory-System von Claude Code — von den ersten Schritten
          bis in die letzten Details. Diese Seite ist dein Startpunkt. Such dir aus,
          wo du stehst, und klick dich rein.
        </p>

        <div className="hero-shock">
          <div className="hero-shock-number" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Welche passt?
          </div>
          <div className="hero-shock-label" style={{ marginTop: 'var(--s-3)' }}>
            <strong>Einsteiger, nie mit Claude Code gearbeitet?</strong> Starte unten mit
            <em> CLAUDE.md verstehen</em> — ohne Code, ohne Fachjargon.
            <br />
            <strong>Entwickler, Claude Code laeuft schon?</strong> Spring zu
            <em> CLAUDE.md Mastery</em> — die technische Tiefen-Version mit 10 Kapiteln.
            <br />
            <strong>Spezial-Thema (skills, rules, hooks)?</strong> Die fuenf Unterseiten
            des <em>CLAUDE.md Universums</em> gehen jeweils auf <em>eine</em> Datei tief rein.
          </div>
        </div>
      </div>
    </section>
  )
}
