export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-brand">CLAUDE.md Schulung</div>
        <p style={{ maxWidth: 580, fontSize: '0.95rem', lineHeight: 1.7 }}>
          Diese Einsteiger-Version erklaert CLAUDE.md ohne Code und ohne Fachjargon — am Bild des neuen Praktikanten,
          dem man jeden Morgen einen kurzen Zettel in die Hand drueckt. Wenn du tiefer eintauchen willst, gibt es
          daneben die Pro-Version mit allen Zahlen, Quellen und interaktiven Werkzeugen.
        </p>
        <div className="footer-links">
          <a href="../../claudemd-mastery/dist/index.html">→ Pro-Version (technisch)</a>
          <a href="#k1">→ Zurueck an den Anfang</a>
          <a href="#glossar">→ Glossar</a>
        </div>
        <div className="footer-meta">
          CLAUDE.md verstehen · v1.0 · Einsteiger-Schulung · Stand April 2026
        </div>
      </div>
    </footer>
  )
}
