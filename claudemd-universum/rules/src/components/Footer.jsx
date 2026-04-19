export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-brand">CLAUDE.md Schulung</div>
        <p style={{ maxWidth: 560, fontSize: '0.9rem', lineHeight: 1.6 }}>
          Diese Unterseite ist Teil des CLAUDE.md-Universums — fuenf eigenstaendige Vertiefungen
          zu den Dateien rund um CLAUDE.md.
        </p>
        <div style={{ display: 'flex', gap: 'var(--s-4)', flexWrap: 'wrap', marginTop: 'var(--s-3)' }}>
          <a href="../../../claudemd-mastery/dist/index.html">← Mastery</a>
          <a href="../../skills/dist/index.html">SKILL.md →</a>
          <a href="../../context/dist/index.html">CONTEXT.md →</a>
          <a href="../../references/dist/index.html">REFERENCES.md →</a>
          <a href="../../agents/dist/index.html">AGENTS.md →</a>
        </div>
        <div className="footer-meta" style={{ marginTop: 'var(--s-4)' }}>
          rules/*.md · Universum · Stand April 2026
        </div>
      </div>
    </footer>
  )
}
