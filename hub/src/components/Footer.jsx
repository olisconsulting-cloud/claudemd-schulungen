export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-brand">CLAUDE.md Schulung</div>
        <p style={{ maxWidth: 620, fontSize: '0.95rem', lineHeight: 1.7 }}>
          Diese Uebersicht ist der zentrale Startpunkt fuer das CLAUDE.md-Schulungs-Ecosystem —
          drei Familien, sieben Schulungen, alle als eigenstaendige HTML-Dateien. Jede laeuft
          offline per Doppelklick. Alle Inhalte folgen den Prinzipien, die sie lehren:
          knapp, konkret, ueberpruefbar, mit Verweisen statt Kopien.
        </p>
        <div className="footer-links">
          <a href="../../claudemd-verstehen/dist/index.html">Einsteiger-Version</a>
          <a href="../../claudemd-mastery/dist/index.html">Pro-Schulung</a>
          <a href="../../claudemd-universum/rules/dist/index.html">rules/*.md</a>
          <a href="../../claudemd-universum/skills/dist/index.html">SKILL.md</a>
          <a href="../../claudemd-universum/context/dist/index.html">CONTEXT.md</a>
          <a href="../../claudemd-universum/references/dist/index.html">REFERENCES.md</a>
          <a href="../../claudemd-universum/agents/dist/index.html">AGENTS.md</a>
        </div>
        <div className="footer-meta">
          CLAUDE.md Schulung · Uebersicht · v1.0 · Stand April 2026
        </div>
      </div>
    </footer>
  )
}
